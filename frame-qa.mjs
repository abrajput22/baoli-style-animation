// World-space XYZ arrays. Use separate narrow-phase checks for complex geometry.
export function sweep(a,b,box,r=0){
  let enter=0,leave=1
  for(let i=0;i<3;i++){
    const lo=box.min[i]-r,hi=box.max[i]+r,d=b[i]-a[i]
    if(!d){if(a[i]<=lo||a[i]>=hi)return false;continue}
    const u=(lo-a[i])/d,v=(hi-a[i])/d
    enter=Math.max(enter,Math.min(u,v))
    leave=Math.min(leave,Math.max(u,v))
  }
  return enter<leave
}

// sample() must update the real scene and return detached snapshots.
// extra() handles scene-specific pose, dynamic collision and unsupported cases.
export function audit({frames,fps,planned,sample,extra}){
  if(!Number.isInteger(frames)||frames<1||!(fps>0)||typeof extra!=='function')throw Error('Incomplete QA configuration')
  const failures=[]
  let prev={}
  for(let frame=0;frame<frames;frame++){
    const seconds=frame/fps,scene=sample(seconds,frame)
    for(const [actor,regions] of Object.entries(planned(seconds,frame))){
      const current=scene.actors[actor],last=prev[actor]
      const fail=(object,region,reason)=>failures.push({frame,seconds,actor,object,region,reason})
      if(!current){fail('scene','body','missing actor');continue}
      if(!regions.length)throw Error('Specify required regions')
      for(const region of regions){
        const point=current.points[region]
        if(!point||point.xyz.length!==3||!point.xyz.every(Number.isFinite)){
          fail('rig',region,'missing or invalid point');continue
        }
        if(point.visible!==true)fail(point.blocker||'camera',region,'visibility')
        for(const box of scene.staticBoxes){
          if(sweep(last?.points[region]?.xyz??point.xyz,point.xyz,box,point.radius??0))
            fail(box.id,region,'swept box hit requiring review')
        }
      }
      for(const foot of current.planted){
        if(!foot.supported||!Number.isFinite(foot.error)||!(Math.abs(foot.error)<=foot.tolerance))
          fail(foot.tread,foot.region,'foot support')
      }
      extra({scene,actor,current,last,frame,seconds,fail})
    }
    prev=scene.actors
  }
  return {frames,fps,failures}
}
