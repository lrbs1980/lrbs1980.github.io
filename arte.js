// Nó de trevo. Seções circulares em um referencial móvel ao longo da curva.
(()=>{
const el=document.querySelector('#knot'),ctx=el.getContext('2d');
const {sin,cos,PI,hypot}=Math, tau=2*PI;
let yaw=.36,pitch=-.24,roll=-.34,drag,frame;
const norm=a=>a.map(v=>v/hypot(...a));
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
function tube(t){
 const center=[sin(t)+2*sin(2*t),-cos(t)+2*cos(2*t),-sin(3*t)];
 const dir=norm([cos(t)+4*cos(2*t),sin(t)-4*sin(2*t),-3*cos(3*t)]);
 const ex=norm(cross(dir,[0,0,1])),ey=cross(dir,ex);
 return Array.from({length:88},(_,j)=>center.map((v,i)=>v+.81*(ex[i]*cos(tau*j/88)+ey[i]*sin(tau*j/88))));
}
const rings=Array.from({length:240},(_,i)=>tube(i*tau/240));
function draw(){
 frame=null;
 const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
 const ratio=Math.max(2,Math.min(3,devicePixelRatio));
 el.width=w*ratio;el.height=h*ratio;ctx.scale(ratio,ratio);
 let lo=9,hi=-9,top=9,bottom=-9;
 const grid=rings.map(r=>r.map(([a,b,c])=>{
  const u=a*cos(yaw)+c*sin(yaw),v=c*cos(yaw)-a*sin(yaw),z=v*cos(pitch)+b*sin(pitch),m=b*cos(pitch)-v*sin(pitch);
  const x=u*cos(roll)-m*sin(roll),y=m*cos(roll)+u*sin(roll);
  lo=Math.min(lo,x);hi=Math.max(hi,x);top=Math.min(top,y);bottom=Math.max(bottom,y);return [x,y,z];
 }));
 const k=Math.min(w*.98/(hi-lo),h*.95/(bottom-top));
 ctx.translate((w-(hi+lo)*k)/2,(h-(top+bottom)*k)/2);ctx.scale(k,k);
 let pieces=[];
 for(let i=0;i<grid.length;i++){
 const r=grid[i],s=grid[(i+1)%grid.length];
 for(let j=0;j<88;j++){
 const l=(j+1)%88,a=r[j],b=s[j],c=s[l],d=r[l];
 if((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])>0) continue;
 pieces.push([a,b,c,d,a[2]+b[2]+c[2]+d[2],i]);}}
 pieces.sort((a,b)=>a[4]-b[4]);
 ctx.lineJoin='round';ctx.lineCap='round';
 const line=Math.max(.62,Math.min(1.25,w/490))/k;
 ctx.fillStyle='#faf9f6';
 for(const [a,b,c,d,z,i] of pieces){
 ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.fill();
 ctx.strokeStyle=z< -3?'#ce3519':'#ee4422';ctx.lineWidth=line;
 ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.moveTo(d[0],d[1]);ctx.lineTo(c[0],c[1]);ctx.stroke();
 if(i%2===0){ctx.lineWidth=line*.79;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(d[0],d[1]);ctx.stroke()}
 }
}
function redraw(){if(!frame)frame=requestAnimationFrame(draw)}
el.onpointerdown=e=>{if(e.button!==0)return;el.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
el.onpointermove=e=>{if(!drag)return;yaw=drag[2]+(e.clientX-drag[0])*.009;pitch=drag[3]+(e.clientY-drag[1])*.009;redraw()};
el.onlostpointercapture=el.onpointercancel=el.onpointerup=()=>drag=null;
el.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();yaw+=e.key==='ArrowRight'?.12:e.key==='ArrowLeft'?-.12:0;pitch+=e.key==='ArrowDown'?.12:e.key==='ArrowUp'?-.12:0;redraw()}};
document.querySelector('.spin').onclick=()=>{yaw=.36;pitch=-.24;redraw()};
new ResizeObserver(redraw).observe(el);redraw()
})();
