import {deflateSync,crc32} from 'node:zlib';
function number(x){const b=Buffer.alloc(4);b.writeUInt32BE(x);return b}
function chunk(type,b){const data=Buffer.concat([Buffer.from(type),b]);return Buffer.concat([number(b.length),data,number(crc32(data))])}
export function fabric(name,shirt,pants,trim){
 const W=512,H=768,b=Buffer.alloc(H*(1+3*W));
 const palette={shirt,pants,trim,skin:'ac714f',shoe:'442f22',ink:'39221d',gold:'f5bd58',scarf:'c13845',cream:'fff0bc'};
 const colors=Object.fromEntries(Object.entries(palette).map(([k,v])=>[k,v.match(/../g).map(c=>parseInt(c,16))]));
 const woman=name==='indianWoman',girl=name==='indianGirl',man=name==='indianMan',stocky=name==='indianStocky';
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const z=j*192/H,x=i*144/W-72,ax=Math.abs(x);
   let c=z<12?'shoe':z<88?'pants':'shirt';
   const arm=ax>25&&z>85;
   if(z>88&&z<149&&!arm){
     const d=Math.abs(x-.47*(z-113));
     const dot=(Math.abs(x+72)%7-3.5)**2+(z%7-3.5)**2;
     if((woman||girl)&&dot<.52)c='cream';
     if(woman&&d<7)c=d>6||Math.abs(d-4.9)<.26?'gold':'scarf';
     if(girl&&z>127&&Math.abs(z-132-.025*x*x)<1)c='trim';
     if((man||stocky)&&Math.abs(x)<1&&z>117)c='trim';
     if(man&&dot<.34)c='trim';
     if((z<90||Math.abs(z-91)<.26))c='trim';
     if(!woman&&!girl&&!man&&!stocky&&Math.abs(z-126)<2.4)c='trim'
   }
   if(arm&&(Math.abs(ax-51)<1.5||Math.abs(ax-48)<.35))c='trim';
   if(ax>54&&z>76)c='skin';
   if(z<15&&z>13)c='ink';
   const mult=.985+.017*Math.sin(i*3)*Math.sin(j*3)+.025*Math.sin(x*1.06+z*.1);
   for(let k=0;k<3;k++)b[j*(1+3*W)+1+3*i+k]=Math.min(255,Math.round(colors[c][k]*mult));
 }
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([number(W),number(H),Buffer.from([8,2,0,0,0])])),chunk('IDAT',deflateSync(b)),chunk('IEND',Buffer.alloc(0))]);
}
