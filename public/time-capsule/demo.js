const $=id=>document.getElementById(id), clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const part=(t,a,b)=>clamp((t-a)/(b-a));           // progress of one stage of a movement
const D=s=>new Date(s+'T00:00:00Z'), TODAY=D(new Date().toISOString().slice(0,10)), DAY=864e5;
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const nice=d=>`${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
const iso=d=>d.toISOString().slice(0,10);
const two=n=>String(n).padStart(2,'0');
const plural=(n,w)=>`${n.toLocaleString('en-GB')} ${w}${n===1?'':'s'}`;
function addMonths(d,m){const r=new Date(d),day=r.getUTCDate();r.setUTCDate(1);r.setUTCMonth(r.getUTCMonth()+m);
  r.setUTCDate(Math.min(day,new Date(Date.UTC(r.getUTCFullYear(),r.getUTCMonth()+1,0)).getUTCDate()));return r}
function waited(a,b){let m=(b.getUTCFullYear()-a.getUTCFullYear())*12+b.getUTCMonth()-a.getUTCMonth();if(b.getUTCDate()<a.getUTCDate())m--;
  if(m<1)return plural(Math.round((b-a)/DAY),'day');const y=Math.floor(m/12),r=m%12;return [y&&plural(y,'year'),r&&plural(r,'month')].filter(Boolean).join(' and ')}

/* ---------- the letter: t is 0 (not sealed) to 1 (sealed) ---------- */
const INK={post:'#1f2c3d'};
const svg=(inner,box='0 0 200 200')=>`<svg viewBox="${box}" aria-hidden="true">${inner}</svg>`;
let uid=0;

const MAIL=[['#ffd970','#f5c445'],['#a9d8f2','#86c3e6'],['#ffbccb','#f99fb4'],['#b5e5cb','#92d1af']];
const SPOTS=[[150,94,-12],[42,96,10],[148,160,8],[44,158,-14],[96,88,5],[98,166,-6]];
function post(t,v,o={}){
  const [c,d]=MAIL[v%4],ink=INK.post,slide=part(t,0,.4),fold=part(t,.4,.78),pop=part(t,.78,1),k=1-2*fold,joy=o.joy||0;
  const flap=`<path d="M28 72H172L108 ${72-58*k}Q100 ${72-64*k} 92 ${72-58*k}Z" fill="${fold>.5?d:c}"/>`;
  const ly=(8-6*joy)+68*slide;
  const s=pop?1+.35*Math.sin(Math.PI*pop):0;
  return svg(`<ellipse cx="100" cy="186" rx="74" ry="6" fill="${ink}" opacity=".1"/>
  <rect x="18" y="70" width="164" height="110" rx="14" fill="${d}"/>${fold<.5?flap:''}
  ${fold>=.5?"":`<g transform="translate(0 ${ly})"><rect x="34" y="0" width="132" height="98" rx="10" fill="#fff" stroke="${d}" stroke-width="2"/>
   <g fill="${ink}"><circle cx="82" cy="28" r="4.5"/><circle cx="118" cy="28" r="4.5"/></g><path d="M91 35q9 9 18 0" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
   <g fill="#ff6f7d" opacity=".45"><ellipse cx="70" cy="38" rx="7" ry="4"/><ellipse cx="130" cy="38" rx="7" ry="4"/></g></g>`}
  <path d="M18 84Q18 74 28 81L92 124Q100 129 108 124L172 81Q182 74 182 84V166Q182 180 168 180H32Q18 180 18 166Z" fill="${c}"/>
  <path d="M26 175 82 120M174 175 118 120" stroke="${d}" stroke-width="3" stroke-linecap="round"/>
  ${fold>=.5?flap:''}
  ${fold>=.5&&o.marks?`<g fill="none" stroke="${ink}" stroke-width="2" opacity="${.42*part(t,.5,.7)}">${SPOTS.slice(0,o.marks).map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><circle r="13"/><circle r="8.5"/><path d="M-5 0H5M16-5q4-4 8 0M16 1q4-4 8 0M16 7q4-4 8 0"/></g>`).join('')}</g>`:''}
  ${pop?`<g transform="translate(100 124) scale(${s})"><path d="M0 26C-34 4-28-22-11-22-4-22 0-17 0-13 0-17 4-22 11-22 28-22 34 4 0 26Z" fill="#e8475a" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"/>
   <circle cx="-8" cy="-4" r="2.6" fill="#fff"/><circle cx="8" cy="-4" r="2.6" fill="#fff"/><path d="M-5 3q5 5 10 0" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`:''}`,o.crop?'0 58 200 136':'0 0 200 196');
}

const photo=i=>svg([
  `<rect width="100" height="100" fill="#bfe3f7"/><circle cx="72" cy="28" r="13" fill="#ffd45c"/><path d="M0 72Q30 44 58 68T100 60V100H0Z" fill="#7cc58c"/>`,
  `<rect width="100" height="100" fill="#ffe2cf"/><rect y="72" width="100" height="28" fill="#c98f68"/><path d="M34 42h30v24q0 10-10 10H44q-10 0-10-10Z" fill="#fff"/><path d="M64 48q13 0 13 9t-13 9" fill="none" stroke="#fff" stroke-width="5"/>`,
  `<rect width="100" height="100" fill="#dcd6fa"/><rect x="24" y="18" width="52" height="58" rx="4" fill="#fff"/><path d="M29 23h19v22H29zM52 23h19v22H52zM29 49h19v22H29zM52 49h19v22H52z" fill="#8fbdf0"/>`][i],'0 0 100 100');


/* ---------- the ticket ---------- */
const dots=d=>`${two(d.getUTCDate())}.${two(d.getUTCMonth()+1)}.${String(d.getUTCFullYear()).slice(2)}`;
const no=c=>String(c.no).padStart(4,'0');
function qr(c){                       // a made-up code, drawn from the letter number; it links nowhere
  const n=25;let seed=c.no*7919+13,d='';const rnd=()=>(seed=(seed*1103515245+12345)&0x7fffffff)/0x7fffffff;
  const box=(x,y)=>`M${x} ${y}h7v7h-7z`;
  const dark=(x,y)=>{if(x<8&&y<8)return false;if(x>16&&y<8)return false;if(x<8&&y>16)return false;return rnd()<.5};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const finder=(x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16);
    if(finder){const fx=x<8?x:x-17,fy=y<8?y:y-17;const ring=(fx===0||fy===0||fx===6||fy===6||(fx>=2&&fx<=4&&fy>=2&&fy<=4));if(fx<7&&fy<7&&ring)d+=box(x,y);continue}
    if(dark(x,y))d+=box(x,y)}
  return `<svg class="qr" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="Made-up QR code"><path d="${d}"/></svg>`}
function ticket(el,c){
  const s=D(c.sealed),o=D(c.opens);
  el.innerHTML=`<div class="tb">TIME CAPSULE</div><div class="hole"></div><div class="td">DO NOT OPEN UNTIL</div><div class="to">${two(o.getUTCDate())} ${MON[o.getUTCMonth()].toUpperCase()} ${o.getUTCFullYear()}</div><div class="tn"></div><div class="th"></div>${qr(c)}<div class="scanme">SCAN TO FIND THIS LETTER</div><div class="tr"><span>SEALED ${nice(s).toUpperCase()}</span><span>No. ${no(c)}</span></div><div class="tear"></div><div class="tr" style="font-weight:600;margin-top:9px"><span>TIME CAPSULE</span><span>${dots(o)}</span></div>`;
  el.querySelector('.tn').textContent=c.name;const h=el.querySelector('.th');h.textContent=c.hint?`“${c.hint}”`:'';h.hidden=!c.hint}

/* ---------- sample letters ---------- */
let caps=[
  {name:'New flat',sealed:iso(addMonths(TODAY,-33)),opens:iso(addMonths(TODAY,48)),v:0,no:44},
  {name:'What a pint costs',sealed:iso(addMonths(TODAY,-4)),opens:iso(addMonths(TODAY,12)),v:1,no:46},
  {name:'Me at Christmas',sealed:iso(addMonths(TODAY,-12)),opens:iso(TODAY),v:2,no:45,hint:'Check the jumper'},
  {name:'Ten years on',sealed:iso(addMonths(TODAY,-55)),opens:iso(addMonths(TODAY,65)),v:3,no:42},
  {name:'Summer allotment',sealed:iso(addMonths(TODAY,-17)),opens:iso(addMonths(TODAY,-6)),v:0,no:43,opened:true,photos:[0,1,2],note:'Sample note. The beans have gone mad and the slugs got every lettuce. If you’re still doing this next year, plant fewer courgettes.',friends:[{name:'Sam',note:'Sample note. I still think the scarecrow looks like you.',photo:0}]}
];
let screen='shelf',cur=caps[0],to=null,opens=addMonths(TODAY,60),photos=[0,1],friends=[],fPic=false,fSent=false,pi=0,busy=0,skipTo=null,fresh=false;
const PROMPTS=['What’s on your desk right now?','What worries you that won’t matter by then?','What did a pint cost today?','What do you hope has changed?','Your first day in a new job'];
const days=c=>Math.max(0,Math.round((D(c.opens)-TODAY)/DAY));
const isReady=c=>!c.opened&&(days(c)===0||skipTo===c);
const marks=(c,at=TODAY)=>{const s=D(c.sealed);let m=(at.getUTCFullYear()-s.getUTCFullYear())*12+at.getUTCMonth()-s.getUTCMonth();if(at.getUTCDate()<s.getUTCDate())m--;return Math.min(6,1+Math.floor(m/12))};
const shut=c=>post(1,c.v,{crop:1,marks:marks(c)}), wide=c=>post(0,c.v,{joy:1});
const newName=()=>$('name').value.trim()||'My letter', newV=()=>caps.length%4;
const and=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a.at(-1):a[0];

function shelf(){
  const box=c=>{const b=document.createElement('button');b.className='item';
    b.innerHTML=(c.opened?wide(c):shut(c))+'<span><span class="name"></span><span class="when"></span></span>';
    b.querySelector('.name').textContent=c.name;b.querySelector('.when').textContent=c.opened?'Opened '+nice(D(c.opens)):isReady(c)?'Ready to open':`Opens ${nice(D(c.opens))}`;
    if(isReady(c))b.querySelector('.when').style.color='var(--accent)';
    b.onclick=()=>openLetter(c);return b};
  $('sealedItems').replaceChildren(...caps.filter(c=>!c.opened).sort((a,b)=>isReady(b)-isReady(a)).map(box));
  $('openedItems').replaceChildren(...caps.filter(c=>c.opened).map(box))}
function openLetter(c){cur=c;go('letter')}
function makeDraw(){
  $('slots').replaceChildren(...[0,1,2].map(i=>{const b=document.createElement('button'),on=photos.includes(i);b.className='slot';b.innerHTML=on?photo(i):'Photo';
    b.setAttribute('aria-label',on?`Remove photo ${i+1}`:`Add photo ${i+1}`);b.onclick=()=>{photos=on?photos.filter(x=>x!==i):[...photos,i].sort();makeDraw()};return b}));
  let hit=false;document.querySelectorAll('#chips button').forEach(b=>{const on=iso(addMonths(TODAY,+b.dataset.m))===iso(opens);hit=hit||on;b.setAttribute('aria-pressed',on)});
  $('dayChip').setAttribute('aria-pressed',!hit);$('day').value=iso(opens);$('opensOn').textContent=nice(opens);$('prompt').textContent=PROMPTS[pi];
  $('friendList').replaceChildren(...friends.map(f=>{const d=document.createElement('div');d.className='row fr';d.innerHTML='<span></span><button class="link">Remove</button>';d.firstChild.textContent=f.name+' added something';
    d.lastChild.onclick=()=>{friends=friends.filter(x=>x!==f);makeDraw()};return d}))}
function drawSeal(p){const f=$('fx');f.style.visibility=p?'visible':'hidden';f.style.opacity=clamp(p*6);$('fxArt').innerHTML=post(p,newV(),{marks:1})}
function drawOpen(p){$('openStage').innerHTML=post(1-p,cur.v,{joy:p,marks:marks(cur,D(cur.opens))});$('openMeter').style.transform=`scaleX(${p})`}
function letterDraw(){
  const c=cur,s=D(c.sealed),o=D(c.opens),r=isReady(c);
  $('sealedView').hidden=c.opened||r;$('readyView').hidden=!r;$('readyView').style.display='flex';$('openedView').hidden=!c.opened;
  const who=[...new Set((c.friends||[]).map(f=>f.name))];
  if(c.opened){$('dArt').innerHTML=wide(c);$('dName').textContent=c.name;$('dWait').textContent=`Waited ${waited(s,o)}`;$('dPhotos').innerHTML=(c.photos||[0,1]).map(photo).join('');
    const n=[{note:c.note||'Sample note. Your own words would be here, just as you left them.'},...(c.friends||[])];
    $('dNotes').replaceChildren(...n.map(f=>{const d=document.createElement('div');d.className='note';if(f.name){const b=document.createElement('b');b.textContent='From '+f.name;d.append(b)}d.append(f.note);if(f.photo!=null)d.insertAdjacentHTML('beforeend',photo(f.photo));return d}))}
  else if(r){$('oSub').textContent=`${c.name}, sealed ${nice(s)}`;drawOpen(0)}
  else{$('sArt').innerHTML=shut(c);$('sDays').textContent=plural(days(c),'day');$('sFriends').textContent=who.length?`${and(who)} added something, hidden until it opens`:'until you can open it';
    ticket($('ticket'),c);$('slotOut').classList.toggle('printing',fresh);fresh=false}}
function friendDraw(){
  const v=to?to.v:newV(),d=nice(to?D(to.opens):opens),op=to?.opened;
  $('fForm').style.display=fSent?'none':'flex';$('fDone').hidden=!fSent;$('fDone').style.display='flex';
  $('fArt').innerHTML=post(0,v);$('fArt2').innerHTML=post(.35,v);
  $('fTitle').textContent=op?'Tom’s time capsule is open':to?'Tom’s time capsule is waiting':'Tom’s making a time capsule';
  $('fSub').textContent=op?'You can still add a note and a photo. Tom will see them straight away.':`Add a note and a photo. Nobody reads it until ${d}.`;
  $('fThanks').textContent=(op?'Tom can read it now.':`Tom will read it on ${d}.`)+' You can use the same link to add more any time.';
  $('fPhoto').innerHTML=fPic?photo(2):'Photo';$('fPhoto').setAttribute('aria-label',fPic?'Remove photo':'Add photo')}
function render(){
  document.querySelectorAll('.jump button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go===screen));
  document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===screen));
  drawSeal(0);({shelf,make:makeDraw,letter:letterDraw,friend:friendDraw,booth:boothDraw})[screen]()}
function go(id){
  if(id==='friend'&&screen!=='friend')fSent=false;
  clearInterval(camT);boothBusy=false;busy++;if(id==='make')to=null;if(id==='letter')to=cur;       // which letter the friend's link belongs to
  $('scan').hidden=true;$('toast').classList.remove('on');screen=id;render();$(id).scrollTop=0}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go);if(e.target.closest('[data-invite]'))go('friend')});

/* ---------- press and hold ---------- */
function hold(els,ms,draw,done){
  let p=0,down=false,last=0,run=false,fin=false,token=-1;
  const step=now=>{
    if(token!==busy){run=down=false;p=0;return}
    const dt=now-last;last=now;p=clamp(p+(down?dt/ms:-dt/350));draw(p);
    if(p===1){run=false;fin=true;navigator.vibrate?.(30);const k=busy;setTimeout(()=>{fin=false;p=0;if(k===busy)done()},900);return}
    if(p===0&&!down){run=false;return}
    requestAnimationFrame(step)};
  const start=()=>{if(fin&&token===busy)return;if(token!==busy){p=0;fin=false}token=busy;down=true;if(!run){run=true;last=performance.now();requestAnimationFrame(step)}};
  const stop=()=>{down=false};
  els.forEach(el=>{
    el.addEventListener('pointerdown',e=>{if(e.button)return;el.setPointerCapture(e.pointerId);start()});
    ['pointerup','pointercancel','lostpointercapture'].forEach(n=>el.addEventListener(n,stop));
    el.addEventListener('contextmenu',e=>e.preventDefault());
    el.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')){e.preventDefault();if(!e.repeat)start()}});
    el.addEventListener('keyup',stop);el.addEventListener('blur',stop)});
}
hold([$('sealBtn')],2000,drawSeal,()=>{
  cur={name:newName(),hint:$('hint').value.trim(),sealed:iso(TODAY),opens:iso(opens),v:newV(),no:42+caps.length,photos:[...photos],note:$('note').value.trim(),friends};
  friends=[];caps.splice(caps.filter(c=>!c.opened).length,0,cur);$('note').value=$('hint').value='';fresh=true;go('letter')});
hold([$('openStage'),$('openBtn')],1600,drawOpen,()=>{cur.opened=true;go('letter')});
$('sealBtn').style.touchAction=$('openBtn').style.touchAction='none';

/* ---------- scan ---------- */
$('scanBtn').onclick=()=>{busy++;const k=busy,pick=caps.filter(c=>!c.opened).slice(0,3);$('scan').hidden=false;$('scanTicket').innerHTML='';
  $('pick').replaceChildren(...pick.map(c=>{const b=document.createElement('button');b.textContent=c.name;b.onclick=()=>{ticket($('scanTicket'),c);setTimeout(()=>{if(k!==busy)return;navigator.vibrate?.(30);openLetter(c);toast(isReady(c)?'Found it. It’s ready to open!':'Found it. No peeking yet!')},1100)};return b}));$('scanClose').focus()};
const closeScan=()=>{busy++;$('scan').hidden=true;$('scanBtn').focus()};
$('scanClose').onclick=closeScan;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('scan').hidden)closeScan()});

$('skip').onclick=()=>{skipTo=cur;go('letter')};
$('chips').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){opens=addMonths(TODAY,+b.dataset.m);makeDraw()}});
$('day').min=iso(new Date(TODAY.getTime()+DAY));$('day').max=iso(addMonths(TODAY,300));
$('day').addEventListener('change',e=>{const v=e.target.value;if(v&&v>=e.target.min&&v<=e.target.max)opens=D(v);else toast('Pick a day from tomorrow to 25 years away');makeDraw()});
$('nextPrompt').onclick=()=>{pi=(pi+1)%PROMPTS.length;$('prompt').textContent=PROMPTS[pi]};
$('fPhoto').onclick=()=>{fPic=!fPic;friendDraw()};
$('fSend').onclick=()=>{const n=$('fName').value.trim(),t=$('fNote').value.trim();
  if(!n||(!t&&!fPic)){toast(n?'Add a note or a photo first':'Add your name first');$(n?'fNote':'fName').focus();return}
  const add={name:n,note:t,photo:fPic?2:null};if(to)to.friends=[...(to.friends||[]),add];else friends=[...friends,add];
  $('fName').value=$('fNote').value='';fPic=false;fSent=true;$('toast').classList.remove('on');render();$('friend').scrollTop=0};
$('fBack').onclick=()=>to?openLetter(to):go('make');
let tt;function toast(m){$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),2200)}
$('print').onclick=()=>toast('Mockup only, nothing printed');
$('obsidian').onclick=()=>toast('Mockup only, this would open the note');

/* ---------- booth: four photos in greyscale, one strip ---------- */
let shots=[],camT=0,boothBusy=false;
function boothDraw(){
  const n=shots.length;
  $('boothCount').textContent=`${n} of 4`;
  $('boothShoot').hidden=n===4;$('boothStrip').hidden=n<4;
  $('camArt').innerHTML=n<4?photo(n%3):'';
  $('dots').innerHTML=[0,1,2,3].map(i=>`<i class="${i<n?'on':''}"></i>`).join('');
  $('shootBtn').disabled=boothBusy;$('shootBtn').textContent=n?`Take photo ${n+1}`:'Start';
  $('strip').innerHTML=shots.map(i=>`<div class="sframe">${photo(i)}</div>`).join('')+`<div class="cap"><b>Time Capsule</b><span>${nice(TODAY)}</span></div>`;
}
function boothShoot(){
  if(boothBusy||shots.length>=4)return;
  boothBusy=true;$('shootBtn').disabled=true;
  const cd=$('cd');let k=3;cd.hidden=false;cd.textContent=k;
  camT=setInterval(()=>{k--;
    if(k>0){cd.textContent=k;return}
    clearInterval(camT);cd.hidden=true;
    const f=$('flash');f.classList.add('on');setTimeout(()=>f.classList.remove('on'),180);
    shots.push(shots.length%3);boothBusy=false;boothDraw()},900)}
$('shootBtn').onclick=boothShoot;
$('retake').onclick=()=>{shots=[];$('stripOut').classList.remove('printing');boothDraw()};
$('printStrip').onclick=()=>{const o=$('stripOut');o.classList.remove('printing');void o.offsetWidth;o.classList.add('printing');toast('Mockup only, nothing printed')};

render();
