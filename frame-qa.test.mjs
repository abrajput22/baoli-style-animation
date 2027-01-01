import assert from 'node:assert/strict'
import {audit} from './frame-qa.mjs'
function check(end,visible=true,error=0){
  return audit({frames:2,fps:30,planned:()=>({worker:['chest','feet']}),extra:()=>{},
    sample:(_,i)=>({staticBoxes:[{id:'wall',min:[1,0,-1],max:[1.2,2,1]}],
      actors:{worker:{points:{chest:{xyz:[i*end,1,0],radius:.1,visible:!i||visible,blocker:'wall'},
        feet:{xyz:[i*end,0,0],visible:true}},planted:[{tread:'step',region:'feet',supported:true,error:i*error,tolerance:.01}]}}})
  }).failures
}
assert.deepEqual(check(.5),[])
assert.equal(check(1.1)[0].object,'wall')
assert.equal(check(2)[0].seconds,1/30)
assert.equal(check(.5,false)[0].region,'chest')
assert.equal(check(.5,true,-.2)[0].reason,'foot support')
console.log('5 synthetic checks passed')
