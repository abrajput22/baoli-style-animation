const LINES=['Meet the *cast*.','A short *walk*.','Work and *greet*.'],SECONDS=9;
const names=['indianMan','indianStocky','indianBoy','indianGirl','indianWoman','builder','woodsman','explorer'];
const actors=names.map(name=>person(name,{tool:false}));
scene.background=new THREE.Color('#f2ead9');
const baseFloor=box(32,.16,10,M.matte('#d7c6aa'),0,-.08,0,scene,.01);
const studio=group();let solo=-1,pose='idle';
for(const [type,x,z,config] of [['house',0,-2,{shadow:true}],['tree',-3.1,-1,{shadow:true}],['shrub',2.95,-.5,{}],['table',.9,1,{shadow:true}],['chair',1.98,1,{shadow:true}],['grass',-2,.45,{}],['rock',-2.55,.16,{}],['road',0,3,{w:10,d:1.7,marked:false,c:'#c6a477'}]])Kit.make(type,x,type==='road'?.011:0,z,config,studio);
const actions=['idle','look','walk','work','wave','cheer','sit','crouch','clap','dig','carry','point','hold','sleep'];
function update(t){
 if(solo===8){actors.forEach(p=>p.visible=false);studio.visible=true;Kit.light();cam(t,[Kit.view("site",0,1)]);return}studio.visible=false;const n=solo<0?Math.min(7,Math.floor(t/SECONDS*8)):solo;
 for(let i=0;i<actors.length;i++){
 const p=actors[i];p.visible=i===n;if(!p.visible)continue;
 p.act(t,[{at:0,x:0,z:0,face:i%2?14:-14,do:solo<0?'wave':pose}]);
 }
 cam(t,[{x:0,y:.85,dist:5.25,yaw:1,pitch:4}])
}
function portrait(i,action="idle",t=.48){pose=action;solo=i;frame(t);solo=-1;return cv}
function testCast(){
 const fixture=group();
 for(const type of Kit.types){
  const m=Kit.make(type,0,0,0,{},fixture);
  for(const q of [0,.4,1]){m.build?.(q);m.dig?.(q);m.level?.(q);m.open?.(q);m.updateMatrixWorld(true)}
  if(type!=='pit'&&new THREE.Box3().setFromObject(m).isEmpty())throw Error(type);
 }
 scene.remove(fixture);
 console.log(Kit.stats())
 let report={components:Kit.types,cache:Kit.stats()};
 for(const [i,p] of actors.entries()){
 const {bones:B,clips,rest,size}=p.rig();
 if(!B.Head||Object.keys(clips).length!==9)throw Error(names[i]+' rig');
 let garment=null;p.traverse(o=>{if(o.isSkinnedMesh&&o.material.name.startsWith('woven_'))garment=o});const summary={hemMin:99,clips:Object.keys(clips),size,actions:{},maxFloorError:0,minHead:99,violations:[],frames:0};
 let last=null;
 for(const name of actions){
 const keys=name==='walk'?[{at:0,x:-.55*size,face:90},{at:.08,x:.55*size,dur:1.04,face:90}]:[{at:0,do:name,face:0,to:[-.42*size,1.37*size,.52*size]}];
 let energy=0,maxStep=0,prev=null;
 for(let j=0;j<39;j++){
 const t=j/30;p.act(t,keys);p.updateMatrixWorld(true);
 if(garment&&!['sleep','hold'].includes(name)){
const v=new THREE.Vector3();
for(let k=0;k<194;k+=2){
garment.getVertexPosition(k,v).applyMatrix4(garment.matrixWorld);
summary.hemMin=Math.min(summary.hemMin,v.y);
}
}
const pts=['Head','Spine2','Pelvis','L_Hand','R_Hand','L_Foot','R_Foot','L_Toe0','R_Toe0'].map(k=>wpos(B[k],new THREE.Vector3()));
 if(pts.some(v=>!Number.isFinite(v.length())))throw Error('invalid pose');
 const floor=Math.min(...pts.slice(5).map((v,n)=>v.y-rest[['L_Foot','R_Foot','L_Toe0','R_Toe0'][n]]));
 if(!['sleep','hold'].includes(name)){
 summary.maxFloorError=Math.max(summary.maxFloorError,Math.abs(floor));
 if(Math.abs(floor)>.035||pts[0].y<.54*size)summary.violations.push([name,j,'height',floor]);
 }
 if(name==='walk'&&j&&p.position.x<last-.00001)summary.violations.push([name,j,'reverse']);
 if(name==='idle')summary.minHead=Math.min(summary.minHead,pts[0].y);
 if(prev){const dist=Math.max(...pts.map((v,n)=>v.distanceTo(prev[n])));energy+=dist;maxStep=Math.max(maxStep,dist)}
 prev=pts;last=p.position.x;summary.frames++;
 }
 summary.actions[name]=[+energy.toFixed(3),+maxStep.toFixed(3)]
 }
 report[names[i]]=summary;
 }
 return report
}



