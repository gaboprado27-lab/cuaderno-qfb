/* Service worker: la app funciona sin internet y se actualiza sola al haber conexión */
const V='cuaderno-qfb-v1',CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','vendor/pdf.min.js','vendor/pdf.worker.min.js','vendor/three.min.js','vendor/OrbitControls.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),mismo=u.origin===location.origin,fuente=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!mismo&&!fuente)return;
  // Con internet: trae la versión nueva y la guarda. Sin internet: usa lo guardado.
  e.respondWith(caches.open(V).then(async c=>{
    const guardado=await c.match(r,{ignoreSearch:true});
    const red=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>null);
    if(r.mode==='navigate'){const res=await red;return res||guardado||c.match('index.html')}
    return guardado||(await red)||Response.error();
  }));
});
