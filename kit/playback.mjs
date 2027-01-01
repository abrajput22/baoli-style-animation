import {spawn} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import fs from 'node:fs';
const folder=process.argv[2];
if(!/^outputs\/[A-Za-z0-9_-]+$/.test(folder))throw Error('Pass outputs/name');
const videos=fs.readdirSync(folder).filter(n=>/\.mp4$/i.test(n));if(videos.length!==1)throw Error('Expected one final MP4');
const edge=spawn(process.env.BROWSER_EXE||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--no-first-run','--disable-sync','--disable-background-networking','--user-data-dir='+resolve(process.argv[2],'work','playback-profile'),'--remote-debugging-pipe','about:blank'],{stdio:['ignore','ignore','ignore','pipe','pipe'],windowsHide:true});
let id=0,buf='',sessionId;
const calls=new Map();
edge.stdio[4].setEncoding('utf8').on('data',d=>{
let parts=(buf+d).split('\0');buf=parts.pop();
for(let p of parts){let m=JSON.parse(p);if(m.id)calls.get(m.id)?.(m);if(m.method==='Runtime.exceptionThrown')console.log(m.params.exceptionDetails.exception?.description?.slice(0,300))}
});
function send(method,params={}){return new Promise((ok,no)=>{calls.set(++id,m=>m.error?no(Error(m.error.message)):ok(m.result));edge.stdio[3].write(JSON.stringify({method,params,id,sessionId})+'\0')})}
async function run(expression){const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception.description);return r.result.value}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const timer=setTimeout(()=>{edge.kill();process.exit(2)},230000);
try{
const {targetId}=await send('Target.createTarget',{url:'about:blank'});
console.log((await send('SystemInfo.getInfo')).gpu.auxAttributes.glRenderer); sessionId=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId;
console.log((await send('SystemInfo.getInfo').catch(()=>null))?.gpu?.auxAttributes?.glRenderer); await send('Runtime.enable');
await send('Page.navigate',{url:pathToFileURL(resolve('README.md')).href});await sleep(600);await run("document.body.innerHTML='<input type=file><video></video>'");
const {root}=await send('DOM.getDocument');
const {nodeId}=await send('DOM.querySelector',{nodeId:root.nodeId,selector:'input'});
await send('DOM.setFileInputFiles',{nodeId,files:[resolve(folder,videos[0])]});
console.log(videos[0],await run(`(async()=>{
const file=document.querySelector('input').files[0],v=document.querySelector('video');
v.src=URL.createObjectURL(file);v.muted=true;v.playbackRate=2;
await new Promise((ok,no)=>{v.onended=ok;v.onerror=()=>no(Error('Playback failed'));v.play().catch(no)});
const ac=new OfflineAudioContext(1,16000,16000),audio=await ac.decodeAudioData(await file.arrayBuffer());
return [v.duration,v.videoWidth,v.videoHeight,v.getVideoPlaybackQuality().totalVideoFrames,audio.duration,audio.getChannelData(0).some(x=>Math.abs(x)>.01)]})()`));
}finally{clearTimeout(timer);sessionId=undefined;send('Browser.close').catch(()=>{});setTimeout(()=>edge.kill(),2000).unref()}
