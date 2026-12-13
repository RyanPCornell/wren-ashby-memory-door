// Chapter 1: The Stolen Stop.
// Platform Midnight, and the Lantern Line is ready to go. But somebody has stolen the name of the place it goes to.
// Paper wolves on the roof, a tunnel, a girl with an umbrella, and Mibs at the wheel.
import { openChapter, B } from './chapter.js?v=1';
import { platformRoom, compartmentRoom } from './rooms1.js?v=1';
import { trainRoof, trainCab } from './rooms2.js?v=1';
import { makeBlank } from './blanks.js?v=1';
import { prop } from './folk.js?v=1';
import { makeBread } from './props.js?v=1';
import { makeSloth, makeSnackCart } from './creatures.js?v=1';

const C = await openChapter({ id: 'ch1', loading: 'Fetching the train...', blurb: 'Last day of summer. First train of the year. One small problem.', rooms: () => ({ platform: platformRoom(), comp: compartmentRoom(), roof: trainRoof(), cab: trainCab() }) });
const { THREE, V3, wait, wa, wren, E, R, S, FX, music, graft, cast, castAll, comma, stand, seat, look, P, face, gesture, act, hop, go, on, say, sparkle, puff, steal, add, dark, card, enter, place, shot, walkTo, turnTo, tween, castSpell, practice } = C;
R.platform.box = [-9, 8, -1.5, 3.4]; R.comp.box = [-1.1, 1.1, -0.9, 1.0];
const NELL = { surprised: 0, happy: 0.8 };

// ================================================================ 1. Platform Midnight
async function scenePlatform() {
  const room = R.platform, T = room.train, OPEN = [[2.4, 1.9, 3.1], [-1.4, 1.1, -0.4]];
  await card('The Stolen Stop', 'Platform Midnight, the last night of summer', async () => {
    music.cue('journey'); enter('platform'); T.position.set(-12.4, -1.0, -3.2); T.userData.S.speed = 0; T.userData.S.steam = 0.15; T.userData.door.open(0); place(wren, [-1.0, 0, 1.2, Math.PI - 0.3]); S.quill.visible = true;
    await castAll([['mom', [-2.1, 0, 1.75, Math.PI - 0.9]], ['dad', [-0.15, 0, 2.0, Math.PI + 0.5]], ['theo', [-1.7, 0, -0.35, 0.35]], ['mibs', [-0.5, 0, -0.5, -0.1]], ['ada', [0.45, 0, -0.1, -0.5]]]); await cast('bell', [3.5, 0, 1.3, -1.1]); comma(-1.75, 0.55, 1.2); const loaf = makeBread(); loaf.scale.setScalar(0.8); P('dad').add(loaf); loaf.position.set(0, 1.0, 0.24); shot(OPEN, true);
  });
  await say([
    [null, 'There are only two ways to get to Quillmoor, and one of them is by accident. The other leaves from under the town library, at midnight, on the last night of summer.', { shot: OPEN }],
    ['mibs', 'WREN! You’re TALLER! I’m taller too! Theo isn’t, but he has a hat!', { do: () => gesture('mibs', 'wave2') }],
    ['theo', 'It’s a toad. It has always been a toad.'],
    ['wren', 'Hello, Sir Reginald. How’s Kevin?', { face: ['wren', { happy: 0.9 }] }],
    ['theo', 'He turned out to be from next door. His mum came for him on Tuesday. She was very nice about it.'],
    ['ada', 'I’ve packed eleven books, two spare pencils and a list of everything that went wrong last year. It’s a long list. I brought a second bag for it.'],
    ['mom', 'Scarf. Toothbrush. And if you meet another one of those paper wolves, remember the cone.', { do: () => look(wren, P('mom')) }],
    ['dad', 'And a loaf for the journey. ' + B('Godspeed') + ', my little ' + B('astronaut') + '. That’s a star-sailor, by the way. Greek. I looked it up.', { do: () => look(wren, P('dad')) }],
    ['wren', 'You LOOKED IT UP? Dad, I’m so proud of you.', { do: () => gesture('wren', 'hug') }],
    [null, 'Mr. Bellweather, who drove the Lantern Line, came to the edge of the platform, took a deep breath, and opened his mouth.', { do: () => { look(P('bell'), V3(-1, 0, 1)); } , on: 'bell' }],
    ['bell', 'ALL ABOARD for... All aboard for...'],
    ['bell', 'Well, that’s funny. I’ve said it every year for thirty-one years. All aboard for... the, er. The place. With the towers.'],
    [null, 'Nobody helped him. It wasn’t rude. It was just that nobody could. Wren knew the place. She could see it perfectly in her mind, the lake and the lights. But where its name should have been, there was only a clean, white, empty space.', { on: 'wren', face: ['wren', { surprised: 0.7, happy: 0 }] }],
    ['ada', 'Somebody’s stolen it. Somebody has stolen the name of our SCHOOL.'],
    ['bell', 'She won’t steam without it, either. This engine runs on words, see. Somebody’ll have to ' + B('undertake') + ' to fill her up by hand.'],
  ]);
  wa.face = null;
  await practice(9, 'Stoke the engine', { onCorrect: n => { T.userData.S.steam = Math.min(1, 0.15 + n * 0.1); FX.chuff(2, 0.2); } }, [[-7.6, 1.9, 1.6], [-11.8, 2.9, -3.2]]);
  T.userData.S.steam = 1; FX.whistle(); shot([[-7.6, 2.0, 2.2], [-11.4, 3.9, -3.2]], true); await wait(1.4);
  await say([
    [null, 'Every word went up the chimney as a puff of golden letters, and the engine shook itself awake.'],
    ['bell', 'That’s got her! In you get, and mind the gap. I’ll think of where we’re going on the way.', { do: () => gesture('bell', 'wave') }],
  ]);
  shot([[-1.6, 1.6, 1.4], [-0.2, 1.0, -2.0]], true); FX.creak(); await tween(1.0, k => T.userData.door.open(k)); go('mibs', -0.2, -1.2, 1.2); await wait(0.5); P('mom').userData.A.gesture = P('dad').userData.A.gesture = 'wave'; await go('wren', -0.3, 0.1, 1.2, 0.3);
  await say([['wren', 'Bye, Mom! Bye, Dad! I’ll write! I’ll use ALL the words!', { do: () => gesture('wren', 'wave') }], ['dad', 'That’s my girl. Eat the loaf before it turns into a weapon.']]);
}

// ================================================================ 2. The compartment
const CS = { wren: [-0.93, 0, -0.55, Math.PI / 2], theo: [-0.93, 0, 0.45, Math.PI / 2], ada: [0.93, 0, -0.55, -Math.PI / 2], mibs: [0.93, 0, 0.45, -Math.PI / 2] };
async function sceneCompartment() {
  const room = R.comp; let sloth, cart;
  await card('Compartment Nine', 'Somewhere after midnight', async () => {
    music.cue('journey'); enter('comp'); room.C.speed = 0.06; room.C.lamps = 1; room.C.tunnel = 0; S.quill.visible = true; for (const k of ['theo', 'ada', 'mibs']) await cast(k, CS[k], { sit: 0.48 }); seat(wren, CS.wren, 0.48); comma(0.0, -0.35, 0.3); room.slider.position.x = 0.42;
    cart = add(makeSnackCart(), -5.2, 0, 1.8, Math.PI / 2, 'cart'); sloth = add(makeSloth(), -6.2, 0, 1.8, Math.PI / 2, 'sloth'); sloth.userData.S.mode = 'walk'; shot('open', true);
  });
  const creep = dt => { cart.position.x += dt * 0.03; sloth.position.x += dt * 0.03; }; S.extra.add(creep);
  await say([
    [null, 'The four of them had compartment nine, which was the one with the good window.', { shot: 'open' }],
    ['theo', 'Is there anything to eat?'],
    [null, 'There was. The snack-cart sloth had set off from the far end of the corridor at a quarter past twelve. It was expected by breakfast.', { shot: 'corridor' }],
    ['sloth', 'Nnnnnearly... therrrre.', { keep: true }],
    ['mibs', 'I spent the WHOLE summer fixing up my sister’s ' + B('moped') + '. It goes backwards now. It didn’t use to do that.'],
    ['ada', 'Let me get this straight. Your dad couldn’t say “bread.” A wolf made of paper took the word “spoon.” And now nobody can say where we’re going.'],
    ['wren', 'And somebody is missing out of our photograph. There’s a girl standing next to Grandma, and where she should be, it’s just blank. Somebody stole the memory of her. From EVERYONE.', { face: ['wren', { sad: 0.5, happy: 0 }] }],
    ['theo', 'You can’t steal a whole person. Somebody would notice.'],
    ['wren', 'How? How would you notice?'],
    [null, 'Nobody had an answer to that. And then the door slid the rest of the way open.', { shot: 'door', do: () => { FX.creak(); tween(0.9, k => { room.slider.position.x = 0.42 + k * 0.43; }); } }],
  ]);
  const nell = await cast('nell', [0.12, 0, 1.75, Math.PI]); shot('door', true); await go('nell', 0.1, 0.95, 0.9, Math.PI); P('comma').userData.S.mode = 'happy';
  await say([
    ['nell', 'Hello! I’m Nell. We’ve met.', { do: () => gesture('nell', 'wave') }],
    [null, 'She had two long plaits, some very old-fashioned ' + B('apparel') + ' that might have belonged to somebody’s grandmother, and an enormous grin.', { on: 'nell' }],
    ['wren', 'Have we? I’m so sorry. I don’t...'],
    ['nell', 'On the boats, last September. And at breakfast, in October. And you lent me a pencil. It’s all right! Everyone does that. Is anybody going to eat that loaf?'],
    [null, 'Comma had never in her life been so pleased to see anyone. She went round and round the girl’s ankles like a small black comet.', { shot: [[0.55, 0.85, -0.75], [0.05, 0.22, 0.55]], do: () => { FX.yip(); go('comma', 0.0, 0.5, 1.2); } }],
    ['ada', 'That’s odd. Comma usually only does that for people she KNOWS.'],
  ]);
  FX.bang(); E.scene.userData; room.C.lamps = 0.35; tween(0.5, () => {}); wa.face = { surprised: 0.9, happy: 0 }; shot([[0.0, 1.0, 0.85], [0, 2.3, -0.6]], false, 2.4); await wait(0.7); FX.rustle(8, 0.14); await wait(0.7);
  await say([
    [null, 'Something landed on the roof. Then something else. They didn’t sound heavy. They sounded like somebody dropping newspapers.', { shot: [[0.0, 1.0, 0.85], [0, 2.3, -0.6]], cut: false }],
    ['nell', 'Three of them. A ' + B('convoy') + '. Wolves, by the sound of it. They’ll be after Mr. Bellweather. He’s the last one who might still remember the way.'],
    ['wren', 'Then we’d better get up there first. Theo, Ada, Mibs: go forward and look after Mr. Bellweather. Nell, do you know how to get on the roof?'],
    ['nell', 'I know how to get EVERYWHERE. There’s a hatch. Nobody ever tells me to stop.', { face: ['nell', NELL] }],
  ]);
  S.extra.delete(creep);
}

// ================================================================ 3. The roof
async function sceneRoof() {
  const room = R.roof, W = []; let um;
  await card('On the Roof', 'Going very fast', async () => {
    music.cue('battle'); enter('roof'); room.S.speed = 12; S.quill.visible = true; place(wren, [0.05, 0, 2.6, Math.PI]); await cast('nell', [-0.02, 0, 3.6, Math.PI]); um = prop.umbrella('#c8403a'); um.userData.open(0); P('nell').add(um); um.position.set(-0.24, 0.42, 0.14); um.rotation.x = 0.3;
    for (let k = 0; k < 3; k++) { const w = add(makeBlank(), [0, 0.22, -0.2][k], 0, -3.9 - k * 1.25, 0, 'w' + k); w.scale.setScalar(1.05); w.userData.S.mode = 'prowl'; w.userData.eye = 0.7; W.push(w); } P('blank') || (S.CAST.blank = { p: W[0] }); shot('open', true);
  });
  const FRONT = [[0.95, 1.1, 0.5], [0, 0.85, 2.8]], WOLVES = [[0.85, 1.15, 0.0], [0, 0.45, -3.6]];
  await say([
    [null, 'It is not a good idea to stand on the roof of a moving train. Wren would like that to be very clear.', { shot: 'open' }],
    ['nell', 'Feet apart! Knees bent! Pretend you’re a ' + B('canoe') + '!', { shot: FRONT }],
    ['wren', 'What does that even MEAN?', { shot: FRONT, face: ['wren', { surprised: 0.8, happy: 0 }] }],
    [null, 'Up ahead, three white shapes unfolded themselves. Ears. Teeth. Nothing at all where their eyes should be.', { shot: WOLVES, do: () => { FX.rustle(10, 0.12); W.forEach((w, i) => { w.userData.S.mode = 'prowl'; tween(2.4, k => { w.position.z = -3.9 - i * 1.25 + k * 0.9; }).then(() => { w.userData.S.mode = 'crouch'; }); }); } }],
    ['wren', 'They can’t hurt us. They just take things. Keep hold of your words, Nell!', { shot: FRONT }],
  ]);
  // the first one leaps. Nell's umbrella says no.
  shot([[2.7, 1.3, 0.2], [0, 0.75, 0.2]], false, 3); const w0 = W[0]; w0.userData.S.mode = 'leap'; w0.userData.S.jaw = 0.5; FX.whoosh(); go('nell', 0.02, 1.75, 2.6); um.userData.open(0); const z0 = w0.position.z; await tween(0.75, (k, r) => { w0.position.z = z0 + (0.75 - z0) * r; w0.position.y = Math.sin(r * Math.PI * 0.75) * 1.1; if (r > 0.5) um.userData.open((r - 0.5) * 2); });
  P('nell').rotation.y = Math.PI; um.position.set(-0.02, 0.5, 0.35); um.rotation.set(1.15, 0, 0); FX.bonk(); await tween(0.8, (k, r) => { w0.position.z = 0.75 - r * 4.6; w0.position.y = Math.sin(r * Math.PI) * 0.8 + (1 - r) * 0.6; w0.rotation.x = -r * Math.PI * 2; }); w0.rotation.x = 0; w0.position.y = 0; w0.userData.S.mode = 'idle'; w0.userData.S.jaw = 0; FX.rustle(6);
  await say([
    [null, 'The wolf hit the umbrella, went BOING, turned a complete somersault, and sat down hard with a surprised expression. It had not expected that ' + B('trajectory') + ' at all.', { shot: WOLVES }],
    ['nell', 'Never travel without one. Now, quick! Whatever it is you do, do it!', { on: 'nell', side: 0.7 }],
  ]);
  um.userData.open(0.9);
  await castSpell(5, 'Hold the roof!', { shot: [[1.35, 1.35, 3.9], [0, 0.6, -1.8]], onCorrect: (n, w) => { const q = W[n % 3]; q.userData.write(w || 'ink'); FX.rustle(3); }, onCast: (n, T, ok) => { if (ok) W.forEach(w => { w.userData.S.mode = 'crouch'; w.userData.S.flinch = 1; tween(1.2, (k, r) => { w.position.z -= 0.012; }); }); }, weak: m => `${m} words! They’re still coming. Try for <b>5</b> in a row!` });
  // the tunnel: wolves can't read signs
  const tun = new THREE.Group(), dk = new THREE.MeshStandardMaterial({ color: '#3a3444', roughness: 1, side: THREE.DoubleSide }), ring = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 46, 28, 1, true, -Math.PI / 2 - 0.35, Math.PI + 0.7), dk); ring.rotation.x = -Math.PI / 2; ring.position.y = -2.9; tun.add(ring); const hill = new THREE.Mesh(new THREE.RingGeometry(4.5, 26, 40, 1, -0.35, Math.PI + 0.7), dk); hill.position.set(0, -2.9, 23); tun.add(hill);
  { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 160; const x = cv.getContext('2d'); x.fillStyle = '#f2e0a0'; x.fillRect(0, 0, 512, 160); x.strokeStyle = '#b02a1a'; x.lineWidth = 14; x.strokeRect(8, 8, 496, 144); x.fillStyle = '#2a1410'; x.font = '700 64px Georgia'; x.textAlign = 'center'; x.fillText('LOW TUNNEL', 256, 76); x.font = '700 40px Georgia'; x.fillText('(WE MEAN IT)', 256, 130); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const sg = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.06), new THREE.MeshBasicMaterial({ map: t })); sg.position.set(0, 2.55, 23.2); tun.add(sg); }
  tun.position.z = -100; add(tun, 0, 0, -100); shot([[1.0, 1.6, 5.0], [0, 1.4, -10]], true);
  tween(3.2, (k, r) => { tun.position.z = -100 + r * 58; });
  await say([
    [null, 'The ink soaked in, and for a moment all three wolves stood still, reading themselves.', { shot: WOLVES, cut: false }],
    ['nell', 'Wren. WREN. Sign.', { shot: [[1.0, 1.6, 5.0], [0, 1.7, -14]], cut: false }],
    ['wren', 'DUCK!', { shot: FRONT, face: ['wren', { surprised: 1, happy: 0 }] }],
  ]);
  wa.act = 'Crouch_Idle_Loop'; P('nell').userData.A.act = 'Crouch_Idle_Loop'; um.userData.open(0); um.position.set(-0.24, 0.3, 0.14); FX.whoosh(2); FX.rumble(3); shot([[0.9, 0.95, 4.9], [0, 0.6, -5]], false, 3); W.forEach(w => { w.userData.S.mode = 'idle'; }); const tz = tun.position.z; let hit = false;
  await tween(3.4, (k, r) => { tun.position.z = tz + r * (70 - tz); if (!hit && tun.position.z > -30) { hit = true; FX.rustle(14, 0.16); const sh = new THREE.PlaneGeometry(0.75, 1.0, 4, 4), pm = new THREE.MeshStandardMaterial({ color: 0xfbf6e8, side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: 0.2 }); [0, 1, 2].forEach(i => { const m = new THREE.Mesh(sh, pm); m.tick = (dt, t) => { m.rotation.set(t * 1.7 + i, t * 1.1, t * 1.4 + i * 2); m.position.set(-0.9 + i * 1.1 + Math.sin(t * 2 + i) * 0.3, 2.0 + Math.sin(t * 1.5 + i * 2) * 0.35 + i * 0.25, 7.2 + i * 0.7 + Math.sin(t * 0.6) * 0.4); }; add(m, 0, 2, 8); }); W.forEach((w, i) => { tween(1.3, (kk, rr) => { w.scale.set(1.05 * (1 - rr * 0.2), 1.05 * Math.max(0.05, 1 - rr * 2), 1.05); w.position.y = rr * 1.3 + Math.sin(rr * 9 + i) * 0.1; w.position.z += 0.22; w.position.x += (i - 1) * 0.035; w.rotation.z = rr * 5; }).then(() => { w.visible = false; }); }); } });
  wa.act = null; P('nell').userData.A.act = null; tun.visible = false; await turnTo(P('nell'), Math.PI - 0.9, 0.3); music.cue('journey');
  await say([
    [null, 'Wren ducked. Nell ducked. The wolves couldn’t read the sign about the ' + B('clearance') + '.', { shot: [[1.5, 1.2, 4.6], [0, 0.8, 2.3]] }],
    [null, 'There was a noise like a very large book being shut, and when the train came out of the other side, three flat sheets of paper were fluttering off over the treetops, looking embarrassed.', { shot: [[0.9, 1.4, 1.0], [0, 1.7, 8]] }],
    ['wren', 'We did it! Nell, you were BRILLIANT! That thing with the umbrella!', { do: () => { look(wren, P('nell')); } }],
    ['nell', 'You always say that. I mean, it’s the second time you’ve said it. I like it just as much. Go on, go and help them drive. I’ll tidy up the umbrella.', { do: () => look(P('nell'), wren) }],
  ]);
}

// ================================================================ 4. Mibs drives
async function sceneCab() {
  const room = R.cab, D = room.spots;
  await card('The Driver’s Cab', 'Nobody should have let Mibs drive', async () => {
    music.cue('journey'); enter('cab'); room.dest.set(''); room.S.wheel = 0; S.quill.visible = true; stand(wren, [-0.75, 0, 0.45, Math.PI - 0.4]); await castAll([['mibs', D.driver], ['ada', [0.85, 0, 0.45, Math.PI + 0.5]], ['theo', [-1.0, 0, 1.2, Math.PI - 0.5]], ['bell', [0.75, 0, 1.3, Math.PI + 0.4]]]); comma(-0.2, 0.75, Math.PI); shot('open', true);
  });
  const toRoom = { do: () => { P('mibs').rotation.y = Math.PI; } };
  await say([
    [null, 'Up in the cab, things were going about as well as you’d expect.', { shot: 'open' }],
    ['mibs', 'I’m DRIVING! Wren, look! I’m driving the TRAIN!', { shot: 'driver' }],
    ['ada', 'Trains don’t have steering wheels.'],
    ['mibs', 'This one does!', { shot: 'driver', do: () => { room.S.wheel = 2.4; room.S.lean = 0.09; FX.whoosh(); } }],
    ['theo', 'I’m going to be sick on my own toad.', { do: () => { room.S.wheel = -1.6; room.S.lean = -0.07; } }],
    ['bell', 'She’s a natural. I only let her hold it for a moment. I was trying to think.', { do: () => { room.S.wheel = 0; room.S.lean = 0; } }],
    ['ada', 'There’s a fork in the line. Left or right? If we guess wrong, we’ll end up in the sea.', { shot: 'front' }],
    ['theo', 'That would be a ' + 'disaster.'],
    ['ada', 'Don’t say that! Do you know what it MEANS? <i>Dis</i>, and then <i>astron</i>, a star. It means your star’s gone bad on you. Sailors used the stars to... oh. Oh!', { face: ['ada', { surprised: 0.8, happy: 0.4 }] }],
    ['ada', 'We don’t need a name to go somewhere. We just need a ' + B('compass') + ' and a star that behaves! Mibs, keep the bright one in the middle of the window!'],
    ['wren', 'And I can give the engine a push. Grandma’s notebook says you can build a word out of pieces, if you know what the pieces do. Hold on, everybody.', { do: () => FX.rustle(3) }],
  ]);
  shot('front', true);
  await graft({ job: 'The train has lost its purpose. It needs a word that means to <b>carry across</b>: over the hills, through the dark, and out the other side.', parts: [['trans-', 'across'], ['port', 'carry'], ['un-', 'not'], ['sub-', 'under']], answer: ['trans-', 'port'], makes: 'transport', why: '<i>Trans-</i> is across, and <i>port</i> is to carry. That’s all a train is, really: something that carries you across.', tries: { 'sub-+port': 'Carry UNDER? Let’s stay on top of the rails, please.', 'un-+port': 'NOT carry? That’s called walking.' } });
  FX.whistle(); room.S.lean = 0.03; music.cue('battle'); shot('open', false);
  await say([
    [null, 'The whole train gave a shiver, like a dog remembering what its legs are for. And then it RAN.', { shot: 'front', cut: false, do: () => FX.chuff(14, 0.16) }],
    ['bell', 'That’s more like it! But she’ll only stop for the right name, miss. If she doesn’t hear it, she’ll go straight past. And after that, it’s mostly lake.'],
    ['wren', 'Then I’ll spell until it comes back!', { face: ['wren', { angry: 0.2, happy: 0.4 }] }],
  ]);
  wa.face = null; await castSpell(5, 'Spell the way home', { onCorrect: n => { room.S.wheel += 0.35; FX.chuff(2, 0.15); }, onCast: (n, T, ok) => { if (ok) { sparkle(V3(0, 2.25, -1.2), '#ffe2a0', 40, 1.2); } } });
  let q = 0; const N = 'QUILLMOOR'; shot('dest', false, 2); for (q = 1; q <= N.length; q++) { room.dest.set(N.slice(0, q)); FX.chime(660 + q * 60); await wait(0.16); }
  await say([
    [null, 'Letter by letter, as if somebody were breathing on a cold window, the name came back.', { shot: 'dest' }],
    ['everyone', 'QUILLMOOR!', { shot: 'faces', do: () => { ['theo', 'ada', 'wren'].forEach(k => gesture(k, 'raise')); act('bell', null); } }],
    ['bell', 'QUILLMOOR! That’s the one! ALL CHANGE FOR QUILLMOOR! Thirty-one years, and I have never enjoyed saying it so much. Miss Castillo, the brake, if you please.', { do: () => gesture('bell', 'clap') }],
    ['mibs', 'Which one’s the brake?', { shot: 'driver', face: ['mibs', { surprised: 0.9, happy: 0 }] }],
    [null, 'They found it in the end. It was the red one.', { shot: 'open', do: () => { FX.whistle(); tween(1.2, k => { room.S.lean = 0.05 * Math.sin(k * 9) * (1 - k); }); } }],
  ]);
  music.cue('mystery');
  await say([
    ['theo', 'How did you get rid of the wolves all by yourself?', { do: () => look(wren, P('theo')) }],
    ['wren', 'I wasn’t by myself. I had... there was a...'],
    [null, 'Wren stopped. She remembered the roof, and the tunnel, and the sign. She remembered a red umbrella, opening like a flower. But she could not for the life of her think who had been holding it.', { on: 'wren', face: ['wren', { sad: 0.4, surprised: 0.3, happy: 0 }] }],
    ['wren', 'There was somebody else up there. I KNOW there was. Somebody’s stolen it. Right out of my head, the moment I looked away.'],
    [null, 'Comma looked back along the train, towards the dark carriages, and very softly wagged her tail.', { shot: () => on('comma', { d: 1.1 }), do: () => { turnTo(P('comma'), 0, 0.5); P('comma').userData.S.mode = 'happy'; FX.yip(); } }],
  ]);
}
C.begin([scenePlatform, sceneCompartment, sceneRoof, sceneCab], { cue: 'journey', start: ['platform', 'open'], next: 'Five beds, four girls, and something in the soup.' });
