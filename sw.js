'use strict';
const CACHE='zk-smart-tools-shell-v4.5-login';
const SHELL=['/','/index.html','/logo.svg','/manifest.webmanifest','/zk-logo-hd-192.png','/zk-logo-hd-512.png','/zk-logo-hd-maskable.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('zk-smart-tools-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==self.location.origin)return;
 if(u.pathname==='/management.html'){event.respondWith(fetch(req,{cache:'no-store'}).catch(()=>new Response('Connect to the internet to sign in to the Executive Suite.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}})));return;}
 if(req.mode==='navigate'&&(u.pathname==='/'||u.pathname==='/index.html')){
  event.respondWith((async()=>{try{const response=await fetch(req,{cache:'no-cache'});if(response.ok){const cache=await caches.open(CACHE);await cache.put('/index.html',response.clone());}return response;}catch(e){return (await caches.match('/index.html'))||(await caches.match('/'))||new Response('Connect to the internet to open ZK Smart Tools.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());return;
 }
 if(SHELL.includes(u.pathname)){event.respondWith((async()=>{try{const response=await fetch(req);if(response.ok){const cache=await caches.open(CACHE);await cache.put(u.pathname,response.clone());}return response;}catch(e){return (await caches.match(u.pathname))||Response.error();}})());}
});
