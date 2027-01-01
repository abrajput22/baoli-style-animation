// Additional skinned clothing in the bind-space coordinates of each Rocketbox mesh.
export function tailor(j,bin,chunks,pos,name,style){
 const [base,,shirt,pants,trim]=style,wide=name==='indianStocky',female=base==='explorer',girl=name==='indianGirl',man=name==='indianMan',boy=name==='indianBoy';
 const read=(i,C)=>{const a=j.accessors[i];return new C(bin.buffer,bin.byteOffset+(j.bufferViews[a.bufferView].byteOffset||0)+(a.byteOffset||0),a.count*4)};
 const joints=read(1,Uint16Array),weights=read(2,Float32Array);
 const P=[],N=[],C=[],J=[],W=[],I=[];
 const skin=j.skins[0].joints.map(i=>j.nodes[i].name.replace(/^Bip01_?/,''));
 const col=h=>h.match(/../g).map(v=>Math.pow(parseInt(v,16)/255,2.2));
 const gold='f0b94f',edge='ffe1a0',main=girl?'ac1747':shirt;
 const cache=new Map();
 function boneWeight(x,y,z){
  const key=[Math.round(x/1.5),Math.round(y/3),Math.round(z/2)].join();
  if(cache.has(key))return cache.get(key);
  const candidates=[];
  for(let i=0;i<pos.length;i+=3){
   if(Math.abs(pos[i])>22||Math.abs(pos[i+2]-z)>18)continue;
   const dist=(x-pos[i])**2*.75+(y-pos[i+1])**2*.25+(z-pos[i+2])**2;
   if(candidates.length===6&&dist>=candidates[5][0])continue;
   candidates.push([dist,i/3]);candidates.sort((a,b)=>a[0]-b[0]);candidates.length=Math.min(candidates.length,6)
  }
  const map=new Map();
  for(const [d,i] of candidates)for(let k=4*i;k<4*i+4;k++){
   const b=joints[k];if(/Arm|Hand|Finger|Clavicle|Twist|Toe|Foot|Head|Neck|Hair|Eye/.test(skin[b]))continue;
   map.set(b,(map.get(b)||0)+weights[k]/(4+d))
  }
  const list=[...map.entries()].sort((a,b)=>b[1]-a[1]).slice(0,4);
  if(!list.length||list[0][1]===0)list.unshift([skin.indexOf('Spine2'),1]);
  const s=list.reduce((a,b)=>a+b[1],0);
  const result=Array.from({length:4},(_,k)=>[list[k]?.[0]??0,(list[k]?.[1]??0)/s]);
  cache.set(key,result);return result
 }
 function vertex(x,y,z,n,h,shade=1,bone=null){
  P.push(x,y,z);N.push(...n);C.push(...col(h).map(a=>a*shade));
  const link=bone===null?boneWeight(x,y,z):[[skin.indexOf(bone),1],[0,0],[0,0],[0,0]];
  for(const [b,w] of link){if(b<0)throw Error('Missing joint');J.push(b);W.push(w)}
 }
 function grid(rows,cols,fn){
  const off=P.length/3;
  for(let i=0;i<=rows;i++)for(let k=0;k<=cols;k++){
   fn(i,k,k/cols);
   const a=off+i*(cols+1)+k;
   if(i&&k)I.push(a-cols-2,a-cols-1,a,a-cols-2,a,a-1)
  }
 }
 const hem=girl?15:female?12:boy?60:52;
 const profile=female?[[hem,girl?40:27,girl?32:21,5],[40,girl?33:24,girl?26:19,5],[68,girl?26:21,girl?20:16,2],[85,20,15,2],[105,16,14,2],[125,18,17,4],[140,18,15,6],[148,12,12,6],[149,7,9,6]]:
 [[hem,wide?24:23,wide?19:16,0],[78,wide?23:21,wide?19:16,0],[94,wide?23.2:20,wide?20:16,0],[114,wide?23:20,wide?22:17,-1],[134,wide?21:20,wide?20:17,0],[146,17,14,0],[151,10,10,0],[154,9,9,0]];
 const dims=z=>{
 let k=1;while(k<profile.length-1&&profile[k][0]<z)k++;
 const a=profile[k-1],b=profile[k],f=Math.max(0,Math.min(1,(z-a[0])/(b[0]-a[0])));
 return a.slice(1).map((n,i)=>n+(b[i+1]-n)*f)
 };
 const top=profile.at(-1)[0],rows=Array.from(new Set([hem,hem+1,hem+2.2,hem+4,hem+5,hem+6,...Array.from({length:Math.ceil((top-hem)/3)},(_,i)=>hem+i*3),top-2,top])).sort((a,b)=>a-b);
 grid(rows.length-1,96,(i,k,u)=>{
  const z=rows[i],[w,d,c]=dims(z),a=u*Math.PI*2,fold=Math.cos(a*20+.014*z),amp=Math.max(0,Math.min(1,(97-z)/55)),r=1+fold*amp*(female?.055:.023),x=w*Math.sin(a)*r,y=c-d*Math.cos(a)*r;
  let color=main;
  if(girl&&z>88)color='e8832d';
  if(female&&z>87&&z<92)color=gold;
  if(z-hem<=5)color=z-hem<1.5||z-hem>=4?gold:female?'792149':trim;
  if(z>top-1)color=gold;
  if(!female&&Math.cos(a)>.9&&Math.abs(x)<1.65&&z>119)color=(i%2===0)?gold:trim;
  if(female&&z<83&&z>hem+7&&k%6===0&&i%4===0)color=gold;
  vertex(x,y,z,[Math.sin(a),-Math.cos(a),0],color,1+fold*(.05+amp*.21))
 });
 // The front sash follows the same spine and thigh skin as the underlying garment.
 const scarf=female?(girl?'15978f':'c7354c'):man?'ce652a':wide?'f2d492':'9f242a';
 if(!boy){
 const end=female?67:72;
 grid(36,12,(i,k,u)=>{
  const t=i/36,z=end+t*(149-end),[w,d,c]=dims(z),x=female?(-12+22*t+(u-.5)*(15-5*t)):(-11+1.8*Math.sin(t*5)+(u-.5)*(10-3*t));
  const y=c-d*Math.sqrt(Math.max(.08,1-(x/w)**2))-2.25-.52*Math.cos(u*18);
  vertex(x,y,z,[0,-1,0],k===0||k===12||i===1?gold:k===2||k===10||i===3?edge:scarf,.95+.12*Math.cos(u*18))
 });
 }
 // A layered cloth headwrap on the bearded artisan, weighted to the head.
 if(man)grid(14,64,(i,k,u)=>{
 const a=2*Math.PI*u,t=i/14,r=1.25+11.8*Math.sqrt(Math.max(0,1-(t*.99)**3));
 vertex(Math.sin(a)*r,-1-Math.cos(a)*r*1.09,173+12*t+1.6*Math.sin(a*2+t*3),[Math.sin(a),-Math.cos(a),0],i%3?'c34720':'e77832',1,'Head')
 });
 // Compress the covered original torso inside the new cloth envelope.
 for(let i=0;i<pos.length;i+=3){
  const z=pos[i+2],ax=Math.abs(pos[i]);
  if(z<hem+1||z>149||ax>24)continue;
  const [w,d,c]=dims(z),r=Math.hypot(pos[i]/w,(pos[i+1]-c)/d);
  const f=Math.min(1,.79/Math.max(.01,r));
  if(z>126&&ax>15)continue;
  pos[i]*=f;pos[i+1]=c+(pos[i+1]-c)*f
 }
 function add(arr,type,n,code=5126){
 const buf=Buffer.from((code===5126?new Float32Array(arr):new Uint16Array(arr)).buffer);
 const v=j.bufferViews.push({buffer:0,byteOffset:chunks.reduce((s,b)=>s+b.length,0),byteLength:buf.length,target:n===1?34963:34962})-1;
 chunks.push(buf,Buffer.alloc((4-buf.length%4)%4));
 const ac={bufferView:v,componentType:code,count:arr.length/n,type};
 if(arr===P){ac.min=[0,1,2].map(k=>Math.min(...arr.filter((_,i)=>i%3===k)));ac.max=[0,1,2].map(k=>Math.max(...arr.filter((_,i)=>i%3===k)))}
 return j.accessors.push(ac)-1
 }
 const material=j.materials.push({name:'woven_'+name,doubleSided:true,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.92}})-1;
 j.meshes[0].primitives.push({mode:4,indices:add(I,'SCALAR',1,5123),material,attributes:{POSITION:add(P,'VEC3',3),NORMAL:add(N,'VEC3',3),COLOR_0:add(C,'VEC3',3),JOINTS_0:add(J,'VEC4',4,5123),WEIGHTS_0:add(W,'VEC4',4)}});
 j.buffers[0].byteLength=chunks.reduce((s,b)=>s+b.length,0);
}

