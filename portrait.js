(() => {
const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* 5,400 dots gather into a portrait */
{
  const c = $('faceC'), g = c.getContext('2d'), F = window.FACE.d, FW = window.FACE.w, FH = window.FACE.h, D = []; let W = 0, H = 0, on = false, raf = 0, mx = -999, my = -999, go = calm, s = 5;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < F.length; i += 3) D.push({ fx: F[i] / 10, fy: F[i + 1] / 10, k: F[i + 2] / window.FACE.m, u: rnd(), v: rnd(), e: .035 + rnd() * .06, x: 0, y: 0 });
  const size = () => { const b = c.getBoundingClientRect(), r = devicePixelRatio || 1; if (!b.width) return; W = b.width; H = b.height; c.width = W * r; c.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
    const wide = W > 880, u = wide ? Math.min(H * .94 / FH, W * .44 / FW) : Math.min(W * .9, 380) / FW, ox = wide ? Math.min(W - FW * u - 24, W / 2 + 570 - FW * u + 30) : (W - FW * u) / 2, oy = H - FH * u;
    D.forEach(d => { d.hx = ox + d.fx * u; d.hy = oy + d.fy * u; d.r = u * (.06 + .46 * d.k); d.sx = d.u * W; d.sy = d.v * H; if (!d.x) { d.x = go ? d.hx : d.sx; d.y = go ? d.hy : d.sy; } }); wake(); };
  const frame = () => { raf = 0; g.clearRect(0, 0, W, H); g.fillStyle = '#111b3d'; g.beginPath(); let move = false;
    for (const d of D) { let tx = go ? d.hx : d.sx, ty = go ? d.hy : d.sy; const dx = d.x - mx, dy = d.y - my, l = Math.hypot(dx, dy); if (l < 80 && l) { tx += dx / l * (80 - l); ty += dy / l * (80 - l); }
      const ax = tx - d.x, ay = ty - d.y; if (Math.abs(ax) + Math.abs(ay) > .2) move = true; d.x += ax * (calm ? 1 : d.e + .03); d.y += ay * (calm ? 1 : d.e + .03); g.moveTo(d.x + d.r, d.y); g.arc(d.x, d.y, d.r, 0, 6.2832); }
    g.fill();
    if (move && on) wake(); };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  new ResizeObserver(size).observe(c); new IntersectionObserver(e => { on = e[0].isIntersecting; if (e[0].intersectionRatio > .4) go = true; if (on) wake(); }, { threshold: [0, .4] }).observe(c);
  const box = $('hero'); box.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; wake(); }); box.addEventListener('pointerleave', () => { mx = my = -999; wake(); });
}
})();
