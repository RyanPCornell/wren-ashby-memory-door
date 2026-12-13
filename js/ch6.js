// Chapter 6: The Night of Blank Pages.
// The Blanks come for the library. There is a dragon, a great deal of running between shelves, and then something gets
// stolen that none of them had thought could be.
import { openChapter, B } from './chapter.js?v=1';
import { library } from './rooms4.js?v=1';
import { common } from './rooms5.js?v=1';
import { makeBlank, makePages } from './blanks.js?v=1';
import { makeMoths } from './folk.js?v=1';
import { makeDragon } from './creatures.js?v=1';
import { makeOpenBook } from './trainprops.js?v=1';

const C = await openChapter({ id: 'ch6', loading: 'Counting the books...', blurb: 'The library closes at nine. Tonight, something is coming in at ten.', rooms: () => ({ lib: library(), common: common() }) });
const { book, THREE, V3, wait, wa, wren, R, S, FX, music, cast, castAll, comma, stand, seat, look, P, face, gesture, act, go, hop, on, say, sparkle, puff, steal, add, dark, card, enter, place, shot, turnTo, tween, castSpell, practice } = C;
const L = R.lib; L.box = [-5.2, 5.2, -11, 9.5]; R.common.box = [-3.6, 3.6, -3.9, 3.6];
let margin; const wolves = [], WZ = -5.4;
const dragon = () => { margin = add(makeDragon(), ...L.spots.perch, Math.PI * 0.85, 'margin'); margin.scale.setScalar(0.34); margin.userData.camD = 1.7; margin.userData.eye = 0.3; return margin; };
const CREW = [['theo', [-0.8, 0, 3.6, Math.PI]], ['mibs', [1.3, 0, 3.7, Math.PI]], ['ada', [0.65, 0, 4.4, Math.PI]], ['nell', [-1.5, 0, 4.3, Math.PI]]];
async function setLib() { enter('lib'); S.quill.visible = true; stand(wren, [0.2, 0, 3.2, Math.PI]); await castAll(CREW); comma(-0.3, 4.4, Math.PI); dragon(); wolves.length = 0; }
function wolf(x, z, ry, name) { const w = add(makeBlank(), x, 0, z, ry, name); w.scale.setScalar(1.15); wolves.push(w); return w; }
const FIGHT = [[-1.6, 1.8, 6.2], [0.3, 0.9, -1.2]], FAR = [[0.7, 1.45, -1.0], [0, 1.15, -7]], PERCH = [[1.35, 2.35, 4.7], [2.4, 2.45, 6.2]];
// an open book whose pages have gone white; warm(k) brings the writing back
function blankBook(x, z, ry, y = 0.02) { const b = makeOpenBook(), m = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 1, roughness: 0.95 }); for (const s of [-1, 1]) { const h = new THREE.Group(); h.rotation.z = s * 0.2; const p = new THREE.Mesh(new THREE.PlaneGeometry(0.122, 0.174), m); p.rotation.x = -Math.PI / 2; p.position.set(s * 0.063, 0.0335, 0); h.add(p); b.add(h); } b.userData.warm = k => { m.opacity = 1 - k; }; b.scale.setScalar(1.9); return add(b, x, y, z, ry); }

// ================================================================ 1. After closing time
async function sceneQuiet() {
  await card('After Closing Time', 'The Great Library, a quarter to ten', async () => { music.cue('hall'); await setLib(); shot('open', true); for (const k of ['wren', 'theo', 'mibs', 'ada', 'nell']) P(k).rotation.y += (Math.random() - 0.5) * 1.4; });
  await say([
    [null, 'It was Ada’s idea to look for LAR in the library. It was Mrs. Okafor-Lind’s idea back home that a library is the safest place in the world. For once, it wasn’t.', { shot: 'open' }],
    ['ada', 'Three letters out of the middle of something. I’ve done A to F. It could be BURGLAR. It could be ANGULAR.'],
    ['theo', 'Could be DOLLAR.', { do: () => look(P('theo'), P('ada')) }],
    ['mibs', 'Could be POLAR BEAR!'],
    ['ada', 'That isn’t ' + B('discernment') + ', Mibs, that’s just saying animals.', { face: ['ada', { happy: 0.4 }] }],
    ['nell', 'Hello! I’m Nell. We’ve met. What are we looking for?', { do: () => gesture('nell', 'wave') }],
    ['wren', 'A word with LAR in the middle. Somebody’s stolen the rest of it.'],
    [null, 'Nell went very still. She opened her mouth. And then, up on her perch, Margin the library dragon lifted her head and began to growl.', { shot: PERCH, do: () => { FX.growl(); turnTo(margin, Math.PI, 0.6); } }],
  ]);
  L.shake.k = 0.6; for (let k = 0; k < 6; k++) { const b = blankBook(-2.1 + k * 0.85, -6.4 + Math.sin(k * 2) * 0.6, k, 3.2); tween(0.7 + k * 0.22, (kk, r) => { b.position.y = 0.02 + 3.2 * (1 - r * r); }).then(() => FX.bonk()); }
  const pg = makePages(S.room.g, V3(0, 1.5, -6.2), 40); S.tickers.add(pg.tick); pg.mode = 'whirl'; FX.rustle(16, 0.12); shot(FAR, true); ['wren', 'theo', 'mibs', 'ada', 'nell'].forEach(k => turnTo(P(k), Math.PI, 0.4));
  await say([
    [null, 'At the far end of the library, a book fell off a shelf. And another. And then every book in the Restricted Section opened by itself, and the pages came pouring out.', { shot: FAR }],
    ['ada', 'Those pages are EMPTY. Somebody’s stolen everything that was on them!', { face: ['ada', { surprised: 0.9, happy: 0 }] }],
    [null, 'The pages whirled round, and round, and began to fold.', { shot: FAR, do: () => FX.rustle(10, 0.1) }],
  ]);
  for (const [x, z, n] of [[-1.5, WZ, 'w1'], [0.2, WZ - 0.8, 'w2'], [1.8, WZ + 0.1, 'w3']]) { const w = wolf(x, z, 0, n); w.scale.setScalar(0.02); w.userData.S.mode = 'prowl'; FX.snap(); tween(0.8, k => w.scale.setScalar(0.02 + k * 1.13)); await wait(0.35); } pg.remove(); S.tickers.delete(pg.tick); await wait(0.6); music.cue('battle');
  await say([
    [null, 'One wolf. Two wolves. Three. They shook themselves out, and their paper ears went up.', { shot: FAR }],
    ['mibs', 'I HAVEN’T GOT A CONE!', { face: ['mibs', { surprised: 1, happy: 0 }] }],
    ['wren', 'They’ve come for the rest of the books! Get in front of the shelves!'],
  ]);
}

// ================================================================ 2. Guard the shelves
async function sceneGuard() {
  let moths;
  await dark(async () => { music.cue('battle'); await setLib(); wolf(-1.7, WZ + 1.2, 0.2, 'w1'); wolf(0.1, WZ + 0.6, 0, 'w2'); wolf(1.9, WZ + 1.4, -0.2, 'w3'); wolves.forEach(w => { w.userData.S.mode = 'prowl'; }); for (let k = 0; k < 8; k++) blankBook(-2.4 + k * 0.7, -5.6 + Math.sin(k * 2) * 0.9, k * 2); shot(FIGHT, true); }, 0.4);
  const chase = async (w, x0, z0, x1, z1) => { w.userData.S.mode = 'run'; w.position.set(x0, 0, z0); w.rotation.y = Math.atan2(x1 - x0, z1 - z0); await tween(1.1, (k, r) => { w.position.set(x0 + (x1 - x0) * r, Math.abs(Math.sin(r * 9)) * 0.08, z0 + (z1 - z0) * r); }); w.userData.S.mode = 'prowl'; };
  await say([
    ['nell', 'I need a ' + B('stratagem') + '! Has anyone got a stratagem?', { face: ['nell', { happy: 0.6 }] }],
    ['theo', 'I’ve got a toad!'],
    ['nell', 'That’ll DO!'],
  ]);
  shot([[4.0, 1.7, 2.6], [-0.4, 0.8, 0.2]], true); FX.croak(); go('theo', -0.8, 1.7, 2); await chase(wolves[0], -1.7, WZ + 1.2, -1.0, 0.4);
  await say([
    [null, 'The first wolf came galloping up the aisle. Theo shut his eyes and held out his toad.', { shot: [[2.2, 1.5, 2.6], [-0.9, 0.8, 1.0]] }],
    ['reginald', 'CROAK.', { shot: () => on('theo', { d: 1.1, up: 0.28 }), do: () => { FX.croak(); setTimeout(FX.croak, 250); wolves[0].userData.S.flinch = 1; } }],
    [null, 'The wolf had never been croaked at before. It backed away, tripped over its own feet, and folded up by mistake into a paper hat.', { shot: [[2.2, 1.5, 2.6], [-0.9, 0.6, 0.6]], do: () => { const w = wolves[0]; tween(0.9, k => { w.position.z = 0.4 - k * 0.5; w.scale.set(1.15 * (1 - k * 0.9), 1.15 * (1 - k * 0.95), 1.15 * (1 - k * 0.9)); w.rotation.y += 0.15; }).then(() => { w.visible = false; FX.poof(); const h = new THREE.Group(), hm = new THREE.MeshStandardMaterial({ color: '#fbf6e8', side: THREE.DoubleSide, flatShading: true }); const c = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.3, 4, 1, true), hm); c.position.y = 0.2; c.rotation.y = Math.PI / 4; c.scale.z = 0.5; const b = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.1, 4, 1, true), hm); b.position.y = 0.06; b.rotation.y = Math.PI / 4; b.scale.z = 0.5; h.add(c, b); add(h, -1.0, 0, -0.1, 0.5); }); } }],
    ['theo', 'Did it work? Is it dead? Is it a HAT?', { face: ['theo', { surprised: 0.9, happy: 0.1 }] }],
  ]);
  moths = add(makeMoths(26), 0, 0, 0, 0, 'moths'); moths.userData.jump(V3(0, 5, -6)); moths.userData.aim.set(0, 3.0, -1.5); moths.userData.S.spread = 2.0; FX.rustle(12, 0.1);
  await say([['ada', 'There are MOTHS now! They’re going for the dictionaries! Not the DICTIONARIES!', { face: ['ada', { angry: 0.5, happy: 0 }] }]]);
  await castSpell(5, 'Guard the shelves', { shot: FIGHT, onCorrect: n => { wolves[1 + n % 2].userData.S.flinch = 1; moths.userData.S.spread = 2.2; FX.whoosh(0.4); moths.userData.aim.x = Math.sin(n * 2) * 1.6; }, onCast: (n, T, ok) => { if (ok) { tween(1.6, k => { moths.userData.S.gone = k * 3; moths.userData.aim.z = -1.5 - k * 7; }).then(() => { moths.visible = false; }); wolves.slice(1).forEach(w => { const z = w.position.z; tween(1.4, k => { w.position.z = z - k * 2.2; }); }); } }, weak: m => `${m} words! The moths have the letter Q. Try for <b>5</b> in a row!` });
  await say([
    [null, 'The moths burst like a dropped pack of cards and went flapping back into the dark. But the books lay all over the floor, with their pages blank as snow.', { shot: FAR }],
    ['mibs', 'We won! But all the words are still gone.', { face: ['mibs', { sad: 0.5, happy: 0.1 }] }],
    ['nell', 'Not gone. They soak in. If you write with lemon juice, you can’t see it either. Until you warm it up.', { face: ['nell', { happy: 0.5 }] }],
    ['wren', 'Warm it... Margin! We need a DRAGON!'],
  ]);
}

// ================================================================ 3. The dragon, and the last wolf
async function sceneDragon() {
  const books = [];
  await dark(async () => { music.cue('match'); await setLib(); for (let k = 0; k < 7; k++) { books.push(blankBook(-1.9 + k * 0.63, 0.2 + Math.sin(k * 2.2) * 0.55, Math.sin(k * 3) * 0.6)); } shot(PERCH, true); }, 0.4);
  await say([
    ['wren', 'Margin! Can you breathe on them? Just gently? Not a ' + B('singe') + ' out of place?', { shot: PERCH }],
    [null, 'Margin gave her a look. It was the look of a librarian who has been asked whether she knows the alphabet.', { shot: PERCH }],
    ['theo', 'She says she runs on words. She’s hungry. Reginald’s translating.'],
  ]);
  margin.userData.S.mode = 'fly'; FX.whoosh(1); shot([[3.0, 1.9, 3.4], [-0.2, 1.2, 0.6]], true); const p0 = margin.position.clone(), p1 = V3(0.1, 1.55, 1.9); await tween(1.8, (k, r) => { margin.position.lerpVectors(p0, p1, k); margin.position.y += Math.sin(r * Math.PI) * 0.8; margin.rotation.y = Math.PI * 0.85 + k * Math.PI * 0.15; });
  const DS = [[1.9, 1.55, 2.9], [-0.25, 0.6, 0.5]], warm = new THREE.PointLight(0xffa050, 0, 5, 1.5); add(warm, 0, 0.8, 0.8);
  await practice(9, 'Feed the dragon', { onCorrect: n => { const b = books[(n - 1) % 7]; tween(1.2, kk => b.userData.warm(kk)); warm.intensity = 9; warm.position.set(b.position.x, 0.7, b.position.z + 0.4); tween(1.0, k => { warm.intensity = 9 * (1 - k); }); sparkle(V3(b.position.x, 0.25, b.position.z), '#ffb85a', 16, 0.7); puff(V3(b.position.x, 0.3, b.position.z + 0.2), '#ff9a4a', 5, 0.35); FX.whoosh(0.4); FX.chime(600 + n * 40); } }, DS);
  await say([
    [null, 'Puff by careful puff, the brown ink came creeping back across the pages, as if somebody were writing very fast from underneath.', { shot: DS }],
    ['ada', 'Page one hundred and four! It’s BACK! Hello, page one hundred and four! I’ve missed you!', { face: ['ada', { happy: 1 }], do: () => gesture('ada', 'clap') }],
    [null, 'Margin gave a very small, very proud burp.', { shot: DS, do: () => { FX.whoosh(0.3); puff(margin.position.clone().add(V3(0, 0.3, -0.5)), '#ff9a4a', 6, 0.25); } }],
  ]);
  const w = wolf(-2.6, -3.2, 0.7, 'last'); w.userData.S.mode = 'crouch'; music.cue('unspeller'); go('ada', 0.5, 1.0, 1.4, Math.PI); await wait(0.6); P('ada').rotation.y = Math.PI;
  await say([
    [null, 'Nobody had counted the wolves. Wren would think about that for a long time afterwards. There had been three. One was a hat. One had run off into the dark. And one was crouching behind the second shelf.', { shot: [[0.2, 1.5, 0.4], [-2.5, 0.5, -3.2]] }],
    [null, 'It didn’t want the books. It was looking at the person who had read the most of them.', { shot: () => on('ada', {}) }],
    ['nell', 'ADA! Behind you!', { face: ['nell', { surprised: 1, happy: 0 }] }],
  ]);
  shot([[2.6, 1.5, 1.2], [-0.3, 0.8, -0.8]], true); w.userData.S.mode = 'run'; await tween(0.8, (k, r) => { w.position.set(-2.6 + r * 2.9, 0, -3.2 + r * 3.0); }); w.userData.S.mode = 'leap'; w.userData.S.jaw = 0.4; w.rotation.y = 0.2; FX.whoosh(0.5); face('ada', { surprised: 1, happy: 0 }); await tween(0.4, (k, r) => { w.position.y = Math.sin(r * Math.PI) * 0.5; });
  w.userData.S.mode = 'crouch'; w.position.y = 0; await steal('READING', 'ada', w, 1.6); w.userData.S.jaw = 0;
  await say([
    [null, 'It didn’t touch her. It only breathed in. And something went out of Ada, like a light going off in an upstairs window.', { shot: [[2.4, 1.4, 1.5], [0.4, 0.9, 0.6]] }],
    ['wren', 'Give that BACK!', { face: ['wren', { angry: 0.8, happy: 0 }] }],
  ]);
  wa.face = null; const LW = [[2.2, 1.6, 4.0], [0.2, 0.7, 0.0]]; go('wren', -0.35, 1.6, 2, Math.PI);
  await castSpell(5, 'The last wolf', { shot: LW, onCorrect: (n, wd) => { w.userData.write(wd || 'give it back'); w.userData.S.flinch = 0.8; FX.rustle(3); }, onCast: (n, T, ok) => { if (ok) { w.userData.S.mode = 'idle'; tween(1.8, k => { w.scale.setScalar(1.15 * (1 - k * 0.98)); w.rotation.y += 0.1; w.position.y = k * 0.5; }).then(() => { w.visible = false; FX.poof(); }); } }, weak: m => `${m} words! It only has ink on its paws. Try for <b>5</b> in a row!` });
  music.cue('mystery'); ['wren', 'theo', 'mibs', 'nell'].forEach(k => look(P(k), P('ada'), 0.4)); look(P('ada'), wren, 0.4);
  await say([
    [null, 'The wolf unfolded, crease by crease, until it was only a sheet of paper. It drifted away under a shelf. Nothing came out of it. Whatever it had stolen, it had already passed along.', { shot: LW }],
    ['mibs', 'Ada? Are you all right?'],
    ['ada', 'I’m fine. I’m perfectly fine. I just want to check something.', { face: ['ada', { surprised: 0.3, happy: 0 }] }],
    [null, 'She picked up a book, and opened it, and looked. She turned it the other way up. She looked again.', { on: 'ada', do: () => { book('ada'); } }],
    ['ada', 'It’s just marks. It’s only little black marks. Wren, I can’t read it. I can’t read ANY of it.', { face: ['ada', { sad: 0.9, happy: 0 }] }],
  ]);
}

// ================================================================ 4. Read to Ada
async function sceneRead() {
  const Q = R.common;
  await card('The Starlight Common Room', 'Very late', async () => { music.cue('home'); enter('common'); S.quill.visible = false; seat(wren, Q.spots.wren, 0.5); await cast('ada', Q.spots.ada, { sit: 0.5 }); await cast('theo', Q.spots.theo, { sit: 0.5 }); await cast('mibs', Q.spots.mibs, { sit: 0.5 }); comma(0.3, -1.6, 0.6); shot('open', true); });
  const TWO = [[0, 1.75, -0.35], [0, 0.82, -2.9]], WS = [[-0.45, 1.2, -1.2], [-1.6, 0.95, -2.35]], AS = [[0.45, 1.2, -1.2], [1.6, 0.95, -2.35]];
  await say([
    [null, 'Nobody went to bed. Mibs made cocoa. Theo offered to lend Ada his toad, which he had never done for anybody.', { shot: 'open' }],
    ['ada', 'I learned to read when I was three. I read the cereal. I read the back of the bus. I don’t know who I am if I’m not READING something.', { shot: AS, face: ['ada', { sad: 0.8, happy: 0 }] }],
    ['theo', 'You’re Ada. You’re the one who knows what to do.', { shot: 'sofa' }],
    ['ada', 'I know what to do because I LOOKED IT UP, Theo.', { shot: AS }],
    ['mibs', 'It said “blank.” When I had to write down what happened for Professor Vale. I wrote that your page had gone blank.', { shot: 'sofa', face: ['mibs', { sad: 0.6, happy: 0 }] }],
    ['ada', '<i>Blank</i>. It’s from the old French for “white.” That’s all it means. Not empty. Just... white. Like snow. Like a page before anybody’s written on it.', { shot: AS, face: ['ada', { sad: 0.3, happy: 0 }] }],
    ['wren', 'You didn’t have to look that up.', { shot: WS, face: ['wren', { happy: 0.5 }] }],
    ['ada', 'No. I suppose I didn’t.', { shot: AS, face: ['ada', { surprised: 0.5, happy: 0.2 }] }],
    ['wren', 'It stole the READING. It didn’t steal what you’ve read. That’s all still in there. So budge up. It’s my turn. What do you want to hear?', { shot: WS, do: () => { S.held = book('wren'); } }],
    ['ada', 'The dictionary. Start at the beginning. Do the voices.', { shot: AS, face: ['ada', { happy: 0.3, sad: 0.2 }] }],
  ]);
  wa.face = null; await practice(12, 'Read to Ada', { onCorrect: n => { if (n % 3 === 0) sparkle(V3(1.5, 1.1, -2.2), '#ffe2a0', 12, 0.6); P('ada').userData.A.face = { happy: Math.min(0.7, n * 0.06), sad: Math.max(0, 0.6 - n * 0.06) }; FX.rustle(1); } }, TWO);
  await say([
    [null, 'Wren read to her. She read all the way through the A’s, with voices. She read until the fire was low, and Mibs was asleep, and Theo was asleep, and the toad was pretending to be.', { shot: 'open', do: () => { face('mibs', { relaxed: 1, happy: 0 }); face('theo', { relaxed: 1, happy: 0 }); P('theo').userData.A.tilt = 0.18; P('mibs').userData.A.tilt = -0.2; } }],
    [null, 'And somewhere in the B’s, a small voice joined in.', { shot: AS }],
    ['ada', '“' + B('Boondoggle') + '. Noun. Work that looks useful, and isn’t.”', { shot: AS }],
    ['wren', 'I haven’t read you that one yet.', { shot: WS, face: ['wren', { surprised: 0.7, happy: 0.4 }] }],
    ['ada', 'No. It’s the next one down. I can see it from here.', { shot: AS, face: ['ada', { surprised: 0.4, happy: 0.6 }] }],
    [null, 'They looked at each other. Then Ada took hold of the dictionary with both hands, and read the rest of the page out loud, very fast, without breathing.', { shot: AS, do: () => { if (S.held) S.held.book.visible = false; gesture('wren', null); book('ada'); sparkle(V3(1.5, 1.2, -2.2), '#ffd28a', 40, 1.4); FX.chime(900); setTimeout(() => FX.chime(1200), 200); } }],
    ['ada', 'It gave it BACK! No. It didn’t. YOU did. You read it into me.', { shot: AS, face: ['ada', { happy: 1 }] }],
    ['wren', 'So a thing that’s stolen can be GIVEN back. If somebody else still has it.', { shot: WS }],
    ['ada', 'That’s important. Somebody ought to write that down. No, don’t get up. I’LL do it.', { shot: AS }],
  ]);
}
C.begin([sceneQuiet, sceneGuard, sceneDragon, sceneRead], { cue: 'hall', start: ['lib', 'open'], next: 'Comma has found a hole in the floor.' });
