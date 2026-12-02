const CACHE='da-v015';
const FILES=[
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './assets/mac-address.png',
  './assets/collision-domain.png',
  './assets/broadcast-domain.png','./assets/gateway.svg','./assets/dmz.svg','./assets/switch-learning.svg','./assets/mac-lans.svg','./assets/hub-switch-domains.svg','./assets/two-switch-router.svg'
];

self.addEventListener('install',e=>e.waitUntil(
  caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())
));

self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('da-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith(
    fetch(e.request).then(r=>{
      if(r.ok){
        const copy=r.clone();
        caches.open(CACHE).then(c=>c.put(e.request,copy));
      }
      return r;
    }).catch(async()=>
      await caches.match(e.request) || (e.request.mode==='navigate' ? await caches.match('./index.html') : Response.error())
    )
  );
});
