/* Service worker de Bio Micro
 *
 * STRATÉGIE DE MISE À JOUR (pour ne jamais avoir à réinstaller la PWA) :
 * 1. "Réseau d'abord" pour TOUS les fichiers du site : à chaque ouverture, on demande
 *    au serveur la dernière version (en contournant le cache HTTP de GitHub Pages).
 *    Le cache ne sert que si on est hors ligne ou si le réseau est trop lent.
 * 2. Quand un fichier téléchargé est différent de celui en cache, on prévient la page
 *    qui se recharge toute seule au bon moment (jamais pendant la rédaction d'une réponse).
 * 3. skipWaiting + clients.claim : si ce fichier sw.js change lui-même, la nouvelle
 *    version prend le contrôle immédiatement.
 *
 * => Après modification d'un fichier et envoi sur GitHub, le téléphone récupère
 *    la nouvelle version à la prochaine ouverture.
 *    Il n'est normalement JAMAIS nécessaire de modifier CACHE_NAME.
 */

const CACHE_NAME = 'biomicro-v1';
const STATS_CACHE = 'biomicro-stats';
const STATS_URL = './__stats.json';
const NETWORK_TIMEOUT_MS = 4000;

const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './config.js',
  './manifest.webmanifest',
  './data/parties.js',
  './data/partie1.js',
  './data/partie2.js',
  './data/partie3.js',
  './data/partie4.js',
  './data/partie5.js',
  './data/partie6.js',
  './data/molecules.js',
  './data/molecules-quotidien.js',
  './data/schemas-1.js',
  './data/schemas-2.js',
  './data/schemas-3.js',
  './data/schemas-molecules.js',
  './data/glossaire-1.js',
  './data/glossaire-2.js',
  './data/glossaire-3.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // On télécharge chaque fichier en contournant le cache HTTP.
    await Promise.all(ASSETS.map(async (url) => {
      try {
        const res = await fetch(url, { cache: 'no-cache' });
        if (res.ok) await cache.put(url, res);
      } catch (e) { /* hors ligne pendant l'installation : tant pis, on réessaiera */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((k) => k !== CACHE_NAME && k !== STATS_CACHE)
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function sameBody(a, b) {
  if (!a || !b) return false;
  try {
    const [ta, tb] = await Promise.all([a.clone().text(), b.clone().text()]);
    return ta === tb;
  } catch (e) { return true; }
}

async function notifyClients(msg) {
  const clients = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
  clients.forEach((c) => c.postMessage(msg));
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const url = new URL(request.url);
  // Clé de cache sans "?query" pour que ./ et ./index.html restent stables
  const key = request.mode === 'navigate' ? './index.html' : url.pathname;

  const isCheck = request.headers.get('X-Update-Check') === '1';
  let servedStale = false;
  const networkPromise = (async () => {
    const res = await fetch(request, { cache: 'no-cache' });
    if (res && res.ok && res.type === 'basic') {
      const old = await cache.match(key);
      await cache.put(key, res.clone());
      // On ne prévient la page que si elle affiche une ancienne version
      // (servie depuis le cache) ou si elle a explicitement demandé une vérification.
      if (old && (servedStale || isCheck) && !(await sameBody(old, res))) {
        notifyClients({ type: 'CONTENT_UPDATED', url: url.pathname });
      }
    }
    return res;
  })();

  try {
    const timeout = new Promise((resolve) => setTimeout(() => resolve('timeout'), NETWORK_TIMEOUT_MS));
    const winner = await Promise.race([networkPromise, timeout]);
    if (winner !== 'timeout') return winner;
    // Réseau trop lent : on sert le cache, la mise à jour continue en arrière-plan
    const cached = await cache.match(key);
    if (cached) { servedStale = true; networkPromise.catch(() => {}); return cached; }
    return await networkPromise;
  } catch (e) {
    const cached = await cache.match(key) || (request.mode === 'navigate' ? await cache.match('./index.html') : null);
    if (cached) return cached;
    return new Response('Hors ligne', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/__stats.json')) return;
  event.respondWith(networkFirst(req));
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

/* ---------- Notifications ---------- */

async function readStats() {
  try {
    const cache = await caches.open(STATS_CACHE);
    const res = await cache.match(STATS_URL);
    if (res) return await res.json();
  } catch (e) {}
  return null;
}

function todayStr(d = new Date()) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

async function buildReminder(fallback) {
  const s = await readStats();
  let body = (fallback && fallback.body) || "C'est l'heure de la révision quotidienne 🧠";
  if (s) {
    if (s.lastReviewDate === todayStr() && s.dueCount === 0) {
      body = "Révision du jour terminée. Pourquoi ne pas lire un nouveau chapitre ? 📚";
    } else if (s.dueCount > 0) {
      body = `${s.dueCount} carte${s.dueCount > 1 ? 's' : ''} à réviser aujourd'hui. Quelques minutes suffisent.`;
    }
    if (s.streak > 1) body += ` 🔥 Série : ${s.streak} jours`;
  }
  return {
    title: (fallback && fallback.title) || 'Bio Micro · Révision',
    options: {
      body,
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      tag: 'revision-quotidienne',
      renotify: true,
      data: { url: './#/revision' }
    }
  };
}

// Notification envoyée par le serveur (GitHub Actions, tous les jours à 20h)
self.addEventListener('push', (event) => {
  let payload = null;
  try { payload = event.data ? event.data.json() : null; } catch (e) {
    payload = { body: event.data ? event.data.text() : null };
  }
  event.waitUntil((async () => {
    const n = await buildReminder(payload);
    await self.registration.showNotification(n.title, n.options);
    await markNotified();
  })());
});

async function markNotified() {
  const cache = await caches.open(STATS_CACHE);
  await cache.put('./__notified.json', new Response(JSON.stringify({ date: todayStr() })));
}
async function alreadyNotifiedToday() {
  const cache = await caches.open(STATS_CACHE);
  const r = await cache.match('./__notified.json');
  if (!r) return false;
  try { return (await r.json()).date === todayStr(); } catch (e) { return false; }
}

// Secours (Android/Chrome uniquement, PWA installée) : synchronisation périodique.
// Moins précise que le push, mais fonctionne sans serveur.
self.addEventListener('periodicsync', (event) => {
  if (event.tag !== 'rappel-revision') return;
  event.waitUntil((async () => {
    const now = new Date();
    if (now.getHours() < 20) return;
    if (await alreadyNotifiedToday()) return;
    const s = await readStats();
    if (s && s.lastReviewDate === todayStr() && s.dueCount === 0) return;
    const n = await buildReminder();
    await self.registration.showNotification(n.title, n.options);
    await markNotified();
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || './#/revision', self.location.href).href;
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) {
      if ('focus' in c) {
        await c.focus();
        if ('navigate' in c) { try { await c.navigate(target); } catch (e) {} }
        return;
      }
    }
    await self.clients.openWindow(target);
  })());
});
