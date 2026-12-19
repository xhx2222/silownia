(()=>{
let mv=null,qe='',qw='',qr='';
const lastOf=e=>S.sets.filter(s=>s.ex===e).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.id-b.id).pop();
const qHint=()=>{const l=lastOf(qe);return (l?'Ostatnio: '+sf(l)+' ('+dm(l.d)+'). ':'')+'Zapisuje na dzień '+dm(sel)+'.'};
const qaHTML=()=>{const rec=[...new Set(S.sets.slice().sort((a,b)=>b.id-a.id).map(s=>s.ex))].slice(0,8),t=tp(qe),nm=!qe||t==='m'||t==='b',u=S.p.unit;
return `<div class="k"><h2>⚡ Szybkie dodawanie serii</h2>${rec.length?`<div class="chips" style="margin:0 0 8px">${rec.map(x=>`<button class="ch${x===qe?' on':''}" data-a="qpick" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:''}<input id="qe" list="xl" placeholder="Ćwiczenie (wybierz lub wpisz)" autocomplete="off" value="${esc(qe)}" style="margin-top:0"><div class="two"><input id="qw" type="number" inputmode="decimal" step="0.5" placeholder="${nm?u:'+ '+u+' (opcj.)'}" value="${qw}"><input id="qr" type="number" inputmode="numeric" placeholder="${t==='t'?'Sekundy':'Powtórzenia'}" value="${qr}"></div><p class="m" id="qh" style="font-size:13px">${qHint()}</p><button data-a="qadd">➕ Dodaj serię</button></div>`};
function post(){const nav=document.querySelector('nav'),m=$('m');
if(!nav.hidden){
const b=nav.querySelector('[data-v="hab"]');if(b)b.hidden=true;
m.querySelectorAll('h2').forEach(h=>{const c=h.nextElementSibling;if(h.textContent.trim()==='Nawyki'&&c&&c.classList.contains('chips')){h.hidden=true;c.hidden=true}});
m.querySelectorAll('p.m').forEach(p=>{if(p.textContent.includes('złota kropka'))p.textContent='Pełne koło: trening · przerywane: plan'});
const g=$('gs');if(g){const k=g.closest('.k');if(k)k.hidden=true}
if(tab==='log'){const h=m.querySelector('h1');if(h)h.insertAdjacentHTML('afterend',qaHTML())}}
const s=m.querySelector('.seg [data-a="fz"]'),sg=s&&s.parentNode;
if(sg){sg.classList.add('seg2');
sg.insertAdjacentHTML('beforeend',`<button class="${mv==='n'?'on':''}" data-a="mz" data-v="n">✅ Nawyki</button><button class="${mv==='s'?'on':''}" data-a="mz" data-v="s">😴 Sen</button>`);
if(mv){sg.querySelectorAll('button').forEach(x=>{if(x.dataset.a!=='mz'||x.dataset.v!==mv)x.classList.remove('on')});while(sg.nextSibling)sg.nextSibling.remove();
sg.insertAdjacentHTML('afterend',mv==='n'?habH():sleepH()+`<div class="k"><label style="margin-top:0">Cel snu (godziny)<input id="shg" type="number" step="0.5" inputmode="decimal" value="${S.p.sh}"></label><button data-a="shg">💾 Zapisz cel snu</button></div>`)}}}
const _R4=R;
R=function(keep){if(tab==='hab')tab='cal';_R4(keep);post()};
const MA={mz:v=>{mv=v;R(0)},shg:()=>{S.p.sh=parseFloat($('shg').value.replace(',','.'))||8;save();msg('Zapisano cel snu');R(1)},
qpick:v=>{qe=v;const l=lastOf(v);qw=l&&l.w>0?l.w:'';qr=l?l.r:'';R(1)},
qadd:()=>{const e=qe.trim(),t=tp(e),wv=String(qw).replace(',','.'),w=wv===''&&(t==='w'||t==='t')?0:parseFloat(wv),r=parseInt(qr);
if(!e)return msg('Wybierz lub wpisz ćwiczenie');if(isNaN(w)||!(r>0))return msg(t==='w'?'Podaj liczbę powtórzeń':t==='t'?'Podaj czas w sekundach':'Podaj ciężar i powtórzenia');
S.sets.push({id:Date.now(),d:sel,ex:e,w,r});const s=ss();if(!s.ex.includes(e))s.ex.push(e);save();if(S.p.rest)te=Date.now()+S.p.rest*1000;qe=e;R(1);msg('✅ '+e+': '+sf({ex:e,w,r},1))}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a==='fz'||a==='vz'||a==='home')mv=null;else if(MA[a])MA[a](b.dataset.v)},true);
document.addEventListener('input',e=>{const t=e.target,i=t.id;
if(i==='qe'){qe=t.value;const l=lastOf(qe);if(l){qw=l.w>0?l.w:'';qr=l.r;$('qw').value=qw;$('qr').value=qr}const y=tp(qe),nm=!qe||y==='m'||y==='b';$('qw').placeholder=nm?S.p.unit:'+ '+S.p.unit+' (opcj.)';$('qr').placeholder=y==='t'?'Sekundy':'Powtórzenia';$('qh').textContent=qHint()}
else if(i==='qw')qw=t.value;else if(i==='qr')qr=t.value});
const st=document.createElement('style');st.textContent='.seg2{flex-wrap:wrap}.seg2 button{flex:1 1 30%}.d.h::after{display:none!important}.wr>small{display:none}';document.head.appendChild(st);
R(0);
})();
