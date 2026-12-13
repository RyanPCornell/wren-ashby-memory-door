// The cover of the book: the first page everyone sees.
// The old maple on Maple Street at night, with a door in its trunk that was never there before. Light runs in along the
// roots, and the falling leaves turn into letters. Wren and Comma stand in front of it. A new reader gets "Open the Book" (the Prologue); a returning reader gets "Continue".
// The same tree and door are on the Home Screen icon.
import * as THREE from 'three';
import * as TX from './tex.js?v=1';
import { makeEngine } from './engine.js?v=1';
import { makeVRMPerson } from './vrm.js?v=1';
import { makeSpellUI } from './spell.js?v=1';
import { WORDS } from './block.js?v=1';
import { makeQuill } from './hall.js?v=1';
import { makeInkpup } from './creatures.js?v=1';
import { music } from './music.js?v=1';
import { ART, BOOK } from './book.js?v=1';

const $ = id => document.getElementById(id);
document.body.classList.add('cover'); $('hud').classList.add('hide');
const css = document.createElement('style');
css.textContent = `
  body.cover #title { pointer-events: none; display: block; background: linear-gradient(rgba(7,5,18,.72), rgba(7,5,18,.35) 24%, transparent 40%, transparent 74%, rgba(5,4,12,.8)); transition: opacity .9s; }
  body.cover #title .top { position: absolute; left: 0; right: 0; top: calc(max(12px, env(safe-area-inset-top)) + 4.2vh); text-align: center; padding: 0 20px; }
  body.cover #title h1 { font-size: clamp(50px, min(11vw, 15vh), 128px); margin-top: 8px; }
  body.cover #title h2 { font-size: clamp(25px, min(4.4vw, 5.6vh), 48px); margin: 2px 0 0; text-shadow: 0 2px 14px #000; }
  body.cover #title .btns { position: absolute; left: 0; right: 0; bottom: max(20px, env(safe-area-inset-bottom)); pointer-events: none; }
  body.cover #title .btn { pointer-events: auto; } body.cover #mHome, body.cover #meter { display: none !important; }
  @media (max-width: 940px) { body.cover #title .btns { bottom: calc(max(22px, env(safe-area-inset-bottom)) + 66px); } body.cover #title .series { letter-spacing: .3em; font-size: 13px; } body.cover #title .top { top: calc(max(12px, env(safe-area-inset-top)) + 64px); } }
  body.cover #trackBtn, body.cover #musicBtn { z-index: 21; } body.cover.leaving #trackBtn, body.cover.leaving #musicBtn, body.cover.leaving #menuBar { opacity: 0; transition: opacity .6s; pointer-events: none; }
  #flood { position: fixed; inset: 0; z-index: 40; pointer-events: none; opacity: 0; background: radial-gradient(ellipse at 50% 58%, #fff 0, #fff0d4 45%, #f4c98a 100%); }`;
document.head.appendChild(css);
$('title').innerHTML = `<div class="top"><div class="series">${BOOK.series}</div><h1>Wren Ashby</h1><h2>${BOOK.sub}</h2></div><div class="btns"></div>`;
const flood = document.createElement('div'); flood.id = 'flood'; document.body.append(flood);

const E = makeEngine($('c')), { scene, camera } = E;
makeSpellUI(WORDS, null);   // wires up the Word Tracker
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });
const add = (p, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
const rnd = TX.rng(77), ticks = [];

// ---------------------------------------------------------------- an autumn night on Maple Street
const AMBER = [2.1, 1.35, 0.5];
{ const c = document.createElement('canvas'); c.width = 8; c.height = 512; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#070b24'); g.addColorStop(0.34, '#14173f'); g.addColorStop(0.47, '#3a2450'); g.addColorStop(0.52, '#5c3048'); g.addColorStop(0.56, '#120c1c'); x.fillStyle = g; x.fillRect(0, 0, 8, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; add(scene, new THREE.SphereGeometry(120, 32, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false })).castShadow = false; }
const glow = TX.glowSprite('rgba(255,255,255,1)', 'rgba(255,225,190,0.45)');
for (const [n, size] of [[380, 0.7], [50, 1.9]]) { const p = []; for (let k = 0; k < n; k++) { const a = (rnd() - 0.5) * 2.6, r = 85; p.push(Math.sin(a) * r, 8 + Math.pow(rnd(), 0.8) * 58, -Math.cos(a) * r); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); const m = new THREE.PointsMaterial({ map: glow, size, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, color: 0xfff0dd });
  scene.add(new THREE.Points(g, m)); if (size > 1) ticks.push((dt, t) => { m.opacity = 0.75 + Math.sin(t * 1.3) * 0.25; }); }
{ // the sleeping houses across the road, with one or two lamps still on
  const c = document.createElement('canvas'); c.width = 2048; c.height = 256; const x = c.getContext('2d'); let px0 = -20, k = 0;
  while (px0 < 2048) { const w = 120 + rnd() * 60, h = 66 + rnd() * 34, top = 256 - h; x.fillStyle = k % 2 ? '#15102a' : '#1a1330'; x.fillRect(px0 + 8, top, w - 16, h); x.beginPath(); x.moveTo(px0 - 4, top); x.lineTo(px0 + w / 2, top - 44 - rnd() * 16); x.lineTo(px0 + w + 4, top); x.fill(); x.fillRect(px0 + w * 0.68, top - 46, 13, 34);
    for (let q = 0; q < 3; q++) { x.fillStyle = rnd() < 0.4 ? '#ffc36a' : '#2a2044'; x.fillRect(px0 + 22 + q * (w - 50) / 2.4, top + 18, 15, 19); }
    px0 += w + 8 + rnd() * 50; k++; }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = add(scene, new THREE.PlaneGeometry(56, 7), new THREE.MeshBasicMaterial({ map: t, transparent: true, fog: false }), 0, 3.2, -22); m.castShadow = false; }

// ---------------------------------------------------------------- the old maple
function barkTex() { const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const x = c.getContext('2d'), r = TX.rng(404); x.fillStyle = '#6d4c3a'; x.fillRect(0, 0, 1024, 1024);
  for (let k = 0; k < 520; k++) { const x0 = r() * 1024, y0 = r() * 1024, len = 120 + r() * 320, dark = r() < 0.6; x.strokeStyle = dark ? 'rgba(34,20,18,' + (0.25 + r() * 0.5) + ')' : 'rgba(176,132,98,' + (0.12 + r() * 0.3) + ')'; x.lineWidth = dark ? 3 + r() * 9 : 2 + r() * 5; x.lineCap = 'round';
    for (const ox of [-1024, 0, 1024]) for (const oy of [-1024, 0, 1024]) { x.beginPath(); x.moveTo(x0 + ox, y0 + oy); x.bezierCurveTo(x0 + ox + 22 * Math.sin(k), y0 + oy + len * 0.33, x0 + ox - 22 * Math.cos(k), y0 + oy + len * 0.66, x0 + ox + 8, y0 + oy + len); x.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const b = t.clone(); b.colorSpace = THREE.NoColorSpace; return [t, b]; }
const [bk, bb] = barkTex(); const barkM = std('#ffffff', { map: bk, bumpMap: bb, bumpScale: 3, roughness: 0.95 });
const TZ = -1.9;   // where the tree stands
const ridge = a => 0.5 + 0.5 * Math.cos(a * 7 + Math.sin(a * 3) * 0.9);
const front = a => Math.min(1, Math.max(0, (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) - 0.5) / 0.3));   // no root may grow up in front of the door
const trunkR = (a, y) => 1.72 - 0.085 * Math.min(y, 4) + Math.max(0, y - 4) * 0.16 + front(a) * Math.exp(-y * 1.9) * (0.35 + 0.95 * Math.pow(ridge(a), 2)) + 0.07 * Math.sin(a * 13 + y * 0.7) + 0.05 * Math.sin(a * 23 - y * 0.9);
{ const A = 144, Y = 48, TOP = 8.5, pos = [], uv = [], idx = []; for (let j = 0; j <= Y; j++) for (let i = 0; i <= A; i++) { const a = i / A * Math.PI * 2, y = Math.pow(j / Y, 1.5) * TOP, r = trunkR(i === A ? 0 : a, y); pos.push(Math.sin(a) * r, y, Math.cos(a) * r * 0.9); uv.push(i / A * 5, y / 2.6); }
  for (let j = 0; j < Y; j++) for (let i = 0; i < A; i++) { const p = j * (A + 1) + i, q = p + A + 1; idx.push(p, p + 1, q, p + 1, q + 1, q); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); add(scene, g, barkM, 0, 0, TZ); }
const limb = (pts, r0, r1) => { const cu = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), g = new THREE.TubeGeometry(cu, 26, 1, 12, false), p = g.attributes.position, v = new THREE.Vector3(), o = new THREE.Vector3(), uv = g.attributes.uv;
  for (let k = 0; k < p.count; k++) { const f = Math.floor(k / 13) / 26; cu.getPointAt(Math.min(1, f), o); v.fromBufferAttribute(p, k).sub(o).multiplyScalar(r0 + (r1 - r0) * Math.pow(f, 0.8)).add(o); p.setXYZ(k, v.x, v.y, v.z); uv.setXY(k, uv.getY(k) * 1.2, f * 2.4); } g.computeVertexNormals(); return [add(scene, g, barkM), cu]; };
limb([[-1.0, 3.5, TZ], [-2.3, 4.5, TZ + 0.2], [-3.9, 5.0, TZ + 0.5], [-5.6, 5.9, TZ + 0.2]], 0.62, 0.16); limb([[1.0, 3.7, TZ], [2.2, 4.6, TZ + 0.1], [3.8, 4.9, TZ + 0.4], [5.8, 5.6, TZ]], 0.6, 0.15);
limb([[-2.6, 4.7, TZ + 0.2], [-3.1, 5.6, TZ], [-3.3, 6.8, TZ]], 0.3, 0.1); limb([[2.6, 4.7, TZ + 0.2], [3.2, 5.7, TZ], [3.3, 6.9, TZ]], 0.3, 0.1);

// its roots run out across the grass, and a thread of light runs along each one
const veinM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 0.95, 0.35), transparent: true, opacity: 0.85 }), pulses = [];
for (const [a, len, w] of [[-1.35, 3.6, 0.5], [-0.82, 3.2, -0.5], [0.82, 3.2, 0.5], [1.35, 3.7, -0.4], [-1.8, 3.4, 0.3], [1.8, 3.4, -0.3]]) {
  const at = (d, y) => { const b = a + Math.sin(d * 1.7) * 0.10 * w; return [Math.sin(b) * d, y, TZ + Math.cos(b) * d * 0.95]; }, [, cu] = limb([at(1.5, 0.42), at(2.1, 0.17), at(2.7, 0.06), at(1.5 + len * 0.72, 0.0), at(1.5 + len, -0.12)], 0.34, 0.07);
  const up = []; for (let k = 0; k <= 18; k++) { const f = k / 18 * 0.86, p = cu.getPointAt(f); p.y += 0.34 + (0.07 - 0.34) * Math.pow(f, 0.8) + 0.004; up.push(p); }
  const vc = new THREE.CatmullRomCurve3(up); add(scene, new THREE.TubeGeometry(vc, 60, 0.011, 6), veinM).castShadow = false;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffb84e, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.setScalar(0.34); scene.add(s); pulses.push({ s, vc, o: rnd() }); }
ticks.push((dt, t) => pulses.forEach(p => { const k = (t * 0.13 + p.o) % 1; p.s.position.copy(p.vc.getPointAt(1 - k)); p.s.position.y += 0.03; p.s.material.opacity = Math.sin(k * Math.PI) * 0.9; }));   // the light travels IN, toward the door

// ---------------------------------------------------------------- the Memory Door, grown into the trunk
const W2 = 0.84, SPRING = 1.45;
const arch = (w, sp, y0 = 0) => { const s = new THREE.Shape(); s.moveTo(-w, y0); s.lineTo(-w, sp); s.absarc(0, sp, w, Math.PI, 0, true); s.lineTo(w, y0); s.closePath(); return s; };
const gate = new THREE.Group(); gate.position.set(0, 0.16, TZ + 1.62); scene.add(gate);
const lightM = new THREE.MeshBasicMaterial({ color: new THREE.Color(...AMBER) });
{ // the lip of bark that has healed around the frame, the way a tree grows around a fence rail
  const pts = [[-W2 - 0.2, -0.2, 0.02]]; for (let k = 0; k <= 4; k++) pts.push([-W2 - 0.13 + Math.sin(k * 2) * 0.02, k * SPRING / 4, 0.08]); for (let k = 1; k < 12; k++) { const a = Math.PI * (1 - k / 12), r = W2 + 0.13 + Math.sin(k * 2.3) * 0.02; pts.push([Math.cos(a) * r, SPRING + Math.sin(a) * r, 0.08 - Math.sin(a) * 0.06]); } for (let k = 4; k >= 0; k--) pts.push([W2 + 0.13 + Math.cos(k * 2) * 0.02, k * SPRING / 4, 0.08]); pts.push([W2 + 0.2, -0.2, 0.02]);
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 90, 0.16, 12, false), uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getY(k) * 0.5, uv.getX(k) * 2.4); add(gate, g, barkM); }
add(gate, new THREE.ShapeGeometry(arch(W2 + 0.04, SPRING), 32), lightM, 0, 0, 0.05).castShadow = false;
const plankM = [0, 1, 2].map(k => std(['#a8703f', '#95602f', '#b57c48'][k], { map: bk, bumpMap: bb, bumpScale: 1, roughness: 0.75 }));
for (let k = 0; k < 5; k++) { // five planks under one arch, with light between them
  const w = (W2 - 0.03) * 2 / 5, x0 = -(W2 - 0.03) + k * w + 0.008, x1 = x0 + w - 0.016, R = W2 - 0.03, top = x => SPRING + Math.sqrt(Math.max(0, R * R - x * x)), s = new THREE.Shape(); s.moveTo(x0, 0.05); s.lineTo(x0, top(x0)); for (let q = 1; q <= 8; q++) { const x = x0 + (x1 - x0) * q / 8; s.lineTo(x, top(x)); } s.lineTo(x1, 0.05); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2 }), uv = g.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, uv.getX(q) * 0.45 + k * 0.23, uv.getY(q) * 0.22); add(gate, g, plankM[k % 3], 0, 0, 0.07); }
const brass = std('#d8a850', { metalness: 0.8, roughness: 0.32 });
for (const y of [0.42, 1.5]) { const w = W2 - 0.1; add(gate, new THREE.BoxGeometry(w * 2, 0.075, 0.025), brass, 0, y, 0.15); for (let k = 0; k < 5; k++) add(gate, new THREE.SphereGeometry(0.024, 10, 8), brass, -w + 0.1 + k * (w * 2 - 0.2) / 4, y, 0.165); }
const ring = add(gate, new THREE.TorusGeometry(0.115, 0.018, 12, 36), brass, 0.5, 0.92, 0.175); add(gate, new THREE.SphereGeometry(0.045, 16, 12), brass, 0.5, 1.035, 0.165);
{ // a leaf-shaped window, with the lamp of the library behind it
  const s = leafShape(0.3); const m = add(gate, new THREE.ShapeGeometry(s), lightM, 0, 1.86, 0.155); m.castShadow = false; const e = add(gate, new THREE.ExtrudeGeometry(leafShape(0.335), { depth: 0.012, bevelEnabled: false }), brass, 0, 1.853, 0.14); e.castShadow = false; }
{ // a soft bloom of light along the edges, painted once (a blurred outline)
  const c = document.createElement('canvas'); c.width = 512; c.height = 640; const x = c.getContext('2d'), S = 512 / 3.2, X = v => 256 + v * S, Y = v => 640 - (v + 0.35) * S; x.strokeStyle = '#ffb45a'; x.lineJoin = 'round';
  for (let w = 96; w > 8; w -= 2) { x.lineWidth = w; x.globalAlpha = 0.004 + 0.02 * (1 - w / 96); x.beginPath(); x.moveTo(X(-W2), Y(0)); x.lineTo(X(-W2), Y(SPRING)); x.arc(X(0), Y(SPRING), W2 * S, Math.PI, 0); x.lineTo(X(W2), Y(0)); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); const pl = add(gate, new THREE.PlaneGeometry(3.2, 4), m, 0, 2 - 0.35, 0.3); pl.castShadow = pl.receiveShadow = false;
  ticks.push((dt, t2) => { m.opacity = 0.8 + Math.sin(t2 * 1.1) * 0.2; }); }
const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.glowSprite('rgba(255,190,110,0.55)', 'rgba(220,120,50,0.2)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); halo.scale.set(6.5, 7, 1); halo.position.set(0, 1.5, 0.35); gate.add(halo);

// ---------------------------------------------------------------- leaves: overhead, underfoot, and in the air between
function leafShape(s) { const P = [[0, -0.62], [0.05, -0.28], [0.46, -0.38], [0.38, -0.18], [0.78, 0.02], [0.62, 0.1], [0.68, 0.34], [0.4, 0.26], [0.36, 0.38], [0.2, 0.24], [0.26, 0.62], [0.13, 0.56], [0, 0.9]], sh = new THREE.Shape(); P.forEach(([a, b], k) => k ? sh.lineTo(a * s, b * s) : sh.moveTo(a * s, b * s)); for (let k = P.length - 2; k > 0; k--) sh.lineTo(-P[k][0] * s, P[k][1] * s); sh.closePath(); return sh; }
const leafG = new THREE.ShapeGeometry(leafShape(1)); { const p = leafG.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, -Math.abs(p.getX(k)) * 0.28); leafG.computeVertexNormals(); }
const LEAF = ['#e2552b', '#f08a2c', '#f5b53c', '#c93a2a', '#e8702a', '#b8322e'].map(c => new THREE.Color(c)), dummy = new THREE.Object3D();
const leafM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: 0 });
const cloud = (n, put, shadow) => { const m = new THREE.InstancedMesh(leafG, leafM, n); for (let k = 0; k < n; k++) { put(dummy, k); dummy.updateMatrix(); m.setMatrixAt(k, dummy.matrix); m.setColorAt(k, LEAF[rnd() * LEAF.length | 0].clone().multiplyScalar(0.55 + rnd() * 0.5)); } m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };
const puffs = []; for (let k = 0; k < 34; k++) puffs.push([(rnd() - 0.5) * 14, 5.3 + rnd() * 3.4 + Math.abs(rnd() - 0.5), TZ + (rnd() - 0.35) * 3.4, 0.9 + rnd() * 0.8]);
const crown = cloud(3400, d => { const p = puffs[rnd() * puffs.length | 0], a = rnd() * 6.283, b = Math.acos(2 * rnd() - 1), r = p[3] * (0.55 + rnd() * 0.5); d.position.set(p[0] + Math.sin(b) * Math.cos(a) * r * 1.25, Math.max(3.9 + Math.abs(p[0]) * 0.02, p[1] + Math.cos(b) * r * 0.75), p[2] + Math.sin(b) * Math.sin(a) * r); d.rotation.set(rnd() * 1.6 - 0.8, rnd() * 1.6 - 0.8, rnd() * 6.3); d.scale.setScalar(0.17 + rnd() * 0.12); }, false);
cloud(760, d => { const a = rnd() * 6.283, r = 1.8 + Math.pow(rnd(), 0.7) * 8.5; d.position.set(Math.sin(a) * r, 0.02 + rnd() * 0.02, TZ + 1.4 + Math.cos(a) * r * 0.9); d.rotation.set(-Math.PI / 2 + (rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.5, rnd() * 6.3); d.scale.setScalar(0.08 + rnd() * 0.05); }, false);
ticks.push((dt, t) => { crown.position.x = Math.sin(t * 0.5) * 0.03; crown.rotation.z = Math.sin(t * 0.37) * 0.004; });
// each falling leaf turns, partway down, into the letter it was all along
const fall = []; for (let k = 0; k < 26; k++) { const leaf = new THREE.Mesh(leafG, new THREE.MeshStandardMaterial({ color: LEAF[k % 6], roughness: 0.8, side: THREE.DoubleSide, transparent: true, emissive: LEAF[k % 6], emissiveIntensity: 0.25 })), gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.glyph('abcdefghijklmnopqrstuvwxyz'[k]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: k % 3 ? 0xffd9a0 : 0xffb25e, fog: false })); leaf.scale.setScalar(0.12); scene.add(leaf, gl); fall.push({ leaf, gl, life: rnd() * 12, span: 10 + rnd() * 5, seed: rnd() * 6.3 }); }
const drop = o => { o.x = (rnd() - 0.5) * 7.5; if (Math.abs(o.x) < 0.5) o.x += 1.1; o.y = 4.1 + rnd() * 0.9; o.z = -0.1 + rnd() * 3.2; o.end = 0.9 + rnd() * 1.3; o.size = 0.16 + rnd() * 0.12; }; fall.forEach(drop);
ticks.push((dt, t) => fall.forEach(o => { o.life += dt; if (o.life > o.span) { o.life = 0; drop(o); } const k = o.life / o.span, turn = Math.min(1, Math.max(0, (k - 0.42) / 0.12)), sway = Math.sin(t * 1.1 + o.seed) * 0.28 * (1 - turn * 0.6);
  o.leaf.position.set(o.x + sway, o.y + (o.end - o.y) * Math.min(k, 0.6) / 0.6 + Math.max(0, k - 0.6) * 0.9, o.z); o.gl.position.copy(o.leaf.position); o.leaf.rotation.set(Math.sin(t * 1.3 + o.seed) * 0.9, Math.cos(t + o.seed) * 0.9, t * 0.5 + o.seed); o.leaf.visible = turn < 1; o.leaf.material.opacity = Math.min(1, k * 12) * (1 - turn); o.gl.visible = turn > 0; o.gl.material.opacity = turn * Math.min(1, (1 - k) * 4) * 0.95; o.gl.scale.setScalar(o.size * (0.7 + turn * 0.5)); o.gl.material.rotation = Math.sin(t * 0.5 + o.seed) * 0.3; }));

// the grass, and the light from the door lying on it
{ const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#2c3826'; x.fillRect(0, 0, 512, 512); for (let k = 0; k < 5200; k++) { x.strokeStyle = ['#3c4a30', '#222c1e', '#4a5636', '#33402a'][k % 4]; x.globalAlpha = 0.6; const a = rnd() * 512, b = rnd() * 512; x.beginPath(); x.moveTo(a, b); x.lineTo(a + (rnd() - 0.5) * 6, b - 5 - rnd() * 9); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 30); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; const g = add(scene, new THREE.CircleGeometry(40, 64), std('#ffffff', { map: t, roughness: 1 })); g.rotation.x = -Math.PI / 2; g.castShadow = false; }
add(scene, new THREE.CylinderGeometry(1.02, 1.1, 0.16, 40), std('#8a6a55', { map: bk, roughness: 0.95 }), 0, 0.08, TZ + 1.75);
scene.fog = new THREE.FogExp2(0x1c1230, 0.05);
{ const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'); const g = x.createRadialGradient(128, 0, 4, 128, 0, 250); g.addColorStop(0, 'rgba(255,200,120,.75)'); g.addColorStop(0.5, 'rgba(230,140,60,.22)'); g.addColorStop(1, 'rgba(220,120,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const p = add(scene, new THREE.PlaneGeometry(5.4, 4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.5, fog: false }), 0, 0.045, 2.35); p.rotation.x = -Math.PI / 2; p.castShadow = false; }

// ---------------------------------------------------------------- Wren and Comma
$('loading').textContent = 'Opening the cover...';
const wren = await makeVRMPerson(ART + 'vrm/wren.vrm?v=2', { smile: 0.4 }); wren.position.set(-1.0, 0, 4.4); wren.rotation.y = 0.42; wren.userData.A.act = 'Spell_Simple_Idle_Loop'; wren.userData.A.look = -0.3; wren.userData.A.tilt = 0.28; wren.userData.A.face = { happy: 0.22, surprised: 0.12 }; scene.add(wren); if (wren.userData.vrm.lookAt) wren.userData.vrm.lookAt.target = camera;
// her quill: held like a wand, always turned so the feather faces the reader (edge-on, a flat feather disappears)
const quill = makeQuill(0.21), hand = wren.userData.vrm.humanoid.getRawBoneNode('leftHand'), hp = new THREE.Vector3(); scene.add(quill);
const spark = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.glowSprite('rgba(255,250,225,1)', 'rgba(255,205,110,0.5)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); spark.position.set(0, 1.5, -0.05); quill.add(spark);
const comma = makeInkpup('#2a1c50'); comma.position.set(1.05, 0.02, 3.9); comma.rotation.y = -0.45; comma.scale.setScalar(1.15); scene.add(comma);

scene.add(new THREE.HemisphereLight(0x9c96e0, 0x3a2430, 0.75));
const key = new THREE.DirectionalLight(0xffdcb8, 1.15); key.position.set(-3, 4.5, 8); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); { const c = key.shadow.camera; c.left = c.bottom = -5; c.right = c.top = 5; c.far = 24; } key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02; scene.add(key);
const rim = new THREE.DirectionalLight(0x9aa6ff, 1.3); rim.position.set(-3, 5, -2); scene.add(rim);
const doorL = new THREE.PointLight(0xffb05a, 9, 9, 1.4); doorL.position.set(0, 1.4, 0.7); scene.add(doorL);
E.bloom.threshold = 0.97; E.bloom.strength = 0.42; scene.environmentIntensity = 0.2;

// ---------------------------------------------------------------- the camera frames the door between the title and the buttons, at any shape of screen
const EYE = 0.9; camera.fov = 34; let push = 0, mx = 0, my = 0, H = 6, D = 10;
function frame() { const a = innerWidth / innerHeight, narrow = innerWidth <= 940, band = narrow ? 0.48 : 0.53; H = Math.max(3.35 / band, 3.5 / a); D = H / 2 / Math.tan(camera.fov * Math.PI / 360);
  const c = (narrow ? 0.5 - 0.2 : 0.5 - 0.115) * H;   // the world height that sits at mid-screen
  camera.setViewOffset(innerWidth, innerHeight, 0, -(c - EYE) / H * innerHeight, innerWidth, innerHeight);
  const half = z => (D - z) * Math.tan(camera.fov * Math.PI / 360) * a;   // keep both of them on screen, clear of the button
  wren.position.x = -Math.min(1.02, half(4.4) * 0.6); comma.position.x = Math.min(1.0, half(3.9) * 0.62); }
addEventListener('resize', frame); frame();
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
let px = 0, py = 0;
E.onUpdate((dt, t) => {
  ticks.forEach(f => f(dt, t)); wren.tick(dt, t); comma.tick?.(dt, t);
  const b = 1 + Math.sin(t * 1.1) * 0.12 + push * 1.6; lightM.color.setRGB(AMBER[0] * b, AMBER[1] * b, AMBER[2] * b); doorL.intensity = 9 * b; halo.material.opacity = Math.min(1, 0.72 * b);
  hand.getWorldPosition(hp); quill.position.set(hp.x + 0.1, hp.y + 0.16, hp.z + 0.05); quill.rotation.set(0, 0.15, -0.5 + Math.sin(t * 1.4) * 0.05); spark.scale.setScalar(2.2 + Math.sin(t * 5) * 0.4);
  px += (mx - px) * Math.min(1, dt * 2); py += (my - py) * Math.min(1, dt * 2);
  camera.position.set(Math.sin(t * 0.16) * 0.22 + px * 0.5, EYE - py * 0.15, D - push * D * 0.35 - 0.2); camera.lookAt(0, EYE, -0.6);
  $('perf').textContent = '';
});

// ---------------------------------------------------------------- the buttons
const menu = window.__menu, from = menu.resume(), btns = $('title').querySelector('.btns');
btns.innerHTML = `<button class="btn" id="start">${from.label}</button>`;
$('start').onclick = () => {   // the door brightens, the reader is drawn in, and the page turns white
  $('start').disabled = true; document.body.classList.add('leaving'); $('title').classList.add('gone'); wren.userData.A.face = { surprised: 0.4, happy: 0.5 };
  const t0 = performance.now(); (function go() { const k = Math.min(1, (performance.now() - t0) / 1500); push = k * k * (3 - 2 * k); flood.style.opacity = Math.max(0, (k - 0.45) / 0.55); if (k < 1) requestAnimationFrame(go); else menu.go(from.hash); })();
};
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });   // coming back with the browser's Back button
music.cue('theme');
$('loading').remove();
window.__C = window.__COV = { E, wren, comma, frame };
