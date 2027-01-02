const BY=Object.fromEntries([...VIDEOS,...PHOTOS].map(i=>[i.id,i]));
// niches in the order they are shown: name, colour, text on it, clips. A clip belongs to one niche.
const NICHES=[['Все','#111111','#fff'],['Товары','#ff6b3d','#111','why','skel','worth','melo','react','mbappe','front','ph-bust','ph-gold'],['Эксперты','#6b4df5','#fff','barter','hook','narc','agree'],['Рестораны','#ffc933','#111','rest','blind','ph-plate'],['Юмор','#ff7ac0','#111','tattoo','chat','advice','prime','spirit','bali','gym'],['Путешествия','#22b8f0','#111','travel','hotel','forest','guam','ph-night'],['Лайфстайл','#e8c9a8','#111','wrong','recap','photoday'],['ИИ-генерации','#3ddc84','#111','messi','ronaldo','yamal','miyagi','dog','girl']];
const NOF=id=>NICHES.findIndex((n,i)=>i&&n.indexOf(id)>2);
const chip=(n,i,on)=>`<button data-n="${i}" aria-pressed="${!!on}" style="--c:${n[1]};--ci:${n[2]}">${T.niches[i]}</button>`;
let niche=0;
const LIVE=id=>!!BY[id]&&!/^ph-[sl]/.test(id); // everything but screenshots has a preview clip
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches, TOUCH=matchMedia('(hover:none)').matches;
const mod=(a,n)=>((a%n)+n)%n, tc=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
// blob: keeps WebGL textures clean and lets a hover start at once the second time
const _b={}; const blob=(u,hi)=>_b[u]??=fetch(u,{priority:hi?'high':'auto'}).then(r=>{if(!r.ok)throw Error(u);return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{delete _b[u];return u});
const panel=document.createElement('aside'),veil=document.createElement('div');
panel.id='panel';veil.id='veil';document.body.append(veil,panel);
let isOpen=false,back=null;
const X=()=>`<button class="x" aria-label="${T.ui.close}">×</button>`,GO=()=>`<a class="cta" href="${tg(T.msg)}" target="_blank" rel="noopener">${T.cta}</a>`,IDEAS=()=>`<a class="cta" href="${tg(T.msgIdeas)}" target="_blank" rel="noopener">${T.contact.btn}</a>`,LINK=(go,t)=>`<button class="lnk" data-go="${go}">${t}</button>`;
function show(h){closeReels();if(!isOpen)back=document.activeElement;panel.innerHTML=X()+h;panel.scrollTop=0;isOpen=true;panel.classList.add('on');veil.classList.add('on');panel.querySelector('.x').focus({preventScroll:true})}
function hide(){isOpen=false;panel.querySelector('video')?.pause();panel.classList.remove('on');veil.classList.remove('on');back?.focus?.({preventScroll:true})}
const row=(t,id,sm='',plus='')=>`<li><span>${t}${sm?`<small>${sm}</small>`:''}</span>${money(id,plus)}</li>`;
const VIEW={
case:()=>{const k=T.case,b=(w,n)=>`<div><i style="width:${w}%"></i>${num(n,lang)}</div>`;return`<h2>${k.h}</h2><p>${k.p}</p><h3>${k.h3}</h3><div class="bars">${b(70,600000)+b(23.8,204000)+b(12.6,108000)+b(4.7,40000)}</div>
<div class="shots"><img src="m/ph-s1.jpg" alt="${k.alt1}"><img src="m/ph-s3.jpg" alt="${k.alt2}"></div><p>${LINK('why',k.watch)}</p><p class="note">${k.note}</p>${GO()}`},
price:()=>{const p=T.price;return`<h2>${p.h}</h2><p>${p.p}</p>
<section class="pk"><h3>${p.edit}</h3><p>${p.editP}</p><ul class="pr">${row(p.one,'one')+row(p.three,'three','≈ '+cash('u3')[0]+' '+p.each)+row(p.five,'five',cash('u5')[0]+' '+p.each)+row(p.long,'long','','+')+row(p.month,'month',p.monthS+' '+cash('extra')[0])}</ul></section>
<section class="pk"><h3>${p.shoot}</h3><p>${p.shootP}</p><ul class="pr">${row(p.s4,'shoot4',p.s4s)+row(p.s8,'shoot8',p.s8s)}</ul></section>
<section class="pk mon"><h3>${p.full}</h3><p class="big">${money('full')}<span>${p.per}</span></p><ul>${p.fullL.map(x=>`<li>${x}</li>`).join('')}</ul><p>${p.ads}</p></section>
<p>${p.after}</p><p class="acts">${IDEAS()}${LINK('faq',p.faq)}</p>`},
about:()=>{const a=T.about;return`<h2>${a.h}</h2><img class="me" src="m/ph-lana.jpg" alt="${a.alt}"><p>${a.p}</p><h3>${a.h1}</h3><p>${a.p1}</p><h3>${a.h2}</h3><p>${a.p2}</p><p class="acts">${GO()}${LINK('price',a.price)}${LINK('faq',T.price.faq)}</p>`},
contact:()=>{const k=T.contact;return`<h2>${k.h}</h2><p>${k.p}</p><p>${IDEAS()}</p><p>${k.nick} <b style="user-select:all;-webkit-user-select:all">@lanalo23</b></p><p class="acts"><span>${k.p2}</span>${LINK('price',T.about.price)}</p>`},
faq:()=>`<h2>${T.faq.h}</h2><div class="faq">${T.faq.q.map(([q,a],i)=>`<details${i?'':' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div><p class="acts">${GO()}${LINK('price',T.about.price)}</p>`};
function openItem(id){if(id=='menu')return openReels();if(VIEW[id])return show(VIEW[id]());const i=BY[id];i.ph?openItem(i.of):openReels(id)}
let vDown=false;document.addEventListener('pointerdown',e=>vDown=e.target===veil,true);
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)openItem(g.dataset.go);else if(e.target.closest('.x')||e.target===veil&&vDown)hide()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&isOpen&&!reels.classList.contains('on'))hide()});
// «Все работы»: a full-screen vertical feed, one clip per screen, like Reels
const ORDER=NICHES.slice(1).flatMap(n=>n.slice(3).filter(id=>!/^ph-/.test(id)));
const reels=document.createElement('section');reels.id='reels';reels.setAttribute('role','dialog');reels.setAttribute('aria-modal','true');document.body.append(reels);
const I=d=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,SND=I('<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'),MUT=I('<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>');
let rAt=-1,rMute=false,rBack=null,rRaf=0,rMove=0,rDrag=false;
const slides=()=>[...reels.querySelectorAll('.sl')];
function openReels(id){if(isOpen)hide();rBack=document.activeElement;isOpen=true;rAt=-1;
 reels.setAttribute('aria-label',T.nav.menu);reels.innerHTML=`<div class="feed" tabindex="-1">${ORDER.map(id=>{const v=BY[id],w=tr(v);return`<article class="sl" data-id="${id}" style="--c:${NICHES[NOF(id)][1]};--ci:${NICHES[NOF(id)][2]}"><div class="ph" style="background-image:url(t/${id}.jpg)"><video playsinline loop preload="none" poster="m/${id}.jpg" aria-label="${w.t}"></video><span class="pl" aria-hidden="true">${I('<path d="M7 4l13 8-13 8z" fill="currentColor"/>')}</span>${/^ИИ/.test(v.f)?`<em class="ai">${T.ai}</em>`:''}<div class="inf"><b>${w.t}</b><dl><dt>${T.ui.section}</dt><dd>${w.n}</dd><dt>${T.ui.format}</dt><dd>${w.f}</dd><dt>${T.ui.len}</dt><dd>${tc(v.d)}</dd>${w.v?`<dt>${T.ui.viewsCap}</dt><dd>${w.v}</dd>`:''}</dl>${v.n=='Студия 3D-печати'?`<button data-go="case">${T.ui.toCase}</button>`:''}</div><div class="pb"><i></i></div></div></article>`}).join('')}<article class="sl end"><div class="ph"><h2>${T.ui.end}</h2>${IDEAS()}<button class="again">${T.ui.again}</button></div></article></div>
<button class="rb rx" aria-label="${T.ui.close}">${I('<path d="M5 5l14 14M19 5L5 19"/>')}</button><div class="side"><button class="rb ri" aria-label="${T.ui.info}" aria-pressed="false">${I('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>')}</button><button class="rb rs"></button><button class="rb up" aria-label="${T.ui.prev}">${I('<path d="M5 15l7-7 7 7"/>')}</button><button class="rb dn" aria-label="${T.ui.next}">${I('<path d="M5 9l7 7 7-7"/>')}</button></div><div class="go">${GO()}</div><div class="tags" role="group" aria-label="${T.nichesLabel}">${NICHES.map((n,i)=>i?chip(n,i):"").join("")}</div>`;
 rDown=false;reels.classList.remove('info');reels.classList.add('on');sound();const feed=reels.querySelector('.feed');feed.focus({preventScroll:true});
 {const i=id?ORDER.indexOf(id):niche?ORDER.findIndex(x=>NOF(x)==niche):0;setReel(i);feed.scrollTop=i*feed.clientHeight}
 // the clip follows the finger (or the mouse); a short swipe is enough to turn to the next one
 let y0=null,y=0,base=0,t0=0;feed.addEventListener('pointerdown',e=>{if(e.button||!e.isPrimary||e.target.closest('a,button,.pb,.info .inf'))return;y0=y=e.clientY;t0=e.timeStamp;cancelAnimationFrame(rMove);base=feed.scrollTop;rDrag=false});
 feed.addEventListener('pointermove',e=>{if(y0===null||!e.isPrimary)return;y=e.clientY;if(!rDrag&&Math.abs(y-y0)>8){rDrag=true;feed.setPointerCapture(e.pointerId)}if(rDrag)feed.scrollTop=base+y0-y});
 const end=e=>{if(y0===null||!e.isPrimary)return;const d=y0-y,v=Math.abs(d)/Math.max(1,e.timeStamp-t0);y0=null;if(!rDrag){if(feed.scrollTop!=rAt*feed.clientHeight)goReel(0);return}setTimeout(()=>rDrag=false);goReel(e.type=='pointerup'&&(Math.abs(d)>feed.clientHeight*.22||Math.abs(d)>30&&v>.3)?Math.sign(d):0)};
 feed.addEventListener('pointerup',end);feed.addEventListener('pointercancel',end);
 // one wheel gesture is one clip, also with trackpad inertia
 let gone=0,prev=0,lastW=0;feed.addEventListener('wheel',e=>{e.preventDefault();const n=e.timeStamp,d=Math.abs(e.deltaY),fresh=n-lastW>200||d>prev*1.6+4;prev=d;lastW=n;if(d<4||!fresh||n-gone<420)return;gone=n;goReel(e.deltaY>0?1:-1)},{passive:false});
 const tick=()=>{if(!reels.classList.contains('on'))return;const x=slides()[rAt],v=x?.querySelector('video');if(v?.duration)x.querySelector('.pb i').style.transform=`scaleX(${v.currentTime/v.duration})`;rRaf=requestAnimationFrame(tick)};tick()}
function closeReels(){if(!reels.classList.contains('on'))return;reels.classList.remove('on');cancelAnimationFrame(rRaf);cancelAnimationFrame(rMove);reels.querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src');v.load()});reels.innerHTML='';isOpen=false;rBack?.focus?.({preventScroll:true})}
function sound(){const b=reels.querySelector('.rs');b.innerHTML=rMute?MUT:SND;b.setAttribute('aria-label',rMute?T.ui.unmute:T.ui.mute);reels.querySelectorAll('video').forEach(v=>v.muted=rMute)}
function playReel(x){const v=x.querySelector('video');if(!v)return;v.muted=rMute;x.classList.remove('paused');v.play().catch(e=>{if(e.name!='NotAllowedError')return;if(!rMute){rMute=true;sound();v.play().catch(()=>x.classList.add('paused'))}else x.classList.add('paused')})}
function setReel(i){if(i<0||i==rAt)return;rAt=i;slides().forEach((x,k)=>{const v=x.querySelector('video');if(!v)return;const near=Math.abs(k-i)<2;if(near&&!v.hasAttribute('src')){v.preload='auto';v.src='m/'+x.dataset.id+'.mp4'}else if(!near&&v.hasAttribute('src')){v.pause();v.removeAttribute('src');v.load()}
  if(k==i){try{v.currentTime=0}catch{}playReel(x)}else v.pause()});
 const n=i<ORDER.length?NOF(ORDER[i]):0,tg=reels.querySelector('.tags');for(const b of tg.children){const on=b.dataset.n==n;b.setAttribute('aria-pressed',on);if(on)tg.scrollTo({left:b.offsetLeft-(tg.clientWidth-b.offsetWidth)/2,behavior:CALM?'auto':'smooth'})}
 reels.querySelector('.up').disabled=!i;reels.querySelector('.dn').disabled=i==ORDER.length;reels.classList.toggle('last',i==ORDER.length)}
function goReel(d){const f=reels.querySelector('.feed'),i=Math.max(0,Math.min(ORDER.length,rAt+d)),a=f.scrollTop,far=Math.abs(i-rAt)>1;setReel(i);cancelAnimationFrame(rMove);if(CALM||far){f.scrollTop=i*f.clientHeight;return}
 const s=performance.now(),go=n=>{const k=Math.min(1,Math.max(0,n-s)/340);f.scrollTop=a+(i*f.clientHeight-a)*(1-Math.pow(1-k,3));if(k<1)rMove=requestAnimationFrame(go)};rMove=requestAnimationFrame(go)}
addEventListener('resize',()=>{const f=reels.querySelector('.feed');if(f){cancelAnimationFrame(rMove);f.scrollTop=rAt*f.clientHeight}});
// the tap that opened the feed also ends in a click here: only presses that began inside count
let rDown=false;reels.addEventListener('pointerdown',()=>rDown=true,true);
reels.addEventListener('click',e=>{if(rDrag)return;const t=e.target;if(t.closest('a'))return;if(t.closest('.inf'))return;if(t.closest('.ri')){const on=reels.classList.toggle('info');return t.closest('.ri').setAttribute('aria-pressed',on)}if(t.closest('.rx'))return closeReels();if(t.closest('.rs')){rMute=!rMute;return sound()}if(t.closest('.up'))return goReel(-1);if(t.closest('.dn'))return goReel(1);if(t.closest('.again'))return goReel(-99);const tb=t.closest('.tags button');if(tb)return goReel(ORDER.findIndex(id=>NOF(id)==tb.dataset.n)-rAt);
 const x=t.closest('.sl'),v=x?.querySelector('video');if(!v)return;const p=t.closest('.pb');if(p&&v.duration){const b=p.getBoundingClientRect();v.currentTime=(e.clientX-b.left)/b.width*v.duration;return}
 if(!t.closest('.ph')||!rDown)return;rDown=false;if(v.paused)playReel(x);else{v.pause();x.classList.add('paused')}});
addEventListener('keydown',e=>{if(!reels.classList.contains('on'))return;const k=e.key,b=e.target.closest?.('button,a');if(k=='Escape'){if(reels.classList.contains('info'))reels.querySelector('.ri').click();else closeReels()}else if(k=='ArrowDown'||k=='PageDown')goReel(1);else if(k=='ArrowUp'||k=='PageUp')goReel(-1);else if(k==' '&&!b){rDown=true;slides()[rAt]?.querySelector('.ph video')?.click()}else if(k=='Tab'){const f=[...reels.querySelectorAll(`.rb:not(:disabled),.tags button,.info .sl:nth-child(${rAt+1}) .inf button,.go a,.last .end a,.last .again`)].filter(x=>x.offsetParent!==null),i=f.indexOf(document.activeElement);f[(i+(e.shiftKey?-1:1)+f.length)%f.length]?.focus({preventScroll:true})}else return;e.preventDefault()});
document.addEventListener('visibilitychange',()=>{const x=reels.classList.contains('on')&&slides()[rAt];if(!x)return;if(document.hidden)x.querySelector('video')?.pause();else if(!x.classList.contains('paused'))playReel(x)});
// Shared movement: drag, wheel, arrows, inertia, idle drift. cb(dx,dy,dz)
function mover(el,{drift=[0,0,0],wheelZ=false,tap}){const m={x:0,y:0,z:0,vx:0,vy:0,vz:0,px:innerWidth/2,py:innerHeight/2,drag:false,hold:false,inside:false};
 // A click is one pointer, pressed on a canvas at rest, released at the same spot soon after. Anything else is a drag.
 let sx,sy,moved=0,lx,ly,pid=null,t0=0,click=false;
 el.addEventListener('pointerdown',e=>{if(e.button||!e.isPrimary){click=false;return}pid=e.pointerId;m.drag=true;click=Math.hypot(m.vx,m.vy)<2.5&&!m.busy?.();moved=0;t0=e.timeStamp;sx=lx=e.clientX;sy=ly=e.clientY;m.px=lx;m.py=ly;m.vx=m.vy=0;el.setPointerCapture(pid);el.classList.add('grab')});
 el.addEventListener('pointermove',e=>{if(!e.isPrimary)return;m.px=e.clientX;m.py=e.clientY;m.inside=e.pointerType!='touch';if(!m.drag)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;moved+=Math.hypot(dx,dy);m.x-=dx;m.y-=dy;m.vx=-dx;m.vy=-dy});
 const up=e=>{if(!m.drag||e.pointerId!=pid)return;m.drag=false;pid=null;el.classList.remove('grab');if(click&&e.type=='pointerup'&&moved<(e.pointerType=='touch'?9:5)&&e.timeStamp-t0<450){m.vx=m.vy=0;tap(sx,sy)}};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('pointerleave',()=>m.inside=false);
 el.addEventListener('wheel',e=>{e.preventDefault();const k=e.deltaMode?30:1;if(wheelZ){m.vz+=e.deltaY*k*.09;m.vx+=e.deltaX*k*.09}else{const s=e.shiftKey;m.vx+=(s?e.deltaY:e.deltaX)*k*.09;m.vy+=(s?0:e.deltaY)*k*.09}},{passive:false});
 addEventListener('keydown',e=>{if(isOpen)return;const s=14,a={ArrowLeft:['vx',-s],ArrowRight:['vx',s],ArrowUp:wheelZ?['vz',s]:['vy',-s],ArrowDown:wheelZ?['vz',-s]:['vy',s]}[e.key];if(a)m[a[0]]+=a[1]});
 m.step=dt=>{const f=Math.pow(.94,dt);if(!m.drag){m.x+=m.vx*dt;m.y+=m.vy*dt}m.z+=m.vz*dt;m.vx*=f;m.vy*=f;m.vz*=f;if(!CALM&&!m.drag&&!m.hold&&!isOpen){m.x+=drift[0]*dt;m.y+=drift[1]*dt;m.z+=drift[2]*dt}};
 return m}
