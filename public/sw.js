const VERSION = 'ventura-1'
const NUCLEO = VERSION
const RUNTIME = `${VERSION}-runtime`

const PRECACHE = [
  '/',
  '/manifest.webmanifest',
  '/img/ventura/favicon.png',
  '/img/ventura/icon-192.png',
  '/img/ventura/icon-512.png',
  '/img/ventura/icon-maskable-512.png',
  '/img/ventura/hero.jpg',
  '/img/ventura/logo-badge.png',
  '/img/ventura/logo-color.png',
  '/fonts/heebo-latin.woff2',
  '/fonts/open-sans-latin.woff2',
  '/fonts/montserrat-latin.woff2',
]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(NUCLEO).then((c) => c.addAll(PRECACHE).catch(() => {})))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const claves = await caches.keys()
      await Promise.all(
        claves
          .filter((k) => k.startsWith('ventura-') && k !== NUCLEO && k !== RUNTIME)
          .map((k) => caches.delete(k)),
      )
      await self.clients.claim()
    })(),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== location.origin) return

  // Navegación: red primero, fallback a la copia precacheada/última vista.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copia = res.clone()
          caches.open(NUCLEO).then((c) => c.put('/__navegacion__', copia))
          return res
        })
        .catch(() => caches.match('/__navegacion__').then((c) => c || caches.match('/'))),
    )
    return
  }

  // Assets estáticos: cache-first + caché en runtime.
  event.respondWith(
    caches.match(req).then((enCache) => {
      if (enCache) return enCache
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copia = res.clone()
          caches.open(RUNTIME).then((c) => c.put(req, copia))
        }
        return res
      })
    }),
  )
})
