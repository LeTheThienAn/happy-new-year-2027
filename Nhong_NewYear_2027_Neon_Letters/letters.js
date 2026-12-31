const stationery=[
 ['#482d83','#f6f3ff','Chị Quìn','Chá Na','<circle r="12"/><circle r="3"/><path d="M0-17V-7M0 7V17M-17 0H-7M7 0H17"/>'],
 ['#78428e','#fff6fe','Xì','Cô gái 3 sao','<path d="M-14 9L-16-8L-7 0L0-12L7 0L16-8L14 9Z M-12 13H12"/>'],
 ['#94435b','#fff7f1','Chị Nghi','','<path d="M0 16V4M0 12Q-9 12-11 5Q-3 4 0 12M0 10Q8 10 12 2Q4 2 0 10M0 4Q-11 1-10-12Q-4-10 0-4Q4-10 10-12Q11 1 0 4M-5-9L0-15L5-9"/>'],
 ['#962432','#fff5ef','Tú','Bấy Bì Của Nhong','<path d="M-9-12H9Q9 4 0 6Q-9 4-9-12ZM-9-9H-15Q-15 0-6 1M9-9H15Q15 0 6 1M0 6V13M-7 13H7"/>'],
 ['#254598','#f2f6ff','Le','My Brother','<path d="M-17-4L0-12L17-4L0 4ZM-10 0V8Q0 15 10 8V0M16-3V9"/>'],
 ['#334086','#f3f5ff','Hòn','Chiếc máy tạo tiếng cười','<path d="M-2-14A14 14 0 1 0 14 2A12 12 0 0 1-2-14ZM9-15V-5M4-10H14"/>']
]
function personalLetter(i){
 const [ink,tint,name,alias,mark]=stationery[i],f=F[i],bg='card-'+(i+1)+'.jpg'

 scene('letter',`<article class="postcard pc${i}" style="--ink:${ink};--tint:${tint}">
 <div class="painting"><img src="${bg}" alt="${letters[i][4]}">
 <div class="dedication"><div class="dateline">Gửi</div><h2 tabindex="-1">${name}</h2>${alias?'<div class="petname">'+alias+'</div>':''}</div></div>
 <div class="sheet"><div class="seal" aria-hidden="true"><svg viewBox="-20 -20 40 40">${mark}</svg></div>
 <blockquote>${f.s}</blockquote>
 <div class="filigree" aria-hidden="true">✧</div>
 <div class="prose">${f.l.split('\n\n').map(p=>'<p>'+p+'</p>').join('')}</div>
 <p class="autograph">${f.g}</p>
 <div class="extras"><button onclick="surprise()">${f.btn}</button><button class="primary" onclick="gift()"><svg viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M4 6l8 5 8-5"/><circle cx="12" cy="14" r="2"/></svg>Nhận lì xì</button></div>
 <div id="result" aria-live="polite"></div>
 <div class="extras shared-letter"><button class="primary" onclick="letter(count)"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M3 7l9 6 9-6"/></svg>Gửi tất cả mọi người</button></div>
 <footer><button onclick="deck()">Chọn bao khác</button><span>✦</span><button onclick="scrollTo(0,0)">Đọc lại</button></footer>
 </div></article>`,'linear-gradient(#09072066,#080717ef),url('+bg+') center/cover')
 fx=f.fx
 const audible=f.id!=='hon'
 if(audible)note(523)
 boom(W*.2,H*.25,'ring',audible)
 boom(W*.8,H*.25,'heart',audible)
 $('.postcard h2').focus({preventScroll:true})
}
