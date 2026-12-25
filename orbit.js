// Build a tube around a trefoil knot and project each ring into the canvas.
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),toggle=document.querySelector('#motion')
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,theta=.4
const {sin,cos,PI}=Math,tau=2*PI
function path(t){return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-sin(3*t)]}
function unit(v){let r=Math.hypot(...v);return v.map(x=>x/r)}
function cross(a,b){return a.map((_,i)=>a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3])}
let rings=Array.from({length:144},(_,i)=>{
 let t=tau*i/144,p=path(t),d=unit(path(t+.001).map((x,j)=>x-p[j])),a=unit(cross(d,[0,0,1])),b=cross(d,a)
 return Array.from({length:20},(_,j)=>p.map((x,k)=>x+.48*(cos(j*tau/20)*a[k]+sin(j*tau/20)*b[k])))
})
function draw(){
 let w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(devicePixelRatio,2)
 if(canvas.width!==Math.round(w*r)||canvas.height!==Math.round(h*r)){canvas.width=w*r;canvas.height=h*r}
 ctx.setTransform(r,0,0,r,w*r/2,h*r*.47);ctx.clearRect(-w,-h,w*2,h*2)
 let scale=Math.min(w,h)*.126,turn=.6*sin(theta),c=cos(turn),s=sin(turn)
 ctx.strokeStyle='#9effcd30';ctx.setLineDash([3,7]);ctx.beginPath();ctx.arc(0,0,scale*3.5,0,tau);ctx.stroke();ctx.setLineDash([])
 let points=rings.map(row=>row.map(([x,y,z])=>{let u=x*c-z*s,v=x*s+z*c,k=scale*9/(9-v);return [(u*cos(theta)-y*sin(theta))*k,(u*sin(theta)+y*cos(theta))*k,v]}))
 let faces=[]
 points.forEach((row,i)=>row.forEach((p,j)=>{let next=points[(i+1)%144],k=(j+1)%20;faces.push([p,next[j],next[k],row[k]])}))
 faces.sort((a,b)=>a[0][2]-b[0][2]);ctx.lineWidth=.72
 for(let f of faces){ctx.beginPath();for(let p of f)ctx.lineTo(p[0],p[1]);ctx.closePath();ctx.fillStyle='#0a1718';ctx.fill();ctx.strokeStyle='hsl('+(128-27*f[0][2])+',85%,'+(48+10*f[0][2])+'%)';ctx.stroke()}
 toggle.textContent=paused?'▶ Play':'Ⅱ Pause'
}
let prev=0
function frame(t){if(!paused&&!document.hidden&&t-prev>46){theta+=Math.min(75,t-prev)*.00019;prev=t;draw()}if(!paused)requestAnimationFrame(frame)}
toggle.onclick=()=>{paused=!paused;draw();if(!paused)requestAnimationFrame(frame)}
window.addEventListener('resize',draw);draw();if(!paused)requestAnimationFrame(frame)
