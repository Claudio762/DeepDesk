const CACHE_NAME = 'deepdesk-v1';

const STATIC_FILES = [
    '/',
    '/manifest.webmanifest',
    '/favicon.svg',
    '/icon.svg'
];

self.addEventListener('install', (event) => {

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                return cache.addAll(STATIC_FILES);
            })
            .then(() => {
                return self.skipWaiting();
            })
    );

});

self.addEventListener('activate', (event) => {

    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {

                return Promise.all(
                    cacheNames.map((cacheName) => {

                        if (cacheName !== CACHE_NAME) {
                            return caches.delete(cacheName);
                        }

                    })
                );

            })
            .then(() => {
                return self.clients.claim();
            })
    );

});

self.addEventListener('fetch', (event) => {

    const request = event.request;

    if (request.method !== 'GET') {
        return;
    }

    const url = new URL(request.url);

    if (url.origin !== self.location.origin) {
        return;
    }

    event.respondWith(

        fetch(request)
            .then((response) => {
                if (response.ok) {

                    const responseClone = response.clone();

                    caches.open(CACHE_NAME)
                        .then((cache) => {
                            cache.put(request, responseClone);
                        });
                }
                return response;
            })
            .catch(() => {
                return caches.match(request);

            })

    );

});
