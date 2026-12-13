// Chapter 4: The Lion's Tooth.
// Somebody has watered the castle with the wrong can, and everything in the Great Stair has woken up as what its name
// used to mean: dandelions roar, the window cries, and Mibs has mice in her sleeves.
import { openChapter, B } from './chapter.js?v=1';
import { stairhall } from './rooms3.js?v=1';
import { makeDandelion, makeDaisy, makeMouse, prop } from './folk.js?v=1';

const C = await openChapter({ id: 'ch4', loading: 'Watering the flowers...', blurb: 'Saturday. Nobody has touched anything. Nobody has touched anything MUCH.', rooms: () => ({ hall: stairhall() }) });
const { THREE, V3, wait, wa, wren, R, S, FX, music, cast, castAll, comma, stand, look, P, face, gesture, act, hop, go, on, say, sparkle, puff, add, card, enter, place, shot, turnTo, tween, castSpell, practice, explore } = C;
const H = R.hall; H.box = [-7.2, 7.2, -4.2, 10.2];
const W = { lions: [], daisies: [], mice: [] }; let eye, can;
const POT = new THREE.MeshStandardMaterial({ color: '#a85a38', roughness: 0.9 }), SOIL = new THREE.MeshStandardMaterial({ color: '#3a2418', roughness: 1 }), ST = new THREE.MeshStandardMaterial({ color: '#8a8294', roughness: 0.9 });
function pot(x, z, r = 0.3) { const g = new THREE.Group(), a = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.75, r * 1.2, 24), POT), b = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.88, r * 0.88, 0.02, 24), SOIL); a.position.y = r * 0.6; b.position.y = r * 1.2; a.castShadow = true; g.add(a, b); add(g, x, 0, z); return r * 1.2; }
// a round window that used to be a wind-eye, and now is one: an iris, a lid, and tears
function windEye() {
  const g = new THREE.Group(), U = { open: 1, cry: 1, look: 0 }, m = (geo, c, z, o = {}) => { const q = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, ...o })); q.position.z = z; g.add(q); return q; };
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.13, 14, 48), ST); g.add(ring); m(new THREE.CircleGeometry(0.84, 48), '#f4f8ff', 0.0, { emissive: '#c8d8ff', emissiveIntensity: 0.25 }); const iris = m(new THREE.CircleGeometry(0.42, 40), '#3a8ad0', 0.02, { emissive: '#2a6ab0', emissiveIntensity: 0.5 }), pup = m(new THREE.CircleGeometry(0.19, 32), '#0a1020', 0.03), gl = m(new THREE.CircleGeometry(0.07, 20), '#ffffff', 0.04, { emissive: '#ffffff', emissiveIntensity: 0.8 });
  const lid = new THREE.Group(); g.add(lid); const lg = new THREE.CircleGeometry(0.87, 48), up = new THREE.Mesh(lg, ST); up.position.z = 0.06; lid.add(up);
  const lash = []; for (let k = 0; k < 7; k++) { const a = Math.PI * (0.2 + k * 0.1), c = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.3, 0.035), new THREE.MeshStandardMaterial({ color: '#2a2430' })); c.position.set(Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0.06); c.rotation.z = a - Math.PI / 2; g.add(c); lash.push(c); }
  const tears = []; for (let k = 0; k < 5; k++) { const t = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), new THREE.MeshStandardMaterial({ color: '#8ac8ff', roughness: 0.05, transparent: true, opacity: 0.85 })); t.scale.y = 1.5; g.add(t); tears.push(t); }
  g.userData = { U, eye: 0.1, camD: 2.6 }; g.tick = (dt, t) => { const bl = U.open > 0.5 && Math.sin(t * 0.8) > 0.97 ? 0.1 : 1, o = U.open * bl; lid.position.y = 1.0 * o + 0.0; up.scale.y = 1 - o * 0.72; up.position.y = o * -0.05; const lx = Math.sin(t * 0.6) * 0.14; iris.position.x = pup.position.x = lx; gl.position.x = lx - 0.1; gl.position.y = 0.1; tears.forEach((q, i) => { const k = (t * 0.5 + i / 5) % 1; q.visible = U.cry > 0.2; q.position.set(-0.28 + (i % 3) * 0.28, -0.45 - k * 1.5, 0.12 + k * 0.1); q.scale.setScalar(0.6 + k * 0.5); q.scale.y *= 1.4; }); };
  return g;
}
async function setHall(all) {
  enter('hall'); H.plaque.set('A PORTRAIT OF LADY PEMBERLY'); H.armors.forEach(a => { a.userData.visor = 0; a.userData.rattle = 0; }); H.fly.userData.swing = 0; H.door.seam.opacity = 0; H.door.light.intensity = 0; S.CAST.pemberly = { p: H.pemPerson }; S.quill.visible = true;
  W.lions = []; W.daisies = []; W.mice = []; for (const [x, z] of [[-5.7, -1.1], [-5.1, 0.1], [-6.1, 0.9], [-4.6, -1.7]]) { const h = pot(x, z), d = makeDandelion(); d.scale.setScalar(1.25); add(d, x, h, z, 1.3 + Math.random() * 0.4); W.lions.push(d); }
  for (const [x, z] of [[-1.9, 8.9], [-1.2, 9.3], [1.2, 9.3], [1.9, 8.9], [2.7, 9.2]]) { const h = pot(x, z, 0.22), d = makeDaisy(); d.scale.setScalar(1.3); d.userData.S.open = d.userData.S.want = 0; add(d, x, h, z, Math.PI); W.daisies.push(d); }
  eye = windEye(); add(eye, 7.86, 2.3, -0.75, -Math.PI / 2, 'windeye'); const pd = add(prop.puddle('#6aa8d8', 0.8), 7.0, 0.015, -0.75); pd.rotation.x = -Math.PI / 2;
}
const LION = [[-2.9, 1.5, 1.6], [-5.5, 0.7, -0.6]], EYE = [[3.9, 1.7, 0.6], [7.8, 1.95, -0.75]], DAISY = [[-0.4, 1.35, 6.0], [0.3, 0.6, 9.3]];

// ================================================================ 1. Saturday
async function sceneMorning() {
  await card('The Great Stair', 'Saturday, a little after breakfast', async () => { music.cue('hall'); await setHall(); W.daisies.forEach(d => { d.visible = true; }); stand(wren, [0.3, 0, 4.6, Math.PI]); await castAll([['ada', [1.1, 0, 4.9, Math.PI]], ['theo', [-0.6, 0, 4.8, Math.PI]], ['mibs', [-1.3, 0, 5.2, Math.PI]]]); comma(0.75, 4.1, Math.PI); shot([[2.6, 1.9, 8.0], [-1.2, 1.1, 0]], true); });
  await say([
    [null, 'On Saturdays there were no lessons, which is why nobody had noticed the flowers.', { shot: [[2.6, 1.9, 8.0], [-1.2, 1.1, 0]] }],
    ['ada', 'I made a chart. Professor Radish comes out of the floor. Black bars come out of the wall. Both of them started in the same week. It isn’t a nice chart.'],
    ['theo', 'She gave me a biscuit. Evil people don’t give you biscuits.'],
    ['ada', 'Theo, that is EXACTLY what evil people give you.', { face: ['ada', { angry: 0.2, happy: 0 }] }],
    [null, 'ROAR.', { shot: LION, do: () => { FX.growl(); W.lions.forEach(l => { l.userData.S.mode = 'roar'; }); } }],
    ['mibs', 'Was that your stomach?', { do: () => W.lions.forEach(l => { l.userData.S.mode = 'idle'; }) }],
    ['theo', 'My stomach’s more of a ' + B('whimsical') + ' gurgle.'],
    [null, 'By the wall stood four pots of dandelions. They had teeth. They were showing them to everybody.', { shot: LION, do: () => { FX.growl(); W.lions.forEach(l => { l.userData.S.mode = 'roar'; }); } }],
  ]);
  W.lions.forEach(l => { l.userData.S.mode = 'idle'; });
  can = add(prop.can(), 0.9, 0, 1.6, 0.4, 'can'); const tag = prop.card('ROOT TONIC', 0.2, 0.1); tag.position.set(0, 0.1, 0.115); can.add(tag);
  await say([
    ['wren', 'Why have the flowers got TEETH?', { face: ['wren', { surprised: 0.9, happy: 0 }] }],
    [null, 'There was a watering can lying in the middle of the rug. It was empty. Somebody had tied a label to it.', { shot: [[1.5, 0.75, 2.6], [0.9, 0.12, 1.6]] }],
    ['ada', '“Root Tonic. One drop only. Makes a word remember what it used to be.” Oh no. Oh, somebody’s watered EVERYTHING with it!', { do: () => { FX.rustle(2); } }],
    ['wren', 'Dandelion! Professor Radish said it last week. It’s French. <i>Dent de lion</i>. It means a LION’S TOOTH!', { face: ['wren', { surprised: 0.5, happy: 0.6 }] }],
    ['mibs', 'Something’s wriggling in my sleeves.', { face: ['mibs', { surprised: 0.8, happy: 0 }] }],
    ['ada', 'It’s everything. Every word in this hall has woken up as what it used to mean. We’ve got to put them right before somebody walks past a HOTDOG.'],
  ]);
}

// ================================================================ 2. The Great Stair, wide awake
async function sceneExplore() {
  const M = [];
  await card('Everything Wakes', 'Please do not feed the lions', async () => { music.cue('hall'); await setHall(); can = add(prop.can(), 0.9, 0, 1.6, 0.4, 'can'); stand(wren, [0.2, 0, 4.2, Math.PI]); await castAll([['ada', [5.0, 0, 0.9, 1.9]], ['theo', [-3.6, 0, 1.6, -2.2]], ['mibs', [2.6, 0, 3.2, -0.9]], ['nell', [-0.2, 0, 7.5, 0]]]); comma(0.7, 4.7); for (let k = 0; k < 5; k++) { const m = makeMouse(); m.scale.setScalar(1.25); P('mibs').add(m); m.position.set([0.15, -0.15, 0.1, -0.09, 0.02][k], [0.86, 0.88, 0.97, 0.72, 1.22][k], [0.04, 0.02, 0.06, 0.12, -0.02][k]); m.rotation.y = k; m.userData.S.mode = 'run'; S.tickers.add(m.tick); S.people.push(m); M.push(m); } shot('open', true); });
  const lionSpot = async d => { if (d) return line3(['theo', 'They’re asleep. Don’t wake them. One of them snores in French.']);
    W.lions.forEach(l => { l.userData.S.mode = 'roar'; }); FX.growl();
    await say([
      ['theo', 'I tried reasoning with them. They’re not reasonable. They’re being really ' + B('obstreperous') + '.', { face: ['theo', { surprised: 0.6, happy: 0 }] }],
      ['reginald', 'Croak.', { shot: () => on('theo', { d: 1.0, up: 0.28 }), do: () => FX.croak() }],
      ['theo', 'Reginald roared back. That’s as loud as he goes.'],
      ['wren', 'Lions like stories. Everyone knows that. Sit, you lot!', { shot: LION }],
    ]);
    await practice(8, 'Tame the lions', { onCorrect: n => { const l = W.lions[(n - 1) % 4]; l.userData.S.mode = 'idle'; FX.poof(); sparkle(l.getWorldPosition(V3(0, 0, 0)).add(V3(0, 0.7, 0)), '#ffe08a', 10, 0.7); if (n < 5) W.lions.slice(n % 4).forEach(q => { q.userData.S.mode = 'roar'; }); } }, LION);
    W.lions.forEach(l => { l.userData.S.mode = 'idle'; }); await say([[null, 'One by one the dandelions shut their mouths, yawned enormously, and went back to being yellow.', { shot: LION, do: () => FX.giggle() }], ['theo', 'You tamed LIONS. I’m such a ' + B('milquetoast') + ' that I’m scared of geese.'], ['wren', 'Everybody’s scared of geese, Theo.']]); };
  const eyeSpot = async d => { if (d) return line3(['ada', 'It winked at me. I winked back. I don’t know what we’ve agreed to.']);
    await say([
      ['ada', 'It won’t stop crying. I’ve told it some facts about glass. It made things worse.', { face: ['ada', { sad: 0.4, happy: 0 }] }],
      [null, 'The big round window had grown a lid, and lashes, and one enormous blue eye. Tears the size of plums went plop, plop, plop on the flagstones.', { shot: EYE }],
      ['ada', '<i>Window</i> is a Viking word. <i>Vindr</i>, the wind. <i>Auga</i>, an eye. A window used to be the WIND’S EYE: a hole in the wall for the wind to look in through.'],
      ['wren', 'So it’s been shut for hundreds of years, and it’s only just woken up, and nobody’s told it what it missed. No wonder. Hello, Window. Listen.', { shot: EYE }],
    ]);
    await practice(8, 'Soothe the wind-eye', { onCorrect: n => { eye.userData.U.cry = Math.max(0, 1 - n * 0.13); FX.chime(600 + n * 50); } }, EYE);
    eye.userData.U.cry = 0; tween(1.6, k => { eye.userData.U.open = 1 - k * 0.75; }); await say([[null, 'The eye stopped crying. It looked at Wren for a long, blue, friendly moment, and half closed, like a cat in the sun.', { shot: EYE, do: () => FX.whoosh(0.6) }], ['ada', 'You were NICE to it. In the modern sense.', { face: ['ada', { happy: 0.6 }] }]]); };
  const mouseSpot = async d => { if (d) return line3(['mibs', 'I kept one. He’s called Biceps. Don’t tell Ada.']);
    await say([
      ['mibs', 'WREN! There are MICE! In my ARMS!', { face: ['mibs', { surprised: 0.6, happy: 0.8 }], do: () => FX.squeak() }],
      ['mibs', 'I was showing the armor my muscles, and they RAN AWAY! They went down my sleeves!'],
      ['wren', 'Muscle. MUSCLE! It’s Latin for “little mouse”! Because when you bend your arm, it looks like there’s a mouse under your skin!', { face: ['wren', { surprised: 0.5, happy: 0.7 }] }],
      ['mibs', 'That is the BEST thing anyone has ever told me. Come back, muscles! I need you! I can’t open jars!', { do: () => gesture('mibs', 'wave2') }],
    ]);
    FX.squeak(); M.forEach((m, i) => { const a = m.position.clone(); tween(0.9 + i * 0.1, k => { m.position.x = a.x + Math.sin(k * 12 + i) * 0.1 * (1 - k); m.position.y = a.y + (0.92 - a.y) * k; m.position.z = a.z * (1 - k); m.scale.setScalar(1.25 * (1 - k * 0.98)); }).then(() => { m.visible = false; FX.pop(); }); }); await wait(1.2); gesture('mibs', 'raise', 1.4);
    await say([['mibs', 'They’re BACK! Feel that! Go on, feel it! It squeaked!', { face: ['mibs', { happy: 1 }] }]]); };
  const daisySpot = async d => { if (d) return line3(['nell', 'They watched you go all the way across the hall. They like you.']);
    look(P('nell'), wren, 0.4);
    await say([
      ['nell', 'Hello! I’m Nell. We’ve met. Shh. They’re not awake yet.', { do: () => gesture('nell', 'wave') }],
      ['wren', 'What aren’t?'],
      ['nell', 'The daisies. They’re called after the DAY’S EYE, because they open when the sun gets up. I always say good morning to them. They’re very polite. They say it back every time, as if they’d never met me, and they’re the only ones I don’t mind it from.', { face: ['nell', { happy: 0.4, sad: 0.2 }] }],
      ['wren', 'Then let’s say it together.', { do: () => { turnTo(P('nell'), 0, 0.4); turnTo(wren, 0, 0.4); } }],
    ]);
    await practice(8, 'Wake the daisies', { onCorrect: n => { const q = W.daisies[(n - 1) % 5]; q.userData.S.want = 1; FX.chime(800 + n * 60); } }, DAISY); W.daisies.forEach(q => { q.userData.S.want = 1; });
    await say([[null, 'Five small flowers opened five small eyes, looked round the hall, and blinked at everyone with enormous interest.', { shot: DAISY }], ['nell', 'Good morning. Good morning. Good morning, you. See? That’s my favorite part of the day.', { face: ['nell', { happy: 0.9 }] }]]); };
  const pemSpot = async () => say([['pemberly', 'I am a PORTRAIT, child. It comes from the French for “drawn forth.” I was drawn forth two hundred years ago, and nobody has drawn me a chair.', { shot: 'pem' }], ['pemberly', 'It was the ghost, if you want to know who did it. He came through at dawn with that dreadful little can. ' + 'He told the umbrella stand that he was on an errand.', { shot: 'pem' }]]);
  const line3 = L => say([L]);
  await explore({ place: 'The Great Stair', title: 'Wide awake', walk: [-6.3, 6.3, -3.9, 8.2], off: [0, 2.1, 3.5], obstacles: () => [...W.lions.map(l => [l.position, 0.35]), ...['ada', 'theo', 'mibs', 'nell'].map(k => [P(k).position, 0.28]), [H.armors[0].position, 0.5], [H.armors[1].position, 0.5]], spots: [
    { id: 'lions', at: () => P('theo').position, r: 0.5, h: 1.9, stand: [-2.8, 1.2], quest: 'The dandelions are roaring', run: lionSpot },
    { id: 'eye', at: () => V3(5.0, 0, 0.9), r: 0.5, h: 1.75, stand: [4.6, 0.2], quest: 'The window is crying', run: eyeSpot },
    { id: 'mouse', at: () => P('mibs').position, r: 0.5, h: 1.75, stand: [1.9, 3.9], quest: 'Mibs has mislaid her muscles', run: mouseSpot },
    { id: 'daisy', at: () => P('nell').position, r: 0.5, h: 1.75, stand: [0.5, 7.4], quest: 'The daisies are still asleep', run: daisySpot },
    { id: 'pem', at: () => V3(-7.6, 0, 2.6), r: 0.8, h: 4.2, stand: [-6.1, 2.6], run: pemSpot },
  ] });
}

// ================================================================ 3. Sing them back to sleep
async function sceneSleep() {
  await card('The Errand', 'Somebody tall', async () => { music.cue('mystery'); await setHall(); W.daisies.forEach(d => { d.userData.S.open = d.userData.S.want = 1; }); eye.userData.U.cry = 0; can = add(prop.can(), 0.9, 0, 1.6, 0.4, 'can'); stand(wren, [0.4, 0, 2.9, -2.3]); await castAll([['ada', [1.15, 0, 2.9, -2.2]], ['theo', [1.5, 0, 3.6, -2.3]], ['mibs', [0.3, 0, 3.7, -2.5]]]); comma(0.1, 2.3, -2.2); const t = await cast('thimble', [-8.6, 0.12, 0.4, Math.PI / 2]); shot([[2.4, 1.7, 4.8], [-4.5, 1.2, 0.4]], true); });
  const t = P('thimble'); go('thimble', -0.9, 1.5, 0.95, 0.75); t.position.y = 0.12;
  await say([
    [null, 'Professor Thimble drifted in through the wall, which was how he usually arrived. He was humming. Then he saw the dandelions, and he stopped.', { shot: [[2.4, 1.7, 4.8], [-4.0, 1.2, 0.6]] }],
    ['thimble', 'Dear me. Have I missed spring?'],
    ['wren', 'Professor, did you water the flowers?'],
    ['thimble', 'I believe I did! They looked thirsty. I found a can in the corridor, with a note. I was on an errand, you see. For somebody tall.', { face: ['thimble', { relaxed: 0.5, happy: 0.1 }] }],
    ['ada', 'Who was it? WHO was tall?'],
    ['thimble', 'Well now. They had a... They were very... Black. Like a great many lines. And they asked me, ever so politely, if I would mind...', { face: ['thimble', { sad: 0.4, surprised: 0.3, happy: 0 }] }],
    ['thimble', 'It’s gone. There’s only a white patch where it was. How provoking. I do beg your pardon, my dears. Good morning. Have I missed spring?'],
    ['theo', 'It’s been stolen. Right in the middle of a sentence.', { face: ['theo', { surprised: 0.7, happy: 0 }] }],
    [null, 'Wren felt cold all the way down to her socks. Because at that moment the window opened its eye, as wide as it would go, and looked at something behind them.', { shot: EYE, do: () => { eye.userData.U.open = 0.25; tween(0.5, k => { eye.userData.U.open = 0.25 + k * 0.75; }); FX.eerie(); } }],
  ]);
  FX.growl(); W.lions.forEach(l => { l.userData.S.mode = 'roar'; }); music.cue('battle'); ['ada', 'theo', 'mibs'].forEach(k => look(P(k), V3(-5, 0, 0), 0.3));
  const armor = H.armors; armor.forEach(a => { a.userData.rattle = 1; }); H.fly.userData.swing = 0.0; tween(4, k => { H.fly.userData.swing = k; });
  await say([
    [null, 'The tonic had only just got going. The lions roared. The suits of armor began to clank. The staircase that floated up near the ceiling swung round, looking for somebody to talk to.', { shot: [[-1.5, 1.6, 5.8], [3.6, 4.0, -1.5]] }],
    ['ada', 'It’s getting STRONGER! In a minute the CARPET’S going to wake up!'],
    ['mibs', 'What did CARPET used to mean?', { face: ['mibs', { happy: 0.7, surprised: 0.4 }] }],
    ['ada', 'I don’t KNOW, and I don’t want to find out while I’m STANDING on it!', { face: ['ada', { surprised: 1, happy: 0 }] }],
    ['wren', 'They’re only words that got woken up too fast. They need a lullaby. Everybody, together!'],
  ]);
  wa.face = null; await castSpell(6, 'Sing them back to sleep', { shot: [[2.3, 1.7, 5.4], [-1.4, 1.2, -0.4]], onCorrect: n => { const l = W.lions[n % 4]; l.userData.S.mode = 'idle'; FX.chime(500 + n * 45); }, onCast: (n, T, ok) => { if (ok) { W.lions.forEach(l => { l.userData.S.mode = 'idle'; tween(2, k => { l.rotation.z = k * 0.12; }); }); W.daisies.forEach(q => { q.userData.S.want = 0; }); armor.forEach(a => { a.userData.rattle = 0; }); tween(2.4, k => { eye.userData.U.open = 1 - k; H.fly.userData.swing = 1 - k; }); } }, weak: m => `${m} words of lullaby! One lion is nodding off. Try for <b>6</b> in a row!` });
  music.cue('home'); eye.userData.U.open = 0; eye.userData.U.cry = 0;
  await say([
    [null, 'The last word floated up among the banners, and the whole of the Great Stair gave a long, happy sigh. The lions were flowers. The eye was a window. It was raining a little, outside.', { shot: EYE }],
    ['pemberly', 'Thank HEAVENS. The gentleman in the next frame had started telling me what my surname means.', { shot: 'pem' }],
  ]);
  const rad = await cast('radish', [3.2, 0, -3.4, -0.6]); go('radish', 2.3, 1.1, 1.8, -0.55);
  await say([
    ['radish', 'My can! There’s my can! I put it down for ONE minute! Oh, you clever creatures, you’ve sung them down!', { do: () => ['wren', 'ada', 'theo', 'mibs'].forEach(k => look(P(k), V3(2.3, 0, 1.1), 0.4)) }],
    ['ada', 'Professor, what do you need Root Tonic FOR?'],
    ['radish', 'For? Oh. For the, er. For the turnips. Mostly.', { face: ['radish', { sad: 0.3, surprised: 0.3, happy: 0 }] }],
    ['ada', 'She’s a TERRIBLE liar. Either she’s innocent, or she’s the worst villain in history.', { on: 'ada' }],
    [null, 'Wren wasn’t listening. She was looking at the pots of daisies by the door. She had the oddest feeling that she had knelt there, just this morning, and said hello to them with somebody.', { shot: DAISY }],
  ]);
}
C.begin([sceneMorning, sceneExplore, sceneSleep], { cue: 'hall', start: ['hall', 'open'], next: 'Something tall is walking the corridors, and it is crossing things out.' });
