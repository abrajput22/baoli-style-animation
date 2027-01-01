// Flat floor constraint for skinned long garments, after the engine's bone IK.
function groundDrape(mesh){
 const geom=mesh.geometry=mesh.geometry.clone();
 const {position,skinIndex,skinWeight}=geom.attributes;
 const bind=position.array.slice(),v=new THREE.Vector3(),mixM=new THREE.Matrix4(),matrices=mesh.skeleton.bones.map(()=>new THREE.Matrix4());
 const low=[];for(let i=0;i<position.count;i++)if(bind[i*3+2]<78)low.push(i);
 return floor=>{
   mesh.updateMatrixWorld(true);
   const s=mesh.skeleton;
   matrices.forEach((m,k)=>m.multiplyMatrices(s.bones[k].matrixWorld,s.boneInverses[k]).multiply(mesh.bindMatrix));
   position.array.set(bind);
   for(const i of low){
     const dst=mixM.elements;dst.fill(0);
     for(let j=0;j<4;j++){
       const w=skinWeight.array[i*4+j];if(!w)continue;
       const src=matrices[skinIndex.array[i*4+j]].elements;
       for(let k=0;k<16;k++)dst[k]+=w*src[k]
     }
     v.fromArray(bind,i*3).applyMatrix4(mixM);
     if(v.y>=floor+.03)continue;
     v.y=floor+.012+.018*Math.exp((v.y-floor-.03)/.018);
     if(Math.abs(mixM.determinant())<1e-13)continue;
     v.applyMatrix4(mixM.invert());position.setXYZ(i,v.x,v.y,v.z);
   }
   position.needsUpdate=true;
 }
}
