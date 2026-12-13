// The old maple that Maple Street is named after, with the Memory Door grown into its trunk. (Taken from the cover.)
// makeMaple() -> Group; userData: tick(dt, t), open(k) swings the door, light(k) is how brightly the door shines (0..1)
import * as THREE from 'three';
import * as TX from './tex.js?v=1';
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });
const add = (p, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
const AMBER = [2.1, 1.35, 0.5];
export function barkTex() { const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const x = c.getContext('2d'), r = TX.rng(404); x.fillStyle = '#6d4c3a'; x.fillRect(0, 0, 1024, 1024);
  for (let k = 0; k < 520; k++) { const x0 = r() * 1024, y0 = r() * 1024, len = 120 + r() * 320, dark = r() < 0.6; x.strokeStyle = dark ? 'rgba(34,20,18,' + (0.25 + r() * 0.5) + ')' : 'rgba(176,132,98,' + (0.12 + r() * 0.3) + ')'; x.lineWidth = dark ? 3 + r() * 9 : 2 + r() * 5; x.lineCap = 'round';
    for (const ox of [-1024, 0, 1024]) for (const oy of [-1024, 0, 1024]) { x.beginPath(); x.moveTo(x0 + ox, y0 + oy); x.bezierCurveTo(x0 + ox + 22 * Math.sin(k), y0 + oy + len * 0.33, x0 + ox - 22 * Math.cos(k), y0 + oy + len * 0.66, x0 + ox + 8, y0 + oy + len); x.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const b = t.clone(); b.colorSpace = THREE.NoColorSpace; return [t, b]; }
export function makeMaple() {
const g0 = new THREE.Group(), rnd = TX.rng(77), ticks = [], glow = TX.glowSprite('rgba(255,255,255,1)', 'rgba(255,225,190,0.45)');
const [bk, bb] = barkTex(); const barkM = std('#ffffff', { map: bk, bumpMap: bb, bumpScale: 3, roughness: 0.95 });
const TZ = -1.9;   // where the tree stands
const ridge = a => 0.5 + 0.5 * Math.cos(a * 7 + Math.sin(a * 3) * 0.9);
const front = a => Math.min(1, Math.max(0, (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) - 0.5) / 0.3));   // no root may grow up in front of the door
const trunkR = (a, y) => 1.72 - 0.085 * Math.min(y, 4) + Math.max(0, y - 4) * 0.16 + front(a) * Math.exp(-y * 1.9) * (0.35 + 0.95 * Math.pow(ridge(a), 2)) + 0.07 * Math.sin(a * 13 + y * 0.7) + 0.05 * Math.sin(a * 23 - y * 0.9);
{ const A = 144, Y = 48, TOP = 8.5, pos = [], uv = [], idx = []; for (let j = 0; j <= Y; j++) for (let i = 0; i <= A; i++) { const a = i / A * Math.PI * 2, y = Math.pow(j / Y, 1.5) * TOP, r = trunkR(i === A ? 0 : a, y); pos.push(Math.sin(a) * r, y, Math.cos(a) * r * 0.9); uv.push(i / A * 5, y / 2.6); }
  for (let j = 0; j < Y; j++) for (let i = 0; i < A; i++) { const p = j * (A + 1) + i, q = p + A + 1; idx.push(p, p + 1, q, p + 1, q + 1, q); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); add(g0, g, barkM, 0, 0, TZ); }
const limb = (pts, r0, r1) => { const cu = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), g = new THREE.TubeGeometry(cu, 26, 1, 12, false), p = g.attributes.position, v = new THREE.Vector3(), o = new THREE.Vector3(), uv = g.attributes.uv;
  for (let k = 0; k < p.count; k++) { const f = Math.floor(k / 13) / 26; cu.getPointAt(Math.min(1, f), o); v.fromBufferAttribute(p, k).sub(o).multiplyScalar(r0 + (r1 - r0) * Math.pow(f, 0.8)).add(o); p.setXYZ(k, v.x, v.y, v.z); uv.setXY(k, uv.getY(k) * 1.2, f * 2.4); } g.computeVertexNormals(); return [add(g0, g, barkM), cu]; };
limb([[-1.0, 3.5, TZ], [-2.3, 4.5, TZ + 0.2], [-3.9, 5.0, TZ + 0.5], [-5.6, 5.9, TZ + 0.2]], 0.62, 0.16); limb([[1.0, 3.7, TZ], [2.2, 4.6, TZ + 0.1], [3.8, 4.9, TZ + 0.4], [5.8, 5.6, TZ]], 0.6, 0.15);
limb([[-2.6, 4.7, TZ + 0.2], [-3.1, 5.6, TZ], [-3.3, 6.8, TZ]], 0.3, 0.1); limb([[2.6, 4.7, TZ + 0.2], [3.2, 5.7, TZ], [3.3, 6.9, TZ]], 0.3, 0.1);

// its roots run out across the grass, and a thread of light runs along each one
const veinM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 0.95, 0.35), transparent: true, opacity: 0.85 }), pulses = [];
for (const [a, len, w] of [[-1.35, 3.6, 0.5], [-0.82, 3.2, -0.5], [0.82, 3.2, 0.5], [1.35, 3.7, -0.4], [-1.8, 3.4, 0.3], [1.8, 3.4, -0.3]]) {
  const at = (d, y) => { const b = a + Math.sin(d * 1.7) * 0.10 * w; return [Math.sin(b) * d, y, TZ + Math.cos(b) * d * 0.95]; }, [, cu] = limb([at(1.5, 0.42), at(2.1, 0.17), at(2.7, 0.06), at(1.5 + len * 0.72, 0.0), at(1.5 + len, -0.12)], 0.34, 0.07);
  const up = []; for (let k = 0; k <= 18; k++) { const f = k / 18 * 0.86, p = cu.getPointAt(f); p.y += 0.34 + (0.07 - 0.34) * Math.pow(f, 0.8) + 0.004; up.push(p); }
  const vc = new THREE.CatmullRomCurve3(up); add(g0, new THREE.TubeGeometry(vc, 60, 0.011, 6), veinM).castShadow = false;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffb84e, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.setScalar(0.34); g0.add(s); pulses.push({ s, vc, o: rnd() }); }
ticks.push((dt, t) => pulses.forEach(p => { const k = (t * 0.13 + p.o) % 1; p.s.position.copy(p.vc.getPointAt(1 - k)); p.s.position.y += 0.03; p.s.material.opacity = Math.sin(k * Math.PI) * 0.9; }));   // the light travels IN, toward the door

// ---------------------------------------------------------------- the Memory Door, grown into the trunk
const W2 = 0.84, SPRING = 1.45;
const arch = (w, sp, y0 = 0) => { const s = new THREE.Shape(); s.moveTo(-w, y0); s.lineTo(-w, sp); s.absarc(0, sp, w, Math.PI, 0, true); s.lineTo(w, y0); s.closePath(); return s; };
const gate = new THREE.Group(); gate.position.set(0, 0.16, TZ + 1.62); g0.add(gate);
const lightM = new THREE.MeshBasicMaterial({ color: new THREE.Color(...AMBER) });
{ // the lip of bark that has healed around the frame, the way a tree grows around a fence rail
  const pts = [[-W2 - 0.2, -0.2, 0.02]]; for (let k = 0; k <= 4; k++) pts.push([-W2 - 0.13 + Math.sin(k * 2) * 0.02, k * SPRING / 4, 0.08]); for (let k = 1; k < 12; k++) { const a = Math.PI * (1 - k / 12), r = W2 + 0.13 + Math.sin(k * 2.3) * 0.02; pts.push([Math.cos(a) * r, SPRING + Math.sin(a) * r, 0.08 - Math.sin(a) * 0.06]); } for (let k = 4; k >= 0; k--) pts.push([W2 + 0.13 + Math.cos(k * 2) * 0.02, k * SPRING / 4, 0.08]); pts.push([W2 + 0.2, -0.2, 0.02]);
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 90, 0.16, 12, false), uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getY(k) * 0.5, uv.getX(k) * 2.4); add(gate, g, barkM); }
add(gate, new THREE.ShapeGeometry(arch(W2 + 0.04, SPRING), 32), lightM, 0, 0, 0.05).castShadow = false;
const leaf = new THREE.Group(); leaf.position.set(-W2, 0, 0.07); gate.add(leaf); const swing = new THREE.Group(); swing.position.set(W2, 0, -0.07); leaf.add(swing);
const plankM = [0, 1, 2].map(k => std(['#a8703f', '#95602f', '#b57c48'][k], { map: bk, bumpMap: bb, bumpScale: 1, roughness: 0.75 }));
for (let k = 0; k < 5; k++) { // five planks under one arch, with light between them
  const w = (W2 - 0.03) * 2 / 5, x0 = -(W2 - 0.03) + k * w + 0.008, x1 = x0 + w - 0.016, R = W2 - 0.03, top = x => SPRING + Math.sqrt(Math.max(0, R * R - x * x)), s = new THREE.Shape(); s.moveTo(x0, 0.05); s.lineTo(x0, top(x0)); for (let q = 1; q <= 8; q++) { const x = x0 + (x1 - x0) * q / 8; s.lineTo(x, top(x)); } s.lineTo(x1, 0.05); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2 }), uv = g.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, uv.getX(q) * 0.45 + k * 0.23, uv.getY(q) * 0.22); add(swing, g, plankM[k % 3], 0, 0, 0.07); }
const brass = std('#d8a850', { metalness: 0.8, roughness: 0.32 });
for (const y of [0.42, 1.5]) { const w = W2 - 0.1; add(swing, new THREE.BoxGeometry(w * 2, 0.075, 0.025), brass, 0, y, 0.15); for (let k = 0; k < 5; k++) add(swing, new THREE.SphereGeometry(0.024, 10, 8), brass, -w + 0.1 + k * (w * 2 - 0.2) / 4, y, 0.165); }
const ring = add(swing, new THREE.TorusGeometry(0.115, 0.018, 12, 36), brass, 0.5, 0.92, 0.175); add(swing, new THREE.SphereGeometry(0.045, 16, 12), brass, 0.5, 1.035, 0.165);
{ // a leaf-shaped window, with the lamp of the library behind it
  const s = leafShape(0.3); const m = add(swing, new THREE.ShapeGeometry(s), lightM, 0, 1.86, 0.155); m.castShadow = false; const e = add(swing, new THREE.ExtrudeGeometry(leafShape(0.335), { depth: 0.012, bevelEnabled: false }), brass, 0, 1.853, 0.14); e.castShadow = false; }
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
const cloud = (n, put, shadow) => { const m = new THREE.InstancedMesh(leafG, leafM, n); for (let k = 0; k < n; k++) { put(dummy, k); dummy.updateMatrix(); m.setMatrixAt(k, dummy.matrix); m.setColorAt(k, LEAF[rnd() * LEAF.length | 0].clone().multiplyScalar(0.55 + rnd() * 0.5)); } m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false; g0.add(m); return m; };
const puffs = []; for (let k = 0; k < 34; k++) puffs.push([(rnd() - 0.5) * 14, 5.3 + rnd() * 3.4 + Math.abs(rnd() - 0.5), TZ + (rnd() - 0.35) * 3.4, 0.9 + rnd() * 0.8]);
const crown = cloud(3400, d => { const p = puffs[rnd() * puffs.length | 0], a = rnd() * 6.283, b = Math.acos(2 * rnd() - 1), r = p[3] * (0.55 + rnd() * 0.5); d.position.set(p[0] + Math.sin(b) * Math.cos(a) * r * 1.25, Math.max(3.9 + Math.abs(p[0]) * 0.02, p[1] + Math.cos(b) * r * 0.75), p[2] + Math.sin(b) * Math.sin(a) * r); d.rotation.set(rnd() * 1.6 - 0.8, rnd() * 1.6 - 0.8, rnd() * 6.3); d.scale.setScalar(0.17 + rnd() * 0.12); }, false);
cloud(760, d => { const a = rnd() * 6.283, r = 1.8 + Math.pow(rnd(), 0.7) * 8.5; d.position.set(Math.sin(a) * r, 0.02 + rnd() * 0.02, TZ + 1.4 + Math.cos(a) * r * 0.9); d.rotation.set(-Math.PI / 2 + (rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.5, rnd() * 6.3); d.scale.setScalar(0.08 + rnd() * 0.05); }, false);
ticks.push((dt, t) => { crown.position.x = Math.sin(t * 0.5) * 0.03; crown.rotation.z = Math.sin(t * 0.37) * 0.004; });
const doorL = new THREE.PointLight(0xffb05a, 9, 9, 1.4); doorL.position.set(0, 1.4, 0.7); g0.add(doorL);
const bloomM = gate.children.find(c => c.isMesh && c.material.map && c.material.blending === THREE.AdditiveBlending).material; let L = 1;
g0.userData = { door: [0, 0.16, TZ + 1.62], open(k) { leaf.rotation.y = -1.75 * k; }, light(k) { L = k; lightM.color.setRGB(0.12 + 1.98 * k, 0.07 + 1.28 * k, 0.03 + 0.47 * k); veinM.opacity = 0.85 * k; doorL.intensity = 9 * k; halo.material.opacity = k; } };
g0.tick = (dt, t) => { ticks.forEach(f => f(dt, t)); bloomM.opacity *= L; pulses.forEach(p => { p.s.material.opacity *= L; }); };
return g0;
}
