// Build from project root with node kit/build.mjs kit/example.js
const LINES=['The *wall* rises course by course.','The artisan checks the *work*.'],SECONDS=8;
const actor=person('indianWoman',{tool:false});
Kit.make('terrain',0,0,0,{w:12,d:10});
Kit.make('tree',-2.3,0,-2.4,{h:3.4});
Kit.make('grass',-1.6,0,-1.2,{w:1});
const wallDemo=Kit.make('wall',.77,0,-.47,{w:1.45,h:1.52,n:3,rows:7,shadow:true});
function update(t,s,e){
 Kit.light('day');
 wallDemo.build(seg(t,0,e[0]));
 actor.act(t,[{at:0,x:-.63,z:.3,face:54,do:'look'},{at:s[1],do:'point',to:[.45,1.3,-.32]}]);
 cam(t,[Kit.view('room',0,1),Kit.view('actor',0,1,s[1],1.65)])
}
function SOUNDS(s,e){return Array.from({length:7},(_,i)=>[(i+1)*e[0]/7,'snap',.09])}
