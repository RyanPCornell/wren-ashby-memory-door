// The Ending: Founders' Day.
// The photograph is whole, there's a fourth chair at the table, and somebody has a wobbly tooth. Then the lake goes out.
import { openChapter, B } from './chapter.js?v=1';
import { openHall, onBench, onChair } from './hallkit.js?v=1';
import { kitchenRoom } from './rooms.js?v=1';
import { makePhoto, makeBlank } from './blanks.js?v=1';
import { shore, makeKingfisher } from './rooms9.js?v=1';
import { seatOn } from './seat.js?v=1';

const C = await openChapter({ id: 'ending', loading: 'Laying an extra place...', blurb: 'Toast, trumpets, and the good cups.', setup: async E => { const H = await openHall(E, { empty: [['star', -1, 4.4, 11], ['star', 1, 4.4, 11]] }); return { H, keepFog: true, opts: { stage: H.hall } }; }, rooms: (E, x) => ({ hall: x.H.room, kitchen: kitchenRoom(), shore: shore() }) });
const { THREE, V3, wait, wa, wren, E, R, S, FX, music, cast, castAll, comma, pudding, stand, seat, look, P, face, gesture, act, go, on, say, sparkle, puff, add, paper, dark, card, enter, place, shot, turnTo, tween, castSpell, practice, extra0 } = C;
const H = extra0.H, fog = E.scene.fog, bg = E.scene.background, KR = R.kitchen, SH = R.shore; R.hall.box = [-2.2, 7.2, 3, 14]; KR.box = [-2.9, 2.6, -2.0, 2.3];
S.hooks.enter.push(n => { const h = n === 'hall'; E.scene.fog = h ? fog : null; H.crowd.forEach(m => { m.visible = h; }); H.kids && E.kidMeshes.forEach(m => { m.visible = false; }); E.bloomBase = h ? 0.55 : 0.4; fill.intensity = h ? 1.2 : 0.3; wren.userData.on = null; });
const fill = new THREE.PointLight(0xffe6d0, 1.2, 7, 1.5); fill.position.set(0.6, 0.6, 0); E.camera.add(fill);

// ================================================================ 1. The fourth chair
async function sceneKitchen() {
  let photo;
  await card('Breakfast on Maple Street', 'About nine kinds of bread', async () => {
    music.cue('maple'); enter('kitchen'); S.quill.visible = false; KR.mood('morning'); KR.places.visible = true; KR.jars.forEach(j => j.draw(1)); KR.door.open(0); const s = KR.seats; seatOn(wren, s.wren[0], s.wren[1], 0.58, s.wren[2], { thigh: 0.06 });
    for (const k of ['mom', 'dad']) { const p = await cast(k, [s[k][0], 0, s[k][1], s[k][2]]); seatOn(p, s[k][0], s[k][1], 0.49, s[k][2], { thigh: 0.08 }); }
    const st = new THREE.Group(), w = new THREE.MeshStandardMaterial({ color: '#8a5a34', roughness: 0.7 }); const top = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 24), w); top.position.y = 0.545; top.castShadow = true; st.add(top); for (const [x, z] of [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.52, 8), w); l.position.set(x, 0.26, z); st.add(l); } add(st, 0, 0, 0.72);
    const n = await cast('nell', [0, 0, 0.72, Math.PI]); seatOn(n, 0, 0.72, 0.57, Math.PI, { thigh: 0.06 }); n.userData.camD = 1.0;
    photo = makePhoto(E, wren, n); photo.userData.set({ gap: 1, pal: 0 }); add(photo, ...KR.spots.photo, Math.PI / 2, 'photo'); seatOn(wren, s.wren[0], s.wren[1], 0.58, s.wren[2], { thigh: 0.06 }); seatOn(n, 0, 0.72, 0.57, Math.PI, { thigh: 0.06 });
    const b = new THREE.Group(), cr = new THREE.MeshStandardMaterial({ color: '#b8743a', roughness: 0.85 }); for (const [x, z, r, sc] of [[-0.12, -0.3, 0.4, 1], [0.2, -0.22, -0.5, 0.85], [0.03, -0.48, 1.3, 0.75]]) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.16, 8, 16), cr); m.rotation.set(0, r, Math.PI / 2); m.position.set(x, 0.85, z); m.scale.setScalar(sc); m.castShadow = true; b.add(m); } add(b, 0, 0, 0);
    const wf = add(makeBlank(), 1.75, 0, 0.95, -2.3, 'folio'); wf.scale.setScalar(0.72); for (const t of ['good dog', 'Folio', 'sit', 'stay', 'biscuit', 'good dog', 'Folio', 'basket']) wf.userData.write(t); wf.userData.S.glow = 0.2; pudding(-1.9, 0, 0.5, 1.2); comma(-0.75, 0.75, 2.4); shot([[-0.9, 1.7, 2.2], [0.35, 0.75, -0.3]], true); });
  const TB = [[-0.9, 1.7, 2.2], [0.35, 0.75, -0.3]], WT = [[-0.35, 1.2, 0.35], [-1.2, 0.98, -0.3]], MM = [[-0.25, 1.3, 0.1], [0, 1.15, -1.05]], DD = [[0.25, 1.35, 0.45], [1.15, 1.17, -0.3]], NN = [[0.3, 1.25, -0.5], [0, 0.98, 0.65]], PH = [[-2.35, 1.3, 0.55], [-3.1, 1.28, 0.55]], FO = [[0.9, 0.95, 1.75], [1.7, 0.42, 0.95]];
  await say([
    [null, 'There had always been three chairs at the Ashbys’ kitchen table. This morning, somebody had brought in a stool.', { shot: TB }],
    ['dad', 'That’s rye, that’s seeded, that’s a thing I made up in the night. What sort do you like, Nell?', { shot: DD, face: ['dad', { happy: 0.8 }] }],
    ['nell', 'I don’t know! Nobody’s ASKED me in fifty YEARS! Can I have all of them?', { shot: NN, face: ['nell', { happy: 1, surprised: 0.3 }] }],
    ['dad', 'June, I love this child.', { shot: DD }],
    ['mom', 'And please don’t feed the wolf at the table.', { shot: MM, face: ['mom', { happy: 0.6 }] }],
    [null, 'They had only kept one of them. His name was Folio. He was made out of forty-two pages of good dog, and he was standing beside the table, being as good as he possibly could.', { shot: FO, do: () => FX.rustle(4) }],
    ['dad', 'I said no wolves. I was very firm about it.', { shot: DD }],
    ['mom', 'You were, darling. It was sweet.', { shot: MM }],
    ['wren', 'Nell. Look behind you. On the wall.', { shot: WT, face: ['wren', { happy: 0.6, surprised: 0.3 }] }],
  ]);
  shot(PH, true); music.cue('memory'); FX.grow(); sparkle(V3(-2.9, 1.28, 0.55), '#ffe2a0', 24, 0.6); await tween(3.2, k => photo.userData.set({ gap: 1 - k, pal: k })); FX.chime(880);
  await say([
    [null, 'It came up slowly, the way a photograph does. First there were two long plaits. Then there was a pinafore, and an arm round Grandma’s shoulders. And then there was a face, and it was laughing.', { shot: PH }],
    [null, 'There were two of them. There had always been two of them.', { shot: PH }],
    ['nell', 'That’s the day we pushed the Headmaster in the lake. It was an accident. It was MOSTLY an accident.', { shot: NN, face: ['nell', { happy: 0.7, sad: 0.5 }] }],
    ['wren', 'Grandma never, ever told me that!', { shot: WT, face: ['wren', { surprised: 0.8, happy: 0.7 }] }],
    ['nell', 'She couldn’t have. She’d only got half of it. I’ll tell you. I’ve got it ALL back.', { shot: NN, face: ['nell', { happy: 0.8 }] }],
    ['mom', 'Where will you go, Nell, when it’s the holidays?', { shot: MM, face: ['mom', { happy: 0.3 }] }],
    [null, 'Nell looked at her plate. It was a thing that she had been trying not to think about.', { shot: NN, face: ['nell', { sad: 0.6, happy: 0 }] }],
    ['dad', 'Only, I don’t like to see a stool at a table. It isn’t proper. So I’ve ordered a chair.', { shot: DD, face: ['dad', { happy: 0.6 }] }],
    ['nell', 'For me?', { shot: NN, face: ['nell', { surprised: 0.8, happy: 0.2 }] }],
    ['dad', 'You know what they call somebody you eat bread with.', { shot: DD }],
    ['wren', '<i>COMPANION!</i> Dad, you’ve been WAITING to do that one!', { shot: WT, face: ['wren', { happy: 1 }] }],
    ['dad', 'Since AUGUST.', { shot: DD, face: ['dad', { happy: 1 }] }],
  ]);
}

// ================================================================ 2. Founders' Day
async function sceneHall() {
  const Zs = { theo: 5.4, nell: 6.3, wren: 7.2, ada: 8.1, mibs: 9.0, cordelia: 9.9 };
  await card('Founders’ Day', 'The Hall of Echoes, that evening', async () => {
    music.cue('hall'); enter('hall'); S.quill.visible = false; for (const k of ['theo', 'nell', 'ada', 'mibs', 'cordelia']) onBench(await cast(k, [2.2, 0.36, Zs[k], Math.PI / 2]), Zs[k]); onBench(wren, Zs.wren); const v = await cast('vale', [0, 0.9, -26.3, 0]); onChair(v, 0); for (const [k, x] of [['nightingale', -2.2], ['radish', 2.2], ['quibble', -4.4], ['wexley', 4.4]]) onChair(await cast(k, [x, 0.9, -26.3, 0]), x); comma(1.72, 7.7, 0.4); shot('wide', true); });
  const VL = [[0.25, 2.5, -24.75], [0, 2.3, -26.3]], TB = [[4.75, 2.0, 9.6], [2.0, 0.95, 7.2]];
  await say([
    [null, 'The root took them back to school in no time at all. Every sign had got its words again. The stairs knew that they were stairs. And the Hall of Echoes had never been so full, or so loud.', { shot: 'wide' }],
    ['theo', 'The salt says SALT. I’m so happy. I’m going to read it again.', { face: ['theo', { happy: 1 }] }],
    ['vale', 'Good evening. It is Founders’ Day. And it has been pointed out to me, by a ghost, that for fifty years we have been telling the story wrong.', { shot: VL }],
    ['vale', 'We have always said that a girl from Starlight sealed the Silent Door, all by herself. It is in all of the history books. And it isn’t true.', { shot: VL }],
    ['vale', 'There were TWO. One of them was Rosalind Ashby. The other one has been sitting in this Hall, at every feast, for fifty years, saying hello to us. And we did not look.', { shot: VL, face: ['vale', { sad: 0.4, happy: 0 }] }],
    ['vale', 'Will you help me to light a candle for each of her missed birthdays?', { shot: VL }],
  ]);
  await practice(10, 'Founders’ Day', { onCorrect: n => { H.hall.flare.amt = 0.35 + n * 0.04; H.hall.flare.col.set('#ffd28a'); FX.chime(500 + n * 45); } }, TB);
  await say([
    [null, 'Then the Archmistress opened the big red register, at the very first page. She read it out in a voice that went right up to the stars.', { shot: VL, do: () => { C.book('vale'); FX.rustle(4); } }],
    ['vale', 'NELL LARKIN.', { shot: VL, do: () => FX.bong(3) }],
    [null, 'The noise that they made could be heard on the other side of the lake. It went on for so long that the candles joined in.', { shot: 'wide', do: () => { H.hall.flare.amt = 1; H.hall.flare.col.set('#ffe2b0'); ['theo', 'ada', 'mibs', 'cordelia', 'wren'].forEach(k => { P(k).userData.A.gesture = 'clap'; }); FX.grow(); } }],
    ['nell', 'HERE! I’m HERE! I’m...', { on: 'nell', face: ['nell', { happy: 1, surprised: 0.4 }], do: () => gesture('nell', 'raise') }],
    [null, 'Then she stopped, with a very odd look on her face. She poked at something with her tongue.', { on: 'nell', face: ['nell', { surprised: 1, happy: 0 }], do: () => ['theo', 'ada', 'mibs', 'cordelia', 'wren'].forEach(k => { P(k).userData.A.gesture = null; }) }],
    ['nell', 'My TOOTH is wobbling.', { on: 'nell' }],
    ['ada', 'That’s perfectly normal. It happens when you’re...', { face: ['ada', { surprised: 0.3, happy: 0.2 }] }],
    ['ada', 'It happens when you’re GROWING UP.', { keep: true, face: ['ada', { surprised: 1, happy: 1 }] }],
    ['nell', 'It’s been stuck in there for FIFTY YEARS! It’s going to come OUT! I’m going to be TEN!', { on: 'nell', face: ['nell', { happy: 1 }], do: () => { gesture('nell', 'clap'); FX.giggle(); } }],
    ['cordelia', 'I had prepared a short ' + B('encomium') + '. It means a speech in praise of somebody. It was four pages. But I think that the tooth has said it better.', { face: ['cordelia', { happy: 0.6 }] }],
    ['mibs', 'Was it a NICE speech?'],
    ['cordelia', 'It was about all of you. So, no. It was accurate.', { face: ['cordelia', { happy: 0.8 }] }],
    ['vale', 'And now, I believe that there’s pudding. Would somebody kindly wake the kitchens?', { shot: VL }],
  ]);
  await castSpell(6, 'One last feast', { shot: TB, onCorrect: n => { H.hall.flare.amt = 0.5; H.hall.flare.col.set(['#ffd28a', '#c8a8ff', '#8ad0ff', '#ff9ab0'][n % 4]); }, onCast: (n, T, ok) => { if (ok) { H.hall.flare.amt = 1.2; } }, weak: m => `${m} words! One small jelly arrives, looking embarrassed. Try for <b>6</b> in a row!` });
  await say([
    [null, 'It was the best feast that anybody could remember. And the lovely thing was that everybody could.', { shot: 'wide' }],
    ['wren', 'Nell? What do you want to do now? You can do ANYTHING.', { face: ['wren', { happy: 0.6 }] }],
    ['nell', 'I’ve had quite enough ' + B('limelight') + '. Can we go and look at the lake? Rosie and I always did, on Founders’ Day.', { on: 'nell', face: ['nell', { happy: 0.6 }] }],
  ]);
}

// ================================================================ 3. The lake goes out
async function sceneLake() {
  let bird; const order = ['cordelia', 'mibs', 'nell', 'wren', 'ada', 'theo'];
  await card('The Shore of Lake Inkwell', 'Nearly midnight', async () => { music.cue('memory'); enter('shore'); SH.tide(0); S.quill.visible = false; for (const [i, id] of order.entries()) { const at = SH.seats[i]; if (id === 'wren') seat(wren, at, SH.seatTop); else { await cast(id, at, { sit: SH.seatTop }); P(id).userData.on = { d: 1.1, up: 0.15 }; } } comma(0.05, 1.35, Math.PI); bird = add(makeKingfisher(), SH.posts[0][0], SH.posts[0][1], SH.posts[0][2], 0.3, 'bird'); shot('open', true); });
  await say([
    [null, 'So the six of them sat in a row on the old stone wall, with the snow behind them, and the stars in front of them, twice.', { shot: 'open' }],
    ['nell', 'This was our favorite ' + B('pastime') + '. We’d sit here, and we’d make up what we were going to be.', { face: ['nell', { happy: 0.5, sad: 0.2 }] }],
    ['ada', 'What did you say?'],
    ['nell', 'Rosie said, “old.” And I said, “tall.”', { face: ['nell', { happy: 0.8 }] }],
    ['theo', 'I’d like to be calm. I’ve heard such good things about it.', { face: ['theo', { happy: 0.3 }] }],
    ['mibs', 'I’m going to be a DRAGON.', { face: ['mibs', { happy: 1 }] }],
    ['wren', 'I think I’d just like to be here.', { face: ['wren', { happy: 0.6 }] }],
    [null, 'A little blue ' + B('kingfisher') + ' was sitting on the mooring post. It looked at the water. It looked at it again.', { shot: 'post' }],
    ['cordelia', 'Kingfishers don’t come out at night. I have done ' + B('extensive') + ' reading on it.'],
    ['wren', 'Ssh. Can anybody hear that?', { face: ['wren', { surprised: 0.5, happy: 0 }] }],
    ['theo', 'I can’t hear anything.'],
    ['wren', 'No. That’s what I mean. The water’s STOPPED.', { face: ['wren', { surprised: 0.7, happy: 0 }] }],
  ]);
  music.cue('mystery'); shot('lake', true); FX.eerie(); FX.rumble(5); tween(9, (k, r) => SH.tide(r)); await wait(2.4);
  await say([
    [null, 'And then, without any fuss, like somebody pulling a blanket off a bed, the whole of Lake Inkwell began to go out.', { shot: 'lake' }],
    ['ada', 'It’s a LAKE. Lakes haven’t GOT tides.', { shot: 'faces', face: ['ada', { surprised: 1, happy: 0 }] }],
    ['nell', 'It did this once before. The year before the door.', { shot: 'faces', face: ['nell', { surprised: 0.6, happy: 0 }] }],
  ]);
  shot('bell', false, 0.5); await wait(2.5);
  await say([
    [null, 'It went back, and back. It left stones behind it, and weed, and a ring of old, old seats, waiting in the moonlight for a crowd. And in the middle of them there was a bell.', { shot: 'bell', cut: false }],
    [null, 'Nobody was anywhere near it.', { shot: 'bell', cut: false }],
  ]);
  for (let k = 0; k < 3; k++) { FX.bong(1); tween(1.5, q => { SH.bell.rotation.z = Math.sin(q * Math.PI * 2) * 0.35 * (1 - q * 0.3); }); await wait(1.5); }
  await say([
    [null, 'Wren and Nell moved a bit closer together. Nell was warm, and she was real, and everybody there knew exactly who she was.', { shot: [[0.1, 1.1, 0.2], [0, 0.8, 2.1]], do: () => { const a = wren.position.x, b = P('nell').position.x, m = (a + b) / 2; tween(0.8, k => { wren.position.x = a + (m - a) * 0.42 * k; P('nell').position.x = b + (m - b) * 0.42 * k; }); }, face: ['wren', { happy: 0.3, surprised: 0.3 }] }],
    ['wren', 'Well. At least this time there are six of us.', { face: ['wren', { happy: 0.6 }] }],
    [null, 'Out in the dark, the bell rang again. And the water did not come back.', { shot: 'bell', do: () => { FX.bong(1); tween(1.5, q => { SH.bell.rotation.z = Math.sin(q * Math.PI * 2) * 0.35 * (1 - q * 0.3); }); } }],
  ]);
  music.cue('farewell'); await wait(1.2);
}
C.begin([sceneKitchen, sceneHall, sceneLake], { cue: 'maple', start: ['kitchen', 'open'], next: 'Wren Ashby will be back in <b>The Tidewater Tournament</b>.' });
