/* 本科升学规划台（手机版） —— PWA 离线缓存
 * 仅缓存本站静态资源；进度数据只保存在浏览器 localStorage，不经过网络。
 */
const CACHE_NAME = "undergrad-mobile-v1";
const APP_BASE = self.location.href;
const INDEX_URL = new URL("index.html", APP_BASE).href;
const PRECACHE_URLS = [
  "index.html",
  "manifest.json",
  "assets/styles.css?v=8",
  "assets/plan-data.js?v=8",
  "assets/app.js?v=8",
  "assets/favicon.svg",
  "assets/icons/apple-touch-icon.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/maskable-512.png"
].map((relativePath) => new URL(relativePath, APP_BASE).href);

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(PRECACHE_URLS);
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && /^[a-z0-9-]+-(?:planner|mobile)-v\d+$/i.test(key))
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith(handleRequest(request));
});

async function handleRequest(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      await cache.put(request, networkResponse.clone());
      if (request.mode === "navigate") {
        await cache.put(INDEX_URL, networkResponse.clone());
      }
    }
    return networkResponse;
  } catch (error) {
    if (request.mode === "navigate") {
      const fallback = (await cache.match(INDEX_URL)) || (await cache.match(request, { ignoreSearch: true }));
      if (fallback) return fallback;
    } else {
      const cached = await cache.match(request, { ignoreSearch: true });
      if (cached) return cached;
    }
    return new Response("离线状态下暂无可用的资源", {
      status: 504,
      statusText: "Offline",
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
}
