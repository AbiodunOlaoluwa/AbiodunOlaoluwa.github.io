/* Rentyx Web Push service worker. Payload shape is set by lib/push.ts and
   services/worker/src/push.ts: { title, body, url?, tag? }. */

// Only this public, data-free recovery shell is cached. Business records live
// in the bounded, identity-scoped IndexedDB store, never the HTTP cache.
importScripts("/offline/manifest.js");
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(self.FIELD_CACHE).then(cache => cache.addAll(self.FIELD_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith("rentyx-field-") && key !== self.FIELD_CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});

// Only document navigations get an offline fallback. Never cache authenticated
// HTML, API responses or messages, and never queue/replay a send request.
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method === "GET" && url.origin === self.location.origin && self.FIELD_ASSETS.includes(url.pathname)) {
    event.respondWith(caches.open(self.FIELD_CACHE).then(async cache => (await cache.match(url.pathname)) || fetch(request)));
    return;
  }
  if (request.method !== "GET" || request.mode !== "navigate" || url.origin !== self.location.origin) return;
  if (!["/", "/open", "/select-portal", "/help", "/sign-up", "/forgot-password", "/reset-password", "/restore-account", "/verify-email", "/j", "/inventory", "/payment", "/login", "/manager", "/tenant", "/landlord", "/provider", "/admin", "/outreach"].some(path => url.pathname === path || url.pathname.startsWith(path + "/"))) return;
  event.respondWith(fetch(request).then(response => {
    if (response.status >= 500) throw new Error("Workspace unavailable");
    return response;
  }).catch(async () => {
    const saved = await caches.match("/offline.html");
    if (saved) return saved;
    return new Response(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>You're offline · Rentyx</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;min-height:100dvh;background:#f3f2ee;color:#26292c;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}main{max-width:1160px;min-height:100vh;min-height:100dvh;margin:auto;padding:40px;display:flex;flex-direction:column}.brand{font-size:29px;font-weight:750;letter-spacing:-1.8px}.scene{flex:1;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:60px;padding:64px 0}.label{display:flex;align-items:center;gap:9px;margin:0 0 25px;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#747870}.dot{width:7px;height:7px;border-radius:50%;background:#ab9469}h1{margin:0;font-size:clamp(40px,5.2vw,64px);line-height:1.06;letter-spacing:-.055em;font-weight:550}h1 span{color:#81867c}.description{margin:25px 0 28px;max-width:330px;font-size:16px;line-height:1.7;color:#747970}.retry{display:inline-flex;gap:27px;align-items:center;justify-content:space-between;min-height:48px;padding:12px 20px;border-radius:8px;background:#7c3aed;color:white;text-decoration:none;font-size:14px;font-weight:600}.retry:focus-visible{outline:3px solid #9c78d6;outline-offset:5px}.note{max-width:320px;font-size:12px;line-height:1.7;color:#878b83;margin:24px 0 0}.art{position:relative;aspect-ratio:1;display:grid;place-items:center}.art:before{content:"";position:absolute;inset:8%;border:1px solid #dfe0d7;border-radius:50%}.art:after{content:"";position:absolute;inset:22%;border:1px dashed #d5d8ce;border-radius:50%}.drawing{width:100%;position:relative;z-index:1}.caption{position:absolute;bottom:0;left:0;right:0;text-align:center;color:#92998a;font-size:10px;letter-spacing:.14em;text-transform:uppercase}footer{display:flex;justify-content:space-between;gap:20px;padding-top:24px;border-top:1px solid #dddeda;color:#8b8f87;font-size:11px}footer p{margin:0}@media(hover:hover){.retry:hover{background:#6d28d9}}@media(max-width:680px){main{padding:28px 24px}.scene{grid-template-columns:1fr;gap:25px;padding:35px 0 42px}.art{grid-row:1;max-width:270px;width:100%;margin:auto}.content{max-width:360px;margin:auto;width:100%}h1{font-size:44px}.description{font-size:15px}.label{margin-bottom:16px}.note{margin-top:20px}footer{font-size:10px}}@media(max-height:550px) and (min-width:681px){.scene{padding:30px 0}.art{max-width:290px}h1{font-size:40px}}
</style></head>
<body><main><header class="brand" aria-label="Rentyx">rentyx<svg data-rentyx-wordmark-dot="" width=".18em" height=".18em" viewBox="0 0 1 1" aria-hidden="true" style="display:inline-block;vertical-align:baseline;margin-left:.045em"><rect width="1" height="1" fill="#7c3aed"/></svg></header><section class="scene" aria-labelledby="offline-title"><div class="content"><p class="label"><span class="dot" aria-hidden="true"></span>You're offline</p><h1 id="offline-title">A little<br /><span>out of reach.</span></h1><p class="description">Your workspace needs a connection. Reconnect to the internet, then try this page again.</p><a class="retry" href="">Try again <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></a><p class="note">Recent changes may not have reached the server. Check them once you're back online.</p></div><div class="art" aria-hidden="true"><svg class="drawing" viewBox="0 0 440 400" fill="none"><path d="M30 217h99m36 0h15m78 0h18m34 0h100" stroke="#bfc4b7" stroke-width="1.5" stroke-dasharray="4 7"/><rect x="59" y="164" width="84" height="106" rx="8" fill="#f3f2ee" stroke="#8e9982" stroke-width="1.5"/><path d="m73 199 28-23 28 23v46H73zm20 46v-26h16v26" stroke="#8e9982" stroke-width="1.5"/><rect x="297" y="164" width="84" height="106" rx="8" fill="#f3f2ee" stroke="#8e9982" stroke-width="1.5"/><path d="M312 190h54m-54 12h54m-54 12h32m-32 25h14m8 0h14" stroke="#8e9982" stroke-width="1.5"/><circle cx="220" cy="217" r="31" fill="#ece9e1" stroke="#d4cbbb"/><path d="m208 207 24 20m-27-22 30 24m-32-15a28 28 0 0 1 8-4m8-1a28 28 0 0 1 18 6m-30 8a19 19 0 0 1 10-4m8 1 6 3m-10 7h.01" stroke="#a18a65" stroke-width="1.5" stroke-linecap="round"/><path d="M154 118h28m-14-14v28M285 292h16m-8-8v16" stroke="#c6cabf"/><circle cx="304" cy="105" r="3" fill="#b9c4ad"/><circle cx="109" cy="313" r="3" fill="#b9c4ad"/></svg><p class="caption">We'll meet you back here</p></div></section><footer><p>Rentyx · The property workspace</p><p>Connection unavailable</p></footer></main></body></html>`, {
    status: 503,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'" },
  });
  }));
});

function safeNotificationUrl(value) {
  try {
    const url = new URL(value || "/manager/tasks", self.location.origin);
    if (url.origin === self.location.origin) return url.href;
  } catch (_e) { /* use the authenticated default */ }
  return new URL("/manager/tasks", self.location.origin).href;
}

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (_e) {
    data = {};
  }

  const title = data.title || "Rentyx";
  const options = {
    icon: "/pwa/icon/192",
    body: data.body || "",
    tag: data.tag || undefined,
    renotify: Boolean(data.tag),
    data: { url: safeNotificationUrl(data.url) },
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = safeNotificationUrl(event.notification.data && event.notification.data.url);

  event.waitUntil(
    (async () => {
      const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      // Prefer focusing an already-open Rentyx tab and steering it to the task.
      for (const client of all) {
        try {
          await client.focus();
          if ("navigate" in client) await client.navigate(targetUrl);
          return;
        } catch (_e) {
          // fall through to opening a new window
        }
      }
      if (self.clients.openWindow) await self.clients.openWindow(targetUrl);
    })(),
  );
});
