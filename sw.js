/**
 * The Wrong-Address Dabba — Service Worker
 *
 * Offline behavior:
 * - Online: Network-first for all navigation requests. Real server HTTP 200 and
 *   HTTP 404 responses pass through untouched.
 * - Offline: Valid routes served from cached 200 responses if available;
 *   unknown routes fall back to the cached /404.html wrapped in a genuine
 *   HTTP 404 Response.
 */

const CACHE_VERSION = "dabba-v1";
const CORE_ASSETS = [
  "/404.html",
  "/style.css",
  "/app.js",
  "/translations.js",
  "/audio.js",
  "/assets/favicon.svg",
  "/assets/dabba.svg",
  "/assets/bhaiya.svg",
  "/assets/mouse.svg",
  "/assets/decorations/marigold.svg",
  "/assets/decorations/receipt.svg",
  "/assets/decorations/bicycle.svg",
  "/assets/decorations/chai.svg",
  "/assets/decorations/stamp.svg"
];

const VALID_ROUTE_PATHS = new Set([
  "/",
  "/index.html",
  "/about",
  "/about/",
  "/about/index.html",
  "/projects",
  "/projects/",
  "/projects/index.html",
  "/contact",
  "/contact/",
  "/contact/index.html"
]);

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(function (cache) {
      return cache.addAll(CORE_ASSETS).then(function () {
        return Promise.allSettled(
          ["/", "/about", "/projects", "/contact"].map(function (route) {
            return cache.add(new Request(route, { cache: "reload" }));
          })
        );
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (key) {
              return key !== CACHE_VERSION;
            })
            .map(function (oldKey) {
              return caches.delete(oldKey);
            })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

function normalizeRouteKey(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

async function buildOffline404Response(cache) {
  const cached404 = await cache.match("/404.html");
  if (!cached404) {
    return new Response("404: This dabba went to the wrong address.", {
      status: 404,
      statusText: "Not Found",
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
  const html = await cached404.text();
  return new Response(html, {
    status: 404,
    statusText: "Not Found",
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Dabba-Offline-Fallback": "true"
    }
  });
}

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      (async function () {
        const cache = await caches.open(CACHE_VERSION);
        try {
          const networkResponse = await fetch(req);
          if (networkResponse.ok && VALID_ROUTE_PATHS.has(url.pathname)) {
            cache.put(normalizeRouteKey(url.pathname), networkResponse.clone());
          }
          return networkResponse;
        } catch (_networkErr) {
          if (VALID_ROUTE_PATHS.has(url.pathname)) {
            const cachedPage =
              (await cache.match(url.pathname)) ||
              (await cache.match(normalizeRouteKey(url.pathname)));
            if (cachedPage) {
              return cachedPage;
            }
          }
          return buildOffline404Response(cache);
        }
      })()
    );
    return;
  }

  // Same-origin static assets: network-first, fall back to cache
  event.respondWith(
    (async function () {
      const cache = await caches.open(CACHE_VERSION);
      try {
        const networkResponse = await fetch(req);
        if (networkResponse.ok) {
          cache.put(req, networkResponse.clone());
        }
        return networkResponse;
      } catch (_err) {
        const cached = await cache.match(req);
        if (cached) return cached;
        return new Response("", { status: 404, statusText: "Not Found" });
      }
    })()
  );
});
