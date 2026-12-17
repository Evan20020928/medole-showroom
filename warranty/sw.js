/* 已搬家到 https://medole-tc.github.io/ ：清掉舊快取並解除註冊 */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())await caches.delete(k);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:'window'}))try{c.navigate(c.url);}catch(_){}
})()));
