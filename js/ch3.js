// Chapter 3: The Root Cellar.
// Wordroots, taught underground by a professor with mud to the elbows. Word parts grow in a trough, two of them hold
// hands at exactly the wrong moment, and something black is climbing the great root.
import { openChapter, B } from './chapter.js?v=1';
import { cellar, street } from './rooms2.js?v=1';
import { makeMorphling, barMesh, prop } from './folk.js?v=1';

const C = await openChapter({ id: 'ch3', loading: 'Digging...', blurb: 'Every word grows from somewhere. Bring boots.', rooms: () => ({ cellar: cellar(), street: street() }) });
const { THREE, V3, wait, wa, wren, R, S, FX, music, graft, cast, castAll, comma, stand, seat, look, P, face, gesture, hop, go, on, say, sparkle, puff, add, dark, card, enter, place, shot, turnTo, tween, castSpell, practice } = C;
const K = R.cellar, TOP = K.seatTop, M = {};
const TR = [[0.55, 1.25, -0.35], [0, 0.6, -1.75]], GREAT = [[1.5, 1.9, -0.6], [-0.1, 2.3, -4.2]];
async function classroom() { for (const k of ['theo', 'mibs', 'ada', 'cordelia', 'nell']) await cast(k, K.seats[k], { sit: TOP }); seat(wren, K.seats.wren, TOP); await cast('radish', K.spots.radish); comma(2.4, 0.9, 2.6); }
function sprout(text, kind, x) { const m = makeMorphling(text, kind); add(m, x, 0.39, -1.75, 0, text.replace('-', '')); m.scale.setScalar(0.01); M[text] = m; m.userData.S.mode = 'cheer'; FX.pop(); sparkle(V3(x, 0.6, -1.7), '#b8f0a0', 12, 0.8); tween(0.6, k => m.scale.setScalar(0.01 + 1.14 * k)).then(() => { m.userData.S.mode = 'idle'; }); return m; }

// ================================================================ 1. Water the words
async function sceneClass() {
  await card('Wordroots', 'Down past the kitchens, and then down again', async () => { music.cue('hall'); enter('cellar'); K.veins(0); K.board.set('WORDROOTS'); K.door.open(0); S.quill.visible = false; await classroom(); shot('open', true); });
  await say([
    [null, 'The Root Cellar was the deepest classroom in Quillmoor. It smelled of rain and turnips, and the whole of one wall was a root as thick as a bus.', { shot: 'open' }],
    ['radish', 'Good morning, good morning! Boots on? Sleeves up? Lovely. Now, who can tell me where words come from?'],
    ['ada', 'The dictionary.', { do: () => gesture('ada', 'raise') }],
    ['radish', 'That’s where they LIVE, dear. Where do they come FROM?'],
    ['theo', 'Is it... the ground?'],
    ['radish', 'It’s the ground! Every word has a root, and you can dig it up and look. Take ' + B('rhizome') + ', from the Greek for “root.” Or take “nice.” Do you know what <i>nice</i> used to mean?', { do: () => gesture('radish', 'clap') }],
    ['mibs', 'Nice?'],
    ['radish', 'FOOLISH! It comes from the Latin for “ignorant.” Seven hundred years ago, if somebody called you nice, you threw a turnip at them.', { face: ['radish', { happy: 1 }] }],
    ['cordelia', 'I shall have to go back through some of my old birthday cards.', { face: ['cordelia', { surprised: 0.6, happy: 0 }] }],
    ['radish', 'And here’s my favorite. <i>Glamour</i>. It used to mean a magic spell. And it’s the very same word as <i>grammar</i>, with one letter changed, because people thought that anyone who knew that much about words must be doing magic.'],
    ['ada', 'Grammar is MAGIC. I have been saying this for YEARS.', { face: ['ada', { happy: 1 }], do: () => gesture('ada', 'clap') }],
    ['radish', 'Quite right! Now, this trough is full of seeds. Not whole words. The ' + B('rudiments') + '! The little bits that words are made of. They like being spelled to. Off you go, and don’t be stingy.', { shot: TR }],
  ]);
  const LIST = [['un-', 'prefix', -1.05], ['able', 'suffix', -0.7], ['port', 'root', -0.35], ['re-', 'prefix', 0.02], ['micro-', 'prefix', 0.38], ['scope', 'root', 0.74], ['-ful', 'suffix', 1.08]];
  let k = 0; await practice(10, 'Water the words', { onCorrect: n => { if (k < LIST.length && n % 10 !== 0) { sprout(...LIST[k]); k++; } FX.grow(); } }, TR);
  while (k < LIST.length) { sprout(...LIST[k]); k++; await wait(0.2); } await wait(0.8);
  await say([
    [null, 'Pop. Pop. Pop. Up they came, round and furry and blinking, with bits of earth on their heads.', { shot: TR }],
    ['mibs', 'They’re SO CUTE! Can we keep them? Can I keep ALL of them?', { do: () => gesture('mibs', 'clap') }],
    ['radish', 'Morphlings! Each one is a piece of a word, and each piece means something. The ones with pointy hats go at the front. The ones with leaves are roots. The ones with tails go at the end. On their own, they’re harmless.'],
    ['theo', 'What about when they’re NOT on their own?'],
    [null, 'Down at the end of the trough, Un looked at Able. Able looked at Un. And, rather shyly, they held hands.', { shot: [[-0.45, 0.95, -0.75], [-0.88, 0.6, -1.75]], do: () => { tween(0.8, kk => { M['un-'].position.x = -1.05 + kk * 0.06; M.able.position.x = -0.7 - kk * 0.06; }); M['un-'].userData.S.mode = M.able.userData.S.mode = 'hop'; FX.giggle(); } }],
  ]);
  FX.bong(); puff(V3(-0.88, 0.7, -1.7), '#c8a8ff', 10, 0.3); P('theo').userData.A.act = null; const A = P('theo').userData.A; A.look = 0; A.tilt = 0;
  await say([
    ['theo', 'That’s sweet. I’ll just... Huh. I can’t stand up.', { face: ['theo', { surprised: 0.6, happy: 0 }] }],
    ['theo', 'I can’t lift my arms. I can’t do ANYTHING. What’s happening?', { face: ['theo', { surprised: 1, happy: 0 }] }],
    ['ada', 'Un and Able. UNABLE! They’ve made you UNABLE!'],
    ['reginald', 'Croak.', { shot: () => on('theo', { d: 1.0, up: 0.28 }), do: () => FX.croak() }],
    ['theo', 'Reginald says this is the worst lesson he’s ever been to.'],
  ]);
}

// ================================================================ 2. Grafting, and the thing on the root
async function sceneGraft() {
  await card('Grafting', 'Nobody panic', async () => { music.cue('hall'); enter('cellar'); K.veins(0); K.board.set('GRAFTING'); S.quill.visible = true; await classroom(); for (const [t, kd, x] of [['un-', 'prefix', -0.99], ['able', 'suffix', -0.76], ['port', 'root', -0.35], ['re-', 'prefix', 0.02], ['micro-', 'prefix', 0.38], ['scope', 'root', 0.74], ['-ful', 'suffix', 1.08]]) { const m = makeMorphling(t, kd); m.scale.setScalar(1.15); M[t] = m; add(m, x, 0.39, -1.75, 0, t.replace('-', '')); } shot('front', true); });
  await say([
    ['radish', 'Don’t pull! Never pull a word apart. You’ll only get letters everywhere. Give Able somebody NICER to hold hands with.'],
    ['mibs', 'Nicer, or more foolish?'],
    ['radish', 'Both, if possible. It’s called grafting. Gardeners do it with apple trees. You take two pieces that grew in different places, and you join them, and they grow into something new. Miss Ashby, would you like to try?', { do: () => look(P('radish'), wren) }],
  ]);
  await graft({ job: 'Theo can’t move by himself. Build a word that means he <b>can be carried</b>.', parts: [['port', 'carry'], ['able', 'can be'], ['micro-', 'small'], ['-ful', 'full of']], answer: ['port', 'able'], makes: 'portable', why: '<i>Port</i> is to carry, and <i>-able</i> means it can be done. A portable thing is a thing that can be carried. Such as a radio, or a Theo.', tries: { 'micro-+able': 'Small... can be? The twigs look at each other and shrug.', 'port+-ful': 'Full of carrying? That’s a very tired donkey.' } });
  const th = P('theo'), y0 = th.position.y, hands = () => { M.port.userData.S.mode = M.able.userData.S.mode = 'hop'; }; hands(); shot([[0.9, 1.6, -1.9], [-1.4, 0.95, 0.7]], true); FX.grow(); tween(1.2, k => { M.able.position.x = -0.76 + k * 0.2; }); sparkle(V3(-1.8, 1.0, 0.7), '#b8f0a0', 24);
  await tween(1.6, k => { th.position.y = y0 + k * 0.55; th.rotation.z = Math.sin(k * 8) * 0.06; });
  await say([
    [null, 'Theo rose gently off his stool, with his legs still crossed, and hung there like a balloon at somebody else’s party.', { shot: [[0.9, 1.6, -1.9], [-1.4, 1.05, 0.7]] }],
    ['theo', 'This isn’t better! I’m PORTABLE! I don’t want to be portable!', { face: ['theo', { surprised: 1, happy: 0 }] }],
    ['cordelia', 'I think it’s an improvement. One could take him anywhere.', { face: ['cordelia', { happy: 0.5 }] }],
    ['radish', 'Beautiful work, Miss Ashby! That’s a ' + B('polysyllabic') + ' graft, on your first day! It’ll wear off in a moment.', { do: () => gesture('radish', 'clap') }],
  ]);
  await tween(0.5, k => { th.position.y = y0 + 0.55 * (1 - k * k); }); th.rotation.z = 0; FX.bonk(); M.port.userData.S.mode = M.able.userData.S.mode = 'idle';
  await say([
    ['theo', 'Ow.'],
    [null, 'Wren was laughing. Then she saw that Professor Radish wasn’t. She had turned round, and she was looking at the great root. Her hand had gone up to her hat, and it was shaking.', { shot: 'great', do: () => { turnTo(P('radish'), Math.PI, 0.6); } }],
    ['radish', 'Oh no. Not here. Not already.', { keep: true }],
    ['wren', 'What is it? I can’t see anything.'],
    ['ada', 'It’s too small. There’s a speck. If only we had something to look at tiny things with!'],
  ]);
  await graft({ job: 'There’s a speck on the great root. Build something for <b>looking at small things</b>.', parts: [['micro-', 'small'], ['scope', 'look at'], ['re-', 'again'], ['able', 'can be']], answer: ['micro-', 'scope'], makes: 'microscope', why: '<i>Micro-</i> is small, and <i>-scope</i> is for looking. A telescope looks far. A microscope looks small.', tries: { 're-+scope': 'Look AGAIN? You’d still see a speck. Just twice.' } });
  const ms = new THREE.Group(), br = new THREE.MeshStandardMaterial({ color: '#d8a848', metalness: 0.9, roughness: 0.3 }); { const c = (r, h, x, y, z, rx = 0) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), br); m.position.set(x, y, z); m.rotation.x = rx; ms.add(m); return m; }; c(0.12, 0.03, 0, 0.015, 0); c(0.015, 0.3, 0, 0.16, -0.08); c(0.06, 0.015, 0, 0.1, 0.02); c(0.03, 0.22, 0, 0.27, 0.03, 0.3); c(0.04, 0.05, 0, 0.39, 0.07, 0.3); }
  add(ms, 1.81, 0.75, -0.12, Math.PI, 'scopeThing'); FX.pop(); sparkle(V3(1.81, 1.0, -0.1), '#ffe2a0', 20, 0.8); gesture('wren', 'raise', 0.8);
  await say([
    [null, 'A small brass microscope popped up on the bench, between the flowerpots. Ada had her eye to it before it had stopped wobbling.', { shot: [[1.5, 1.35, -1.1], [1.75, 0.95, 0.2]] }],
    ['ada', 'It’s a line. A tiny black line. It’s like when you cross out a word you don’t want. And it’s GROWING.', { face: ['ada', { surprised: 0.9, happy: 0 }] }],
  ]);
  music.cue('battle'); const bars = []; shot(GREAT, true); for (let k = 0; k < 4; k++) { const b = barMesh(1.5 - k * 0.1, 0.16, 0.14); add(b, -0.05 + (k % 2 ? 0.12 : -0.1), 1.1 + k * 0.52, -3.62 - k * 0.04, 0, 'rb' + k); b.rotation.z = (k % 2 ? 0.1 : -0.08); bars.push(b); FX.bar(); FX.bang(); tween(0.4, kk => b.scale.set(0.02 + 0.98 * kk, 1, 1)); await wait(0.5); }
  Object.values(M).forEach(m => { m.userData.S.mode = 'hop'; });
  await say([
    [null, 'BANG. BANG. BANG. Black bars slammed across the great root, one above another, climbing for the ceiling. The morphlings squeaked and dived into the earth.', { shot: GREAT, do: () => { FX.squeak(); Object.values(M).forEach((m, i) => tween(0.5 + i * 0.07, k => { m.position.y = 0.39 - k * 0.55; }).then(() => { m.visible = false; })); } }],
    ['radish', 'If it crosses out the root, we lose every word that ever grew from it! Spell, all of you! ' + B('Tenaciously') + '!', { on: 'radish', do: () => { P('radish').rotation.y = 0; } }],
    ['wren', 'Wake up, root! WAKE UP!', { face: ['wren', { angry: 0.4, happy: 0.1 }] }],
  ]);
  wa.face = null; const G2 = [[1.6, 1.8, 0.3], [0, 1.9, -4.2]];
  await castSpell(5, 'Wake the great root', { shot: G2, onCorrect: n => { K.veins(Math.min(1, n * 0.2)); FX.grow(); const b = bars[(n - 1) % 4]; b.rotation.z += 0.05; b.position.x += 0.04; }, onCast: (n, T, ok) => { if (ok) { tween(1.6, k => K.veins(0.3 + k * 0.7)); bars.forEach((b, i) => tween(0.9 + i * 0.12, k => { b.position.x += (i % 2 ? 0.05 : -0.05); b.position.y -= k * 0.05; b.rotation.z += 0.04; b.scale.setScalar(1 - k * 0.98); }).then(() => { FX.crunch(); puff(b.position, '#ffc46a', 8, 0.3); b.visible = false; })); } }, weak: m => `${m} words! The root stirs. Try for <b>5</b> in a row!` });
  K.veins(1); music.cue('mystery'); P('radish').rotation.y = 0;
  await say([
    [null, 'Golden light ran up the root like sap in spring. The black bars cracked, and crumbled, and were gone.', { shot: GREAT }],
    ['mibs', 'WE SAVED A TREE! From the BOTTOM!', { do: () => gesture('mibs', 'raise') }],
    ['radish', 'Class dismissed. Well done. Don’t touch that root. Don’t come down here at night. And, er... ten marks to everybody. Off you go.', { face: ['radish', { sad: 0.4, happy: 0 }] }],
    ['ada', 'She wasn’t surprised. Did you hear what she said? “Not ALREADY.” She KNEW it was coming.', { face: ['ada', { angry: 0.2, happy: 0 }] }],
  ]);
}

// ================================================================ 3. Where the roots go
async function sceneNight() {
  const bars = []; let sack;
  await card('After Supper', 'Exactly where they were told not to be', async () => { music.cue('mystery'); enter('cellar'); K.veins(0.35); K.board.set(''); K.door.open(0); S.quill.visible = true; stand(wren, [0.5, 0, 3.0, Math.PI]); await castAll([['ada', [1.15, 0, 3.3, Math.PI]], ['theo', [-0.2, 0, 3.4, Math.PI]], ['mibs', [-0.85, 0, 3.1, Math.PI]], ['nell', [1.8, 0, 2.9, Math.PI + 0.2]]]); comma(0.2, 2.5, Math.PI); for (const [x, z] of [[0.35, -2.5], [0.6, -2.1], [0.95, -1.7], [1.1, -1.2]]) { const s = prop.puddle('#2e1c10', 0.1); s.scale.x = 0.5; add(s, x, 0.012, z); } await cast('radish', [2.15, 0, -2.75, -0.35]); sack = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 14), new THREE.MeshStandardMaterial({ color: '#8a6a44', roughness: 1 })); sack.scale.set(1, 1.15, 0.9); add(sack, 2.6, 0.27, -2.35); shot([[-0.6, 1.5, 4.1], [0.9, 0.9, -1.2]], true); });
  const HIDE = [[0.5, 1.15, 1.35], [0.4, 0.85, 3.2]];
  ['wren', 'ada', 'theo', 'mibs', 'nell'].forEach(k => { (k === 'wren' ? wa : P(k).userData.A).act = 'Crouch_Idle_Loop'; });
  await say([
    [null, 'There were muddy bootprints on the floor. At the far end, beside the great root, somebody in a straw hat was tying up a sack.', { shot: [[-0.6, 1.5, 4.1], [0.9, 0.9, -1.2]] }],
    ['radish', 'Not tonight. Please, not tonight. I only need a little more time.', { shot: [[0.9, 1.35, -0.8], [2.1, 1.1, -2.75]] }],
    ['ada', 'A sack! What’s in the SACK?', { shot: HIDE }],
    ['theo', 'Words. Stolen words. It’s got to be.', { shot: HIDE, do: () => FX.croak() }],
  ]);
  shot([[0.9, 1.35, -0.8], [2.1, 1.0, -2.75]], true); P('radish').userData.A.act = null; FX.rumble(1.5); const rr = P('radish'); await tween(1.6, k => { rr.position.y = -1.9 * k; sack.position.y = 0.27 - 1.2 * Math.max(0, k * 2 - 1); rr.rotation.y = -0.35 + k * 6.28; }); rr.visible = sack.visible = false; const mh = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 10, 0, 7, 0, 1.2), new THREE.MeshStandardMaterial({ color: '#5a3c28', roughness: 1 })); mh.scale.y = 0.5; add(mh, 2.2, -0.12, -2.75); FX.pop();
  ['wren', 'ada', 'theo', 'mibs', 'nell'].forEach(k => { (k === 'wren' ? wa : P(k).userData.A).act = null; });
  await say([
    [null, 'She sank into the floor like a carrot going backwards, sack and all, and the earth closed over her hat.', { shot: [[1.2, 1.35, -1.0], [2.15, 0.35, -2.75]] }],
    ['mibs', 'I want to learn THAT.', { face: ['mibs', { surprised: 0.5, happy: 0.7 }] }],
    ['ada', 'Mud on the floor. A sack of something. And a Blank attack at the beginning of term. I don’t want it to be her. But it’s always the new one.'],
    ['nell', 'You could ask the root.', { on: 'nell' }],
    ['wren', 'What?'],
    ['nell', 'It’s been here longer than anybody. It goes all the way down, and then all the way OUT. Put your hand on it and spell. It’ll show you where it goes. It’s a bit of a show-off.', { do: () => gesture('nell', 'wave2') }],
  ]);
  shot('great', false, 1.6); go('nell', 0.65, -1.15, 1.6, Math.PI); go('ada', -0.65, -1.1, 1.6, Math.PI); await go('wren', 0.05, -1.15, 1.6, Math.PI); gesture('wren', 'raise', 1.5);
  await practice(9, 'Root and branch', { onCorrect: n => { K.veins(0.35 + n * 0.07); FX.grow(); } }, 'great');
  K.veins(1); sparkle(V3(0, 1.6, -3.5), '#ffd28a', 50, 2);
  await say([[null, 'The root grew warm. And then, all at once, Wren wasn’t looking at the cellar any more. She was looking along the inside of the root, faster and faster, under the lake, under the hills, under a hundred miles of fields...', { shot: GREAT }]]);
  await dark(async () => { music.cue('memory'); enter('street'); wren.visible = false; S.quill.visible = false; ['ada', 'theo', 'mibs', 'nell', 'comma', 'radish'].forEach(k => { if (P(k)) P(k).visible = false; }); R.street.maple.userData.open(0); R.street.maple.userData.light(0.2); shot([[0.9, 1.2, 6.0], [3.4, 1.9, -1.9]], true); });
  shot([[2.6, 1.5, 2.2], [3.4, 1.6, -1.9]], false, 4); tween(3, k => R.street.maple.userData.light(0.2 + k * 0.8));
  await say([
    [null, 'There was a street. There was a bakery, with a striped awning. And there was an old, old maple tree. In the trunk of it, shut tight, was a little round-topped door, with light behind it.', { shot: [[2.6, 1.5, 2.2], [3.4, 1.6, -1.9]], cut: false }],
    ['wren', 'That’s MY street. That’s the maple by the LIBRARY! It hasn’t GOT a door!', { keep: true }],
  ]);
  await dark(async () => { music.cue('mystery'); enter('cellar'); K.veins(0.35); S.quill.visible = true; wren.visible = true; stand(wren, [0.05, 0, -1.15, 0]); for (const [k, at] of [['ada', [-0.65, 0, -0.85, 0.6]], ['nell', [0.8, 0, -0.7, -0.6]], ['theo', [-0.45, 0, 0.0, Math.PI]], ['mibs', [0.5, 0, 0.0, Math.PI]], ['comma', [0.1, 0, -0.55, Math.PI]]]) { const p = P(k); p.visible = true; p.position.set(at[0], 0, at[2]); p.rotation.y = at[3]; } shot([[1.4, 1.5, 0.9], [0, 0.9, -1.0]], true); });
  await say([
    ['wren', 'The root goes to Maple Street. It goes to my HOUSE.', { face: ['wren', { surprised: 0.8, happy: 0 }] }],
    ['ada', 'A hundred miles away? Why would Quillmoor have a root under your house?'],
    ['mibs', 'Maybe your house is secretly a castle.'],
    ['wren', 'It’s secretly damp. Somebody planted that tree. Somebody planted it there on purpose, and...'],
    [null, 'She stopped. There was a small girl with plaits standing next to her, and her eyes were very bright.', { on: 'nell', face: ['nell', { sad: 0.7, happy: 0 }] }],
    ['nell', 'It’s a lovely tree. I used to eat my lunch under it.', { on: 'nell' }],
    ['wren', 'I’m sorry. Who are you?'],
    ['nell', 'I’m Nell. We’ve met.', { on: 'nell', face: ['nell', { sad: 0.4, happy: 0.3 }] }],
  ]);
}
C.begin([sceneClass, sceneGraft, sceneNight], { cue: 'hall', start: ['cellar', 'open'], next: 'Saturday. Something has gone wrong with the flowers.' });
