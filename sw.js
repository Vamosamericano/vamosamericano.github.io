const C='vamos-americano-34-0',F=['./','index.html','club.js','manifest.webmanifest','icon-192.png','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Erst Netz (neueste Version), ohne Internet oder nach 3 Sekunden aus dem Speicher
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const net=fetch(r.url,{cache:'no-cache',credentials:'same-origin',redirect:r.redirect}).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r.url.split('?')[0],y))}return x});
  const old=()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('./'):undefined));
  e.respondWith(Promise.race([net,new Promise((_,j)=>setTimeout(j,3000))]).catch(()=>old().then(x=>x||net)))});
