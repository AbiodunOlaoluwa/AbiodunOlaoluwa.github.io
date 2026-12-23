// Working samples of the tools. People and projects are invented. The planner uses real, anonymous results.
(() => {
const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };

/* 1. Sift: 1,200 people, rules, then AI with or without evidence */
{
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const F = ['Ada', 'Ben', 'Chidi', 'Dana', 'Ebun', 'Femi', 'Grace', 'Hugo', 'Ines', 'Jide', 'Kemi', 'Leo', 'Mina', 'Noor', 'Ola', 'Priya'], L = ['Cole', 'Diaz', 'Eze', 'Ford', 'Gray', 'Hart', 'Ito', 'Jones', 'Khan', 'Lawal', 'Moss', 'Nash'];
  const GOOD = ['built a support assistant that a shop\'s customers use', 'automated invoices for three small firms with Claude', 'made a tool that sorts job applications for a recruiter', 'runs an AI search tool for a law firm'], NEAR = ['runs payroll at an AI company', 'sells ads for an AI startup', 'books travel for the team at an AI lab', 'handles billing at a chatbot company'];
  const D = Array.from({ length: 1200 }, (_, i) => {
    const real = rnd() < .1, near = !real && rnd() < .3;
    return { r: [rnd() < .46, rnd() < .62, rnd() < .42], real, near, n: F[rnd() * 16 | 0] + ' ' + L[rnd() * 12 | 0], w: (real ? GOOD : NEAR)[rnd() * 4 | 0], a: rnd(), b: rnd(), x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0, on: true };
  });
  const me = D[617]; Object.assign(me, { r: [true, true, true], real: true, near: false, me: true, n: 'Someone in Lagos', w: 'built AI tools for the team they worked on, and took the sales calls for their own product' });
  const cv = $('dots'), g = cv.getContext('2d'), rules = [...document.querySelectorAll('[data-r]')], ai = $('aiOn'), ev = $('evOn');
  let W = 0, H = 0, kept = D, sel = null, raf = 0, seen = false, first = true, turn = 0, shown = 1200, timers = [];
  const bad = d => ai.checked && !ev.checked && d.near;
  function lay() {
    const ph = 46, area = H - ph - 16; let cell = Math.min(62, Math.sqrt(W * area / Math.max(kept.length, 1))), cols;
    do { cols = Math.max(1, Math.floor((W - 48) / cell)); if (Math.ceil(kept.length / cols) * cell <= area) break; cell *= .97; } while (cell > 4);
    const rows = Math.ceil(kept.length / cols), oy = (area - rows * cell) / 2 + 10;
    kept.forEach((d, i) => { const row = i / cols | 0, n = row === rows - 1 ? kept.length - row * cols : cols; d.tx = (W - n * cell) / 2 + (i % cols + .5) * cell; d.ty = oy + (row + .5) * cell; d.tz = cell * .34; });
    D.forEach(d => { if (!d.on) { d.tx = 24 + d.a * (W - 48); d.ty = H - 10 - d.b * d.b * (ph - 12); d.tz = 1.7; } });
    if (first || calm) { D.forEach(d => { d.x = d.tx; d.y = d.ty; d.z = d.tz; }); first = false; }
    wake();
  }
  function draw() {
    raf = 0; let move = false; g.clearRect(0, 0, W, H);
    for (const d of D) {
      const k = .07 + d.a * .09, dx = d.tx - d.x, dy = d.ty - d.y, dz = d.tz - d.z;
      if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) > .3) { d.x += dx * k; d.y += dy * k; d.z += dz * k; move = true; }
      g.fillStyle = !d.on ? '#c5cce0' : d.me && ai.checked ? '#ffe14a' : bad(d) ? '#e2463f' : ai.checked ? '#1c46c9' : '#111b3d';
      g.beginPath(); g.arc(d.x, d.y, Math.max(d.z, .5), 0, 7); g.fill();
      if (d.me && ai.checked) { g.strokeStyle = '#111b3d'; g.lineWidth = 2; g.stroke(); }
      if (d === sel) { g.strokeStyle = '#111b3d'; g.lineWidth = 2.5; g.beginPath(); g.arc(d.x, d.y, d.z + 4, 0, 7); g.stroke(); }
    }
    const diff = kept.length - shown; if (diff) { shown += Math.abs(diff) < 3 || calm ? diff : Math.trunc(diff * .16) || Math.sign(diff); $('kept').textContent = shown.toLocaleString('en'); move = true; }
    if (move && seen) wake();
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(draw); };
  function say(t, b) { const p = $('peek'); p.replaceChildren(); if (b) p.append(el('b', '', b), ' '); p.append(t); }
  function sift() {
    sel = null; ev.disabled = !ai.checked;
    kept = D.filter(d => d.on = rules.every((r, i) => !r.checked || d.r[i]) && (!ai.checked || d.real || (!ev.checked && d.near)));
    const wrong = kept.filter(bad).length, any = rules.some(r => r.checked);
    $('keptL').textContent = ai.checked ? 'left for a person to read' : 'profiles to read';
    $('open').hidden = !ai.checked; cv.classList.toggle('hit', ai.checked);
    if (wrong) say(`${wrong} of these ${kept.length} people have never built anything with AI. They just work at companies that do.`);
    else if (ai.checked) say('Everyone here has AI work on their own profile. Open one, or turn off "Ask for evidence".');
    else if (any) say('Rules are quick, but they only catch the obvious ones. Now let the AI read.');
    else say('Each dot is a person. Turn on a rule to start.');
    lay(); window.SEARCH = Object.assign(window.SEARCH || {}, { kept: kept.length }); dispatchEvent(new Event('sifted'));
  }
  const pick = d => { sel = d; say(d.w.replace(/^/, '') + (d.near ? '. The company fits, but the person has never built it.' : '. That\'s the evidence we wanted.'), d.n); wake(); };
  const stop = () => { timers.forEach(clearTimeout); timers = []; };
  [...rules, ai, ev].forEach(i => i.addEventListener('change', () => { stop(); sift(); }));
  $('runAll').addEventListener('click', () => {
    stop(); [...rules, ai].forEach(i => i.checked = false); ev.checked = true; sift();
    [...rules, ai].forEach((i, n) => timers.push(setTimeout(() => { i.checked = true; sift(); }, calm ? 0 : 450 + n * 850)));
  });
  $('open').addEventListener('click', () => { if (kept.length) pick(kept[turn++ % kept.length]); });
  cv.addEventListener('click', e => {
    if (!ai.checked) return; const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let m = 24, h = null;
    for (const d of kept) { const q = Math.hypot(d.x - x, d.y - y); if (q < m) { m = q; h = d; } } if (h) pick(h);
  });
  new ResizeObserver(() => { const r = devicePixelRatio || 1, b = cv.getBoundingClientRect(); if (!b.width) return; W = b.width; H = b.height; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); lay(); }).observe(cv);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }).observe(cv);
}

/* 2. Bluey */
{
  const S = () => window.SEARCH || {}, few = () => S().kept && S().kept < 1200;
  const Q = [
    ["How's the search going?", () => few() ? [`You started with 1,200 people, and you're down to ${S().kept.toLocaleString('en')}.`, S().judged ? `You've practised on ${S().judged}. The best match on your list is in Lagos, and they're worth writing to.` : "You haven't tried the practice profiles yet. Go back up and do those first."] : ["You haven't sifted anyone yet, so there are still 1,200 people to read.", 'Go back up and press "Run it all". It takes a few seconds.'], ["Your search, just now"]],
    ['The best person is in Lagos. Will the hours work?', () => ["They should. Lagos stays within an hour of UK time all year.", 'Agree which hours you both need to be online before you make an offer.'], ['Remote hiring notes', 'Two project journals']],
    ['The client wants to skip the first call. Have we dealt with this?', () => ['Twice. Both times the team kept some version of it.', 'One team cut the call to 15 minutes and only covered pay and notice. The other sent the client written answers instead.'], ['Two project journals', 'Client email, March']]
  ];
  const log = $('log'), btns = [], end = () => log.scrollTo({ top: log.scrollHeight, behavior: calm ? 'auto' : 'smooth' });
  const bot = (ps, src) => { const b = el('div', 'bot'); ps.forEach(p => b.append(el('p', '', p))); if (src) { const s = el('div', 'src'); src.forEach(x => s.append(el('span', '', x))); b.append(s); } return b; };
  log.append(bot(['Hi! Ask me about a project, a person or something a client said.']));
  Q.forEach(([q, a, src]) => {
    const b = el('button', '', q); btns.push(b); $('asks').append(b);
    b.addEventListener('click', () => {
      btns.forEach(x => x.disabled = true); log.append(el('div', 'me', q));
      const w = el('div', 'bot'), d = el('span', 'dotty'); d.append(el('i'), el('i'), el('i')); w.append(d); log.append(w); end();
      setTimeout(() => { w.replaceWith(bot(a(), src)); btns.forEach(x => x.disabled = false); end(); }, calm ? 0 : 1100);
    });
  });
}

/* 3. Icebreakers. Text in [ ] is what the last round of feedback changed. */
{
  const R = [
    ['Hi Olaoluwa, your impressive background really caught my eye!', 'You could send that to anyone. Say what they did.'],
    ['Hi Olaoluwa, your experience [delivering innovative AI solutions at Sourcing Sprints] is impressive!', "We don't talk like that. Keep it plain."],
    ['Hi Olaoluwa, I saw that you [built a chat assistant for your team], and that you [made a game for judging profiles].', 'Two things is one too many. Pick the one that says most about them.'],
    ["Hi Olaoluwa, [shutting down your own chat assistant because you'd found a cheaper way] caught my eye.", "That's the one. Send it."]
  ];
  let k = 0; const line = $('line');
  const paint = () => {
    line.replaceChildren(...R[k][0].split(/(\[.*?\])/).filter(Boolean).map(t => t[0] === '[' ? el('span', 'new', t.slice(1, -1)) : el('span', '', t)));
    $('fbt').textContent = R[k][1]; $('ver').textContent = `Version ${k + 1} of ${R.length}`; const done = k === R.length - 1; if (done) { window.SEARCH.wrote = true; dispatchEvent(new Event('wrote')); } $('apply').textContent = done ? 'Start over' : 'Apply feedback'; $('apply').className = done ? 'mini' : 'btn'; $('send').hidden = !done;
    if (done) $('send').href = 'mailto:mate.olaoluwa@gmail.com?subject=' + encodeURIComponent('Found you') + '&body=' + encodeURIComponent(R[k][0].replace(/[\[\]]/g, '') + '\n\n');
  };
  $('apply').addEventListener('click', () => { k = (k + 1) % R.length; line.querySelectorAll('span').forEach(x => x.classList.add('out')); setTimeout(paint, calm ? 0 : 220); });
  paint();
}

/* 4. Planner. Real results from finished search sprints, rounded to the nearest 5% with no names, and everything from 30% up in one group: how many sprints saw each share of the
   people contacted take a first call. lo, mid and hi mark the middle half and the middle sprint. */
{
  const S = [{lo:4,mid:6,hi:10,bins:[2,25,10,6,1,0,0]},{lo:6,mid:11,hi:16,bins:[0,3,3,2,2,0,0]},{lo:7,mid:11,hi:15,bins:[1,5,8,4,2,0,1]},{lo:11,mid:16,hi:20,bins:[0,2,4,3,4,2,2]}], NAME = ['software', 'hardware', 'sales and marketing', 'product and operations'];
  const per = $('per'), strip = $('strip'), band = el('u'), pos = v => 8 + v / 30 * 84; strip.append(band);
  const count = s => s.bins.reduce((x, y) => x + y), dots = Array.from({ length: Math.max(...S.map(count)) }, () => { const i = el('i'); strip.append(i); return i; });
  const go = () => {
    const r = +document.querySelector('[name=role]:checked').value, s = S[r], n = +per.value; let k = 0;
    s.bins.forEach((m, b) => { for (let j = 0; j < m; j++) { const row = Math.floor(j / 4), inRow = Math.min(4, m - row * 4), d = dots[k++]; d.style.opacity = 1; d.style.left = `calc(${pos(b * 5)}% + ${(j % 4 - (inRow - 1) / 2) * 11}px)`; d.style.bottom = 8 + row * 12 + 'px'; } });
    for (; k < dots.length; k++) dots[k].style.opacity = 0;
    const near = v => Math.round(v / 5) * 5; band.style.left = pos(near(s.lo)) - 7 + '%'; band.style.width = (near(s.hi) - near(s.lo)) / 30 * 84 + 14 + '%';
    per.style.setProperty('--f', (n - 10) / 70 * 100 + '%'); $('perO').textContent = n;
    $('basis').textContent = `${count(s)} ${NAME[r]} sprints. Most of them landed in the yellow part.`;
    const c1 = Math.round(n * s.lo / 100), c2 = Math.max(1, Math.round(n * s.hi / 100)), wk = Math.max(1, Math.round(20 / (n * s.mid / 100)));
    $('tell').textContent = `"Expect ${!c1 ? 'up to ' + c2 : c1 === c2 ? 'about ' + c1 : c1 + ' to ' + c2} first call${c2 > 1 ? 's' : ''} a week, and around ${wk} week${wk > 1 ? 's' : ''} to reach 20."`;
  };
  per.addEventListener('input', go); document.querySelectorAll('[name=role]').forEach(r => r.addEventListener('change', go)); go();
}

/* Copy email */
$('copy').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('mate.olaoluwa@gmail.com'); b.textContent = 'Copied'; } catch { b.textContent = 'Press and hold the address'; } setTimeout(() => b.textContent = 'Copy address', 1800); });
})();
