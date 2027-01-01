/* 버킷리스트 빙고: works offline. Boards stay in this browser's storage, never here. */
const V='lccb-241ae992f1',CORE=['./','./manifest.webmanifest','./taza.woff2','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./icon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lccb-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V),K=u.origin+u.pathname,hit=await c.match(K);
  const net=fetch(r).then(res=>{if(res.ok)c.put(K,res.clone());return res});
  if(!hit)return net;return Promise.race([net.catch(()=>hit),new Promise(ok=>setTimeout(()=>ok(hit),2500))])})());return}
 if(u.origin===location.origin){e.respondWith(caches.match(r).then(m=>m||fetch(r)));return}
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.open('fonts-v1').then(async c=>{const m=await c.match(r);
  const f=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>m);return m||f}))}
});
