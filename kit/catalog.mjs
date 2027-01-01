import fs from 'node:fs';
process.chdir(import.meta.dirname+'/..');
const text=f=>fs.readFileSync(f,'utf8'),skill=text('.agents/skills/dig-shorts/SKILL.md'),engine=text('.agents/skills/dig-shorts/engine.txt');
const assets=[];
for(const line of skill.split('\n')){
 const [,group,list]=line.split('|').map(x=>x.trim());
 if(!list)continue;
 for(const m of list.matchAll(/([\w]+)(\(l\))? (\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)/g))
 assets.push({category:group,id:m[1],hang:!!m[2],width:+m[3],depth:+m[4],height:+m[5]});
}
const types=[...text('kit/components.js').matchAll(/^ (\w+)\(p,\{([^}]+)\}/gm)].map(m=>[m[1],m[2]]);
const places=Array.from(engine.split('const PLACES = {')[1].split('};')[0].matchAll(/(\w+): \['/g),m=>m[1]);
const materials=Array.from(engine.split('const M = {')[1].split('};')[0].matchAll(/(\w+): \(/g),m=>m[1]);
const data={types,places,materials,assets};
fs.writeFileSync('kit/catalog.json',JSON.stringify(data,null,2));
const md=['# Component index','','Use Kit.make(type, x, y, z, options, parent) in a kit shot. Coordinates are metres, Y is up. See components.js for full options.','','| Local factory | Defaults |','|---|---|',...types.map(([k,d])=>'| '+k+' | '+d+' |'),'','## Engine environments','',places.join(', '),'','## Engine material functions','',materials.join(', '),'','## On-demand Poly Haven models','','Use Kit.photo(id,x,y,z,scene,{hang,turn,size}). Models require network access. Catalog dimensions come from the creator guide and have not all been load-tested.','','| Group | Model ID | Width × depth × height (m) | Hang |','|---|---|---|---|',...assets.map(a=>'| '+a.category+' | '+a.id+' | '+[a.width,a.depth,a.height].join(' × ')+' | '+(a.hang?'yes':'')+' |')].join('\n');
fs.writeFileSync('kit/CATALOG.md',md);
console.log(types.length,places.length,materials.length,assets.length)
