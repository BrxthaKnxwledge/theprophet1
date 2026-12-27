'use strict';
const CACHE='the-prophet-1-v5';
/* Audit v59: CacheStorage is origin-wide and this origin is shared
   with sibling apps. Activation cleanup deletes ONLY this app's own
   obsolete caches (prefix allowlist), never sibling caches. */
const OWN_CACHE_PREFIXES = ['the-prophet-1-'];
const SHELL=['./','index.html','ball.png','favicon.png','icon-192.png','icon-512.png','apple-touch-icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&OWN_CACHE_PREFIXES.some(p=>k.startsWith(p))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);
 if(url.origin!==location.origin)return; /* market/record APIs never cached */
 if(!SHELL.some(u=>url.pathname.endsWith(u.replace('./','/'))||url.pathname.endsWith('/')))return;
 e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))});
