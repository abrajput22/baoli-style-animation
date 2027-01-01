import fs from 'node:fs';
import {parseEnv} from 'node:util';
import {join,dirname,basename} from 'node:path';
import assert from 'node:assert/strict';

const root=import.meta.dirname;
const models={flash:'gemini-3.8-flash-tts',lite:'gemini-3.8-flash-lite-tts'};
function request(text,model,voice,style){
  return {model,store:false,input:[{type:'user_input',content:[{type:'text',text,
    annotations:[{type:'speech_metadata',style}]}]}],
    response_format:{type:'audio'},generation_config:{speech_config:[{voice}]}};
}
function wav(result){
  const audio=result.steps.filter(s=>s.type==='model_output').flatMap(s=>s.content??[]).filter(c=>c.type==='audio');
  if(audio.length!==1) throw Error();
  const b=Buffer.from(audio[0].data,'base64');
  if(b.length<=44||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WAVE'||b.indexOf('data',12)<0)throw Error();
  return b;
}
// No key values or response bodies are logged. Alternate projects must be
// independently authorized and permitted by the provider; never bypass quotas.
function selectKeys(env){
  const names=['GEMINI_API_KEY','GEMINI_API_KEY_2','GEMINI_API_KEY_3'];
  const keys=[...new Set(names.map(name=>env[name]?.trim()).filter(Boolean))];
  return env.GEMINI_ALLOW_INDEPENDENT_PROJECT_FALLBACK==='true'?keys:keys.slice(0,1);
}
function permitsFallback(status,payload){
  if(status!==429)return false;
  // Only a specifically identified quota exhaustion, not transient rate limits.
  try{
    const error=JSON.parse(Buffer.from(payload).toString()).error;
    const msg=error?.message||'';
    const details=error?.details||[];
    const limit=details.some(d=>d['@type']==='type.googleapis.com/google.rpc.QuotaFailure' &&
      (d.violations||[]).some(v=>/perday|per.day|daily/i.test(JSON.stringify(v))));
    return error?.status==='RESOURCE_EXHAUSTED' && (limit || /daily quota|quota for the day|per.day quota/i.test(msg));
  }catch{return false}
}
async function main(){
  const [file,mode='flash',voice='Charon',style='Soft warm adult Indian male educational storyteller. Speak the entire Hindi text verbatim in clear natural Indian Hindi. Engaging brisk conversational pace, short natural breaths only, no introduction, no music.']=process.argv.slice(2);
  if(file==='--self-test'){
    const b=Buffer.alloc(46);b.write('RIFF');b.writeUInt32LE(38,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(16000,24);b.writeUInt32LE(32000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(2,40);
    assert.deepEqual(wav({steps:[{type:'model_output',content:[{type:'audio',data:b.toString('base64')}]}]}),b);
    assert.throws(()=>wav({steps:[]}));
    assert.equal(request('नमस्ते',models.flash,voice,style).generation_config.speech_config[0].voice,'Charon');
    assert.deepEqual(selectKeys({GEMINI_API_KEY:'a',GEMINI_API_KEY_2:'a',GEMINI_API_KEY_3:'b',GEMINI_ALLOW_INDEPENDENT_PROJECT_FALLBACK:'true'}),['a','b']);
    assert.deepEqual(selectKeys({GEMINI_API_KEY:'a',GEMINI_API_KEY_2:'b'}),['a']);
    assert.equal(permitsFallback(429,Buffer.from(JSON.stringify({error:{status:'RESOURCE_EXHAUSTED',message:'Daily quota exhausted'}}))),true);
    assert.equal(permitsFallback(429,Buffer.from(JSON.stringify({error:{status:'RESOURCE_EXHAUSTED',message:'Too many requests per minute'}}))),false);
    assert.equal(permitsFallback(503,Buffer.from('{}')),false);
    console.log('Offline test passed. No credentials or network used.');return;
  }
  if(!file||!/^outputs\/(?:[a-zA-Z0-9_-]+\/)+[a-zA-Z0-9_-]+\.txt$/i.test(file)||!Object.hasOwn(models,mode)||!/^\w+$/.test(voice)){
    console.log('node gemini-tts.mjs outputs/name/work/script.txt [flash|lite] [Charon] ["style"]');return;
  }
  const input=join(root,file);
  if(!fs.lstatSync(input).isFile())throw Error();
  const text=fs.readFileSync(input,'utf8').trim();
  if(!text)throw Error();
  const envFile=join(root,'.env');
  const env={...(fs.existsSync(envFile)?parseEnv(fs.readFileSync(envFile,'utf8').replace(/^\uFEFF/,'')):{}),...process.env};
  const keys=selectKeys(env);
  if(!keys.length){console.error('Missing Gemini API key. No request sent.');process.exitCode=1;return}
  const output=join(dirname(input),basename(file,'.txt')+'-'+Date.now()+'.wav');
  for(const [index,key] of keys.entries()){
    const start=performance.now(); const response=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(120000),
      headers:{'content-type':'application/json','x-goog-api-key':key},
      body:JSON.stringify(request(text,models[mode],voice,style))
    });
    const payload=await response.arrayBuffer(); console.log('Gemini HTTP',response.status,'elapsed ms',Math.round(performance.now()-start));
    if(!response.ok){
      if(index+1<keys.length&&permitsFallback(response.status,payload)){console.log('Daily quota exhausted; selecting next independently authorized project.');continue}
      console.error('Gemini HTTP',response.status,'No further requests.');process.exitCode=1;return
    }
    fs.writeFileSync(output,wav(JSON.parse(Buffer.from(payload).toString())),{flag:'wx'});
    break;
  }
  console.log(output);
}
main().catch(()=>{console.error('Check input, connection and WAV response. No retry.');process.exitCode=1});



