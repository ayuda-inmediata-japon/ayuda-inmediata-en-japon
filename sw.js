const CACHE_NAME = "ayuda-japon-v159";

const CORE_FILES = [
  "./",
  "./index.html",
  "./Img/carrusel/portada-nara-limpia.webp",
  "./Img/carrusel/portada-fuji-limpia.webp",
  "./Img/carrusel/portada-onsen-limpia.webp",
  "./Img/carrusel/portada-konbini-limpia.webp",
  "./Img/carrusel/portada-ine-limpia.webp",
  "./navegacion-unificada.js?v=159",
  "./ayuda-idioma.html",
  "./compartir-guia.js?v=153",
  "./tarjetas-uniformes.css?v=134",
  "./tarjetas-uniformes.js?v=122",
  "./consultar-pension-japon.html",
  "./estudiar-japon-gogo-nihon.html",
  "./styles.css?v=20261231-contraste-121",
  "./app.js?v=20261231-sin-duplicados-153",
  "./smart-search.js?v=20261231-idioma-152",
  "./search-index.json?v=20261231-idioma-152",
  "./vida-tramites.html",
  "./manifest.json",
  "./turismo.html",
  "./japones.html",
  "./curso-japones-principiantes.html",
  "./videoteca.html",
  "./cuadernillo-japones-01.html",
  "./ingles.html",
  "./apoyo.html",
  "./comentarios.html",
  "./Img/hero.jpg",
  "./Img/tokio-original-2026.webp",
  "./Img/banner-portada-2026.webp",
  "./reservas.html",
  "./planifica.html",
  "./tax-free.html",
  "./nuestro-compromiso.html",
  "./noticias.html",
  "./noticias-feed.js?v=20261207-residentes",
  "./descubre-japon.html",
  "./trabajo.html"
];

// Instala el nuevo Service Worker.
// Si algún archivo opcional no existe, la instalación no se bloquea.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_FILES.map((url) => cache.add(url))
      );
    })
  );

  self.skipWaiting();
});

// Elimina cachés antiguas y activa inmediatamente la nueva versión.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith("ayuda-japon-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

// Solo procesa solicitudes GET del mismo sitio.
self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  // La reproducción de MP3 requiere que los rangos HTTP lleguen al servidor.
  if (url.pathname.endsWith('/audio/paseo-tranquilo.mp3')) return;

  // Para páginas HTML: primero intenta obtener la versión más reciente.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (!response.ok) return response;
          const copy = response.clone();

          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, copy);
          });

          return response;
        })
        .catch(async () => {
          return (
            (await caches.match(request)) ||
            (await caches.match("./index.html"))
          );
        })
    );

    return;
  }

  // Para CSS, JavaScript, imágenes y otros recursos:
  // muestra rápido la copia guardada y actualiza en segundo plano.
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const networkRequest = fetch(request)
        .then((networkResponse) => {
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            networkResponse.type === "basic"
          ) {
            const copy = networkResponse.clone();

            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, copy);
            });
          }

          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || networkRequest;
    })
  );
});
