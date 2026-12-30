const BY=Object.fromEntries([...VIDEOS,...PHOTOS].map(i=>[i.id,i]));
// niches in the order they are shown: name, colour, text on it, clips. A clip belongs to one niche.
const NICHES=[['Все','#111111','#fff'],['Товары','#ff6b3d','#111','why','skel','worth','melo','react','mbappe','ph-bust','ph-gold'],['Эксперты','#6b4df5','#fff','barter','hook','narc'],['Рестораны','#ffc933','#111','rest','ph-plate'],['Юмор','#ff7ac0','#111','tattoo','chat'],['Путешествия','#22b8f0','#111','travel','ph-night'],['ИИ-генерации','#3ddc84','#111','messi','ronaldo','yamal','miyagi','dog','girl']];
const NOF=id=>NICHES.findIndex((n,i)=>i&&n.indexOf(id)>2);
const chip=(n,i,on)=>`<button data-n="${i}" aria-pressed="${!!on}" style="--c:${n[1]};--ci:${n[2]}">${n[0]}</button>`;
let niche=0;
const LIVE=id=>!!BY[id]&&!/^ph-[sl]/.test(id); // everything but screenshots has a preview clip
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches, TOUCH=matchMedia('(hover:none)').matches;
const mod=(a,n)=>((a%n)+n)%n, tc=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
// blob: keeps WebGL textures clean and lets a hover start at once the second time
const _b={}; const blob=(u,hi)=>_b[u]??=fetch(u,{priority:hi?'high':'auto'}).then(r=>{if(!r.ok)throw Error(u);return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{delete _b[u];return u});
const panel=document.createElement('aside'),veil=document.createElement('div');
panel.id='panel';veil.id='veil';panel.setAttribute('aria-label','Подробности');document.body.append(veil,panel);
let isOpen=false,back=null;
const X='<button class="x" aria-label="Закрыть">×</button>', TG='https://t.me/lanalo23?text=%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82%21%20%D0%A3%D0%B2%D0%B8%D0%B4%D0%B5%D0%BB%D0%B8%20%D0%B2%D0%B0%D1%88%20%D1%81%D0%B0%D0%B9%D1%82%2C%20%D1%85%D0%BE%D1%82%D0%B8%D0%BC%20%D0%BE%D0%B1%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C%20%D1%80%D0%B8%D0%BB%D1%81%D1%8B.%20%D0%9D%D0%B0%D1%88%D0%B0%20%D0%BD%D0%B8%D1%88%D0%B0%3A%20', GO=`<a class="cta" href="${TG}" target="_blank" rel="noopener">Обсудить проект</a>`;
function show(h){closeReels();if(!isOpen)back=document.activeElement;panel.innerHTML=X+h;panel.scrollTop=0;isOpen=true;panel.classList.add('on');veil.classList.add('on');panel.querySelector('.x').focus({preventScroll:true})}
function hide(){isOpen=false;panel.querySelector('video')?.pause();panel.classList.remove('on');veil.classList.remove('on');back?.focus?.({preventScroll:true})}
const CASE=`<h2>831 200 просмотров за 30 дней на аккаунте с 85 подписчиками</h2>
<p>Студия 3D-печати, первый месяц работы. Выбор темы, сценарий и монтаж полностью мои.</p>
<h3>Рилсы, которые залетели</h3><div class="bars"><div><i style="width:70%"></i>600 000</div><div><i style="width:23.8%"></i>204 000</div><div><i style="width:12.6%"></i>108 000</div><div><i style="width:4.7%"></i>40 000</div></div>
<div class="shots"><img src="m/ph-s1.jpg" alt="Скриншот статистики аккаунта"><img src="m/ph-s3.jpg" alt="Скриншот ленты с просмотрами"></div>
<p><button data-go="why" style="text-decoration:underline;min-height:44px;font-weight:700">Посмотреть ролик на 204 000 просмотров</button></p><p class="note">Цифры со скриншотов от 5 и 24 марта 2026.</p>${GO}`;
const VIEW={case:()=>CASE,
price:()=>`<h2>Цены на монтаж</h2><p>Рилс или Shorts до 60 секунд:</p><ul class="pr"><li><span>1 ролик</span><b>850 ₽</b></li><li><span>3 ролика<small>около 750 ₽ за ролик</small></span><b>2 300 ₽</b></li><li><span>5 роликов<small>700 ₽ за ролик</small></span><b>3 500 ₽</b></li><li><span>Ролик длиннее минуты</span><b>+300 ₽</b></li></ul>
<div class="mon"><h3>Месяц контента</h3><p><b>20 рилсов за 13 500 ₽</b></p><p>Контент на весь месяц и приоритет по срокам сдачи. Дополнительные ролики сверх пакета по 650 ₽.</p></div>
<p>Сценарий, съёмку и ведение соцсетей считаю под задачу: напишите, что нужно.</p>${GO}`,
about:()=>`<h2>Лана Солана: рилсы для малого бизнеса</h2><img class="me" src="m/ph-lana.jpg" alt="Портрет Ланы"><p>Работаю с малым бизнесом в Тбилиси. Можно прийти с готовым исходником на монтаж или с одной идеей.</p><h3>Как идёт работа</h3><p>Разбираем бизнес и аудиторию. Придумываю темы, пишу сценарии, вы их утверждаете. Снимаем за два съёмочных дня, или вы снимаете сами по раскадровке. Монтирую, даю план выкладки и смотрю, что зашло.</p><h3>Что можно заказать</h3><p>Монтаж рилсов, сценарии, съёмку, ведение соцсетей, ролики с ИИ-персонажами.</p><p><button data-go="price" style="text-decoration:underline;min-height:44px;font-weight:700">Посмотреть цены на монтаж</button></p>${GO}`,
contact:()=>`<h2>Расскажите, что нужно снять или смонтировать</h2><p>Напишите нишу, ссылку на аккаунт и сколько роликов нужно в месяц.</p><p><a class="cta" href="${TG}" target="_blank" rel="noopener">Написать в Telegram</a></p><p>Ник: <b style="user-select:all;-webkit-user-select:all">@lanalo23</b></p>`};
function openItem(id){if(id=='menu')return openReels();if(VIEW[id])return show(VIEW[id]());const i=BY[id];i.ph?openItem(i.of):openReels(id)}
let vDown=false;document.addEventListener('pointerdown',e=>vDown=e.target===veil,true);
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)openItem(g.dataset.go);else if(e.target.closest('.x')||e.target===veil&&vDown)hide()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&isOpen&&!reels.classList.contains('on'))hide()});
// «Все работы»: a full-screen vertical feed, one clip per screen, like Reels
const ORDER=NICHES.slice(1).flatMap(n=>n.slice(3).filter(id=>!/^ph-/.test(id)));
const reels=document.createElement('section');reels.id='reels';reels.setAttribute('role','dialog');reels.setAttribute('aria-modal','true');reels.setAttribute('aria-label','Все работы');document.body.append(reels);
const I=d=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,SND=I('<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'),MUT=I('<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>');
let rAt=-1,rMute=false,rBack=null,rRaf=0,rMove=0,rDrag=false;
const slides=()=>[...reels.querySelectorAll('.sl')];
function openReels(id){if(isOpen)hide();rBack=document.activeElement;isOpen=true;rAt=-1;
 reels.innerHTML=`<div class="feed" tabindex="-1">${ORDER.map(id=>{const v=BY[id];return`<article class="sl" data-id="${id}" style="--c:${NICHES[NOF(id)][1]};--ci:${NICHES[NOF(id)][2]}"><div class="ph" style="background-image:url(t/${id}.jpg)"><video playsinline loop preload="none" poster="m/${id}.jpg" aria-label="${v.t}"></video><span class="pl" aria-hidden="true">${I('<path d="M7 4l13 8-13 8z" fill="currentColor"/>')}</span>${/^ИИ/.test(v.f)?'<em class="ai">ИИ-генерация</em>':''}<div class="inf"><b>${v.t}</b><dl><dt>Раздел</dt><dd>${v.n}</dd><dt>Формат</dt><dd>${v.f}</dd><dt>Длина</dt><dd>${tc(v.d)}</dd>${v.v?`<dt>Просмотры</dt><dd>${v.v}</dd>`:''}</dl>${v.n=='Студия 3D-печати'?'<button data-go="case">Посмотреть результаты аккаунта</button>':''}</div><div class="pb"><i></i></div></div></article>`}).join('')}<article class="sl end"><div class="ph"><h2>Следующий ролик может быть про ваш бизнес</h2>${GO}<button class="again">Смотреть сначала</button></div></article></div>
<button class="rb rx" aria-label="Закрыть">${I('<path d="M5 5l14 14M19 5L5 19"/>')}</button><div class="side"><button class="rb ri" aria-label="О ролике" aria-pressed="false">${I('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>')}</button><button class="rb rs"></button><button class="rb up" aria-label="Предыдущий ролик">${I('<path d="M5 15l7-7 7 7"/>')}</button><button class="rb dn" aria-label="Следующий ролик">${I('<path d="M5 9l7 7 7-7"/>')}</button></div><div class="go">${GO}</div><div class="tags" role="group" aria-label="Ниши">${NICHES.map((n,i)=>i?chip(n,i):"").join("")}</div>`;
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
function sound(){const b=reels.querySelector('.rs');b.innerHTML=rMute?MUT:SND;b.setAttribute('aria-label',rMute?'Включить звук':'Выключить звук');reels.querySelectorAll('video').forEach(v=>v.muted=rMute)}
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
