// 1,200 dots draw each project in turn. Pick one to hold it; move the pointer through them to push them around.
(() => {
  const cv = document.getElementById('shape'), hero = document.getElementById('hero'), tabs = [...document.querySelectorAll('#shapes button')], g = cv.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, N = 1200, INK = '#111b3d', MARK = '#ffe14a';
  // Each drawing is made on a 200 x 200 board: black becomes ink dots, red becomes yellow dots.
  const box = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }, cut = (c, f) => { c.globalCompositeOperation = 'destination-out'; f(); c.globalCompositeOperation = 'source-over'; }, red = (c, f) => { c.fillStyle = '#f00'; f(); c.fillStyle = '#000'; };
  const DRAW = [
    c => { box(c, 12, 74, 62, 122, 3); box(c, 82, 18, 66, 178, 3); box(c, 156, 98, 36, 98, 3); const w = []; for (let r = 0; r < 4; r++) for (const x of [22, 47]) w.push([x, 86 + r * 25, 17, 13]); for (let r = 0; r < 6; r++) for (const x of [92, 120]) w.push([x, 30 + r * 25, 18, 13]); for (let r = 0; r < 3; r++) w.push([166, 110 + r * 26, 16, 13]); cut(c, () => w.forEach(v => c.fillRect(...v))); red(c, () => [1, 4, 11, 14, 21].forEach(i => c.fillRect(...w[i]))); },
    c => { box(c, 8, 24, 150, 84, 20); c.beginPath(); c.moveTo(30, 98); c.lineTo(30, 134); c.lineTo(66, 104); c.fill(); cut(c, () => { for (const x of [48, 83, 118]) { c.beginPath(); c.arc(x, 66, 9, 0, 7); c.fill(); } }); red(c, () => { box(c, 62, 128, 130, 52, 18); }); },
    c => { box(c, 26, 8, 148, 184, 14); cut(c, () => box(c, 36, 18, 128, 164, 7)); c.beginPath(); c.arc(100, 60, 24, 0, 7); c.fill(); c.beginPath(); c.ellipse(100, 122, 42, 30, 0, Math.PI, 0); c.fill(); red(c, () => box(c, 50, 136, 100, 12, 5)); box(c, 50, 156, 66, 10, 5); },
    c => { box(c, 44, 4, 112, 192, 20); cut(c, () => box(c, 53, 20, 94, 158, 8)); box(c, 84, 32, 56, 26, 9); box(c, 60, 68, 66, 30, 9); red(c, () => { c.lineWidth = 15; c.strokeStyle = '#f00'; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(70, 138); c.lineTo(92, 158); c.lineTo(130, 116); c.stroke(); }); }
  ];
  const points = f => {
    const o = document.createElement('canvas'); o.width = o.height = 200; const c = o.getContext('2d', { willReadFrequently: true }); f(c); const d = c.getImageData(0, 0, 200, 200).data; let best = [];
    for (let s = 7; s > 2.4; s -= .08) { const a = []; let row = 0; for (let y = s / 2; y < 200; y += s * .87, row++) for (let x = row % 2 ? s : s / 2; x < 200; x += s) { const i = ((y | 0) * 200 + (x | 0)) * 4; if (d[i + 3] > 128) a.push([x, y, d[i] > 128, s]); } if (a.length > N - 60) break; best = a; }
    return best;
  };
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, mix = a => { for (let i = a.length - 1; i; i--) { const j = rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const S = DRAW.map(f => mix(points(f))), D = Array.from({ length: N }, () => ({ x: 0, y: 0, tx: 0, ty: 0, r: 2, tr: 2, m: false, u: rnd(), v: rnd(), e: .045 + rnd() * .06 }));
  let W = 0, H = 0, cur = 0, raf = 0, on = true, mx = -999, my = -999, first = true, timer;
  const aim = () => {
    const wide = W > 880, k = wide ? Math.min(W * .4, H * .7, 560) / 200 : Math.min(W * .74, 320) / 200, ox = wide ? Math.min(W - k * 200 - 40, W / 2 + 570 - k * 200) : (W - k * 200) / 2, oy = wide ? (H - k * 200) / 2 : H - k * 200 - 138, P = S[cur];
    D.forEach((d, i) => { const p = P[i]; if (p) { d.tx = ox + p[0] * k; d.ty = oy + p[1] * k; d.tr = p[3] * k * .39; d.m = p[2]; } else { d.tx = (i - P.length + .5) / (N - P.length) * W; d.ty = H - 26; d.tr = 2.2; d.m = false; } if (first) { d.x = calm ? d.tx : d.u * W; d.y = calm ? d.ty : d.v * H; } }); first = false; wake();
  };
  const frame = () => {
    raf = 0; g.clearRect(0, 0, W, H); let move = false;
    for (const pass of [0, 1]) { g.fillStyle = pass ? MARK : INK; g.strokeStyle = INK; g.lineWidth = 1.2; for (const d of D) { if (d.m !== !!pass) continue; let tx = d.tx, ty = d.ty; const dx = d.x - mx, dy = d.y - my, l = Math.hypot(dx, dy); if (l < 70 && l) { tx += dx / l * (70 - l); ty += dy / l * (70 - l); } const ax = tx - d.x, ay = ty - d.y; if (Math.abs(ax) + Math.abs(ay) > .15) move = true; const e = calm ? 1 : d.e; d.x += ax * e; d.y += ay * e; d.r += (d.tr - d.r) * (calm ? 1 : .09); g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill(); if (pass) g.stroke(); } }
    if (move && on) wake();
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const show = i => { cur = i; tabs.forEach((t, j) => t.setAttribute('aria-pressed', i === j)); aim(); };
  tabs.forEach((t, i) => t.addEventListener('click', () => { clearInterval(timer); show(i); }));
  if (!calm) { let n = 0; timer = setInterval(() => { if (!on || document.hidden) return; show(++n % S.length); if (n >= S.length) clearInterval(timer); }, 3400); }
  new ResizeObserver(() => { const b = cv.getBoundingClientRect(), r = Math.min(devicePixelRatio || 1, 2); W = b.width; H = b.height; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); aim(); }).observe(cv);
  new IntersectionObserver(e => { on = e[0].isIntersecting; if (on) wake(); }).observe(cv);
  if (matchMedia('(hover:hover)').matches) { hero.addEventListener('pointermove', e => { const b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; wake(); }); hero.addEventListener('pointerleave', () => { mx = my = -999; wake(); }); }
})();
