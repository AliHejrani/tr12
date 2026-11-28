"use strict";
// Published as sw.js at the site root. Lesson 12 used to be the app at the root and its offline worker still
// runs in browsers that opened it: this one replaces it, drops its cached files and shows the lesson list.
// Lessons in their own folders (tr12/, tr13/, ...) keep their caches. The list itself is not cached.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (e) => e.waitUntil(retire()));

async function retire() {
  const root = self.registration.scope;
  const atRoot = (url) => url.startsWith(root) && !/^tr\d+\//.test(url.slice(root.length));
  for (const name of (await caches.keys()).filter((k) => k.startsWith("tr12-"))) {
    const cache = await caches.open(name);
    for (const req of await cache.keys()) if (atRoot(req.url)) await cache.delete(req);
    if (!(await cache.keys()).length) await caches.delete(name);
  }
  await self.clients.claim();
  const pages = await self.clients.matchAll({ type: "window" });
  await self.registration.unregister();
  // not awaited: a navigation is only answered once this worker has finished activating
  pages.filter((p) => atRoot(p.url)).forEach((p) => p.navigate(p.url).catch(() => {}));
}
