// Âm thanh mở thư. Nếu có file sfx/<id>.mp3 thì phát file đó, không có thì tự tổng hợp.
function tone(f,at,dur,vol,type='sine',to,dest=output){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(dest);o.start(t);o.stop(t+dur+.05)}
function noise(at,dur,vol,type,f,to){const t=ac.currentTime+at,b=ac.createBuffer(1,Math.ceil(ac.sampleRate*dur),ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type=type;q.frequency.setValueAtTime(f,t);if(to)q.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(q).connect(g).connect(output);s.start(t)}
const SYNTH={
 // AWP: tiếng nổ lớn, vang, rồi lên đạn
 quin(){noise(0,.08,.7,'highpass',1500);noise(0,1.2,.6,'lowpass',2500,120);tone(150,0,.5,.6,'sine',35);noise(.75,.06,.25,'bandpass',2500);noise(.95,.07,.3,'bandpass',1700)},
 // TETR.IO: xếp khối rồi xoá hàng
 hon(){[0,.08,.16].forEach(a=>tone(220,a,.06,.2,'square',110));[523,659,784,1047,1319].forEach((f,i)=>tone(f,.27+i*.055,.22,.12,'square'));noise(.27,.45,.18,'highpass',1200,7000)},
 // Raze Showstopper: nạp, phóng rocket, nổ
 le(){tone(200,0,.45,.15,'sawtooth',900);noise(.45,.6,.35,'bandpass',400,3000);noise(1.05,1.3,.7,'lowpass',1800,80);tone(110,1.05,.9,.6,'sine',30)},
 // TFT tìm được trận: chuông báo ngân
 xi(){[[392,0],[587,.14],[784,.28],[1175,.42]].forEach(([f,a])=>{tone(f,a,1.3,.16,'triangle');tone(f*2.01,a,.8,.05)})},
 // "Siuuu": âm s rồi giọng trượt từ i sang u
 tu(){noise(0,.22,.25,'highpass',5000);const v=ac.createGain();[[320,.9],[2300,.5]].forEach(([f,z],i)=>{const q=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;q.type='bandpass';q.Q.value=6;q.frequency.setValueAtTime(f,t+.3);if(i)q.frequency.exponentialRampToValueAtTime(750,t+.6);g.gain.value=z*3;v.connect(q).connect(g).connect(output)});tone(190,.18,.3,.35,'sawtooth',300,v);tone(300,.45,1.2,.45,'sawtooth',170,v)}
};
function sfx(id){
 if(!SYNTH[id])return note(784); // Chị Nghi và thư cả nhóm: tiếng cơ bản
 if(!on||!output)return;
 const a=new Audio('sfx/'+id+'.mp3');a.volume=.8;
 a.play().catch(()=>SYNTH[id]());
}
