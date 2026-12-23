// Small, scripted pieces of the three demos. The Reply Desk drafts and reasons, and the legal text match the real apps. The wrong phone number was added for this sample.
{
  const g = i => document.getElementById(i), heads = [...document.querySelectorAll('.dh button')], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  heads.forEach((h, i) => h.addEventListener('click', () => heads.forEach((o, j) => {
    const on = i === j; o.setAttribute('aria-expanded', on); o.closest('.dh').querySelector('.dt').hidden = !on; g('dp' + j).hidden = !on;
  })));

  // Reply Desk
  const put = (id, rows) => { g(id).querySelector('ul').replaceChildren(...rows.map(([ok, s]) => { const li = document.createElement('li'); li.className = ok ? 'ok' : 'bad'; li.textContent = s; return li; })); };
  let step = 0;
  g('rdgo').addEventListener('click', () => {
    step = (step + 1) % 3;
    const bad = step > 0; g('rd1').classList.toggle('out', bad); g('rd2').hidden = step < 2;
    put('rd1', bad ? [[0, 'Mentions $19, which is not in the facts'], [0, 'Promises something that is not in the facts']] : []);
    if (step === 2) put('rd2', [[1, 'Only prices it was given'], [1, 'No promises or discounts']]);
    g('rdgo').textContent = ['Check the draft', 'Send it back', 'Start over'][step];
    g('rdsay').textContent = ["Here's a first draft. Would you send it?", 'Rejected. It gets one rewrite.', 'Passed, so this is the one that goes out.'][step];
  });

  // Cite Desk
  const A = [['You must honor a recipient\u2019s opt-out request within 10 business days.', ' You can\u2019t charge a fee, require the recipient to give you any personally identifying information beyond an email address, or make the recipient take any step other than sending a reply email or visiting a single page on an Internet website as a condition for honoring an opt-out request.', 'FTC guide: Honor opt-out requests promptly'],
    ['These documents don\'t answer that.', ' Germany is in the EU, so I searched only the EU documents.', 'No passage was close enough, so there was no answer to give']];
  const qs = [...document.querySelectorAll('.qs button')], show = i => {
    qs.forEach((q, j) => q.setAttribute('aria-pressed', i === j));
    const p = document.createElement('p'), m = document.createElement('mark'), s = document.createElement('span'); m.textContent = A[i][0]; p.append(m, A[i][1]); s.textContent = A[i][2];
    g('cd').className = 'ans' + (i ? ' none' : ''); g('cd').replaceChildren(p, s);
    if (!calm) g('cd').animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' });
  };
  qs.forEach((q, i) => q.addEventListener('click', () => show(i))); show(0);

  // Lead Engine
  g('lego').addEventListener('click', () => {
    const on = !g('dp2').classList.contains('on'); g('dp2').classList.toggle('on', on);
    [...g('le').children].forEach((li, i) => { li.querySelector('i').textContent = !on ? '' : i < 2 ? 'On the page' : 'Not on the page, so left out'; });
    g('lego').textContent = on ? 'Start over' : 'Check it against the page';
    g('lesay').textContent = on ? 'Two kept, one left out.' : 'One of these isn\'t on the page.';
  });
}
