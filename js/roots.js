// GRAFTING: the new spell of Book Two. A word is built from its parts (prefix, root, suffix), each with its meaning
// on it, the way a gardener grafts one twig onto another. There is no penalty for a wrong try: the twigs say what they
// WOULD have made, which is usually funny. Grafts are not bee words, so they are never counted in the Word Tracker.
//   await graft({ job, parts: [['re-', 'again'], ...], answer: ['re-', 'memor'], makes: 'remember', why, tries: { 'un-+memor': '...' } })
// Every meaning used here must be in the table in STORY.md, with its source.
import { SFX, say } from './spell.js?v=1';

const css = document.createElement('style');
css.textContent = `
  #graft { position: fixed; inset: 0; z-index: 24; display: grid; place-items: end center; padding: 0 12px max(16px, env(safe-area-inset-bottom)); opacity: 0; visibility: hidden; transition: opacity .5s, visibility 0s .5s; background: linear-gradient(transparent 30%, rgba(8,5,14,.72)); }
  #graft.show { opacity: 1; visibility: visible; transition: opacity .5s; }
  #graft .sheet { width: min(760px, 96vw); background: radial-gradient(ellipse at 50% 20%, #fbf3dc, #ead9ae); color: #2a1a0a; border-radius: 18px; padding: 18px 22px 20px; box-shadow: 0 14px 60px #000, inset 0 0 46px rgba(140,100,40,.35); text-align: center; }
  #graft .kick { font: 700 14px 'Cinzel', serif; letter-spacing: .22em; color: #4c6420; } #graft .job { font-size: 23px; line-height: 1.3; margin: 4px 0 14px; } #graft .job b { color: #3b2370; }
  #graft .bed { display: flex; justify-content: center; gap: 10px; min-height: 78px; align-items: center; }
  #graft .hole { min-width: 128px; height: 74px; border: 2.5px dashed #a58a4c; border-radius: 14px; background: rgba(120,90,30,.1); display: grid; place-items: center; padding: 0; }
  #graft .hole.full { border-style: solid; border-color: transparent; background: none; }
  #graft .twigs { display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
  #graft .twig { min-width: 112px; min-height: 70px; border: 0; border-radius: 14px; padding: 8px 14px; cursor: pointer; color: #fff; background: linear-gradient(#5f7d2a, #45611f); box-shadow: 0 4px 0 #30450f, 0 8px 18px rgba(0,0,0,.3); font: 700 25px/1.05 'EB Garamond', serif; touch-action: manipulation; }
  #graft .twig.root { background: linear-gradient(#9a6430, #6e3f1a); box-shadow: 0 4px 0 #4c290e, 0 8px 18px rgba(0,0,0,.3); } #graft .twig.suf { background: linear-gradient(#5a72b8, #364a86); box-shadow: 0 4px 0 #263566, 0 8px 18px rgba(0,0,0,.3); }
  #graft .twig small { display: block; font: 400 17px 'EB Garamond', serif; margin-top: 3px; } #graft .twig:active { transform: translateY(3px); } #graft .twig.used { visibility: hidden; }
  #graft .hole .twig { width: 100%; height: 100%; min-width: 0; }
  #graft .msg { min-height: 52px; margin-top: 12px; font-size: 20px; line-height: 1.3; } #graft .made { font: 700 46px/1.1 'EB Garamond', serif; color: #3b2370; letter-spacing: .02em; animation: grow .8s cubic-bezier(.2,1.5,.4,1); }
  @keyframes grow { from { transform: scale(.2); opacity: 0; } } @keyframes wob { 25%,75% { transform: translateX(-8px); } 50% { transform: translateX(8px); } } #graft .bed.bad { animation: wob .4s; }
  #graft .btn { margin-top: 12px; }
  @media (max-width: 560px) { #graft .twig { min-width: 92px; font-size: 21px; padding: 8px 10px; } #graft .hole { min-width: 96px; } #graft .made { font-size: 36px; } }`;
document.head.appendChild(css);
const box = document.createElement('div'); box.id = 'graft'; box.innerHTML = '<div class="sheet" role="dialog" aria-label="Build a word"></div>'; document.body.append(box);

const kind = t => t.endsWith('-') ? '' : t.startsWith('-') ? 'suf' : 'root';
export function graft({ job, parts, answer, makes, why, tries = {}, done = 'It grows!' }) {
  window.__graftAnswer = answer;
  return new Promise(res => {
    const sheet = box.firstChild, put = answer.map(() => null); let busy = false, misses = 0;
    sheet.innerHTML = `<div class="kick">GRAFTING</div><div class="job">${job}</div><div class="bed">${answer.map((_, i) => `<div class="hole" data-hole="${i}"></div>`).join('')}</div>
      <div class="twigs">${parts.map(([t, m], i) => `<button class="twig ${kind(t)}" data-twig="${i}">${t}<small>${m}</small></button>`).join('')}</div><div class="msg" aria-live="polite">Tap the twigs to join them together.</div>`;
    const $$ = q => sheet.querySelectorAll(q), msg = sheet.querySelector('.msg'), bed = sheet.querySelector('.bed');
    function draw() {
      $$('.hole').forEach((h, i) => { const k = put[i]; h.classList.toggle('full', k !== null); h.innerHTML = k === null ? '' : `<button class="twig ${kind(parts[k][0])}" data-back="${i}">${parts[k][0]}<small>${parts[k][1]}</small></button>`; });
      $$('[data-twig]').forEach((b, i) => b.classList.toggle('used', put.includes(i)));
    }
    function check() {
      const got = put.map(k => parts[k][0]); busy = true;
      if (got.join('+') === answer.join('+')) {
        SFX.step(8);
        setTimeout(() => {
          SFX.cast(5); say(makes); bed.innerHTML = `<div class="made">${makes}</div>`; sheet.querySelector('.twigs').remove(); msg.innerHTML = why; sheet.querySelector('.kick').textContent = done;
          const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Keep it'; sheet.append(b); b.onclick = () => { box.classList.remove('show'); setTimeout(res, 500); };
        }, 450);
        return;
      }
      misses++; SFX.miss(); bed.classList.add('bad');
      const sorted = [...got].sort().join() === [...answer].sort().join();
      msg.innerHTML = (tries[got.join('+')] || (sorted ? 'Right twigs, wrong order! A twig that ends in a dash goes in front.' : 'Those won’t take. Read what each twig means, and try again.')) + (misses > 2 ? ` (<b>${answer[0]}</b> goes first.)` : '');
      setTimeout(() => { bed.classList.remove('bad'); put.fill(null); draw(); busy = false; }, 900);
    }
    sheet.onclick = e => {
      if (busy) return; const t = e.target.closest('[data-twig]'), b = e.target.closest('[data-back]');
      if (b) { put[+b.dataset.back] = null; draw(); return; }
      if (t) { const i = put.indexOf(null); if (i < 0) return; put[i] = +t.dataset.twig; SFX.step(i + 2); draw(); if (!put.includes(null)) check(); }
    };
    draw(); box.classList.add('show');
  });
}
