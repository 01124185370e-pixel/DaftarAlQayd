const CACHE_NAME = 'daftar-v1';
self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('fetch', (e) => e.respondWith(fetch(e.request)));

