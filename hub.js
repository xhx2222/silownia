(()=>{
const HK='hub.v1',NCAT=['Ogólne','Praca','Pomysły','Zakupy','Osobiste','Ważne'],NCOL=['#e5232f','#f5c451','#22b86a','#4c7dff','#9b5cff','#ff8a1f'],
GOOD=['warzyw','sałat','szpinak','brokuł','marchew','pomidor','ogór','papryk','cebul','czosnek','owoc','jabłk','banan','jagod','malin','truskaw','pomarańcz','awokado','owsian','pełnoziarn','razow','kasz','quinoa','soczewic','ciecierzyc','fasol','groch','ryb','łosoś','tuńczyk','dorsz','kurczak','indyk','jaj','twaróg','jogurt naturalny','skyr','orzech','migdał','oliw','siemię','chia','tofu'],
BAD=['cukier','syrop','czekolad','baton','ciastk','ciasto','tort','lody','żelk','chips','frytk','burger','pizza','hot dog','kebab','parówk','boczek','kiełbas','salami','majonez','keczup','margaryn','olej palmow','smalec','cola','napój gazow','energetyk','białe pieczyw','bułka pszenn','drożdżówk','pączek','wafel','glukozow','smażon','panierow'];
let H={foods:[],flog:{},notes:[],pw:''};try{Object.assign(H,JSON.parse(localStorage.getItem(HK)||'{}'))}catch(e){}
const hs=()=>{try{localStorage.setItem(HK,JSON.stringify(H))}catch(e){msg('Brak miejsca w pamięci telefonu')}};
const blank=()=>({n:'',ing:'',g:'',k:'',p:'',c:'',s:'',f:'',fb:'',sa:''}),nz=v=>{const x=parseFloat(String(v).replace(',','.'));return isNaN(x)?null:x};
let app='hub',nu=false,nid=null,nq='',nc='Wszystkie',fz='a',fr=null,nT,ff=blank();
const HB='<button class="ic" data-a="home" style="margin-bottom:12px">‹ 🏠 Menu</button>';
const hsh=async p=>{try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(p));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of p)h=(h*33^c.charCodeAt(0))>>>0;return 'x'+h}};
const GR=sc=>sc>=80?['A','Bardzo dobre','#22b86a']:sc>=65?['B','Dobre','#8bc34a']:sc>=50?['C','Przeciętne','#f5c451']:sc>=35?['D','Słabe','#ff8a1f']:['E','Niezdrowe','#e5232f'];
const badge=g=>`<span class="gb" style="background:${{A:'#22b86a',B:'#8bc34a',C:'#f5c451',D:'#ff8a1f',E:'#e5232f'}[g]}">${g}</span>`;
function rate(it){const per=v=>v==null?null:v*100/it.g,k=per(it.k),p=per(it.p),su=per(it.s),fa=per(it.f),fb=per(it.fb),sa=per(it.sa);let sc=55;const w=[];
if(k!=null){if(k<=120){sc+=10;w.push('＋ Niska kaloryczność')}else if(k>=400){sc-=15;w.push('－ Bardzo kaloryczne')}else if(k>=300){sc-=6;w.push('－ Dość kaloryczne')}}
if(p!=null){if(p>=15){sc+=12;w.push('＋ Dużo białka')}else if(p>=8){sc+=5;w.push('＋ Dobre źródło białka')}}
if(su!=null){if(su>=15){sc-=18;w.push('－ Bardzo dużo cukru')}else if(su>=8){sc-=8;w.push('－ Sporo cukru')}else if(su<=3){sc+=6;w.push('＋ Mało cukru')}}
if(fa!=null&&fa>=25){sc-=8;w.push('－ Dużo tłuszczu')}
if(fb!=null&&fb>=4){sc+=8;w.push('＋ Dużo błonnika')}
if(sa!=null&&sa>=1.5){sc-=8;w.push('－ Dużo soli')}
const t=(it.ing+' '+it.n).toLowerCase(),g=GOOD.filter(x=>t.includes(x)).length,b=BAD.filter(x=>t.includes(x)).length;
if(g){sc+=Math.min(18,g*6);w.push('＋ Zdrowe składniki: '+g)}
if(b){sc-=Math.min(24,b*8);w.push('－ Mało wartościowe składniki: '+b)}
if(!w.length)w.push('Za mało danych. Dodaj składniki albo wartości odżywcze.');
sc=Math.max(0,Math.min(100,Math.round(sc)));const x=GR(sc);return{sc,gr:x[0],lb:x[1],col:x[2],why:w}}
const ratingCard=r=>{const it=r.it,x=r.r,p=v=>v==null?'—':f(v*100/it.g);
return `<div class="k" style="border-color:${x.col}"><div class="rt"><div class="gr" style="background:${x.col}">${x.gr}</div><div><b style="font-size:18px">${x.lb}</b><br><small>Ocena ${x.sc}/100 · ${esc(it.n)}</small></div></div><div class="bar"><i style="width:${x.sc}%;background:${x.col}"></i></div>${x.why.map(w=>`<p style="margin:4px 0">${esc(w)}</p>`).join('')}
<div class="g3"><div class="st"><small>kcal / 100 g</small><b style="font-size:17px">${p(it.k)}</b></div><div class="st"><small>białko / 100 g</small><b style="font-size:17px">${p(it.p)}</b></div><div class="st"><small>cukier / 100 g</small><b style="font-size:17px">${p(it.s)}</b></div></div>
<button class="sec" data-a="fs">💾 Zapisz produkt</button><button data-a="fl">🍽️ Zapisz i dodaj do dziennika</button><p class="m" style="font-size:12px">Ocena jest orientacyjna i nie zastępuje porady dietetyka.</p></div>`};
const inp=(id,ph,t)=>`<input id="f_${id}" ${t?'type="number" inputmode="decimal" ':''}placeholder="${ph}" value="${esc(ff[id])}">`;
function foodAdd(){return `<div class="k"><h2>➕ Nowy produkt lub posiłek</h2>${inp('n','Nazwa (np. Owsianka z jabłkiem)')}<textarea id="f_ing" rows="3" placeholder="Składniki (np. płatki owsiane, mleko, jabłko, cynamon)">${esc(ff.ing)}</textarea>${inp('g','Waga porcji w gramach *',1)}
<h2 style="margin-top:14px">Wartości odżywcze (opcjonalnie, dla całej porcji)</h2><div class="two">${inp('k','Kalorie (kcal)',1)}${inp('p','Białko (g)',1)}</div><div class="two">${inp('c','Węglowodany (g)',1)}${inp('s','W tym cukry (g)',1)}</div><div class="two">${inp('f','Tłuszcz (g)',1)}${inp('fb','Błonnik (g)',1)}</div>${inp('sa','Sól (g)',1)}<button data-a="fr">🔍 Oceń</button></div>${fr?ratingCard(fr):''}`}
function foodLog(){const L=H.flog[sel]||[],sm=k=>L.reduce((a,x)=>a+(x[k]||0),0),av=L.length?Math.round(L.reduce((a,x)=>a+x.sc,0)/L.length):null,g=av==null?null:GR(av);
return `${dayNav()}<div class="k"><div class="g3" style="margin:0"><div class="st"><small>Kalorie</small><b>${Math.round(sm('k'))}</b><small>kcal</small></div><div class="st"><small>Białko</small><b>${f(sm('p'))}</b><small>g</small></div><div class="st"><small>Cukry</small><b>${f(sm('s'))}</b><small>g</small></div></div>${g?`<div class="rt" style="margin-top:14px"><div class="gr" style="background:${g[2]}">${g[0]}</div><div><b>Ocena dnia: ${g[1]}</b><br><small>${av}/100 · ${L.length} poz.</small></div></div>`:''}</div>
<div class="k"><h2>📔 Zjedzone tego dnia</h2>${L.map(x=>`<div class="row">${badge(x.gr)}<b>${esc(x.n)}<br><small>${x.g} g${x.k!=null?' · '+f(x.k)+' kcal':''}</small></b><button class="ic" data-a="fdel" data-v="${x.id}">✕</button></div>`).join('')||'<p class="m">Nic jeszcze nie dodano. Dodaj produkt w zakładce ➕ Dodaj albo z Moich produktów.</p>'}</div>`}
function foodLib(){return `<div class="k"><h2>⭐ Moje produkty</h2>${H.foods.map(x=>`<div class="row">${badge(x.gr)}<b>${esc(x.n)}<br><small>${x.g} g${x.k!=null?' · '+f(x.k)+' kcal':''} · ${x.sc}/100</small></b><button class="ic" data-a="fadd" data-v="${x.id}">➕ Dodaj</button><button class="ic" data-a="fx" data-v="${x.id}">✕</button></div>`).join('')||'<p class="m">Brak zapisanych produktów. Oceń produkt i zapisz go.</p>'}</div>`}
function rFood(){$('m').innerHTML=`<h1>🥗 Zdrowe jedzenie</h1>${segH([['a','➕ Dodaj'],['d','📔 Dziennik'],['m','⭐ Produkty']],fz,'fz')}`+{a:foodAdd,d:foodLog,m:foodLib}[fz]()}
const curN=()=>H.notes.find(x=>x.id==nid);
function noteEdit(){const n=curN();if(!n||!$('nb'))return;n.t=$('nt1').value;n.b=$('nb').value;n.md=Date.now();const w=n.b.trim()?n.b.trim().split(/\s+/).length:0;if($('nw'))$('nw').textContent=w+' słów · '+n.b.length+' znaków';clearTimeout(nT);nT=setTimeout(hs,700)}
function noteList(){const q=nq.toLowerCase(),L=H.notes.filter(n=>(nc==='Wszystkie'||n.c===nc)&&(n.t+' '+n.b).toLowerCase().includes(q)).sort((a,b)=>(b.pin||0)-(a.pin||0)||b.md-a.md);
return L.map(n=>`<div class="k nt" data-a="nopen" data-v="${n.id}" style="border-left:5px solid ${n.col||'var(--ln)'}"><div class="hd" style="margin-bottom:4px"><b>${n.pin?'📌 ':''}${esc(n.t||'Bez tytułu')}</b><small>${new Date(n.md).toLocaleDateString('pl-PL')}</small></div><div class="cl m">${esc(n.b.slice(0,160))||'Pusta notatka'}</div><span class="ch" style="margin-top:8px;font-size:12px;padding:4px 10px">${n.c}</span></div>`).join('')||'<div class="k m">Brak notatek. Stuknij ➕ Nowa, aby dodać pierwszą.</div>'}
  function rNotes(){let h='<h1>📝 Notatki</h1>';
if(!H.pw)h+=`<div class="k"><h2>🔑 Ustaw hasło do notatek</h2><p class="m">Hasło będzie wymagane przy każdym otwarciu notatek. Zapamiętaj je, nie da się go odzyskać.</p><input id="pw1" type="password" placeholder="Hasło (min. 4 znaki)"><input id="pw2" type="password" placeholder="Powtórz hasło"><button data-a="pws">🔒 Ustaw hasło</button></div>`;
else if(!nu)h+=`<div class="k" style="text-align:center"><div style="font-size:64px">🔒</div><h2>Notatki są zablokowane</h2><input id="pwi" type="password" placeholder="Hasło"><button data-a="pwu">🔓 Odblokuj</button></div>`;
else if(nid&&curN()){const n=curN(),d=new Date();h+=`<div class="k"><div class="hd"><button class="ic" data-a="nlist">‹ Lista</button><span><button class="ic" data-a="npin">${n.pin?'📌 Odepnij':'📍 Przypnij'}</button> <button class="ic" data-a="ndel">🗑️</button></span></div>
<input id="nt1" placeholder="Tytuł" value="${esc(n.t)}" style="font-size:18px;font-weight:700"><div class="chips"><button class="ch" data-a="nins" data-v="☐ ">☐ Zadanie</button><button class="ch" data-a="nins" data-v="• ">• Punkt</button><button class="ch" data-a="nins" data-v="${d.toLocaleDateString('pl-PL')} ">📅 Data</button><button class="ch" data-a="nins" data-v="${d.toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'})} ">⏰ Godzina</button></div>
<textarea id="nb" rows="14" placeholder="Zacznij pisać…" style="margin-top:8px">${esc(n.b)}</textarea><small id="nw"></small><label>Kategoria<select id="nca">${NCAT.map(c=>`<option${c===n.c?' selected':''}>${c}</option>`).join('')}</select></label>
<div class="chips" style="margin-top:8px">${NCOL.map(c=>`<button class="ch" style="background:${c};padding:12px;${n.col===c?'outline:2px solid var(--t)':''}" data-a="ncol" data-v="${c}"></button>`).join('')}<button class="ch" data-a="ncol" data-v="">✖ Bez koloru</button></div><p class="m" style="font-size:12px">Edytowano ${new Date(n.md).toLocaleString('pl-PL')}. Zapisuje się automatycznie.</p></div>`;}
else h+=`<div class="in"><input id="nsr" placeholder="🔍 Szukaj w notatkach" value="${esc(nq)}" style="margin:0"><button data-a="nnew">➕ Nowa</button></div><div class="chips" style="margin:8px 0">${['Wszystkie',...NCAT].map(c=>`<button class="ch${c===nc?' on':''}" data-a="ncf" data-v="${c}">${c}</button>`).join('')}</div><div id="nl">${noteList()}</div>
<div class="k"><h2>🔐 Bezpieczeństwo</h2><button class="sec" data-a="nlock">🔒 Zablokuj teraz</button><input id="pwo" type="password" placeholder="Stare hasło"><input id="pwn" type="password" placeholder="Nowe hasło"><button class="sec" data-a="pwc">🔑 Zmień hasło</button></div>`;
$('m').innerHTML=h;if($('nw'))noteEdit()}
function rHub(){const mo=tod().slice(0,7),tr=new Set(S.sets.filter(s=>s.d.startsWith(mo)).map(s=>s.d)).size,kc=Math.round((H.flog[tod()]||[]).reduce((a,x)=>a+(x.k||0),0)),
T=[['gym','🏋️','Siłownia',tr+' treningów w tym miesiącu','#e5232f'],['food','🥗','Zdrowe jedzenie',kc+' kcal dziś','#1fa463'],['notes','📝','Notatki','🔒 '+H.notes.length+' notatek','#e0961a']];
$('m').innerHTML=`<h1>👋 Cześć${S.p.name?', '+esc(S.p.name):''}!</h1><p class="m" style="margin:-4px 0 16px;text-transform:capitalize">${new Date().toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'long'})}</p><div class="hub">${T.map(t=>`<button class="tile" style="background:linear-gradient(145deg,${t[4]},#0a0a0a 135%)" data-a="open" data-v="${t[0]}"><i>${t[1]}</i>${t[2]}<small>${t[3]}</small></button>`).join('')}${[['✅','Nawyki'],['💸','Wydatki']].map(z=>`<button class="tile off" data-a="soon"><i>${z[0]}</i>${z[1]}<small>wkrótce</small></button>`).join('')}</div>
<div class="k" style="margin-top:16px"><h2>💾 Kopia zapasowa wszystkich aplikacji</h2><button class="sec" data-a="hexp">📋 Skopiuj dane</button><input id="hib" placeholder="Wklej dane, aby przywrócić"><button class="sec" data-a="himp">♻️ Przywróć dane</button></div>`}
const _R=R;
R=function(keep){const nav=document.querySelector('nav');if(app==='gym'){nav.hidden=false;_R(keep);$('m').insertAdjacentHTML('afterbegin',HB)}else{nav.hidden=true;theme();const y=keep?scrollY:0;({hub:rHub,food:rFood,notes:rNotes})[app]();if(app!=='hub')$('m').insertAdjacentHTML('afterbegin',HB);scrollTo(0,y)}};
const lv=()=>{if(app==='notes'&&nid)noteEdit();clearTimeout(nT);hs()};
const HA={
open:v=>{app=v;if(v==='gym')tab='cal';R(0)},home:()=>{lv();nu=false;nid=null;app='hub';R(0)},soon:()=>msg('Ta aplikacja pojawi się wkrótce'),
fz:v=>{fz=v;R(0)},
fr:()=>{const it={n:ff.n.trim(),ing:ff.ing.trim(),g:nz(ff.g),k:nz(ff.k),p:nz(ff.p),c:nz(ff.c),s:nz(ff.s),f:nz(ff.f),fb:nz(ff.fb),sa:nz(ff.sa)};if(!it.n)return msg('Podaj nazwę');if(!(it.g>0))return msg('Podaj wagę porcji');fr={it,r:rate(it)};R(1)},
fs:()=>{if(!fr)return;H.foods.push({id:Date.now(),...fr.it,sc:fr.r.sc,gr:fr.r.gr});hs();msg('Zapisano w Moich produktach')},
fl:()=>{if(!fr)return;const o={...fr.it,sc:fr.r.sc,gr:fr.r.gr};H.foods.push({id:Date.now(),...o});(H.flog[sel]=H.flog[sel]||[]).push({id:Date.now()+1,...o});hs();ff=blank();fr=null;fz='d';msg('Dodano do dziennika');R(0)},
fadd:v=>{const x=H.foods.find(y=>y.id==v);(H.flog[sel]=H.flog[sel]||[]).push({...x,id:Date.now()});hs();msg('Dodano do dziennika');R(1)},
fdel:v=>{H.flog[sel]=H.flog[sel].filter(x=>x.id!=v);hs();R(1)},fx:v=>{H.foods=H.foods.filter(x=>x.id!=v);hs();R(1)},
pws:async()=>{const a=$('pw1').value;if(a.length<4)return msg('Hasło musi mieć min. 4 znaki');if(a!==$('pw2').value)return msg('Hasła się różnią');H.pw=await hsh(a);nu=true;hs();R(0)},
pwu:async()=>{if(await hsh($('pwi').value)===H.pw){nu=true;R(0)}else msg('Złe hasło')},
pwc:async()=>{const n=$('pwn').value;if(await hsh($('pwo').value)!==H.pw)return msg('Stare hasło jest złe');if(n.length<4)return msg('Nowe hasło min. 4 znaki');H.pw=await hsh(n);hs();msg('Hasło zmienione');R(1)},
nlock:()=>{lv();nu=false;nid=null;R(0)},
nnew:()=>{const n={id:Date.now(),t:'',b:'',c:nc==='Wszystkie'?'Ogólne':nc,col:'',pin:0,md:Date.now()};H.notes.push(n);nid=n.id;hs();R(0)},
nopen:v=>{nid=+v;R(0)},
nlist:()=>{noteEdit();const n=curN();if(n&&!n.t.trim()&&!n.b.trim())H.notes=H.notes.filter(x=>x!==n);nid=null;hs();R(0)},
npin:()=>{noteEdit();const n=curN();n.pin=n.pin?0:1;hs();R(1)},
ndel:()=>{if(confirm('Usunąć tę notatkę?')){H.notes=H.notes.filter(x=>x.id!=nid);nid=null;hs();R(0)}},
nins:v=>{const t=$('nb'),s=t.selectionStart;t.value=t.value.slice(0,s)+v+t.value.slice(t.selectionEnd);t.selectionStart=t.selectionEnd=s+v.length;t.focus();noteEdit()},
ncol:v=>{noteEdit();curN().col=v;hs();R(1)},ncf:v=>{nc=v;R(1)},
hexp:()=>{try{navigator.clipboard.writeText(JSON.stringify({gym:S,hub:H})).then(()=>msg('Skopiowano dane'),()=>msg('Nie udało się skopiować'))}catch(e){msg('Nie udało się skopiować')}},
himp:()=>{try{const d=JSON.parse($('hib').value);if(!d.gym||!d.hub)throw 0;S=norm(d.gym);save();H=Object.assign({foods:[],flog:{},notes:[],pw:''},d.hub);hs();msg('Dane przywrócone');R(0)}catch(e){msg('Niepoprawne dane')}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&HA[b.dataset.a])HA[b.dataset.a](b.dataset.v,b)});
document.addEventListener('input',e=>{const t=e.target,i=t.id||'';if(i.startsWith('f_'))ff[i.slice(2)]=t.value;else if(i==='nb'||i==='nt1')noteEdit();else if(i==='nsr'){nq=t.value;$('nl').innerHTML=noteList()}});
document.addEventListener('change',e=>{if(e.target.id==='nca'){const n=curN();n.c=e.target.value;n.md=Date.now();hs()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){lv();if(nu){nu=false;if(app==='notes')R(0)}}});
const st=document.createElement('style');st.textContent=`.hub{display:grid;grid-template-columns:1fr 1fr;gap:12px}.tile{aspect-ratio:1;border-radius:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:12px;margin:0;color:#fff;font-size:17px;font-weight:800;text-align:center;border:1px solid #ffffff22;box-shadow:0 6px 20px #0006}.tile i{font-style:normal;font-size:52px}.tile small{color:#ffffffc0;font-weight:500;font-size:12px}.tile.off{opacity:.4;filter:grayscale(1)}button.sec{background:var(--c2);color:var(--t)}.rt{display:flex;align-items:center;gap:14px;margin-bottom:10px}.gr{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;color:#fff;flex:none}.gb{width:30px;height:30px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:900;color:#fff;flex:none}.cl{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-wrap}.nt{cursor:pointer}`;document.head.appendChild(st);
app='hub';R(0);
})();
