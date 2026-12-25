// Hält das Spiel offline spielbereit. Netz zuerst, nach 3 Sekunden aus dem Speicher.
const C='filmriss-1',F=['./','schriften/londrina-solid-latin-900-normal.woff2','schriften/schibsted-grotesk-latin-500-normal.woff2','schriften/schibsted-grotesk-latin-700-normal.woff2','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('filmriss-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const netz=fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r.url.split(/[?#]/)[0],y))}return x});netz.catch(()=>{});
 const alt=()=>caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?c.match('./'):undefined)));
 e.respondWith(Promise.race([netz,new Promise((_,j)=>setTimeout(j,3000))]).catch(()=>alt().then(x=>x||netz)))});
