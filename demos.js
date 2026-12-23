// A scripted sample of the reply check. The drafts and the reasons are the ones the public demo gives.
if (document.getElementById('rdgo')) {
  const g = i => document.getElementById(i);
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
}
