/* Tap a screenshot to see it full size. */
(() => {
  const d = document.createElement('dialog'); d.className = 'zoom'; d.setAttribute('aria-label', 'Screenshot');
  d.innerHTML = '<button type="button" autofocus>Close</button><div tabindex="0"><img alt=""></div>'; document.body.append(d);
  const big = d.querySelector('img');
  document.querySelectorAll('.shot img,.media figure img').forEach(i => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'zb'; b.setAttribute('aria-label', 'Enlarge: ' + i.alt); i.replaceWith(b); b.append(i);
    b.onclick = () => { big.src = i.src; big.alt = i.alt; d.showModal(); };
  });
  d.onclick = e => { if (e.target !== big) d.close(); };
})();
