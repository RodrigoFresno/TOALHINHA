const CACHE='toalhinha-falando-v2';
const FILES=["./", "index.html", "assets-resolver.js", "icon.svg", "apple-touch-icon.svg", "assets-0.js", "assets-1.js", "assets-2.js", "assets-3.js", "assets-4.js", "assets-5.js", "assets-6.js", "assets-7.js", "assets-8.js", "assets-9.js", "assets-10.js", "assets-11.js", "assets-12.js", "assets-13.js", "assets-14.js", "assets-15.js", "assets-16.js", "assets-17.js", "assets-18.js", "assets-19.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(new URL(e.request.url).pathname.endsWith('.mp3'))return; /* som fora do cache */
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    if(hit)return hit;
    const res=await fetch(e.request);
    if(res.ok)c.put(e.request,res.clone());
    return res;
  }));
});
