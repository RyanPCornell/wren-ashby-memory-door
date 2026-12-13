// Chapter 9: Following the Clue.
// A clue used to be a ball of thread. This one goes under the castle, round a great many corners, and up to a very small desk.
import { openChapter, B } from './chapter.js?v=1';
import { labyrinth } from './rooms2.js?v=1';
import { barMesh, makeClew } from './folk.js?v=1';

const C = await openChapter({ id: 'ch9', loading: 'Winding the thread...', blurb: 'There is a labyrinth under the castle. Please do not let go of the string.', rooms: () => ({ lab: labyrinth() }) });
const { THREE, V3, wait, wa, wren, R, S, FX, music, graft, cast, castAll, comma, stand, look, P, face, gesture, go, on, say, sparkle, puff, add, paper, dark, card, enter, place, shot, turnTo, tween, castSpell, practice } = C;
const K = R.lab, LEN = K.len; let clew = null, kk = 0.05, cut = false;
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, ...o });
// everybody walks along the thread in a line. `out` is how far (in metres) each one is behind Ada, and how far to the side.
const LINE = { ada: [0, 0], wren: [0.85, -0.3], nell: [0.95, 0.34], comma: [1.6, 0.05], theo: [1.95, -0.3], mibs: [2.1, 0.34] };
const tangent = k => { const a = K.pos(Math.max(0, k - 0.004)), b = K.pos(Math.min(1, k + 0.004)); return b.sub(a).normalize(); };
function line(k) { kk = k; for (const [id, [back, side]] of Object.entries(LINE)) { const p = P(id); if (!p) continue; const q = Math.max(0.0, k - back / LEN), c = K.pos(q), t = tangent(q); p.position.set(c.x - t.z * side, 0, c.z + t.x * side); let d = Math.atan2(t.x, t.z) - p.rotation.y; p.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * 0.25; } K.thread(cut ? 0 : k); }
const pace = v => Object.keys(LINE).forEach(id => { const p = P(id); if (!p) return; if (p.userData.A) p.userData.A.speed = v; else p.userData.S.mode = v ? 'walk' : 'idle'; });
// the camera walks backwards in front of them, along the same corridor
function ahead(k, d = 2.0) { const c = K.pos(Math.min(1, k + d / LEN)), a = K.pos(k - 0.6 / LEN); return [[c.x, 1.5, c.z], [a.x, 0.85, a.z]]; }
let walking = Promise.resolve();
const walkOn = (k1, dur, d) => { walking = walking.then(async () => { const k0 = kk; pace(0.9); await tween(dur, k => { line(k0 + (k1 - k0) * k); shot(ahead(kk, d), false, 3); }); pace(0); }); return walking; };
const clewOn = () => { clew = add(makeClew(), 0, 0.7, 0, 0, 'clew'); clew.traverse(o => { if (o.isLight) o.intensity = 0.25; if (o.isMesh) o.material.emissive.set('#a85a10'); }); K.carry.intensity = 3.2; S.tickers.add(hold); }; const hold = () => { const a = P('ada'); if (!clew || !clew.parent || !a) return; const y = a.rotation.y; clew.position.set(a.position.x + Math.sin(y) * 0.2, 0.74, a.position.z + Math.cos(y) * 0.2); clew.rotation.x += a.userData.A.speed * 0.06; K.carry.position.set(a.position.x + Math.sin(y) * 0.5, 2.5, a.position.z + Math.cos(y) * 0.5); };
async function crew() { for (const id of ['ada', 'nell', 'theo', 'mibs']) await cast(id, [0, 0, 0, 0]); comma(0, 0, 0); clewOn(); S.quill.visible = false; }

// ================================================================ 1. A ball of thread
async function sceneThread() {
  await card('Under the Castle', 'A door behind the third tapestry', async () => { music.cue('mystery'); enter('lab'); K.box = [-9.75, -7.85, 3.6, 9.2]; K.thread(0.02); await crew(); stand(P('ada'), [-8.75, 0, 6.5, 0]); stand(wren, [-9.25, 0, 7.6, 2.6]); stand(P('nell'), [-8.4, 0, 7.75, Math.PI]); stand(P('theo'), [-9.3, 0, 6.75, 0.6]); stand(P('mibs'), [-8.2, 0, 6.8, -0.5]); P('comma').position.set(-8.85, 0, 7.2); P('comma').rotation.y = Math.PI; await cast('cordelia', [-8.85, 0, 8.5, Math.PI]); shot([[-8.1, 1.75, 4.6], [-8.85, 0.85, 7.4]], true); });
  await say([
    [null, 'The muddy bootprints went behind a tapestry, through a door, and down some steps. And then they went on into the dark, where there were a great many corners.', { shot: [[-8.1, 1.75, 4.6], [-8.85, 0.85, 7.4]] }],
    ['ada', 'It’s a labyrinth. Nobody’s been down here and come back with a map. The map always turns out blank. So we’re not taking a map. We’re taking a CLUE.', { do: () => gesture('ada', 'raise') }],
    ['mibs', 'That’s a ball of string.', { face: ['mibs', { happy: 0.4 }] }],
    ['ada', 'It IS a clue! That’s what the word used to mean! There’s an old Greek story about a hero in a labyrinth, and he found his way out with a ball of thread. A ball of thread was called a <i>clew</i>. So now it’s anything that leads you to an answer.'],
    ['theo', 'So when Professor Nightingale says I haven’t got a clue...'],
    ['ada', 'She means that you haven’t got any string. Yes.', { face: ['ada', { happy: 0.5 }] }],
    ['cordelia', 'I’ll hold the other end. If I pull three times, somebody’s coming. If I pull ten times, I’m bored.', { face: ['cordelia', { happy: 0.3 }], do: () => gesture('cordelia', 'raise') }],
    ['nell', 'Whose turn is it to look at me?'],
    ['wren', 'Mine. Hold my hand when we get to the dark bits.', { face: ['wren', { happy: 0.6 }] }],
    ['ada', 'It only unwinds if you spell at it. I’ve had it on all night, soaking in synonyms. Ready? Stay behind me. Keep LEFT at the ' + B('ammonite') + '.', { face: ['ada', { happy: 0.3 }] }],
  ]);
  await walkOn(0.06, 1.6);
  await practice(9, 'Unwind the thread', { onCorrect: n => { walkOn(Math.min(0.56, 0.06 + n * 0.055), 3.2); FX.chime(520 + n * 40); } }, ahead(0.06));
  await walking; await walkOn(0.585, 2.0); K.box = [-1.0, 0, 0, 0]; { const p = K.pos(0.585), q = 2.6; K.box = [p.x - q, p.x + q, p.z - 0.95, p.z + 0.95]; }
  const here = ahead(0.585, 2.0);
  await say([
    [null, 'Left, right, right again, and round, and back. The thread ran out behind them in a thin gold line. It was the only thing down there that knew the way home.', { shot: here }],
    ['mibs', 'How far have we gone?', { shot: here }],
    ['ada', 'We’re nearly under the lake. This bit sticks out into it. There’s water on three sides of us, so it’s ' + B('peninsular') + '. That’s Latin for “ALMOST an island.”', { shot: here }],
    ['theo', 'I’d like to be almost a lot of things, but not almost under a lake.', { shot: here, face: ['theo', { sad: 0.3, surprised: 0.4, happy: 0 }] }],
    ['wren', 'What’s that smell? It’s like a garage.', { shot: here }],
    ['ada', 'It’s the lamps. ' + B('Petroleum') + '. <i>Petra</i>, rock, and <i>oleum</i>, oil. Rock oil. It’s all LABELS, once you know how to read them.', { shot: here, face: ['ada', { happy: 0.6 }] }],
    [null, 'She said it very fast, and very happily, like somebody who has had a thing stolen, and got it back, and is never going to be bored by it again.', { shot: here }],
    ['nell', 'Ssh. Listen. Somebody’s humming.', { shot: here, face: ['nell', { surprised: 0.6, happy: 0 }], do: () => { FX.rumble(1.2); } }],
  ]);
}

// ================================================================ 2. Professor Radish's secret
async function sceneRadish() {
  let sack, slab, bars = [], root; const Z = -8.8;
  await dark(async () => {
    music.cue('mystery'); enter('lab'); K.box = [-0.9, 9.6, Z - 0.95, Z + 0.95]; K.thread(0.7); await crew(); S.quill.visible = true;
    // the great root comes through here, along the wall, and it is wearing bandages
    root = new THREE.Group(); const cv = new THREE.CatmullRomCurve3([[2.6, 2.95, -9.6], [3.4, 2.2, -9.72], [4.6, 1.5, -9.74], [5.8, 1.2, -9.72], [7.2, 0.8, -9.72], [8.6, -0.1, -9.6]].map(p => V3(...p))); root.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 80, 0.2, 14), std('#8a6040'))); root.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 80, 0.206, 14), new THREE.MeshBasicMaterial({ color: '#ffb45a', transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false })));
    for (const u of [0.3, 0.42, 0.46, 0.6, 0.78]) { const p = cv.getPointAt(u), t = cv.getTangentAt(u), m = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.215, 0.24, 18, 1, true), std('#f4efe2', { side: THREE.DoubleSide })); m.position.copy(p); m.quaternion.setFromUnitVectors(V3(0, 1, 0), t); m.castShadow = true; root.add(m); } for (const u of [0.53, 0.68]) { const p = cv.getPointAt(u), m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 0.05), new THREE.MeshBasicMaterial({ color: '#050408' })); m.position.set(p.x, p.y, p.z + 0.21); m.rotation.z = -0.3; root.add(m); } add(root, 0, 0, 0);
    slab = new THREE.Group(); const sm = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.5, 2.16), std('#4a5066')); sm.castShadow = true; slab.add(sm); add(slab, 2.7, 3.2, Z);
    stand(P('ada'), [3.0, 0, Z, Math.PI / 2]); stand(wren, [2.5, 0, Z + 0.45, Math.PI / 2]); stand(P('nell'), [2.2, 0, Z - 0.3, Math.PI / 2]); stand(P('theo'), [1.6, 0, Z + 0.4, Math.PI / 2]); stand(P('mibs'), [1.35, 0, Z - 0.35, Math.PI / 2]); P('comma').position.set(1.9, 0, Z); P('comma').rotation.y = Math.PI / 2;
    await cast('radish', [5.6, 0, -9.05, Math.PI]); sack = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 14), std('#8a6a44')); sack.scale.set(1, 1.15, 0.9); add(sack, 6.3, 0.27, -9.0); P('radish').userData.A.act = 'Spell_Simple_Idle_Loop'; shot([[3.7, 1.55, -7.95], [5.9, 1.0, -9.3]], true);
  }, 0.3);
  const RT = [[3.7, 1.55, -7.95], [5.9, 1.0, -9.3]], KIDS = [[4.9, 1.5, -8.0], [2.3, 0.85, Z]], RD = [[4.5, 1.45, -8.1], [5.6, 1.15, -9.05]];
  await say([
    [null, 'It was Professor Radish. She had her sleeves rolled up and her back to them. She was humming a lullaby to a root as thick as a tree trunk. And she was putting a bandage on it.', { shot: RT }],
    ['ada', 'STOP! Put DOWN the... the bandage?', { shot: KIDS, face: ['ada', { surprised: 0.9, happy: 0 }] }],
    ['radish', 'AAH! Oh! Oh, my stars, you gave me such a fright. What are you DOING down here? It isn’t safe!', { shot: RD, face: ['radish', { surprised: 1, happy: 0 }], do: () => { P('radish').userData.A.act = null; turnTo(P('radish'), -0.75, 0.4); } }],
    ['wren', 'We followed you. We thought that you were helping it. You’re always sneaking about at night with a sack.', { shot: KIDS }],
    ['radish', 'The sack? It’s ' + 'seaweed and old tea leaves. It’s for the roots. Something comes down here every night and crosses them out, and every night I come down and patch them up.', { shot: RD, face: ['radish', { sad: 0.5, happy: 0.1 }], }],
    ['mibs', 'So when you said it was for the TURNIPS...', { shot: KIDS }],
    ['radish', 'I didn’t want to frighten you. I have been sleeping ' + B('supine') + ' on a stone floor for three weeks, dear, with a trowel. I’m not a villain. I’m only very, very tired.', { shot: RD }],
    ['ada', 'I made a chart about you.', { on: 'ada', face: ['ada', { sad: 0.7, happy: 0 }] }],
    ['radish', 'Was it a good one?', { shot: RD }],
    ['ada', 'It was EXCELLENT. It was just wrong. I’m sorry. I thought that because you were new, it had to be you.', { on: 'ada', face: ['ada', { sad: 0.6, happy: 0 }] }],
    ['radish', 'Well. You came all this way to find out, and then you said it out loud. There are grown-ups who never manage either half.', { shot: RD, face: ['radish', { happy: 0.6 }] }],
  ]);
  FX.rumble(3); music.cue('unspeller'); for (let k = 0; k < 2; k++) { const b = barMesh(3.2, 0.3, 0.34); add(b, 2.7, 4.2, Z + (k ? 0.6 : -0.6)); bars.push(b); }
  await tween(0.8, k => { slab.position.y = 3.2 - 0.6 * k * k; }); FX.bang(); FX.bar(); for (let k = 0; k < 14; k++) puff(V3(1.4 + Math.random() * 2.6, 2.3, Z + (Math.random() - 0.5) * 1.6), '#8a90a8', 2, 0.3);
  const UP = [[5.0, 1.15, -8.0], [2.6, 1.45, Z]];
  await say([
    [null, 'The whole labyrinth jumped. Something enormous had stamped on it from above. The ceiling groaned, and a great square piece of it began to come down.', { shot: UP, do: () => { tween(2.5, k => { slab.position.y = 2.6 - 0.25 * k; }); } }],
    ['radish', 'It’s heard us! It’s crossing out the CEILING!', { shot: RD, face: ['radish', { surprised: 1, happy: 0 }] }],
    ['theo', 'Is it an earthquake? Is it ' + B('tectonic') + '?', { shot: KIDS, face: ['theo', { surprised: 0.9, happy: 0 }] }],
    ['wren', 'It needs holding UP! Professor, how do you hold up something that heavy?', { shot: KIDS, face: ['wren', { surprised: 0.6, angry: 0.2, happy: 0 }] }],
    ['radish', 'The same way that a tree does, dear. From UNDERNEATH.', { shot: RD }],
  ]);
  await graft({ job: 'The ceiling needs a word that means to <b>carry from underneath</b>.', parts: [['sub-', 'from below'], ['port', 'carry'], ['ex-', 'out'], ['rupt', 'break']], answer: ['sub-', 'port'], makes: 'support', why: '<i>Sub-</i> is from below, and <i>port</i> is carry. Say <i>subport</i> quickly a few times and the <b>b</b> gives up and turns into a <b>p</b>.', tries: { 'ex-+port': 'That carries things OUT. The ceiling doesn’t want to go out. It wants to come IN.', 'ex-+rupt': 'Break out? No! NO more breaking!' } });
  const glow = new THREE.Group(); for (const [x, z] of [[1.3, -0.8], [1.3, 0.8], [4.1, -0.8], [4.1, 0.8]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 1, 12), new THREE.MeshBasicMaterial({ color: '#ffd07a', transparent: true, opacity: 0.75 })); m.position.set(x, 0, Z + z); m.userData.r = 1; glow.add(m); } add(glow, 0, 0, 0); let top = 2.35; const posts = k => glow.children.forEach(m => { const h = Math.max(0.01, (top - 0.25) * k); m.scale.y = h; m.position.y = h / 2; }); posts(0); FX.grow(); await tween(0.9, k => posts(k)); Object.keys(LINE).forEach(id => { if (P(id) && P(id).userData.A) P(id).userData.A.gesture = 'raise'; }); P('radish').userData.A.gesture = 'raise'; music.cue('battle');
  await castSpell(5, 'Hold up the ceiling', { shot: UP, onCorrect: n => { top = Math.min(2.75, 2.35 + n * 0.08); slab.position.y = top; posts(1); FX.rumble(0.5); }, onCast: (n, T, ok) => { if (ok) { const a = slab.position.y; tween(1.2, k => { slab.position.y = a + (3.16 - a) * k; top = slab.position.y; posts(1); }); } }, weak: m => `${m} words! It stops coming down, but it isn’t going up. Try for <b>5</b> in a row!` });
  slab.position.y = 3.16; bars.forEach(b => { b.visible = false; }); Object.keys(LINE).forEach(id => { if (P(id) && P(id).userData.A) P(id).userData.A.gesture = null; }); P('radish').userData.A.gesture = null; tween(1.5, k => glow.children.forEach(m => { m.material.opacity = 0.75 * (1 - k); })); music.cue('mystery');
  await say([
    [null, 'There was a thump, and then a click, like the last piece of a jigsaw. The ceiling was a ceiling again.', { shot: UP }],
    ['mibs', 'We lifted a CASTLE.', { shot: KIDS, face: ['mibs', { happy: 1 }] }],
    ['radish', 'You did. I’ve never been so proud of anyone, or so cross with them. Now, listen. I can’t leave this root tonight. But whoever has been letting that thing in comes from down THERE.', { shot: RD, do: () => { turnTo(P('radish'), Math.PI / 2, 0.5); } }],
    ['radish', 'I’ve heard them go by. They hum. They sound so happy, the poor soul. I’ve never had the heart to look.', { shot: RT, face: ['radish', { sad: 0.5, happy: 0 }], do: () => turnTo(P('radish'), -0.75, 0.6) }],
    ['ada', 'Then we’ll look. I’m all out of ' + B('cogitation') + '. I want to SEE.', { on: 'ada', face: ['ada', { angry: 0.2, happy: 0.3 }] }],
  ]);
}

// ================================================================ 3. The far room
async function sceneDesk() {
  await dark(async () => { music.cue('mystery'); enter('lab'); K.box = null; cut = false; await crew(); line(0.81); for (let k = 0; k < 20; k++) line(0.81); shot(ahead(0.81), true); }, 0.3);
  const snipAt = 0.9; await walkOn(0.845, 2.2); const here = ahead(0.845); const p0 = K.pos(0.845);
  await say([
    ['ada', 'We’re nearly at the end of the thread. There’s about one more corner left in it.', { shot: here }],
    [null, 'Something in the dark went <i>snip</i>.', { shot: here, do: () => { FX.snap(); tween(0.6, k => { K.carry.intensity = 3.2 - k * 1.8; }); if (clew) clew.visible = false; cut = true; K.thread(0); music.cue('unspeller'); } }],
    ['theo', 'Ada? Where’s the string gone?', { shot: here, face: ['theo', { surprised: 0.9, happy: 0 }] }],
    ['ada', 'It’s been crossed out. Nobody move. Let me think.', { shot: here, face: ['ada', { surprised: 0.4, happy: 0 }] }],
    [null, 'It was very dark. Wren could hear everybody breathing, and a small toad. Then Ada laughed.', { shot: here }],
    ['ada', 'I READ it. Every corner! I’ve been reading it out loud the whole way down! It can steal the thread. It can’t steal it out of ME. Not twice.', { shot: here, face: ['ada', { happy: 0.8, angry: 0.2 }] }],
    ['wren', 'Then you lead, and we’ll make the light.', { shot: here }],
  ]);
  await castSpell(5, 'The last turning', { shot: here, onCorrect: n => { K.carry.intensity = 1.4 + n * 0.4; FX.chime(500 + n * 70); walkOn(0.845 + n * 0.012, 1.4); }, onCast: (n, T, ok) => { if (ok) { cut = false; if (clew) clew.visible = true; K.carry.intensity = 3.2; } }, weak: m => `${m} words! There’s a glimmer, and then it’s dark again. Try for <b>5</b> in a row!` });
  await walking; cut = false; K.carry.intensity = 3.2; if (clew) clew.visible = true; music.cue('memory'); await walkOn(0.995, 5.0, 2.2);
  await dark(async () => { K.box = [3.6, 9.6, 3.6, 9.6]; K.thread(1); if (clew) { clew.removeFromParent(); clew = null; } S.quill.visible = true; stand(P('ada'), [6.2, 0, 6.3, 0]); stand(wren, [6.95, 0, 6.2, -0.1]); stand(P('nell'), [7.6, 0, 6.5, -0.6]); stand(P('theo'), [5.4, 0, 6.2, 0.4]); stand(P('mibs'), [4.9, 0, 6.8, 0.8]); P('comma').position.set(7.2, 0, 7.0); P('comma').rotation.y = -0.5; K.carry.position.set(6.4, 2.2, 6.0); shot([[8.9, 1.9, 4.4], [6.5, 0.7, 7.4]], true); }, 0.2);
  const ROOM = [[8.9, 1.9, 4.4], [6.5, 0.7, 7.4]], DESK = [[7.1, 1.35, 6.7], [6.6, 0.6, 8.0]], BACK = [[6.3, 1.25, 8.9], [6.4, 0.95, 6.3]];
  await say([
    [null, 'They had all been ready for something terrible. A throne, perhaps. Some bones. Mibs had been rather hoping for bones.', { shot: ROOM }],
    [null, 'It was a desk. It was a very small desk, with a candle, and a cup of cold tea, and a piece of paper so long that it went over the edge and along the floor.', { shot: DESK }],
    ['ada', 'It’s a list. It’s in green ink. It’s all been done so ' + 'carefully. Whoever wrote this was trying to get it RIGHT.', { shot: BACK, do: () => { go('ada', 6.15, 7.05, 1, 0.3); } }],
  ]);
  await paper('<h3>THINGS I MUST DO</h3><p><i>(Written down, because somebody keeps stealing it out of my head.)</i></p><p>1. Open the window on the fourth floor, for some visitors.</p><p>2. Leave the library door on the latch. Ten o’clock.</p><p>3. Borrow the Quillball rulebook.</p><p>4. <u>Water the daisies.</u> (That one is mine.)</p><p>5. He is TALL. He says it is homework. I do not think that it is homework.</p><p>6. Look for a door in a tree.</p><p>7. Who was Rosalind’s friend? I knew this. I KNEW this.</p>', 'Put it back', 'note', 1);
  await say([
    ['theo', 'I know that writing. He writes “Splendid!” on my homework in it, even when it isn’t.', { on: 'theo', face: ['theo', { sad: 0.8, happy: 0 }] }],
    ['mibs', 'Thimble. It’s Professor THIMBLE.', { on: 'mibs', face: ['mibs', { sad: 0.6, surprised: 0.3, happy: 0 }] }],
    ['wren', 'He isn’t helping it. It’s USING him. It gives him a job every night, and then it steals the memory, and every morning he wakes up and he doesn’t know.', { shot: BACK, face: ['wren', { sad: 0.5, angry: 0.3, happy: 0 }] }],
    ['nell', 'Number seven. That’s me. He was my teacher. He used to let me feed his fish.', { shot: () => on('nell', { d: 1.1 }), face: ['nell', { sad: 0.7, happy: 0.1 }] }],
    [null, 'Down at the far end of the dark, somebody was humming.', { shot: ROOM, do: () => { FX.eerie(); Object.keys(LINE).forEach(id => { if (id !== 'comma') look(P(id) || wren, V3(8.8, 0, 2.2), 0.5); }); } }],
  ]);
  const th = await cast('thimble', [8.8, 0.1, -0.6, 0]), gl = new THREE.PointLight(0xa8d0ff, 2.2, 3, 1.2); gl.position.set(-0.2, 1.5, 0.9); th.add(gl); shot([[7.7, 1.5, 6.4], [8.7, 1.1, 2.6]], true); const tp = th.position; await tween(3.6, k => { tp.z = -0.6 + k * 4.4; });
  await say([
    [null, 'He came round the corner an inch above the floor, as if he had all the time in the world.', { shot: [[7.9, 1.5, 5.6], [8.8, 1.2, 3.8]], do: () => { turnTo(th, -0.4, 0.5); } }],
    ['thimble', 'Good evening, children! What a nice surprise. Have I been here before?', { shot: [[7.9, 1.5, 5.6], [8.8, 1.2, 3.8]], face: ['thimble', { happy: 0.5 }], do: () => gesture('thimble', 'wave2') }],
    [null, 'And nobody knew what to say.', { shot: [[8.3, 1.75, 3.9], [6.4, 0.85, 6.6]] }],
  ]);
}
C.begin([sceneThread, sceneRadish, sceneDesk], { cue: 'mystery', start: ['lab', 'open'], next: 'Some things are very hard to remember. Somebody is going to be very brave.' });
