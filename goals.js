(()=>{
const GK='goals.v1';
let GD={goals:[],done:{},lastXp:null};try{Object.assign(GD,JSON.parse(localStorage.getItem(GK)||'{}'))}catch(e){}
const gsv=()=>{try{localStorage.setItem(GK,JSON.stringify(GD))}catch(e){msg('Brak miejsca w pamięci telefonu')}};
let gapp=null,gz='d',gm=false,gh=14;
const HB2='<button class="ic" data-a="home" style="margin-bottom:12px">‹ 🏠 Menu</button>';
const HD=()=>{try{return JSON.parse(localStorage.getItem('hub.v1')||'{}')}catch(e){return{}}};
const addD=(d,n)=>{const x=pd(d);x.setDate(x.getDate()+n);return ymd(x)};
const act=d=>GD.goals.filter(g=>g.t==='o'?g.date===d:(g.c<=d&&(!g.end||d<=g.end)));
const lvl=x=>Math.floor(Math.sqrt(x/50))+1,nd=l=>50*(l-1)*(l-1),ttl=l=>['Nowicjusz','Adept','Sportowiec','Wojownik','Mistrz','Legenda'][Math.min(5,Math.floor((l-1)/3))];
function stats(){
const H=HD(),sets=S.sets,tr=new Set(sets.map(s=>s.d)).size,by={};let pr=0;
sets.forEach(s=>(by[s.ex]=by[s.ex]||[]).push(s));
for(const e in by){by[e].sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.id-b.id);let mx=null;by[e].forEach(s=>{const c=s.w>0?s.w*1000+s.r:s.r;if(mx!==null&&c>mx)pr++;if(mx===null||c>mx)mx=c})}
const fl=Object.values(H.flog||{}).flat(),fe=fl.length,fg=fl.filter(x=>x.gr==='A'||x.gr==='B').length,nn=(H.notes||[]).length;
const pf=[];let gd=0;
for(const d of Object.keys(GD.done).sort()){const a=act(d),m=GD.done[d],n=a.filter(g=>m[g.id]===1).length;gd+=n;if(a.length&&n===a.length)pf.push(d)}
const ps=new Set(pf),sa={};let best=0,bonus=0;
pf.forEach(d=>{const p=addD(d,-1);sa[d]=ps.has(p)?sa[p]+1:1;best=Math.max(best,sa[d]);bonus+=25+5*Math.min(sa[d],10)});
let cur=0,dd=tod();if(!ps.has(dd))dd=addD(dd,-1);while(ps.has(dd)){cur++;dd=addD(dd,-1)}
const hb=S.habits.reduce((a,h)=>a+Object.keys(S.hl).filter(d=>hd(h,d)).length,0),sl=Object.keys(S.sleep||{}).length,ms=S.meas.length+S.bw.length,ph=S.photos.length;
const P=[['🏋️','Treningi',tr*50+sets.length*2+pr*20,tr+' dni · '+sets.length+' serii · '+pr+' rekordów'],['🥗','Jedzenie',fe*10+fg*10,fe+' posiłków · '+fg+' zdrowych (A/B)'],['🎯','Cele',gd*15+bonus,gd+' wykonanych · najdłuższa passa '+best],['✅','Nawyki',hb*5,hb+' wykonań'],['📝','Notatki',nn*3,nn+' notatek'],['❤️','Zdrowie',sl*5+ms*5+ph*10,'sen, pomiary, zdjęcia']];
const base=P.reduce((a,p)=>a+p[2],0),B=(i,n,c,g)=>({i,n,c,g,xp:50,ok:c>=g});
const A1=[B('🥉','Pierwszy trening',tr,1),B('💪','10 treningów',tr,10),B('🥈','50 treningów',tr,50),B('🥇','100 treningów',tr,100),B('🏆','Pierwszy rekord',pr,1),B('🏅','10 rekordów',pr,10),B('🍎','Pierwszy posiłek w dzienniku',fe,1),B('🍏','10 zdrowych posiłków',fg,10),B('🥦','50 zdrowych posiłków',fg,50),B('🎯','Pierwszy wykonany cel',gd,1),B('✅','25 wykonanych celów',gd,25),B('💯','100 wykonanych celów',gd,100),B('🔥','Passa 3 dni',best,3),B('🌋','Passa 7 dni',best,7),B('☄️','Passa 30 dni',best,30),B('📝','5 notatek',nn,5),B('😴','7 nocy snu',sl,7),B('📸','Pierwsze zdjęcie',ph,1)];
const axp=A1.filter(a=>a.ok).length*50,xp=base+axp,L=(i,n,g)=>({i,n,c:lvl(xp),g,xp:0,ok:lvl(xp)>=g});
return{xp,parts:P,axp,nach:A1.filter(a=>a.ok).length,ach:[...A1,L('⭐','Poziom 5',5),L('👑','Poziom 10',10)],cur,best}}
const lvCard=(s,btn)=>{const l=lvl(s.xp),a=nd(l),b=nd(l+1),pc=Math.round((s.xp-a)/(b-a)*100);
return `<div class="k lvc"${btn?' data-a="gprof"':''}><div class="rt"><div class="gr lv">${l}</div><div><b style="font-size:18px">Poziom ${l} · ${ttl(l)}</b><br><small>${s.xp} XP · 🔥 passa ${s.cur} dni</small></div></div><div class="bar"><i style="width:${pc}%"></i></div><small>Do poziomu ${l+1}: ${b-s.xp} XP${btn?' · stuknij, aby zobaczyć profil':''}</small></div>`};
const achList=s=>`<div class="k"><h2>🏆 Osiągnięcia: ${s.ach.filter(a=>a.ok).length} / ${s.ach.length}</h2>${s.ach.map(a=>`<div class="row" style="opacity:${a.ok?1:.55}"><span style="font-size:26px">${a.i}</span><b>${a.n}<br><small>${a.xp?'+'+a.xp+' XP':'prestiż'}</small></b><span>${a.ok?'✅':Math.min(a.c,a.g)+'/'+a.g}</span></div>`).join('')}</div>`;
function hist(){const T=tod(),rows=[...Array(gh)].map((_,i)=>addD(T,-i)).map(d=>{const a=act(d);if(!a.length)return '';const m=GD.done[d]||{},n=a.filter(g=>m[g.id]===1).length;
return `<div class="k"><div class="hd"><b style="text-transform:capitalize">${pd(d).toLocaleDateString('pl-PL',{weekday:'long',day:'numeric',month:'long'})}</b><span class="gb" style="width:auto;padding:0 10px;border-radius:99px;background:${n===a.length?'#22b86a':'var(--c2)'}">${n}/${a.length}</span></div>${a.map(g=>`<div class="row"><span>${m[g.id]===1?'✅':m[g.id]===-1?'❌':'⬜'}</span><b style="opacity:${m[g.id]===1?1:.6}">${esc(g.n)}</b></div>`).join('')}</div>`}).join('');
return (rows||'<div class="k m">Brak historii celów. Dodaj cele i zaznaczaj je każdego dnia.</div>')+'<button class="sec" data-a="gmore">⬇️ Pokaż starsze dni</button>'}
function rGoals(){const s=stats(),a=act(sel),m=GD.done[sel]||{},dn=a.filter(g=>m[g.id]===1).length;
let h='<h1>🎯 Cele</h1>'+segH([['d','📋 Cele'],['h','📜 Historia'],['a','🏆 Osiągnięcia']],gz,'gz');
if(gz==='d')h+=lvCard(s)+dayNav()+`<div class="k"><div class="hd"><h2 style="margin:0">${dn} / ${a.length} wykonane</h2><button class="ic" data-a="gmg">${gm?'✔ Gotowe':'✏️ Zarządzaj'}</button></div><div class="bar"><i style="width:${a.length?dn/a.length*100:0}%"></i></div>${a.map(g=>`<div class="row"><b>${esc(g.n)}<br><small>${g.t==='d'?'🔁 codziennie':'📌 jednorazowy'}</small></b>${gm?`<button class="ic" data-a="gdel" data-v="${g.id}">🗑️</button>`:`<button class="yn${m[g.id]===1?' yes':''}" data-a="gy" data-v="${g.id}">✔ Tak</button><button class="yn${m[g.id]===-1?' no':''}" data-a="gn" data-v="${g.id}">✖ Nie</button>`}</div>`).join('')||'<p class="m">Brak celów na ten dzień. Dodaj pierwszy poniżej.</p>'}</div>
<div class="k"><h2>➕ Nowy cel</h2><input id="gnm" placeholder="Np. 2 l wody, 10 000 kroków, czytanie 20 min"><select id="gt"><option value="d">Codziennie (od wybranego dnia)</option><option value="o">Tylko wybrany dzień</option></select><button data-a="gadd">➕ Dodaj cel</button></div>`;
else if(gz==='h')h+=hist();else h+=lvCard(s)+achList(s);
$('m').innerHTML=h}
function rGProf(){const s=stats();$('m').innerHTML=`<h1>👤 Mój profil</h1>${lvCard(s)}<div class="k"><div class="g3" style="margin:0"><div class="st"><small>Łącznie XP</small><b>${s.xp}</b></div><div class="st"><small>Passa celów</small><b>${s.cur}</b><small>dni</small></div><div class="st"><small>Rekord passy</small><b>${s.best}</b><small>dni</small></div></div></div>
<div class="k"><h2>⚡ Skąd masz XP</h2>${s.parts.map(p=>`<div class="row"><span style="font-size:22px">${p[0]}</span><b>${p[1]}<br><small>${p[3]}</small></b><span>${p[2]} XP</span></div>`).join('')}<div class="row"><span style="font-size:22px">🏆</span><b>Osiągnięcia<br><small>${s.nach} odblokowanych</small></b><span>${s.axp} XP</span></div></div>
<div class="k"><h2>ℹ️ Jak zdobywać XP</h2><p class="m" style="font-size:13px">Dzień z treningiem +50 · seria +2 · rekord +20 · posiłek w dzienniku +10 (ocena A lub B jeszcze +10) · wykonany cel +15 · dzień ze wszystkimi celami +25 i bonus za passę · nawyk +5 · notatka +3 · sen lub pomiar +5 · zdjęcie +10 · osiągnięcie +50.</p></div>${achList(s)}
<div class="k"><h2>💾 Kopia zapasowa celów</h2><button class="sec" data-a="gexp">📋 Skopiuj dane celów</button><input id="gib" placeholder="Wklej dane, aby przywrócić"><button class="sec" data-a="gimp">♻️ Przywróć dane celów</button></div>`}
function post(){const m=$('m'),hub=m.querySelector('.hub');
if(hub){const s=stats(),a=act(tod()),d=GD.done[tod()]||{},n=a.filter(g=>d[g.id]===1).length,p=m.querySelector('p.m');if(p)p.insertAdjacentHTML('afterend',lvCard(s,1));
const t=document.createElement('button');t.className='tile';t.style.background='linear-gradient(145deg,#7b3ff2,#0a0a0a 135%)';t.dataset.a='gopen';t.innerHTML=`<i>🎯</i>Cele<small>${n}/${a.length} dziś · 🔥 ${s.cur}</small>`;hub.insertBefore(t,hub.children[3]||null)}
else if(!document.querySelector('nav').hidden&&tab==='prof'){const h1=m.querySelector('h1');if(h1)h1.insertAdjacentHTML('afterend',lvCard(stats(),1))}}
function xpc(){const s=stats();if(GD.lastXp===null){GD.lastXp=s.xp;gsv();return}if(s.xp!==GD.lastXp){const d=s.xp-GD.lastXp,l0=lvl(GD.lastXp),l1=lvl(s.xp);if(d>0)msg(l1>l0?'🎉 Awans na poziom '+l1+'! +'+d+' XP':'⭐ +'+d+' XP');GD.lastXp=s.xp;gsv()}}
const _R2=R;
R=function(keep){if(gapp){document.querySelector('nav').hidden=true;theme();const y=keep?scrollY:0;gapp==='prof'?rGProf():rGoals();$('m').insertAdjacentHTML('afterbegin',HB2);scrollTo(0,y)}else{_R2(keep);post()}xpc()};
const gset=(id,v)=>{const m=GD.done[sel]=GD.done[sel]||{};m[id]=m[id]===v?0:v;gsv();R(1)};
const GA={
gopen:()=>{gapp='goals';R(0)},gprof:()=>{gapp='prof';R(0)},gz:v=>{gz=v;R(0)},gmg:()=>{gm=!gm;R(1)},gmore:()=>{gh+=14;R(1)},
gy:v=>gset(v,1),gn:v=>gset(v,-1),
gadd:()=>{const n=$('gnm').value.trim();if(!n)return msg('Wpisz nazwę celu');GD.goals.push({id:Date.now(),n,t:$('gt').value,c:sel,date:sel});gsv();R(1)},
gdel:v=>{const g=GD.goals.find(x=>x.id==v);if(!g)return;if(g.t==='o'||g.c>=sel)GD.goals=GD.goals.filter(x=>x!==g);else g.end=addD(sel,-1);gsv();R(1)},
gexp:()=>{try{navigator.clipboard.writeText(JSON.stringify(GD)).then(()=>msg('Skopiowano dane celów'),()=>msg('Nie udało się skopiować'))}catch(e){msg('Nie udało się skopiować')}},
gimp:()=>{try{const d=JSON.parse($('gib').value);if(!Array.isArray(d.goals))throw 0;GD=Object.assign({goals:[],done:{},lastXp:null},d);gsv();msg('Dane celów przywrócone');R(0)}catch(e){msg('Niepoprawne dane')}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a==='home'){gapp=null;gm=false}else if(GA[a])GA[a](b.dataset.v,b)},true);
const st=document.createElement('style');st.textContent='.yn{width:auto;margin:0 0 0 6px;padding:9px 12px;background:var(--c2);color:var(--m);font-size:14px}.yn.yes{background:#22b86a;color:#fff}.yn.no{background:#e5232f;color:#fff}.lvc{cursor:pointer;background:linear-gradient(135deg,var(--c),var(--c2))}.lv{background:linear-gradient(135deg,var(--a),#f5c451)}';document.head.appendChild(st);
R(0);
})();
