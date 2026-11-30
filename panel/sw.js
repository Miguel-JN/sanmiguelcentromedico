// Service worker mínimo: hace que el panel se pueda instalar como app. No guarda datos de pacientes.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => new Response('<meta charset="utf-8"><body style="font-family:sans-serif;background:#04121a;color:#e9f5f5;display:grid;place-items:center;height:100vh;text-align:center"><div><h2>Sin conexión</h2><p>Revise su internet y vuelva a abrir San Miguel.</p></div></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
  }
});
