// The filter folds the typed words the way archer.py's norm() folds the page text, and reads its state from the address: index.html#element=stair&q=beton
const $=s=>[...document.querySelectorAll(s)],q=$('#q')[0],sel=$('select[data-f]'),items=$('[data-q]');
function run(){const w=q.value.normalize('NFKD').replace(/[^\x00-\x7f]/g,'').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
for(const e of items)e.hidden=!(w.every(x=>e.dataset.q.includes(' '+x))&&sel.every(s=>!s.value||(e.dataset[s.dataset.f]||'').includes('|'+s.value+'|')));fit();relay()}
// Each filter shows as its word; a click lets its terms fall down under it, and a term picked sets the hidden select behind it, and picked again clears it.
function dd(){for(const s of sel){const w=document.createElement('span'),b=document.createElement('button'),l=document.createElement('span');
w.className='dd';b.type='button';b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');l.className='dl';l.hidden=true;l.setAttribute('role','listbox');
[...s.options].filter(o=>o.value).forEach((o,i)=>{const t=document.createElement('button');t.type='button';t.textContent=o.text;t.dataset.v=o.value;t.style.setProperty('--i',Math.min(i,12));
t.onclick=e=>{e.stopPropagation();s.value=s.value==o.value?'':o.value;shut();s.dispatchEvent(new Event('change'))};l.append(t)});
b.onclick=e=>{e.stopPropagation();const on=l.hidden;shut();if(on){l.hidden=false;b.setAttribute('aria-expanded','true')}};
s.hidden=true;s.after(w);w.append(b,l);s.dd=b;s.dl=l}
document.addEventListener('click',shut);document.addEventListener('keydown',e=>{if(e.key=='Escape')shut()});mark()}
function shut(){for(const s of sel)if(s.dl){s.dl.hidden=true;s.dd.setAttribute('aria-expanded','false')}}
function mark(){for(const s of sel)if(s.dd){const o=s.options[s.selectedIndex];s.dd.textContent=o?o.text:s.dataset.f;s.dd.classList.toggle('set',!!s.value);
for(const t of s.dl.children)t.classList.toggle('on',t.dataset.v==s.value)}}
function fit(){mark();const c=fit.c||=document.createElement('canvas').getContext('2d');for(const s of sel){const o=s.options[s.selectedIndex];if(!o)continue;
const st=getComputedStyle(s);c.font=st.font;s.style.width=Math.ceil(c.measureText(o.text).width+parseFloat(st.paddingRight))+'px'}}
function lay(){for(const g of $('.grid')){g.classList.add('mosaic');g.style.margin='';g.style.gridTemplateColumns='';
const s=getComputedStyle(g),n=+s.getPropertyValue('--n'),u=parseFloat(s.gridAutoRows),gap=parseFloat(s.columnGap),W=Math.floor((g.clientWidth-(n-1)*gap)/n/4)*4,
at=g.getBoundingClientRect(),off=(v,k)=>((k-(v%k))%k+k)%k;
g.style.marginLeft=off(at.left+scrollX,4)+'px';g.style.marginTop=parseFloat(s.marginTop)+off(at.top+scrollY,u)+'px';g.style.gridTemplateColumns=`repeat(${n},${W}px)`;const cs=[...g.querySelectorAll(':scope>.card')],
ar=cs.map(c=>c._ar=ratio(c.firstElementChild)),
sz=a=>n<12?a>1.2?[2,4,4]:[2,2,4]:a>1.2?[3,4,6]:[2,3,4];
cs.forEach((c,i)=>{c.style.gridArea='';c.firstElementChild.style.width='';c.firstElementChild.style.maxWidth='';c.firstElementChild.style.marginLeft='';c.style.setProperty('--c',sz(ar[i])[[1,0,1,2,0,1,0][i%7]])});
cs.forEach((c,i)=>{const h=Math.max(u,Math.round(c.offsetWidth/ar[i]/u)*u)+'px';c.firstElementChild.style.height=h;c.style.setProperty('--ih',h)});
cs.map((c,i)=>Math.max(1,Math.ceil((parseFloat(c.style.getPropertyValue('--ih'))+c.lastElementChild.offsetHeight)/u))).forEach((r,i)=>cs[i].style.setProperty('--r',r));
if(g===grid)edge(pack(g,n,u,gap,W,cs,ar,sz),n,W,gap,u,g)}}
// Along each side of the gallery, the images in that half of it with no image beside them on that side, from the top: at least every third of them runs out
// to the window's edge, and no two in a row do; as many run out as that allows. An image can run out when no other card lies between it and
// the gallery's side (one further in then spans the empty columns as well) and when, so widened, it still differs in width by 30% from the
// images above and below it.
function edge(done,n,cw,gap,u,g){const vw=document.documentElement.clientWidth,gl=g.getBoundingClientRect().left,V=Math.ceil(120/u),st=cw+gap,
L=d=>gl+d.x*st,R=d=>L(d)+d.w*cw+(d.w-1)*gap,ov=(a,b)=>Math.min(a.y+a.ir,b.y+b.ir)-Math.max(a.y,b.y),out=new Map(done.map(d=>[d,{l:0,r:0}]));
for(const left of [true,false]){
const s=done.filter(d=>(left?2*d.x+d.w<=n:2*d.x+d.w>=n)&&!done.some(e=>e!==d&&ov(d,e)>0&&(left?e.x+e.w<=d.x:e.x>=d.x+d.w))).sort((a,b)=>a.y-b.y||a.x-b.x);
const can=s.map(d=>{if(d.c.classList.contains('gone')||done.some(e=>e!==d&&(left?e.x<d.x:e.x+e.w>d.x+d.w)&&e.y<d.y+d.ir&&d.y<e.y+e.r))return 0;
const add=left?L(d):vw-R(d),a0=left?0:L(d),a1=left?R(d):vw,wd=a1-a0;
for(const e of done){if(e===d||Math.min(a1,R(e))-Math.max(a0,L(e))<=0)continue;
const gp=e.y>=d.y+d.r?e.y-d.y-d.r:d.y>=e.y+e.r?d.y-e.y-e.r:-1,ew=R(e)-L(e);if(gp>=0&&gp<V&&Math.min(wd,ew)/Math.max(wd,ew)>.7)return 0}
return add});
// The fewest stretches of three without an edge image, then the most edge images: over the states (last one ran out, run without one).
let S=new Map([['0,0',{c:0,on:[]}]]);
can.forEach(add=>{const T=new Map(),put=(k,c,on)=>{const o=T.get(k);if(!o||c<o.c)T.set(k,{c,on})};
for(const[k,v]of S){const[b,r]=k.split(',').map(Number);put('0,'+Math.min(r+1,2),v.c+(r>=2?1000:0),[...v.on,0]);if(add&&!b)put('1,0',v.c-1,[...v.on,1])}S=T});
const pick=[...S.values()].sort((a,b)=>a.c-b.c)[0].on;s.forEach((d,j)=>{if(pick[j])out.get(d)[left?'l':'r']=can[j]})}
for(const[d,{l,r}]of out){if(!(l||r))continue;const i=d.c.firstElementChild;i.style.maxWidth='none';i.style.width=`calc(100% + ${l+r}px)`;if(l)i.style.marginLeft=-l+'px'}}
// On the home page every image is at least 120px wide and high, cropped if need be. Two images side by side with less than 120px between
// them differ in height by at least 30%; two images one above the other in overlapping columns, with less than 120px between the first's
// text and the second, differ in width by at least 30%, also as they would be when run out to the window's edge. Two images side by side share at most half the height of the shorter one, or one is
// at least 30% smaller in area; two images in neighbouring columns share at least 24px of height or keep at least 24px apart up or down.
// Each card goes, in order, to the highest free place, gaps included, where that holds (moved down past a neighbour if need be); it takes
// another width, from its narrowest to its widest size, only when that saves more than 2 cm.
// A place with empty columns between the image and the
// gallery's side counts 4 cm lower, so the outer columns fill and enough images can run out to the window's edge.
function pack(g,n,u,gap,cw,cs,ar,sz){const done=[],K=Math.round(24/u),cost=Math.round(75.6/u),P=2*cost,M=Math.ceil(120/u),
span=w=>w*cw+(w-1)*gap,like=(p,q)=>Math.min(p,q)/Math.max(p,q)>.7,apart=k=>k>=0&&k*cw+(k+1)*gap<120,
eL=g.getBoundingClientRect().left,eR=document.documentElement.clientWidth-eL-span(n),
wide=(x,w,px)=>[px,...x==0?[px+eL]:[],...x+w==n?[px+eR]:[],...x==0&&x+w==n?[px+eL+eR]:[]],
clash=(p,q)=>like(p[0],q[0])||p.slice(1).some(v=>like(v,q[0]))||q.slice(1).some(v=>like(p[0],v));
cs.forEach((c,i)=>{if(c.hidden)return;const t=c.lastElementChild.offsetHeight,want=+c.style.getPropertyValue('--c');let best;
const o=sz(ar[i]);let ws=[want];for(let w=Math.min(...o);w<=Math.max(...o);w++)if(w!=want)ws.push(w);
ws=ws.filter(w=>w<=n&&span(w)>=120);if(!ws.length)ws=[Math.min(n,Math.max(...o))];
for(const w of ws){const pay=w==want?0:cost,px=span(w),ir=Math.max(M,Math.round(px/ar[i]/u)),A=px*ir*u,r=ir+Math.ceil(t/u);
for(let x=0;x+w<=n;x++){let y=0,a;const vs=wide(x,w,px);
const ov=a=>Math.min(a.y+a.ir,y+ir)-Math.max(a.y,y),near=a=>(a.x+a.w==x||x+w==a.x)&&ov(a)>0,same=a=>Math.min(a.A,A)/Math.max(a.A,A)>.7,
on=a=>a.x<x+w&&x<a.x+a.w&&a.y<y+r&&y<a.y+a.r,corner=a=>(a.x+a.w==x||x+w==a.x)&&ov(a)>-K&&ov(a)<K,
hn=a=>ov(a)>0&&apart(a.x+a.w<=x?x-a.x-a.w:a.x-x-w)&&like(a.ir,ir),
vn=a=>a.x<x+w&&x<a.x+a.w&&(y>=a.y+a.r?y-a.y-a.r<M:a.y-y-r<M)&&clash(a.vs,vs);
while((!best||y+pay<best.k)&&(a=done.find(a=>near(a)&&(ov(a)>Math.min(a.ir,ir)/2||same(a))||on(a)||corner(a)||hn(a)||vn(a))))
y=on(a)?Math.max(y+1,a.y+a.r):vn(a)?Math.max(y+1,a.y+a.r+M):corner(a)?y+1:hn(a)?Math.max(y+1,a.y+a.ir):same(a)?Math.max(y+1,a.y+a.ir):Math.max(y+1,a.y+a.ir-Math.floor(Math.min(a.ir,ir)/2));
const bare=(x>0&&!done.some(e=>e.x+e.w<=x&&ov(e)>0))||(x+w<n&&!done.some(e=>e.x>=x+w&&ov(e)>0)),k=y+pay+(bare?P:0);
if(!best||k<best.k)best={k,x,y,w,ir,r,A,px,vs}}}
const{x,y,w,r,ir}=best;c.style.gridArea=`${y+1}/${x+1}/span ${r}/span ${w}`;c.firstElementChild.style.height=ir*u+'px';c.style.setProperty('--ih',ir*u+'px');done.push({...best,c})});return done}
function relay(){cancelAnimationFrame(lay.t);lay.t=requestAnimationFrame(lay)}
// An image's proportion: from its record, else from the image once loaded, else as this browser last saw it, else 4:3. A proportion learned
// from a loaded image is kept in this browser, so a later visit lays the gallery out right from the start.
const seen=(()=>{try{return JSON.parse(localStorage.getItem('archer-ratio'))||{}}catch(_){return{}}})();
function ratio(p){return p.getAttribute('width')/p.getAttribute('height')||p.naturalWidth/p.naturalHeight||seen[p.getAttribute('src')]||4/3}
// When a loaded image turns out to have another proportion than the one laid out, the gallery is laid out again once loads pause (150ms).
// The cards go in order, so only those after it can move; images load well before they come into view, so mostly out of sight. Cards in
// view slide from where they were to where they now are, and an image that arrives in view fades in.
function arrive(i){if(!i.closest('.mosaic')||i.hasAttribute('width'))return;const r=i.naturalWidth/i.naturalHeight,k=i.getAttribute('src');if(!r)return;
if(Math.abs((seen[k]||0)-r)>1e-3){seen[k]=r;clearTimeout(arrive.s);arrive.s=setTimeout(()=>{try{localStorage.setItem('archer-ratio',JSON.stringify(seen))}catch(_){}},1000)}
const c=i.closest('.card');if(!calm.matches){const b=i.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight)i.classList.add('on')}
if(Math.abs((c._ar||0)-r)>.01){clearTimeout(arrive.t);arrive.t=setTimeout(glide,150)}}
function glide(){const cs=[...document.querySelectorAll('.mosaic>.card')].filter(c=>!c.hidden),old=new Map(cs.map(c=>[c,c.getBoundingClientRect()]));lay();move(cs,old)}
function move(cs,old){if(calm.matches)return;const h=innerHeight,out=r=>!r.width||r.bottom<0||r.top>h;
for(const c of cs){const a=old.get(c),b=c.getBoundingClientRect();if(out(b)||Math.abs(a.left-b.left)+Math.abs(a.top-b.top)+Math.abs(a.width-b.width)+Math.abs(a.height-b.height)<1)continue;
c.getAnimations().forEach(x=>x.cancel());
c.animate(out(a)?[{opacity:0},{opacity:1}]:[{transformOrigin:'0 0',transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width},${a.height/b.height})`},
{transformOrigin:'0 0',transform:'none'}],{duration:out(a)?450:700,easing:'cubic-bezier(.2,.7,.2,1)'})}}
function read(){const h=new URLSearchParams(location.hash.slice(1));q.value=h.get('q')||'';sel.forEach(s=>s.value=h.get(s.dataset.f)||'');run()}
// The gallery shows its images in a new random order on every load, on a click on the home link and on a click on the page outside
// any link or field. A new order slides each card in view from where it was (FLIP); cards that come into view fade in.
const grid=q&&$('.grid')[0],calm=matchMedia('(prefers-reduced-motion: reduce)');
function mix(){const cs=[...grid.querySelectorAll(':scope>.card')];for(let i=cs.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[cs[i],cs[j]]=[cs[j],cs[i]]}grid.append(...cs)}
function reshuffle(){const cs=[...grid.querySelectorAll(':scope>.card')].filter(c=>!c.hidden),
old=new Map(cs.map(c=>[c,c.getBoundingClientRect()]));cs.forEach(c=>c.getAnimations().forEach(a=>a.cancel()));mix();lay();move(cs,old)}
if(grid){mix();$('.home')[0].addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;e.preventDefault();e.stopPropagation();
if(location.hash){history.pushState(null,'',location.pathname);read()}reshuffle();scrollTo({top:0,behavior:calm.matches?'auto':'smooth'})});
document.addEventListener('click',e=>{if(!e.button&&!e.target.closest('a,input,select,label,button,summary,.board')&&!getSelection().toString())reshuffle()})
// While the pointer is over an image, its card holds its href back, so
// the browser shows no bubble of its own; a click, a middle click or a click with a modifier key opens the address as the link would.
const back=a=>{if(a&&a.dataset.href){a.href=a.dataset.href;delete a.dataset.href}};
grid.addEventListener('pointerover',e=>{const a=e.target.closest('.card');if(!a||a.dataset.href||e.pointerType!='mouse')return;a.dataset.href=a.getAttribute('href');a.removeAttribute('href')});
grid.addEventListener('pointerout',e=>{const a=e.target.closest('.card');if(!a||a.contains(e.relatedTarget))return;back(a)});
grid.addEventListener('contextmenu',e=>back(e.target.closest('.card')));
const go=(e,n)=>{const a=e.target.closest('.card');if(!a||!a.dataset.href)return;e.preventDefault();e.stopPropagation();const u=new URL(a.dataset.href,location.href).href;
n?open(u,'_blank'):location.assign(u)};
grid.addEventListener('click',e=>{if(!e.button)go(e,e.metaKey||e.ctrlKey||e.shiftKey)});grid.addEventListener('auxclick',e=>{if(e.button==1)go(e,true)})}
if(q){dd();q.oninput=run;sel.forEach(s=>s.onchange=run);onhashchange=read;read()}
if(location.hash){const t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t&&t.classList.contains('plate'))t.scrollIntoView()}
lay();onresize=relay;document.fonts.ready.then(()=>{fit();lay()});document.addEventListener('load',e=>{if(e.target.tagName=='IMG')arrive(e.target)},true);
function ref(){const t=/^#ref-/.test(location.hash)&&document.getElementById(location.hash.slice(1));if(t){t.closest('details').open=true;t.scrollIntoView({block:'nearest'})}}
addEventListener('hashchange',ref);ref();$('.cite a').forEach(a=>a.addEventListener('click',()=>setTimeout(ref)));
document.addEventListener('error',e=>{if(e.target.tagName=='IMG'){e.target.parentNode.classList.add('gone');relay()}},true);
// The board. A band 24px high lies along the foot of the home page's window. Dragged up by its top edge (or clicked) it becomes a sheet over
// the page, and dragged down it is a band again. On the sheet: an image dragged in from the gallery, from another window or from the
// desktop, or pasted, becomes a picture; a double click on a free place, or pasted text, becomes a note; a drag from one of the four dots at a
// picture's or note's sides joins it by a curved line to the one it ends on, or to a new note on a free place. A drag moves a picture or note, a
// drag on a picture's corner sizes it, a drag on a free place moves the sheet, the wheel moves it and with ctrl or cmd zooms it; a double
// click edits a note or opens a gallery picture's page; backspace removes what is marked. The board is kept in this browser (IndexedDB,
// else localStorage) until its site data is emptied. The arrows at the band's right, shown while the pointer is over the board, download
// it as SVG, JPG or HTML and open such a file again: each of the three carries the board itself after its picture, and what a file holds
// is added beside what is there. MM at the arrows' left turns the mind map, its lines and dots, off (it then reads WW) and on again; the
// lines are kept while it is off. OPEN at the band's left opens the board and, then reading CLOSE, closes it. By touch: a finger held still
// on a gallery image for 400ms picks it up, and let go over the board or its band it is added there; two taps do what a double click does;
// while a note is written the board stands on the keyboard and the sheet moves so the note stays in view.
(()=>{if(!grid)return;
const NS='http://www.w3.org/2000/svg',KEY='archer-board',MARK='ARCHER-BOARD',END='ARCHER-END',
el=(t,c,p)=>{const e=document.createElement(t);if(c)e.className=c;if(p)p.append(e);return e},
sv=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append(e);return e},
board=el('section','board',document.body),grip=el('div','grip',board),pane=el('div','pane',board),world=el('div','world',pane),
wires=sv('svg',{class:'wires'},world),hint=el('p','hint',pane),tools=el('div','tools',board),tag=el('div','tag',board);
board.tabIndex=-1;board.setAttribute('aria-label','Board');grip.tabIndex=0;grip.title='Board: drag up';grip.setAttribute('role','separator');grip.setAttribute('aria-orientation','horizontal');
tag.tabIndex=0;tag.setAttribute('role','button');tag.textContent='OPEN';
hint.textContent=matchMedia('(hover:none)').matches?'Hold a gallery image, then drag it here · double-tap to write · drag from a dot to connect':
'Drag images in or paste them · double-click to write · drag from a dot to connect · backspace removes';
tools.innerHTML='<span class="fmt" hidden><button data-as="svg">SVG</button><button data-as="jpg">JPG</button><button data-as="html">HTML</button></span><button class="mm" title="Mind map: lines and connection points" aria-label="Mind map">MM</button>'+
'<button class="dl" title="Download the board" aria-label="Download the board"><svg viewBox="0 0 12 12" width="12" height="12"><path d="M6 1v7.5M3 5.5l3 3 3-3M1.5 11h9" fill="none" stroke="currentColor"/></svg></button>'+
'<button class="ul" title="Open a downloaded board" aria-label="Open a downloaded board"><svg viewBox="0 0 12 12" width="12" height="12"><path d="M6 8.5V1M3 4l3-3 3 3M1.5 11h9" fill="none" stroke="currentColor"/></svg></button>'+
'<input type="file" accept=".svg,.html,.htm,.jpg,.jpeg,.png,.webp,.gif" multiple hidden>';
const fmt=tools.firstElementChild,chooser=tools.lastElementChild;

// The band's height: 24px, or as high as it was dragged, at most the window; the browser keeps it, and the height it last stood open at.
let rest=Math.round(innerHeight*.6);
const tall=(h,ease)=>{h=Math.max(24,Math.min(innerHeight,Math.round(h)));if(ease&&!calm.matches){board.classList.add('ease');setTimeout(()=>board.classList.remove('ease'),300)}
board.style.height=h+'px';board.classList.toggle('up',h>24);tag.textContent=h>24?'CLOSE':'OPEN';if(h>24)rest=h;try{localStorage.setItem(KEY+'-h',JSON.stringify([h,rest]))}catch(_){}},
up=()=>board.classList.contains('up'),flip=()=>tall(up()?24:Math.max(rest,120),true);
try{const[h,r]=JSON.parse(localStorage.getItem(KEY+'-h'))||[];if(r>24)rest=Math.min(r,innerHeight);if(h>24)tall(h)}catch(_){}
addEventListener('resize',()=>{if(board.offsetHeight>innerHeight)tall(innerHeight)});
const hold=(o,e)=>{try{o.setPointerCapture(e.pointerId)}catch(_){}},
drag=(o,e,mv,done)=>{const x=e.clientX,y=e.clientY;let moved=false;hold(o,e);
const move=e=>{if(!moved&&Math.hypot(e.clientX-x,e.clientY-y)<3)return;moved=true;mv(e.clientX-x,e.clientY-y,e)},
end=e=>{for(const k of['pointermove','pointerup','pointercancel'])o.removeEventListener(k,k=='pointermove'?move:end);done(moved,e)};
o.addEventListener('pointermove',move);o.addEventListener('pointerup',end);o.addEventListener('pointercancel',end)};
for(const o of[grip,tag]){o.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();const h=board.offsetHeight;drag(o,e,(dx,dy)=>tall(h-dy),moved=>{if(!moved)flip()})});
o.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();flip()}else if(e.key=='ArrowUp'||e.key=='ArrowDown'){e.preventDefault();tall(board.offsetHeight+(e.key=='ArrowUp'?48:-48))}})}

// What the board holds: n, the pictures (t 'i': src, w, h, and from the gallery href and title) and notes (t 't': text), each with an id
// and its place x, y; e, the lines, each between two ids; v, where the sheet lies and its zoom.
let S={n:[],e:[],v:{x:0,y:0,z:1},id:1},pick=null,D=null,last=null,rep=0,spring=0,dn=null,tap=null,th=null;
const node=id=>S.n.find(n=>n.id==id),add=n=>{n.id=S.id++;S.n.push(n);pick={n:n.id};return n},
cut=id=>{S.n=S.n.filter(n=>n.id!=id);S.e=S.e.filter(e=>e.a!=id&&e.b!=id)},
store=()=>{save.t=0;if(D)try{D.transaction('kv','readwrite').objectStore('kv').put(S,KEY);return}catch(_){}try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}},
save=()=>{clearTimeout(save.t);save.t=setTimeout(store,200)};
addEventListener('pagehide',()=>{if(save.t){clearTimeout(save.t);store()}});
const box=id=>{const d=world.querySelector('.n[data-id="'+id+'"]');return d&&{x:d.offsetLeft,y:d.offsetTop,w:d.offsetWidth,h:d.offsetHeight,d}},
at=e=>{const r=pane.getBoundingClientRect();return[(e.clientX-r.left-S.v.x)/S.v.z,(e.clientY-r.top-S.v.y)/S.v.z]},
centre=()=>[(innerWidth/2-S.v.x)/S.v.z,(((up()?board.offsetHeight:Math.max(rest,120))-24)/2-S.v.y)/S.v.z],
spot=p=>{p=p||centre();return[p[0]+rep*24,p[1]+rep++*24]},
view=()=>{world.style.transform='translate('+S.v.x+'px,'+S.v.y+'px) scale('+S.v.z+')'};
// A line leaves a picture or note at the middle of a side: the side its dot was on, or, where the line was ended on the picture or note
// itself, the side that faces the other end. It is a cubic curve whose two handles stand square to those sides: half as long as the way
// to the other end, measured square to the side, or, where the other end lies behind the side, 6.25 times that way's square root.
const NRM={t:[0,-1],r:[1,0],b:[0,1],l:[-1,0]},side=s=>NRM[s]?s:undefined,
face=(a,b)=>{const dx=b.x+b.w/2-a.x-a.w/2,dy=b.y+b.h/2-a.y-a.h/2;return Math.abs(dx)*(a.h||1)>Math.abs(dy)*(a.w||1)?dx>0?'r':'l':dy>0?'b':'t'},
port=(b,s)=>s=='t'?[b.x+b.w/2,b.y]:s=='b'?[b.x+b.w/2,b.y+b.h]:s=='l'?[b.x,b.y+b.h/2]:[b.x+b.w,b.y+b.h/2],
ctl=(p,s,q)=>{const n=NRM[s],d=(q[0]-p[0])*n[0]+(q[1]-p[1])*n[1],k=d>=0?d/2:6.25*Math.sqrt(-d);return[p[0]+n[0]*k,p[1]+n[1]*k]},
curve=(a,sa,b,sb)=>{sa=side(sa)||face(a,b);sb=side(sb)||face(b,a);const p=port(a,sa),q=port(b,sb);return[p,ctl(p,sa,q),ctl(q,sb,p),q]},
dpath=c=>{const f=p=>Math.round(p[0]*100)/100+' '+Math.round(p[1]*100)/100;return'M'+f(c[0])+'C'+f(c[1])+' '+f(c[2])+' '+f(c[3])};
function wire(){wires.replaceChildren();if(S.mm===false)return;S.e.forEach((e,k)=>{const a=box(e.a),b=box(e.b);if(!a||!b)return;
const d=dpath(curve(a,e.as,b,e.bs));sv('path',{d,class:pick&&pick.e===k?'w on':'w'},wires);sv('path',{d,class:'hit','data-k':k},wires)})}
function mark(){const on=S.mm!==false,m=tools.querySelector('.mm');board.classList.toggle('mm',on);m.textContent=on?'MM':'WW';m.setAttribute('aria-pressed',on);
for(const d of world.querySelectorAll('.n'))d.classList.toggle('on',!!pick&&pick.n==d.dataset.id);wire()}
function paint(){for(const d of world.querySelectorAll('.n'))d.remove();
for(const n of S.n){const d=el('div',n.t=='i'?'n ni':'n nt',world);d.dataset.id=n.id;d.style.left=n.x+'px';d.style.top=n.y+'px';
if(n.t=='i'){d.style.width=n.w+'px';d.style.height=n.h+'px';const i=el('img','',d);i.draggable=false;i.alt=n.title||'';i.src=n.src;if(n.title)d.title=n.title}
else el('span','tx',d).textContent=n.text;
for(const s of'trbl')el('i','dot',d).dataset.s=s;if(n.t=='i')el('i','size',d)}
hint.hidden=S.n.length>0;view();mark()}

// A picture comes in 200px wide, or as wide as it is if that is less; one read from a file and larger than 2000px is made that size.
const okSrc=u=>/^(https?:|file:|data:image\/)/i.test(u||''),okRef=u=>/^(https?|file):/i.test(u||'')?u:undefined,
data=f=>new Promise(ok=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=()=>ok('');r.readAsDataURL(f)}),
size=src=>new Promise(ok=>{const i=new Image;i.onload=()=>ok([i.naturalWidth||400,i.naturalHeight||300,i]);i.onerror=()=>ok([400,300]);i.src=src});
async function image(src,p,more){if(!okSrc(src))return;const[w,h,i]=await size(src);
if(i&&/^data:/.test(src)&&Math.max(w,h)>2000){const k=2000/Math.max(w,h),c=document.createElement('canvas'),g=c.getContext('2d');c.width=Math.round(w*k);c.height=Math.round(h*k);
g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);src=c.toDataURL('image/jpeg',.9)}
const W=Math.min(200,w),H=W*h/w,n=add({t:'i',src,x:p[0]-W/2,y:p[1]-H/2,w:W,h:H});if(more){if(okRef(more.href))n.href=more.href;if(more.title)n.title=String(more.title)}paint();save()}
function note(text,p){const n=add({t:'t',x:p[0],y:p[1],text});paint();save();return n}
// A note is written in place: escape or a click elsewhere ends it, and a note left empty is removed.
function write(id){const b=box(id);if(!b)return;const t=b.d.firstChild;pick={n:id};mark();try{t.contentEditable='plaintext-only'}catch(_){t.contentEditable='true'}
t.focus();getSelection().selectAllChildren(t);getSelection().collapseToEnd();t.oninput=wire;
t.onblur=()=>{t.onblur=null;const n=node(id);if(!n)return;n.text=t.innerText.replace(/\s+$/,'');t.contentEditable='false';
if(n.text)t.textContent=n.text;else{cut(id);b.d.remove();if(pick&&pick.n==id)pick=null;hint.hidden=S.n.length>0}mark();save()}}
// By touch the keyboard covers the window's foot: while a note is written the board stands on the keyboard, no higher than what is left
// of the window, and the sheet moves so that the note is in view.
if(window.visualViewport){const vv=visualViewport,fit=()=>{const t=document.activeElement,ed=t&&t.isContentEditable&&board.contains(t);let k=ed?Math.round(innerHeight-vv.height-vv.offsetTop):0;if(k<40)k=0;
board.style.bottom=k?k+'px':'';board.style.maxHeight=k?Math.round(vv.height)+'px':'';if(!k)return;
const r=t.getBoundingClientRect(),lo=vv.offsetTop+vv.height-8,hi=pane.getBoundingClientRect().top+8,d=r.bottom>lo?lo-r.bottom:r.top<hi?hi-r.top:0;if(d){S.v.y+=d;view();save()}};
vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);board.addEventListener('focusout',()=>setTimeout(fit,50))}

// What is dropped or pasted: a gallery image (with its page and its text), files, an image of another page, or text.
function take(dt,p){const own=dt.getData('application/x-archer'),files=[...dt.files],html=dt.getData('text/html'),text=dt.getData('text/plain').trim();
if(own){try{const o=JSON.parse(own);image(o.src,p,o)}catch(_){}return}
if(files.length){files.forEach((f,k)=>file(f,[p[0]+k*24,p[1]+k*24]));return}
const m=/<img[^>]+src=["']([^"']+)/i.exec(html);if(m){const a=document.createElement('textarea');a.innerHTML=m[1];image(a.value,p);return}
if(text)note(text,p)}
async function file(f,p){const img=/^image\//.test(f.type);if((!img||/jpeg|svg/.test(f.type))&&await enter(f)||!img)return;image(await data(f),p)}
// A downloaded board ends in the board itself, between two marks; read in, its pictures, notes and lines are set to the right of those here.
const pack=()=>MARK+JSON.stringify({n:S.n,e:S.e,v:S.v}).replace(/[<>&]/g,c=>'\\u00'+c.charCodeAt(0).toString(16)).replace(/ARCHER-/g,'ARCHER\\u002d').replace(/--/g,'-\\u002d')+END;
async function enter(f){const s=await f.text(),a=s.lastIndexOf(MARK),b=s.lastIndexOf(END);if(a<0||b<a)return false;
let o;try{o=JSON.parse(s.slice(a+MARK.length,b))}catch(_){return false}
const num=v=>typeof v=='number'&&isFinite(v),ns=(Array.isArray(o.n)?o.n:[]).filter(n=>n&&num(n.x)&&num(n.y)&&(n.t=='i'?okSrc(n.src)&&n.w>0&&n.h>0:n.t=='t'&&typeof n.text=='string'));
if(!ns.length)return false;let dx=0,dy=0;
if(S.n.length){dx=Math.max(...S.n.map(n=>{const b=box(n.id);return b?b.x+b.w:n.x+(n.w||160)}))+48-Math.min(...ns.map(n=>n.x));dy=Math.min(...S.n.map(n=>n.y))-Math.min(...ns.map(n=>n.y))}
else if(o.v&&num(o.v.x)&&num(o.v.y)&&o.v.z>=.2&&o.v.z<=4)S.v={x:o.v.x,y:o.v.y,z:o.v.z};
const ids=new Map();for(const n of ns){const m=n.t=='i'?{t:'i',src:n.src,w:+n.w,h:+n.h}:{t:'t',text:n.text};m.x=n.x+dx;m.y=n.y+dy;
if(n.t=='i'){if(okRef(n.href))m.href=n.href;if(typeof n.title=='string')m.title=n.title}ids.set(n.id,add(m).id)}
for(const e of Array.isArray(o.e)?o.e:[])if(e&&ids.has(e.a)&&ids.has(e.b)&&e.a!=e.b)S.e.push({a:ids.get(e.a),b:ids.get(e.b),as:side(e.as),bs:side(e.bs)});
pick=null;paint();save();if(!up())flip();return true}

// The download. A picture's own data goes into the file when the browser may read it: always for a pasted or dropped file, for a picture
// of another site only if that site allows it. Otherwise SVG and HTML name the picture's address, and the JPG shows a frame with it.
const got=new Map(),bytes=src=>{if(/^data:/.test(src))return src;if(!got.has(src))got.set(src,(async()=>{try{
const r=await fetch(src,{mode:'cors',cache:'reload',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)}),b=r.ok&&await r.blob();return b&&/^image\//.test(b.type)?await data(b):''}catch(_){return''}})());
return got.get(src)},
// A note's lines as the browser broke them.
rows=t=>{const out=[''],r=document.createRange(),w=document.createTreeWalker(t,NodeFilter.SHOW_TEXT);let top=null;
for(let n;n=w.nextNode();)for(let i=0;i<n.data.length;){const ch=String.fromCodePoint(n.data.codePointAt(i));
if(ch=='\n'){out.push('');top=null}else{r.setStart(n,i);r.setEnd(n,i+ch.length);const b=r.getClientRects()[0];
if(b&&b.width){if(top!==null&&b.top-top>b.height/2)out.push('');top=b.top}out[out.length-1]+=ch}i+=ch.length}
return out.map(s=>s.replace(/\s+$/,''))};
async function scene(){const cs=getComputedStyle(board),M=24,bs=new Map(),its=[];let x0=1/0,y0=1/0,x1=-1/0,y1=-1/0;
for(const n of S.n){const b=box(n.id);if(!b)continue;bs.set(n.id,b);x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.w);y1=Math.max(y1,b.y+b.h)}
const cv=S.mm===false?[]:S.e.map(e=>[bs.get(e.a),bs.get(e.b),e]).filter(([a,b])=>a&&b).map(([a,b,e])=>curve(a,e.as,b,e.bs));
for(const[p,c,d,q]of cv)for(let k=0;k<=16;k++){const t=k/16,u=1-t,f=i=>u*u*u*p[i]+3*u*u*t*c[i]+3*u*t*t*d[i]+t*t*t*q[i],x=f(0),y=f(1);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
x0-=M;y0-=M;
for(const n of S.n){const b=bs.get(n.id);if(!b)continue;const it={n,x:b.x-x0,y:b.y-y0,w:b.w,h:b.h};its.push(it);if(n.t=='i')continue;
const t=b.d.firstChild,ts=getComputedStyle(t),fs=parseFloat(ts.fontSize);
Object.assign(it,{rows:rows(t),fs,lh:parseFloat(ts.lineHeight)||fs*1.25,px:parseFloat(ts.paddingLeft),py:parseFloat(ts.paddingTop),fw:ts.fontWeight,ff:ts.fontFamily})}
await Promise.all(its.filter(i=>i.n.t=='i').map(async i=>{i.data=await bytes(i.n.src)}));
return{w:Math.ceil(x1-x0+M),h:Math.ceil(y1-y0+M),bg:cs.backgroundColor,fg:cs.color,ff:cs.fontFamily,its,
lines:cv.map(c=>c.map(p=>[p[0]-x0,p[1]-y0]))}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),r2=v=>Math.round(v*100)/100,base=i=>j=>i.y+i.py+(j+.5)*i.lh+i.fs*.36;
function draw(sc,tail){let o='<svg xmlns="'+NS+'" width="'+sc.w+'" height="'+sc.h+'" viewBox="0 0 '+sc.w+' '+sc.h+'"><rect width="'+sc.w+'" height="'+sc.h+'" fill="'+sc.bg+'"/>';
for(const c of sc.lines)o+='<path d="'+dpath(c)+'" fill="none" stroke="'+sc.fg+'"/>';
for(const i of sc.its){const p='x="'+r2(i.x)+'" y="'+r2(i.y)+'" width="'+r2(i.w)+'" height="'+r2(i.h)+'"';
if(i.n.t=='i'){const im='<image href="'+esc(i.data||i.n.src)+'" '+p+' preserveAspectRatio="none">'+(i.n.title?'<title>'+esc(i.n.title)+'</title>':'')+'</image>';o+=i.n.href?'<a href="'+esc(i.n.href)+'">'+im+'</a>':im}
else{const y=base(i);o+='<rect '+p+' fill="'+sc.bg+'"/><text font-family="'+esc(i.ff)+'" font-size="'+i.fs+'" font-weight="'+i.fw+'" fill="'+sc.fg+'" xml:space="preserve">'+
i.rows.map((t,j)=>'<tspan x="'+r2(i.x+i.px)+'" y="'+r2(y(j))+'">'+esc(t)+'</tspan>').join('')+'</text>'}}
return o+tail+'</svg>'}
async function jpg(sc){const k=Math.min(2,8192/sc.w,8192/sc.h,Math.sqrt(4e7/(sc.w*sc.h))),c=document.createElement('canvas'),g=c.getContext('2d');c.width=Math.ceil(sc.w*k);c.height=Math.ceil(sc.h*k);
g.scale(k,k);g.imageSmoothingQuality='high';g.fillStyle=sc.bg;g.fillRect(0,0,sc.w,sc.h);g.strokeStyle=sc.fg;g.lineWidth=1;
for(const[p,c,d,q]of sc.lines){g.beginPath();g.moveTo(p[0],p[1]);g.bezierCurveTo(c[0],c[1],d[0],d[1],q[0],q[1]);g.stroke()}
for(const i of sc.its){if(i.n.t=='i'){const im=i.data&&(await size(i.data))[2];if(im){g.drawImage(im,i.x,i.y,i.w,i.h);continue}
g.fillStyle=sc.bg;g.fillRect(i.x,i.y,i.w,i.h);g.setLineDash([4,4]);g.strokeRect(i.x+.5,i.y+.5,i.w-1,i.h-1);g.setLineDash([]);
g.fillStyle=sc.fg;g.font='11px '+sc.ff;let host='';try{host=new URL(i.n.src).host}catch(_){}g.fillText('image at '+(host||'another address'),i.x+8,i.y+19,Math.max(1,i.w-16))}
else{const y=base(i);g.fillStyle=sc.bg;g.fillRect(i.x,i.y,i.w,i.h);g.fillStyle=sc.fg;g.font=i.fw+' '+i.fs+'px '+i.ff;i.rows.forEach((t,j)=>g.fillText(t,i.x+i.px,y(j)))}}
return new Promise(ok=>c.toBlob(ok,'image/jpeg',.92))}
async function down(as){if(!S.n.length||board.classList.contains('busy'))return;board.classList.add('busy');
try{const sc=await scene(),s=as=='jpg'?'':draw(sc,'<!--'+pack()+'-->'),
b=as=='jpg'?new Blob([await jpg(sc),'\n'+pack()+'\n'],{type:'image/jpeg'}):as=='svg'?new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n'+s+'\n'],{type:'image/svg+xml'}):
new Blob(['<!doctype html>\n<html><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"><title>Board – Arch Ketchum</title></head>\n<body style="margin:0;background:'+sc.bg+'">'+s+'</body></html>\n'],{type:'text/html'}),
a=el('a');a.href=URL.createObjectURL(b);a.download='arch-ketchum-board-'+new Date().toISOString().slice(0,10)+'.'+as;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
finally{board.classList.remove('busy')}}
tools.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('mm')){S.mm=S.mm===false;pick=null;mark();save()}else if(b.classList.contains('dl'))fmt.hidden=!fmt.hidden;else if(b.classList.contains('ul'))chooser.click();else{fmt.hidden=true;down(b.dataset.as)}});
chooser.onchange=async()=>{rep=0;for(const f of[...chooser.files])await file(f,spot());chooser.value=''};

// A gallery image dragged off takes its address, its page and its text along.
const card=c=>{const i=c&&c.querySelector('img');return i?{src:i.currentSrc||i.src,href:new URL(c.dataset.href||c.getAttribute('href'),location.href).href,
title:c.lastElementChild.innerText.trim().replace(/\s*\n\s*/g,' · ')}:null},
letgo=()=>{if(th){clearTimeout(th.t);if(th.g)th.g.remove();th=null}clearTimeout(spring);spring=0};
grid.addEventListener('dragstart',e=>{const o=card(e.target.closest('.card'));if(!o)return;if(th){e.preventDefault();return}
e.dataTransfer.setData('application/x-archer',JSON.stringify(o));e.dataTransfer.effectAllowed='copy'});
// By touch: held still for 400ms the image is picked up; from then on the page does not scroll under the finger.
grid.addEventListener('touchstart',e=>{letgo();const o=e.touches.length==1&&card(e.target.closest('.card'));if(!o)return;const p=e.touches[0],me=th={o,x:p.clientX,y:p.clientY};
me.t=setTimeout(()=>{if(th!==me)return;const g=me.g=el('img','ghost',document.body);g.alt='';g.src=o.src;g.style.left=me.x+'px';g.style.top=me.y+'px';if(navigator.vibrate)try{navigator.vibrate(10)}catch(_){}},400)},{passive:true});
grid.addEventListener('touchmove',e=>{if(!th)return;const p=e.touches[0];if(!th.g){if(Math.hypot(p.clientX-th.x,p.clientY-th.y)>8)letgo();return}
if(e.cancelable)e.preventDefault();th.g.style.left=p.clientX+'px';th.g.style.top=p.clientY+'px';
if(p.clientY>=board.getBoundingClientRect().top&&!up()){if(!spring)spring=setTimeout(()=>{spring=0;if(!up())flip()},500)}else{clearTimeout(spring);spring=0}},{passive:false});
grid.addEventListener('touchend',e=>{if(!th||!th.g){letgo();return}if(e.cancelable)e.preventDefault();const p=e.changedTouches[0],o=th.o,r=pane.getBoundingClientRect(),on=r.height>0&&p.clientY>=r.top;letgo();
if(p.clientY<board.getBoundingClientRect().top)return;if(on)rep=0;image(o.src,on?at(p):spot(),o);if(!up())flip()});
grid.addEventListener('touchcancel',letgo);grid.addEventListener('contextmenu',e=>{if(th)e.preventDefault()});
// Something dragged over the band for half a second opens it; dropped on the band it lands in the middle of the sheet, which then opens.
board.addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';if(!up()&&!spring)spring=setTimeout(()=>{spring=0;if(!up())flip()},500)});
board.addEventListener('dragleave',e=>{if(!board.contains(e.relatedTarget)){clearTimeout(spring);spring=0}});
board.addEventListener('drop',e=>{e.preventDefault();clearTimeout(spring);spring=0;const r=pane.getBoundingClientRect(),on=r.height>0&&e.clientY>=r.top;
if(on)rep=0;take(e.dataTransfer,on?at(e):spot());if(!up())flip()});
document.addEventListener('paste',e=>{if(document.activeElement!==board||!up())return;e.preventDefault();take(e.clipboardData,spot(last))});
board.addEventListener('keydown',e=>{if(e.target.isContentEditable){if(e.key=='Escape')board.focus({preventScroll:true});return}
if((e.key=='Backspace'||e.key=='Delete')&&pick){e.preventDefault();if(pick.n!=null)cut(pick.n);else S.e.splice(pick.e,1);pick=null;paint();save()}});
board.addEventListener('pointerdown',e=>{if(!tools.contains(e.target))fmt.hidden=true});
pane.addEventListener('pointermove',e=>{last=at(e);rep=0});
pane.addEventListener('pointerdown',e=>{const t=e.target,d=t.closest('.n'),id=d&&+d.dataset.id,n=d&&node(id),z=S.v.z;dn={x:e.clientX,y:e.clientY,o:t};if(e.button||t.isContentEditable)return;
board.focus({preventScroll:true});
if(t.classList.contains('hit')){pick={e:+t.dataset.k};mark();return}
if(!d){pick=null;mark();const v=S.v,x=v.x,y=v.y;drag(pane,e,(dx,dy)=>{v.x=x+dx;v.y=y+dy;view()},m=>m&&save());return}
if(!node(id)){mark();return}
pick={n:id};S.n.push(S.n.splice(S.n.indexOf(n),1)[0]);if(world.lastElementChild!==d)world.append(d);mark();
if(t.classList.contains('dot')){const as=t.dataset.s,l=sv('path',{class:'w'},wires);board.classList.add('linking');
drag(pane,e,(dx,dy,e)=>{const[x,y]=at(e),a=box(id);if(a)l.setAttribute('d',dpath(curve(a,as,{x,y,w:0,h:0})))},(m,e)=>{l.remove();board.classList.remove('linking');if(!m)return;
const o=document.elementFromPoint(e.clientX,e.clientY),to=o&&pane.contains(o)&&o.closest('.n'),b=to&&+to.dataset.id,bs=o&&o.classList.contains('dot')?o.dataset.s:undefined;
if(to){if(b!=id){S.e=S.e.filter(x=>!(x.a==id&&x.b==b||x.a==b&&x.b==id));S.e.push({a:id,b,as,bs});wire();save()}}
else if(o&&pane.contains(o)){const p=at(e),m=note('',[p[0]-4,p[1]-12]);S.e.push({a:id,b:m.id,as});write(m.id)}})}
else if(t.classList.contains('size')){const w=n.w,k=n.h/n.w;drag(pane,e,dx=>{n.w=Math.max(24,w+dx/z);n.h=n.w*k;d.style.width=n.w+'px';d.style.height=n.h+'px';wire()},m=>m&&save())}
else{const x=n.x,y=n.y;drag(pane,e,(dx,dy)=>{n.x=x+dx/z;n.y=y+dy/z;d.style.left=n.x+'px';d.style.top=n.y+'px';wire()},save)}});
// Two clicks or taps on one place within 400ms: on a note they edit it, on a gallery picture they open its page, on a free place they start a note.
pane.addEventListener('click',e=>{const o=dn&&dn.o;if(!o||Math.hypot(e.clientX-dn.x,e.clientY-dn.y)>6||o.isContentEditable){tap=null;return}
if(!tap||e.timeStamp-tap.t>400||Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>30){tap={x:e.clientX,y:e.clientY,t:e.timeStamp};return}
tap=null;const d=o.closest('.n'),n=d&&node(+d.dataset.id);
if(n){if(n.t=='t')write(n.id);else if(n.href)window.open(n.href,'_blank','noopener')}else if(o===pane){const p=at(e);write(note('',[p[0]-4,p[1]-12]).id)}});
pane.addEventListener('wheel',e=>{e.preventDefault();const v=S.v;if(e.ctrlKey||e.metaKey){const r=pane.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,
z=Math.min(4,Math.max(.2,v.z*Math.exp(-e.deltaY*.01)));v.x=px-(px-v.x)*z/v.z;v.y=py-(py-v.y)*z/v.z;v.z=z}else{v.x-=e.deltaX;v.y-=e.deltaY}view();save()},{passive:false});
// When the browser scrolls the board to show the caret of a note being written, the sheet moves by that much instead.
pane.addEventListener('scroll',()=>{const x=pane.scrollLeft,y=pane.scrollTop;if(x||y){pane.scrollLeft=pane.scrollTop=0;S.v.x-=x;S.v.y-=y;view();save()}});
document.fonts.ready.then(wire);

// The board as the browser kept it.
new Promise(ok=>{try{const r=indexedDB.open('archer',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=r.onblocked=()=>ok(null)}catch(_){ok(null)}})
.then(d=>(D=d)&&new Promise(ok=>{try{const r=d.transaction('kv').objectStore('kv').get(KEY);r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch(_){ok(null)}}))
.then(s=>{if(!s)try{s=JSON.parse(localStorage.getItem(KEY))}catch(_){}
if(s&&Array.isArray(s.n)&&S.n.length==0){const e=Array.isArray(s.e)?s.e:[],v=s.v&&s.v.z>0?s.v:S.v;S={n:s.n,e,v,id:Math.max(s.id||1,...s.n.map(n=>n.id+1)),mm:s.mm!==false}}pick=null;paint()});
})();
