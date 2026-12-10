/* Simply Sport Science GCSE PE: offline support. Only touches this site's own GCSE pages and the shared files they use.
   Everything is network-first, so students always get the newest version when they are online. The saved copy is only used offline or on a very slow connection. */
var VER = "sss-gcse-8390ad5263";
var CORE = ["favicon-32x32.png", "gcse-board.js", "gcse-checklist.html", "gcse-command-trainer.html", "gcse-journey-1-skeletal-system.html", "gcse-journey-10-engagement-patterns.html", "gcse-journey-11-commercialisation.html", "gcse-journey-12-ethics-and-drugs.html", "gcse-journey-13-health-and-wellbeing.html", "gcse-journey-14-diet-and-nutrition.html", "gcse-journey-15-use-of-data.html", "gcse-journey-2-muscular-system.html", "gcse-journey-3-cardiorespiratory.html", "gcse-journey-4-movement-analysis.html", "gcse-journey-5-fitness-testing.html", "gcse-journey-6-training.html", "gcse-journey-7-optimising-training.html", "gcse-journey-8-skill-and-goals.html", "gcse-journey-9-guidance-and-mental-prep.html", "gcse-journey.css", "gcse-journey.js", "gcse-label-it.html", "gcse-logo.png", "gcse-manifest.webmanifest", "gcse-mock.html", "gcse-pe-data.js", "gcse-pe-journey.html", "gcse-pe.css", "gcse-prefs.js", "gcse-questions.json", "gcse-revise.html", "gcse-sheet-1-the-skeletal-system.html", "gcse-sheet-10-engagement-patterns-of-different-social.html", "gcse-sheet-11-commercialisation-of-physical-activity-a.html", "gcse-sheet-12-ethical-and-socio-cultural-issues-ethics.html", "gcse-sheet-13-health-fitness-and-well-being.html", "gcse-sheet-14-diet-nutrition-and-hydration.html", "gcse-sheet-15-use-of-data.html", "gcse-sheet-2-the-muscular-system.html", "gcse-sheet-3-the-cardio-respiratory-system-and-aerobi.html", "gcse-sheet-4-movement-analysis-levers-planes-and-axes.html", "gcse-sheet-5-health-fitness-and-fitness-testing.html", "gcse-sheet-6-principles-and-methods-of-training.html", "gcse-sheet-7-optimising-training-injury-prevention-wa.html", "gcse-sheet-8-skill-classification-and-goal-setting.html", "gcse-sheet-9-guidance-feedback-and-mental-preparation.html", "gcse-tools.css", "gcse-tools.html", "gcse-tools.js", "nav-menu.js", "site-nav.css", "sss-icon.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VER).then(function (c) {
    return Promise.all(CORE.map(function (u) { return c.add(new Request(u, { cache: "reload" })).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("sss-gcse-") === 0 && k !== VER; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function mine(url) {
  if (url.origin !== self.location.origin) return false;
  var f = url.pathname.replace(/^.*\//, "");
  return /^gcse/.test(f) || url.pathname.indexOf("/terms/") >= 0 || CORE.indexOf(f) >= 0;
}
function offlinePage() {
  return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title>' +
    '<body style="font:18px/1.5 system-ui,sans-serif;background:#0E0A24;color:#fff;padding:32px;max-width:560px;margin:auto"><h1>You are offline</h1>' +
    '<p>This page has not been saved on this device yet. Open it once while you are online and it will work offline next time.</p>' +
    '<p><a style="color:#5EEAD4" href="gcse-pe-journey.html">Go to the learning journey</a></p></body>', { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET") return;
  var url = new URL(r.url);
  if (!mine(url)) return;
  var isPage = r.mode === "navigate" || /\.html$/.test(url.pathname) || url.pathname.slice(-1) === "/";
  e.respondWith(new Promise(function (resolve) {
    var settled = false;
    function fromCache() {
      caches.match(r, { ignoreSearch: true }).then(function (m) { resolve(m || (isPage ? offlinePage() : Response.error())); });
    }
    var timer = setTimeout(function () { if (!settled) { settled = true; fromCache(); } }, 5000);
    fetch(r).then(function (res) {
      if (settled) { if (res && res.ok) { var c0 = res.clone(); caches.open(VER).then(function (c) { c.put(r, c0); }); } return; }
      settled = true; clearTimeout(timer);
      if (res && res.ok) { var cp = res.clone(); caches.open(VER).then(function (c) { c.put(r, cp); }); }
      resolve(res);
    }).catch(function () { if (!settled) { settled = true; clearTimeout(timer); fromCache(); } });
  }));
});
