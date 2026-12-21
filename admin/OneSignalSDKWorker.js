// Notifications (OneSignal) + ouverture rapide de l'application
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');
const CACHE = 'abro-admin-v195';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './commande.mp3', './relance.mp3', './icon-relance.png', './icon-commande.png', './icon-commande-v5.png', './icon-info.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('abro-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // L'application elle-même (la page) : affichée tout de suite depuis le téléphone (aucune attente du réseau),
  // puis mise à jour en arrière-plan. Une nouvelle version arrive avec un nouveau service worker (nom de cache changé),
  // qui recharge l'application tout seul.
  if (e.request.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('index.html')) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const h = await c.match(e.request, {ignoreSearch: true}) || await c.match('./index.html') || await c.match('./');
      const net = fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) c.put('./index.html', r.clone()); return r; });
      if (h) { e.waitUntil(net.catch(() => {})); return h; }
      return net;
    }));
    return;
  }
  // Le reste (icônes, sons) : tout de suite depuis le téléphone, puis mise à jour en arrière-plan
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: u.pathname.endsWith('/') || u.pathname.endsWith('index.html')});
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
