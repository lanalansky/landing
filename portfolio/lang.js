// language switch: texts change in place; on the site itself every language also has its own address
{const q=s=>document.querySelector(s),root=new URL('.',document.baseURI).href,own=/\.github\.io$/.test(location.hostname);
const apply=()=>{document.documentElement.lang=lang;document.title=T.title;q('.name').textContent=T.name;q('h1').textContent=T.h1;q('canvas').setAttribute('aria-label',T.gallery);panel.setAttribute('aria-label',T.ui.details);
 const h=q('.hero a');h.textContent=T.hook;h.href=tg(T.msgIdeas);const c=q('.top>.cta');c.textContent=T.cta;c.href=tg(T.msg);
 document.querySelectorAll('.top nav button').forEach(b=>b.textContent=T.nav[b.dataset.go]);q('.chips').setAttribute('aria-label',T.nichesLabel);q('.lang').setAttribute('aria-label',T.langLabel);q('#tip').dataset.w=T.loading;
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==lang))};
q('.lang').addEventListener('click',e=>{const l=e.target.closest('button')?.dataset.l;if(!l||l==lang)return;lang=l;T=I18N[l];
 if(own){if(!q('base'))document.head.append(Object.assign(document.createElement('base'),{href:root}));history.replaceState(null,'',root+(l=='ru'?'':l+'/'))}
 apply();dispatchEvent(new Event('langchange2'))});
apply()}
