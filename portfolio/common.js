const BY=Object.fromEntries([...VIDEOS,...PHOTOS].map(i=>[i.id,i]));
const LIVE=id=>!!BY[id]&&!/^ph-[sl]/.test(id); // everything but screenshots has a preview clip
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches, TOUCH=matchMedia('(hover:none)').matches;
const mod=(a,n)=>((a%n)+n)%n, tc=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
// blob: keeps WebGL textures clean and lets a hover start at once the second time
const _b={}; const blob=(u,hi)=>_b[u]??=fetch(u,{priority:hi?'high':'auto'}).then(r=>{if(!r.ok)throw Error(u);return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{delete _b[u];return u});
const panel=document.createElement('aside'),veil=document.createElement('div');
panel.id='panel';veil.id='veil';panel.setAttribute('aria-label','Подробности');document.body.append(veil,panel);
let isOpen=false,back=null;
const X='<button class="x" aria-label="Закрыть">×</button>', TG='https://t.me/lanalo23?text=%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82%21%20%D0%A3%D0%B2%D0%B8%D0%B4%D0%B5%D0%BB%D0%B8%20%D0%B2%D0%B0%D1%88%20%D1%81%D0%B0%D0%B9%D1%82%2C%20%D1%85%D0%BE%D1%82%D0%B8%D0%BC%20%D0%BE%D0%B1%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C%20%D1%80%D0%B8%D0%BB%D1%81%D1%8B.%20%D0%9D%D0%B0%D1%88%D0%B0%20%D0%BD%D0%B8%D1%88%D0%B0%3A%20', GO=`<a class="cta" href="${TG}" target="_blank" rel="noopener">Обсудить проект</a>`;
function show(h){if(!isOpen)back=document.activeElement;panel.innerHTML=X+h;panel.scrollTop=0;isOpen=true;panel.classList.add('on');veil.classList.add('on');panel.querySelector('.x').focus({preventScroll:true})}
function hide(){isOpen=false;panel.querySelector('video')?.pause();panel.classList.remove('on');veil.classList.remove('on');back?.focus?.({preventScroll:true})}
const CASE=`<h2>831 200 просмотров за 30 дней на аккаунте с 85 подписчиками</h2>
<p>Студия 3D-печати, первый месяц работы. Выбор темы, сценарий и монтаж полностью мои.</p>
<h3>Рилсы, которые залетели</h3><div class="bars"><div><i style="width:70%"></i>600 000</div><div><i style="width:23.8%"></i>204 000</div><div><i style="width:12.6%"></i>108 000</div><div><i style="width:4.7%"></i>40 000</div></div>
<div class="shots"><img src="m/ph-s1.jpg" alt="Скриншот статистики аккаунта"><img src="m/ph-s3.jpg" alt="Скриншот ленты с просмотрами"></div>
<p class="note">Цифры со скриншотов от 5 и 24 марта 2026.</p>${GO}`;
const VIEW={case:()=>CASE,
menu:()=>`<h2>Все работы</h2><ul class="list"><li><button data-go="case"><img src="t/ph-s1.jpg" alt=""><b>831 200 просмотров за месяц</b><small>Кейс</small></button></li>${VIDEOS.map(v=>`<li><button data-go="${v.id}"><img src="t/${v.id}.jpg" alt="" loading="lazy"><b>${v.t}</b><small>${tc(v.d)}</small></button></li>`).join('')}</ul>${GO}`,
price:()=>`<h2>Цены на монтаж</h2><p>Рилс или Shorts до 60 секунд:</p><ul class="pr"><li><span>1 ролик</span><b>850 ₽</b></li><li><span>3 ролика<small>около 750 ₽ за ролик</small></span><b>2 300 ₽</b></li><li><span>5 роликов<small>700 ₽ за ролик</small></span><b>3 500 ₽</b></li><li><span>Ролик длиннее минуты</span><b>+300 ₽</b></li></ul>
<div class="mon"><h3>Месяц контента</h3><p><b>20 рилсов за 13 500 ₽</b></p><p>Контент на весь месяц и приоритет по срокам сдачи. Дополнительные ролики сверх пакета по 650 ₽.</p></div>
<p>Сценарий, съёмку и ведение соцсетей считаю под задачу: напишите, что нужно.</p>${GO}`,
about:()=>`<h2>Лана Солана: рилсы для малого бизнеса</h2><img class="me" src="m/ph-lana.jpg" alt="Портрет Ланы"><p>Работаю с малым бизнесом в Тбилиси. Можно прийти с готовым исходником на монтаж или с одной идеей.</p><h3>Как идёт работа</h3><p>Разбираем бизнес и аудиторию. Придумываю темы, пишу сценарии, вы их утверждаете. Снимаем за два съёмочных дня, или вы снимаете сами по раскадровке. Монтирую, даю план выкладки и смотрю, что зашло.</p><h3>Что можно заказать</h3><p>Монтаж рилсов, сценарии, съёмку, ведение соцсетей, ролики с ИИ-персонажами.</p><p><button data-go="price" style="text-decoration:underline;min-height:44px;font-weight:700">Посмотреть цены на монтаж</button></p>${GO}`,
contact:()=>`<h2>Расскажите, что нужно снять или смонтировать</h2><p>Напишите нишу, ссылку на аккаунт и сколько роликов нужно в месяц.</p><p><a class="cta" href="${TG}" target="_blank" rel="noopener">Написать в Telegram</a></p><p>Ник: <b style="user-select:all;-webkit-user-select:all">@lanalo23</b></p>`};
function openItem(id){const i=BY[id];if(VIEW[id])return show(VIEW[id]());if(i.ph)return openItem(i.of);
 show(`<h2>${i.t}</h2><video src="m/${id}.mp4" poster="m/${id}.jpg" controls playsinline autoplay loop></video><dl><dt>Раздел</dt><dd>${i.n}</dd><dt>Формат</dt><dd>${i.f}</dd><dt>Длина</dt><dd>${tc(i.d)}</dd>${i.v?`<dt>Просмотры</dt><dd>${i.v}</dd>`:''}</dl>${i.n=='Студия 3D-печати'?'<p>Рилс для аккаунта, который за месяц набрал 831 200 просмотров.</p><p><button data-go="case" style="text-decoration:underline;min-height:44px;font-weight:700">Посмотреть весь кейс</button></p>':''}${GO}`);
 panel.querySelector('video').play().catch(()=>{})}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)openItem(g.dataset.go);else if(e.target.closest('.x')||e.target===veil)hide()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&isOpen)hide()});
// Shared movement: drag, wheel, arrows, inertia, idle drift. cb(dx,dy,dz)
function mover(el,{drift=[0,0,0],wheelZ=false,tap}){const m={x:0,y:0,z:0,vx:0,vy:0,vz:0,px:innerWidth/2,py:innerHeight/2,drag:false,hold:false,inside:false};
 // A click is one pointer, pressed on a canvas at rest, released at the same spot soon after. Anything else is a drag.
 let sx,sy,moved=0,lx,ly,pid=null,t0=0,tm=0,click=false;
 el.addEventListener('pointerdown',e=>{if(e.button||!e.isPrimary){click=false;return}pid=e.pointerId;m.drag=true;click=Math.hypot(m.vx,m.vy)<2.5&&!m.busy?.();moved=0;t0=tm=e.timeStamp;sx=lx=e.clientX;sy=ly=e.clientY;m.px=lx;m.py=ly;m.vx=m.vy=0;el.setPointerCapture(pid);el.classList.add('grab')});
 el.addEventListener('pointermove',e=>{if(!e.isPrimary)return;m.px=e.clientX;m.py=e.clientY;m.inside=e.pointerType!='touch';if(!m.drag)return;const dx=e.clientX-lx,dy=e.clientY-ly,dt=Math.max(1,e.timeStamp-tm);lx=e.clientX;ly=e.clientY;tm=e.timeStamp;moved+=Math.hypot(dx,dy);m.x-=dx*1.15;m.y-=dy*1.15;const w=1-Math.exp(-dt/28);m.vx+=(-dx/dt*19-m.vx)*w;m.vy+=(-dy/dt*19-m.vy)*w});
 const up=e=>{if(!m.drag||e.pointerId!=pid)return;m.drag=false;pid=null;el.classList.remove('grab');const still=e.timeStamp-tm>90;if(still)m.vx=m.vy=0;if(click&&e.type=='pointerup'&&moved<(e.pointerType=='touch'?9:5)&&e.timeStamp-t0<450){m.vx=m.vy=0;tap(sx,sy)}};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('pointerleave',()=>m.inside=false);
 el.addEventListener('wheel',e=>{e.preventDefault();const k=e.deltaMode?30:1;if(wheelZ){m.vz+=e.deltaY*k*.12;m.vx+=e.deltaX*k*.12}else{const s=e.shiftKey;m.vx+=(s?e.deltaY:e.deltaX)*k*.12;m.vy+=(s?0:e.deltaY)*k*.12}},{passive:false});
 addEventListener('keydown',e=>{if(isOpen)return;const s=14,a={ArrowLeft:['vx',-s],ArrowRight:['vx',s],ArrowUp:wheelZ?['vz',s]:['vy',-s],ArrowDown:wheelZ?['vz',-s]:['vy',s]}[e.key];if(a)m[a[0]]+=a[1]});
 m.step=dt=>{const f=Math.pow(m.drag?.9:.95,dt);if(!m.drag){m.x+=m.vx*dt;m.y+=m.vy*dt}m.z+=m.vz*dt;m.vx*=f;m.vy*=f;m.vz*=f;if(!CALM&&!m.drag&&!m.hold&&!isOpen){m.x+=drift[0]*dt;m.y+=drift[1]*dt;m.z+=drift[2]*dt}};
 return m}
