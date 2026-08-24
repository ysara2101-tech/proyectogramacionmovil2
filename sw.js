const CACHE_NAME = 'EduNotas PWA';
const ARCHIVOS_CACHE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json'
];

// Evento 1: INSTALL - Se guarda todo en caché
self.addEventListener('install', (e) => {
  console.log('SW Instalado');
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ARCHIVOS_CACHE))
  );
});

// Evento 2: FETCH - Intercepta las peticiones
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request) // Busca si el archivo ya está guardado
      .then(respuesta => respuesta || fetch(e.request)) // Si está, lo usa. Si no, va a internet
  );
});

// Evento 3: ACTIVATE - Limpia cachés viejos
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    })
  );
});