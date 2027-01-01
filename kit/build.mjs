import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
process.chdir(path.join(import.meta.dirname,'..'));
const read=f=>fs.readFileSync(f,'utf8'), styles=JSON.parse(read('kit/styles.json'));
const demo=!process.argv[2],sceneFile=process.argv[2]||'kit/showcase.js';
const source=read(sceneFile);
if(/<\/script/i.test(source))throw Error('Unexpected HTML in shot');
let page=read('.agents/skills/dig-shorts/engine.txt');
function edit(find,repl){if(!page.includes(find))throw Error('Engine changed: '+find);page=page.replace(find,()=>repl)}
edit('const person = (name', 'const castStyles='+JSON.stringify(styles)+';\nconst person = (name');
edit('size = o.size ?? 1; let mix', 'size = (o.size ?? 1)*(castStyles[name]?.[1]??1); let mix');
edit('c.scale.setScalar(.01 * size);','c.scale.setScalar(.01 * (o.size??1));');
edit('CAST.data[name] ?? CAST.data.builder','CAST.data[name] ?? (()=>{throw Error("Missing "+name+" in people library. Select assets/people-8.json")})()');
edit("const remembered = CAST.data ?", "const remembered = CAST.data ?");
edit("indexedDB.open('dig-shorts',", "indexedDB.open('dig-shorts-eight',");
edit("if (!d.builder)", "if (!['builder','woodsman','explorer',...Object.keys(castStyles)].every(n=>typeof d[n]==='string'&&d[n].startsWith('Z2xURg')))");
page=page.replaceAll('3d-people.json','people-8.json');
edit('const L = (x, y, z) => h.localToWorld(new THREE.Vector3(x, y, z))','const L = (x, y, z) => h.localToWorld(new THREE.Vector3(x, y, z).multiplyScalar(size))');
edit('g.spade = spade;', 'g.spade=spade;spade.scale.setScalar(size);g.rig=()=>({bones:B,clips:A,rest,size});');
edit('spade.position.copy(tip).applyMatrix4','spade.position.copy(tip).multiplyScalar(size).applyMatrix4');
edit('(.04 + .08 * down) * k','(.04 + .08 * down) * k * size');
edit('const feet = [', "const footRot=['L','R'].map(s=>B[s+'_Foot'].getWorldQuaternion(new THREE.Quaternion()));const feet = [");
edit('const tip = v3.set', "for(let i=0;i<2;i++){const f=B[(i?'R':'L')+'_Foot'];f.quaternion.copy(f.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(footRot[i]));f.updateMatrixWorld(true)}const tip = v3.set");
edit('mix.update(0);',`if(g.basePose)for(const [b,p,q] of g.basePose){b.position.copy(p);b.quaternion.copy(q)}
mix.update(0);g.basePose=Object.values(B).map(b=>[b,b.position.clone(),b.quaternion.clone()]);`);
edit('extra[was]?.','if(was!==cur)extra[was]?.');
edit('s: s * len','s: far+s*len');
edit('face = turn(dur ? way', 'if(!climb)far+=len;face = turn(dur ? way');
edit('((mv?.s ?? 0) / 1.32) % d','((mv?.s ?? far) / (1.32*size)) % d');
edit('climb ? 1.5 : 1.7','climb ? 1.5 : 1.7*size');
edit('const c = (t * .9) % (2 * d); return c > d ? 2 * d - c : c;', 'return (t*.9)%d;');
edit('1080, H = 1920, FPS = 60','504, H = 896, FPS = 30');
edit('width="1080" height="1920"','width="504" height="896"');
edit('4096, 4096','1024, 1024');edit('samples: 4','samples: 2');edit('samples: 16','samples: 8');
edit('bitrate: 24e6','bitrate: 3500000');edit('kbps: 24000','kbps: 3500');
if(demo){
 edit('g2.fillRect(0, 0, W, H);','g2.fillRect(0, 0, W, H);return;');
 edit('window.ENGINE = {frame','window.ENGINE = {testCast,portrait,frame');
}
edit("k.material.roughness = .72;", "k.material.roughness=.72;if(k.isSkinnedMesh&&k.material.name.startsWith('woven_')&&['indianGirl','indianWoman'].includes(name))g.floorFit=groundDrape(k);");
edit("wpos(B.L_Hand, g.hands[0]);","if(g.floorFit&&!mv?.climb&&cur!=='hold')g.floorFit(g.getWorldPosition(v1).y);wpos(B.L_Hand, g.hands[0]);");
edit('@@SHOT@@',read('kit/hem.js')+'\n'+read('kit/components.js')+'\n'+source);
const check=spawnSync(process.execPath,['--input-type=module','--check'],{input:page.split('<script type="module">')[1].split('</script>')[0],encoding:'utf8'});
if(check.status)throw Error(check.stderr);
const out=demo?'kit/showcase.html':path.join(path.dirname(sceneFile),path.parse(sceneFile).name+'.html');
if(!demo&&fs.existsSync(out))throw Error('Choose a new shot name to preserve existing HTML');
fs.writeFileSync(out,page);console.log(out)


