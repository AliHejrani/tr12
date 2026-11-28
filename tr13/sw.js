"use strict";
// __PREFIX__, __VERSION__ and __FILES__ are filled in by scripts/build_pwa.py. Everything is precached: the app works offline.
const PREFIX = "tr13-"; // lessons share one origin, so each only touches its own caches
const CACHE = PREFIX + "32ade8c3cd52";
const FILES = ["./", "app.js", "audio/001.fa.mp3", "audio/001.tr.mp3", "audio/002.fa.mp3", "audio/002.tr.mp3", "audio/003.fa.mp3", "audio/003.tr.mp3", "audio/004.fa.mp3", "audio/004.tr.mp3", "audio/005.fa.mp3", "audio/005.tr.mp3", "audio/006.fa.mp3", "audio/006.tr.mp3", "audio/007.fa.mp3", "audio/007.tr.mp3", "audio/008.fa.mp3", "audio/008.tr.mp3", "audio/009.fa.mp3", "audio/009.tr.mp3", "audio/010.fa.mp3", "audio/010.tr.mp3", "audio/011.fa.mp3", "audio/011.tr.mp3", "audio/012.fa.mp3", "audio/012.tr.mp3", "audio/013.fa.mp3", "audio/013.tr.mp3", "audio/014.fa.mp3", "audio/014.tr.mp3", "audio/015a.fa.mp3", "audio/015a.tr.mp3", "audio/015b.fa.mp3", "audio/015b.tr.mp3", "audio/016a.fa.mp3", "audio/016a.tr.mp3", "audio/016b.fa.mp3", "audio/016b.tr.mp3", "audio/017a.fa.mp3", "audio/017a.tr.mp3", "audio/017b.fa.mp3", "audio/017b.tr.mp3", "audio/018a.fa.mp3", "audio/018a.tr.mp3", "audio/018b.fa.mp3", "audio/018b.tr.mp3", "audio/019a.fa.mp3", "audio/019a.tr.mp3", "audio/019b.fa.mp3", "audio/019b.tr.mp3", "audio/020a.fa.mp3", "audio/020a.tr.mp3", "audio/020b.fa.mp3", "audio/020b.tr.mp3", "audio/021.fa.mp3", "audio/021.tr.mp3", "audio/022.fa.mp3", "audio/022.tr.mp3", "audio/023.fa.mp3", "audio/023.tr.mp3", "audio/024a.fa.mp3", "audio/024a.tr.mp3", "audio/024b.fa.mp3", "audio/024b.tr.mp3", "audio/025a.fa.mp3", "audio/025a.tr.mp3", "audio/025b.fa.mp3", "audio/025b.tr.mp3", "audio/026.fa.mp3", "audio/026.tr.mp3", "audio/027a.fa.mp3", "audio/027a.tr.mp3", "audio/027b.fa.mp3", "audio/027b.tr.mp3", "audio/028a.fa.mp3", "audio/028a.tr.mp3", "audio/028b.fa.mp3", "audio/028b.tr.mp3", "audio/029.fa.mp3", "audio/029.tr.mp3", "audio/030.fa.mp3", "audio/030.tr.mp3", "audio/031.fa.mp3", "audio/031.tr.mp3", "audio/032a.fa.mp3", "audio/032a.tr.mp3", "audio/032b.fa.mp3", "audio/032b.tr.mp3", "audio/033a.fa.mp3", "audio/033a.tr.mp3", "audio/033b.fa.mp3", "audio/033b.tr.mp3", "audio/034a.fa.mp3", "audio/034a.tr.mp3", "audio/034b.fa.mp3", "audio/034b.tr.mp3", "audio/035a.fa.mp3", "audio/035a.tr.mp3", "audio/035b.fa.mp3", "audio/035b.tr.mp3", "audio/035c.fa.mp3", "audio/035c.tr.mp3", "audio/036.fa.mp3", "audio/036.tr.mp3", "audio/037.fa.mp3", "audio/037.tr.mp3", "audio/038.fa.mp3", "audio/038.tr.mp3", "audio/039.fa.mp3", "audio/039.tr.mp3", "audio/040.fa.mp3", "audio/040.tr.mp3", "audio/041.fa.mp3", "audio/041.tr.mp3", "audio/042.fa.mp3", "audio/042.tr.mp3", "audio/043.fa.mp3", "audio/043.tr.mp3", "audio/044.fa.mp3", "audio/044.tr.mp3", "audio/045.fa.mp3", "audio/045.tr.mp3", "audio/046.fa.mp3", "audio/046.tr.mp3", "audio/047.fa.mp3", "audio/047.tr.mp3", "audio/048.fa.mp3", "audio/048.tr.mp3", "audio/049.fa.mp3", "audio/049.tr.mp3", "audio/050.fa.mp3", "audio/050.tr.mp3", "audio/051.fa.mp3", "audio/051.tr.mp3", "audio/052.fa.mp3", "audio/052.tr.mp3", "audio/053.fa.mp3", "audio/053.tr.mp3", "audio/054.fa.mp3", "audio/054.tr.mp3", "audio/055.fa.mp3", "audio/055.tr.mp3", "audio/056a.fa.mp3", "audio/056a.tr.mp3", "audio/056b.fa.mp3", "audio/056b.tr.mp3", "audio/057.fa.mp3", "audio/057.tr.mp3", "audio/058.fa.mp3", "audio/058.tr.mp3", "audio/059.fa.mp3", "audio/059.tr.mp3", "audio/060.fa.mp3", "audio/060.tr.mp3", "audio/061.fa.mp3", "audio/061.tr.mp3", "audio/062.fa.mp3", "audio/062.tr.mp3", "audio/063.fa.mp3", "audio/063.tr.mp3", "audio/064.fa.mp3", "audio/064.tr.mp3", "audio/065.fa.mp3", "audio/065.tr.mp3", "audio/066.fa.mp3", "audio/066.tr.mp3", "audio/067.fa.mp3", "audio/067.tr.mp3", "audio/068.fa.mp3", "audio/068.tr.mp3", "audio/069a.fa.mp3", "audio/069a.tr.mp3", "audio/069b.fa.mp3", "audio/069b.tr.mp3", "audio/069c.fa.mp3", "audio/069c.tr.mp3", "audio/069d.fa.mp3", "audio/069d.tr.mp3", "audio/069e.fa.mp3", "audio/069e.tr.mp3", "audio/069f.fa.mp3", "audio/069f.tr.mp3", "audio/070a.fa.mp3", "audio/070a.tr.mp3", "audio/070b.fa.mp3", "audio/070b.tr.mp3", "audio/071a.fa.mp3", "audio/071a.tr.mp3", "audio/071b.fa.mp3", "audio/071b.tr.mp3", "audio/072.fa.mp3", "audio/072.tr.mp3", "audio/073.fa.mp3", "audio/073.tr.mp3", "audio/074.fa.mp3", "audio/074.tr.mp3", "audio/075.fa.mp3", "audio/075.tr.mp3", "audio/076.fa.mp3", "audio/076.tr.mp3", "audio/077.fa.mp3", "audio/077.tr.mp3", "audio/078.fa.mp3", "audio/078.tr.mp3", "audio/079.fa.mp3", "audio/079.tr.mp3", "audio/AT.fa.mp3", "audio/AT.tr.mp3", "audio/K01.tr.mp3", "audio/K02.tr.mp3", "audio/K03.tr.mp3", "audio/K04.tr.mp3", "audio/K05.tr.mp3", "audio/K06.tr.mp3", "audio/K07.tr.mp3", "audio/K08.tr.mp3", "audio/K09.tr.mp3", "audio/K10.tr.mp3", "audio/R1-01.fa.mp3", "audio/R1-01.tr.mp3", "audio/R1-02.fa.mp3", "audio/R1-02.tr.mp3", "audio/R1-03a.fa.mp3", "audio/R1-03a.tr.mp3", "audio/R1-03b.fa.mp3", "audio/R1-03b.tr.mp3", "audio/R1-04.fa.mp3", "audio/R1-04.tr.mp3", "audio/R1-05a.fa.mp3", "audio/R1-05a.tr.mp3", "audio/R1-05b.fa.mp3", "audio/R1-05b.tr.mp3", "audio/R1-06.fa.mp3", "audio/R1-06.tr.mp3", "audio/R1-07.fa.mp3", "audio/R1-07.tr.mp3", "audio/R1-08.fa.mp3", "audio/R1-08.tr.mp3", "audio/R1-09.fa.mp3", "audio/R1-09.tr.mp3", "audio/R1-10.fa.mp3", "audio/R1-10.tr.mp3", "audio/R1-11.fa.mp3", "audio/R1-11.tr.mp3", "audio/R1-12.fa.mp3", "audio/R1-12.tr.mp3", "audio/R1-13.fa.mp3", "audio/R1-13.tr.mp3", "audio/R1-14.fa.mp3", "audio/R1-14.tr.mp3", "audio/R1-15.fa.mp3", "audio/R1-15.tr.mp3", "audio/R1-16.fa.mp3", "audio/R1-16.tr.mp3", "audio/R1-17.fa.mp3", "audio/R1-17.tr.mp3", "audio/R1-18.fa.mp3", "audio/R1-18.tr.mp3", "audio/R1-19.fa.mp3", "audio/R1-19.tr.mp3", "audio/R1-20a.fa.mp3", "audio/R1-20a.tr.mp3", "audio/R1-20b.fa.mp3", "audio/R1-20b.tr.mp3", "audio/R1-21.fa.mp3", "audio/R1-21.tr.mp3", "audio/R1-22.fa.mp3", "audio/R1-22.tr.mp3", "audio/R1-23.fa.mp3", "audio/R1-23.tr.mp3", "audio/R1-24.fa.mp3", "audio/R1-24.tr.mp3", "audio/R1-25.fa.mp3", "audio/R1-25.tr.mp3", "audio/R1-26a.fa.mp3", "audio/R1-26a.tr.mp3", "audio/R1-26b.fa.mp3", "audio/R1-26b.tr.mp3", "data.js", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "style.css"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Media elements ask for byte ranges; answer them from the cached full response.
async function respond(req) {
  const hit = await (await caches.open(CACHE)).match(req.url, { ignoreSearch: true });
  if (!hit) return fetch(req);
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get("range") || "");
  if (!range) return hit;
  const buf = await hit.arrayBuffer();
  const start = Number(range[1]);
  const end = range[2] ? Math.min(Number(range[2]), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": hit.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": `bytes ${start}-${end}/${buf.byteLength}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

self.addEventListener("fetch", (e) => {
  if (e.request.method === "GET") e.respondWith(respond(e.request));
});
