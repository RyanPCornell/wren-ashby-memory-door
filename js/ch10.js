// Chapter 10: The Ghost Who Remembered.
// The quietest chapter in the book, and the bravest thing anybody does in it is to remember.
import { openChapter, B } from './chapter.js?v=1';
import { lostWords } from './rooms2.js?v=1';
import { barMesh, makeRedactor, label } from './folk.js?v=1';
import * as TX from './tex.js?v=1';

const C = await openChapter({ id: 'ch10', loading: 'Dusting the jars...', blurb: 'Professor Thimble has taught Lost Words for a very long time. There is one that he has never looked for.', rooms: () => ({ lost: lostWords() }) });
const { THREE, V3, wait, wa, wren, R, S, FX, music, cast, castAll, comma, stand, seat, look, P, face, gesture, act, go, on, say, sparkle, puff, add, giveBack, paper, choose, dark, card, enter, place, shot, turnTo, tween, castSpell, practice } = C;
const K = R.lost, TOP = K.seatTop, SEATS = { wren: [-0.64, 0, 1.2, Math.PI], nell: [-1.16, 0, 1.2, Math.PI], ada: [0.64, 0, 1.2, Math.PI], theo: [1.16, 0, 1.2, Math.PI] };
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, ...o });
const TH = [[0.32, 1.52, -1.5], [0, 1.44, -2.75]], KIDS = [[0, 1.6, -1.4], [0, 0.8, 1.2]], ALL = [[2.7, 1.9, 0.2], [-0.2, 1.0, -1.2]];
const TH2 = [[0.9, 1.52, -1.5], [0.6, 1.44, -2.65]];
const ghostGlow = t => { const l = new THREE.PointLight(0xb8dcff, 0.7, 1.4, 1.2); l.position.set(0.1, 1.5, 0.6); t.add(l); return t; };
let jar;
// one more jar, on the desk: older than the rest, with a gold light in it and his own name on the label
function ownJar() { const g = new THREE.Group(), gm = new THREE.MeshStandardMaterial({ color: 0xe8f4ff, transparent: true, opacity: 0.32, roughness: 0.05, depthWrite: false }), b = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.26, 24), gm); b.position.y = 0.13; const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 20), std('#a8803a', { metalness: 0.7, roughness: 0.35 })); lid.position.y = 0.285; const l = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.07), std('#f4ecd4', { map: label('A. THIMBLE', { bg: '#f4ecd4', size: 44 }) })); l.position.set(0, 0.1, 0.103);
  const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.glowSprite('rgba(255,236,190,1)', 'rgba(255,180,90,0.5)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.7 })); gl.scale.setScalar(0.26); gl.position.y = 0.16; g.add(gl, b, lid, l); g.userData = { S: {}, eye: 0.14, lid, gl }; g.tick = (dt, t) => { gl.material.opacity = 0.6 + Math.sin(t * 1.8) * 0.12; }; return g; }
async function setRoom(k = 0) { enter('lost'); K.morning(k); K.door.open(0); S.quill.visible = false; for (const id of ['nell', 'ada', 'theo']) await cast(id, SEATS[id], { sit: TOP }); seat(wren, SEATS.wren, TOP); await cast('mibs', [2.1, 0, 0.9, Math.PI + 0.5]); const t = ghostGlow(await cast('thimble', K.spots.thimble)); t.userData.on = { d: 1.25, side: 0.25 }; comma(-0.1, 1.5, Math.PI); jar = add(ownJar(), 0.75, 0.835, -1.95, 0.15, 'jar'); }

// ================================================================ 1. What day is it?
async function sceneTell() {
  await card('The Room of Lost Words', 'Later that same night', async () => { music.cue('memory'); await setRoom(); shot('open', true); });
  await say([
    [null, 'They walked him home. It seemed the kindest thing to do. Professor Thimble’s classroom was full of jars, and the jars were full of words that nobody had used for a very long time.', { shot: 'open' }],
    ['thimble', 'Sit, sit! How lovely to have a class at... what time is it? It doesn’t matter. Who can tell me the date?', { shot: TH, face: ['thimble', { happy: 0.6 }] }],
    ['ada', 'It’s the ninth of December, Professor.'],
    ['thimble', 'Is it? I have got the fourteenth of October. I’ve ALWAYS got the fourteenth of October. I did think it was going on rather.', { shot: TH, face: ['thimble', { surprised: 0.4, happy: 0.2 }] }],
    [null, 'The children looked at each other. Nobody wanted to be the one.', { shot: KIDS }],
    ['theo', 'Professor, when did you last have lunch?', { face: ['theo', { sad: 0.4, happy: 0 }] }],
    ['thimble', 'Do you know, I’ve been very good about that. I haven’t wanted one in years.', { shot: TH }],
    ['mibs', 'And you come in through the WALL.'],
    ['thimble', 'It’s quicker.', { shot: TH }],
    ['mibs', 'And there’s ' + B('ectoplasm') + ' on the doorknob.'],
    ['thimble', 'I have had a bit of a cold.', { shot: TH, face: ['thimble', { relaxed: 0.5, happy: 0.1 }] }],
    [null, 'Nell didn’t laugh. She was leaning forward with her chin on her hands. She was looking at him the way that people had begun to look at her.', { on: 'nell', face: ['nell', { sad: 0.4, happy: 0.2 }] }],
    ['nell', 'Professor. Somebody tall keeps coming to see you. He asks you to do things, and then he steals the memory. Would you like it back?'],
    ['thimble', 'Oh. Is THAT what it is? I have had such a feeling, every morning, as if I’d left the bath running.', { shot: TH, face: ['thimble', { sad: 0.5, happy: 0 }] }],
    ['thimble', 'There’s a word for getting a thing back. <i>Recollect</i>. Re, again. And <i>colligere</i>, to gather. You pick it all up off the floor, a bit at a time. Is it very hard?', { shot: TH }],
    ['wren', 'No. It’s just spelling. And we’ll all be here.', { face: ['wren', { happy: 0.4 }] }],
  ]);
  const jars = []; K.g.traverse(o => { if (o.isSprite && o.material.opacity > 0.65 && o.position.y > 1) jars.push(o); }); let j = 0;
  await practice(9, 'Gather it up again', { onCorrect: n => { const s = jars[(n * 7) % jars.length], a = s.getWorldPosition(V3(0, 0, 0)); sparkle(a, '#a8d8ff', 14, 0.5); const c = s.clone(); c.material = s.material.clone(); c.material.opacity = 1; c.scale.setScalar(0.22); C.E.scene.add(c); const b = V3((Math.random() - 0.5) * 0.3, 1.75, -2.6); tween(1.3, (k, r) => { c.position.lerpVectors(a, b, r); c.position.y += Math.sin(r * Math.PI) * 0.4; }).then(() => { c.removeFromParent(); sparkle(b, '#ffe2a0', 8, 0.3); FX.chime(600 + n * 40); }); } }, [[1.5, 1.7, 0.1], [-0.2, 1.4, -2.4]]);
  await say([
    [null, 'They came out of the jars like moths coming to a lamp. And one after another, very gently, his ' + B('recollections') + ' came home.', { shot: TH, face: ['thimble', { surprised: 0.8, happy: 0 }] }],
    ['thimble', 'I opened the window. I let the wolves into the LIBRARY. Miss Finch. Your reading. That was ME.', { shot: TH, face: ['thimble', { sad: 1, happy: 0 }] }],
    ['ada', 'It wasn’t. It was him. You wrote it all down, and you tried to stop it. I read it. Every word.', { face: ['ada', { sad: 0.3, happy: 0.3 }] }],
    ['thimble', 'He is so very polite. He has no face, you know. He only asks. I suppose nobody else has ever asked me for anything.', { shot: TH, face: ['thimble', { sad: 0.6, happy: 0 }] }],
    ['wren', 'Is that all of it? Is there anything else that’s missing?'],
    [null, 'Professor Thimble didn’t answer. He was looking at a jar, at the very end of his desk. It was older than the others, and the light inside it was gold. The label was in his own writing.', { shot: [[0.95, 1.15, -1.15], [0.6, 0.98, -2.0]], do: () => turnTo(P('thimble'), 0.75, 0.6) }],
    ['thimble', 'That one? Oh, we don’t open that one. I dust it. That’s all.', { shot: TH, face: ['thimble', { sad: 0.4, surprised: 0.3, happy: 0 }] }],
  ]);
}

// ================================================================ 2. Until morning
async function sceneMorning() {
  let red;
  await dark(async () => { music.cue('unspeller'); await setRoom(); S.quill.visible = true; P('thimble').rotation.y = 0.3; face('thimble', { sad: 0.4 }); red = add(makeRedactor(), 2.7, 0, 2.2, -2.5, 'redactor'); red.visible = false; red.scale.setScalar(0.95); shot('door', true); }, 0.3);
  const line = []; for (let k = 0; k < 4; k++) { const b = barMesh(0.9, 0.07, 0.2); add(b, 3.0, 0.04, 3.3, 0); line.push(b); }
  await say([
    [null, 'The candle leaned over sideways. And then something began to come in underneath the door, one black line at a time.', { shot: 'door', do: () => { FX.eerie(); line.forEach((b, k) => { b.visible = false; setTimeout(() => { b.visible = true; FX.bar(); tween(0.9, r => { b.position.set(3.0 - r * 0.3, 0.04 + r * k * 0.35, 3.3 - r * 1.1); }); }, k * 450); }); } }],
  ]);
  red.userData.S.mode = 'glide'; red.visible = true; FX.bar(); line.forEach(b => { b.visible = false; });
  // everybody out of their seats, and in front of the desk
  wa.sit = 0; for (const id of ['nell', 'ada', 'theo']) P(id).userData.A.sit = 0; stand(wren, [0.2, 0, -0.75, 0.75]); stand(P('nell'), [-0.5, 0, -0.95, 0.75]); stand(P('ada'), [0.75, 0, -1.15, 0.65]); stand(P('theo'), [-1.1, 0, -0.7, 0.85]); stand(P('mibs'), [-0.25, 0, -0.35, 0.8]); P('comma').position.set(0.65, 0, -0.45); P('comma').rotation.y = 0.8;
  const RD = [[-1.2, 1.8, -2.3], [1.5, 1.0, 0.9]], BACK = [[1.75, 1.5, 0.45], [-0.1, 0.95, -1.4]];
  shot(RD, true); red.userData.S.reach = 1;
  await say([
    [null, 'It had come for what they’d gathered up. It came every night, just before the dawn. It held out one long hand, as politely as ever.', { shot: RD }],
    ['thimble', 'Children, come away from it. Let him have it. It doesn’t hurt. It’s only like going to sleep.', { shot: TH, face: ['thimble', { sad: 0.7, happy: 0 }] }],
    ['nell', 'It DOES hurt. It hurts everybody else. I’ve been nobody for fifty years, and I’m telling you, it hurts.', { shot: () => on('nell', { d: 1.1 }), face: ['nell', { angry: 0.3, sad: 0.5, happy: 0 }] }],
    ['wren', 'It can only steal a thing if you aren’t holding on to it. What’s in the jar, Professor?', { shot: () => on('wren', { d: 1.1 }), face: ['wren', { sad: 0.4, happy: 0.1 }] }],
    [null, 'The old ghost looked at the jar for a long, long time. Then he put out both of his hands, which were shaking, and he took off the lid.', { shot: [[1.1, 1.35, -1.05], [0.4, 1.15, -2.3]], do: () => { const t = P('thimble'); music.cue('memory'); go('thimble', 0.6, -2.65, 0.5, 0.1).then(() => { act('thimble', 'Spell_Simple_Idle_Loop', 5); tween(1.4, k => { jar.userData.lid.position.y = 0.285 + k * 0.16; jar.userData.lid.position.x = k * 0.16; jar.userData.lid.rotation.z = -k * 0.5; jar.userData.gl.scale.setScalar(0.26 + k * 0.5); }); FX.chime(660); }); } }],
    ['thimble', 'It was the fourteenth of October. It was raining. I was marking the third-years’ homework, and it was rather good. I put my head down on my arms, only for a minute.', { shot: TH2, face: ['thimble', { relaxed: 0.5, sad: 0.2, happy: 0.1 }] }],
    ['thimble', 'And I didn’t wake up.', { keep: true }],
    ['thimble', 'Only, I had a class at nine. So in the morning I got up anyway.', { keep: true, face: ['thimble', { sad: 0.5, happy: 0.2 }] }],
    [null, 'Nobody said anything. Theo was crying, without making any noise about it. So was the toad.', { shot: BACK, face: ['theo', { sad: 0.9, happy: 0 }] }],
    ['thimble', 'I think that I always knew. I kept it in the jar because I was afraid that, if I looked at it, I’d have to go. Will I have to go?', { shot: TH2, face: ['thimble', { sad: 0.7, happy: 0 }] }],
    ['nell', 'Do you WANT to?', { shot: () => on('nell', { d: 1.1 }) }],
    ['thimble', 'I have got thirty-one essays on the ' + B('circadian') + ' habits of owls to mark by Friday.', { shot: TH2, face: ['thimble', { happy: 0.4, sad: 0.3 }] }],
    ['nell', 'Then you can’t possibly.', { shot: () => on('nell', { d: 1.1 }), face: ['nell', { happy: 0.6, sad: 0.2 }] }],
    [null, 'The Redactor’s hand reached out, over all their heads, toward the open jar.', { shot: RD, do: () => { music.cue('unspeller'); red.userData.S.reach = 1.6; FX.eerie(); } }],
    ['wren', 'It goes when the sun comes up. It ALWAYS goes when the sun comes up. All we’ve got to do is hold on until morning!', { shot: () => on('wren', { d: 1.1 }), face: ['wren', { angry: 0.5, happy: 0.1 }] }],
  ]);
  wa.face = null; music.cue('battle'); P('thimble').rotation.y = 0.5; const home = red.position.clone();
  await castSpell(6, 'Stay until morning', { shot: [[-1.5, 1.9, -2.1], [1.4, 0.95, 0.9]], onCorrect: n => { red.userData.S.flare = 1; FX.crunch(); tween(0.5, k => { red.position.x = home.x + Math.sin(k * Math.PI) * 0.25; red.position.z = home.z + Math.sin(k * Math.PI) * 0.15; }); K.candle.scale.setScalar(1 + n * 0.05); }, onCast: (n, T, ok) => { if (ok) { K.morning(1); red.userData.S.reach = 0; red.userData.scatter(); FX.bell(); music.cue('memory'); } }, weak: m => `${m} words! The sky goes gray, but not gold. Hold on! Try for <b>6</b> in a row!` });
  red.visible = false; shot('window', true); FX.bell();
  await say([
    [null, 'And the sun came up. It came in through the tall window, and it went straight through Professor Thimble, the way it always did. But this time he held up his hand and looked at it.', { shot: [[1.0, 1.6, -0.5], [0.3, 1.5, -3.0]], do: () => { turnTo(P('thimble'), 0.2, 0.6); gesture('thimble', 'raise', 3); } }],
    ['thimble', 'It’s the TENTH of December!', { shot: TH2, face: ['thimble', { happy: 1 }], do: () => gesture('thimble', 'clap') }],
    ['thimble', 'I have never seen a tenth of December! What does one DO?', { shot: TH2, face: ['thimble', { happy: 0.9, surprised: 0.3 }] }],
    ['mibs', 'Have breakfast?', { shot: () => on('mibs', { d: 1.1 }) }],
    ['thimble', 'I shall WATCH breakfast. How ' + B('truly') + ' marvelous.', { shot: TH2 }],
  ]);
}

// ================================================================ 3. The register
async function sceneRegister() {
  let bars = [];
  await dark(async () => { music.cue('home'); enter('lost'); K.morning(1); S.quill.visible = true; stand(wren, [0.1, 0, -0.95, Math.PI]); await castAll([['nell', [-0.5, 0, -0.95, Math.PI - 0.2]], ['ada', [0.75, 0, -1.0, Math.PI + 0.2]], ['theo', [-1.2, 0, -0.95, Math.PI - 0.5]], ['mibs', [1.4, 0, -1.2, Math.PI + 0.7]]]); ghostGlow(await cast('thimble', [0.1, 0.1, -2.75, 0])); comma(0.4, -0.2, Math.PI); for (const z of [-0.09, 0.07]) { const b = barMesh(0.66, 0.05, 0.06); add(b, 0.15, 0.925, -1.85 + z); bars.push(b); } shot([[1.9, 1.75, 0.4], [0.0, 1.0, -2.0]], true); }, 0.3);
  const T = [[0.42, 1.52, -1.5], [0.1, 1.44, -2.75]], BK = [[0.25, 1.5, -1.15], [0.15, 0.86, -1.85]], K4 = [[0.0, 1.6, -2.15], [0.05, 0.9, -0.95]];
  await say([
    ['thimble', 'Now. I can think. It’s like having the windows cleaned. Let me look at you, my dear. Third row, next to the window. You fed my fish.', { shot: T, face: ['thimble', { happy: 0.6 }], do: () => look(P('thimble'), P('nell')) }],
    ['nell', 'Admiral. He was a very good fish.', { shot: () => on('nell', { d: 1.0 }), face: ['nell', { happy: 0.6, sad: 0.3 }] }],
    ['thimble', 'And you put a frog in my hat. You and Rosalind Ashby. You were always together. You called her Rosie, and I called you... I called you Miss...', { shot: T, face: ['thimble', { surprised: 0.5, sad: 0.2, happy: 0.1 }] }],
    [null, 'He stopped. He looked as if he had put his foot on a stair that wasn’t there.', { shot: T, face: ['thimble', { sad: 0.6, happy: 0 }] }],
    ['thimble', 'He’s got that bit. He took it first, you see, from everybody, and he has never let it go. But I wrote it DOWN. It’s in the register. Every child who ever came here is in the register.', { shot: T }],
    ['ada', 'It’s been barred shut.', { shot: BK }],
    ['wren', 'Then we’ll spell it open.', { shot: () => on('wren', { d: 1.0 }), face: ['wren', { angry: 0.2, happy: 0.4 }] }],
  ]);
  wa.face = null; await practice(9, 'Open the register', { onCorrect: n => { const b = bars[n % 2]; tween(0.3, k => { b.rotation.z = Math.sin(k * 12) * 0.12 * (1 - k); }); FX.crunch(); if (n === 5) { tween(0.8, k => { bars[0].position.y = 0.925 + k * 0.7; bars[0].scale.setScalar(Math.max(0.01, 1 - k)); }); FX.snap(); } } }, BK);
  bars.forEach(b => { if (b.scale.x > 0.5) tween(0.8, k => { b.position.y = 0.925 + k * 0.7; b.scale.setScalar(Math.max(0.01, 1 - k)); }); }); FX.snap(); FX.rustle(6);
  await say([
    [null, 'The bars popped off, like the lid of a very old jam jar. Professor Thimble turned back the pages. Ten years. Thirty years. Fifty.', { shot: BK, do: () => { act('thimble', 'Spell_Simple_Idle_Loop', 3); FX.rustle(5, 0.14); } }],
  ]);
  await paper('<h3>STARLIGHT, FIRST YEAR</h3><p>Rosalind Ashby &nbsp; <i>(talks)</i></p><p>Nell <span class="bar" style="width:6.6em"></span> &nbsp; <i>(talks to Rosalind)</i></p><p>And in the margin, beside the black bar, somebody has drawn a very small bird in blue ink. It has its beak wide open.</p><p>Underneath it says: <i>This is me. My dad calls me it. It means a LITTLE one. N.</i></p>', 'Look closer', 'note', 1);
  await say([
    ['theo', 'It’s a duck.', { shot: () => on('theo', { d: 1.05 }) }],
    ['nell', 'It is NOT a duck. I drew that! It’s a... it’s the one that goes straight up in the morning, and sings. It’s gone. I had it.', { shot: () => on('nell', { d: 1.0 }), face: ['nell', { surprised: 0.5, sad: 0.4, happy: 0 }] }],
    ['ada', 'So the beginning of your name is a bird. And we’ve got L, A, R. And the end means “a little one.” Is there a piece of a word that means LITTLE?', { shot: () => on('ada', { d: 1.0 }), face: ['ada', { surprised: 0.4, happy: 0.4 }] }],
    ['thimble', 'Several! My favorite is K, I, N. It goes on the end. It’s in <i>napkin</i>. That’s a nape, which is an old word for a tablecloth, with a <i>kin</i> on it. A little tablecloth.', { shot: T, face: ['thimble', { happy: 0.8 }] }],
    [null, 'Wren wrote it on her other hand. A bird. L, A, R. K, I, N. It was like having all the pieces of a cup, and not being able to see the cup.', { shot: () => on('wren', { d: 1.0 }), face: ['wren', { surprised: 0.3, happy: 0 }], do: () => gesture('wren', 'raise', 2) }],
    ['wren', 'What does it WANT, Professor? What were you looking for?', { shot: () => on('wren', { d: 1.0 }) }],
    ['thimble', 'A door, in a tree. There is a First Word behind it. He has stolen every memory he can reach, but behind that door is the word for remembering ITSELF. If he gets that one, nobody will ever get anything back again.', { shot: T, face: ['thimble', { sad: 0.5, happy: 0 }] }],
    ['thimble', 'I looked in every wood for miles. And last night, I told him where it was. I’d had a postcard once, from Rosalind. It had a picture of a big red maple. And a bakery.', { shot: T, face: ['thimble', { sad: 0.9, happy: 0 }] }],
    [null, 'All the warm went out of the room.', { shot: K4, face: ['wren', { surprised: 1, sad: 0.4, happy: 0 }] }],
    ['wren', 'That’s my HOUSE. That’s Maple Street. Mom and Dad are there.', { shot: () => on('wren', { d: 1.0 }) }],
    ['thimble', 'Then run, Miss Ashby. I never was ' + B('taciturn') + ' when it mattered. RUN!', { shot: T, face: ['thimble', { angry: 0.3, sad: 0.3, happy: 0 }], do: () => gesture('thimble', 'raise') }],
  ]);
  K.door.open(1); FX.creak(); shot([[0.9, 1.5, 0.4], [2.6, 0.9, 2.6]], true); const out = [['wren', 2.7], ['ada', 2.5], ['theo', 2.3], ['mibs', 2.9], ['nell', 2.4]]; out.forEach(([id, x], i) => { const p = P(id); p.position.set(1.95 + (i % 2) * 0.35, 0, -0.2 - i * 0.55); p.rotation.y = 0.2; go(id, 2.15, 1.7 - 0.0 * i, 2.6).then(() => go(id, 3.0, 2.7, 2.6)).then(() => tween(0.35, k => { p.position.z = 2.7 + k * 1.0; })).then(() => { p.visible = false; }); }); P('comma').position.set(1.6, 0, 1.6); go('comma', 2.9, 2.9, 2.6).then(() => { P('comma').visible = false; }); await wait(3.2);
}
C.begin([sceneTell, sceneMorning, sceneRegister], { cue: 'memory', start: ['lost', 'open'], next: 'The long way home is under the ground.' });
