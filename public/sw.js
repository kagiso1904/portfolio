const CACHE='apex-v3.0.4';
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/','/index.html','/favicon.svg','/manifest.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('apex-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/')||r.headers.has('range'))return;
 if(r.mode!=='navigate'&&!u.pathname.startsWith('/assets/'))return;
 event.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(r);if(res.ok&&res.type==='basic')await c.put(r.mode==='navigate'?'/index.html':r,res.clone());return res}catch{return (await c.match(r.mode==='navigate'?'/index.html':r))||Response.error()}})());
});
