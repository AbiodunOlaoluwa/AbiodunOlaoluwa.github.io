// A small playable sample of the real game. Every person, company and comment here is invented.
const P = [
  { n: 'Tomi Adeyemi', h: 'Senior Analyst at Brightmind AI', l: 'London, United Kingdom', team: 'Rejected',
    x: [['Senior Analyst', 'Brightmind AI', 'Mar 2022 to present', 'Brightmind makes AI assistants for banks. I run the monthly finance reports.'],
        ['Analyst', 'Paperline', 'Jun 2018 to Feb 2022', 'Reports for accountants. Joined client calls.']],
    c: [['Sourcer', 'Unsure. The company is spot on, but did this person build any of it?'], ['Peer', "They didn't. The company makes AI assistants and they do its finance reports."]] },
  { n: 'Sam Okoro', h: 'Automation Engineer at Fernhill Studio', l: 'Manchester, United Kingdom', team: 'Approved',
    x: [['Automation Engineer', 'Fernhill Studio', 'Jan 2024 to present', 'Build AI tools for clients. Weekly calls with them.'],
        ['Web Developer', 'Gridline', 'Aug 2020 to Dec 2023', '']],
    c: [['Sourcer', 'Not much on the profile, but it has both things we asked for.'], ['Peer', "Agree. Easy to skip because it's short. Let's reach out."]] },
  { n: 'Ife Bello', h: 'AI Engineer at Northline', l: 'Bristol, United Kingdom', team: 'Maybe later',
    x: [['AI Engineer', 'Northline', 'Apr 2023 to present', 'Built a search tool that 40 colleagues use every day.'],
        ['Software Engineer', 'Tidewater Labs', 'Jul 2019 to Mar 2023', 'Data pipelines.']],
    c: [['Sourcer', 'Built something people use, which is hard to find.'], ['Peer', "Strong, but there's nothing about clients. Let's ask before we decide."]] }
];
const V = ['Approved', 'Maybe later', 'Rejected'], $ = id => document.getElementById(id);
const ini = s => s.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
let i = 0, right = 0;
function show(focus) {
  const p = P[i];
  $('av').textContent = ini(p.n); $('pn').textContent = p.n; $('ph').textContent = p.h; $('ploc').textContent = p.l;
  $('xp').replaceChildren(...p.x.map(x => {
    const r = el('div', 'job'), d = el('div'); d.append(el('b', '', x[0]), el('p', '', x[1]), el('p', 'mut', x[2])); if (x[3]) d.append(el('p', 'd', x[3]));
    const t = el('span', 'tile', ini(x[1])); t.setAttribute('aria-hidden', 'true'); r.append(t, d); return r;
  }));
  $('reveal').hidden = $('next').hidden = true; $('choices').hidden = false;
  $('dt').textContent = 'Your call'; $('cnt').textContent = `Profile ${i + 1} of ${P.length}`; $('bar').style.width = i / P.length * 100 + '%';
  if (focus) { $('choices').querySelector('button').focus({ preventScroll: true }); if (innerWidth <= 880) $('game').scrollIntoView(); }
}
function answer(you) {
  dispatchEvent(new CustomEvent('judged', { detail: i + 1 }));
  const p = P[i], ok = you === p.team; if (ok) right++;
  const vs = el('div', 'vs'); [['You said', you], ['Team decided', p.team]].forEach(([k, v]) => { const d = el('div'); d.append(el('span', '', k), el('b', 'v' + V.indexOf(v), v)); vs.append(d); });
  $('reveal').replaceChildren(el('div', 'res ' + (ok ? 'ok' : 'no'), ok ? 'In line with the team' : 'The team saw it differently'), vs,
    ...p.c.map(([who, text]) => { const d = el('div', 'cm'); d.append(el('b', '', who), el('p', '', text)); return d; }));
  const last = i === P.length - 1;
  $('reveal').hidden = $('next').hidden = false; $('choices').hidden = true; $('bar').style.width = (i + 1) / P.length * 100 + '%';
  $('dt').textContent = 'Result'; $('cnt').textContent = last ? `You matched the team on ${right} of ${P.length}` : `Profile ${i + 1} of ${P.length}`;
  $('next').textContent = last ? 'Play again' : 'Next profile'; $('next').focus({ preventScroll: true });
  if (innerWidth <= 880) $('reveal').scrollIntoView({ block: 'center' });
}
$('choices').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) answer(b.dataset.c); });
$('next').addEventListener('click', () => { if (i === P.length - 1) { i = 0; right = 0; } else i++; show(true); });
// Same shortcuts as the real game: A, M and R
let near = false; new IntersectionObserver(e => near = e[0].isIntersecting, { threshold: .4 }).observe($('game'));
addEventListener('keydown', e => { if (!near || e.metaKey || e.ctrlKey || e.altKey || $('choices').hidden || e.target.matches('input')) return; const v = { a: V[0], m: V[1], r: V[2] }[e.key.toLowerCase()]; if (v) answer(v); });
show();
