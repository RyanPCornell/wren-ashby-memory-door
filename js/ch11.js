// Chapter 11: Under Maple Street.
// The root goes all the way home. So does something else. A bakery, a vet, a librarian and a cat against the Blanks.
import { openChapter, B } from './chapter.js?v=1';
import { cellar, street } from './rooms2.js?v=1';
import { makeBlank, makeBaguette } from './blanks.js?v=1';
import * as TX from './tex.js?v=1';
import { makeMorphling, makeMoths, makeRedactor } from './folk.js?v=1';

const C = await openChapter({ id: 'ch11', loading: 'Digging a tunnel...', blurb: 'Wren is going home. She is not the only one.', rooms: () => ({ cellar: cellar(), street: street() }) });
const { THREE, V3, wait, wa, wren, R, S, FX, music, graft, cast, castAll, comma, pudding, stand, look, P, face, gesture, act, go, hop, on, say, sparkle, puff, add, dark, card, enter, place, shot, turnTo, tween, castSpell, practice } = C;
const K = R.cellar, T = R.street, MU = T.maple.userData, lampL = []; T.g.traverse(o => { if (o.isPointLight && Math.abs(o.position.y - 3.0) < 0.01) lampL.push([o, o.intensity]); }); lampL.sort((a, b) => a[0].position.x - b[0].position.x);
const lamps = k => lampL.forEach(([l, i], n) => { l.intensity = i * Math.max(0.04, Math.min(1, k * lampL.length - n)); });   // k: how many of the street lamps are lit, from the left
const W = -Math.PI / 2, E = Math.PI / 2;

// ================================================================ 1. The fastest way home
async function sceneRoot() {
  const GR = [[1.7, 1.6, 0.9], [0, 1.5, -3.6]], RD = [[-0.55, 1.5, -1.3], [0.55, 1.2, -2.7]];
  await card('The Root Cellar', 'Four minutes past sunrise', async () => { music.cue('battle'); enter('cellar'); K.veins(0.5); K.door.open(1); S.quill.visible = true; stand(wren, [0.1, 0, -0.8, Math.PI]); await castAll([['ada', [-0.6, 0, -0.5, Math.PI]], ['nell', [0.75, 0, -0.55, Math.PI]], ['theo', [-0.95, 0, 0.2, Math.PI]], ['mibs', [1.2, 0, 0.2, Math.PI]]]); await cast('radish', [0.55, 0, -2.75, 0]); comma(0.15, -0.1, Math.PI); shot('open', true); });
  await say([
    ['wren', 'It’s going to MAPLE STREET! How do we get there? The train takes all night!', { face: ['wren', { surprised: 0.7, sad: 0.3, happy: 0 }] }],
    ['radish', 'Then don’t take the train, dear. Take the ROOT. One end of it is here, and the other is under your street. It only wants to be asked properly.', { shot: RD, do: () => gesture('radish', 'raise') }],
    ['cordelia', 'WAIT!', { shot: [[0.6, 1.5, 1.6], [2.4, 1.1, 4.6]] }],
  ]);
  const cd = await cast('cordelia', [0, 0, 5.2, Math.PI]); shot([[1.6, 1.5, 1.2], [0.3, 0.95, 3.4]], true); await go('cordelia', 0.2, 1.1, 2.4, Math.PI);
  const a = add(makeMorphling('tele', 'prefix'), -1.5, 0, -2.3, 0.7, 'tele'), b = add(makeMorphling('port', 'root'), -2.1, 0, -2.0, 0.9, 'portm');
  await say([
    ['cordelia', 'You were going WITHOUT me. I have been standing in the dark, holding the end of a piece of string, for NINE HOURS.', { face: ['cordelia', { angry: 0.3, happy: 0.2 }] }],
    ['mibs', 'You could have let GO of it.', { do: () => look(P('mibs'), P('cordelia')) }],
    ['cordelia', 'I was ASKED to hold it.', { face: ['cordelia', { happy: 0.3 }] }],
    [null, 'Two of the morphlings had hopped up to see what the noise was about.', { shot: [[-0.5, 1.0, -1.1], [-1.8, 0.2, -2.2]], do: () => { a.userData.S.mode = b.userData.S.mode = 'hop'; FX.squeak(); } }],
  ]);
  await graft({ job: 'You need a word that means to <b>carry far away</b>.', parts: [['tele-', 'far off'], ['port', 'carry'], ['re-', 'back, again'], ['scope', 'see with']], answer: ['tele-', 'port'], makes: 'teleport', why: '<i>Tele-</i> is far off, and <i>port</i> is carry. Hold on to your hats. And your toads.', tries: { 're-+port': 'That would carry you BACK here. You haven’t left yet.', 'tele-+scope': 'You could see Maple Street beautifully. But you would still be standing in a cellar.' } });
  await say([
    ['radish', 'Everybody, hold hands! I’ll keep this end open. And Miss Ashby? If it gets dark in there, look for the ROOT of the thing.', { shot: RD, face: ['radish', { happy: 0.4, sad: 0.3 }] }],
    ['theo', 'Will it feel funny?', { face: ['theo', { surprised: 0.6, happy: 0 }] }],
    ['radish', 'Oh, HORRIBLE!', { shot: RD, face: ['radish', { happy: 1 }] }],
  ]);
  ['wren', 'ada', 'nell', 'theo', 'mibs', 'cordelia', 'comma'].forEach((id, i) => { const p = P(id); p.rotation.y = Math.PI; }); shot(GR, true); tween(2, k => K.veins(0.5 + k * 0.5)); FX.grow(); FX.rumble(2.4); await wait(0.9); FX.whoosh(1.4);
  for (const id of ['ada', 'nell', 'theo', 'mibs', 'cordelia', 'comma', 'wren']) { const p = P(id); sparkle(p.position.clone().add(V3(0, 0.8, 0)), '#ffd28a', 26, 1.4); p.visible = false; FX.pop(); await wait(0.16); } S.quill.visible = false; await wait(0.7);
}

// ================================================================ 2. Wolves on Maple Street
const wolves = []; function wolf(x, z, ry) { const w = add(makeBlank(), x, 0, z, ry, 'wolf' + wolves.length); w.scale.setScalar(1.1); w.userData.camD = 1.4; w.userData.eye = 0.7; wolves.push(w); return w; }
async function setStreet(l = 1) { enter('street'); S.quill.visible = true; wolves.length = 0; lamps(l); Object.values(T.doors).forEach(d => d.open && d.open(0)); MU.open(0); MU.light(0.35); }
const SMELL = ['good dog', 'sit', 'stay', 'bread', 'fetch', 'home', 'supper', 'biscuit', 'basket', 'walkies', 'paws', 'friend'];
async function sceneStreet() {
  let moths;
  await card('Maple Street', 'A quarter past three in the morning', async () => { music.cue('maple'); await setStreet(); for (const [id, at] of [['ada', [3.0, 0, 2.7, -0.2]], ['nell', [3.75, 0, 2.2, -0.5]], ['theo', [2.1, 0, 2.2, 0.2]], ['mibs', [1.6, 0, 2.9, 0.4]], ['cordelia', [4.3, 0, 2.9, -0.7]]]) await cast(id, at); stand(wren, [2.6, 0, 2.0, -0.1]); comma(2.4, 2.8, 0.2); shot('open', true); });
  const TREE = [[2.0, 1.7, 5.8], [3.0, 1.1, 1.4]];
  await say([
    [null, 'It had been morning at Quillmoor. On Maple Street, it was still the middle of the night. Quillmoor has never been able to agree with anywhere else about the time.', { shot: 'open' }],
    ['mibs', 'My ears have gone POP.', { shot: TREE }],
    ['wren', 'It’s so quiet. Is it always this quiet?', { face: ['wren', { surprised: 0.3, happy: 0 }] }],
    ['cordelia', 'So THIS is where you come from. It’s very... small. I like it. It’s like a street in a drawer.', { face: ['cordelia', { happy: 0.4 }] }],
  ]);
  const dad = await cast('dad', [-2.11, 0, 0.72, 0.5]); const bag = makeBaguette(); dad.userData.attach('rightHand', bag, V3(-0.07, -0.03, 0.04), new THREE.Quaternion().setFromEuler(new THREE.Euler(1.25, 0, 0))); dad.visible = false; shot([[-0.4, 1.7, 4.0], [-2.1, 1.2, 0.7]], true); FX.creak(); await tween(0.6, k => T.doors.bakery.open(k)); dad.visible = true; await go('dad', -0.9, 2.5, 1.2, 1.4);
  await say([
    ['dad', 'WREN?! It’s three in the morning! It’s TERM time! Where did you all COME from?', { face: ['dad', { surprised: 1, happy: 0.1 }], do: () => look(wren, P('dad')) }],
    ['wren', 'DAD! You’re all right! Why are you awake?', { face: ['wren', { happy: 0.9 }] }],
    ['dad', 'I’m a baker, pudding. This is LUNCHTIME. Who are all these children? Do they like ' + B('provolone') + '? I’ve just done a cheese loaf.', { face: ['dad', { happy: 0.8 }] }],
  ]);
  const mom = await cast('mom', [-2.11, 0, 0.8, 0.5]); go('mom', -1.5, 3.1, 1.3, 1.4); pudding(-1.2, 0, 3.75, 1.4);
  await say([
    ['mom', 'Pudding’s been shouting at the window for an hour. I thought it was the fox. Wren, sweetheart, what’s HAPPENED?', { face: ['mom', { surprised: 0.5, sad: 0.3, happy: 0 }] }],
    ['wren', 'There’s a door in the maple tree, and somebody stole Grandma’s best friend, and it’s coming HERE, and I need you to go inside and...', { face: ['wren', { sad: 0.5, surprised: 0.4, happy: 0 }] }],
    [null, 'Pudding growled. Pudding was a cat, and she had never growled in her life.', { shot: () => on('pudding', { d: 1.2, up: 0.5 }), do: () => FX.growl() }],
  ]);
  music.cue('battle'); for (const [x, z] of [[-9.6, 4.4], [-10.2, 5.8], [-10.6, 3.3], [-11.2, 5.0]]) { const w = wolf(x, z, E); w.userData.S.mode = 'walk'; tween(4.2, k => { w.position.x = x + k * 6.4; }).then(() => { w.userData.S.mode = 'idle'; }); } moths = add(makeMoths(26), 0, 0, 0); if (moths.userData.aim) moths.userData.aim.set(-4.6, 2.0, 4.6);
  shot([[-1.0, 1.5, 6.4], [-6.5, 0.7, 4.4]], true); FX.rustle(14, 0.12);
  await say([
    [null, 'They came up the middle of the road without a sound. It was a whole ' + B('cavalcade') + ' of paper wolves, with a cloud of white moths above them.', { shot: [[-1.0, 1.5, 6.4], [-6.5, 0.7, 4.4]] }],
    ['dad', 'Oh no you DON’T. Not my street. I’ve got a sourdough in!', { face: ['dad', { angry: 0.5, happy: 0.1 }], do: () => gesture('dad', 'raise') }],
  ]);
  // the line across the road
  const L = [['dad', 0.1, 3.5], ['mom', -0.1, 5.5], ['ada', 1.5, 3.2], ['theo', 1.6, 5.5], ['mibs', 1.2, 6.2], ['nell', 1.7, 4.0], ['cordelia', 1.5, 4.8]]; L.forEach(([id, x, z]) => go(id, x, z, 2.2, W)); go('comma', 0.5, 5.0, 2.2, W); go('pudding', 0.7, 3.6, 2.2, W); await go('wren', 0.3, 4.5, 2.2, W);
  const FIGHT = [[-0.9, 1.75, 8.3], [-2.0, 0.6, 4.3]], LINE = [[-2.3, 1.6, 4.3], [0.8, 0.95, 4.6]];
  await say([
    ['mom', 'They aren’t wicked, you know. Look at their tails. They’re just EMPTY. When did anybody last tell that one it was good?', { shot: LINE, face: ['mom', { sad: 0.4, happy: 0 }] }],
    ['cordelia', 'One doesn’t generally compliment a wolf.', { shot: LINE }],
    ['mom', 'Well, one should. Wren, give them some WORDS!', { shot: LINE, face: ['mom', { happy: 0.4, angry: 0.2 }] }],
  ]);
  await castSpell(5, 'Defend Maple Street', { shot: FIGHT, onCorrect: (n, wd) => { const w = wolves[n % 4]; w.userData.write(wd || SMELL[n % 12]); w.userData.S.glow = 0.2; tween(0.4, k => { w.position.x -= 0.012 * (1 - k); }); FX.rustle(4); }, onCast: (n, T2, ok) => { if (ok) wolves.forEach((w, i) => { for (let k = 0; k < 4; k++) w.userData.write(SMELL[(i * 3 + k) % 12]); w.userData.S.glow = 0.7; w.userData.S.flinch = 1; }); if (ok && moths.userData.aim) moths.userData.aim.set(-6, 9, 2); }, weak: m => `${m} words! They stop, and put their heads on one side. Try for <b>5</b> in a row!` });
  music.cue('maple');
  await say([
    ['mom', 'There. Now then. SIT.', { shot: LINE, do: () => gesture('mom', 'raise'), face: ['mom', { happy: 0.6 }] }],
    [null, 'All four of the wolves sat. They had words all over them, right down to the toes, and their paper tails went swish, swish, swish on the road.', { shot: FIGHT, do: () => { wolves.forEach(w => { w.rotation.y = E; const r = w; tween(0.6, k => { r.rotation.x = -0.32 * k; r.position.y = -0.02 * k; }); }); FX.rustle(8); } }],
    ['dad', 'Love, we are not keeping FOUR.', { shot: LINE, face: ['dad', { happy: 0.5, surprised: 0.3 }] }],
    ['mom', 'We’ll see.', { shot: LINE, face: ['mom', { happy: 0.9 }] }],
    [null, 'And then, down at the far end of Maple Street, a lamp went out.', { shot: 'road', do: () => { lamps(0.75); FX.snap(); music.cue('unspeller'); } }],
  ]);
}

// ================================================================ 3. Everybody up!
async function sceneMaple() {
  let red;
  await dark(async () => {
    music.cue('unspeller'); await setStreet(0.5); for (const [id, at] of [['dad', [0.1, 0, 3.4, W]], ['mom', [-0.1, 0, 5.5, W]], ['ada', [1.5, 0, 3.2, W]], ['theo', [1.6, 0, 5.5, W]], ['mibs', [1.2, 0, 6.2, W]], ['nell', [1.7, 0, 4.0, W]], ['cordelia', [1.5, 0, 4.8, W]]]) await cast(id, at); const bag = makeBaguette(); P('dad').userData.attach('rightHand', bag, V3(-0.07, -0.03, 0.04), new THREE.Quaternion().setFromEuler(new THREE.Euler(1.25, 0, 0))); stand(wren, [0.3, 0, 4.5, W]); comma(0.5, 5.0, W); pudding(0.7, 0, 3.0, W);
    for (const [x, z] of [[-1.7, 3.2], [-1.9, 6.4]]) { const w = wolf(x, z, W); for (const s of SMELL.slice(0, 8)) w.userData.write(s); w.userData.S.glow = 0.4; } red = add(makeRedactor(), -11, 0, 4.6, E, 'redactor'); red.scale.setScalar(1.25); red.userData.S.mode = 'glide'; shot([[2.8, 1.9, 6.6], [-6, 1.6, 4.4]], true); }, 0.3);
  tween(6, k => { red.position.x = -11 + k * 5.2; }).then(() => { red.userData.S.mode = 'idle'; red.userData.S.reach = 1; });
  // what it has been gathering: little white lights out of the houses on both sides of the road
  const lights = () => { for (let k = 0; k < 7; k++) setTimeout(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.glowSprite('rgba(255,255,255,1)', 'rgba(200,220,255,0.6)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(0.4); add(s, 0, 0, 0); const a = V3(k % 2 ? -9.0 - k * 0.2 : -4.6 - k * 0.3, 0.2, k % 2 ? 0.7 : 8.6); tween(2.2, (q, r) => { const b = red.position; s.position.set(a.x + (b.x + 0.7 - a.x) * r, a.y + (1.3 - a.y) * r, a.z + (b.z - a.z) * r); s.material.opacity = q > 0.85 ? (1 - q) / 0.15 : 1; }).then(() => { s.visible = false; FX.steal(); }); }, k * 500); };
  const FAR = [[-0.9, 1.35, 5.6], [-6.2, 1.5, 4.5]], LINE = [[-2.6, 1.7, 4.7], [0.9, 0.95, 4.5]];
  await say([
    [null, 'It had come itself this time. It was as tall as the lamps. And at each house that it went by, a little white light slid out from under the front door, and into its hand.', { shot: FAR, do: lights }],
    ['nell', 'It’s taking their memories while they’re ASLEEP. All of them. The whole street.', { shot: () => on('nell', { d: 1.1 }), face: ['nell', { surprised: 0.8, sad: 0.5, happy: 0 }] }],
    ['wren', 'Then let’s wake them UP!', { face: ['wren', { angry: 0.5, happy: 0.2 }] }],
    ['dad', 'At last! Something I can DO! My whole family says that my singing could wake the dead!', { face: ['dad', { happy: 1 }] }],
    ['mom', 'It’s true. It once woke the Deads, at number nine. They were very cross.', { shot: LINE, face: ['mom', { happy: 0.7 }] }],
  ]);
  const inn = []; const bring = (id, as, at, x, z) => { inn.push((async () => { await cast(id, at, { as }); await go(as, x, z, 1.6, W); })()); };
  await practice(10, 'Wake the neighbors', { onCorrect: n => { lamps(0.5 + n * 0.06); FX.bell(); red.userData.S.flare = 1; if (n === 2) bring('librarian', 'librarian', [9.6, 0, 2.2, W], 3.0, 3.5); if (n === 4) bring('priya', 'priya', [10.2, 0, 5.2, W], 2.9, 4.6); if (n === 6) bring('kid-b', 'gus', [10.4, 0, 6.0, W], 2.8, 5.6); } }, LINE);
  await Promise.all(inn); lamps(1); music.cue('battle');
  await say([
    [null, 'Up and down Maple Street, the lamps came back on. Windows opened. People came out into the road and wanted to know what in the world was going on. A ' + B('Dalmatian') + ' at number nine began to bark, and didn’t stop.', { shot: 'wide', do: () => { FX.growl(); } }],
    ['priya', 'Is that WREN? Is that a GIANT?', { face: ['priya', { surprised: 1, happy: 0.1 }] }],
    ['librarian', 'It is somebody taking things without a library card. I don’t care for it at ALL.', { face: ['librarian', { angry: 0.4, happy: 0 }] }],
    [null, 'Then Mrs. Okafor-Lind said something else. It was pure ' + B('billingsgate') + '. Nobody had known that librarians knew words like that. The tall shape actually took a step back.', { shot: FAR, do: () => { red.userData.S.mode = 'glide'; tween(0.8, k => { red.position.x = -5.8 - k * 0.8; }).then(() => { red.userData.S.mode = 'idle'; }); FX.crunch(); } }],
    ['dad', 'You heard the lady, you ' + B('no-goodnik') + '! Clear off! Everybody, tell it something you REMEMBER! It can’t steal a thing while you’re busy telling it!', { face: ['dad', { angry: 0.3, happy: 0.6 }], do: () => gesture('dad', 'raise') }],
    ['librarian', 'Every due date since 1987!', { do: () => gesture('librarian', 'raise') }],
    ['gus', 'My hamster’s middle name!'],
    ['mom', 'The day Wren was born! It was raining, and he cried more than she did! Wren, GO! We’ve got the street!', { face: ['mom', { happy: 0.6, sad: 0.3 }], shot: () => { P('mom').rotation.y = C.toward(P('mom'), wren); return on('mom', { d: 1.3 }); } }],
  ]);
  // to the tree
  for (const [id, x, z, ry] of [['ada', 2.5, 1.35, 2.7], ['nell', 4.1, 1.3, Math.PI + 0.3], ['theo', 2.0, 2.2, 2.5], ['mibs', 4.7, 2.0, -2.5]]) go(id, x, z, 2.4, ry); go('comma', 3.0, 1.0, 2.4, Math.PI); shot('tree', false, 1.4); await go('wren', 3.4, 0.9, 2.4, Math.PI); tween(1.2, k => MU.light(0.35 + k * 0.3));
  const DR = [[2.5, 1.5, 2.9], [3.4, 1.2, -1.9]], KD = [[3.4, 1.5, -1.0], [3.3, 0.9, 1.3]];
  await say([
    [null, 'There was the maple. There was the little round-topped door, with the light behind it, exactly as the root had shown her. And exactly as before, it was shut.', { shot: DR }],
    ['mibs', 'Why would anybody put a library inside a TREE?', { shot: KD }],
    ['ada', 'It’s in the WORD! <i>Library!</i> It comes from the Latin, <i>liber</i>. It means “book.” But before that, it meant the inside of the BARK! It’s what they used to write on!', { shot: KD, face: ['ada', { surprised: 0.6, happy: 0.9 }] }],
    ['wren', 'So a library was ALWAYS inside a tree.', { shot: KD, face: ['wren', { happy: 0.8, surprised: 0.3 }] }],
    [null, 'She put her hand flat on the bark. Somewhere deep down, something very old turned over, and listened.', { shot: DR, do: () => { gesture('wren', 'raise', 2.5); FX.rumble(1.4); } }],
  ]);
  wa.face = null; await castSpell(6, 'Open the maple', { shot: DR, onCorrect: n => { MU.light(0.65 + n * 0.06); MU.open(n * 0.04); FX.creak(); }, onCast: (n, T2, ok) => { if (ok) { MU.light(1); tween(1.4, k => MU.open(0.24 + k * 0.76)); FX.grow(); } }, weak: m => `${m} words! The door shivers, and a leaf falls on your nose. Try for <b>6</b> in a row!` });
  MU.open(1); MU.light(1); music.cue('memory');
  await say([
    [null, 'The door swung open. A smell came out of it, of old paper, and apples, and rain.', { shot: DR }],
    ['cordelia', 'Go ON! I’ll manage this lot! YOU, sir, on the end! Stand up STRAIGHT!', { shot: () => { P('cordelia').rotation.y = 0.6; return on('cordelia', { d: 1.15 }); }, do: () => gesture('cordelia', 'raise'), face: ['cordelia', { happy: 0.5, angry: 0.2 }] }],
    ['dad', 'Be home for breakfast!', { shot: () => { P('dad').rotation.y = C.toward(P('dad'), V3(3.4, 0, 2.4)); return on('dad', { d: 1.3 }); }, face: ['dad', { happy: 0.6, sad: 0.4 }] }],
    [null, 'Wren looked back once. The whole of Maple Street was standing in the road in the middle of the night, shouting out birthdays. She thought that it was the bravest thing she had ever seen.', { shot: 'wide', do: () => turnTo(wren, -0.6, 0.5) }],
  ]);
  shot(DR, true); for (const [id, d] of [['wren', 0], ['comma', 250], ['nell', 600], ['ada', 1100], ['theo', 1600], ['mibs', 2100]]) setTimeout(async () => { await go(id, 3.4, -1.1, 1.8, Math.PI); const p = P(id); await tween(0.4, k => { p.position.z = -1.1 - k * 0.9; }); p.visible = false; if (id === 'wren') S.quill.visible = false; }, d);
  await wait(4.6);
  await say([[null, 'The little door began to close behind them. And just before it shut, one thin black line slid across the grass, and underneath it.', { shot: [[2.9, 0.9, 1.4], [3.4, 0.5, -1.8]], do: () => { tween(2.2, k => MU.open(1 - k)); const b = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.02, 0.07), new THREE.MeshBasicMaterial({ color: '#050408' })); add(b, 1.6, 0.03, 1.6, 0.9); tween(2.0, k => { b.position.set(1.6 + k * 1.8, 0.03, 1.6 - k * 3.6); b.rotation.y = 0.9 + k * 0.65; }).then(() => { b.visible = false; FX.bar(); }); FX.eerie(); } }]]);
}
C.begin([sceneRoot, sceneStreet, sceneMaple], { cue: 'maple', start: ['street', 'open'], next: 'Three rings, one price, and a name.' });
