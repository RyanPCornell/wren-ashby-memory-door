"""Writes _test.html: the game plus a robot reader (never committed).
   http://localhost:7875/_test.html?scene=3#prologue
The robot taps through the dialogue, spells every word and takes a captioned snapshot of every line.
In the console: __sheet(first, count, columns) shows the snapshots, __hide() puts them away, __log holds the text.
Animation runs on a message loop, so it works even when the browser pane is hidden."""
import os, re
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
ROBOT = r"""<script>
{ const ch = new MessageChannel(), q = new Map(); let id = 0, last = 0;
  window.requestAnimationFrame = f => { q.set(++id, f); if (q.size === 1) ch.port2.postMessage(0); return id; }; window.cancelAnimationFrame = i => q.delete(i);
  ch.port1.onmessage = () => { const t = performance.now(); if (t - last < 22) { ch.port2.postMessage(0); return; } last = t; const l = [...q.values()]; q.clear(); l.forEach(f => f(t)); }; }
window.__shots = []; window.__log = []; window.__errs = []; addEventListener('error', e => __errs.push(String(e.message))); addEventListener('unhandledrejection', e => __errs.push(String(e.reason && e.reason.stack || e.reason)));
const H = () => window.__P || window.__C;
window.__snap = cap => { const E = H().E; E.composer.render(); const c = document.createElement('canvas'); c.width = 590; c.height = Math.round(590 * innerHeight / innerWidth); const x = c.getContext('2d'); x.drawImage(E.renderer.domElement, 0, 0, 590, c.height); x.fillStyle = 'rgba(0,0,0,.65)'; x.fillRect(0, c.height - 32, 590, 32); x.fillStyle = '#fff'; x.font = '15px Georgia'; x.fillText((__shots.length + 1) + ' ' + cap.slice(0, 84), 6, c.height - 11); __shots.push(c); };
window.__sheet = (a, n = 12, cols = 4) => { let d = document.getElementById('csheet'); if (!d) { d = document.createElement('div'); d.id = 'csheet'; d.style.cssText = 'position:fixed;inset:0;z-index:999;background:#222;display:grid;gap:3px;align-content:start'; document.body.append(d); } d.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)'; d.innerHTML = ''; __shots.slice(a, a + n).forEach(c => { c.style.width = '100%'; d.append(c); }); d.style.display = 'grid'; return __shots.length; };
window.__hide = () => { const d = document.getElementById('csheet'); if (d) d.style.display = 'none'; };
const $q = i => document.getElementById(i); let last = '', t0 = 0, lastS = '', began = false;
setInterval(() => {
  if (window.__pause || !H()) return; if (!began && !$q('start').disabled && !/manual/.test(location.search)) { began = true; $q('start').click(); return; }
  const g = $q('graft'); if (g && g.classList.contains('show')) { const b = g.querySelector('.btn'); if (b) { __log.push('GRAFT ' + g.innerText); b.click(); return; } const holes = g.querySelectorAll('.hole:not(.full)').length, A = window.__graftAnswer || ['re-', 'memor'], t = [...g.querySelectorAll('[data-twig]:not(.used)')].find(t => t.textContent.startsWith(A[A.length - holes])); if (t) t.click(); return; }
  const ch = $q('choice'); if (ch && ch.classList.contains('show')) { const b = ch.querySelector('button'); if (b) { __log.push('CHOICE ' + ch.innerText); b.click(); } return; }
  if (window.__HUB && __HUB.roaming) { const id = __HUB.ids()[0]; if (id) { __log.push('HUB ' + id); __HUB.go(id); } return; }
  if ($q('letter').classList.contains('show')) { const b = $q('paperGo'); if (b && !b.dataset.d) { b.dataset.d = 1; __log.push('PAPER ' + $q('letter').innerText); setTimeout(() => b.click(), 600); } return; }
  const pc = $q('panel').classList; if (!pc.contains('closed') && !pc.contains('away')) { const u = H().S.ui, s = u._state(); if (s.word && !s.busy) { const k = s.word.replace(/[^a-z]/gi, ''), sig = s.word + s.n + s.chain + s.warm; if (lastS !== sig) { lastS = sig; if ((s.n || 0) % 3 === 2 || s.chain === 4 || s.warm === 1) __snap('SPELL ' + s.word + ' ' + s.n + '/' + s.goal + ' chain ' + s.chain + ' warm ' + s.warm); } for (let i = s.typed.length; i < k.length; i++) u._key(k[i].toLowerCase()); u._key('enter'); } return; }
  if (!$q('talk').classList.contains('hide')) { const tx = $q('who').textContent + ': ' + $q('line').textContent; if (tx !== last) { last = tx; t0 = performance.now(); } else if (performance.now() - t0 > (window.__hold || 900)) { __snap(tx); __log.push(tx); last = ''; $q('talk').dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); } }
}, 80);
</script>
"""
h = open('index.html').read()
h = h.replace('<script type="importmap">', ROBOT + '<script type="importmap">', 1)
h = re.sub(r'main\.js\?v=\d+', 'main.js?v=t' + str(int(__import__('time').time())), h)
# always fetch fresh copies of every module first, so a test never runs yesterday's code
h = re.sub(r'<script type="module" src="(js/main\.js[^"]*)"></script>', lambda m: '<script type="module">await Promise.all(' + repr(sorted(f for f in os.listdir('js') if f.endswith('.js'))) + '.map(f => fetch("js/" + f + "?v=1", { cache: "reload" }).then(r => r.text()))); await import("./' + m.group(1) + '");</script>', h)
open('_test.html', 'w').write(h); print('ok')
