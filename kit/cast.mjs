import {tailor} from './tailor.mjs';
import {fabric} from './fabric.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
process.chdir(import.meta.dirname+'/..');
const originals=JSON.parse(fs.readFileSync('assets/3d-people.json'));
const cast={...originals};
const styles={
 indianMan:['woodsman',.97,'12686b','eaddb6','d19b3b'],
 indianStocky:['builder',.958,'aa4723','3a2940','efc468'],
 indianBoy:['builder',.735,'e19a23','194064','933223'],
 indianGirl:['explorer',.713,'b52462','24557c','ffbd43'],
 indianWoman:['explorer',.951,'24428c','952541','ecaa41']
};
function parse(b){
 const size=b.readUInt32LE(12);
 return [JSON.parse(b.subarray(20,20+size)),b.subarray(size+28)];
}
function pack(j,bin){
 const raw=Buffer.from(JSON.stringify(j)),s=Buffer.alloc(Math.ceil(raw.length/4)*4,32);raw.copy(s);
 const b=Buffer.alloc(28+s.length+bin.length);
 [0x46546c67,2,b.length,s.length,0x4e4f534a].forEach((n,i)=>b.writeUInt32LE(n,4*i));
 s.copy(b,20);b.writeUInt32LE(bin.length,20+s.length);b.writeUInt32LE(0x004e4942,24+s.length);bin.copy(b,28+s.length);
 return b.toString('base64')
}
function rgb(hex){return hex.match(/../g).map(c=>Math.pow(parseInt(c,16)/255,2.2))}
const sat=x=>Math.max(0,Math.min(x,1));
for(const [name,[base,size,shirt,pants,trim]] of Object.entries(styles)){
 const [j,bin]=parse(Buffer.from(originals[base],'base64'));
 const child=size<.8,wide=name==='indianStocky',female=base==='explorer';
 const mesh=j.meshes[0],a=j.accessors[0],count=a.count;
 const floats=(id,k)=>new Float32Array(bin.buffer,bin.byteOffset+j.bufferViews[j.accessors[id].bufferView].byteOffset,count*k);
 const pos=floats(0,3),uv=floats(4,2);
 const colors=new Float32Array(count*2),face=new Float32Array(count*3);
 const hi=[-Infinity,-Infinity,-Infinity],lo=hi.map(()=>Infinity);
 for(let i=0;i<count;i++){
   let [x,y,z]=pos.subarray(i*3,i*3+3),ax=Math.abs(x),u=uv[2*i],v=uv[2*i+1];
   const torso=sat((z-65)/32)*sat((155-z)/20)*sat((38-ax)/17);
   if(wide){x*=1+.305*torso;y*=1+.48*torso}
   if(child){
     const h=sat((z-146)/13);
     x*=1+.215*h-.07*torso;y*=1+.16*h-.075*torso;
     z+=h*(z-163)*.115;
   }
   if(female){const tunic=sat((z-65)/17)*sat((114-z)/24);x*=1+.08*tunic;y*=1+.1*tunic}
   const p=[x,y,z];pos.set(p,i*3);p.forEach((n,k)=>{hi[k]=Math.max(hi[k],n);lo[k]=Math.min(lo[k],n)});
   colors.set([(x+72)/144,z/192],2*i);
   const hair=female&&(v>.798||u<.22&&v>.57||u>.78&&v>.57||u>.62&&v<.35);
   face.set(hair?[.044,.035,.03]:child?[.82,.605,.46]:[.71,.51,.395],3*i);
 }
 a.min=lo;a.max=hi;
 const chunks=[bin];let length=bin.length;
 const append=data=>{
   const bytes=Buffer.from(data.buffer);
   const view=j.bufferViews.push({buffer:0,byteOffset:length,byteLength:bytes.length,target:34962})-1;
   chunks.push(bytes);length+=bytes.length;
   return j.accessors.push({bufferView:view,componentType:5126,count,type:data===colors?'VEC2':'VEC3'})-1;
 };
 const c=append(colors),f=append(face);
 const png=fabric(name,shirt,pants,trim);
 const img=j.bufferViews.push({buffer:0,byteOffset:length,byteLength:png.length})-1;
 const tex=j.textures.push({source:j.images.push({bufferView:img,mimeType:'image/png'})-1})-1;
 const pad=(4-png.length%4)%4;chunks.push(png,Buffer.alloc(pad));length+=png.length+pad;
 mesh.primitives=mesh.primitives.filter(p=>j.materials[p.material].name!=='helmet');
 for(const p of mesh.primitives){
  const mat=j.materials[p.material],m=mat.pbrMetallicRoughness;
  if(mat.name==='body'){m.baseColorTexture={index:tex,texCoord:1};m.baseColorFactor=[1,1,1,1];p.attributes.TEXCOORD_1=c}
  if(mat.name==='head')p.attributes.COLOR_0=f;
  if(mat.name==='opac')m.baseColorFactor=[.038,.026,.023,1];
 }
 tailor(j,bin,chunks,pos,name,styles[name]);
 j.nodes[j.scenes[0].nodes[0]].scale=[size,size,size];
 j.asset.extras={variant:name,base,size};
 cast[name]=pack(j,Buffer.concat(chunks));
 const [check,data]=parse(Buffer.from(cast[name],'base64'));
 const [src,orig]=parse(Buffer.from(originals[base],'base64'));
 assert.equal(check.animations.length,9);
 for(const k of ['animations','skins'])assert.deepStrictEqual(src[k],check[k]);
 for(const id of new Set([1,2,src.skins[0].inverseBindMatrices,...src.animations.flatMap(a=>a.samplers.flatMap(s=>[s.input,s.output]))])){
 const v=src.bufferViews[src.accessors[id].bufferView],off=v.byteOffset||0;
 assert(orig.subarray(off,off+v.byteLength).equals(data.subarray(off,off+v.byteLength)));
 }
}
for(const n of Object.keys(originals))assert.equal(cast[n],originals[n]);
fs.writeFileSync('assets/people-8.json',JSON.stringify(cast));
fs.writeFileSync('kit/styles.json',JSON.stringify(styles,null,2));
console.log('Five new variants, original entries unchanged, all clip, skin and weight buffers verified.')



