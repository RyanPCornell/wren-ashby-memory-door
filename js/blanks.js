// The Blanks: blank paper, folded into creatures. They don't bite you, they bite a word out of your head.
// Also the things that belong to this book's home scenes: the photograph with a girl-shaped gap in it, the M in a jam
// jar, Dad's four-day-old baguette and Mom's veterinary cone.
import * as THREE from 'three';
import { ConvexGeometry } from 'three/addons/geometries/ConvexGeometry.js';
import * as TX from './tex.js?v=1';

const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const add = (p, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
const grp = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };

// -------------------------------------------------------------------- a wolf folded out of ruled paper
export function makeBlank() {
  // one sheet of paper shared by every fold; write(word) puts ink on it
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  const words = [];
  function draw() {
    x.fillStyle = '#fbf8f0'; x.fillRect(0, 0, 1024, 1024); x.strokeStyle = 'rgba(120,150,200,.35)'; x.lineWidth = 2; for (let k = 1; k < 16; k++) { x.beginPath(); x.moveTo(0, k * 64); x.lineTo(1024, k * 64); x.stroke(); }
    x.fillStyle = '#231a5a'; x.textBaseline = 'alphabetic';
    words.forEach((w, i) => { const row = (i * 7 + 6) % 16; x.font = 'italic 700 54px Georgia'; let px = (i * 211) % 300 - 60; while (px < 1024) { x.fillText(w, px, (row + 1) * 64 - 12); px += x.measureText(w).width + 26; } });
    tex.needsUpdate = true;
  }
  draw();
  const paper = new THREE.MeshStandardMaterial({ color: 0xd2d4de, map: tex, roughness: 1, flatShading: true, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.03, envMapIntensity: 0.6 });
  const crease = new THREE.LineBasicMaterial({ color: 0x6a6c88, transparent: true, opacity: 0.6 });
  const fold = (p, pts) => { // a faceted shape from points, with flat "page" UVs and visible creases
    const geo = new ConvexGeometry(pts.map(a => V(...a))), pos = geo.attributes.position, nrm = geo.attributes.normal, uv = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) { const side = Math.abs(nrm.getX(i)) > 0.45; uv[i * 2] = side ? pos.getZ(i) * 1.15 : pos.getX(i) * 1.15; uv[i * 2 + 1] = pos.getY(i) * 1.15 + (side ? 0 : 0.2); }
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); const m = add(p, geo, paper); m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 12), crease)); return m;
  };
  const g = new THREE.Group(), body = grp(g);
  // a deep chest, a narrow waist, and a head carried low in front of the shoulders, so it reads as a wolf and not a horse
  fold(body, [[-.17, .60, .24], [.17, .60, .24], [-.08, .74, .16], [.08, .74, .16], [-.12, .40, .22], [.12, .40, .22], [0, .33, .16], [0, .54, .34], [-.13, .58, -.06], [.13, .58, -.06], [0, .70, -.06], [0, .38, -.06]]);
  fold(body, [[-.12, .58, -.02], [.12, .58, -.02], [0, .69, -.02], [0, .41, -.02], [-.13, .56, -.38], [.13, .56, -.38], [-.05, .66, -.42], [.05, .66, -.42], [-.08, .46, -.34], [.08, .46, -.34]]);
  const neck = grp(body, 0, 0.62, 0.22); fold(neck, [[-.12, .10, -.08], [.12, .10, -.08], [0, .16, -.04], [-.10, -.12, .06], [.10, -.12, .06], [-.09, .13, .16], [.09, .13, .16], [0, -.05, .18]]);
  for (let k = 0; k < 9; k++) { const a = (k / 8 - 0.5) * 3.9, r = 0.135, sx = Math.sin(a), cy = Math.cos(a); fold(neck, [[sx * r * .7 - cy * .045, cy * r * .7 + .03 + sx * .045, .04], [sx * r * .7 + cy * .045, cy * r * .7 + .03 - sx * .045, .04], [sx * r * .55, cy * r * .55 + .03, .10], [sx * r * 1.75, cy * r * 1.6 + .02, -.11]]); }   // a ruff of folded points
  const head = grp(neck, 0, 0.10, 0.16);
  fold(head, [[-.125, .02, -.02], [.125, .02, -.02], [-.07, .105, -.01], [.07, .105, -.01], [-.09, -.06, .01], [.09, -.06, .01], [-.075, .055, .10], [.075, .055, .10], [0, .075, .10], [0, -.06, .10]]);   // the skull
  fold(head, [[-.055, .045, .08], [.055, .045, .08], [-.06, -.045, .08], [.06, -.045, .08], [-.032, .015, .25], [.032, .015, .25], [-.034, -.038, .24], [.034, -.038, .24]]);   // the muzzle
  const ink = new THREE.MeshBasicMaterial({ color: 0x15122a }); const nose = add(head, new THREE.OctahedronGeometry(0.022, 0), ink, 0, 0.012, 0.252); nose.scale.set(1.2, 0.8, 0.7);
  const jaw = grp(head, 0, -0.05, 0.03); fold(jaw, [[-.06, 0, 0], [.06, 0, 0], [0, -.04, .02], [-.03, 0, .2], [.03, 0, .2], [0, -.022, .19]]);
  const tooth = new THREE.ConeGeometry(0.008, 0.032, 4), white = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const s of [-1, 1]) {
    fold(head, [[s * .035, .08, .0], [s * .125, .05, -.01], [s * .08, .07, -.06], [s * .075, .07, .035], [s * .105, .235, -.035]]);   // tall pointed ears
    for (let k = 0; k < 3; k++) { add(head, tooth, white, s * (.034 + (2 - k) * .004), -.055, .22 - k * .045).rotation.x = Math.PI; add(jaw, tooth, white, s * .028, .012, .175 - k * .045); }
    // where its eyes ought to be there are two slanted empty holes
    const e = new THREE.Shape(); e.moveTo(-.026, .010); e.quadraticCurveTo(.004, .018, .028, -.006); e.quadraticCurveTo(0, -.014, -.026, .010); const eye = add(head, new THREE.ShapeGeometry(e), new THREE.MeshBasicMaterial({ color: 0x15122a, side: THREE.DoubleSide }), s * .066, .038, .109); eye.scale.x = -s; eye.rotation.y = s * 0.55; eye.castShadow = false;
  }
  const legs = []; for (const [lx, lz] of [[-.11, .16], [.11, .16], [-.105, -.30], [.105, -.30]]) { const hip = grp(body, lx, 0.50, lz), front = lz > 0;
    fold(hip, [[-.045, .06, .09], [.045, .06, .09], [-.04, .08, -.07], [.04, .08, -.07], [-.026, -.22, front ? .035 : -.05], [.026, -.22, front ? .035 : -.05], [0, -.22, front ? -.035 : -.12]]);
    const shin = grp(hip, 0, -0.21, front ? 0 : -0.08); fold(shin, [[-.026, .02, .035], [.026, .02, .035], [0, .02, -.04], [-.034, -.29, .075], [.034, -.29, .075], [-.02, -.29, -.02], [.02, -.29, -.02], [0, -.235, .0]]); legs.push({ hip, shin }); }
  const tail = grp(body, 0, 0.60, -0.38); fold(tail, [[-.03, .02, 0], [.03, .02, 0], [0, -.03, 0], [-.085, -.05, -.22], [.085, -.05, -.22], [0, .03, -.22], [0, -.12, -.20], [0, -.16, -.50]]);

  const S = { mode: 'idle', jaw: 0, glow: 0.03 }, step = t => Math.floor(t * 12) / 12;   // paper moves in small stiff jerks, like stop-motion
  g.userData = { S, neck, head, words, write(w) { words.push(w); draw(); S.flinch = 1; }, clear() { words.length = 0; draw(); } };
  g.tick = (dt, t0) => {
    const t = step(t0), walk = S.mode === 'prowl', run = S.mode === 'run'; S.flinch = Math.max(0, (S.flinch || 0) - dt * 2.5);
    legs.forEach((l, i) => { const ph = i === 0 || i === 3 ? 0 : Math.PI, a = run ? 0.75 : walk ? 0.42 : 0; l.hip.rotation.x = Math.sin(t * (run ? 15 : 6) + ph) * a + (S.mode === 'leap' ? (i < 2 ? -1.1 : 0.9) : 0); l.shin.rotation.x = Math.max(0, Math.sin(t * (run ? 15 : 6) + ph + 1.2)) * a * 0.9 + (S.mode === 'leap' ? 0.5 : 0); });
    body.position.y = walk || run ? Math.abs(Math.sin(t * 6)) * 0.02 : Math.sin(t * 1.6) * 0.006; body.rotation.z = S.flinch * 0.12 * Math.sin(t0 * 40); body.rotation.x = S.mode === 'crouch' ? 0.1 : 0;
    neck.rotation.x = (S.mode === 'crouch' ? 0.5 : walk ? 0.3 : 0.12) + Math.sin(t * 1.3) * 0.05; head.rotation.y = Math.sin(t * 0.8) * 0.22; head.rotation.x = -neck.rotation.x * 0.6;
    jaw.rotation.x = Math.max(S.jaw, S.flinch * 0.5); tail.rotation.y = Math.sin(t * 2.1) * 0.35; tail.rotation.x = 0.15;
    paper.emissiveIntensity += (S.glow - paper.emissiveIntensity) * Math.min(1, dt * 3);
  };
  return g;
}

// loose pages that tear themselves out of a book and whirl about. mode: whirl, fold (into the wolf), home (back to the book)
export function makePages(parent, from, n = 14) {
  const list = [], mat = new THREE.MeshStandardMaterial({ color: '#fbf6e8', side: THREE.DoubleSide, roughness: 0.95, emissive: 0xffffff, emissiveIntensity: 0.12 });
  for (let k = 0; k < n; k++) { const geo = new THREE.PlaneGeometry(0.16, 0.22, 4, 4), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 14) * 0.02); geo.computeVertexNormals(); const m = add(parent, geo, mat); m.position.copy(from); m.userData = { d: k * 0.1, a: k / n * 6.283, s: 1 + (k % 5) * 0.2 }; list.push(m); }
  let T = 0, mode = 'whirl', live = true; const aim = from.clone();
  return {
    list, aim, set mode(v) { mode = v; T = 0; }, remove() { live = false; list.forEach(m => { parent.remove(m); m.geometry.dispose(); }); },
    tick(dt, t) {
      if (!live) return; T += dt;
      list.forEach((m, k) => { const u = m.userData, e = Math.max(0, Math.min(1, (T - u.d) / 1.5));
        if (mode === 'whirl') { const r = 0.55 * e, a = u.a + t * 3.2 * u.s; m.position.lerp(V(aim.x + Math.cos(a) * r, aim.y + 0.35 + Math.sin(t * 2 + k) * 0.25, aim.z + Math.sin(a) * r), Math.min(1, dt * 3 * (e + 0.05))); m.rotation.set(Math.sin(t * 4 + k), a, Math.cos(t * 3 + k)); }
        if (mode === 'fold') { m.position.lerp(aim, Math.min(1, dt * 6)); m.scale.setScalar(Math.max(0.01, 1 - T * 1.2)); }
        if (mode === 'home') { m.scale.setScalar(Math.min(1, T * 2)); m.position.lerp(aim, Math.min(1, dt * (1 + e * 4))); m.rotation.x += dt * (1 - e) * 6; m.rotation.y *= 1 - dt * 2; m.visible = m.position.distanceTo(aim) > 0.06; } });
    },
  };
}

// letters that fly out of somebody's head and into a Blank's mouth
export function stealWord(parent, word, from, to, secs = 1.5) {
  return new Promise(res => {
    const L = [...word].map(ch => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.glyph(ch), color: 0xffe2a0, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending })); s.position.copy(from); s.scale.setScalar(0.001); s.renderOrder = 10; parent.add(s); return s; });
    const t0 = performance.now(), right = to.clone().sub(from).cross(V(0, 1, 0)).normalize();
    (function go() { const T = (performance.now() - t0) / 1000 / secs; L.forEach((s, i) => { const k = Math.max(0, Math.min(1, T * 1.5 - i * 0.5 / L.length)), e = k * k; s.position.lerpVectors(from, to, e).addScaledVector(right, (i - (L.length - 1) / 2) * -0.1 * (1 - e)); s.position.y += Math.sin(k * Math.PI) * 0.35; s.scale.setScalar(0.24 * (1 - e * 0.7) * Math.min(1, k * 6)); s.material.opacity = k >= 1 ? 0 : 1; });
      if (T < 1.1) requestAnimationFrame(go); else { L.forEach(s => { parent.remove(s); s.material.dispose(); }); res(); } })();
  });
}

// -------------------------------------------------------------------- the M, in a jam jar, on the desk
export function makeLetterJar() {
  const g = new THREE.Group(), glass = new THREE.MeshPhysicalMaterial({ color: 0xe8f4ff, transparent: true, opacity: 0.28, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const j = add(g, new THREE.CylinderGeometry(0.06, 0.06, 0.15, 28, 1, true), glass, 0, 0.08, 0); j.castShadow = false; add(g, new THREE.CylinderGeometry(0.06, 0.055, 0.012, 28), glass, 0, 0.006, 0).castShadow = false;
  const lid = add(g, new THREE.CylinderGeometry(0.063, 0.063, 0.025, 28), std('#c8303a', { roughness: 0.5, metalness: 0.3 }), 0, 0.168, 0);
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.font = '700 100px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#1a1018'; x.fillText('M', 64, 70); x.strokeStyle = '#b00808'; x.lineWidth = 10; x.beginPath(); x.moveTo(10, 92); x.lineTo(118, 40); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const M = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true })); M.scale.setScalar(0.085); M.position.y = 0.08; g.add(M);
  const lc = document.createElement('canvas'); lc.width = 256; lc.height = 90; const y = lc.getContext('2d'); y.fillStyle = '#fbf4e2'; y.fillRect(0, 0, 256, 90); y.fillStyle = '#a01818'; y.font = '700 40px Georgia'; y.textAlign = 'center'; y.fillText('DO NOT', 128, 42); y.fillText('OPEN', 128, 80);
  const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace; add(g, new THREE.CylinderGeometry(0.0612, 0.0612, 0.034, 20, 1, true, -0.75, 1.5), new THREE.MeshStandardMaterial({ map: lt, roughness: 0.9 }), 0, 0.03, 0).castShadow = false;
  g.userData = { lid, M }; g.tick = (dt, t2) => { M.position.y = 0.085 + Math.sin(t2 * 1.7) * 0.012; M.material.rotation = Math.sin(t2 * 1.1) * 0.25; };
  return g;
}

// -------------------------------------------------------------------- four days stale, and he has been saving it
export function makeBaguette() {
  const g = new THREE.Group(), c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, '#9a5a22'); gr.addColorStop(0.5, '#d09a50'); gr.addColorStop(1, '#8a4a1a'); x.fillStyle = gr; x.fillRect(0, 0, 256, 64);
  x.strokeStyle = '#f2dcae'; x.lineWidth = 9; for (let k = 0; k < 7; k++) { x.beginPath(); x.moveTo(8 + k * 38, 14); x.lineTo(30 + k * 38, 50); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const half = (y0, len) => add(g, new THREE.CapsuleGeometry(0.042, len, 8, 18), std('#ffffff', { map: t, roughness: 0.8 }), 0, y0, 0);
  const near = half(0.14, 0.3), far = half(0.44, 0.28); g.userData = { near, far }; return g;
}
// the clear plastic cone a vet puts on a dog that won't stop biting
export function makeCone() {
  const g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color: 0xcfeaff, transparent: true, opacity: 0.42, roughness: 0.15, side: THREE.DoubleSide, depthWrite: false });
  const c = add(g, new THREE.CylinderGeometry(0.30, 0.12, 0.34, 36, 1, true), m, 0, 0, 0.12); c.rotation.x = Math.PI / 2; c.castShadow = false;
  const rim = add(g, new THREE.TorusGeometry(0.30, 0.012, 8, 40), std('#2a78b8', { roughness: 0.5 }), 0, 0, 0.29), ring = add(g, new THREE.TorusGeometry(0.12, 0.012, 8, 30), std('#2a78b8', { roughness: 0.5 }), 0, 0, -0.05); rim.castShadow = ring.castShadow = false;
  return g;
}

// -------------------------------------------------------------------- Grandma, aged nine, and the space beside her
// The girl in the picture is a sepia portrait of Wren (everyone always says they look alike). fade 0..1 wipes her face
// away; gap 0..1 sharpens the edges of the space next to her; wave (seconds, or -1 for still) moves the arm of the space.
export function makePhoto(E, wren, friend = null) { // friend: the girl who was stolen out of it. set({ pal: 0..1 }) puts her back
  const W = 640, H = 480, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  // 1. a studio portrait, rendered once into a picture
  const portrait = (who, ry) => { const girl = document.createElement('canvas'); girl.width = girl.height = 480;
    const home = who.parent, p0 = who.position.clone(), r0 = who.rotation.y, sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 0.1, 20), rt = new THREE.WebGLRenderTarget(480, 480, { samples: 4 });
    sc.add(new THREE.HemisphereLight(0xffffff, 0x888888, 1.6)); const d = new THREE.DirectionalLight(0xffffff, 2.2); d.position.set(1.5, 2.5, 3); sc.add(d); sc.add(who); who.position.set(0, 0, 0); who.rotation.y = ry; who.setTime('Idle_Loop', 0.5); if (who.userData.vrm.lookAt) who.userData.vrm.lookAt.target = cam;
    cam.position.set(0, 0.98, 2.25); cam.lookAt(0, 0.86, 0); cam.updateMatrixWorld(); who.tick(0.016, 0); const R = E.renderer, old = R.getRenderTarget(), ca = R.getClearAlpha(); R.setClearAlpha(0); R.setRenderTarget(rt); R.clear(); R.render(sc, cam);
    const px = new Uint8Array(480 * 480 * 4); R.readRenderTargetPixels(rt, 0, 0, 480, 480, px); R.setRenderTarget(old); R.setClearAlpha(ca); rt.dispose();
    const gx = girl.getContext('2d'), im = gx.createImageData(480, 480);
    for (let y = 0; y < 480; y++) for (let q = 0; q < 480; q++) { const i = ((479 - y) * 480 + q) * 4, o = (y * 480 + q) * 4, l = Math.pow((px[i] * 0.35 + px[i + 1] * 0.5 + px[i + 2] * 0.15) / 255, 0.62) * 255; im.data[o] = Math.min(255, l * 1.06 + 12); im.data[o + 1] = Math.min(255, l * 0.9 + 8); im.data[o + 2] = l * 0.68; im.data[o + 3] = px[i + 3]; }
    gx.putImageData(im, 0, 0); if (home) home.add(who); who.position.copy(p0); who.rotation.y = r0; if (who.userData.vrm.lookAt) who.userData.vrm.lookAt.target = E.camera;
    return girl; };
  const girl = portrait(wren, 0.12), pal = friend ? portrait(friend, -0.2) : null;
  // 2. the old print itself: a lake, a castle, two friends on a jetty
  const back = document.createElement('canvas'); back.width = W; back.height = H; { const b = back.getContext('2d'), g = b.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d8c49a'); g.addColorStop(0.55, '#e8d8b0'); g.addColorStop(1, '#9a7c50'); b.fillStyle = g; b.fillRect(0, 0, W, H);
    b.fillStyle = 'rgba(120,92,58,.55)'; b.beginPath(); b.moveTo(0, 260); for (let q = 0; q <= W; q += 20) b.lineTo(q, 190 + Math.sin(q * 0.013) * 40 + Math.sin(q * 0.05) * 12); b.lineTo(W, 270); b.lineTo(0, 270); b.fill();
    b.fillStyle = 'rgba(84,62,38,.8)'; const T = (tx, w, h) => { b.fillRect(tx, 250 - h, w, h + 14); b.beginPath(); b.moveTo(tx - 5, 250 - h); b.lineTo(tx + w / 2, 250 - h - w * 1.5); b.lineTo(tx + w + 5, 250 - h); b.fill(); }; b.fillRect(438, 188, 160, 76); T(432, 26, 88); T(484, 34, 128); T(544, 24, 96); T(586, 28, 78);
    b.fillStyle = 'rgba(240,226,188,.75)'; for (let k = 0; k < 18; k++) b.fillRect(444 + (k * 37) % 150, 196 + (k * 23) % 56, 4, 7);
    b.fillStyle = 'rgba(160,132,90,.6)'; b.fillRect(0, 264, W, 120); b.fillStyle = 'rgba(245,232,200,.35)'; for (let k = 0; k < 40; k++) b.fillRect((k * 97) % W, 270 + (k * 31) % 108, 40 + (k % 5) * 14, 2);
    b.fillStyle = '#6e5434'; b.fillRect(0, 384, W, 96); b.strokeStyle = 'rgba(40,26,12,.5)'; b.lineWidth = 3; for (let k = 0; k < 9; k++) { b.beginPath(); b.moveTo(k * 80, 384); b.lineTo(k * 80 - 30, 480); b.stroke(); } }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const P = { fade: 0, gap: 0, wave: -1, pal: 0 };
  function gapShape(ctx, t) { // a girl with two long plaits and a pinafore, made of nothing but paper
    const gx = 410, hy = 212; ctx.beginPath(); ctx.ellipse(gx, hy, 36, 42, 0, 0, 7); ctx.fill(); ctx.fillRect(gx - 9, hy + 34, 18, 24);
    ctx.beginPath(); ctx.moveTo(gx - 36, hy + 58); ctx.quadraticCurveTo(gx, hy + 48, gx + 36, hy + 58); ctx.lineTo(gx + 32, hy + 132); ctx.lineTo(gx + 64, hy + 236); ctx.quadraticCurveTo(gx, hy + 250, gx - 64, hy + 236); ctx.lineTo(gx - 32, hy + 132); ctx.closePath(); ctx.fill();
    for (const s of [-1, 1]) { for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.ellipse(gx + s * (37 + k * 1.5), hy + 26 + k * 18, 11 - k * 0.8, 12, 0, 0, 7); ctx.fill(); } ctx.fillRect(gx + s * 17 - 9, hy + 236, 18, 60); }
    ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = ctx.fillStyle; ctx.beginPath(); ctx.moveTo(gx - 34, hy + 68); ctx.lineTo(gx - 66, hy + 112); ctx.lineTo(gx - 106, hy + 92); ctx.stroke();   // one arm is round Grandma
    ctx.beginPath(); ctx.moveTo(gx + 34, hy + 68); if (t >= 0) { ctx.lineTo(gx + 78, hy + 50); ctx.lineTo(gx + 90 + Math.sin(t * 9) * 16, hy - 14); } else { ctx.lineTo(gx + 54, hy + 120); ctx.lineTo(gx + 48, hy + 172); } ctx.stroke();
  }
  const soft = document.createElement('canvas'); soft.width = W; soft.height = H; const sx = soft.getContext('2d');
  function draw() {
    x.globalAlpha = 1; x.drawImage(back, 0, 0);
    sx.clearRect(0, 0, W, H); sx.fillStyle = '#f4ead0'; gapShape(sx, P.wave); x.globalAlpha = 0.04 + P.gap * 0.9; x.drawImage(soft, 0, 0); if (P.gap < 0.6) { x.globalAlpha = (1 - P.gap) * 0.07; for (const [a, b] of [[-5, 0], [5, 0], [0, -5], [0, 5]]) x.drawImage(soft, a, b); } x.globalAlpha = 1;
    if (pal && P.pal > 0) { x.globalAlpha = P.pal; x.drawImage(pal, 212, 84, 396, 396); x.globalAlpha = 1; }
    x.drawImage(girl, 48, 84, 396, 396);
    if (P.fade > 0) { const fx = 246, fy = 182, r = 74, g = x.createRadialGradient(fx, fy, r * 0.35, fx, fy, r); g.addColorStop(0, `rgba(240,228,196,${P.fade})`); g.addColorStop(0.65, `rgba(238,225,192,${P.fade * 0.9})`); g.addColorStop(1, 'rgba(238,225,192,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(fx, fy, r, r * 1.1, 0, 0, 7); x.fill(); }
    const v = x.createRadialGradient(W / 2, H / 2, 160, W / 2, H / 2, 420); v.addColorStop(0, 'rgba(60,36,12,0)'); v.addColorStop(1, 'rgba(60,36,12,.55)'); x.fillStyle = v; x.fillRect(0, 0, W, H); x.strokeStyle = '#f2e6c8'; x.lineWidth = 22; x.strokeRect(8, 8, W - 16, H - 16); tex.needsUpdate = true;
  }
  draw();
  const g = new THREE.Group(), fr = std('#6a4220', { roughness: 0.45 }), gold = std('#c8a050', { metalness: 0.7, roughness: 0.35 });
  for (const [w, h, a, b] of [[0.62, 0.05, 0, 0.225], [0.62, 0.05, 0, -0.225], [0.05, 0.42, -0.285, 0], [0.05, 0.42, 0.285, 0]]) add(g, new THREE.BoxGeometry(w, h, 0.035), fr, a, b, 0.018);
  for (const [w, h, a, b] of [[0.54, 0.01, 0, 0.2], [0.54, 0.01, 0, -0.2], [0.01, 0.4, -0.262, 0], [0.01, 0.4, 0.262, 0]]) add(g, new THREE.BoxGeometry(w, h, 0.03), gold, a, b, 0.018);
  const pic = add(g, new THREE.PlaneGeometry(0.53, 0.4), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.12 }), 0, 0, 0.012); pic.castShadow = false;
  g.userData = { P, draw, pic, set(o) { Object.assign(P, o); draw(); } };
  g.tick = (dt, t) => { if (P.wave >= 0) { P.wave += dt; draw(); } };
  return g;
}
