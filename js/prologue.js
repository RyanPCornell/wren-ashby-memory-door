// The Prologue: The Summer of Small Forgettings.
// Maple Street, the last week of August. The postcards have holes in them, Dad can't finish a pun, Grandma's face is
// fading out of her photograph, and at a quarter to three in the morning Dad's recipes fold themselves into a wolf.
// Bee words in the dialogue are wrapped in <b class="bee"> so they show in their own colour.
// Every word origin in here is in the table in STORY.md, with its source.
import * as THREE from 'three';
import { makeEngine } from './engine.js?v=1';
import { seatOn } from './seat.js?v=1';
import { makeStory, V3, wait } from './story.js?v=1';
import { bedroomRoom, kitchenRoom } from './rooms.js?v=1';
import { makeInkpup } from './creatures.js?v=1';
import { makeCat, makeBread, makeCrane, SND } from './props.js?v=1';
import { makeBlank, makePages, stealWord, makeLetterJar, makeBaguette, makeCone, makePhoto } from './blanks.js?v=1';
import { graft } from './roots.js?v=1';
import { music } from './music.js?v=1';
import { BOOK } from './book.js?v=1';

const $ = id => document.getElementById(id);
const KEY = 'wren2-prologue';
const B = w => `<b class="bee">${w}</b>`;
document.body.classList.add('chapter');

$('title').querySelector('.card').innerHTML = `
  <div class="series">${BOOK.series}</div>
  <h1>Wren Ashby</h1><h2>${BOOK.sub}</h2>
  <p class="pro">Prologue: <i>The Summer of Small Forgettings</i></p>
  <p>It started with the word for bread. Then it was the cat’s name. And then, one morning, nobody could say who the girl in the photograph was.</p>
  <div class="btns"><button class="btn" id="start" disabled>Loading...</button><button class="btn ghost hide" id="restart">Start over</button></div>`;
$('hud').classList.add('hide');

const css = document.createElement('style');
css.textContent = `
  #letter .sheet.cardy { width: min(600px, 92vw); padding: 24px 30px 22px; background: #fffaf0; transform: scale(.94) rotate(var(--r, -1.5deg)); }
  #letter.show .sheet.cardy { transform: rotate(var(--r, -1.5deg)); }
  #letter .stamp { float: right; width: 70px; height: 84px; margin: 0 0 8px 16px; border: 3px dashed #cbb98e; display: grid; place-items: center; font: 700 14px 'Cinzel', serif; text-align: center; color: #fff; border-radius: 4px; }
  #letter .from { font: 700 19px 'Cinzel', serif; margin: 0 0 8px; } #letter .sheet.cardy p { font-size: 21px; }
  #letter .void { display: inline-block; vertical-align: -3px; height: 1.05em; min-width: 5.2em; background: repeating-linear-gradient(90deg, #fff 0 6px, #f1ece0 6px 12px); border: 1px solid #d8cdb2; border-radius: 3px; }
  #letter .bar { display: inline-block; vertical-align: -3px; height: 1.05em; background: #0c0a12; border-radius: 2px; }
  #letter .sheet.note { background: repeating-linear-gradient(#fbf3dc 0 35px, #d9c9a2 35px 36px); transform: rotate(-.6deg); } #letter.show .sheet.note { transform: rotate(-.6deg); }
  #letter .sheet.note p { font: italic 22px/36px 'EB Garamond', serif; margin: 0; } #letter .sheet.note h3 { line-height: 36px; text-align: left; } #letter .sheet.note .go, #letter .sheet.cardy .go { margin-top: 20px; }
  #letter .root b { color: #7a3a10; font-style: normal; }`;
document.head.appendChild(css);

const E = makeEngine($('c'));
$('loading').textContent = 'Opening the curtains...';
const R = { bedroom: bedroomRoom(), kitchen: kitchenRoom() };
Object.assign(R.bedroom.shots, { desk: [[0.35, 1.25, -0.95], [0.85, 0.82, -2.05]], wrenF: [[0.75, 1.15, 1.35], [0.25, 0.97, 0.15]], two: [[1.5, 1.4, 2.0], [-0.3, 0.85, -0.5]], comma: [[0.2, 0.75, 1.75], [-0.55, 0.35, 0.7]], up: [[0.9, 0.95, 2.1], [-0.35, 1.75, -0.4]], cat: [[-0.1, 0.95, 0.45], [-1.15, 0.68, -0.95]] });
Object.assign(R.kitchen.shots, { wrenT: [[-0.35, 1.2, 0.75], [-1.2, 0.98, -0.3]], mom: [[-0.25, 1.3, 0.35], [0, 1.15, -1.05]], dad: [[0.25, 1.35, 0.65], [1.15, 1.17, -0.3]], table: [[-0.2, 1.75, 1.9], [0.1, 0.85, -0.6]] });
const NAMES = {
  wren: ['Wren', '#e8c46a'], mom: ['Mom', '#9fe0c8'], dad: ['Dad', '#ffb07a'], pudding: ['Pudding', '#f2a8b0'], comma: ['Comma', '#b8a8ff'], blank: ['The wolf', '#e8ecff'],
};
const S = await makeStory(E, R, NAMES);
const { wren, CAST, talk, card, enter, place, shot, person, addThing, clearPeople, walkTo, turnTo, tween, castSpell, practice } = S;
E.bloom.threshold = 1.0; E.bloomBase = 0.28;   // daylight rooms: keep white things from glowing
S.hooks.enter.push(() => { E.scene.add(wren); wren.userData.A.sit = 0; wren.userData.A.act = null; wren.userData.A.look = 0; wren.userData.A.tilt = 0; wren.userData.A.face = null; });

// ---------------------------------------------------------------- sounds
let AC = null; const ac = () => { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; };
function tone(f, t0, dur, type = 'sine', vol = 0.1, slide) { const a = ac(), o = a.createOscillator(), g = a.createGain(), T = a.currentTime + t0; o.type = type; o.frequency.setValueAtTime(f, T); if (slide) o.frequency.exponentialRampToValueAtTime(slide, T + dur); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(vol, T + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, T + dur); o.connect(g).connect(a.destination); o.start(T); o.stop(T + dur + 0.05); }
function hiss(t0, dur, vol = 0.08, hz = 1500) { const a = ac(), b = a.createBuffer(1, Math.max(1, Math.floor(a.sampleRate * dur)), a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = 0.7; f.frequency.value = hz; g.gain.value = vol; s.connect(f).connect(g).connect(a.destination); s.start(a.currentTime + t0); }
const FX = {
  yip() { tone(900, 0, 0.12, 'triangle', 0.05, 1400); }, growl() { tone(120, 0, 0.5, 'sawtooth', 0.03, 95); },
  rustle(n = 6, v = 0.1) { for (let k = 0; k < n; k++) hiss(k * 0.09 + Math.random() * 0.04, 0.08, v, 2600 + Math.random() * 2400); },
  snap() { hiss(0, 0.07, 0.25, 3800); hiss(0.07, 0.12, 0.16, 1800); tone(210, 0, 0.12, 'square', 0.03, 90); },
  steal() { [1320, 1100, 880, 660].forEach((f, i) => tone(f, i * 0.16, 0.4, 'sine', 0.04, f * 0.7)); },
  thwack() { tone(95, 0, 0.22, 'sine', 0.25, 60); hiss(0, 0.12, 0.2, 900); }, crunch() { for (let k = 0; k < 5; k++) hiss(k * 0.08, 0.06, 0.2, 1200 + k * 300); },
  eerie() { tone(392, 0, 2.2, 'sine', 0.04, 370); tone(587, 0.2, 2.0, 'sine', 0.03, 554); }, creak() { tone(180, 0, 0.5, 'sawtooth', 0.022, 260); hiss(0, 0.5, 0.03, 600); },
  bang() { tone(70, 0, 0.3, 'sine', 0.3, 45); hiss(0, 0.2, 0.2, 500); }, click() { hiss(0, 0.03, 0.2, 4200); }, pop() { tone(440, 0, 0.09, 'sine', 0.09, 1100); }, chime(f = 990) { tone(f, 0, 0.9, 'triangle', 0.05); tone(f * 1.5, 0.08, 0.8, 'sine', 0.04); },
};
const save = n => { try { localStorage.setItem(KEY, JSON.stringify({ scene: n })); } catch (e) {} };

// ---------------------------------------------------------------- helpers
const wa = wren.userData.A, face = (p, x, z) => Math.atan2(x - p.position.x, z - p.position.z);
let comma = null, cat = null;
function makeComma(at, ry = 0) {
  comma = makeInkpup('#1c1430'); comma.scale.setScalar(0.85); const st = new THREE.Mesh(new THREE.CircleGeometry(0.03, 5), new THREE.MeshBasicMaterial({ color: 0xffffff })); st.position.set(0, 0.36, 0.2); st.rotation.x = -0.6; comma.add(st);
  comma.position.copy(at); comma.rotation.y = ry; addThing(comma, null, 'comma'); return comma;
}
function makePudding(at, ry) { cat = makeCat(); cat.position.copy(at); cat.rotation.y = ry; cat.userData.S.home.copy(at); addThing(cat, null, 'pudding'); return cat; }
// a sheet of paper held up to read: resolves when it is put down
function paper(html, button, cls = '', tilt = -1.5) {
  return new Promise(res => {
    $('letter').innerHTML = `<div class="sheet ${cls}" style="--r:${tilt}deg">${html}<button class="btn go" id="paperGo">${button}</button></div>`; FX.rustle(3, 0.06);
    requestAnimationFrame(() => $('letter').classList.add('show')); $('paperGo').onclick = () => { $('letter').classList.remove('show'); setTimeout(res, 550); };
  });
}
const hole = '<span class="void" role="img" aria-label="blank space"></span>', bar = n => `<span class="bar" style="width:${n * 0.62}em" role="img" aria-label="crossed out"></span>`;
let photo = null; // the photograph travels with the kitchen: hung on the wall by the door
function hangPhoto(o) { if (!photo) photo = makePhoto(E, wren); R.kitchen.g.add(photo); photo.position.set(...R.kitchen.spots.photo); photo.rotation.y = Math.PI / 2; photo.userData.set({ fade: 0, gap: 0.15, wave: -1, ...o }); }
const sparkle = (at, col, n = 22, sp = 1.6) => { // a small puff of light, for things that are not full spells
  const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), v = []; for (let i = 0; i < n; i++) { p.set([at.x, at.y, at.z], i * 3); v.push(new THREE.Vector3().randomDirection().multiplyScalar(sp * Math.random())); } g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.PointsMaterial({ size: 0.05, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), pts = new THREE.Points(g, m); S.room.g.add(pts); tween(1.1, (k, r) => { for (let i = 0; i < n; i++) { p[i * 3] += v[i].x * 0.016; p[i * 3 + 1] += v[i].y * 0.016; p[i * 3 + 2] += v[i].z * 0.016; } g.attributes.position.needsUpdate = true; m.opacity = 1 - r; }).then(() => { pts.removeFromParent(); g.dispose(); m.dispose(); });
};

// ================================================================ 1. The post
async function scenePost() {
  let jar; const room = R.bedroom;
  music.cue('maple');
  await card('Maple Street', 'The last week of August', async () => {
    enter('bedroom'); clearPeople(); S.quill.visible = true; place(wren, room.spots.wren);
    makePudding(V3(-1.15, 0.53, -0.95), 0.5); makeComma(V3(-0.55, 0, 0.7), 0.6);
    jar = addThing(makeLetterJar()); jar.position.set(0.66, 0.685, -1.95);
    shot('open', true);
  });
  await talk([
    [null, 'Wren Ashby was nine years old, and she had spent the whole summer waiting for something terrible to happen.'],
    [null, 'So far, nothing had. It was extremely annoying.', { shot: 'wrenF' }],
    ['wren', 'Day seventy-one. Still no Unspeller.', { face: ['wren', { relaxed: 0.5, happy: 0 }] }],
    [null, 'The crossed-out letter M that had landed on her windowsill in June now lived in a jam jar on her desk. Wren had made the label herself. The lettering was a bit ' + B('haphazard') + ', but the message was very clear.', { shot: 'desk' }],
    ['wren', 'And you can stop humming. You’re a letter. You don’t even have a mouth.', { do: () => tone(98, 0, 1.8, 'sine', 0.05, 92) }],
    ['mom', 'Wren! Post!', { shot: 'door', do: () => FX.creak() }],
  ]);
  wa.face = null; await tween(0.8, k => room.door.open(k));
  const mom = await person('mom', [-2.15, 0, 1.3], Math.PI / 2); CAST.mom = { p: mom }; await walkTo(mom, -1.3, 1.25, 0.95); await turnTo(mom, face(mom, wren.position.x, wren.position.z), 0.4); turnTo(wren, face(wren, mom.position.x, mom.position.z), 0.5);
  await talk([
    ['mom', 'Four postcards. One of them is covered in flour, and one of them has teeth marks.', { shot: 'door' }],
    ['wren', 'Theo and Mibs!', { shot: [[-0.75, 1.15, 1.1], [0.25, 0.97, 0.15]], face: ['wren', { happy: 1 }] }],
    ['mom', 'I’m afraid Comma got to them before I did.', { shot: 'door' }],
    [null, 'Comma looked at the ceiling. There was a tiny curl of ink on her chin.', { shot: 'comma', do: () => FX.yip() }],
  ]);
  await paper('<div class="stamp" style="background:#4a8a3a">A TOAD<br>WAVING</div><div class="from" style="color:#2f6a24">From Theo</div><p>Dear Wren</p><p>I tried to send you a flower. You have probably received some flour. Sorry about the envelope.</p><p>It has rained all week so I asked for a little more sun. Now there is a small boy called Kevin who thinks I am his dad. Mum says he can stay for tea.</p><p>See you at ' + hole + '</p><p><i>Theo (and Sir Reginald) (and Kevin)</i></p>', 'Next card', 'cardy', -1.5);
  await paper('<div class="stamp" style="background:#c8502a">SEA<br>MONSTER<br>(REAL)</div><div class="from" style="color:#b03a18">From Mibs</div><p>WREN!!!</p><p>We went to the seaside! I have been bitten by a crab and a gull and a ' + B('lorikeet') + ' and a very small horse. BEST SUMMER EVER.</p><p>I am bringing you a surprise. It has gills and it is not a fish. Do not tell Ada.</p><p>See you at ' + hole + '</p><p><i>MIBS</i></p>', 'Next card', 'cardy', 1.2);
  await paper('<div class="stamp" style="background:#3a5a9a">THE<br>LIBRARY<br>AT NOON</div><div class="from" style="color:#24407a">From Ada</div><p>Dear Wren</p><p>Thank you for your letter of the fourth. I have corrected the spelling and enclose it here. There was one mistake. I expect you were tired.</p><p>I miss you. I have estimated how much and it comes to nine out of ten. I have saved the last point in case it gets worse.</p><p>See you at ' + hole + '</p><p><i>Ada</i></p>', 'Next card', 'cardy', -0.8);
  await paper('<div class="stamp" style="background:#8a1a2a">THORNE<br>HALL</div><div class="from" style="color:#7a1424">From Cordelia Thorne</div><p>Ashby</p><p>I am not writing because I miss you. I am writing because I had a stamp.</p><p>I have checked the Silent Door every day and it is still shut. My father says the word for a person like you is ' + B('quixotic') + '. I looked it up in order to be offended. I have decided it is a compliment.</p><p>See you at ' + hole + '</p><p><i>C. Thorne</i></p>', 'Put them down', 'cardy', 1.6);
  await talk([
    ['wren', '“Because I had a stamp.” She misses me SO much.', { shot: 'wrenF', face: ['wren', { happy: 0.9 }] }],
    ['mom', 'That’s nice, sweetheart. And who’s Kevin?', { shot: 'door' }],
    ['wren', 'It’s better not to ask.', { shot: 'wrenF' }],
    ['mom', 'Breakfast in ten minutes. And would you bring down the, um. The...', { shot: 'door', do: () => { wa.face = null; } }],
    [null, 'Mom pointed at the bed. She snapped her fingers twice.'],
    ['mom', 'The fluffy one.'],
    ['wren', 'Pudding?', { shot: 'cat' }],
    ['mom', 'PUDDING. Yes. Honestly, this heat.', { shot: 'door' }],
  ]);
  await turnTo(mom, -Math.PI / 2, 0.5); await walkTo(mom, -2.2, 1.3, 1.1); mom.visible = false; await tween(0.6, k => room.door.open(1 - k)); turnTo(wren, 0, 0.5);
  await talk([
    ['wren', 'Ten minutes. That’s plenty of time.', { shot: 'wrenF' }],
    [null, 'A year ago, Wren’s magic had gone off by accident, like a sneeze. Now she could aim it. Mostly.', { shot: 'two' }],
    ['wren', 'Positions, please. Pudding, you’re first. Comma, no giggling.'],
    ['pudding', 'Mrrp.', { shot: 'cat', do: () => SND.meow() }],
  ]);
  const cs = cat.userData.S; cs.centre.set(-0.35, 0, -0.35); cs.ceilY = room.H - 0.55; cs.r = 0.7; let bob = null;
  await practice(8, 'Morning practice', { onCorrect(step) {
    if (step === 4) { cs.mode = 'float'; SND.magic(); }
    if (step === 7) { SND.magic(); const t0 = performance.now(); bob = (dt, t) => { const k = Math.min(1, (performance.now() - t0) / 2500); comma.position.y = k * (0.75 + Math.sin(t * 1.8) * 0.06); comma.rotation.z = (Math.PI + Math.sin(t * 1.2) * 0.2) * k; comma.userData.S.mode = 'walk'; }; S.extra.add(bob); }
  } });
  shot('up', false, 1.0); await wait(2.0);
  await talk([
    [null, 'Pudding paddled a slow, stately circle around the ceiling light, the way she did most mornings now. She had stopped being surprised about it. She had started being ' + B('intellectual') + ' about it.', { shot: 'up', do: () => SND.purr() }],
    [null, 'Comma, who was new to this, was upside down.', { shot: [[0.15, 0.95, 2.1], [-0.55, 0.95, 0.7]], do: () => FX.yip() }],
    ['wren', 'And... down. Gently. GENTLY, Pudding.', { shot: 'wrenF' }],
  ]);
  cs.mode = 'land'; S.extra.delete(bob); const y0 = comma.position.y, z0 = comma.rotation.z; comma.userData.S.mode = 'idle'; await tween(1.2, k => { comma.position.y = y0 * (1 - k); comma.rotation.z = z0 * (1 - k); }); FX.pop();
  await talk([
    ['wren', 'Nobody sneezed, nobody exploded, and nobody turned into a mouse. I’m getting good at this.', { shot: 'wrenF', face: ['wren', { happy: 0.8 }] }],
    [null, 'It was only then, gathering up the postcards, that she noticed the strange thing.', { do: () => { wa.face = { surprised: 0.3, happy: 0 }; music.cue('mystery', { fade: 3 }); } }],
    ['wren', '“See you at...” See you at what? Theo left a gap. So did Mibs.', { face: ['wren', { surprised: 0.5, happy: 0 }] }],
    [null, 'So had Ada, who had never left a gap in anything in her life. Four friends had written from four different places, and every card had the same clean white hole in it, exactly where the word <i>Quillmoor</i> should have been.', { shot: 'desk' }],
    [null, 'On the desk, very softly, the letter in the jar had started to hum again.', { do: () => { tone(98, 0, 2.6, 'sine', 0.06, 104); } }],
  ]);
  wa.face = null; save(1);
}

// ================================================================ 2. Breakfast
function seatFamily(room) {
  const s = room.seats; place(wren, [s.wren[0], 0.58, s.wren[1], s.wren[2]], true); seatOn(wren, s.wren[0], s.wren[1], 0.58, s.wren[2], { thigh: 0.06 });
  return (async () => {
    const mom = await person('mom', [s.mom[0], 0.3, s.mom[1]], s.mom[2], true); CAST.mom = { p: mom }; seatOn(mom, s.mom[0], s.mom[1], 0.49, s.mom[2], { thigh: 0.08 });
    const dad = await person('dad', [s.dad[0], 0.3, s.dad[1]], s.dad[2], true); CAST.dad = { p: dad }; seatOn(dad, s.dad[0], s.dad[1], 0.49, s.dad[2], { thigh: 0.08 });
    return [mom, dad];
  })();
}
async function sceneBreakfast() {
  const room = R.kitchen; let mom, dad, bread;
  music.cue('maple');
  await card('Breakfast', 'Dad is a baker. This matters.', async () => {
    enter('kitchen'); clearPeople(); S.quill.visible = false; room.mood('morning'); room.places.visible = true; room.jars.forEach(j => j.draw(0)); room.door.open(0); hangPhoto({ fade: 0.82, gap: 0.2 });
    [mom, dad] = await seatFamily(room);
    bread = makeBread(); bread.position.set(...room.spots.bread); addThing(bread); makePudding(V3(-0.95, 0, 0.75), 2.4); makeComma(V3(-1.9, 0, 0.5), 1.9);
    shot('table', true);
  });
  await talk([
    ['dad', 'Good morning, scientist! Help yourself. I’ve made a beautiful, fresh, warm... um.', { shot: 'dad' }],
    [null, 'Dad looked at the loaf on the table. He had baked it himself. He had baked about forty thousand of them.', { shot: 'bread' }],
    ['dad', 'Brick.', { shot: 'dad' }],
    ['wren', 'Bread, Dad.', { shot: 'wrenT' }],
    ['dad', 'BREAD! That’s the one. It was right on the tip of my face.', { shot: 'dad', face: ['dad', { happy: 1 }] }],
    ['mom', 'Tongue, dear.', { shot: 'mom' }],
    ['dad', 'That too. Oh! That reminds me. I thought of a very good one in the night. What did the butter say to the bread?', { shot: 'dad' }],
    ['wren', 'I don’t know. What DID the butter say to the bread?', { shot: 'wrenT' }],
    [null, 'Dad opened his mouth. He lifted one finger in the air. And then, slowly, the finger came down again.', { shot: 'dad', face: ['dad', { surprised: 0.4, happy: 0 }], do: () => { dad.userData.A.gesture = 'raise'; setTimeout(() => { dad.userData.A.gesture = null; }, 2600); } }],
    ['dad', 'It’s gone.', { face: ['dad', { sad: 0.4, happy: 0 }] }],
    [null, 'In nine years, Wren had never once heard Dad fail to finish a pun. He had finished puns at weddings. He had finished one while falling off a ladder.', { shot: 'table' }],
    [null, 'That was the moment she started to worry.', { shot: 'wrenT', face: ['wren', { surprised: 0.4, happy: 0 }] }],
    ['wren', 'Dad? What happened to your jars?'],
    [null, 'The four jars on the counter had always had neat little labels, in Dad’s best handwriting. Now the labels were white.', { shot: 'jars' }],
    ['dad', 'Ah. Yes. They’ve been like that since Tuesday. I put salt in my coffee twice. The second time was to check.', { shot: 'dad', do: () => { dad.userData.A.face = null; } }],
    ['wren', 'So the words are missing. Maybe I can call them back.', { shot: 'wrenT', face: ['wren', { happy: 0.3, surprised: 0.1 }] }],
  ]);
  wa.face = null;
  await practice(8, 'Bring back the labels', { onCorrect(step) { if (step % 2) return; const j = room.jars[step / 2 - 1]; if (!j) return; const at = j.jar.position.clone(); at.y += 0.18; at.z += 0.12; sparkle(at, '#ffe2a0'); FX.chime(700 + step * 60); tween(0.9, k => j.draw(k)); } }, [[-0.35, 1.45, 0.2], [-0.7, 1.12, -2.2]]);
  await wait(0.5);
  await talk([
    [null, 'One by one, the words came creeping back. FLOUR. SUGAR. TEA. And, after a moment’s thought, BEANS.', { shot: 'jars' }],
    ['dad', 'You clever thing! Sit, sit. You’ve earned the crusty end.', { shot: 'dad' }],
    ['dad', 'My mother always said you should share your bread with the people you like best. She said it’s hidden in the word. Com, panis. It’s Latin.'],
    ['wren', 'Com means “with.” Panis means “bread.” A <b>companion</b> is somebody you eat bread with!', { shot: 'wrenT', face: ['wren', { happy: 0.9 }] }],
    ['dad', 'That’s the one. She had hundreds of those. She said a word is like a suitcase. Most people only ever look at the outside.', { shot: 'dad', do: () => { wa.face = null; } }],
    ['mom', 'She sounds lovely. Who was she, Ollie?', { shot: 'mom' }],
    [null, 'It went very quiet.', { shot: 'table', do: () => music.cue('mystery', { fade: 3 }) }],
    ['dad', 'She’s... she’s in the picture. There. On the wall.', { shot: 'dad', face: ['dad', { surprised: 0.4, happy: 0 }], do: () => { dad.userData.A.look = 0.7; } }],
    [null, 'They all turned to look at the old brown photograph. Wren could once have drawn it with her eyes shut: a girl on a jetty, with a castle behind her and freckles all over her nose.', { shot: 'photo' }],
    [null, 'The castle was still there. The jetty was still there. The face was nearly gone.'],
    ['mom', 'What a shame. I wonder who she is.', { shot: 'mom', face: ['mom', { relaxed: 0.5, happy: 0 }] }],
    ['wren', 'Mom. That’s GRANDMA.', { shot: 'wrenT', face: ['wren', { sad: 0.7, happy: 0 }] }],
  ]);
  wa.face = null; save(2);
}

// ================================================================ 3. The photograph
async function scenePhoto() {
  const room = R.kitchen; let jar;
  music.cue('porch');
  await card('That Evening', 'One girl, one quill, one small list', async () => {
    enter('kitchen'); clearPeople(); S.quill.visible = true; room.mood('evening'); room.places.visible = false; room.jars.forEach(j => j.draw(1)); hangPhoto({ fade: 0.9, gap: 0.2 });
    place(wren, [-2.2, 0, 0.95, -Math.PI / 2 + 0.35]); makeComma(V3(-1.55, 0, 1.2), -1.4);
    jar = addThing(makeLetterJar()); jar.position.set(-0.45, 0.772, -0.1);
    shot('wide', true);
  });
  const near = [[-2.88, 1.1, 1.85], [-2.18, 0.96, 0.95]], wall = [[-1.75, 1.5, 1.45], [-3.05, 1.12, 0.55]];
  await talk([
    [null, 'Wren did what she always did when she was frightened. She made a list.', { shot: near }],
  ]);
  await paper('<h3>THINGS THAT HAVE GONE MISSING</h3><p>1. Bread (Dad) (came back)</p><p>2. Pudding’s name (Mom) (came back)</p><p>3. Whatever you call the elbow of your leg (Dad)</p><p>4. Quillmoor (everybody)</p><p>5. The end of a pun (THIS IS SERIOUS)</p><p>6. <u>Grandma</u></p>', 'Fold it up', 'note');
  await talk([
    ['wren', 'They aren’t being erased. Not like last year. The bread’s still there. Grandma’s picture is still there.', { shot: near }],
    ['wren', 'He isn’t rubbing out the things. He’s making us forget them.', { face: ['wren', { surprised: 0.5, happy: 0 }] }],
    [null, 'She lifted Grandma’s quill toward the photograph. The tip began to glow, and behind the frame, something went <i>tick</i>.', { shot: wall, do: () => { wa.face = null; wa.act = 'Spell_Simple_Idle_Loop'; setTimeout(() => { FX.click(); sparkle(V3(-2.95, 1.05, 0.55), '#ffe2a0', 16, 0.8); }, 1200); } }],
    [null, 'A little book had been tucked in behind the picture, where nobody who was only dusting would ever find it.', { do: () => { wa.act = null; } }],
  ]);
  await paper('<h3>ROOTS. By Rosalind Ashby, aged 9.</h3><p>PRIVATE. (Unless you are nosy. In which case: good.)</p><p>Words have roots, the same as trees.</p><p>If you only know the TOP of a word, anybody can blow it down. But if you know its roots, it grows back.</p><p class="root"><b>re-</b> &nbsp;means again</p><p class="root"><b>memor</b> &nbsp;means mindful</p><p>Put them together for when you need them most.</p>', 'Try it', 'note');
  await graft({
    job: 'Grandma wanted a word that means <b>to be mindful again</b>. Which two twigs make it?',
    parts: [['un-', 'not'], ['memor', 'mindful'], ['re-', 'again'], ['port', 'carry']], answer: ['re-', 'memor'], makes: 'remember',
    tries: { 'un-+memor': '<b>Un-memor</b>: not mindful. That isn’t the cure. That’s the disease!', 're-+port': '<b>Report</b>: to carry back. A real word! But you don’t want to carry Grandma. You want to <i>keep her in mind</i>.', 'un-+port': '<b>Un-port</b>: to not carry something. You can do that by standing still.', 'port+memor': 'Two roots with nobody in front. They’re just staring at each other.' },
    why: 'From Latin <i>re-</i>, “again,” and <i>memor</i>, “mindful.” It came to English by way of Old French, which is where it picked up the extra <b>b</b>.',
  });
  music.cue('memory', { fade: 2.5 });
  await talk([
    ['wren', 'Remember. To be mindful again. It isn’t just something that happens to you. It’s something you DO.', { shot: near, face: ['wren', { happy: 0.5, surprised: 0.2 }] }],
    ['wren', 'Okay, Grandma. Hold still.', { do: () => { wa.face = null; } }],
  ]);
  await castSpell(5, 'Hold the photograph!', {
    shot: [[-1.5, 1.25, 1.75], [-2.65, 1.1, 0.6]],
    onCorrect: n => { photo.userData.set({ fade: Math.max(0.15, 0.9 - n * 0.12) }); },
    onCast: (n, T, ok) => { if (ok) { const f0 = photo.userData.P.fade; tween(2, k => photo.userData.set({ fade: f0 * (1 - k), gap: 0.2 + k * 0.8 })); sparkle(V3(-2.95, 1.3, 0.55), '#ffe2a0', 40, 1.4); } else tween(1, k => photo.userData.set({ fade: 0.35 + k * 0.5 })); },
    weak: () => 'Her freckles came back, and then they faded again. You need a <b>Glow</b>: <b>5</b> words in a row!',
  });
  await wait(0.6);
  await talk([
    [null, 'First the freckles came back. Then the messy hair, and the crooked grin. Grandma Rosalind, nine years old, squinting into the sun.', { shot: 'photo' }],
    ['wren', 'There you are.', { shot: near, face: ['wren', { happy: 1 }] }],
    [null, 'But now that the picture was clear, Wren saw something she had never noticed before.', { shot: 'photo', do: () => { wa.face = { surprised: 0.5, happy: 0 }; FX.eerie(); } }],
    [null, 'Grandma wasn’t standing in the middle. She was standing to one side. And next to her, there was a space.'],
    [null, 'Not an empty space. A space with edges. It had two long plaits, and a school pinafore, and one arm around Grandma’s shoulders.'],
    ['wren', 'Who are YOU?', { shot: near }],
    [null, 'She turned the little book over. On the back, in the same round handwriting, it said: <i>If found, please return to Rosalind Ashby or her best friend,</i> and then there was a smooth white hole.'],
    ['mom', 'Bedtime, Wren!', { shot: 'door', do: () => { wa.face = null; } }],
    ['wren', 'Coming! ...Comma, remind me to ask Ada about this. Write it down. No, don’t EAT it, write it down.', { shot: [[-2.75, 0.95, 2.15], [-1.85, 0.6, 1.05]], do: () => FX.yip() }],
    [null, 'She was thinking so hard about the girl who wasn’t there that she went straight up to bed.', { shot: 'wide', do: () => { walkTo(wren, 1.9, 1.5, 1.1); comma.userData.S.mode = 'walk'; walkTo(comma, 1.2, 1.75, 1.0).then(() => { comma.userData.S.mode = 'idle'; }); } }],
    [null, 'And she left the jam jar on the kitchen table.', { shot: [[-0.05, 1.05, 0.65], [-0.45, 0.85, -0.1]], do: () => { tone(98, 0, 2.6, 'sine', 0.06, 104); } }],
  ]);
  save(3);
}

// ================================================================ 4. The Blank
async function sceneBlank() {
  const room = R.kitchen; let jar, binder, pages, blank, dad, mom, bag, cone;
  music.cue('mystery');
  await card('2:47 in the Morning', 'Something is rustling', async () => {
    enter('kitchen'); clearPeople(); S.quill.visible = true; room.mood('night'); room.places.visible = false; room.jars.forEach(j => j.draw(1)); hangPhoto({ fade: 0, gap: 1 }); room.door.open(0);
    jar = addThing(makeLetterJar()); jar.position.set(-0.45, 0.772, -0.1); jar.userData.lid.position.set(0.16, 0.012, 0.06); jar.userData.M.visible = false;
    binder = new THREE.Group(); const red = new THREE.MeshStandardMaterial({ color: '#9a2a2a', roughness: 0.7 }), leaf = new THREE.MeshStandardMaterial({ color: '#f6efdc', roughness: 0.95 });
    for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.015, 0.32), red); c.position.set(s * 0.13, 0.008, 0); c.castShadow = true; binder.add(c); const p = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.02, 0.29), leaf); p.position.set(s * 0.125, 0.024, 0); binder.add(p); }
    addThing(binder); binder.position.set(1.5, 0.93, -2.42);
    place(wren, [2.85, 0, 1.55, -Math.PI / 2]); wren.visible = false;
    mom = await person('mom', [4.2, 0, 1.2], -Math.PI / 2); dad = await person('dad', [4.2, 0, 1.9], -Math.PI / 2, false, null, { ink: '#c4ccd8' }); CAST.mom = { p: mom }; CAST.dad = { p: dad }; mom.visible = dad.visible = false;
    bag = makeBaguette(); dad.userData.attach('rightHand', bag, V3(-0.07, -0.03, 0.04), new THREE.Quaternion().setFromEuler(new THREE.Euler(1.25, 0, 0)));
    shot('wide', true);
  });
  await talk([
    [null, 'The lid was off the jam jar. The jar was empty.', { shot: [[-0.05, 1.1, 0.7], [-0.42, 0.83, -0.1]] }],
    [null, 'On the counter, all by itself, Dad’s big recipe book was turning its own pages.', { shot: [[0.6, 1.5, -0.9], [1.5, 0.95, -2.4]], do: () => FX.rustle(10, 0.07) }],
  ]);
  FX.creak(); shot('door', false, 1.2); await tween(0.9, k => room.door.open(k)); wren.visible = true;
  makeComma(V3(2.7, 0, 1.9), -1.5); walkTo(comma, 1.75, 1.95, 0.95); await walkTo(wren, 1.4, 1.45, 0.95);
  await talk([
    ['wren', 'Dad? Is that you? Are you baking at three in the...', { shot: [[0.35, 1.15, 1.75], [1.4, 0.97, 1.45]] }],
  ]);
  // the pages tear loose and whirl across the room
  pages = makePages(room.g, V3(1.5, 1.0, -2.42), 18); S.extra.add(pages.tick); pages.aim.set(-1.1, 0.7, 1.15); FX.rustle(16, 0.12); music.cue('unspeller', { fade: 1.5 });
  wa.face = { surprised: 1, happy: 0 }; shot([[0.5, 1.5, 2.6], [-0.9, 0.95, 0.4]], false, 1.1); await wait(2.6);
  await talk([
    [null, 'Page after page tore itself out of the book and came whirling over the table. And as each one flew, the writing slid right off it, like crumbs off a plate.', { do: () => FX.rustle(12, 0.1) }],
    [null, 'Then the blank pages began to fold.'],
  ]);
  pages.mode = 'fold'; FX.rustle(20, 0.14); await wait(0.5);
  blank = addThing(makeBlank(), null, 'blank'); blank.position.set(-1.1, 0, 1.15); blank.rotation.y = Math.PI / 2 - 0.1; const bs = blank.userData.S; bs.mode = 'crouch';
  await tween(1.1, (k, r) => { blank.scale.set(0.05 + k * 1.05, 0.05 + Math.min(1, r * 1.3) * 1.05, 0.05 + k * 1.05); }); pages.list.forEach(p => p.visible = false); FX.snap();
  const WOLF = [[0.1, 0.95, 2.0], [-0.95, 0.72, 1.15]], KID = [[0.35, 1.12, 1.9], [1.4, 0.93, 1.45]], BOTH = [[2.0, 1.5, 2.4], [-0.35, 0.62, 1.0]], SIDE = [[0.1, 1.45, 2.72], [-0.05, 0.75, 0.9]];
  shot(WOLF, false, 2); await wait(0.8);
  await talk([
    [null, 'Ears. Teeth. A long white tail. It stood up on four stiff paper legs, and it was a wolf.', { shot: WOLF, do: () => { bs.mode = 'idle'; FX.rustle(5); } }],
    [null, 'It didn’t growl. It rustled. And where its eyes should have been, there was nothing written at all.'],
    ['comma', 'Rrrrrrrr.', { shot: [[1.0, 0.6, 2.6], [1.7, 0.25, 1.9]], do: () => FX.growl() }],
    ['wren', 'Comma, stay behind me. I’m going to need something long. Get me a... you know. The thing. You stir soup with it.', { shot: KID, face: ['wren', { surprised: 0.4, happy: 0 }] }],
  ]);
  async function bite(word, who) { bs.mode = 'crouch'; shot(who === wren ? BOTH : SIDE, false, 2.4); await wait(0.45); bs.jaw = 0.55; FX.snap(); const h = who.userData.vrm.humanoid.getRawBoneNode('head').getWorldPosition(V3(0, 0, 0)), m = blank.userData.head.getWorldPosition(V3(0, 0, 0)); h.y += 0.12; FX.steal(); await stealWord(E.scene, word, h, m, 1.6); bs.jaw = 0; FX.snap(); bs.mode = 'idle'; await wait(0.3); }
  await bite('spoon', wren);
  await talk([
    [null, 'The wolf licked its lips.', { shot: WOLF, do: () => FX.rustle(3) }],
    ['wren', 'It ate it. It ate my word! I had a word for the soup thing, and it’s GONE!', { shot: KID, face: ['wren', { surprised: 1, happy: 0 }] }],
    [null, 'That was how Wren learned about Blanks. They don’t bite you. They bite a piece right out of your head.', { shot: BOTH, do: () => { bs.mode = 'prowl'; tween(2.4, k => { blank.position.x = -1.1 + k * 0.45; }).then(() => { if (bs.mode === 'prowl') bs.mode = 'idle'; }); } }],
  ]);
  // Dad, with a baguette
  music.cue('battle', { fade: 1 }); FX.bang(); dad.position.set(2.85, 0, 1.6); dad.visible = true; shot([[0.9, 1.5, 0.35], [2.5, 1.2, 1.6]], false, 3); dad.userData.A.act = 'Sword_Idle'; dad.userData.A.face = { angry: 0.6, happy: 0 };
  await talk([['dad', 'UNHAND MY DAUGHTER, YOU ' + B('rapscallion') + '! YOU... YOU... STATIONERY!', { shot: [[0.9, 1.5, 0.35], [2.5, 1.2, 1.6]] }]]);
  dad.userData.A.act = null; turnTo(wren, -Math.PI / 2 - 0.2, 0.3); await walkTo(dad, 0.85, 0.75, 2.4); await turnTo(dad, face(dad, blank.position.x, blank.position.z), 0.2); dad.userData.A.act = 'Sword_Idle';
  const DAD = [[-0.3, 1.5, 1.55], [0.82, 1.2, 0.72]];
  await talk([
    [null, 'It was Dad, in his pajamas, holding a baguette.', { shot: DAD }],
    ['dad', 'This loaf is four days stale. I have been SAVING it.'],
  ]);
  shot(SIDE, false, 3); dad.userData.A.act = null; await walkTo(dad, 0.38, 0.98, 2.6); turnTo(dad, face(dad, blank.position.x, blank.position.z), 0.15); dad.userData.A.act = 'Sword_Attack'; await wait(0.45); FX.thwack(); bs.flinch = 1; await wait(0.8); dad.userData.A.act = 'Sword_Idle';
  await talk([
    [null, 'Everyone agreed afterwards that it was an excellent hit.', { shot: SIDE }],
    [null, 'It did nothing at all.'],
  ]);
  bs.jaw = 0.6; await wait(0.25); FX.crunch(); bag.userData.far.visible = false; bs.jaw = 0; bs.flinch = 0.6; await wait(0.5); dad.userData.A.act = null; await walkTo(dad, 0.85, 0.75, 1.8); await turnTo(dad, face(dad, blank.position.x, blank.position.z), 0.25);
  await talk([
    ['dad', 'It ate half my sword.', { shot: DAD, face: ['dad', { surprised: 0.8, happy: 0 }] }],
  ]);
  await bite('baker', dad);
  await talk([
    ['dad', 'Wren? Why am I holding this? What do I... what is it that I do?', { shot: DAD, face: ['dad', { sad: 0.7, happy: 0 }], do: () => { dad.userData.A.act = null; } }],
    ['wren', 'You bake, Dad! You’re the one who bakes! You’re the best one in the whole town!', { shot: KID, face: ['wren', { sad: 0.5, surprised: 0.3, happy: 0 }] }],
    [null, 'For a second he looked so lost that Wren forgot to be frightened. She was too busy being furious.', { face: ['wren', { angry: 0.7, happy: 0 }] }],
  ]);
  // Mom, with a cone
  mom.position.set(2.85, 0, 1.6); mom.visible = true; cone = addThing(makeCone()); cone.scale.setScalar(0.72); cone.position.set(2.5, 1.1, 1.65); cone.rotation.y = -Math.PI / 2; mom.userData.A.face = { relaxed: 0.5, happy: 0.1 };
  const carry = () => { cone.position.set(mom.position.x - 0.3, 0.98, mom.position.z + 0.02); }; S.extra.add(carry); S.tickers.add(mom.tick); walkTo(mom, 1.15, 2.1, 1.2);
  const MOM = [[-0.15, 1.45, 2.72], [1.05, 1.12, 1.95]], CONED = [[0.95, 1.0, 2.6], [-0.25, 0.62, 1.1]];
  await talk([
    ['mom', 'Excuse me, please. Coming through.', { shot: [[0.55, 1.5, 2.72], [2.3, 1.15, 1.75]] }],
    [null, 'Mom was a veterinarian. She did not look at the wolf the way Dad had. She looked at it as if it were next in the queue.', { shot: MOM }],
    ['mom', 'Is he biting? Right. There’s a cone for that.', { do: () => turnTo(mom, face(mom, blank.position.x, blank.position.z), 0.4) }],
  ]);
  S.extra.delete(carry); shot(SIDE, false, 3); const c0 = cone.position.clone(), c1 = blank.userData.head.getWorldPosition(V3(0, 0, 0)); await tween(0.75, (k, r) => { cone.position.lerpVectors(c0, c1, r); cone.position.y += Math.sin(r * Math.PI) * 0.5; cone.rotation.y = -Math.PI / 2 + r * (Math.PI * 2 + Math.PI); }); blank.userData.head.add(cone); cone.position.set(0, 0.02, 0.0); cone.rotation.set(0, 0, 0); cone.scale.setScalar(0.85); FX.pop(); bs.flinch = 1; bs.mode = 'crouch';
  await talk([
    [null, 'The wolf tried to look fierce. It is very hard to look fierce in a cone.', { shot: CONED, do: () => FX.rustle(4) }],
    ['mom', 'I’ve put one of those on a griffin. He sulked for a week. Wren, sweetheart, it won’t hold him long. Whatever you’re going to do, do it now.', { shot: MOM }],
    ['wren', 'What stops a blank page? What stops a blank... oh. OH!', { shot: KID, face: ['wren', { surprised: 0.8, happy: 0.3 }] }],
    ['wren', 'A blank page is only blank until somebody WRITES on it!', { face: ['wren', { happy: 0.9 }] }],
  ]);
  wa.face = null;
  await castSpell(6, 'Write on the Blank!', {
    shot: [[0.75, 1.3, 2.75], [-0.1, 0.78, 0.8]],
    onWarm: w => { blank.userData.write(w); FX.rustle(2); }, onCorrect: (n, w) => { blank.userData.write(w); bs.glow = 0.03 + n * 0.04; FX.rustle(2); },
    onCast: (n, T, ok) => { bs.flinch = 1; if (ok) bs.glow = 1.6; },
    weak: () => 'The wolf shook itself, and half the ink flew off. Write faster! <b>6</b> words in a row!',
  });
  await talk([
    [null, 'Wren’s words raced across the wolf’s paper sides, down its legs and along its tail, until there was not one blank inch left.', { shot: CONED }],
    [null, 'The wolf looked down at itself. It seemed to be reading. And then it did something nobody expected. It wagged its tail.', { do: () => { bs.glow = 0.5; } }],
  ]);
  pages.aim.set(-0.9, 0.7, 1.15); pages.list.forEach(p => { p.visible = true; p.position.set(-0.6 + Math.random() * 0.5, 0.4 + Math.random() * 0.5, 1.0 + Math.random() * 0.4); }); pages.mode = 'home'; pages.aim.set(1.5, 1.0, -2.42);
  FX.rustle(22, 0.13); music.cue('memory', { fade: 2 }); shot([[0.3, 1.6, 2.7], [0.2, 0.9, -0.6]], false, 1.4); await tween(0.7, k => blank.scale.setScalar(1.1 * (1 - k) + 0.001)); blank.visible = false; FX.pop(); await wait(1.6);
  room.lampOn(9); FX.click();
  await talk([
    [null, 'It unfolded, corner by corner, into nineteen loose pages, and the pages had a short ' + B('squabble') + ' about who went first. Then they flew home to Dad’s recipe book, with all their writing back where it belonged.', { shot: [[0.6, 1.5, -0.9], [1.5, 0.95, -2.4]] }],
    ['wren', 'SPOON! It’s a SPOON!', { shot: KID, face: ['wren', { happy: 1 }], do: () => { S.extra.delete(pages.tick); pages.remove(); } }],
    ['dad', 'I’m a baker! June, I’m a BAKER!', { shot: DAD, face: ['dad', { happy: 1 }] }],
    ['mom', 'I know, darling. There’s half a baguette in your hand.', { shot: MOM, face: ['mom', { happy: 0.8 }] }],
  ]);
  wa.face = null; save(4);
}

// ================================================================ 5. The letter with holes in it
async function sceneLetter() {
  const room = R.kitchen; let mom, dad, bread;
  music.cue('porch');
  await card('Sunrise', 'Nobody went back to bed', async () => {
    enter('kitchen'); clearPeople(); S.quill.visible = true; room.mood('dawn'); room.places.visible = true; room.jars.forEach(j => j.draw(1)); room.door.open(0); hangPhoto({ fade: 0, gap: 1 });
    [mom, dad] = await seatFamily(room); bread = makeBread(); bread.position.set(...room.spots.bread); addThing(bread); makePudding(V3(-0.95, 0, 0.75), 2.4); makeComma(V3(-1.6, 0, 0.55), 1.9);
    shot('table', true);
  });
  await talk([
    ['dad', 'Wait. WAIT. I’ve got it. What did the butter say to the bread?', { shot: 'dad', face: ['dad', { surprised: 0.6, happy: 0.5 }] }],
    ['wren', 'What?', { shot: 'wrenT' }],
    ['dad', '“You’re on a ROLL!”', { shot: 'dad', face: ['dad', { happy: 1 }] }],
    [null, 'It was a terrible pun. Wren began to ' + B('giggle') + ' and could not stop until she got hiccups. Mom had to wipe her eyes on a napkin.', { shot: 'table', do: () => { wa.face = { happy: 1 }; mom.userData.A.face = { happy: 1 }; } }],
    ['dad', 'There was something else in the recipe book, though. On the last page. It isn’t one of mine.', { shot: 'dad', do: () => { wa.face = mom.userData.A.face = dad.userData.A.face = null; } }],
  ]);
  await paper('<h3>For when the words run out</h3><p>Wren, my love,</p><p>If the Blanks have come, then he has changed his plan. He used to rub things out. Now he only has to make us forget.</p><p>Learn the roots. And go and find ' + bar(4) + ' ' + bar(6) + '. She knows where the door is. She was there.</p><p style="text-align:right">R.</p>', 'Look closer', 'note');
  await talk([
    ['wren', 'Somebody’s put a black bar over it. Two words. Four letters, and then six.', { shot: 'wrenT' }],
    ['mom', 'A name.', { shot: 'mom' }],
    ['wren', 'The girl in the photograph. She was Grandma’s best friend, and somebody made the whole world forget her.', { shot: 'wrenT', face: ['wren', { sad: 0.4, happy: 0 }] }],
    [null, 'Something tapped on the window.', { shot: 'window', do: () => { SND.ding(); wa.face = { surprised: 0.5, happy: 0.2 }; } }],
  ]);
  const crane = addThing(makeCrane()), w = room.spots.window; crane.position.set(w[0], w[1], w[2] + 0.1);
  crane.userData.S.path = new THREE.CatmullRomCurve3([V3(w[0], w[1], w[2] + 0.1), V3(0.6, 1.9, -1.6), V3(-0.1, 1.7, -0.5), V3(0.35, 1.5, -0.1), V3(-0.35, 1.3, -0.5), V3(-0.62, 0.95, -0.25), V3(-0.62, 0.81, -0.3)]); crane.userData.S.dur = 5; crane.userData.S.t = 0; SND.whoosh();
  shot([[0.3, 1.5, 1.2], [-0.1, 1.3, -1.0]], false, 1.0);
  await wait(1.4); await talk([[null, 'It was a paper crane from Quillmoor. It flew around the lamp twice and tried to land on Pudding, as though it had forgotten what it came for.']]);
  shot([[-0.3, 1.25, 0.6], [-0.62, 0.85, -0.3]], false, 1.5); await wait(0.8); crane.visible = false;
  await paper('<h3>' + hole + ' Academy of the Spelled Arts</h3><p>Dear Miss ' + hole + ',</p><p>We are delighted to ' + hole + ' you back for your second year. The ' + hole + ' will leave the old town ' + hole + ' at midnight tonight.</p><p>Please bring warm socks, a good ' + hole + ', and all of your ' + hole + '.</p><div class="sig">Seraphine Vale<small>Archmistress, I believe</small></div><p style="margin-top:14px"><i>P.S. Wren: come quickly. I went to the door of my own study this morning, and I could not think what it was called. Bring bread.</i></p>', 'Fold the letter', 'letterish', -1);
  wa.face = { surprised: 0.4, happy: 0 };
  await talk([
    ['mom', '“Archmistress, I believe.” Oh, Seraphine.', { shot: 'mom', face: ['mom', { sad: 0.5, happy: 0 }] }],
    ['wren', 'It’s happening there, too. It’s worse there.', { shot: 'wrenT' }],
    ['dad', 'She says to bring bread. I can do that. I KNOW how to do that. How many loaves?', { shot: 'dad' }],
    ['wren', 'How many can you make by midnight?', { shot: 'wrenT', face: ['wren', { happy: 0.5 }] }],
    [null, 'Dad was already rolling up his sleeves. By lunchtime there were thirty loaves, two ' + B('panettone') + 's' + ', a tray of ' + B('cannoli') + ', and a smell so good that people on Maple Street began to remember things they hadn’t thought about in years.', { shot: 'table' }],
    ['wren', 'Okay. Socks, quill, Grandma’s book, dictionary, dog. And a spoon.', { shot: 'wrenT' }],
    ['mom', 'Why a spoon?', { shot: 'mom' }],
    ['wren', 'I just want to have one.', { shot: 'wrenT', face: ['wren', { happy: 0.9 }] }],
    [null, 'So that was how Wren Ashby’s second year began: with a letter full of holes, a friend nobody could name, and an ' + B('avalanche') + ' of bread.', { shot: 'table', do: () => { wa.face = null; } }],
  ]);
  // everybody leaves the kitchen; the space in the photograph does not know it is being watched
  music.cue('mystery', { fade: 2 }); $('card').innerHTML = ''; $('card').classList.add('show'); await wait(1.0); [wren, mom, dad, comma, cat, bread].forEach(o => { o.visible = false; }); room.mood('evening'); room.lampOn(0); shot('wide', true); $('card').classList.remove('show'); await wait(1.2);
  await talk([[null, 'They turned off the lamp and went to catch a train. The kitchen was quite empty. There was nobody there to see the photograph.', { shot: 'photo' }]]);
  await wait(0.8); FX.eerie(); photo.userData.set({ wave: 0 }); await wait(2.6);
  await talk([[null, 'So nobody saw the space next to Grandma lift up one arm, and wave.', { shot: [[-2.55, 1.3, 0.6], [-3.1, 1.28, 0.6]] }]]);
  await wait(0.8); photo.userData.set({ wave: -1 }); wren.visible = true; save(5);
}

// ================================================================ end of the Prologue
function endCard() {
  let n = 0; try { n = Object.keys(JSON.parse(localStorage.getItem('wren2-spelled') || '{}')).length; } catch (e) {}
  $('end').querySelector('div').innerHTML = `<div class="kick">END OF THE PROLOGUE</div><h2>Next: The Train That Forgot Its Stop</h2>
    <p>The Lantern Line leaves at midnight. Nobody can remember where it goes. You have spelled <b>${n}</b> of this book’s 400 bee words so far. Chapter 1 is still being written!</p>
    <div class="btns"><a class="btn" href="./">Back to the cover</a><button class="btn ghost" id="again">Play the Prologue again</button></div>`;
  $('end').classList.add('show'); music.cue('theme');
  $('end').querySelector('a').onclick = e => { e.preventDefault(); window.__menu.go(''); };
  $('again').onclick = () => { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); };
}

enter('bedroom'); place(wren, R.bedroom.spots.wren); shot([[0.9, 1.3, 2.0], [-0.2, 1.1, -0.6]], true);
$('loading').remove();
let at = 0; try { at = (JSON.parse(localStorage.getItem(KEY) || '{}').scene) || 0; } catch (e) {}
const RUN = [scenePost, sceneBreakfast, scenePhoto, sceneBlank, sceneLetter];
const jump = new URLSearchParams(location.search).get('scene'); if (jump !== null) at = Math.max(0, Math.min(RUN.length - 1, +jump));   // ?scene=0..4 for testing
music.cue(at === 3 ? 'mystery' : at === 2 || at === 4 ? 'porch' : 'maple');
const startBtn = $('start'); startBtn.disabled = false;
startBtn.textContent = at > 0 && at < RUN.length ? 'Continue the Prologue' : 'Begin the Prologue';
if (at > 0) $('restart').classList.remove('hide');
async function play(from) { $('title').classList.add('gone'); for (let i = from; i < RUN.length; i++) await RUN[i](); endCard(); }
startBtn.onclick = () => play(at >= RUN.length ? 0 : at);
$('restart').onclick = () => { try { localStorage.removeItem(KEY); } catch (e) {} play(0); };
window.__P = { E, R, S, RUN, play, paper, graft, hangPhoto, get photo() { return photo; } };
