/* Copyright (c) 2026 Gaurishankar Vhadle. All rights reserved. */
'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// A tilted circular orbit in logo-width units. Split the trail at the logo
// plane so the portion behind the monogram is occluded by its opaque parts.
function logoOrbit(button,mark){
 const size=mark.getBoundingClientRect().width, resolution=Math.ceil(2.8*size*Math.min(devicePixelRatio||1,2.5));
 const planes=[0,2].map(z=>{
  const c=document.createElement('canvas');
  c.setAttribute('aria-hidden','true');
  c.width=c.height=resolution;
  c.style.zIndex=z;
  button.append(c);
  const ctx=c.getContext('2d');
  if(ctx)ctx.setTransform(resolution/280,0,0,resolution/280,resolution/2,resolution/2);
  return {c,ctx};
 });
 const dispose=()=>planes.forEach(({c})=>c.remove());
 if(planes.some(p=>!p.ctx)){dispose();return null}
 const tau=2*Math.PI;
 function point(a){
  const tilt=.218+.078*Math.cos(a),roll=-.35+.11*Math.sin(a);
  const x=96*Math.sin(a),y=-96*Math.cos(a)*Math.sin(tilt),z=-96*Math.cos(a)*Math.cos(tilt);
  const depth=385/(385-z);
  return {x:(x*Math.cos(roll)-y*Math.sin(roll))*depth,y:(x*Math.sin(roll)+y*Math.cos(roll))*depth,z,depth};
 }
 function dot(ctx,x,y,r,stops){
  const gradient=ctx.createRadialGradient(x,y,0,x,y,r);
  for(const [at,col] of stops)gradient.addColorStop(at,col);
  ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
 }
 function draw(progress){
  const a=progress*tau,head=point(a);
  for(const {ctx} of planes){ctx.clearRect(-140,-140,280,280);ctx.lineCap='round'}
  // A narrow luminous wake fans out slightly as it cools.
  const length=Math.min(a,3.9),n=Math.max(1,Math.ceil(length*27));
  let last=head;
  for(let i=1;i<=n;i++){
   const lag=length*i/n, p=point(a-lag),ctx=planes[+(p.z>=0)].ctx;
   const intensity=(1-lag/3.9)**1.55*Math.min(1,(a-lag+.06)*4)*p.depth;
   for(const [width,alpha,colour] of [[6,.05,'#ff991f'],[2.4,.24,'#ffb84a'],[.73,.99,'#ffebb6']]){
    ctx.strokeStyle=colour;ctx.globalAlpha=Math.min(1,alpha*intensity);
    ctx.lineWidth=width*p.depth*(1-.65*lag/3.9);
    ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();
   }
   for(const sign of [-1,1]){
    const d=lag*.95*Math.sin(lag*2.8+sign*.6);
    const d0=(lag-length/n)*.95*Math.sin((lag-length/n)*2.8+sign*.6);
    ctx.globalAlpha=.5*intensity;ctx.strokeStyle=sign>0?'#ffd492':'#fff5df';ctx.lineWidth=.34;
    ctx.beginPath();ctx.moveTo(last.x,last.y+sign*d0);ctx.lineTo(p.x,p.y+sign*d);ctx.stroke();
   }
   last=p;
  }
  const ctx=planes[+(head.z>=0)].ctx;
  ctx.save();ctx.translate(head.x,head.y);ctx.scale(head.depth,head.depth);
  ctx.globalAlpha=Math.min(1,progress*13,(1-progress)*14);
  dot(ctx,0,0,25,[[0,'#fff8cf'],[.14,'#ffd675bc'],[.44,'#e492242e'],[1,'#f5a62200']]);
  dot(ctx,0,0,9,[[0,'#ffffff'],[.33,'#fff7d9'],[.56,'#ffb33899'],[1,'#eebc5000']]);
  dot(ctx,0,0,4.1,[[0,'#fffdf6'],[.55,'#ffdf8d'],[.88,'#db831c'],[1,'#fff9dd']]);
  dot(ctx,-1.18,-1.35,2.75,[[0,'#ffffff'],[.48,'#fffef1ed'],[1,'#ffffff00']]);
  ctx.restore();
 }
 return {draw,dispose};
}
function intro(manual){
 if(!manual){
  if(reduced)return;
  try{if(sessionStorage.getItem('rv5-intro-orbit'))return;sessionStorage.setItem('rv5-intro-orbit','1')}catch{}
 }
 const cover=$('#opening'),skip=$('#skipintro'),mark=$('#mark');
 if(!cover.hidden)return;
 cover.hidden=false;
 document.body.classList.add('intro');
 let frame,orbit,started;
 const timer=setTimeout(finish,reduced?850:1950);
 function finish(){
  clearTimeout(timer);cancelAnimationFrame(frame);orbit?.dispose();
  cover.hidden=true;
  document.body.classList.remove('intro');
  skip.onclick=null;
  window.removeEventListener('hashchange',finish);
 }
 skip.onclick=finish;
 window.addEventListener('hashchange',finish);
 if(reduced)return;
 orbit=logoOrbit(skip,mark);
 function tick(now){
  if(started===undefined)started=now;
  const elapsed=now-started;
  if(elapsed>=1690){finish();return}
  const t=Math.max(0,Math.min(1,(elapsed-90)/1420));
  orbit?.draw(t-.25*Math.sin(t*2*Math.PI)/(2*Math.PI));
  for(const c of skip.querySelectorAll('canvas'))c.style.opacity=Math.min(1,Math.max(0,(1590-elapsed)/245));
  frame=requestAnimationFrame(tick);
 }
 frame=requestAnimationFrame(tick);
}
function spinningGlobe(canvas){
 const ctx=canvas.getContext('2d'),tau=Math.PI*2;
 const points=[];let angle=-1.38,drag=null,on=!reduced,visible=false,last=0,af;
 for(let j=0;j<land.length;j+=2){
  const x=(land[j]-720)*tau/1440,y=(land[j+1]-360)*tau/1440;
  points.push([Math.sin(x)*Math.cos(y),Math.sin(y),Math.cos(x)*Math.cos(y)])
 }
 const india= [Math.sin(1.36)*Math.cos(.36),-Math.sin(.36),Math.cos(1.36)*Math.cos(.36)];
 const others=[[52,0],[-20,133],[1,104],[35,139],[38,-122],[-33,18]].map(([lat,lon])=>{lat*=-tau/360;lon*=tau/360;return [Math.sin(lon)*Math.cos(lat),Math.sin(lat),Math.cos(lon)*Math.cos(lat)]});
 function render(){
  const side=Math.max(1,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)));
  if(canvas.width!==side||canvas.height!==side)canvas.width=canvas.height=side;
  const sc=side/600,s=Math.sin(angle),c=Math.cos(angle),r=227;
  function project([a,b,d]){const z=d*c-a*s;return [(a*c+d*s)*r,(b*.94+z*.341)*r,z*.94-b*.341]}
  ctx.setTransform(sc,0,0,sc,300*sc,300*sc);ctx.clearRect(-300,-300,600,600);ctx.save();ctx.rotate(-.21);
  const gradient=ctx.createRadialGradient(-70,-130,8,-16,-18,278);
  gradient.addColorStop(0,'#2851a8');gradient.addColorStop(.75,'#0a255e');gradient.addColorStop(1,'#041136');
  ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.shadowColor='#458bfa88';ctx.shadowBlur=28*sc;ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle='#c8e7ff96';ctx.lineWidth=.9;ctx.stroke();
  const colors=['#2e5eab','#4582d1','#5aa3ff','#7cbcff','#acd5ff','#cce9ff'];
  for(const v of points){const [x,y,z]=project(v);if(z<0)continue;ctx.fillStyle=colors[Math.min(5,Math.floor(z*6))];ctx.beginPath();ctx.arc(x,y,1+z*1.47,0,tau);ctx.fill()}
  const [ix,iy,iz]=project(india);
  if(iz>0){
   for(const p of others){
    const [x,y,z]=project(p);if(z<0)continue;
    const cx=(ix+x)*.58,cy=(iy+y)*.5-Math.hypot(ix-x,iy-y)*.32;
    ctx.strokeStyle='#f3ce87b3';ctx.beginPath();ctx.moveTo(ix,iy);ctx.quadraticCurveTo(cx,cy,x,y);ctx.stroke();
    ctx.fillStyle='#fed485';ctx.beginPath();ctx.arc(x,y,3.2,0,tau);ctx.fill()
   }
   ctx.fillStyle='#fff2b9';ctx.shadowColor='#ffc752';ctx.shadowBlur=13*sc;ctx.beginPath();ctx.arc(ix,iy,6,0,tau);ctx.fill();ctx.shadowBlur=0;
  }
  ctx.restore();
  for(const i of [1,-1]){
   ctx.save();ctx.rotate(i*.49);ctx.strokeStyle='#bbcfff66';ctx.lineWidth=.95;ctx.beginPath();ctx.ellipse(0,0,294,93,0,0,Math.PI);ctx.stroke();ctx.globalCompositeOperation='destination-over';ctx.beginPath();ctx.ellipse(0,0,294,93,0,Math.PI,tau);ctx.stroke();
   const k=angle*i*4+1;ctx.fillStyle='#f1c36c';ctx.beginPath();ctx.arc(294*Math.cos(k),93*Math.sin(k),4.7,0,tau);ctx.fill();ctx.restore()
  }
 }
 const control=$('#spin');
 function tick(t){
  if(!on||!visible||drag!==null)return;
  if(t-last>33){angle+=Math.min(60,t-last)*.00012;last=t;render()}
  af=requestAnimationFrame(tick)
 }
 function resume(){cancelAnimationFrame(af);render();if(visible&&on)af=requestAnimationFrame(tick);control.textContent=on?'Pause rotation':'Rotate globe'}
 const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;resume()});io.observe(canvas);
 const ro=new ResizeObserver(render);ro.observe(canvas);control.onclick=()=>{on=!on;resume()};
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag!==null){angle+=(e.clientX-drag)*.009;drag=e.clientX;render()}};
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;resume()};
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.28:.28;render()}};
 resume();return ()=>{visible=false;cancelAnimationFrame(af);ro.disconnect();io.disconnect()}
}
function playStory(){
 const el=$('#movie');
 el.innerHTML=btn('closefilm','close','Close story')+'<video aria-label="Rv5 UKSAG. From atoms to the cosmos. Silent, captioned film." src="media/story.mp4" controls playsinline autoplay muted poster="media/cosmic.webp"></video>';
 el.showModal();const vid=$('video',el);$('button',el).onclick=()=>el.close();
 el.onclose=()=>{vid.pause();el.replaceChildren()};vid.play().catch(()=>{})
}
