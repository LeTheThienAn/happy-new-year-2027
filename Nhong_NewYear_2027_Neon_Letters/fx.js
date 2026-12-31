// Lớp hiệu ứng thêm: vệt lấp lánh, sao băng, pháo giấy, đèn lồng
if(!reduced){
const c=document.body.appendChild(document.createElement('canvas'));c.className='fx';
const k=c.getContext('2d'),COL=['#ffd76a','#ff5fa2','#6ee7ff','#b58cff','#8dffb0','#fff'];
let w,h,bits=[],meteor,prev=0,nextM=1500,lastTrail=0;
const fit=()=>{const r=Math.min(devicePixelRatio,2);w=innerWidth;h=innerHeight;c.width=w*r;c.height=h*r;k.setTransform(r,0,0,r,0,0)};
fit();addEventListener('resize',fit);
const rnd=(a,b)=>a+Math.random()*(b-a),pick=()=>COL[Math.random()*COL.length|0];
const add=o=>{if(bits.length<500)bits.push({u:0,v:0,g:0,s:4,r:rnd(0,6),spin:rnd(-.2,.2),color:pick(),life:60,type:'star',...o})};
function burst(X,Y,n=50,type='star'){for(let i=0;i<n;i++){const a=rnd(0,6.283),p=rnd(2,9);add({x:X,y:Y,u:Math.cos(a)*p,v:Math.sin(a)*p-2,g:.14,s:rnd(3,8),life:rnd(45,90),type})}}
function cannons(){for(const side of[0,1])for(let i=0;i<(w<700?45:90);i++)add({x:side*w,y:h*.85,u:(side?-1:1)*rnd(2,w<700?9:16),v:-rnd(8,19),g:.28,s:rnd(5,10),life:rnd(90,160),type:'paper'})}
const flash=()=>{const d=document.body.appendChild(document.createElement('div'));d.className='flash';setTimeout(()=>d.remove(),900)};
function star(s){k.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?s*.3:s;k.lineTo(Math.cos(a)*q,Math.sin(a)*q)}k.fill()}
addEventListener('pointermove',e=>{if(mode==='letter'||e.timeStamp-lastTrail<30)return;lastTrail=e.timeStamp;add({x:e.clientX,y:e.clientY,u:rnd(-.7,.7),v:rnd(.2,1.5),s:rnd(3,7),life:35})},{passive:true});
addEventListener('pointerdown',e=>burst(e.clientX,e.clientY,mode==='letter'?10:24),{passive:true});
const oldScene=scene;
scene=(s,...a)=>{oldScene(s,...a);bits=[];
 if(s==='letter'){flash();cannons()}
 if(s==='show'){flash();cannons();later(cannons,1800)}};
const oldChoose=choose;
choose=(el,i)=>{if(busy)return;const r=el.getBoundingClientRect();burst(r.x+r.width/2,r.y+r.height/2,70);oldChoose(el,i)};
(function tick(t){const dt=Math.min((t-prev)/16.7||1,3);prev=t;k.clearRect(0,0,w,h);
 if(mode!=='letter'){
  if(t>nextM){nextM=t+rnd(1800,3800);meteor={x:rnd(w*.3,w),y:rnd(0,h*.3),life:50}}
  if(meteor){meteor.x-=11*dt;meteor.y+=5*dt;meteor.life-=dt;const g=k.createLinearGradient(meteor.x,meteor.y,meteor.x+120,meteor.y-55);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');k.strokeStyle=g;k.lineWidth=2.5;k.beginPath();k.moveTo(meteor.x,meteor.y);k.lineTo(meteor.x+120,meteor.y-55);k.stroke();if(meteor.life<=0)meteor=null}
 }else if(Math.random()<.09*dt)add({x:rnd(0,w),y:-10,u:rnd(-.5,.5),v:rnd(.8,1.8),s:rnd(3,6),life:600,color:'#ffd76a'});
 bits=bits.filter(p=>{p.life-=dt;p.u*=.98**dt;p.v+=p.g*dt;if(p.type==='paper')p.v=Math.min(p.v,3.5);p.x+=p.u*dt;p.y+=p.v*dt;p.r+=p.spin*dt;
  if(p.life<=0||p.y>h+20)return false;
  k.save();k.translate(p.x,p.y);k.rotate(p.r);k.globalAlpha=Math.min(1,p.life/25);k.fillStyle=p.color;
  if(p.type==='paper'){k.scale(1,Math.cos(p.r*3));k.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66)}else star(p.s);
  k.restore();return true});
 requestAnimationFrame(tick)})(0);
}
