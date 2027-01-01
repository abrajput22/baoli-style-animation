import {spawn} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import fs from 'node:fs';
const profile=fs.mkdtempSync(resolve('.cast-profile-'));const edge=spawn(process.env.BROWSER_EXE||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--no-first-run','--disable-sync','--disable-background-networking','--user-data-dir='+profile,'--remote-debugging-pipe','about:blank'],{stdio:['ignore','ignore','ignore','pipe','pipe'],windowsHide:true});
edge.on('exit',()=>{if(profile.startsWith(resolve('.cast-profile-')))fs.rmSync(profile,{recursive:true,force:true,maxRetries:5})});let id=0,buf='',sessionId;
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
await send('Page.navigate',{url:pathToFileURL(resolve('kit/showcase.html')).href});
let last;
for(let i=0;i<155;i++){
await sleep(1000);
let msg=await run('document.querySelector("#msg")?.textContent');
if(last!==msg)console.log(last=msg);
if(await run('!!window.ENGINE'))break;
if(/mistake|could not load/.test(msg))throw Error(msg);
}
console.log(await run('ENGINE.times().total'));
const {root}=await send('DOM.getDocument');
const {nodeId}=await send('DOM.querySelector',{nodeId:root.nodeId,selector:'#people'});
if(!(await run('who.textContent.includes("added")')))await send('DOM.setFileInputFiles',{nodeId,files:[resolve('assets/people-8.json')]});
for(let i=0;i<120;i++){await sleep(500);if(await run('who.textContent.includes("added")'))break}
console.log(await run('[who.textContent,msg.textContent,typeof VideoEncoder,typeof AudioEncoder]'));
const stats=await run('ENGINE.testCast()');
fs.writeFileSync('kit/motion.json',JSON.stringify(stats,null,2));
console.log(Object.entries(stats).slice(2).map(([n,v])=>[n,v.minHead.toFixed(2),v.violations.length]));
fs.writeFileSync('kit/components.jpg',Buffer.from(await run("ENGINE.portrait(8).toDataURL('image/jpeg',.93).split(',')[1]"),'base64'));
const samples=await run(`(()=>{let c=document.createElement('canvas'),g=c.getContext('2d');c.width=1000;c.height=1200;['walk','wave','dig','crouch','sit'].forEach((action,row)=>{for(let i=0;i<5;i++){let img=ENGINE.portrait(i,action,row===1?1.2:.52);g.drawImage(img,0,0,504,793,i*200,row*240,200,240)}});return c.toDataURL('image/jpeg',.93).split(',')[1]})()`);
fs.writeFileSync('kit/poses.jpg',Buffer.from(samples,'base64'));
const jpg=await run(`(()=>{
const c=document.createElement('canvas'),g=c.getContext('2d');c.width=1600;c.height=1080;
g.fillStyle='#142925';g.fillRect(0,0,1600,1080);
g.fillStyle='#e7bc76';g.font='bold 22px Arial';g.fillText('DIG SHORTS     /     CHARACTER LIBRARY                                      05 NEW     +     03 ORIGINAL',48,54);
g.fillStyle='#fff8e9';g.font='bold 50px Georgia';g.fillText('Indian cast',48,120);
const labels=['Adult man','Stocky man','Boy','Girl','Adult woman','Builder','Woodsman','Explorer'];
for(let i=0;i<8;i++){
const img=ENGINE.portrait(i),top=i<5?156:762,x=i<5?46+i*304:580+(i-5)*329;
if(i<5){g.drawImage(img,28,2,448,818,x,top,290,530);g.fillStyle='#fff7e7';g.font='bold 23px Arial';g.fillText(labels[i],x,top+564)}
else{g.drawImage(img,30,0,444,506,x,top,204,232);g.fillStyle='#fff7e7';g.font='bold 20px Arial';g.fillText(labels[i],x,top+266)}
}
g.fillStyle='#e7bc76';g.font='bold 19px Arial';g.fillText('ROCKETBOX   /   ORIGINALS',48,834);
g.fillStyle='#fff7e7';g.font='36px Georgia';g.fillText('Original three',48,891);g.font='20px Arial';g.fillText('Nine embedded clips per character',48,941);
return c.toDataURL('image/jpeg',.95).split(',')[1]})()`);
fs.writeFileSync('kit/characters.jpg',Buffer.from(jpg,'base64'));
}finally{clearTimeout(timer);sessionId=undefined;send('Browser.close').catch(()=>{});setTimeout(()=>edge.kill(),2000).unref()}





