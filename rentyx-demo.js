// Rentyx, running as a recording. Every screen here is the real product answering from saved, invented data: there is no server behind it.
(() => {
  const PAGES = ["/login","/manager","/manager/documents","/manager/leases","/manager/occupancies","/manager/properties","/manager/tenants","/manager/tasks","/manager/maintenance","/manager/inventory","/manager/finances","/manager/accounting","/manager/reports","/manager/settings","/manager/finances/payment-reports","/manager/finances/credit-requests","/manager/finances/deposits","/manager/finances/payment-plans","/manager/finances/charge-queries","/manager/finances/refunds","/manager/accounting/profit-and-loss","/manager/accounting/journal","/manager/accounting/accounts/cmy09vmk60000q53n2qpe7c3b","/manager/accounting/accounts/cmy09vmk60001q53nor3fe2y8","/manager/accounting/accounts/cmy09vmk60002q53nqlio0d6g","/manager/accounting/accounts/cmy09vmk60003q53noaltdr26","/manager/accounting/accounts/cmy09vmk60004q53naupielio","/manager/accounting/accounts/cmy09vmk60005q53nl2tkce7h","/manager/accounting/accounts/cmy09vmk6000aq53nb94bi0pm","/manager/accounting/accounts/cmy09vmk60008q53n970y2q72","/manager/accounting/accounts/cmy09vmk6000dq53n37lo3w1e","/manager/accounting/accounts/cmy09vmk6000bq53nwwnrdj5a","/manager/accounting/accounts/cmy09vmk6000cq53nmoy4dxyh","/manager/accounting/accounts/cmy09vmk60009q53n3kh8mony","/manager/accounting/accounts/cmy09vmk7000tq53nn27carz9","/manager/accounting/accounts/cmy09vmk7000uq53nhbglxsxa","/manager/accounting/accounts/cmy09vmk60006q53nsahes6tv","/manager/accounting/accounts/cmy09vmk60007q53n1w7sd83d","/manager/accounting/accounts/cmy09vmk6000eq53ningr1qel","/manager/accounting/accounts/cmy09vmk6000fq53nsvyfzvq9","/manager/accounting/accounts/cmy09vmk6000gq53nwjbj029f","/manager/accounting/accounts/cmy09vmk6000hq53n5bnhol2g","/manager/accounting/accounts/cmy09vmk6000iq53nq17ovz5k","/manager/accounting/accounts/cmy09vmk6000jq53nagloepg7","/manager/accounting/accounts/cmy09vmk7000vq53nsr6qxkpl","/manager/accounting/accounts/cmy09vmk6000kq53nwovqwdih","/manager/accounting/accounts/cmy09vmk6000lq53n3upt7dgz","/manager/accounting/accounts/cmy09vmk6000mq53nzp5s2zho","/manager/accounting/accounts/cmy09vmk6000nq53nrz2i3fau","/manager/accounting/accounts/cmy09vmk6000oq53nms2072ul","/manager/accounting/accounts/cmy09vmk6000pq53ni1cyo11x","/manager/accounting/accounts/cmy09vmk6000qq53nrd1frvho","/manager/accounting/accounts/cmy09vmk7000rq53nm60fchuv","/manager/accounting/accounts/cmy09vmk7000sq53n1y6jquks"], clean = p => p.replace(/\/$/, '') || '/';
  if (location.pathname !== clean(location.pathname)) history.replaceState(null, '', clean(location.pathname) + location.search + location.hash);
  const busy = () => { if (document.getElementById('rx-bar')) return; const b = document.createElement('div'); b.id = 'rx-bar'; b.style.cssText = 'position:fixed;left:0;top:0;height:4px;width:100%;z-index:2147483647;background:#7c3aed;transform-origin:0 0'; document.body.append(b); b.animate([{ transform: 'scaleX(.05)' }, { transform: 'scaleX(.9)' }], { duration: 9000, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' }); };
  addEventListener('pageshow', () => document.getElementById('rx-bar')?.remove());
  const go = u => { busy(); location.assign(clean(u.pathname) + '/' + u.search); return new Promise(() => {}); };
  let hit = 0; for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { hit = performance.now(); }, true);
  const FIXED = 1798039873769, skew = FIXED - Date.now(), RealDate = Date;
  window.Date = class extends RealDate { constructor(...a) { a.length ? super(...a) : super(RealDate.now() + skew); } static now() { return RealDate.now() + skew; } };
  try { if (navigator.serviceWorker) navigator.serviceWorker.register = () => new Promise(() => {}); } catch {}
  window.EventSource = class { close() {} addEventListener() {} removeEventListener() {} };
  const real = window.fetch.bind(window); let store, timer;
  const load = () => store ??= real('/rentyx-demo.json').then(r => r.json());
  const say = t => { let n = document.getElementById('rx-say'); if (!n) { n = document.createElement('div'); n.id = 'rx-say'; n.setAttribute('role', 'status'); n.style.cssText = 'position:fixed;left:50%;bottom:76px;transform:translateX(-50%);z-index:2147483647;background:#111b3d;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:12px 18px;border-radius:12px;max-width:min(92vw,440px);text-align:center'; document.body.append(n); } n.textContent = t; n.hidden = false; clearTimeout(timer); timer = setTimeout(() => { n.hidden = true; }, 3800); };
  const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });
  const SAVE = 'This is a demo copy, so changes aren\'t saved.', GONE = 'That screen isn\'t part of this demo copy.';
  // Closest saved answer: same path, most matching query parameters.
  const nearest = (db, pre, u) => {
    const exact = db[pre + u.pathname + u.search]; if (exact) return exact;
    let best, top = -1;
    for (const k in db) { if (!k.startsWith(pre + u.pathname)) continue; const rest = k.slice((pre + u.pathname).length); if (rest && rest[0] !== '?') continue; const q = new URLSearchParams(rest); let n = 0; for (const [a, b] of u.searchParams) if (q.get(a) === b) n++; n -= [...q.keys()].filter(a => !u.searchParams.has(a)).length * .1; if (n > top) { top = n; best = db[k]; } }
    return best;
  };
  const filter = (body, term) => { const walk = o => { if (Array.isArray(o)) return o.length && typeof o[0] === 'object' ? o.filter(x => JSON.stringify(x).toLowerCase().includes(term)) : o; if (o && typeof o === 'object') for (const k in o) if (Array.isArray(o[k])) o[k] = walk(o[k]); return o; }; try { const o = walk(JSON.parse(body)), l = Object.values(o).find(Array.isArray); if (l) for (const x of [o, o.pagination || {}]) for (const k of ['total', 'totalCount', 'count']) if (typeof x[k] === 'number') x[k] = l.length; return JSON.stringify(o); } catch { return body; } };
  const reply = async (input, init = {}) => {
    const req = input instanceof Request ? input : null, u = new URL(req ? req.url : input, location.href), method = (init.method || req?.method || 'GET').toUpperCase();
    if (u.origin !== location.origin) return /^(https?:)?\/\/(fonts|cdn)/.test(u.href) ? real(input, init) : new Response(null, { status: 204 });
    if (u.pathname.startsWith('/_next/') || u.pathname === '/rentyx-demo.json') return real(input, init);
    const h = new Headers(init.headers || req?.headers), db = await load();
    if (method !== 'GET') {
      const body = String(init.body || (req ? await req.clone().text() : ''));
      if (/login\/precheck|callback\/credentials/.test(u.pathname)) {
        const ok = /demo(%40|@)rentyx\.example/i.test(body), pass = /palmcrestdemo1/i.test(body);
        if (!ok || !pass) { say('Use the demo login: demo@rentyx.example and PalmcrestDemo1!'); return u.pathname.includes('precheck') ? json({ error: 'Use the demo login shown on this page.' }, 401) : json({ url: location.origin + '/login?error=CredentialsSignin' }, 401); }
        if (u.pathname.includes('callback')) { setTimeout(() => go(new URL('/manager/', location.origin)), 60); return json({ url: location.origin + '/manager/' }); }
        return json({"ok":true,"requiresTwoFactor":false});
      }
      if (/auth\/signout/.test(u.pathname)) { setTimeout(() => location.assign('/login/'), 60); return json({ url: '/login/' }); }
      if (/auth\/|recovery|analytics|unread|presence/.test(u.pathname)) { const s = nearest(db, '', u); return s ? new Response(s.b, { status: 200, headers: { 'content-type': s.t } }) : json({}); }
      say(SAVE); return json({ error: SAVE, message: SAVE }, 403);
    }
    if (h.get('rsc')) { u.searchParams.delete('_rsc'); if (clean(u.pathname) !== clean(location.pathname)) { if (h.get('next-router-prefetch') || !hit || performance.now() - hit > 1200) return new Response('', { status: 404 }); if (PAGES.includes(clean(u.pathname))) return go(u); say(GONE); return new Promise(() => {}); } const s = nearest(db, 'rsc:', u) || nearest(db, 'pre:', u); if (s) return new Response(s.b, { status: 200, headers: { 'content-type': 'text/x-component' } }); if (!h.get('next-router-prefetch')) say(GONE); return h.get('next-router-prefetch') ? new Response('', { status: 404 }) : new Promise(() => {}); }
    const s = nearest(db, '', u); if (!s) return json({ error: GONE }, 404);
    const term = (u.searchParams.get('q') || u.searchParams.get('search') || u.searchParams.get('query') || '').trim().toLowerCase();
    return new Response(term ? filter(s.b, term) : s.b, { status: 200, headers: { 'content-type': s.t } });
  };
  window.fetch = reply; navigator.sendBeacon = () => true;
  const ready = n => { for (; n && n !== document; n = n.parentNode) if (Object.keys(n).some(k => k.startsWith('__reactFiber'))) return true; return false; };
  let waiting;
  const typed = {}; addEventListener('input', e => { if (e.isTrusted && e.target.type) typed[e.target.type] = e.target.value; }, true);
  addEventListener('click', e => { const t = e.target.closest?.('button,[role=tab],[role=button],summary'); if (!t || t.closest('#rx-note') || !e.isTrusted || ready(t)) return; e.preventDefault(); e.stopImmediatePropagation(); busy(); clearInterval(waiting); const t0 = Date.now(); waiting = setInterval(() => { if (!t.isConnected || Date.now() - t0 > 30000) { clearInterval(waiting); document.getElementById('rx-bar')?.remove(); return; } if (ready(t)) { clearInterval(waiting); document.getElementById('rx-bar')?.remove(); setTimeout(() => t.click(), 120); } }, 80); }, true);
  addEventListener('click', e => { const x = e.target.closest?.('a[href]'); if (x && !x.closest('#rx-note') && /^https?:/.test(x.protocol) && new URL(x.href).origin !== location.origin) { e.preventDefault(); e.stopImmediatePropagation(); say(GONE); } }, true);
  addEventListener('click', e => { const w = e.target.closest?.('button,[role=menuitem]'); if (w && !w.closest('#rx-note') && !location.pathname.startsWith('/login') && /^\W*(create property|new property|add (occupancy|unit|property|tenant|task|photo)|raise invoice|log (payment|expense)|record payment|renew lease|new (ticket|task|lease|letter|stay|inventory)|invite|manage invitations|remind|stop reminders|save|send|upload|export|download|delete|remove|assign|mark |edit|generate|start |copilot|ask)/i.test((w.innerText || w.getAttribute('aria-label') || '').trim())) { e.preventDefault(); e.stopImmediatePropagation(); say('Adding, editing and sending are switched off in this demo.'); return; } const a = e.target.closest?.('a[href^="/"]'); if (!a || e.metaKey || e.ctrlKey || a.closest('#rx-note')) return; const u = new URL(a.href); if (clean(u.pathname) === clean(location.pathname)) return; e.preventDefault(); e.stopImmediatePropagation(); PAGES.includes(clean(u.pathname)) ? go(u) : say(GONE); }, true);
  addEventListener('error', e => { const i = e.target; if (i?.tagName === 'IMG' && i.src.includes('/_next/image')) { i.removeAttribute('srcset'); i.src = new URL(i.src).searchParams.get('url'); } }, true);
  addEventListener('DOMContentLoaded', () => setTimeout(() => {
    const d = document.createElement('div'); d.id = 'rx-note'; d.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483646;background:#111b3d;color:#fff;font:500 14px/1.4 system-ui,sans-serif;border-radius:12px;padding:10px 14px;display:flex;gap:12px;align-items:center;max-width:calc(100vw - 32px)';
    const login = location.pathname.startsWith('/login'), t = document.createElement('span'); t.textContent = login ? 'Demo login: demo@rentyx.example / PalmcrestDemo1!' : 'Demo with invented data. Nothing is saved.'; d.append(t);
    if (login) { const a = document.createElement('a'); a.href = '/manager/'; a.textContent = 'Log in'; a.style.cssText = 'cursor:pointer;background:#ffe14a;color:#111b3d;font-weight:700;border-radius:8px;padding:10px 16px;white-space:nowrap;text-decoration:none'; a.addEventListener('click', e => { e.preventDefault(); go(new URL('/manager/', location.origin)); }); d.append(a);
      // Details typed before the page was ready would otherwise be ignored.
      const put = (i, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })); };
      let first = true; const sync = setInterval(() => { const i = [...document.querySelectorAll('input[type=email],input[type=password]')], c = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Continue'); if (!c || !ready(c) || i.length < 2) return; const need = first ? i.some(x => typed[x.type]) : i.every(x => x.value) && c.disabled; first = false; if (need) i.forEach(x => { const v = x.value || typed[x.type] || ''; if (v) { put(x, ''); put(x, v); } }); }, 400); addEventListener('pagehide', () => clearInterval(sync)); }
    else { const a = document.createElement('a'); a.href = '/work/rentyx/'; a.textContent = 'Case study'; a.style.cssText = 'color:#ffe14a;font-weight:700;white-space:nowrap'; d.append(a); }
    document.body.append(d);
  }, 300));
})();
