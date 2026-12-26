const CACHE_NAME='fortune-secret-static-v138';
const PRECACHE=[
  './','./index.html','./manifest.json','./saju-engine.js','./i18n.js','./result-share-cards.js','./assets/share-card-hanji-bg.png','./images/card-bg/saju-zodiac-bg.png','./images/zodiac-today-bg.png','./images/card-bg/gunghap-bg.png','./images/compatibility-card-bg.png',
  './fonts/DoHyeon-Regular.ttf','./fonts/Jua-Regular.ttf','./fonts/NotoSansKR-Korean-Variable.woff2','./fonts/NotoSansKR-Latin-Variable.woff2','./fonts/NotoSerifKR-Korean-Variable.woff2','./fonts/NotoSerifKR-Latin-Variable.woff2',
  './icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png',
  ...['rat','ox','tiger','rabbit','dragon','snake','horse','sheep','monkey','rooster','dog','pig'].map(sign=>`./images/zodiac/${sign}.png`),
];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(PRECACHE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('fortune-secret-static-')&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy))}
    return response;
  }).catch(()=>request.mode==='navigate'?caches.match('./index.html'):Response.error())));
});
