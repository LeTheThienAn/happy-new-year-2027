const count=letters.length-1
const $=q=>document.querySelector(q),m=$('main'),cv=$('canvas'),g=cv.getContext('2d'),d=$('dialog'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,who=letters.slice(0,count).findIndex(a=>a[0]===new URLSearchParams(location.search).get('to'))
let mode,delay,current=0,opened=new Set(),ac,on=false,manual=false,beat=0
try{opened=new Set(JSON.parse(localStorage.nhong27||'[]').filter(i=>Number.isInteger(i)&&i>=0&&i<count))}catch{}
function save(){try{localStorage.nhong27=JSON.stringify([...opened])}catch{}}
function icon(){$('#sound').innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9h4l6-5v16l-6-5H3Z"/><path d="'+(on?'M16 8q4 4 0 8M19 5q7 7 0 14':'M17 10l5 5m0-5-5 5')+'"/></svg>';$('#sound').setAttribute('aria-label',on?'Tắt âm thanh':'Bật âm thanh')}
const bgm=new Audio('nhong.mp3');bgm.loop=true;bgm.volume=.46;
const FULL=.46,SOFT=.12;let musicGain,fade
let quietLetter=false,output,lastPop=-1
function setMusicVolume(v){
 if(musicGain){musicGain.gain.setTargetAtTime(v,ac.currentTime,.12);return}
 clearInterval(fade)
 fade=setInterval(()=>{const d=v-bgm.volume;if(Math.abs(d)<.03){bgm.volume=v;clearInterval(fade)}else bgm.volume+=Math.sign(d)*.03},30)
}
function syncAudio(){
 const active=on
 setMusicVolume(quietLetter?SOFT:FULL)
 if(output)output.gain.value=active?1:0
 if(!active){bgm.pause();return}
 if(bgm.paused)bgm.play().catch(e=>{if(e.name!=='AbortError'){on=false;icon();syncAudio()}})
}
function toggle(){
 manual=true;on=!on;icon()
 if(on)try{
   ac??=new AudioContext()
   if(!output){output=ac.createGain();output.connect(ac.destination)}
   // iPhone không cho chỉnh bgm.volume, nên khi chạy trên web thì chỉnh qua GainNode
   if(!musicGain&&location.protocol.startsWith('http')){const src=ac.createMediaElementSource(bgm);musicGain=ac.createGain();musicGain.gain.value=quietLetter?SOFT:FULL;src.connect(musicGain).connect(ac.destination);clearInterval(fade);bgm.volume=1}
   ac.resume()
 }catch{}
 syncAudio()
}
function softFirework(){
 if(!on||!output||ac.currentTime-lastPop<.22)return
 lastPop=ac.currentTime
 const rate=ac.sampleRate,buf=ac.createBuffer(1,Math.ceil(rate*.7),rate),samples=buf.getChannelData(0)
 let low=0,crackle=0
 for(let i=0;i<samples.length;i++){
  const t=i/rate,noise=Math.random()*2-1
  low+=.036*(noise-low)
  if(t>.085&&Math.random()<12/rate)crackle=.14+Math.random()*.16
  samples[i]=Math.min(1,t*500)*(low*2.3*Math.exp(-10*t)+noise*(.22*Math.exp(-48*t)+crackle*Math.exp(-3*t)))
  crackle*=Math.exp(-260/rate)
 }
 const src=ac.createBufferSource(),gain=ac.createGain()
 src.buffer=buf;gain.gain.value=.062
 src.connect(gain).connect(output);src.start()
}
function note(h,z=.045){if(!on||!output)return;let a=ac.createOscillator(),b=ac.createGain(),t=ac.currentTime;a.frequency.value=h;b.gain.setValueAtTime(.0001,t);b.gain.exponentialRampToValueAtTime(z,t+.03);b.gain.exponentialRampToValueAtTime(.0001,t+1.55);a.connect(b).connect(output);a.start();a.stop(t+1.6)}
const C=cv,x=g,R=a=>a[Math.random()*a.length|0];let mx=0,fx='',last=0;let W,H,P=[],K=[],stars;const low=innerWidth<700;
function size(){W=C.width=innerWidth;H=C.height=innerHeight;stars=Array.from({length:low?150:320},()=>[Math.random()*W,Math.random()*H,Math.random()*6])}size();onresize=size;
function boom(X,Y,type=R(['chrys','willow','heart','ring','glitter']),audible=true){if(reduced)return;const hue=type=='willow'?205:type=='heart'?80:R([80,100,205,220]),n=low?80:170,big=2+Math.random()*3;
for(let i=0;i<n;i++){const a=i/n*6.283;let v=type=='ring'?big:Math.random()*big,u=Math.cos(a)*v,w=Math.sin(a)*v;
if(type=='heart'){u=Math.sin(a)**3*big;w=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16*big}
P.push({x:X,y:Y,u,w,l:type=='willow'?130:75,h:hue,g:type=='willow'?.035:type=='heart'?.008:.025})}
if(audible)softFirework()}
const rocket=(X=W*(.15+Math.random()*.7),Y=H*(.12+Math.random()*.35))=>{const v=Math.sqrt(.3*(H-Y));K.push({x:X,y:H,v})};
function digits(){const o=document.createElement('canvas'),g=o.getContext('2d');o.width=400;o.height=130;g.font='700 130px "Playfair Display"';g.textAlign='center';g.fillText('2027',200,110);const d=g.getImageData(0,0,400,130).data,s=Math.min(W/440,2);
for(let j=0;j<130;j+=4)for(let i=0;i<400;i+=4)if(d[(j*400+i)*4+3]>128)P.push({x:Math.random()*W,y:H,tx:W/2+(i-200)*s,ty:H*.25+(j-65)*s,l:240,h:43})}
;(function loop(t){x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,0,W,H);x.globalCompositeOperation='lighter';
if(mode==="home"&&t-last>1350){last=t;rocket(W*(Math.random()>.5?.83:.17),H*(.19+Math.random()*.28))}if(mode==="show"&&t-last>420){rocket();last=t}x.fillStyle='#fff';for(const s of stars){x.globalAlpha=.15+.2*Math.sin(t/600+s[2]);x.fillRect(s[0]+mx*s[2]/6,s[1],1.5,1.5)}x.globalAlpha=1;
K=K.filter(k=>{k.y-=k.v;k.v-=.15;x.fillStyle='#d7f2c6';x.fillRect(k.x,k.y,3,8);if(k.v<1){boom(k.x,k.y);return false}return true});
P=P.filter(p=>{if(p.tx){p.x+=(p.tx-p.x)*.05;p.y+=(p.ty-p.y)*.05}else{p.u*=.98;p.w=p.w*.98+p.g;p.x+=p.u;p.y+=p.w}
x.fillStyle=`hsla(${p.h},100%,68%,${Math.min(1,p.l/50)})`;x.fillRect(p.x,p.y,2.4,2.4);return--p.l>0});
if(fx){x.font='20px serif';for(let i=0;i<(low?18:36);i++){x.fillStyle=`hsla(${i%2?43:fx[1]},100%,75%,.6)`;x.fillText(fx[0],(i*137+Math.sin(t/900+i)*30)%W,(i*91+t/(25+i%5*9))%H)}}
if(!reduced)requestAnimationFrame(loop)})(0);

document.addEventListener('pointerdown',e=>{if(mode!=='letter'&&!e.target.closest('button'))boom(e.clientX,e.clientY)})
F.forEach((f,i)=>{const l=letters[i];l[5]=f.t;l[6]=f.l;l[7]=f.btn;l[8]=f.r?.length?f.r[0]+'|'+f.r.slice(1).join(' • '):l[8]})
letters[count][6]=LAST
let timers=[],busy=false
const later=(fn,t)=>timers.push(setTimeout(fn,t))

function scene(s,html,bg='transparent'){clearTimeout(delay);timers.forEach(clearTimeout);timers=[];busy=false;fx='';P=[];K=[];mode=s;quietLetter=s==='letter';syncAudio();document.body.dataset.scene=s;$('#veil').style.background=bg;m.innerHTML='<section>'+html+'</section>';scrollTo(0,0)}
function home(){scene('home','<div class="year">2027</div><h1><span>Lì xì</span> năm mới</h1><p class="sub">Một chút may mắn từ Nhong gửi đến '+(who<0?'bạn':letters[who][1])+'</p><div class="herobox"><span class="spark" style="left:7%;top:28%">✦</span><div class="goat mascot">'+goat+'</div><span class="spark" style="right:13%;bottom:22%">✧</span></div><br><button class="cta" onclick="show(false)"><svg viewBox="0 0 24 24"><path d="M2 8h20v4H2zM4 12v9h16v-9M12 8v13M12 8Q2 8 6 3Q10 1 12 8Q14 1 18 3Q22 8 12 8"/></svg>Mở quà năm mới</button><div class="hint">Chạm vào bầu trời để bắn pháo hoa</div>')}
function show(end){if(!manual)toggle();scene('show','<div class="greeting"><h1>Chúc mừng năm mới!</h1><p class="sub">'+(end?'Cảm ơn vì đã là một phần trong thanh xuân của Nhong.':'Mong năm nay sẽ thật dịu dàng với bạn.')+'</p></div><button class="round skip" onclick="deck()">'+(end?'Về chọn bao':'Bỏ qua')+'</button>','#08061d44');if(!reduced){rocket();later(digits,650)}if(!end)delay=setTimeout(deck,reduced?700:5100)}

function deck(){
const done=opened.size>0
scene('deck',`<div class="year">2027</div><h2>${who<0?'Lì xì của ai đây?':F[who].n+' ơi, có quà nè!'}</h2>
<div class="stage"><div class="host"><button class="pet" aria-label="Trò chuyện với Dê" onclick="talk()">${goat}</button><div id="msg" aria-live="polite">${done?'Nhong còn để dành một lá thư cho cả nhóm!':'Béeeee… Tìm bao có tên mình rồi mở ra nha!'}</div></div>
${F.map((f,i)=>`<button class="env e${i} ${i===who?'chosen':''}" style="--a:${f.a};--b:${f.b};--c:${letters[i][2]};--i:${i}" onclick="choose(this,${i})"><span class="sleeve"><img class="cover" src="bao-${i+1}.webp" alt=""><strong>${f.n}</strong><small>${opened.has(i)?'✓ Đã nhận':'✦  2027  ✦'}</small></span>${photos(i)}</button>`).join('')}</div>
${done?'<button class="cta" onclick="letter(count)">✉ &nbsp; Gửi tất cả mọi người</button><br>':''}
<button class="quiet" onclick="home()">Xem lại từ đầu</button><button class="quiet" onclick="resetAll()">Đặt lại • ${opened.size}/6</button>`,'#03082768')}

function resetAll(){if(confirm('Xóa dấu đã nhận trên máy này?')){opened.clear();save();deck()}}
let j=0;function talk(){$('#msg').textContent=['Béeeee… năm mới vui vẻ!','Không có tiền đâu, có tình cảm thôi =)))','Nhong ngồi làm cái này muốn khùng luôn đó!','Đọc xong nhớ cảm ơn Nhong nha!'][j++%4];note(790)}
function choose(el,i){if(busy)return;busy=true;el.closest('.stage').classList.add('picked');el.classList.add('opening');quietLetter=true;syncAudio();sfx(F[i].id);delay=setTimeout(()=>letter(i),reduced?0:820)}
function heart(){const pts=[[200,65],[289,32],[344,110],[200,196],[56,110],[111,32]];return '<svg class="heart" viewBox="0 0 400 235"><polyline pathLength="1" points="'+[...pts,pts[0]].join(' ')+'" stroke="#A7E600"/>'+pts.map(([x,y],i)=>txt(x,y,22,'★')+txt(x,y+19,15,F[i].n,'white')).join('')+'</svg>'}

function letter(i){current=i;if(i<count){opened.add(i);save();return personalLetter(i)}save();let [k,n,c,s,tag,title,body,action]=letters[i];scene('letter','<article class="paper" style="--c:'+c+';margin:auto"><div class="art art'+i+'">'+(i===count?heart():'<img class="canva" src="card-'+(i+1)+'.jpg" alt="'+tag+'">')+'</div><div class="copy"><h2>'+title+'</h2><div class="subtitle">'+(F[i]?.s||'Sáu người bạn, một năm đầy kỷ niệm.')+'</div>'+body.split('\n\n').map(p=>'<p>'+p+'</p>').join('')+'<p class="sign">'+(F[i]?.g||'Thương mến, Nhong')+'</p><div class="actions"><button onclick="surprise()">'+action+'</button>'+(i<count?'<button class="fill" onclick="gift()">Nhận lì xì</button>':'')+'<div id="result" aria-live="polite"></div><button onclick="deck()">'+('Chọn bao khác')+'</button><button onclick="scrollTo(0,0)">Đọc lại</button></div></div></article>',i===count?'radial-gradient(ellipse at top,'+c+'cc,#08081dea)':'linear-gradient(#06071b88,#06071bea),url(card-'+(i+1)+'.jpg) center/cover');fx=F[i]?.fx||['✦',42];note(523);boom(W*.2,H*.25,'ring');boom(W*.8,H*.25,'heart')}
function surprise(){if(current===count)return show(true);let [a,b]=letters[current][8].split('|');if(current===1)b=[...F[1].roll].sort(()=>Math.random()-.5).slice(0,3).join(' • ');$('#result').innerHTML=current===5?F[5].r.slice(0,4).map(row=>'<span class="blocks">'+row+'</span>').join('')+'<b>'+F[5].r[4]+'</b>'+F[5].r[5]:'<b>'+a+'</b>'+b;$('#result').scrollIntoView({block:'nearest'});note(880);boom(W/2,H*.65,'heart')}
let prize
function gift(){prize=['999 cái ôm từ Nhong','365 ngày bình an','888 điều may mắn','Cả năm gặp đồng đội tốt','Tình yêu được hồi đáp','Ví tiền luôn đầy'][Math.random()*6|0];d.innerHTML='<div class="mascot mini">'+goat+'</div><p>LÌ XÌ 2027 • '+letters[current][1]+'</p><h2 style="font-size:32px">'+prize+'</h2><p>Chỉ quy đổi thành tình cảm của Nhong =)))</p><button class="fill" onclick="downloadTicket()">Lưu vé PNG</button><button onclick="d.close()">Đóng</button>';d.showModal();note(740)}
async function downloadTicket(){await Promise.all([document.fonts.load('700 80px "Playfair Display"'),document.fonts.load("italic 45px Montserrat"),document.fonts.ready]);let a=document.createElement('canvas');a.width=1080;a.height=1350;let p=a.getContext('2d');p.fillStyle='#0d1f52';p.fillRect(0,0,1080,1350);p.strokeStyle=p.fillStyle='#A7E600';p.lineWidth=5;p.strokeRect(36,36,1008,1278);p.textAlign='center';p.font='54px "Playfair Display"';p.fillText('✦   LÌ XÌ 2027   ✦',540,163);p.font='bold 180px "Playfair Display"';p.fillText('2027',540,555);p.font='110px "Playfair Display"';p.fillText('✧  ♥  ✧',540,725);p.font='bold 80px "Playfair Display"';p.fillText(letters[current][1],540,924);p.font='60px Montserrat';p.fillText(prize,540,1060,972);p.font='italic 45px Montserrat';p.fillText('Thương mến, Nhong',540,1210);let link=document.createElement('a');link.href=a.toDataURL();link.download='li-xi-'+letters[current][0]+'.png';link.click()}
icon();home()
