const CACHE_NAME = 'weatherchallenge-v2';

// Installazione
self.addEventListener('install', (event) => {
    self.skipWaiting();
    console.log('Service Worker installato');
});

// Attivazione
self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
    console.log('Service Worker attivato');
});

// Fetch (cache first per risorse statiche)
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});

// Ricezione notifica push
self.addEventListener('push', (event) => {
    const data = event.data ? event.data.json() : {
        title: 'WeatherChallenge ⛅',
        body: 'Hai una nuova notifica!'
    };

    event.waitUntil(
        self.registration.showNotification(data.title, {
            body: data.body,
            icon: '/dashboard/assets/img/icon-192.png',
            badge: '/dashboard/assets/img/icon-192.png',
            data: data.url ?? null
        })
    );
});

// Click sulla notifica
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(
        clients.openWindow(event.notification.data ?? '/dashboard/index.php')
    );
});