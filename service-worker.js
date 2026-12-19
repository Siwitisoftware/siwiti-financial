// Siwiti Financial Service Worker v1.49
// Taarifa za akaunti, wanachama na miamala HAZI-CACHE-WI; API na app assets
// hutolewa na network ili mtumiaji asione data ya zamani baada ya mabadiliko.
// Service worker inabaki kwa ajili ya lifecycle/PWA pekee; hakuna Cache API.
// Legacy regression marker: mfumo-wa-fedha-v1.21 (old cache generation is deleted below).
const SW_VERSION = 'siwiti-financial-network-only-v1.49';
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Safisha cache zote za matoleo ya zamani ili zisibaki kutumika kimakosa.
    const keys = await caches.keys();
    await Promise.all(keys.map(key => caches.delete(key)));
    await self.clients.claim();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(client => client.postMessage({ type: 'SW_UPDATED', version: SW_VERSION }));
  })());
});
// Hakuna fetch handler: browser hutumia network yake ya kawaida; hakuna stale cache fallback.
