// Punkte-Rangliste fuer Clubs: Monat, Jahr, ewig, Level, Abzeichen, Spielerkarte und "Dein Abend".
// Wird nur geladen, wenn ein Club (nicht Team 1) Punkte-Turniere anschaut, und auf der oeffentlichen Rangliste.
(function(){
'use strict';
const MOT={
schlaeger:F=>`<g transform="rotate(38 32 32)"><path d="M32 9c8.500 0 14 6 14 14 0 7-4.500 11-8.500 15.500L36 42h-8l-1.500-3.500C22.500 34 18 30 18 23c0-8 5.500-14 14-14z" fill="${F}"/><rect x="29.200" y="43" width="5.600" height="13" rx="2.400" fill="${F}"/><g fill="#13213a">${[[27,18],[32,18],[37,18],[24.500,23],[29.500,23],[34.500,23],[39.500,23],[27,28],[32,28],[37,28],[32,33]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.500"/>`).join('')}</g></g><circle cx="47" cy="44" r="6" fill="${F}"/><path d="M43 40c3 2 3 6 .6 9" fill="none" stroke="#13213a" stroke-width="1.500"/>`,
flamme:F=>`<path d="M33 7c2 9 14 14 14 29a15 15 0 0 1-30 0c0-7 4-11 7-15 1 4 2 6 5 7 1-8 0-14 4-21z" fill="${F}"/><path d="M32 33c1 4 7 6 7 12a7 7 0 0 1-14 0c0-4 2-5 3-7 1 2 2 2 3 2 0-3 0-5 1-7z" fill="#13213a"/>`,
komet:F=>`<path d="M6 12l22 14M10 28l14 7M22 6l12 19" stroke="${F}" stroke-width="4.600" stroke-linecap="round"/><circle cx="41" cy="41" r="16" fill="${F}"/><path d="M30 31c8 5 9 15 3 23M53 32c-7 3-11 12-7 23" fill="none" stroke="#13213a" stroke-width="2.600"/>`,
pokal:F=>`<path d="M20 10h24v13c0 8-5 14-12 14s-12-6-12-14z" fill="${F}"/><path d="M19 14h-8c0 9 3 14 10 15M45 14h8c0 9-3 14-10 15" fill="none" stroke="${F}" stroke-width="3.400"/><path d="M29 36h6v8h-6zM22 44h20v3.500H22zM18 49h28v6H18z" fill="${F}"/><path d="M32 15l2.200 4.600 5 .6-3.700 3.500 1 5-4.500-2.500-4.500 2.500 1-5-3.700-3.500 5-.6z" fill="#13213a"/>`,
pokal3:F=>`${[[14,15,.8],[32,10,1],[50,15,.8]].map(([x,y,k])=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0-7l2.200 4.600 5 .6-3.700 3.500 1 5L0 4.200-4.500 6.700l1-5-3.700-3.500 5-.6z" fill="${F}"/>`).join('')}<path d="M21 23h22v10c0 7-4.500 12-11 12s-11-5-11-12z" fill="${F}"/><path d="M20 26h-6c0 7 2.500 11 8 12M44 26h6c0 7-2.500 11-8 12" fill="none" stroke="${F}" stroke-width="3"/><path d="M29.500 44h5v6h-5zM21 50h22v6H21z" fill="${F}"/>`,
weste:F=>`<path d="M23 9l-12 6-4 13 8 3 2-4v28h30V27l2 4 8-3-4-13-12-6c-1 5-4 8-9 8s-8-3-9-8z" fill="${F}"/><path d="M32 30l3 6.200 6.800.8-5 4.700 1.300 6.800L32 45.200l-6.100 3.300 1.300-6.800-5-4.700 6.800-.8z" fill="#13213a"/>`,
null0:F=>`<path fill-rule="evenodd" d="M32 7c11 0 17 10 17 25S43 57 32 57 15 47 15 32 21 7 32 7zm0 9.500c-5 0-7.500 6-7.500 15.500S27 47.500 32 47.500 39.500 41.500 39.500 32 37 16.500 32 16.500z" fill="${F}"/><circle cx="32" cy="32" r="4.600" fill="${F}"/>`,
herz:F=>`<path d="M32 56C15 44 8 35 8 24.500 8 16 14 10 21 10c5 0 9 3 11 7 2-4 6-7 11-7 7 0 13 6 13 14.500C56 35 49 44 32 56z" fill="${F}"/><path d="M8 32h13l4-9 7 19 5-13 2 3h17" fill="none" stroke="#13213a" stroke-width="3.400" stroke-linejoin="round" stroke-linecap="round"/>`,
team:F=>[38,-38].map((a,i)=>`<g transform="translate(${i?4:-4} 0) rotate(${a} 32 32)"><path d="M32 6c8 0 13 5.500 13 13 0 6.500-4 10.500-8 14.500L35.500 37h-7L27 33.500C23 29.500 19 25.500 19 19c0-7.500 5-13 13-13z" fill="${F}" stroke="#13213a" stroke-width="2"/><rect x="29.300" y="38" width="5.400" height="17" rx="2.400" fill="${F}" stroke="#13213a" stroke-width="1.500"/><g fill="#13213a">${[[28,15],[32,15],[36,15],[26,20],[30,20],[34,20],[38,20],[28,25],[32,25],[36,25]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.350"/>`).join('')}</g></g>`).join(''),
kalender:F=>`<rect x="10" y="14" width="44" height="41" rx="7" fill="${F}"/><path d="M20 8v11M44 8v11" stroke="${F}" stroke-width="5" stroke-linecap="round"/><path d="M10 25h44" stroke="#13213a" stroke-width="3"/><path d="M21 40l8 8 15-16" fill="none" stroke="#13213a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
berg:F=>`<path d="M4 54l19-33 9 14 6-9 22 28z" fill="${F}"/><path d="M23 21l-7.500 13 4.500-2 3.500 4 3.500-4.500 3.300 1.500z" fill="#13213a"/><path d="M23 21V7l12 4.500L23 16" fill="${F}" stroke="${F}" stroke-width="2" stroke-linejoin="round"/>`,
fuenfzig:F=>`<text x="32" y="45" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="37" letter-spacing="-2" fill="${F}">50</text>`};
const MET={b:['#ffe0c2','#c07a45','#f0b98c','#8f5227'],s:['#ffffff','#9aa7b7','#eef3f8','#74849a'],g:['#fff6d8','#d7a648','#fbe6ac','#a87625']};
const FORM={b:'M60 5a55 55 0 1 0 .01 0z',s:'M60 3l47 27a6 6 0 0 1 3 5v50a6 6 0 0 1-3 5l-44 26a6 6 0 0 1-6 0L13 90a6 6 0 0 1-3-5V35a6 6 0 0 1 3-5L57 4a6 6 0 0 1 3-1z',g:'M60 2c14 9 29 12 46 12 3 0 4 2 4 4v38c0 30-20 50-50 62C30 106 10 86 10 56V18c0-2 1-4 4-4 17 0 32-3 46-12z'};
let mNr=0;
function medal(m,t,an,mini){const z=mini?1.42:1.02,i='cm'+(++mNr),c=an?MET[t]:['#5b7192','#3b506f','#526886','#30435f'],F=an?`url(#${i}i)`:'#6f86a6';
 return `<svg viewBox="-6 -6 132 132" aria-hidden="true"><defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".4" stop-color="${c[1]}"/><stop offset=".62" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient><linearGradient id="${i}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><radialGradient id="${i}e" cx=".38" cy=".25" r=".95"><stop offset="0" stop-color="${an?'#35568a':'#263a56'}"/><stop offset="1" stop-color="${an?'#0f1b30':'#1c2c44'}"/></radialGradient><clipPath id="${i}c"><path d="${FORM[t]}"/></clipPath></defs>
 <path d="${FORM[t]}" fill="url(#${i})"/><g transform="translate(60 ${t==='g'?58:60}) scale(.85) translate(-60 -${t==='g'?58:60})"><path d="${FORM[t]}" fill="url(#${i}e)"/></g>${an&&!mini?`<g transform="translate(60 ${t==='g'?58:60}) scale(.78) translate(-60 -${t==='g'?58:60})"><path d="${FORM[t]}" fill="none" stroke="${c[1]}" stroke-opacity=".55" stroke-width="1.400"/></g>`:''}
 <g transform="translate(${60-32*z} ${(t==='g'?55:60)-32*z}) scale(${z})">${MOT[m](F)}</g>${an?`<g clip-path="url(#${i}c)"><path d="M-10 40L70-20h26L-10 74z" fill="#fff" opacity=".13"/></g>`:''}</svg>`}
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),kl=n=>String(n).toLocaleLowerCase('de'),norm=t=>kl(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const zahl=x=>x.toLocaleString('de-DE'),pl=(n,a,b)=>zahl(n)+' '+(n===1?a:b),now=()=>Date.now();
const mon=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')},monN=(k,j)=>new Date(+k.slice(0,4),+k.slice(5)-1,1).toLocaleDateString('de-DE',j?{month:'long',year:'numeric'}:{month:'long'}),tag=d=>new Date(d).toLocaleDateString('de-DE',{day:'numeric',month:'long'});
// Punkte: jeder erspielte Punkt, 10 fuers Mitspielen, 15/10/5 fuer die ersten drei eines beendeten Turniers
const DABEI=10,TOP=[15,10,5];
const LEV=[0,100,250,450,700,1000,1400,1800,2300,2900,3600,4400];for(let i=0;i<40;i++)LEV.push(LEV[LEV.length-1]+1000);
const lvl=p=>LEV.reduce((a,x,i)=>p>=x?i:a,0)+1,lvT=l=>l<5?'b':l<9?'s':'g';
for(let n=1;n<=LEV.length;n++)MOT['l'+n]=F=>`<text x="32" y="${n>9?45:47}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${n>9?36:43}" fill="${F}">${n}</text>`;
const lvM=(p,mini)=>{const l=lvl(p);return medal('l'+l,lvT(l),true,mini)};
// Abzeichen mit drei Stufen: Motiv, Name, Ziele, Einheit (eins/viele), Erklaerung, Zaehler
const BZ=[['kalender','Stammgast',[5,15,40],'Turnier','Turniere','So viele Turniere mitgespielt.',q=>q.t],
 ['flamme','Dranbleiber',[2,4,8],'Monat in Folge','Monate in Folge','Jeden Monat mindestens ein Turnier. Monate, in denen der Club gar nicht spielt, zählen nicht dagegen.',q=>q.mser],
 ['berg','Bestmarke',[1,4,8],'Mal übertroffen','Mal übertroffen','Den eigenen Punkterekord für einen Abend geknackt.',q=>q.best],
 ['team','Viele Gesichter',[8,16,24],'Partner','Partner','Mit so vielen verschiedenen Leuten zusammengespielt.',q=>q.par.size],
 ['komet','Klare Sache',[1,5,15],'klarer Sieg','klare Siege','Ein Spiel mit mindestens 70 % der Punkte gewonnen, bei 21 also 15:6 oder höher.',q=>q.klar],
 ['pokal3','Podest',[1,5,15],'Mal Top 3','Mal Top 3','Unter den ersten drei eines Turniers.',q=>q.pod],
 ['pokal','Turniersieg',[1,3,10],'Turniersieg','Turniersiege','Am Ende des Abends ganz oben.',q=>q.w],
 ['weste','Monatsbester',[1,3,6],'Monat Top 3','Monate Top 3','Am Monatsende unter den ersten drei der Monatsliste.',q=>q.mtop],
 ['schlaeger','Siegesserie',[3,6,10],'Sieg in Folge','Siege in Folge','So viele Spiele hintereinander gewonnen, auch über mehrere Abende.',q=>q.ser]];
const STN=['','Bronze','Silber','Gold'],STT=['','b','s','g'],stufe=(b,q)=>b[2].filter(z=>b[6](q)>=z).length;
const bzM=(b,s)=>medal(b[0],STT[Math.max(s,1)],s>0),bzV=(b,v)=>v+' '+b[v===1?3:4];

// Ein Turnier: Punkte und Platz je Spieler. t.r verweist auf die ersten drei laut Turniertabelle (mit Pausen-Ausgleich)
function abend(t){
  const z=Object.create(null);t.m.forEach(([,a,b,x,y])=>[[a,+x,+y],[b,+y,+x]].forEach(([T,f,g])=>T.forEach(n=>{
    const k=kl(n),e=z[k]=z[k]||{k,n:String(n),v:0,ga:0,s:0,w:[],kl:0,par:[]};e.v+=f;e.ga+=g;e.w.push(f>g);if(f>g)e.s++;if(f>g&&f/(f+g)>=.7)e.kl++;T.forEach(o=>{if(kl(o)!==k)e.par.push(kl(o))})})));
  const r=(Array.isArray(t.r)?t.r:[]).map(x=>{const m=Array.isArray(x)&&t.m[x[0]],n=m&&(x[1]===1||x[1]===2)&&m[x[1]][x[2]];return n?kl(n):''}),pos=k=>{const i=r.indexOf(k);return i<0?99:i};
  const L=Object.values(z).sort((a,b)=>pos(a.k)-pos(b.k)||b.v-a.v||b.s-a.s||a.ga-b.ga||a.n.localeCompare(b.n,'de'));
  L.forEach((e,i)=>{e.pl=i+1;e.bo=t.f&&TOP[i]||0;e.g=e.v+DABEI+e.bo});return L}
function stand(T){
  const o=Object.create(null),M={};
  T.forEach(t=>{const mk=mon(t.d),mm=M[mk]=M[mk]||Object.create(null);abend(t).forEach(e=>{
    const q=o[e.k]=o[e.k]||{k:e.k,n:e.n,p:0,t:0,w:0,pod:0,klar:0,best:0,max:0,vor:0,ser:0,lauf:0,par:new Set(),mser:0,mnow:0,mtop:0,ab:[]};
    q.n=e.n;q.p+=e.g;q.t++;q.klar+=e.kl;if(t.f){if(e.pl===1)q.w++;if(e.pl<4)q.pod++;q.vor=q.max;if(q.max&&e.v>q.max)q.best++;q.max=Math.max(q.max,e.v)}
    e.w.forEach(w=>{q.lauf=w?q.lauf+1:0;q.ser=Math.max(q.ser,q.lauf)});e.par.forEach(x=>q.par.add(x));q.ab.push({t,e});mm[e.k]=(mm[e.k]||0)+e.g})});
  return {o,M}}
const ord=(a,b)=>b.p-a.p||a.t-b.t||a.n.localeCompare(b.n,'de'),top3=(M,k)=>Object.entries(M[k]).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,3).map(x=>x[0]);
function fertig(T,jetzt){
  const {o,M}=stand(T),y=mon(jetzt),K=Object.keys(M).sort();
  K.forEach(k=>{if(k<y)top3(M,k).forEach(x=>{o[x].mtop++})});
  Object.values(o).forEach(q=>{let c=0;K.forEach(k=>{if(M[k][q.k]!=null){c++;q.mser=Math.max(q.mser,c)}else if(k!==y)c=0});q.mnow=c});
  return {o,M,L:Object.values(o).sort(ord)}}

let st=null,box=null,dlg=null,opt=null,zeit='monat',such='',sig='',zur=null,malt=false,letztF=null;
// "Das bin ich" merkt sich nur dieses Handy
const IK='americano-ich-v1',ichL=()=>{try{const j=JSON.parse(localStorage.getItem(IK)||'{}');return j&&typeof j==='object'?j:{}}catch(e){return {}}};
let ichM={};const ich=()=>String(ichM[opt.key]||''),ichSet=k=>{if(k)ichM[opt.key]=k;else delete ichM[opt.key];try{localStorage.setItem(IK,JSON.stringify(ichM))}catch(e){}};
const av=(n,g)=>`<span class="av nv" aria-hidden="true" style="width:${g}px;height:${g}px;font-size:${Math.round(g*.37)}px"><b>${esc(typeof st.kz[n]==='string'?st.kz[n]:n.slice(0,2).toUpperCase())}</b></span>`;
function liste(){
  if(zeit==='ewig')return st.A.L;
  const y=mon(now());return Object.values(stand(st.T.filter(t=>zeit==='monat'?mon(t.d)===y:mon(t.d).slice(0,4)===y.slice(0,4))).o).sort(ord)}
const letzter=()=>st.T.filter(t=>t.f).pop();
const ziel=(R,i)=>`Noch ${pl(R[i-1].p-R[i].p+1,'Punkt','Punkte')}, dann überholst du ${esc(R[i-1].n)}`;
function malen(){
  const $=q=>box.querySelector(q),R=liste(),me=ich(),lz=letzter(),y=mon(now()),mi=R.findIndex(x=>x.k===me),pod=R.length>2&&!such;
  box.querySelectorAll('.q-sg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.z===zeit)));
  let v='';
  if(zeit==='monat'){const p=Object.keys(st.A.M).filter(k=>k<y).sort().pop();if(p)v=`Vorn im ${monN(p,p.slice(0,4)!==y.slice(0,4))}: ${top3(st.A.M,p).map(x=>esc(st.A.o[x].n)).join(', ')}.`}
  const abd=me&&lz&&now()-lz.d<4*864e5&&abend(lz).find(e=>e.k===me);
  $('.q-ab').innerHTML=abd?`<button type="button" class="q-abb" data-abend="${esc(me)}"><b>+${abd.g}</b><span>Dein Abend vom ${tag(lz.d)}<small>Ansehen, was du geholt hast</small></span></button>`:'';
  $('.q-pod').hidden=!pod;
  $('.q-pod').innerHTML=pod?[1,0,2].map(i=>{const x=R[i];return `<button type="button" class="q-k${i+1}" data-k="${esc(x.k)}">${av(x.n,i?56:70)}<b>${esc(x.n)}</b><span class="q-bl"><i>${i+1}</i><strong>${zahl(x.p)}</strong><small>${x.p===1?'Punkt':'Punkte'}</small></span></button>`}).join(''):'';
  const Z=R.map((x,i)=>[x,i]).filter(([x,i])=>such?norm(x.n).includes(norm(such)):!pod||i>2),leer=such?'Diesen Namen gibt es hier nicht.':zeit==='monat'?'Diesen Monat wurde noch nicht gespielt. Alle starten bei null.':'Noch leer. Nach dem ersten Punkte-Turnier geht es los.';
  $('.q-li').innerHTML=(pod&&mi>=0&&mi<3?`<li class="q-tip">${mi?ziel(R,mi):'Du stehst gerade ganz oben'}</li>`:'')+Z.map(([x,i])=>{const d=x.k===me,l=x.ab[x.ab.length-1];
    return `<li><button type="button" class="q-zl${d?' q-du':''}" data-k="${esc(x.k)}"><span class="q-rk">${i+1}</span>${av(x.n,42)}<span class="q-wer"><span class="q-nm"><b>${esc(x.n)}</b>${lvM(st.A.o[x.k].p,1)}</span><small>${pl(x.t,'Turnier','Turniere')}</small></span><em>${zahl(x.p)}${lz&&l.t===lz?`<small>+${l.e.g}</small>`:''}</em>${d&&i?`<span class="q-gz">${ziel(R,i)}</span>`:''}</button></li>`}).join('')+(Z.length||pod?'':`<li class="q-tip">${leer}</li>`);
  $('.q-such').hidden=st.A.L.length<9;
  $('.q-ft').innerHTML=(v?`<b>${v}</b><br>`:'')+(R.length?(me?'':'Tippe auf deinen Namen und dann auf „Das bin ich“, dann siehst du dein nächstes Ziel. ')+'So zählt es: jeder erspielte Punkt, dazu 10 fürs Mitspielen und 15, 10 und 5 für die ersten drei eines Turniers. In Gold: Punkte vom letzten Turnier. Die Zahl hinter dem Namen ist das Level.':'');
}
const pp=s=>`<span class="q-pp">${[1,2,3].map(n=>`<i class="${n<=s?'q-m'+STT[n]:''}"></i>`).join('')}</span>`;
function karte(k){
  const q=st.A.o[k];if(!q)return;const L=lvl(q.p),a=LEV[L-1],b=LEV[L],i=st.A.L.indexOf(q),me=ich()===k;
  const Z=BZ.map((x,n)=>{const s=stufe(x,q);return {x,n,s,v:x[6](q),z:x[2][s]}}),off=Z.filter(x=>x.z).sort((x,y)=>y.v/y.z-x.v/x.z).slice(0,3);
  auf(`<div class="q-tpp">${av(q.n,66)}<div><h2 class="q-h1" id="q-t">${esc(q.n)}</h2><span class="q-mu">Platz ${i+1} von ${st.A.L.length} in der ewigen Liste</span></div></div>
  <div class="q-ka q-lv">${lvM(q.p)}<div><small>Level ${L}</small><strong>${zahl(q.p)}</strong>${b?`<span class="q-bar"><i style="width:${Math.round((q.p-a)/(b-a)*100)}%"></i></span><small>Noch ${pl(b-q.p,'Punkt','Punkte')} bis Level ${L+1}</small>`:''}</div></div>
  <div class="q-stt"><div><b>${q.t}</b><small>${q.t===1?'Turnier':'Turniere'}</small></div><div><b>${q.w}</b><small>${q.w===1?'Sieg':'Siege'}</small></div><div><b>${q.max||'–'}</b><small>Bestmarke</small></div><div><b>${q.mnow}</b><small>${q.mnow===1?'Monat':'Monate'}</small></div></div>
  <div class="q-btn"><button type="button" class="q-b${me?'':' q-hell'}" data-ich="${esc(k)}">${me?'Doch nicht ich':'Das bin ich'}</button>${q.max?`<button type="button" class="q-b" data-abend="${esc(k)}">Letzter Abend</button>`:''}</div>
  ${off.length?`<h3 class="q-h2">Als Nächstes drin</h3>${off.map(x=>`<button type="button" class="q-zi" data-bz="${x.n}">${medal(x.x[0],STT[x.s+1],true)}<span><span class="q-r"><b>${x.x[1]} ${STN[x.s+1]}</b><small>noch ${x.z-x.v}</small></span><span class="q-bar"><i style="width:${Math.round(x.v/x.z*100)}%"></i></span></span></button>`).join('')}`:''}
  <h3 class="q-h2">Abzeichen</h3><div class="q-bz">${Z.map(x=>`<button type="button" data-bz="${x.n}">${bzM(x.x,x.s)}${x.x[1]}<small>${bzV(x.x,x.v)}</small>${pp(x.s)}</button>`).join('')}</div>`,k,null)}
function abzeichen(n){
  const k=dlg.dataset.k,q=st.A.o[k],x=BZ[n];if(!q||!x)return;const s=stufe(x,q),v=x[6](q);
  auf(`<div class="q-gross">${bzM(x,s)}<small>${s?STN[s]:'Noch offen'}</small><h2 class="q-h1" id="q-t">${x[1]}</h2><p>${x[5]}</p><b>${bzV(x,v)}</b></div>
  <div class="q-ka">${x[2].map((g,i)=>`<div class="q-zz"><span>${STN[i+1]}</span><b>${v>=g?'Geschafft':`${v} von ${g}`}</b></div>`).join('')}</div>`,k,()=>karte(k))}
// Letzter beendeter Abend eines Spielers, verglichen mit dem Stand direkt davor
function abendZ(k,back){
  const q=st.A.o[k],x=q&&q.ab.filter(a=>a.t.f).pop();if(!x)return;const e=x.e,bis=st.T.indexOf(x.t),du=ich()===k,
    N=fertig(st.T.slice(0,bis+1),x.t.d),V=fertig(st.T.slice(0,bis),x.t.d),n=N.o[k],a=V.o[k],pn=N.L.indexOf(n)+1,pv=a?V.L.indexOf(a)+1:0,
    neu=BZ.map(b=>[b,stufe(b,n),a?stufe(b,a):0]).filter(y=>y[1]>y[2]).sort((y,z)=>z[1]-y[1]),l=lvl(n.p),lv=a?lvl(a.p):1,i=st.A.L.indexOf(q),nl=LEV[lvl(q.p)];
  auf(`<div class="q-tpp">${av(q.n,66)}<div><h2 class="q-h1" id="q-t">${du?'Dein Abend':'Letzter Abend'}</h2><span class="q-mu">${esc(q.n)} · ${tag(x.t.d)}</span></div></div>
  <div class="q-gr"><strong>+${e.g}</strong><p>Punkte für die Rangliste</p></div>
  <div class="q-ka"><div class="q-zz"><span>Erspielte Punkte</span><b>${e.v}</b></div><div class="q-zz"><span>Dabei gewesen</span><b>+${DABEI}</b></div>${e.bo?`<div class="q-zz"><span>Platz ${e.pl} an dem Abend</span><b>+${e.bo}</b></div>`:''}</div>
  <div class="q-zwei"><div class="q-ka"><small>Ewige Rangliste</small><b>${pv>pn?pv+' → '+pn:'Platz '+pn}</b><small>${!pv?'neu dabei':pv>pn?pl(pv-pn,'Platz','Plätze')+' nach oben':pv<pn?'vorher Platz '+pv:'Platz gehalten'}</small></div><div class="q-ka">${n.vor&&e.v>n.vor?`<small>Neue Bestmarke</small><b>${e.v}</b><small>vorher ${n.vor}</small>`:n.vor?`<small>Bestmarke</small><b>${n.max}</b><small>diesmal ${e.v}</small>`:`<small>Erste Bestmarke</small><b>${e.v}</b><small>zum Übertreffen</small>`}</div></div>
  ${neu.length||l>lv?`<h3 class="q-h2">Neu geschafft</h3>${l>lv?`<div class="q-ka q-ne">${lvM(n.p)}<div><b>Level ${l}</b><small>Ein Level bleibt für immer.</small></div></div>`:''}${neu.map(([b,s])=>`<div class="q-ka q-ne">${bzM(b,s)}<div><b>${b[1]} ${STN[s]}</b><small>${bzV(b,b[6](n))}.${b[2][s]?` ${STN[s+1]} gibt es bei ${b[2][s]}.`:''}</small></div></div>`).join('')}`:''}
  <h3 class="q-h2">Beim nächsten Mal</h3>${i?`<div class="q-ka q-zn"><b>Noch ${pl(st.A.L[i-1].p-q.p+1,'Punkt','Punkte')} bis Platz ${i}</b><small>Dann ist ${esc(st.A.L[i-1].n)} überholt</small></div>`:'<div class="q-ka q-zn"><b>Platz 1 verteidigen</b></div>'}${nl?`<div class="q-ka q-zn"><b>Noch ${pl(nl-q.p,'Punkt','Punkte')} bis Level ${lvl(q.p)+1}</b></div>`:''}`,k,back)}
function auf(h,k,back){
  zur=back;if(!dlg.classList.contains('q-an'))letztF=document.activeElement;dlg.dataset.k=k;
  dlg.querySelector('.q-in').innerHTML=h;dlg.querySelector('.q-zu').textContent=back?'Zurück':'Schließen';dlg.classList.add('q-an');dlg.querySelector('.q-sc').scrollTop=0;dlg.querySelector('.q-zu').focus({preventScroll:true})}
function zu(){if(zur){zur();return}dlg.classList.remove('q-an');if(letztF&&letztF.isConnected)letztF.focus({preventScroll:true})}
function klick(e){
  const b=e.target.closest('button'),d=b&&b.dataset;if(!b)return;
  if(d.z){zeit=d.z;malen()}
  else if(d.abend)abendZ(d.abend,dlg.classList.contains('q-an')?()=>karte(d.abend):null);
  else if(d.ich){ichSet(ich()===d.ich?'':d.ich);malen();karte(d.ich)}
  else if(d.bz)abzeichen(+d.bz);
  else if(d.k)karte(d.k);
  else if(b.classList.contains('q-zu'))zu()}
function bau(el){
  if(!document.getElementById('q-css')){const s=document.createElement('style');s.id='q-css';s.textContent=CSS;document.head.appendChild(s)}
  if(!dlg){dlg=document.createElement('div');dlg.className='clb q-dlg';['role:dialog','aria-modal:true','aria-labelledby:q-t'].forEach(x=>dlg.setAttribute(...x.split(':')));dlg.innerHTML='<div class="q-sc"><div class="q-in"></div></div><div class="q-un"><button type="button" class="q-b q-hell q-zu">Schließen</button></div>';document.body.appendChild(dlg);dlg.addEventListener('click',klick);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dlg.classList.contains('q-an'))zu()})}
  box=document.createElement('div');box.className='clb';const d=new Date();
  box.innerHTML=`<div class="q-sg"><button type="button" data-z="monat">${d.toLocaleDateString('de-DE',{month:'long'})}</button><button type="button" data-z="jahr">${d.getFullYear()}</button><button type="button" data-z="ewig">Ewig</button></div><div class="q-ab"></div><div class="q-pod"></div><input type="search" class="q-such" placeholder="Name suchen" autocomplete="off" aria-label="Name suchen"><ol class="q-li"></ol><p class="q-ft"></p>`;
  box.addEventListener('click',klick);box.querySelector('.q-such').addEventListener('input',e=>{such=e.target.value.trim();malen()});el.textContent='';el.appendChild(box)}
window.Club={
  // o: t = Punkte-Turniere, kz = Namen zu Kuerzeln, key = Merker fuer "Das bin ich"
  zeig(el,o){
    const g=JSON.stringify([o.key,mon(now()),o.t]);if(box&&el.contains(box)&&g===sig)return;
    if(!opt||opt.key!==o.key||!sig||JSON.parse(sig)[1]!==mon(now())){such='';if(dlg)dlg.classList.remove('q-an');box=null;zur=null;ichM=ichL();malt=false}
    sig=g;opt=o;const T=o.t.filter(t=>t.m.length).map(t=>Object.assign({},t,{d:+t.d})).sort((a,b)=>a.d-b.d),A=fertig(T,now());st={T,A,kz:o.kz(A.L.map(x=>x.n))};
    if(!box||!el.contains(box)){such='';bau(el)}
    if(!malt){malt=true;zeit=T.length&&!T.some(t=>mon(t.d)===mon(now()))?'ewig':'monat'}
    malen()},
  sieger:t=>{const x=abend(t)[0];return x?x.n:''},
  text:()=>`Rangliste ${zeit==='ewig'?'ewig':zeit==='jahr'?new Date().getFullYear():monN(mon(now()),1)}\n`+liste().slice(0,20).map((x,i)=>`${i+1}. ${x.n}  ${zahl(x.p)} Punkte, ${pl(x.t,'Turnier','Turniere')}`).join('\n'),
  pruef:{abend,stand,fertig,lvl,LEV,BZ,stufe}
};
const CSS=`
.clb{color:#fff8ef;font:500 15px/1.4 Montserrat,system-ui,sans-serif;text-align:left}.clb *{box-sizing:border-box}.clb button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;text-align:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.clb button:focus-visible{outline:3px solid #e3bd74;outline-offset:2px}.clb small,.clb .q-mu{color:#bccadb;font-size:13.5px;font-weight:500}.clb [hidden]{display:none!important}
.q-h1{margin:0;font-size:27px;font-weight:900;letter-spacing:-.02em;line-height:1.12;overflow-wrap:anywhere;color:#fff8ef}.clb .q-h2{margin:24px 0 10px;font-size:19px;font-weight:900;color:#fff8ef}
.q-tpp{display:grid;grid-template-columns:66px minmax(0,1fr);grid-gap:14px;align-items:center;margin-bottom:16px}
.clb .q-sg{display:flex;padding:4px;border-radius:99px;background:#182840;margin-bottom:12px}.clb .q-sg button{flex:1;min-height:44px;text-align:center;border-radius:99px;font-weight:700;color:#bccadb}.clb .q-sg [aria-pressed=true]{background:#f3e6d9;color:#1f324c}
.clb .q-abb{display:grid;grid-template-columns:auto minmax(0,1fr);grid-gap:14px;align-items:center;width:100%;margin-bottom:12px;padding:12px 16px;border-radius:16px;background:linear-gradient(90deg,#36547c,#2b4262);box-shadow:inset 0 0 0 2px #e3bd74;font-weight:800;font-size:16px}.q-abb b{font-size:32px;font-weight:900;color:#f6dc9a;line-height:1}.q-abb small{display:block}
.q-pod{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr) minmax(0,1fr);align-items:end;grid-gap:7px;padding:18px 9px 0;border-radius:20px;overflow:hidden;background:linear-gradient(#16253a,#21395a);margin-bottom:12px}.clb .q-pod button{text-align:center;min-width:0}.q-pod .av{margin:0 auto 7px!important;display:grid!important}.q-pod button>b{display:block;font-weight:800;font-size:15px;line-height:1.15;margin-bottom:7px;overflow-wrap:anywhere}
.q-bl{display:block;border-radius:13px 13px 0 0;padding:9px 0 11px;color:#1d2a3e}.q-bl i{font-style:normal;font-weight:900;font-size:25px;line-height:1;display:block}.q-bl strong{font-size:16px;font-weight:900}.clb .q-bl small{display:block;color:inherit;font-size:12.5px}
.q-k1 .q-bl{padding-bottom:30px;background:linear-gradient(#fbe6ac,#d7a648)}.q-k2 .q-bl{padding-bottom:18px;background:linear-gradient(#eef3f8,#a4b1c1)}.q-k3 .q-bl{background:linear-gradient(#f0b98c,#c07a45)}
.clb .q-such{width:100%;min-height:48px;margin:0 0 10px;padding:10px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:#182840;color:#fff8ef;font:600 16px Montserrat,system-ui,sans-serif}
.clb .q-li{list-style:none;margin:0;padding:0;display:block}.clb .q-li li{display:block;margin:0 0 7px;padding:0;background:none}.clb .q-li .q-tip{padding:13px 16px;border-radius:15px;background:#2b4262;font-weight:700;color:#f6dc9a}
.clb .q-zl{display:grid;width:100%;grid-template-columns:26px 42px minmax(0,1fr) auto;grid-gap:0 10px;align-items:center;padding:9px 13px 9px 9px;border-radius:15px;background:#2b4262}.q-rk{font-weight:900;font-size:17px;text-align:center;color:#c9d5e3}.q-nm b{font-size:16.5px;font-weight:800;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.q-wer{min-width:0}.q-wer small{display:block}.q-nm{display:flex;align-items:center;min-height:27px}.q-nm svg{width:27px;height:27px;flex:none;margin-left:5px}
.q-zl em{font-style:normal;font-weight:900;font-size:21px;text-align:right;line-height:1.1}.clb .q-zl em small{display:block;font-size:12.5px;font-weight:700;color:#e3bd74}.clb .q-du{background:#36547c;box-shadow:inset 0 0 0 2px #e3bd74}.q-gz{display:block;grid-column:3/-1;margin-top:3px;font-size:13.5px;font-weight:700;color:#f6dc9a}
.q-bar{display:block;height:9px;border-radius:9px;background:#182840;overflow:hidden}.q-bar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#c99a44,#fbe6ac)}
.q-ka{background:#2b4262;border-radius:18px;padding:15px 16px}.q-lv{display:grid;grid-template-columns:92px minmax(0,1fr);grid-gap:14px;align-items:center}.q-lv svg{width:100px;height:100px;margin:-4px}.q-lv strong{display:block;font-size:34px;font-weight:900;line-height:1.05}.q-lv .q-bar{margin:9px 0 6px}
.q-stt{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-gap:8px;margin-top:10px}.q-stt div{background:#2b4262;border-radius:14px;padding:11px 1px;text-align:center}.q-stt b{display:block;font-size:21px;font-weight:900;line-height:1.15}.clb .q-stt small{font-size:12.5px}
.q-btn{display:flex;margin-top:12px}.clb .q-b{flex:1;min-height:48px;padding:0 12px;border-radius:99px;background:#36547c;font-weight:800;font-size:15.5px;text-align:center}.clb .q-btn .q-b+.q-b{margin-left:9px}.clb .q-hell{background:#f3e6d9;color:#1f324c}
.clb .q-zi{display:grid;width:100%;grid-template-columns:46px minmax(0,1fr);grid-gap:11px;align-items:center;background:#2b4262;border-radius:15px;padding:10px 14px 11px 10px;margin-bottom:7px}.q-zi svg{width:48px;height:48px}.q-zi b{font-size:16px;font-weight:800}.q-r{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:5px}.clb .q-r small{font-weight:700;color:#e3bd74}
.q-bz{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-gap:15px 4px;align-items:start}.clb .q-bz button{text-align:center;font-weight:700;font-size:13.5px;line-height:1.25}.q-bz svg{display:block;width:84px;height:84px;margin:0 auto 2px}.clb .q-bz small{display:block;font-size:12.5px;margin-top:1px}.q-pp{display:flex;justify-content:center;margin-top:5px}.q-pp i{width:17px;height:5px;margin:0 2px;border-radius:5px;background:#182840}.q-pp .q-mb{background:#d98d55}.q-pp .q-ms{background:#dfe7ef}.q-pp .q-mg{background:#ecc164}
.q-gross{text-align:center;padding:10px 0 18px}.q-gross svg{display:block;width:170px;height:170px;margin:0 auto 6px}.q-gross p{margin:8px auto 10px;max-width:300px;color:#d5dfea}.q-gross>b{font-size:17px;font-weight:800}
.q-gr{text-align:center;padding:22px 16px 18px;border-radius:20px;background:radial-gradient(circle at 50% 20%,#345684,#1a2c45 75%);margin-bottom:10px}.q-gr strong{display:block;font-size:72px;font-weight:900;line-height:1;color:#f6dc9a;letter-spacing:-.03em}.q-gr p{margin:4px 0 0;font-size:17px;font-weight:700;color:#fff8ef}
.q-zz{display:flex;justify-content:space-between;padding:9px 2px;border-bottom:1px solid rgba(243,230,217,.14);font-weight:600;font-size:16px}.q-zz b{font-weight:900}.q-zz:last-child{border:0}
.q-ne{display:grid;grid-template-columns:76px minmax(0,1fr);grid-gap:12px;align-items:center;margin-bottom:7px}.q-ne svg{width:80px;height:80px;margin:-2px}.q-ne b{font-size:18px;font-weight:900;display:block}
.q-zwei{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-gap:10px;margin:10px 0}.q-zwei .q-ka{text-align:center;padding:13px 6px}.q-zwei b{display:block;font-size:25px;font-weight:900;line-height:1.2}
.q-zn{margin-bottom:7px}.q-zn b{display:block;font-size:17px;font-weight:800}.clb .q-ft{margin:14px 2px 0;font-size:13.5px;color:#bccadb}.q-ft b{color:#fff8ef;font-weight:700}
.q-dlg{position:fixed;top:0;right:0;bottom:0;left:0;z-index:60;display:none;flex-direction:column;background:#1f324c}.q-dlg.q-an{display:flex}.q-sc{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:18px 16px 24px;padding-top:calc(18px + env(safe-area-inset-top))}.q-in{max-width:480px;margin:0 auto;overflow-wrap:anywhere}.q-un{padding:10px 16px 12px;padding-bottom:calc(12px + env(safe-area-inset-bottom));background:#1a2b44;border-top:1px solid rgba(243,230,217,.12)}.clb .q-zu{display:block;width:100%;max-width:480px;margin:0 auto}
`;
})();
