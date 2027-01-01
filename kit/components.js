// Kit uses the creator's scene, renderer, materials and camera. Dimensions in metres.
const Kit=(()=>{
 const geometries=new Map(),materials=new Map();
 function geom(type){
  if(!geometries.has(type))geometries.set(type,({
   block:()=>new THREE.BoxGeometry(),pole:()=>new THREE.CylinderGeometry(.5,.5,1,12),
   rock:()=>new THREE.IcosahedronGeometry(.5,1),leaf:()=>new THREE.IcosahedronGeometry(.5,1),
   cone:()=>new THREE.ConeGeometry(.5,1,8)
  })[type]());
  return geometries.get(type)
 }
 function mat(c){
  if(c?.isMaterial)return c;
  if(!materials.has(c))materials.set(c,new THREE.MeshStandardMaterial({color:c,roughness:.84}));
  return materials.get(c)
 }
 const presets={sand:'#c79c63',stone:'#b48257',lime:'#ecd6ac',brick:'#9c4830',soil:'#77452b',wood:'#704424',leaf:'#577035',glass:'#3a646d',slate:'#454746',iron:'#4c4e48',cloth:'#be6a40'};
 const {sand,stone,lime,brick,soil,wood,leaf,glass,slate,iron,cloth}=presets;
 function part(parent,type,c,x,y,z,w,h,d,shadow=false){
  const m=new THREE.Mesh(geom(type),mat(c));m.position.set(x,y+h/2,z);m.scale.set(w,h,d);
  m.castShadow=shadow;m.receiveShadow=true;parent.add(m);return m
 }
 const block=(p,c,...a)=>part(p,'block',c,...a);
 function batch(p,type,c,items,shadow=false){
  const obj=new THREE.InstancedMesh(geom(type),mat(c),items.length),t=new THREE.Object3D();
  items.forEach(([x,y,z,w,h,d,turn=0,tilt=0],i)=>{t.position.set(x,y+h/2,z);t.scale.set(w,h,d);t.rotation.set(0,turn,tilt);t.updateMatrix();obj.setMatrixAt(i,t.matrix)});
  obj.castShadow=shadow;obj.receiveShadow=true;obj.computeBoundingBox();p.add(obj);return obj
 }
 const factories={
 tree(p,{h=4,c=leaf,r=1.15,kind='shade'}){
  part(p,'pole',wood,0,0,0,h*.067,h*.74,h*.067);
  if(kind==='pine'){for(let i=0;i<3;i++)part(p,'cone',c,0,h*(.22+.18*i),0,r*(2-i*.39),h*.46,r*(2-i*.39));return}
  batch(p,'leaf',c,Array.from({length:7},(_,i)=>[Math.sin(i*2.4)*r*.51,h*.6+Math.cos(i*2.4)*.28,Math.cos(i*2.4)*r*.54,1.52*r,1.26*r,1.5*r,i]));
 },
 grass(p,{n=40,w=2,d=1,h=.33,c='#ada251'}){
  batch(p,'cone',c,Array.from({length:n},(_,i)=>[Math.sin(i*4.71+.8)*w*.5,0,Math.cos(i*3.831)*d*.5,.06,h*(.8+.3*Math.sin(i)),.06,i,.39*Math.sin(i)]))
 },
 rock(p,{w=1,h=.66,d=.94,c=stone}){part(p,'rock',c,0,-.12*h,0,w,h,d)},
 shrub(p,{w=1.2,c=leaf}){batch(p,'leaf',c,[[-.25*w,0,0,w*.66,w*.49,w*.6],[.2*w,0,0,w*.74,w*.7,w*.66]])},
 terrain(p,{w=10,d=5,layers=[[.14,sand],[.9,soil],[.33,stone],[1.5,brick]]}){
  let y=0;for(const [h,c] of layers){y-=h;block(p,c,0,y,0,w,h,d)}
 },
 pit(p,{w=4,h=3,d=2,n=10,c=soil}){
  const cells=Array.from({length:n},(_,i)=>block(p,c,-w/2+w*(i+.5)/n,-h,0,w/n,h,d));
  p.dig=f=>cells.forEach((m,i)=>{const height=h*(1-ease(seg(f,i/(n*2),.5+i/(n*2))));m.visible=height>.0001;m.scale.y=Math.max(.0001,height);m.position.y=-h+height/2})
 },
 water(p,{w=4,d=2,h=.8,c='#1c929a'}){
  const m=block(p,M.water(c,.87),0,0,0,w,h,d);
  p.level=f=>{const a=h*clamp(f,0,1);m.visible=a>0;m.scale.y=Math.max(.0001,a);m.position.y=a/2}
 },
 wall(p,{w=4,d=.26,rows=8,n=6,h=2.4,c=stone}){
  const courses=[];for(let j=0;j<rows;j++){
   const row=group(0,j*h/rows,0,p);courses.push(row);
   block(row,lime,0,0,0,w,h/rows,d*.87);
   batch(row,'block',c,Array.from({length:n},(_,i)=>[w*((i+.5)/n-.5),0,0,w/n-.009,h/rows-.009,d]))
  }p.build=f=>stages(courses,f)
 },
 stairs(p,{n=10,rise=.17,run=.31,w=2,c=stone}){
  const levels=[];p.treads=[];
  for(let i=0;i<n;i++){
   const s=group(run*(i+.5),0,0,p),h=(n-i)*rise;levels.push(s);
   block(s,c,0,0,0,run,h-.035,w);block(s,lime,0,h-.035,0,run,.035,w);
   p.treads.push({x:s.position.x,top:h,run,w})
  }p.build=f=>stages(levels.slice().reverse(),f)
 },
 beam(p,{w=3,h=.22,d=.26,c=wood}){block(p,c,0,0,0,w,h,d)},
 column(p,{h=3,w=.33,c=stone}){part(p,'pole',c,0,0,0,w,h,w);for(const y of [0,h-.17])block(p,lime,0,y,0,w*1.5,.17,w*1.5)},
 roof(p,{w=4,d=3,c=brick}){block(p,c,0,0,0,w,.2,d);block(p,lime,0,.2,0,w-.18,.08,d-.18)},
 window(p,{w=1,h=1.2,c=wood}){block(p,glass,0,0,0,w,h,.04);for(const x of [-w/2,0,w/2])block(p,c,x,0,.03,.065,h,.07);for(const y of [0,h-.06])block(p,c,0,y,.04,w+.08,.06,.09)},
 door(p,{w=1,h=2,c=wood,open=0}){const hinge=group(-w/2,0,0,p);block(hinge,c,w/2,0,0,w,h,.065);part(hinge,'rock',iron,w*.83,h*.49,.05,.072,.072,.072);p.open=f=>hinge.rotation.y=-Math.PI/2*clamp(f,0,1);p.open(open)},
 house(p,{w=5,d=3,h=3,c=stone}){
  block(p,c,0,0,-d/2,w,h,.18);for(const s of [-1,1]){
   block(p,c,s*w/2,0,0,.18,h,d);block(p,c,s*(w+1)/4,0,d/2,(w-1)/2,h,.18);
   make('window',s*w*.3,.82,d/2+.12,{w:.79},p)
  }block(p,c,0,2,d/2,1,h-2,.18);
  p.door=make('door',0,0,d/2+.07,{},p);make('roof',0,h,0,{w:w+.5,d:d+.5},p)
 },
 road(p,{w=12,d=3,c=slate,marked=true}){block(p,c,0,-.08,0,w,.08,d);if(marked)batch(p,'block',lime,Array.from({length:Math.floor(w/2)},(_,i)=>[-w/2+1+i*2,.001,0,1,.004,.065]))},
 tool(p,{kind='spade',h=1.15}){part(p,'pole',wood,0,.08,0,.041,h-.08,.041);if(kind==='hammer')block(p,iron,0,0,0,.4,.115,.12);else block(p,iron,0,0,0,.215,.26,.034)},
 table(p,{w=1.4,d=.75,h=.77,c=wood}){block(p,c,0,h-.06,0,w,.06,d);for(const x of [-1,1])for(const z of [-1,1])block(p,c,x*(w/2-.08),0,z*(d/2-.08),.07,h-.06,.07)},
 chair(p,{w=.51,d=.51,c=wood}){factories.table(p,{w,d,h:.46,c});block(p,c,0,.46,-d/2+.035,w,.48,.07)},
 bed(p,{w=1.35,d=2,c=cloth}){factories.table(p,{w,d,h:.33,c:wood});block(p,c,0,.33,0,w,.16,d);block(p,lime,0,.49,-d*.34,w*.74,.11,.33)}
 };
 function stages(items,f){items.forEach((g,i)=>{const v=ease(seg(f,i/items.length,(i+1)/items.length));g.visible=v>0;g.scale.y=Math.max(.0001,v)})}
 function make(type,x=0,y=0,z=0,opts={},parent=scene){
  if(!Object.hasOwn(factories,type))throw Error('Unknown kit part '+type);
  const p=group(x,y,z,parent);p.name=type;factories[type](p,opts);p.rotation.y=(opts.turn||0)*D2R;
  if(opts.shadow)p.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.castShadow=true});return p
 }
 const light=(mode='day')=>{const [s,h,e]={day:[2.3,.74,.94],shade:[1.1,.95,.88],gold:[1.9,.72,.92]}[mode];sun.intensity=s;soft.intensity=h;sun.color.set(mode==='gold'?'#ffdcac':'#fff1dc');renderer.toneMappingExposure=e};
 const view=(preset,x,y,at=0,dur=1)=>({at,dur,x,y,...{detail:{dist:6,pitch:8,yaw:12},actor:{dist:10,pitch:8,yaw:-12},room:{dist:15,pitch:9,yaw:7},site:{dist:32,pitch:21,yaw:16}}[preset]});
 return {make,batch,stages,mat,presets,light,view,types:Object.keys(factories),stats:()=>[geometries.size,materials.size],photo:model};
})();
