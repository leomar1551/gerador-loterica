self.addEventListener('fetch', function(event) {
  // Este código permite que o app carregue offline após a primeira visita
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});