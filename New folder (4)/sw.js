// Kosovo Future Service Worker — enables PWA offline caching
const CACHE = 'kf-v2';
const CORE = [
    '/', '/index.html', '/style.css', '/script.js',
    '/fx.js', '/scroll-animations.js',
    '/about.html', '/project.html', '/events.html',
    '/startups.html', '/jobs.html', '/future.html',
    '/sign.html', '/dashboard.html'
];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)));
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(caches.keys().then(keys =>
        Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ));
    self.clients.claim();
});

// Network-first for HTML (always fresh when online), cache-first for assets.
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET') return;
    const isHTML = e.request.mode === 'navigate' || e.request.destination === 'document';

    if (isHTML) {
        e.respondWith(
            fetch(e.request).then(res => {
                const clone = res.clone();
                caches.open(CACHE).then(c => c.put(e.request, clone));
                return res;
            }).catch(() => caches.match(e.request))
        );
        return;
    }

    e.respondWith(
        caches.match(e.request).then(cached => {
            const network = fetch(e.request).then(res => {
                if (res.ok) {
                    const clone = res.clone();
                    caches.open(CACHE).then(c => c.put(e.request, clone));
                }
                return res;
            }).catch(() => cached);
            return cached || network;
        })
    );
});
