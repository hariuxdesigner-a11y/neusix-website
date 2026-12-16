{
/* NeuSix homepage v2 preview: motion + interaction layer.
   Motion grammar: macro (film, BlurStage, staircase, sphere), scroll-scrubbed (pipeline draw, word fill, parallax),
   reveals (line masks, clip plates, rule draws, staggers), micro (arrows, rings, accordions, marquees).
   Loops pause off-screen and on hover or focus, and everything stops for prefers-reduced-motion. */
const d=document,de=d.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
de.classList.add('js');
const $=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const eo=t=>t>=1?1:1-Math.pow(2,-10*t);
const pad=n=>String(n).padStart(2,'0');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let VH=innerHeight;
const mob=matchMedia('(max-width: 767px)'),desk=matchMedia('(min-width: 1024px)'),wide=matchMedia('(min-width: 1200px)');

/* ---------- smooth scroll + one rAF loop ---------- */
let lenis=null;
if(!RM&&window.Lenis){try{lenis=new window.Lenis({lerp:.1,smoothWheel:true})}catch(e){lenis=null}}
const scrollDur=t=>{const y=typeof t==='number'?t:t.getBoundingClientRect().top+scrollY;return clamp(.6+Math.abs(y-scrollY)/6000,.6,1.2)};
const goTo=(t,off=-72)=>{if(lenis)lenis.scrollTo(t,{offset:off,duration:scrollDur(t)});else if(typeof t==='number')scrollTo({top:t,behavior:RM?'auto':'smooth'});else t.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})};
const goCenter=el=>{if(lenis)lenis.scrollTo(el,{offset:-(VH-el.offsetHeight)/2,duration:1.4});else el.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})};
const tick=[];let Y=scrollY,PY=Y,PT=0;
function frame(t){if(lenis)lenis.raf(t);Y=scrollY;const dt=PT?Math.min(64,t-PT):16;for(const f of tick){try{f(t,dt)}catch(err){console.error(err)}}PY=Y;PT=t;requestAnimationFrame(frame)}
requestAnimationFrame(frame);
addEventListener('resize',()=>{VH=innerHeight});

/* ---------- menu + anchors ---------- */
const mb=$('#mb');
const closeMenu=()=>{d.body.classList.remove('mo');mb.setAttribute('aria-expanded','false');if(lenis)lenis.start()};
mb.addEventListener('click',()=>{const o=!d.body.classList.contains('mo');d.body.classList.toggle('mo',o);mb.setAttribute('aria-expanded',String(o));if(lenis)o?lenis.stop():lenis.start()});
d.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
d.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();closeMenu();const h=a.getAttribute('href');if(h==='#top'){goTo(0,0);return}const t=h.length>1&&d.getElementById(h.slice(1));if(t)goTo(t)});

/* ---------- cached geometry: scroll effects never force a layout mid-frame ---------- */
const GEO=new Map();
const measure=(el,g)=>{const r=el.getBoundingClientRect();g.t=r.top+scrollY;g.h=r.height};
const box=el=>{let g=GEO.get(el);if(!g){g={t:0,h:0};GEO.set(el,g);measure(el,g)}const top=g.t-Y;return{top,bottom:top+g.h,height:g.h}};
let geoT=0;const remeasure=()=>{cancelAnimationFrame(geoT);geoT=requestAnimationFrame(()=>GEO.forEach((g,el)=>measure(el,g)))};
new ResizeObserver(remeasure).observe(d.body);addEventListener('resize',remeasure);addEventListener('load',remeasure);

/* ---------- header + progress ---------- */
const hd=$('#hd'),prog=$('#prog');let hy=0;
tick.push(()=>{hd.classList.toggle('sc',Y>8);if(Math.abs(Y-hy)>8){hd.classList.toggle('hide',Y>hy&&Y>320&&!d.body.classList.contains('mo'));hy=Y}const m=de.scrollHeight-VH;prog.style.setProperty('--p',m>0?(Y/m).toFixed(4):0)});

/* ---------- reveals ---------- */
$$('[data-stg]').forEach(g=>[...g.children].forEach((c,i)=>{if(!c.style.getPropertyValue('--d'))c.style.setProperty('--d',(Math.min(i,5)*.06).toFixed(2)+'s')}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
const startReveal=()=>{$$('.hero .rv,.hero .ln,.hero .cl').forEach(e=>e.classList.add('in'));$$('.rv,.ln,.cl,[data-io]').forEach(el=>{if(!el.classList.contains('in'))io.observe(el)})};
d.addEventListener('focusin',e=>{const r=e.target.closest('.rv,.cl');if(r)r.classList.add('in')});
$$('.cl').forEach(el=>el.addEventListener('transitionend',e=>{if(e.target===el&&e.propertyName==='transform'&&el.classList.contains('in'))el.classList.add('done')}));
Promise.race([d.fonts?d.fonts.ready:Promise.resolve(),new Promise(r=>setTimeout(r,1200))]).then(startReveal);

/* ---------- number roll ---------- */
const parts=s=>String(s).split(/(\d+(?:\.\d+)?)/).filter(x=>x!=='').map(p=>/^\d/.test(p)?{n:+p,dp:(p.split('.')[1]||'').length}:{s:p});
const zero=s=>parts(s).map(p=>p.s!=null?p.s:(0).toFixed(p.dp)).join('');
function roll(el,to,from,dur=1400){const id=el._rid=(el._rid|0)+1,P=parts(to),F=from?parts(from).filter(q=>q.n!=null):null;const t0=performance.now();
  const st=n=>{if(el._rid!==id)return;const k=eo(clamp((n-t0)/dur,0,1));let j=0;el.textContent=P.map(p=>{if(p.s!=null)return p.s;const f=F&&F[j]?F[j].n:0;j++;return(f+(p.n-f)*k).toFixed(p.dp)}).join('');if(k<1)requestAnimationFrame(st);else el.textContent=to};requestAnimationFrame(st)}
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cio.unobserve(e.target);roll(e.target,e.target.dataset.count)}}),{rootMargin:'0px 0px -12% 0px'});
if(!RM)$$('[data-count]').forEach(el=>{el.setAttribute('aria-label',el.dataset.count);if(el.getBoundingClientRect().top>VH*.9)el.textContent=zero(el.dataset.count);cio.observe(el)});

/* ---------- marquees (client + talent) ---------- */
$$('.mq').forEach(m=>{
  const tr=$('.mq-t',m),base=+m.dataset.base||28;let w=0;
  const size=img=>{const r=(img.naturalWidth||3)/(img.naturalHeight||1);img.style.height=(base*clamp(Math.sqrt(3/r),.62,1.45)*(+img.dataset.boost||1)).toFixed(1)+'px';w=0};
  const prep=img=>{if(img.complete&&img.naturalWidth)size(img);else img.addEventListener('load',()=>size(img),{once:true})};
  const own=$$('img',tr);own.forEach(prep);
  if(RM){m.classList.add('static');return}
  tr.insertAdjacentHTML('beforeend',tr.innerHTML);$$('img',tr).slice(own.length).forEach(i=>{i.alt='';i.setAttribute('aria-hidden','true');prep(i)});
  let x=0,sp=+m.dataset.speed||40,cur=sp,tgt=sp,vis=false,hard=false;
  m.addEventListener('pointerenter',()=>tgt=0);m.addEventListener('pointerleave',()=>tgt=sp);
  m.addEventListener('focusin',()=>tgt=0);m.addEventListener('focusout',()=>tgt=sp);
  new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(m);
  addEventListener('resize',()=>{w=0});
  tick.push((t,dt)=>{if(!vis||d.hidden)return;if(!w)w=tr.scrollWidth/2;const boost=Math.min(Math.abs(Y-PY)/Math.max(dt,1)*1000,2400)*.06;cur+=((tgt&&!hard?tgt+boost:0)-cur)*.08;x-=cur*dt/1000;if(-x>=w)x+=w;tr.style.transform=`translate3d(${x.toFixed(2)}px,0,0)`});
});

/* ---------- pause buttons ---------- */

/* ---------- hero film (from the partner build) ----------
   The NeuSix film, landscape or portrait cut by screen shape. The poster paints first; the film fades in once it can play,
   after the page has loaded. It pauses off-screen and in a hidden tab. Reduced motion or Data Saver: poster only. */
const hst=$('#hstage'),hv=$('#hv'),POR=matchMedia('(max-aspect-ratio: 1/1)');
const hSave=!!(navigator.connection&&navigator.connection.saveData);
let hCut='',hVis=true;
const hsync=()=>{if(!hCut)return;if(hVis&&!d.hidden)hv.play().catch(()=>{});else hv.pause()};
function hpick(){if(RM||hSave)return;const c=POR.matches?'m/hero-film-m.mp4':'m/hero-film.mp4';if(c===hCut)return;hCut=c;hv.classList.remove('on');hv.poster=POR.matches?'m/hero-film-m.jpg':'m/hero-film.jpg';hv.src=c;hv.load();hsync()}
hv.addEventListener('playing',()=>hv.classList.add('on'));
if(d.readyState==='complete')hpick();else addEventListener('load',hpick,{once:true});
POR.addEventListener('change',()=>{if(hCut)hpick()});
new IntersectionObserver(e=>{hVis=e[0].isIntersecting;hsync()},{threshold:.05}).observe(hst);

/* ---------- purpose: word fill + footage ---------- */
const fillEl=$('[data-fill]');let words=[];
if(fillEl){fillEl.innerHTML=fillEl.textContent.trim().split(/\s+/).map(w=>`<span class="w">${esc(w)}</span>`).join(' ');words=$$('.w',fillEl);if(RM)words.forEach(w=>w.style.opacity=1)}
tick.push(()=>{if(RM||!words.length)return;const r=box(fillEl);if(r.top<VH&&r.bottom>0){const p=clamp((VH*.85-r.top)/(r.height+VH*.4),0,1)*words.length;words.forEach((w,i)=>{const o=(.22+.78*clamp(p-i,0,1)).toFixed(2);if(w._o!==o){w.style.opacity=o;w._o=o}})}});

/* ---------- microservices library: rail + sphere + pills ---------- */
const AREAS=[
 ['EAI','Enterprise AI',80,'Document AI, RAG, agents, decision models and the LLMOps and MLOps plumbing every enterprise POC sits on.','Enterprise AI'],
 ['CV','Computer Vision',65,'Detection, inspection, recognition, measurement and video understanding.','Computer Vision'],
 ['DTW','Digital Twins',55,'Live models of assets, sites and processes for monitoring, simulation and what-if decisions.','Digital Twins'],
 ['IOT','IoT',55,'Device onboarding, protocols, telemetry, control and sensing from plant floor to field.','IoT'],
 ['EDG','Edge AI',50,'Compressing, deploying, updating and running models on cameras, gateways, vehicles and devices.','Edge AI'],
 ['PAI','Physical AI',50,'Perception, planning and control for robots, drones and autonomous machines.','Physical AI'],
 ['XR','AR, VR, XR & MR',50,'Immersive training, remote assistance, visualization and spatial computing.','AR / VR / XR / MR'],
 ['NLP','NLP & NLU',50,'Language understanding, extraction, summarization and conversation, including Indic and Arabic.','NLP & NLU'],
 ['BCH','Blockchain',45,'Provenance, verifiable credentials, tokenization and shared-ledger workflows between parties.','Blockchain'],
 ['DNN','Deep Neural Networks',40,'Training, adaptation, optimization and reliability services for deep models.','Deep Neural Networks'],
 ['FSM','Frontier & Sovereign Models',35,'Using frontier APIs safely, and running, adapting and governing models on sovereign infrastructure.','Frontier & Sovereign Models'],
 ['FRC','Fractals',25,'Scaling and complexity analysis for texture, signals and materials, plus procedural generation.','Fractals']
].map(([c,l,n,b,k])=>({c,l,n,b,k}));
const FALLBACK={'Enterprise AI':['Document Ingestion & Parsing','Enterprise RAG Retrieval Service','Contract Clause Extraction & Risk Scoring'],'Computer Vision':['Object Detection Service','Multi-Object Tracking','Visual Anomaly Detection (Unsupervised)'],'Digital Twins':['Real-Time Twin State Sync','Asset Hierarchy & Twin Graph'],'IoT':['OPC UA Connector','Device Provisioning & Onboarding'],'Edge AI':['Edge Model Quantization Service','Over-the-Air Model Update'],'Physical AI':['Grasp Planning Service','SLAM & Localization Service'],'AR / VR / XR / MR':['Remote Expert Assistance','AR Work Instructions'],'NLP & NLU':['Intent Classification','Named Entity Recognition (Domain)'],'Blockchain':['Smart Contract Template Library','Permissioned Ledger Provisioning'],'Deep Neural Networks':['Distributed Training Orchestrator','Hyperparameter Optimization'],'Frontier & Sovereign Models':['Air-Gapped LLM Deployment Kit','Sovereign Model Hosting Stack'],'Fractals':['Fractal Dimension Estimation','Lacunarity Texture Analysis']};
const rail=$('#rail');
const DRAW=window.NX_DRAW||{};
rail.innerHTML=AREAS.map((a,i)=>`<button class="card" type="button" aria-pressed="false" data-i="${i}"><span class="meta"><span>${pad(i+1)}&ensp;NX-${a.c}</span><b>${a.n} services</b></span>${DRAW[a.c]?`<span class="dr" aria-hidden="true">${DRAW[a.c]}</span>`:''}<span class="ct">${esc(a.l)}</span><p>${esc(a.b)}</p><span class="cgo"><span class="t">Explore</span><svg class="ico"><use href="#i-ch"/></svg></span></button>`).join('');
const cards=$$('.card',rail);
let railHold=false,railVis=false,libPaused=false,railAcc=0,holdT=0;
const cardStep=()=>cards[0].offsetWidth+16;
const railGo=n=>{const max=rail.scrollWidth-rail.clientWidth-4;if(n>0&&rail.scrollLeft>=max)rail.scrollTo({left:0,behavior:RM?'auto':'smooth'});else rail.scrollBy({left:n*cardStep(),behavior:RM?'auto':'smooth'})};
const hold=()=>{railHold=true;clearTimeout(holdT);holdT=setTimeout(()=>{railHold=false},6000)};
$('#lpv').addEventListener('click',()=>{hold();railGo(-2)});$('#lnx').addEventListener('click',()=>{hold();railGo(2)});
rail.addEventListener('pointerenter',()=>{railHold=true;clearTimeout(holdT)});rail.addEventListener('pointerleave',()=>{railHold=false;railAcc=0});
rail.addEventListener('focusin',()=>{railHold=true});rail.addEventListener('focusout',()=>{railHold=false});
rail.addEventListener('touchstart',hold,{passive:true});
new IntersectionObserver(e=>{railVis=e[0].intersectionRatio>=.4},{threshold:[0,.4,1]}).observe(rail);
// the card drawings only animate while the library is on screen
new IntersectionObserver(e=>{$('#library').classList.toggle('paused',!e[0].isIntersecting)},{rootMargin:'100px 0px'}).observe(rail);

const cloud=$('#cloud'),cv=$('#cv'),cx=cv.getContext('2d'),pillsEl=$('#pills'),fcN=$('#fcN'),fcL=$('#fcL'),capT=$('#capT');
const CAP0=capT.textContent;let sel=-1,shown=600;
function setArea(i,scroll){sel=i;cards.forEach((c,j)=>{const on=j===i;c.setAttribute('aria-pressed',String(on));$('.t',c).textContent=on?'In focus below':'Explore';$('use',c).setAttribute('href',on?'#i-cd':'#i-ch')});
  const a=AREAS[i],to=a?a.n:600;if(RM)fcN.textContent=to;else roll(fcN,String(to),String(shown),700);shown=to;
  dirty=true;fcL.textContent=a?a.l:'Services';capT.textContent=a?a.b:CAP0;poolReset();if(scroll)goCenter(cloud)}
rail.addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;const i=+c.dataset.i,nx=sel===i?-1:i;setArea(nx,nx>=0)});

// Fibonacci sphere, one dot per service, areas scattered with a seeded shuffle
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const aidx=[];AREAS.forEach((a,i)=>{for(let k=0;k<a.n;k++)aidx.push(i)});for(let i=aidx.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[aidx[i],aidx[j]]=[aidx[j],aidx[i]]}
const PTS=aidx.map((a,i,arr)=>{const y=1-(i/(arr.length-1))*2,r=Math.sqrt(1-y*y),th=i*2.399963229728653;return{x:Math.cos(th)*r,y,z:Math.sin(th)*r,a,sx:0,sy:0,sz:0}});
const TILT=.32,CT=Math.cos(TILT),ST=Math.sin(TILT);
let W=0,H=0,R=0,CX=0,CY=0,rot=.6,slots=[],pills=[],names=null,pool=[],pi=0,cyc=0,hop=0,small=false;
function makeSlots(){small=W<1100;if(small){const ph=mob.matches?30:34;const top=[.035,.105,.175].map((y,k)=>({x:W/2+(mob.matches?0:(k%2?-1:1)*Math.min(70,W*.12)),y:H*y+ph/2,side:'t'}));const bot=[.79,.86,.93].map((y,k)=>({x:W/2+(mob.matches?0:(k%2?1:-1)*Math.min(70,W*.12)),y:H*y,side:'b'}));return top.concat(bot)}
  const n=6,off=[46,16,0,0,16,46],L=[],Rr=[];for(let k=0;k<n;k++){const y=H*(.12+k*.152);L.push({x:CX-R-64-off[k],y,side:'l'});Rr.push({x:CX+R+64+off[k],y,side:'r'})}return L.concat(Rr)}
function place(p){const s=p.slot;if(!s)return;const w=p.el.offsetWidth;let x=s.x;if(s.side==='l')x=Math.max(x,w+8);else if(s.side==='r')x=Math.min(x,W-w-8);else x=clamp(x,w/2+8,W-w/2-8);p.ax=x;p.el.style.left=x+'px';p.el.style.top=s.y+'px';p.el.style.setProperty('--tx',s.side==='l'?'-100%':s.side==='r'?'0%':'-50%')}
function fit(){const b=cloud.getBoundingClientRect();if(!b.width)return;W=b.width;H=b.height;const dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cx.setTransform(dpr,0,0,dpr,0,0);
  R=W<1100?Math.min(W*.34,H*.27,190):Math.min(H*.4,W*.19,250);CX=W/2;CY=H/2;slots=makeSlots();
  while(pills.length<slots.length){const el=d.createElement('span');el.className='pill out';pillsEl.appendChild(el);pills.push({el,pt:null,a:-1,on:false})}
  while(pills.length>slots.length){pills.pop().el.remove()}
  pills.forEach((p,k)=>{p.slot=slots[k];place(p)})}
function project(){const cr=Math.cos(rot),sr=Math.sin(rot);for(const p of PTS){const x=p.x*cr+p.z*sr,z=-p.x*sr+p.z*cr;p.sx=CX+x*R;p.sy=CY+(p.y*CT-z*ST)*R;p.sz=p.y*ST+z*CT}}
function anchor(p){const s=p.slot,h=small&&mob.matches?15:17,x=p.ax==null?s.x:p.ax;return s.side==='t'?[x,s.y+h]:s.side==='b'?[x,s.y-h]:[x,s.y]}
function pickDot(p){const s=p.slot;if(!s)return null;let best=null,bs=1e9;const used=new Set(pills.map(q=>q.pt));
  for(let i=0;i<PTS.length;i++){const q=PTS[i];if(used.has(i)||q.sz<.3)continue;if(p.a>=0&&q.a!==p.a)continue;
    if(s.side==='l'&&q.sx>CX-R*.25)continue;if(s.side==='r'&&q.sx<CX+R*.25)continue;if(s.side==='t'&&q.sy>CY-R*.2)continue;if(s.side==='b'&&q.sy<CY+R*.2)continue;
    const sc=Math.abs(q.sy-s.y)*(s.side==='t'||s.side==='b'?.2:1)+Math.abs(q.sx-s.x)*(s.side==='t'||s.side==='b'?1:.15)+rnd()*40;if(sc<bs){bs=sc;best=i}}
  return best}
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function poolReset(){const src=names||FALLBACK;let list=[];if(sel>=0)list=(src[AREAS[sel].k]||[]).map(n=>({n,a:sel}));else AREAS.forEach((a,i)=>(src[a.k]||[]).forEach(n=>list.push({n,a:i})));pool=shuffle(list);pi=0;pills.forEach((p,k)=>setTimeout(()=>swapPill(p,k===pills.length-1),RM?0:120+k*70))}
function nextName(){const shownN=new Set(pills.map(p=>p.el.textContent));for(let g=0;g<pool.length;g++){if(pi>=pool.length){shuffle(pool);pi=0}const it=pool[pi++];if(!shownN.has(it.n))return it}return pool[0]}
function swapPill(p,live=true){const it=nextName();if(!it||!p.slot)return;p.el.classList.add('out');p.on=false;
  setTimeout(()=>{p.el.textContent=it.n;p.a=it.a;p.pt=pickDot(p);if(p.pt==null){p.a=-1;p.pt=pickDot(p)}p.on=true;place(p);dirty=true;p.el.classList.remove('out');if(live){pills.forEach(q=>q.el.classList.remove('live'));p.el.classList.add('live')}},RM?0:500)}
function draw(){cx.clearRect(0,0,W,H);
  cx.lineWidth=1;cx.strokeStyle='rgba(64,62,142,.16)';cx.beginPath();cx.arc(CX,CY,R+22,0,6.2832);cx.stroke();
  cx.strokeStyle='rgba(64,62,142,.35)';cx.beginPath();[[0,-1],[0,1],[-1,0],[1,0]].forEach(([a,b])=>{cx.moveTo(CX+a*(R+30),CY+b*(R+30));cx.lineTo(CX+a*(R+44),CY+b*(R+44))});cx.stroke();
  for(const p of PTS){const dep=(p.sz+1)/2;let al=.08+dep*.62,s=.6+dep*1.5;if(sel>=0){if(p.a===sel){al=.35+dep*.65;s+=.6}else al*=.2}cx.fillStyle=`rgba(49,49,104,${al.toFixed(3)})`;cx.beginPath();cx.arc(p.sx,p.sy,s,0,6.2832);cx.fill()}
  for(const p of pills){if(!p.on||p.pt==null)continue;const q=PTS[p.pt],[ax,ay]=anchor(p),live=p.el.classList.contains('live');
    cx.strokeStyle=live?'rgba(239,112,61,.55)':'rgba(64,62,142,.32)';cx.lineWidth=1;cx.beginPath();cx.moveTo(ax,ay);cx.lineTo(q.sx,q.sy);cx.stroke();
    cx.fillStyle='rgba(252,252,253,.9)';cx.beginPath();cx.arc(q.sx,q.sy,6.5,0,6.2832);cx.fill();
    cx.strokeStyle=live?'#EF703D':'#313168';cx.lineWidth=1.2;cx.beginPath();cx.arc(q.sx,q.sy,6.5,0,6.2832);cx.stroke();
    cx.fillStyle=live?'#EF703D':'#313168';cx.beginPath();cx.arc(q.sx,q.sy,2.4,0,6.2832);cx.fill()}}
let cVis=false,loaded=false,dirty=true;
new IntersectionObserver(e=>{cVis=e[0].isIntersecting;dirty=true},{rootMargin:'100px 0px'}).observe(cloud);
new IntersectionObserver(e=>{if(e[0].isIntersecting&&!loaded){loaded=true;fetch('m/names.json').then(r=>r.json()).then(j=>{names=j;poolReset()}).catch(()=>{})}},{rootMargin:'600px 0px'}).observe(rail);
let fitT=0;addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>{fit();pills.forEach(p=>{p.pt=pickDot(p)});dirty=true},150)});
fit();poolReset();
tick.push((t,dt)=>{if(!cVis)return;if(!W)fit();const spin=!RM&&!libPaused&&!d.hidden;if(spin)rot+=dt*.00012;else if(!dirty)return;dirty=spin;project();
  for(const p of pills)if(p.on&&p.pt!=null&&PTS[p.pt].sz<.05){const np=pickDot(p);if(np!=null)p.pt=np}
  draw();if(!RM&&!libPaused&&!d.hidden){cyc+=dt;if(cyc>2600&&pills.length){cyc=0;hop=(hop+5)%pills.length;swapPill(pills[hop])}}});

/* ---------- competencies ---------- */
const COMP=[
 ['Enterprise Automation','AUT','comp-automation','Work that runs itself, with people in charge.','We combine document AI, agents and workflow orchestration to take repetitive steps out of finance, operations and service, with approvals and audit trails built in.',['Document processing','Agentic workflows','Exception handling'],'See 80 Enterprise AI services',0,'<circle cx="10" cy="10" r="3"/><path d="M10 2.5v2.2M10 15.3v2.2M2.5 10h2.2M15.3 10h2.2M4.7 4.7l1.6 1.6M13.7 13.7l1.6 1.6M4.7 15.3l1.6-1.6M13.7 6.3l1.6-1.6"/>'],
 ['Edge Computing','EDG','hero-edge-ai','Intelligence where the data is born.','We compress, deploy and manage AI models on cameras, gateways, vehicles and on-site servers, so decisions happen in milliseconds, keep working offline and keep sensitive data on the premises.',['On-device inference','Fleet model updates','Offline-first operations'],'See 50 Edge AI services',4,'<rect x="5.5" y="5.5" width="9" height="9" rx="1.5"/><path d="M8 2.5v3M12 2.5v3M8 14.5v3M12 14.5v3M2.5 8h3M2.5 12h3M14.5 8h3M14.5 12h3"/>'],
 ['Building Sovereign Models','SOV','svc-modernization','Your models, your data, your rules.','We train, adapt and run language and vision models on infrastructure you control, in your region and in your languages, with the governance, evaluation and security that regulated work demands.',['Private LLM hosting','Domain fine-tuning','Model governance'],'See 35 Frontier & Sovereign Models services',10,'<path d="M10 2.5l6 2.5v4.8c0 3.6-2.6 6.5-6 7.7-3.4-1.2-6-4.1-6-7.7V5z"/><path d="M7.5 10l1.8 1.8L13 8"/>'],
 ['Digital Twins','DTW','hero-digital-twins','Test it on the model, not the plant.','We build live digital models of assets, sites and processes, fed by real sensor and operational data, so teams can monitor performance, simulate changes and try what-if decisions before touching the real thing.',['Asset monitoring','Process simulation','What-if planning'],'See 55 Digital Twins services',2,'<rect x="2" y="6" width="6.5" height="6.5"/><rect x="11.5" y="6" width="6.5" height="6.5" stroke-dasharray="2 2"/><path d="M9.5 8h1.5M9.5 10.5h1.5"/>'],
 ['Extended Reality','XR','comp-xr','See the work before it exists.','We build AR, VR and mixed-reality tools for training, remote assistance and design review, so teams can rehearse, inspect and decide inside a faithful model of the real thing.',['Immersive training','Remote expert assistance','Spatial design review'],'See 50 AR, VR, XR & MR services',6,'<rect x="2" y="6" width="16" height="9" rx="3"/><circle cx="7" cy="10.5" r="1.8"/><circle cx="13" cy="10.5" r="1.8"/>'],
 ['Blockchain','BCH','comp-blockchain','Records every party can trust.','We design shared-ledger workflows for provenance, verifiable credentials and settlement, so partners can exchange data without reconciling it all over again.',['Supply-chain provenance','Verifiable credentials','Tokenized assets'],'See 45 Blockchain services',8,'<rect x="1.5" y="7.5" width="5" height="5"/><rect x="7.5" y="7.5" width="5" height="5"/><rect x="13.5" y="7.5" width="5" height="5"/>'],
 ['Robotics/IoT','ROB','comp-robotics','Connected machines that see, plan and act safely.','We connect sensors, machines and robots from plant floor to field, and build the perception, motion planning and telemetry that let them work reliably alongside people.',['Autonomous navigation','Condition monitoring','Teleoperation'],'See 50 Physical AI services',5,'<path d="M4 17.5h9M6 17.5V15h5v2.5M8.5 15V9.5l5-4"/><circle cx="8.5" cy="9.5" r="1.6"/><circle cx="13.5" cy="5.5" r="1.6"/><path d="M15 4.5l2-1.5"/>'],
 ['Quantum Computing','QC','comp-quantum','Ready for the next class of compute.','We help teams find the optimization and simulation problems where quantum and quantum-inspired methods could pay off, and run focused pilots that test them honestly.',['Readiness assessment','Optimization pilots','Quantum-inspired solvers'],'Discuss a pilot with us',-1,'<ellipse cx="10" cy="10" rx="8" ry="3.2"/><ellipse cx="10" cy="10" rx="8" ry="3.2" transform="rotate(60 10 10)"/><ellipse cx="10" cy="10" rx="8" ry="3.2" transform="rotate(-60 10 10)"/><circle cx="10" cy="10" r="1.2"/>']
].map(([l,c,v,h,p,u,k,a,ic])=>({l,c,v,h,p,u,k,a,ic}));
/* each use reads as exactly two lines, split where the two halves are closest in length */
const two=s=>{const w=s.split(' ');if(w.length<2)return esc(s);let at=1,best=1e9;for(let i=1;i<w.length;i++){const dd=Math.abs(w.slice(0,i).join(' ').length-w.slice(i).join(' ').length);if(dd<best){best=dd;at=i}}return `<i>${esc(w.slice(0,at).join(' '))}</i> <i>${esc(w.slice(at).join(' '))}</i>`};
const cp=$('#cp'),cpbg=$('#cpbg'),cpt=$('#cpt'),cpst=$('#cpst'),cpu=$('#cpu'),cpk=$('#cpk');
cp.style.setProperty('--dur','7s');
cpbg.innerHTML=COMP.map(c=>`<div class="gr rich"><img src="m/${c.v}.jpg" alt="" loading="lazy" decoding="async"><video muted loop playsinline preload="none" data-src="m/${c.v}.mp4"></video></div>`).join('');
cpt.innerHTML=COMP.map((c,i)=>`<button class="tab" role="tab" id="ct${i}" aria-selected="false" aria-controls="cpst" tabindex="-1" type="button"><span class="ic"><svg viewBox="0 0 20 20" aria-hidden="true">${c.ic}</svg></span><span>${esc(c.l)}</span><svg class="rg" viewBox="0 0 16 16" aria-hidden="true"><circle class="t" cx="8" cy="8" r="7"/><circle class="f" cx="8" cy="8" r="7" pathLength="1"/></svg></button>`).join('');
const tabs=$$('.tab',cpt),cpG=$$('.gr',cpbg);let ci=-1,cpVis=false,cpHover=false;
let dwell=0;function cplay(){clearTimeout(dwell);cpG.forEach((g,j)=>{const v=$('video',g);if(j===ci&&cpVis&&!RM&&!mob.matches&&!d.hidden){const go=()=>{if(j!==ci)return;if(!v.getAttribute('src'))v.src=v.dataset.src;v.play().then(()=>v.classList.add('on')).catch(()=>{})};if(v.getAttribute('src'))go();else dwell=setTimeout(go,600)}else v.pause()})}
function cshow(i,focus){if(i===ci)return;ci=i;const c=COMP[i];
  tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(j===i));t.tabIndex=j===i?0:-1});cpst.setAttribute('aria-labelledby','ct'+i);
  $('#cpl').textContent=c.l;$('#cph').textContent=c.h;$('#cpp').textContent=c.p;$('#cpc').textContent='NX-'+c.c;
  cpu.innerHTML=c.u.map((u,k)=>`<li><span>${pad(k+1)}</span><b>${two(u)}</b></li>`).join('');
  cpk.firstElementChild.textContent=c.k;cpk.dataset.area=c.a;cpk.setAttribute('href',c.a<0?'#cta':'#library');
  if(!RM)[cpst,cpu].forEach(el=>{el.classList.remove('swap');void el.offsetWidth;el.classList.add('swap')});
  cpG.forEach((g,j)=>g.classList.toggle('on',j===i));cplay();if(focus)tabs[i].focus()}
const cpPause=()=>{const p=cpHover||!cpVis||RM;cp.classList.toggle('paused',p);cpst.setAttribute('aria-live',p?'polite':'off')};
tabs.forEach((t,i)=>t.addEventListener('click',()=>cshow(i)));
cpt.addEventListener('keydown',e=>{const k=e.key;let n=null;if(k==='ArrowRight'||k==='ArrowDown')n=(ci+1)%8;if(k==='ArrowLeft'||k==='ArrowUp')n=(ci+7)%8;if(k==='Home')n=0;if(k==='End')n=7;if(n!=null){e.preventDefault();cshow(n,true)}});
cpt.addEventListener('animationend',e=>{if(e.target.classList.contains('f'))cshow((ci+1)%8)});
cp.addEventListener('pointerenter',()=>{cpHover=true;cpPause()});cp.addEventListener('pointerleave',()=>{cpHover=false;cpPause()});
cp.addEventListener('focusin',()=>{cpHover=true;cpPause()});cp.addEventListener('focusout',()=>{cpHover=false;cpPause()});
new IntersectionObserver(e=>{cpVis=e[0].intersectionRatio>=.35;cpPause();cplay()},{threshold:[0,.35,1]}).observe(cp);
new IntersectionObserver(e=>{if(e[0].isIntersecting&&!RM&&!mob.matches)idle(()=>arm($('video',cpG[ci])))},{rootMargin:'1000px 0px'}).observe(cp);
cpk.addEventListener('click',e=>{const a=+cpk.dataset.area;if(a>=0){e.preventDefault();e.stopPropagation();setArea(a,true)}});
cshow(0);cpPause();

/* ---------- industries ---------- */
const IND=[
 ['Healthcare & Life Sciences','Patient/clinic operations, care coordinator workflows, revenue workflows, knowledge support.','ind-healthcare'],
 ['Retail & Consumer (Omnichannel)','Merchandising ops, store workflows, customer support, inventory/process visibility.','ind-retail'],
 ['BFSI (Banking, Financial Services & Insurance)','Underwriting/claims workflows, risk operations, compliance-ready automation.','ind-bfsi'],
 ['Manufacturing & Industrial','Production operations, quality workflows, maintenance operations, supply chain visibility.','ind-manufacturing'],
 ['Aviation, Travel & Logistics','Operations control, turnaround workflows, service operations, exception handling.','ind-aviation'],
 ['Real Estate & Construction','Project workflows, approvals, vendor coordination, reporting integrity.','ind-realestate'],
 ['Professional Services','Delivery workflows, knowledge workflows, operational governance.','ind-professional'],
 ['Energy & Utilities','Asset operations, reliability workflows, field operations support.','ind-energy'],
 ['Public Sector & Smart Infrastructure','Citizen services workflows, grievance/requests routing, compliance processes.','ind-public']];
const indb=$('#indb'),indl=$('#indl'),indf=$('#indf');
indb.style.setProperty('--dur','3.6s');
indl.innerHTML=IND.map((x,i)=>`<li><button class="ii" type="button" aria-expanded="false"><span class="n">${pad(i+1)}</span><span class="nm">${esc(x[0])}</span><span class="ch" aria-hidden="true"><svg class="ico" style="width:14px;height:14px"><use href="#i-ar"/></svg></span></button><div class="iw"><div><p>${esc(x[1])}</p></div></div><div class="ipg"><i></i></div></li>`).join('');
indf.insertAdjacentHTML('afterbegin',IND.map(x=>`<div class="gr"><img src="m/${x[2]}.jpg" alt="" loading="lazy" decoding="async"></div>`).join(''));
indf.insertAdjacentHTML('beforeend','<div id="tags" style="position:absolute;inset:0;z-index:4"></div>');
const ilis=$$('li',indl),igr=$$('.gr',indf),tagsEl=$('#tags'),TP=[[7,24],[40,42],[10,62],[44,80]];
let ii=-1,iHover=false,iVis=false,hT=0;
function ishow(i){if(i===ii)return;ii=i;ilis.forEach((l,j)=>{l.classList.toggle('on',j===i);$('.ii',l).setAttribute('aria-expanded',String(j===i))});igr.forEach((g,j)=>g.classList.toggle('on',j===i));
  $('#icl').textContent=IND[i][0];
  const items=IND[i][1].replace(/\.$/,'').split(/,\s*/).slice(0,4);
  tagsEl.innerHTML=items.map((t,k)=>`<span class="tag" style="left:${TP[k][0]}%;top:${TP[k][1]}%;--d:${(.15+k*.12).toFixed(2)}s">${esc(t)}</span>`).join('');
  requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.tag',tagsEl).forEach(t=>t.classList.add('on'))))}
const iPause=()=>indb.classList.toggle('paused',iHover||!iVis||RM);
ilis.forEach((l,i)=>{const b=$('.ii',l);b.addEventListener('click',()=>ishow(i));b.addEventListener('pointerenter',()=>{if(!desk.matches)return;clearTimeout(hT);hT=setTimeout(()=>ishow(i),140)});b.addEventListener('pointerleave',()=>clearTimeout(hT));b.addEventListener('focus',()=>ishow(i))});
indl.addEventListener('animationend',e=>{if(e.target.parentElement&&e.target.parentElement.classList.contains('ipg'))ishow((ii+1)%IND.length)});
indb.addEventListener('pointerenter',()=>{iHover=true;iPause()});indb.addEventListener('pointerleave',()=>{iHover=false;iPause()});
indb.addEventListener('focusin',()=>{iHover=true;iPause()});indb.addEventListener('focusout',()=>{iHover=false;iPause()});
new IntersectionObserver(e=>{iVis=e[0].intersectionRatio>=.3;iPause()},{threshold:[0,.3,1]}).observe(indb);
ishow(0);iPause();

/* ---------- approach BlurStage + lazy section films ---------- */
const ap=$('#approach'),apbg=$('#apbg'),apGr=$('.gr',apbg),apFog=$('.apfog',apbg),apVeil=$('.apveil',apbg);let apT=-1;
tick.push(()=>{const r=box(ap);if(r.bottom<0||r.top>VH)return;const t=RM?0:clamp(-r.top/Math.max(1,r.height-VH),0,1);if(Math.abs(t-apT)>.0015){apT=t;const s=`scale(${(1+t*.16).toFixed(4)})`;apGr.style.transform=s;apFog.style.transform=s;apFog.style.opacity=t.toFixed(3);apVeil.style.opacity=(.1+t*.42).toFixed(3)}const v=$('video',apbg);if(v&&v.getAttribute('src')){if(t>.9&&!v.paused)v.pause();else if(t<=.9&&v.paused&&!d.hidden&&!mob.matches&&!RM)v.play().catch(()=>{})}});
const idle=f=>(window.requestIdleCallback||(g=>setTimeout(g,1)))(f,{timeout:800});
const arm=v=>{if(v&&!v.getAttribute('src')){v.preload='auto';v.src=mob.matches&&v.dataset.srcM?v.dataset.srcM:v.dataset.src}};
// Phones skip background films, except ones that ship a small phone cut (data-src-m), unless Save-Data is on.
const vOK=v=>!mob.matches||(!!v.dataset.srcM&&!hSave);
function lazyVid(el){const v=$('video',el);if(!v||RM)return;
  new IntersectionObserver(e=>{if(e[0].isIntersecting&&vOK(v))idle(()=>arm(v))},{rootMargin:'1000px 0px'}).observe(el);
  new IntersectionObserver(e=>{if(e[0].isIntersecting&&vOK(v)&&!d.hidden){arm(v);v.play().then(()=>v.classList.add('on')).catch(()=>{})}else v.pause()},{rootMargin:'120px 0px'}).observe(el)}
lazyVid(apbg);lazyVid($('#ctag'));lazyVid($('#purm'));

/* ---------- outcomes ---------- */
const OUT=[['Cycle time','Reduce cycle time by','20–35%',20,35,'through our existing workflow optimization and intelligent workflow automation with absolute decision support.'],['Operation cost','Cut operation cost by','10–25%',10,25,'using our predictive and operations intelligence.'],['Reliability uptime','Improve reliability uptime by','95–99%',95,99,'with modernization, observability, and resilience patterns']];
const oc=$('#outcomes'),otb=$$('.otb'),band=$('#band'),onEl=$('#on');let oi=0,oHover=false,oVis=false,oSeen=false;
oc.style.setProperty('--dur','4s');if(!RM)onEl.textContent=zero(OUT[0][2]);
const setBand=o=>{band.style.setProperty('--a',o[3]+'%');band.style.setProperty('--b',o[4]+'%')};
function oshow(i){const prev=OUT[oi];oi=i;const o=OUT[i];otb.forEach((b,j)=>{b.setAttribute('aria-selected',String(j===i));b.tabIndex=j===i?0:-1});$('#op').setAttribute('aria-labelledby','ot'+i);
  $('#ok').textContent=o[0];$('#oh').textContent=o[1];$('#opx').textContent=o[5];if(RM)onEl.textContent=o[2];else roll(onEl,o[2],prev[2],900);setBand(o);
  const pin=$('#opin');if(!RM){pin.classList.remove('swap');void pin.offsetWidth;pin.classList.add('swap')}}
otb.forEach((b,i)=>{b.tabIndex=i?-1:0;b.addEventListener('click',()=>{if(i!==oi)oshow(i)})});
$('#ot').addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();oshow((oi+1)%3);otb[oi].focus()}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();oshow((oi+2)%3);otb[oi].focus()}});
$('#ot').addEventListener('animationend',e=>{if(e.target.classList.contains('opg'))oshow((oi+1)%3)});
const oPause=()=>{const p=oHover||!oVis||RM;oc.classList.toggle('paused',p);$('#op').setAttribute('aria-live',p?'polite':'off')};
const ocb=$('.ocb');
ocb.addEventListener('focusin',()=>{oHover=true;oPause()});ocb.addEventListener('focusout',()=>{oHover=false;oPause()});
new IntersectionObserver(e=>{oVis=e[0].intersectionRatio>=.35;if(oVis&&!oSeen){oSeen=true;setBand(OUT[oi]);if(!RM)roll(onEl,OUT[oi][2])}oPause()},{threshold:[0,.35,1]}).observe(ocb);
if(RM)setBand(OUT[0]);
oPause();

/* ---------- impact staircase settle ---------- */
const csg=$('#csg'),csc=$$('.cs',csg);
csc.forEach(c=>{c.style.transition='opacity .9s cubic-bezier(.16,1,.3,1),border-color .3s,box-shadow .3s'});
wide.addEventListener('change',()=>{if(!wide.matches)csc.forEach(c=>c.style.transform='')});
tick.push(()=>{if(RM||!wide.matches)return;const r=box(csg);if(r.top>VH||r.bottom<0)return;const p=clamp((VH-r.top)/(VH*.9),0,1),off=56*Math.max(0,1-p*1.25);csc.forEach((c,i)=>{c.style.transform=`translate3d(0,${((csc.length-1-i)*off).toFixed(1)}px,0)`})});

/* ---------- CTA film parallax ---------- */
const ctap=$('#ctap'),ctag=$('#ctag');
tick.push(()=>{if(RM)return;const r=box(ctap);if(r.top>VH||r.bottom<0)return;const c=(r.top+r.height/2-VH/2)/VH;ctag.style.transform=`translate3d(0,${clamp(c*-120,-70,70).toFixed(1)}px,0)`});

/* ---------- FAQ ---------- */
$$('.qa').forEach((q,i)=>{const a=$('.ans',q);a.id='faq'+i;$('button',q).setAttribute('aria-controls',a.id)});
$$('.qa>button').forEach(b=>b.addEventListener('click',()=>{const q=b.parentElement,o=!q.classList.contains('op2');q.classList.toggle('op2',o);b.setAttribute('aria-expanded',String(o))}));

/* ---------- tab visibility ---------- */
d.addEventListener('visibilitychange',()=>{if(d.hidden){$$('video').forEach(v=>v.pause())}else{hsync();cplay()}});
}
