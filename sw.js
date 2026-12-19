'use strict';
const prefix='sadaqah-reader-v3:'+self.registration.scope+':';
const version=prefix+'3';
const home=new URL('index.html',self.registration.scope).href;
self.addEventListener('install', event=>event.waitUntil((async()=>{
 const cache=await caches.open(version); await cache.add(new Request(home,{cache:'reload'})); await self.skipWaiting();
})()));
self.addEventListener('activate', event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch', event=>{
 const u=new URL(event.request.url);
 if(event.request.method!=='GET'||event.request.mode!=='navigate'||(u.origin+u.pathname!==home&&u.origin+u.pathname!==self.registration.scope))return;
 event.respondWith((async()=>{
  const cache=await caches.open(version);
  try{const res=await fetch(event.request);if(res.ok){await cache.put(home,res.clone());return res;}return (await cache.match(home))||res;}
  catch{const res=await cache.match(home);return res||Response.error();}
 })());
});
