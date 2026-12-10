(function(){
var q=new URLSearchParams(location.search).get('lang'),L='ru';
try{L=localStorage.getItem('lang')||'ru'}catch(e){}
if(q==='en'||q==='ru'){L=q;try{localStorage.setItem('lang',L)}catch(e){}}
window.LANG=L;window.T=function(ru,en){return L==='en'?en:ru};
function sw(){var h=document.querySelector('header.nav');if(!h)return;
 var d=document.createElement('div');d.className='lang';d.setAttribute('role','group');d.setAttribute('aria-label','Language / Язык');
 ['ru','en'].forEach(function(c){var b=document.createElement('button');b.type='button';b.textContent=c.toUpperCase();b.setAttribute('aria-pressed',c===L);if(c===L)b.className='on';
  b.onclick=function(){if(c===L)return;try{localStorage.setItem('lang',c)}catch(e){}var u=new URL(location.href);u.searchParams.set('lang',c);location.href=u.toString()};d.appendChild(b)});
 h.appendChild(d)}
sw();
if(L!=='en')return;
document.documentElement.lang='en';
if(window.WORKS&&window.WORKS_EN)WORKS.forEach(function(w){var e=WORKS_EN[w.id];if(e)for(var k in e)w[k]=e[k]});
var D=window.I18N_EN||{};var n=function(s){return s.replace(/\s+/g,' ').trim()};
document.title=D.__title||document.title;
var md=document.querySelector('meta[name=description]');if(md&&D.__desc)md.content=D.__desc;
document.querySelectorAll('body *').forEach(function(el){
 var k=n(el.innerHTML);if(D[k]!==undefined)el.innerHTML=D[k];
 ['aria-label','alt','title'].forEach(function(a){var v=el.getAttribute(a);if(v&&D[n(v)]!==undefined)el.setAttribute(a,D[n(v)])})});
document.querySelectorAll('a[href$="cv/letitban-designer.pdf"]').forEach(function(a){a.href='cv/letitban-designer-en.pdf'});
})();
