// Everything a chapter of Book Two needs, in one call, so that a chapter file is nothing but its story.
//   const C = await openChapter({ id: 'ch1', loading, blurb, rooms: () => ({ ... }) });
//   ... scenes as async functions ...
//   C.begin([scene1, scene2], { cue, start: ['room', 'shot'], next: {...} });
// The camera finds whoever is speaking by itself (say()); a line can still choose its own shot.
import * as THREE from 'three';
import * as TX from './tex.js?v=1';
import { makeEngine } from './engine.js?v=1';
import { seatOn } from './seat.js?v=1';
import { makeStory, V3, wait } from './story.js?v=1';
import { makeInkpup, makeToad } from './creatures.js?v=1';
import { makeCat } from './props.js?v=1';
import { holdBook } from './trainprops.js?v=1';
import { stealWord } from './blanks.js?v=1';
import { graft } from './roots.js?v=1';
import { music } from './music.js?v=1';
import { BOOK, PARTS } from './book.js?v=1';
import { personOf } from './folk.js?v=1';

const $ = id => document.getElementById(id);
export const B = (w, show) => `<b class="bee">${show || w}</b>`;   // a bee word from this book's block
export const NAMES = {
  wren: ['Wren', '#e8c46a'], theo: ['Theo', '#a8e08a'], mibs: ['Mibs', '#ff9a7a'], ada: ['Ada', '#9fe0ff'], cordelia: ['Cordelia', '#ff8a9a'], nell: ['Nell', '#ffd0e4'],
  mom: ['Mom', '#9fe0c8'], dad: ['Dad', '#ffb07a'], grandma: ['Grandma Rosalind', '#e8d8ff'], librarian: ['Mrs. Okafor-Lind', '#c8b0ff'], bell: ['Mr. Bellweather', '#9fc0ff'],
  vale: ['Archmistress Vale', '#c8b0ff'], quibble: ['Professor Quibble', '#ffd08a'], nightingale: ['Professor Nightingale', '#b8b0c8'], thimble: ['Professor Thimble', '#bfe0ff'], brack: ['Hilda Brack', '#d8b890'], wexley: ['Coach Wexley', '#ffc46a'],
  fern: ['Professor Fernhollow', '#a8e08a'], radish: ['Professor Radish', '#c8e87a'], reginald: ['Sir Reginald', '#c8d870'], comma: ['Comma', '#b8a8ff'], pudding: ['Pudding', '#f2a8b0'], sloth: ['The snack-cart sloth', '#d8b890'], margin: ['Margin', '#ffb46a'],
  pemberly: ['Lady Pemberly', '#f0c8a0'], redactor: ['The Redactor', '#c0c0cc'], blank: ['The wolf', '#e8ecff'], door: ['The Memory Door', '#ffcf7a'], everyone: ['Everyone', '#fff'],
  re: ['Re', '#b8e08a'], un: ['Un', '#b8e08a'], port: ['Port', '#e0b080'], scope: ['Scope', '#e0b080'], able: ['Able', '#a8bcff'], micro: ['Micro', '#b8e08a'], memor: ['Memor', '#ffe08a'],
  gus: ['Gus', '#9fd0ff'], priya: ['Priya', '#ffc0a0'],
};

const css = document.createElement('style');
css.textContent = `
  #letter .sheet.cardy { width: min(600px, 92vw); padding: 24px 30px 22px; background: #fffaf0; transform: scale(.94) rotate(var(--r, -1.5deg)); } #letter.show .sheet.cardy { transform: rotate(var(--r, -1.5deg)); }
  #letter .void { display: inline-block; vertical-align: -3px; height: 1.05em; min-width: 5.2em; background: repeating-linear-gradient(90deg, #fff 0 6px, #f1ece0 6px 12px); border: 1px solid #d8cdb2; border-radius: 3px; }
  #letter .bar { display: inline-block; vertical-align: -3px; height: 1.05em; background: #0c0a12; border-radius: 2px; }
  #letter .sheet.note { background: repeating-linear-gradient(#fbf3dc 0 35px, #d9c9a2 35px 36px); } #letter .sheet.note p { font: italic 22px/36px 'EB Garamond', serif; margin: 0; } #letter .sheet.note h3 { line-height: 36px; text-align: left; } #letter .sheet.note .go { margin-top: 20px; }
  #choice { position: fixed; left: 50%; bottom: max(120px, calc(env(safe-area-inset-bottom) + 110px)); transform: translateX(-50%); z-index: 9; display: none; gap: 14px; flex-wrap: wrap; justify-content: center; width: min(760px, 94vw); } #choice.show { display: flex; } #choice .btn { min-width: 200px; }
  #quests { position: fixed; left: max(16px, env(safe-area-inset-left)); top: max(16px, env(safe-area-inset-top)); z-index: 6; display: none; font: 600 15px 'Cinzel', serif; color: var(--parch); background: rgba(20,14,36,.8); border: 1px solid rgba(232,196,106,.45); border-radius: 14px; padding: 10px 16px; line-height: 1.55; }
  #quests b { color: var(--gold); } #quests .q { font: 16px 'EB Garamond', Georgia, serif; opacity: .95; } #quests .q.done { opacity: .55; text-decoration: line-through; } body.roam #quests { display: block; } body.roam #hud .place, body.roam #hud .hint { text-align: center; }`;
document.head.appendChild(css);
const mk = id => { const d = document.createElement('div'); d.id = id; document.body.appendChild(d); return d; };
const choiceBox = mk('choice'), questBox = mk('quests');

// ---------------------------------------------------------------- sounds, all made here
let AC = null; const ac = () => { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; };
export function tone(f, t0, dur, type = 'sine', vol = 0.1, slide) { const a = ac(), o = a.createOscillator(), g = a.createGain(), T = a.currentTime + t0; o.type = type; o.frequency.setValueAtTime(f, T); if (slide) o.frequency.exponentialRampToValueAtTime(slide, T + dur); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(vol, T + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, T + dur); o.connect(g).connect(a.destination); o.start(T); o.stop(T + dur + 0.05); }
export function hiss(t0, dur, vol = 0.08, hz = 1500) { const a = ac(), b = a.createBuffer(1, Math.max(1, Math.floor(a.sampleRate * dur)), a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = 0.7; f.frequency.value = hz; g.gain.value = vol; s.connect(f).connect(g).connect(a.destination); s.start(a.currentTime + t0); }
export const FX = {
  yip() { tone(900, 0, 0.12, 'triangle', 0.05, 1400); tone(1000, 0.16, 0.12, 'triangle', 0.04, 1500); }, growl() { tone(120, 0, 0.5, 'sawtooth', 0.03, 95); }, croak() { tone(140, 0, 0.18, 'sawtooth', 0.06, 90); tone(120, 0.22, 0.22, 'sawtooth', 0.06, 80); },
  rustle(n = 6, v = 0.1) { for (let k = 0; k < n; k++) hiss(k * 0.09 + Math.random() * 0.04, 0.08, v, 2600 + Math.random() * 2400); }, snap() { hiss(0, 0.07, 0.25, 3800); hiss(0.07, 0.12, 0.16, 1800); tone(210, 0, 0.12, 'square', 0.03, 90); },
  steal() { [1320, 1100, 880, 660].forEach((f, i) => tone(f, i * 0.16, 0.4, 'sine', 0.04, f * 0.7)); }, bonk() { tone(190, 0, 0.2, 'sine', 0.2, 110); hiss(0, 0.08, 0.1, 900); }, crunch() { for (let k = 0; k < 5; k++) hiss(k * 0.08, 0.06, 0.2, 1200 + k * 300); },
  eerie() { tone(392, 0, 2.2, 'sine', 0.04, 370); tone(587, 0.2, 2.0, 'sine', 0.03, 554); }, creak() { tone(180, 0, 0.5, 'sawtooth', 0.022, 260); hiss(0, 0.5, 0.03, 600); }, bang() { tone(70, 0, 0.3, 'sine', 0.3, 45); hiss(0, 0.2, 0.2, 500); },
  click() { hiss(0, 0.03, 0.2, 4200); }, pop() { tone(440, 0, 0.09, 'sine', 0.09, 1100); }, chime(f = 990) { tone(f, 0, 0.9, 'triangle', 0.05); tone(f * 1.5, 0.08, 0.8, 'sine', 0.04); }, squeak() { tone(1900, 0, 0.09, 'triangle', 0.05, 2500); tone(2100, 0.12, 0.08, 'triangle', 0.04, 2700); },
  whistle() { tone(740, 0, 1.4, 'square', 0.025); tone(932, 0, 1.4, 'square', 0.02); tone(1110, 0.02, 1.3, 'sine', 0.05); hiss(0, 1.4, 0.05); }, chuff(n = 8, gap = 0.4) { for (let k = 0; k < n; k++) hiss(k * gap, 0.25, 0.09); },
  bong(n = 1, gap = 0.55) { for (let k = 0; k < n; k++) { tone(196, k * gap, 1.6, 'sine', 0.14); tone(392, k * gap, 1.0, 'triangle', 0.04); tone(147, k * gap, 2, 'sine', 0.06); } }, whoosh(v = 1) { hiss(0, 0.7 * v, 0.14, 900); hiss(0.1, 0.6 * v, 0.1, 2000); },
  splash() { hiss(0, 1.2, 0.14, 900); tone(90, 0, 0.8, 'sine', 0.12, 50); }, rumble(d = 2) { tone(48, 0, d, 'sine', 0.22, 38); tone(64, 0.1, d, 'triangle', 0.08, 50); hiss(0, d, 0.06, 220); }, poof() { hiss(0, 0.5, 0.12); tone(600, 0, 0.3, 'sine', 0.05, 1200); },
  grow() { [262, 330, 392, 523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.7, 'triangle', 0.045)); }, bar() { tone(55, 0, 0.5, 'square', 0.05, 50); hiss(0, 0.12, 0.2, 300); }, giggle() { [880, 990, 880, 1040, 930].forEach((f, i) => tone(f, i * 0.1, 0.1, 'triangle', 0.04, f * 1.15)); },
  bell() { tone(1568, 0, 0.8, 'sine', 0.06); tone(2349, 0, 0.6, 'sine', 0.03); }, quack() { tone(300, 0, 0.16, 'sawtooth', 0.05, 220); }, ticktock(n = 4) { for (let k = 0; k < n; k++) hiss(k * 0.5, 0.03, 0.2, k % 2 ? 2600 : 3400); }, ding() { tone(1200, 0, 0.5, 'triangle', 0.05); },
};

export async function openChapter(o) {
  const part = PARTS.find(p => p[0] === '#' + o.id), KEY = part[3], label = part[1], title = part[2], at0 = PARTS.indexOf(part), next = PARTS[at0 + 1];
  document.body.classList.add('chapter'); document.title = `Wren Ashby: ${title}`;
  $('title').querySelector('.card').innerHTML = `<div class="series">${BOOK.series}</div><h1>Wren Ashby</h1><h2>${BOOK.sub}</h2><p class="pro">${label}: <i>${title}</i></p><p>${o.blurb}</p>
    <div class="btns"><button class="btn" id="start" disabled>Loading...</button><button class="btn ghost hide" id="restart">Start over</button></div>`;
  $('hud').classList.add('hide');
  const E = makeEngine($('c')); $('loading').textContent = o.loading || 'Turning the page...';
  const extra0 = o.setup ? await o.setup(E) : {}, R = o.rooms(E, extra0), S = await makeStory(E, R, { ...NAMES, ...(o.names || {}) }, extra0.opts || {});
  const { wren, CAST, enter, place, shot, addThing, clearPeople, walkTo, turnTo, tween, talk } = S, wa = wren.userData.A;
  E.bloom.threshold = 0.95; E.bloomBase = o.bloom ?? 0.4;
  S.hooks.enter.push(() => { E.scene.add(wren); Object.assign(wa, { sit: 0, act: null, look: 0, tilt: 0, face: null, gesture: null, speed: 0 }); wren.visible = true; wren.scale.setScalar(1); if (!extra0.keepFog) E.scene.fog = null; });

  S.quill.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) { if (m.emissiveIntensity) m.emissiveIntensity *= 0.25; if (m.color && m.type === 'MeshBasicMaterial') m.color.multiplyScalar(0.6); } });   // up close a glowing quill is only a glare
  // ---------------------------------------------------------------- people
  const head = p => { const h = p.userData.vrm && p.userData.vrm.humanoid.getRawBoneNode('head'); return h ? h.getWorldPosition(new THREE.Vector3()) : p.getWorldPosition(new THREE.Vector3()).add(V3(0, p.userData.eye ?? 0.4, 0)); };
  // cast('theo', [x, y, z, ry], { sit: seatTop, as: 'theo', ink, parent })
  async function cast(id, at, q = {}) {
    const p = await personOf(id, q); p.position.set(at[0], at[1] || 0, at[2]); p.rotation.y = at[3] || 0; if (p.userData.vrm.lookAt) p.userData.vrm.lookAt.target = E.camera;
    p.setTime(q.sit != null ? 'Sitting_Idle_Loop' : 'Idle_Loop', Math.random() * 3); (q.parent || S.room.g).add(p); S.people.push(p); if (q.sit != null) seatOn(p, at[0], at[2], q.sit, at[3] || 0, { back: 0.02 });
    CAST[q.as || id] = { p }; if (id === 'theo' && !q.noToad) toadOn(p); return p;
  }
  const castAll = async (list, q) => { for (const [id, at, qq] of list) await cast(id, at, { ...q, ...qq }); };
  function toadOn(theo) { const t = makeToad(); t.scale.setScalar(0.9); const ry = theo.rotation.y; theo.rotation.y = 0; theo.updateMatrixWorld(true); theo.userData.attach('head', t, V3(0, 0.24, 0)); theo.rotation.y = ry; S.tickers.add(t.tick); S.people.push(t); t.userData.eye = 0.06; CAST.reginald = { p: t }; return t; }
  const seat = (p, at, top) => seatOn(p, at[0], at[2], top, at[3] || 0, { back: 0.02 });
  function stand(p, at) { p.position.set(at[0], at[1] || 0, at[2]); if (at[3] != null) p.rotation.y = at[3]; p.userData.A.sit = 0; }
  function comma(x, z, ry = 0, y = 0) { const c = makeInkpup('#1c1430'); c.scale.setScalar(0.85); const st = new THREE.Mesh(new THREE.CircleGeometry(0.03, 5), new THREE.MeshBasicMaterial({ color: 0xffffff })); st.position.set(0, 0.36, 0.2); st.rotation.x = -0.6; c.add(st); c.position.set(x, y, z); c.rotation.y = ry; c.userData.eye = 0.22; addThing(c, null, 'comma'); return c; }
  function pudding(x, y, z, ry = 0) { const c = makeCat(); c.position.set(x, y, z); c.rotation.y = ry; c.userData.S.home.set(x, y, z); c.userData.eye = 0.25; addThing(c, null, 'pudding'); return c; }
  const toward = (p, q) => { const t = q.isObject3D ? q.position : q; return Math.atan2(t.x - p.position.x, t.z - p.position.z); };
  const look = (p, q, d = 0.4) => turnTo(p, toward(p, q), d);
  const P = id => CAST[id] && CAST[id].p;
  const face = (id, f) => { const p = P(id); if (p && p.userData.A) p.userData.A.face = f; };
  const gesture = (id, g, secs = 2.2) => { const p = P(id); if (!p) return; p.userData.A.gesture = g; setTimeout(() => { if (p.userData.A.gesture === g) p.userData.A.gesture = null; }, secs * 1000); };
  const act = (id, a, secs) => { const p = P(id); if (!p) return; p.userData.A.act = a; if (secs) setTimeout(() => { if (p.userData.A.act === a) p.userData.A.act = null; }, secs * 1000); };
  const hop = async (id, h = 0.25, d = 0.45) => { const p = P(id), y = p.position.y; await tween(d, (k, r) => { p.position.y = y + Math.sin(r * Math.PI) * h; }); p.position.y = y; };
  const go = (id, x, z, sp = 1.1, ry) => { const p = P(id); const s = p.userData.S, dest = { x, z, ry: ry ?? Math.atan2(x - p.position.x, z - p.position.z) }; p.userData.dest = dest; if (s && 'mode' in s) s.mode = 'walk'; return walkTo(p, x, z, sp).then(() => { if (p.userData.dest === dest) p.userData.dest = null; if (s && 'mode' in s) s.mode = 'idle'; if (ry != null) return turnTo(p, ry, 0.4); }); };

  // ---------------------------------------------------------------- a camera that finds the speaker
  function on(id, q0 = {}) { const { d, side, up } = { ...(P(id) && P(id).userData.on || {}), ...q0 };
    const p = typeof id === 'string' ? P(id) : id; if (!p) return null; p.updateWorldMatrix(true, true); const h = head(p), q = new THREE.Quaternion(); p.getWorldQuaternion(q); const f = V3(0, 0, 1).applyQuaternion(q); const go3 = p.userData.dest; if (go3) { h.x = go3.x; h.z = go3.z; f.set(Math.sin(go3.ry), 0, Math.cos(go3.ry)); } f.y = 0; f.normalize(); const r = V3(f.z, 0, -f.x);
    const tall = p.userData.vrm ? (h.y - p.getWorldPosition(new THREE.Vector3()).y) : 0.3, D = d ?? p.userData.camD ?? (p.userData.vrm ? (tall > 1.25 ? 1.35 : 1.15) : 1.0), lookY = p.userData.vrm ? h.y - 0.02 : h.y; const bn = S.room.box;
    const others = Object.values(CAST).map(c => c.p).filter(x => x && x !== p && x.visible && x.userData.vrm && x.parent).map(x => x.getWorldPosition(new THREE.Vector3()));
    let best = null, bs = 1e9; const cands = side != null ? [side] : [0.32, -0.32, 0.62, -0.62, 0.95, -0.95, 1.4, -1.4];
    for (const [i, s] of cands.entries()) for (const k of [1, 0.78]) { const a = Math.atan2(s, 1), c = h.clone().addScaledVector(f, Math.cos(a) * D * k).addScaledVector(r, Math.sin(a) * D * k); let cost = i * 0.5 + (1 - k) * 2;
      if (bn && (c.x < bn[0] || c.x > bn[1] || c.z < bn[2] || c.z > bn[3])) cost += 30;
      for (const q2 of others) { const ab = V3(h.x - c.x, 0, h.z - c.z), ap = V3(q2.x - c.x, 0, q2.z - c.z), t = Math.max(0, Math.min(1, ap.dot(ab) / ab.lengthSq())), dd = ap.addScaledVector(ab, -t).length(); if (dd < 0.36 && t < 0.85) cost += 12 * (0.45 - dd) + 4; }
      if (cost < bs) { bs = cost; best = c; } }
    best.y = h.y + (up ?? 0.12); return [best.toArray(), [h.x, lookY, h.z]];
  }
  // both of them (or all of them) in one picture, seen from the side they are facing
  function group(ids, { d, up = 0.45, from } = {}) {
    const ps = ids.map(P).filter(Boolean), hs = ps.map(head), m = hs.reduce((a, b) => a.add(b), V3(0, 0, 0)).divideScalar(hs.length), f = V3(0, 0, 0); ps.forEach(p => { const q = new THREE.Quaternion(); p.getWorldQuaternion(q); f.add(V3(0, 0, 1).applyQuaternion(q)); }); f.y = 0;
    const w = Math.max(...hs.map(h => h.distanceTo(m))); if (from) f.set(...from); if (f.length() < 0.5) { const s = hs[1] ? hs[1].clone().sub(hs[0]) : V3(1, 0, 0); f.set(-s.z, 0, s.x); if (f.dot(E.camera.position.clone().sub(m)) < 0) f.negate(); } f.normalize();
    const D = d ?? 1.35 + w * 1.5, c = m.clone().addScaledVector(f, D); c.y = m.y + up; const bn = S.room.box; if (bn) { c.x = Math.min(bn[1], Math.max(bn[0], c.x)); c.z = Math.min(bn[3], Math.max(bn[2], c.z)); } return [c.toArray(), [m.x, m.y - 0.14, m.z]];
  }
  // talk(), with the camera cutting to each new speaker. keep: true holds the current picture.
  async function say(lines) {
    let last = null; const out = lines.map(L => { const [who, text, q = {}] = L, n = { ...q }; const before = n.do;
      n.do = () => { if (typeof q.shot === 'function') shot(q.shot(), q.cut !== false); else if (q.on) shot(on(q.on, q), true); else if (q.group) shot(group(q.group, q), q.cut !== false); else if (!q.shot && !q.keep && who && who !== last && P(who)) { const s = on(who, q); if (s) shot(s, true); } else if (q.shot) { shot(q.shot, q.cut); } if (who) last = who; else if (q.shot || q.group || q.on) last = null; before && before(); };
      delete n.shot; return [who, text, n]; });
    await talk(out);
  }
  const line = (who, text, q) => say([[who, text, q]]);

  // ---------------------------------------------------------------- props and small magic
  const puffTex = TX.glowSprite('rgba(255,255,255,1)', 'rgba(220,200,255,0.5)');
  function puff(at, col = '#c8a8ff', n = 10, size = 0.35) { const a = at.isObject3D ? at.getWorldPosition(new THREE.Vector3()) : at; for (let k = 0; k < n; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })), v = new THREE.Vector3().randomDirection().multiplyScalar(0.5 + Math.random() * 0.5); s.position.copy(a); E.scene.add(s); tween(0.9 + Math.random() * 0.5, (kk, r) => { s.position.copy(a).addScaledVector(v, kk); s.scale.setScalar(size * (0.4 + kk)); s.material.opacity = (1 - r) * 0.7; }).then(() => { s.removeFromParent(); s.material.dispose(); }); } }
  function sparkle(at, col = '#ffe2a0', n = 24, sp = 1.6) { const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), v = []; for (let i = 0; i < n; i++) { p.set([at.x, at.y, at.z], i * 3); v.push(new THREE.Vector3().randomDirection().multiplyScalar(sp * Math.random())); } g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const m = new THREE.PointsMaterial({ size: 0.06, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), pts = new THREE.Points(g, m); pts.frustumCulled = false; E.scene.add(pts); tween(1.2, (k, r) => { for (let i = 0; i < n; i++) { p[i * 3] += v[i].x * 0.016; p[i * 3 + 1] += v[i].y * 0.016; p[i * 3 + 2] += v[i].z * 0.016; } g.attributes.position.needsUpdate = true; m.opacity = 1 - r; }).then(() => { pts.removeFromParent(); g.dispose(); m.dispose(); }); }
  const steal = async (word, who, thief, secs = 1.5) => { const a = head(P(who)); a.y += 0.12; const b = thief.isVector3 ? thief : thief.userData.head ? thief.userData.head.getWorldPosition(new THREE.Vector3()) : thief.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.6, 0)); FX.steal(); await stealWord(E.scene, word, a, b, secs); FX.snap(); };
  const giveBack = async (word, from, who, secs = 1.4) => { const b = head(P(who)); b.y += 0.12; FX.grow(); await stealWord(E.scene, word, from.isVector3 ? from : from.getWorldPosition(new THREE.Vector3()), b, secs); sparkle(b); FX.chime(1180); };
  const add = (obj, x = 0, y = 0, z = 0, ry = 0, name) => { obj.position.set(x, y, z); obj.rotation.y = ry; addThing(obj, null, name); return obj; };
  function paper(html, button, cls = '', tilt = -1) { return new Promise(res => { $('letter').innerHTML = `<div class="sheet ${cls}" style="--r:${tilt}deg">${html}<button class="btn go" id="paperGo">${button}</button></div>`; FX.rustle(3, 0.06); requestAnimationFrame(() => $('letter').classList.add('show')); $('paperGo').onclick = () => { $('letter').classList.remove('show'); setTimeout(res, 550); }; }); }
  function choose(list) { return new Promise(res => { choiceBox.innerHTML = list.map((t, i) => `<button class="btn ${i ? 'ghost' : ''}" data-i="${i}">${t}</button>`).join(''); choiceBox.classList.add('show'); choiceBox.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; choiceBox.classList.remove('show'); choiceBox.onclick = null; res(+b.dataset.i); }; }); }
  const dark = async (mid, secs = 0.8) => { $('card').innerHTML = ''; $('card').classList.add('show'); await wait(1.0); if (mid) await mid(); await wait(secs); $('card').classList.remove('show'); await wait(0.5); };

  // ---------------------------------------------------------------- exploring: tap the floor to walk, tap a marker to talk
  // await explore({ place, spots: [{ id, at: () => Vector3, r, h, quest: 'shown in the list', run }], walk, off, done: 'what to do when all are finished' })
  async function explore(x) {
    const marks = {}, done = {}, ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), floor = new THREE.Plane(V3(0, 1, 0), 0), canvas = E.renderer.domElement, Bn = x.walk; let roaming = false, goal = null, busy = false, dn = null, finish; const over = new Promise(r => { finish = r; });
    const marker = (txt, col) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = col; g.beginPath(); g.arc(64, 64, 46, 0, 7); g.fill(); g.strokeStyle = '#2a1a0a'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#2a1a0a'; g.font = '700 64px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 64, 70); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.scale.set(0.36, 0.36, 1); s.renderOrder = 9; return s; };
    x.spots.forEach(s => { s.mark = marker(s.quest ? '!' : '…', s.quest ? '#f2c94c' : '#e8e0f8'); s.proxy = new THREE.Mesh(new THREE.CylinderGeometry(s.r, s.r, 2.4, 12), new THREE.MeshBasicMaterial({ visible: false })); E.scene.add(s.mark, s.proxy); });
    const list = x.spots.filter(s => s.quest), count = () => list.filter(s => done[s.id]).length, draw = () => { questBox.innerHTML = `${x.title || 'To do'} <b>${count()} / ${list.length}</b>` + list.map(s => `<div class="q ${done[s.id] ? 'done' : ''}">${s.quest}</div>`).join(''); };
    const ahead = new THREE.Object3D(); E.scene.add(ahead);
    const pd = e => { dn = { x: e.clientX, y: e.clientY }; }, pu = e => { if (!roaming || busy || !dn || Math.hypot(e.clientX - dn.x, e.clientY - dn.y) > 10) return; ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, E.camera);
      const hit = ray.intersectObjects(x.spots.map(s => s.proxy))[0]; if (hit) { go2(x.spots.find(s => s.proxy === hit.object)); return; } const pt = new THREE.Vector3(); if (ray.ray.intersectPlane(floor, pt)) goal = { x: pt.x, z: pt.z }; };
    const go2 = s => { if (s.stand) { goal = { x: s.stand[0], z: s.stand[1], spot: s }; return; } const p = s.at(), d = V3(wren.position.x - p.x, 0, wren.position.z - p.z); if (d.length() < 0.01) d.set(0, 0, 1); d.normalize(); goal = { x: p.x + d.x * (s.r + 0.45), z: p.z + d.z * (s.r + 0.45), spot: s }; };
    canvas.addEventListener('pointerdown', pd); canvas.addEventListener('pointerup', pu);
    const loop = (dt, t) => {
      x.spots.forEach((s, i) => { const p = s.at(); s.mark.position.set(p.x, (p.y || 0) + (s.h || 1.8) + Math.sin(t * 2.5 + i) * 0.05, p.z); s.mark.visible = roaming && !(s.quest && done[s.id]); s.proxy.position.set(p.x, 1.2, p.z); });
      const c = P('comma'); if (c && x.comma !== false) { const bk = V3(wren.position.x - Math.sin(wren.rotation.y) * 0.55 + 0.25, c.position.y, wren.position.z - Math.cos(wren.rotation.y) * 0.55), d = bk.sub(c.position); d.y = 0; const L = d.length(); if (L > 0.12 && roaming) { d.normalize(); c.position.addScaledVector(d, Math.min(L, (L > 1.2 ? 2.6 : 1.4) * dt)); c.rotation.y = Math.atan2(d.x, d.z); c.userData.S.mode = 'walk'; } else c.userData.S.mode = 'idle'; }
      ahead.position.set(wren.position.x, 0.95, wren.position.z); if (!roaming || !goal) return;
      const gx = Math.min(Bn[1], Math.max(Bn[0], goal.x)), gz = Math.min(Bn[3], Math.max(Bn[2], goal.z)), d = V3(gx - wren.position.x, 0, gz - wren.position.z), L = d.length(); goal.t = (goal.t || 0) + dt;
      if (L < 0.09 || goal.t > 12) { wa.speed = 0; const s = goal.spot; goal = null; if (s) meetSpot(s); return; }
      d.normalize(); const sp = L > 1.5 ? 2.2 : 1.1; wren.position.addScaledVector(d, Math.min(L, sp * dt)); for (const [c2, r] of (x.obstacles ? x.obstacles() : [])) { const q = V3(wren.position.x - c2.x, 0, wren.position.z - c2.z), ql = q.length(); if (ql < r + 0.3 && ql > 0.001) wren.position.addScaledVector(q.normalize(), r + 0.3 - ql); }
      wren.position.x = Math.min(Bn[1], Math.max(Bn[0], wren.position.x)); wren.position.z = Math.min(Bn[3], Math.max(Bn[2], wren.position.z)); let dy = Math.atan2(d.x, d.z) - wren.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); wren.rotation.y += dy * Math.min(1, dt * 9); wa.speed = sp > 1.5 ? 3 : 0.8; };
    function roam(v) { roaming = v; document.body.classList.toggle('roam', v); $('hud').classList.toggle('hide', !v); if (v) { $('hud').querySelector('.place').textContent = x.place; $('hud').querySelector('.hint').textContent = 'Tap the floor to walk · Tap a ! to help · Drag to look'; const b = S.room.box; S.cam.bounds = b ? { minX: b[0], maxX: b[1], minZ: b[2], maxZ: b[3] } : null; S.cam.follow = ahead; S.cam.followOff.set(...(x.off || [0, 2.0, 3.4])); S.cam.rate = 1.6; S.cam.yaw = S.cam.pitch = 0; draw(); } else S.cam.bounds = null; }
    async function meetSpot(s) { if (busy) return; busy = true; roam(false); wa.speed = 0; const p = s.at(); await turnTo(wren, toward(wren, p), 0.35); const r = await s.run(!!done[s.id]); wa.face = null; if (s.quest) done[s.id] = true; busy = false; if (list.length && count() === list.length && (!x.exit || r === 'go')) finish(); else if (r === 'go') finish(); else roam(true); }
    S.extra.add(loop); window.__HUB = { go: id => { if (!busy) go2(x.spots.find(s => s.id === id)); }, ids: () => x.spots.filter(s => s.quest ? !done[s.id] : (s.id === x.exit)).map(s => s.id), get roaming() { return roaming && !goal; } };
    roam(true); await over; window.__HUB = null; S.extra.delete(loop); roam(false); canvas.removeEventListener('pointerdown', pd); canvas.removeEventListener('pointerup', pu); x.spots.forEach(s => s.mark && (s.mark.removeFromParent(), s.proxy.removeFromParent())); ahead.removeFromParent();
  }

  // ---------------------------------------------------------------- the title page, saving, and the end card
  const save = n => { try { localStorage.setItem(KEY, JSON.stringify({ scene: n })); } catch (e) {} };
  function begin(RUN, x) {
    enter(x.start[0]); if (S.room.spots.wren) place(wren, S.room.spots.wren); shot(x.start[1], true); $('loading').remove();
    let at = 0; try { at = JSON.parse(localStorage.getItem(KEY) || '{}').scene || 0; } catch (e) {} const j = new URLSearchParams(location.search).get('scene'); if (j !== null) at = Math.max(0, Math.min(RUN.length - 1, +j));
    music.cue(x.cue || 'theme'); const b = $('start'); b.disabled = false; b.textContent = at > 0 && at < RUN.length ? `Continue ${label}` : `Begin ${label}`; if (at > 0) $('restart').classList.remove('hide');
    const play = async from => { $('title').classList.add('gone'); for (let i = from; i < RUN.length; i++) { clearPeople(); await RUN[i](); save(i + 1); } if (x.last) return x.last(); endCard(x); };
    b.onclick = () => play(at >= RUN.length ? 0 : at); $('restart').onclick = () => { save(0); play(0); }; window.__P = { E, R, S, C, RUN, play };
  }
  function endCard(x) {
    let n = 0; try { n = Object.keys(JSON.parse(localStorage.getItem('wren2-spelled') || '{}')).length; } catch (e) {}
    $('end').querySelector('div').innerHTML = `<div class="kick">END OF ${label.toUpperCase()}</div><h2>${next ? 'Next: ' + next[2] : 'The End'}</h2><p>${x.next || ''} You have spelled <b>${n}</b> of this book’s 400 bee words so far.</p>
      <div class="btns">${next ? `<a class="btn" href="${next[0]}">${/^Chapter/.test(next[1]) ? 'Begin ' + next[1] : 'Begin ' + next[2]}</a>` : '<a class="btn" href="./">Back to the cover</a>'}<button class="btn ghost" id="again">Play ${label} again</button></div>`;
    $('end').classList.add('show'); $('again').onclick = () => { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); }; if (!next) $('end').querySelector('a').onclick = e => { e.preventDefault(); window.__menu.go(''); };
  }
  // a strong spell fills the screen with light for a moment: let it clear before anyone speaks
  const castSpell = async (...a) => { const n = await S.castSpell(...a); await wait(2.6); return n; };
  const book = id => { const b = holdBook(P(id)); S.tickers.add(b.tick); S.people.push({ parent: null, dispose() { S.tickers.delete(b.tick); b.book.removeFromParent(); } }); return b; };
  const C = { ...S, book, castSpell, get room() { return S.room; }, E, R, S, THREE, V3, wait, wa, B, FX, tone, hiss, music, graft, cast, castAll, toadOn, seat, stand, comma, pudding, toward, look, P, face, gesture, act, hop, go, on, group, say, line, puff, sparkle, steal, giveBack, add, paper, choose, dark, explore, save, begin, head, extra0,
    hole: '<span class="void" role="img" aria-label="blank space"></span>', bar: n => `<span class="bar" style="width:${n * 0.62}em" role="img" aria-label="covered by a black bar"></span>` };
  return C;
}
