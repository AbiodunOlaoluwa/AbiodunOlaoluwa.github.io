// The search that runs through the page: the crowd at the top, the running count, and the person at the end.
(() => {
const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* The crowd: 1,200 dots that step aside for the pointer. One of them is the person. */
{
  const c = $('crowdC'), g = c.getContext('2d'), N = 1200, D = []; let s = 11, W = 0, H = 0, on = true, raf = 0, mx = -999, my = -999, t0 = performance.now();
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) D.push({ u: rnd(), v: rnd(), p: rnd() * 6.28, q: .5 + rnd() * .9, x: 0, y: 0 });
  const me = D[617];
  const size = () => { const b = c.getBoundingClientRect(), r = devicePixelRatio || 1; W = b.width; H = b.height; c.width = W * r; c.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
    // Lay people out on a loose grid, leaving out any spot that would sit under text.
    const box = [...document.querySelectorAll('.top a, .hi > *')].map(e => { const q = e.getBoundingClientRect(), p = e.closest('.top') ? 12 : 24; return [q.left - b.left - p, q.top - b.top - p, q.right - b.left + p, q.bottom - b.top + p]; });
    const hid = (x, y) => box.some(q => x > q[0] && x < q[2] && y > q[1] && y < q[3]);
    let step = Math.sqrt(W * H / N), pts; do { pts = []; const cs = Math.ceil(W / step), rs = Math.ceil(H / step); for (let r = 0; r < rs; r++) for (let q = 0; q < cs; q++) { const d = D[(r * cs + q) % N], x = (q + .5 + (d.u - .5) * .7) * step, y = (r + .5 + (d.v - .5) * .7) * step; if (!hid(x, y)) pts.push([x, y]); } step *= .975; } while (pts.length < N);
    const gx = W > 880 ? W * .8 : W * .8, gy = W > 880 ? H * .55 : H * .9; let best = 0, bd = 1e9; pts.forEach((p, i) => { const q = Math.hypot(p[0] - gx, p[1] - gy); if (q < bd) { bd = q; best = i; } });
    const spot = pts.splice(best, 1)[0], gap = pts.length / (N - 1); let j = 0;
    D.forEach(d => { const p = d === me ? spot : pts[Math.floor(j++ * gap)]; d.hx = p[0]; d.hy = p[1]; if (!d.x) { d.x = d.hx; d.y = d.hy + (calm ? 0 : 60 + d.v * 160); } });
    wake(); };
  const frame = now => { raf = 0; g.clearRect(0, 0, W, H); const t = (now - t0) / 1000, R = 95, z = W < 600 ? .5 : 1;
    for (const d of D) {
      let tx = d.hx + (calm ? 0 : Math.sin(t * .5 * d.q + d.p) * 5), ty = d.hy + (calm ? 0 : Math.cos(t * .42 * d.q + d.p) * 5);
      const dx = d.x - mx, dy = d.y - my, l = Math.hypot(dx, dy); if (d !== me && l < R && l) { tx += dx / l * (R - l); ty += dy / l * (R - l); }
      d.x += (tx - d.x) * (calm ? 1 : .09); d.y += (ty - d.y) * (calm ? 1 : .09);
      g.fillStyle = d === me ? '#ffe14a' : '#111b3d'; g.beginPath(); g.arc(d.x, d.y, d === me ? (W < 600 ? 7 : 9) : (2.6 + d.v * 2.6) * z, 0, 7); g.fill(); if (d === me) { g.strokeStyle = '#111b3d'; g.lineWidth = 2; g.stroke(); }
    }
    if (on && !calm) wake(); };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  window.WHERE = () => { const b = c.getBoundingClientRect(); return [b.left + me.x, b.top + me.y]; };
  const tip = document.createElement('button'); tip.className = 'tip'; tip.textContent = "Found me already? You'd make a good sourcer. Do it properly, though."; tip.hidden = true; $('crowd').append(tip);
  tip.addEventListener('click', () => { tip.hidden = true; $('plan').scrollIntoView(); });
  const near = e => { const b = c.getBoundingClientRect(); return Math.hypot(e.clientX - b.left - me.x, e.clientY - b.top - me.y) < 26; };
  $('crowd').addEventListener('pointermove', e => $('crowd').classList.toggle('spot', near(e)));
  $('crowd').addEventListener('click', e => { if (e.target === tip) return; tip.hidden = !near(e); if (!tip.hidden) { const w = Math.min(270, W - 24); tip.style.left = Math.max(12, Math.min(W - w - 12, me.x - w / 2)) + 'px'; tip.style.top = Math.min(H - 110, me.y + 22) + 'px'; } });
  new ResizeObserver(size).observe(c); document.fonts.ready.then(size); new IntersectionObserver(e => { on = e[0].isIntersecting; if (on) wake(); }).observe(c);
  const hero = $('crowd'); hero.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; }); hero.addEventListener('pointerleave', () => { mx = my = -999; });
}

/* The running count */
{
  const S = window.SEARCH = Object.assign(window.SEARCH || {}, {}), secs = [...document.querySelectorAll('[data-step]')], links = [...document.querySelectorAll('.tsteps a')], bar = $('track'); let cur = -1;
  const put = (n, l) => { $('tn').textContent = n.toLocaleString('en'); $('tl').textContent = l; };
  const paint = () => {
    const k = S.kept || 1200;
    if (cur <= 0) put(1200, 'people'); else if (cur === 1) put(k, k < 1200 ? 'people left' : 'people'); else if (cur === 2 || cur === 3) put(k, k < 1200 ? 'on your list' : 'people'); else if (cur === 4) put(1, 'best match'); else put(1, 'found');
    const nx = links[Math.max(cur, 0) + 1]; $('nx').href = nx ? nx.hash : '#demos'; links.forEach((a, i) => { a.classList.toggle('was', i < cur); i === cur ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'); });
  };
  const fly = () => { const a = window.WHERE(), t = bar.querySelector('.tdot'), bx = bar.getBoundingClientRect(), left = innerWidth / 2 - bx.width / 2 + (t.offsetLeft), x = left + 7, y = 12 + bx.height / 2, d = document.createElement('i'); d.className = 'flyer'; document.body.append(d); t.style.opacity = 0;
    const sx = Math.max(20, Math.min(innerWidth - 20, a[0])), sy = Math.max(-20, a[1]);
    d.animate([{ transform: `translate(${sx}px,${sy}px) scale(1.3)` }, { transform: `translate(${(sx + x) / 2 + 40}px,${Math.max(sy, y) + 50}px) scale(1.9)`, offset: .45 }, { transform: `translate(${x}px,${y}px) scale(1)` }], { duration: 850, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => { d.remove(); t.style.opacity = ''; t.animate([{ transform: 'scale(1.7)' }, { transform: 'scale(1)' }], { duration: 350, easing: 'cubic-bezier(.23,1,.32,1)' }); }; };
  const look = () => { const m = innerHeight * .5; let c = -1; secs.forEach((x, i) => { if (x.getBoundingClientRect().top < m) c = i; }); const past = secs[secs.length - 1].getBoundingClientRect().bottom < m; const was = bar.classList.contains('show'); bar.classList.toggle('show', c >= 0 && !past); if (!was && c === 0 && cur < 0 && !calm && !S.flown) { S.flown = true; fly(); } if (c !== cur) { cur = c; paint(); } };
  addEventListener('scroll', look, { passive: true }); addEventListener('resize', look); addEventListener('sifted', paint); addEventListener('judged', e => { S.judged = Math.max(S.judged || 0, e.detail); paint(); }); look(); paint();
}

/* The yellow dot in the bar opens into the person */
{
  const f = $('found'), S = window.SEARCH, t0 = performance.now();
  const recap = () => { const bits = []; if (S.kept && S.kept < 1200) bits.push(`took 1,200 people down to ${S.kept.toLocaleString('en')}`); if (S.judged) bits.push(`practised on ${S.judged} profile${S.judged > 1 ? 's' : ''}`); if (S.wrote) bits.push('got a first line ready to send');
    if (!bits.length) return; const m = Math.max(1, Math.round((performance.now() - t0) / 60000)), last = bits.pop(); $('recap').textContent = `In ${m} minute${m > 1 ? 's' : ''}, you ${bits.length ? bits.join(', ') + ' and ' : ''}${last}.`; $('recap').hidden = false; };
  addEventListener('sifted', () => { if (!f.classList.contains('shut')) recap(); }); addEventListener('judged', () => setTimeout(recap)); addEventListener('wrote', recap);
  if (calm) recap(); else {
    f.classList.add('shut');
    // Measured from the page position, because a clipped section doesn't count as visible.
    const go = () => { const r = f.getBoundingClientRect(); if (r.top < innerHeight * .35) {
      const d = document.querySelector('.tdot').getBoundingClientRect(); f.style.setProperty('--ox', d.left + 7 - r.left + 'px'); f.style.setProperty('--oy', Math.max(0, Math.min(r.height - 20, d.top + 7 - r.top)) + 'px');
      recap(); requestAnimationFrame(() => requestAnimationFrame(() => f.classList.remove('shut'))); removeEventListener('scroll', go); } };
    addEventListener('scroll', go, { passive: true }); go();
  }
}

/* The crowd comes back and forms the portrait */
{
  const c = $('faceC'), g = c.getContext('2d'), F = window.FACE.d, FW = window.FACE.w, FH = window.FACE.h, D = []; let W = 0, H = 0, on = false, raf = 0, mx = -999, my = -999, go = calm, s = 5;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < F.length; i += 3) D.push({ fx: F[i] / 10, fy: F[i + 1] / 10, k: F[i + 2] / 9, u: rnd(), v: rnd(), e: .035 + rnd() * .06, x: 0, y: 0 });
  const size = () => { const b = c.getBoundingClientRect(), r = devicePixelRatio || 1; if (!b.width) return; W = b.width; H = b.height; c.width = W * r; c.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
    const wide = W > 880, u = wide ? Math.min(H * .94 / FH, W * .44 / FW) : Math.min(W * .9, 380) / FW, ox = wide ? Math.min(W - FW * u - 24, W / 2 + 570 - FW * u + 30) : (W - FW * u) / 2, oy = H - FH * u;
    D.forEach(d => { d.hx = ox + d.fx * u; d.hy = oy + d.fy * u; d.r = u * (.08 + .44 * d.k); d.sx = d.u * W; d.sy = d.v * H; if (!d.x) { d.x = go ? d.hx : d.sx; d.y = go ? d.hy : d.sy; } }); wake(); };
  const frame = () => { raf = 0; g.clearRect(0, 0, W, H); g.fillStyle = '#111b3d'; let move = false;
    for (const d of D) { let tx = go ? d.hx : d.sx, ty = go ? d.hy : d.sy; const dx = d.x - mx, dy = d.y - my, l = Math.hypot(dx, dy); if (l < 80 && l) { tx += dx / l * (80 - l); ty += dy / l * (80 - l); }
      const ax = tx - d.x, ay = ty - d.y; if (Math.abs(ax) + Math.abs(ay) > .2) move = true; d.x += ax * (calm ? 1 : d.e + .03); d.y += ay * (calm ? 1 : d.e + .03); g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill(); }
    if (move && on) wake(); };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  new ResizeObserver(size).observe(c); new IntersectionObserver(e => { on = e[0].isIntersecting; if (e[0].intersectionRatio > .4) go = true; if (on) wake(); }, { threshold: [0, .4] }).observe(c);
  const box = $('contact'); box.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; wake(); }); box.addEventListener('pointerleave', () => { mx = my = -999; wake(); });
}
})();
