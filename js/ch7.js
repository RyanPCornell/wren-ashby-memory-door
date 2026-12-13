// Chapter 7: The Room of Stolen Things.
// Comma leads the way, the floor isn't where it should be, and Wren has tea with somebody she has met a great many times.
import { openChapter, B } from './chapter.js?v=1';
import { dorm, oubliette } from './rooms2.js?v=1';
import { barMesh } from './folk.js?v=1';

const C = await openChapter({ id: 'ch7', loading: 'Following the dog...', blurb: 'Inkpups always know the way. They do not always mention the drop.', rooms: () => ({ dorm: dorm(), oub: oubliette() }) });
const { THREE, V3, wait, wa, wren, R, S, FX, music, graft, cast, castAll, comma, stand, seat, look, P, face, gesture, act, go, on, say, sparkle, puff, add, paper, dark, card, enter, place, shot, turnTo, tween, castSpell, practice } = C;
const D = R.dorm, O = R.oub; let lamps = [];
// the strings of lanterns: how bright they are, 0..1
O.g.traverse(m => { if (m.isMesh && m.material.emissiveIntensity > 1 && m.material.emissiveIntensity < 1.5 && m.position.y > 2.5) lamps.push(m); }); const warmL = []; O.g.traverse(l => { if (l.isPointLight || l.isHemisphereLight || l.isDirectionalLight) warmL.push([l, l.intensity]); });
let glow = 1; const setGlow = k => { glow = k; warmL.forEach(([l, i]) => { l.intensity = i * (l.isPointLight ? k : 0.5 + k * 0.5); }); lamps.forEach((m, i) => { m.visible = k * lamps.length > i; }); };

const sock = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.12, 0], [0, 0.02, 0], [0, -0.05, 0.03], [0, -0.06, 0.13]].map(p => new THREE.Vector3(...p))), 12, 0.045, 10), new THREE.MeshStandardMaterial({ color: '#c8503a', roughness: 1 }));
S.hooks.enter.push(() => { sock.removeFromParent(); });
const withSock = () => { const ry = wren.rotation.y; wren.rotation.y = 0; wren.updateMatrixWorld(true); wren.userData.attach('head', sock, V3(0.0, 0.265, 0.02)); sock.scale.setScalar(1.35); sock.rotation.set(0.1, 0.5, 1.45); wren.rotation.y = ry; };

// ================================================================ 1. The hole in the floor
async function sceneDrop() {
  await card('The Fifth Bed', 'Two in the morning', async () => { music.cue('home'); enter('dorm'); D.lamp(0.25); D.door.open(0); ['ADA', 'MIBS', 'WREN', 'CORDELIA', ''].forEach((n, i) => D.beds[i].name.set(n)); D.beds[4].name.set('N', 0.25); S.quill.visible = false; for (const [k, i] of [['ada', 0], ['mibs', 1], ['cordelia', 3]]) { await cast(k, D.beds[i].seat, { sit: 0.5 }); face(k, { relaxed: 1, happy: 0 }); P(k).userData.A.tilt = 0.2; } seat(wren, D.beds[2].seat, 0.5); comma(0.1, 1.5, 0.3); shot('open', true); });
  await say([
    [null, 'At two in the morning, Ada, Mibs and Cordelia were all asleep sitting up. They had been testing each other on synonyms. It happens.', { shot: 'open' }],
    [null, 'Scratch. Scratch. Scratch.', { shot: () => on('comma', { d: 1.3, up: 0.6 }), do: () => { FX.rustle(6, 0.18); P('comma').userData.S.mode = 'walk'; } }],
    ['wren', 'Comma? What is it? It’s the middle of the night.', { do: () => { P('comma').userData.S.mode = 'idle'; } }],
    [null, 'Comma was digging at the rug, right in the middle of the floor. She looked at Wren. She looked at the fifth bed. She looked at Wren again, as if Wren were being very slow.', { shot: [[-1.6, 1.4, 2.8], [0.1, 0.2, 1.4]], do: () => { FX.yip(); } }],
    ['wren', 'All right. All RIGHT. I’m looking.'],
  ]);
  shot([[-1.9, 1.6, 3.2], [0.2, 0.5, 0.9]], false, 1.2); wa.sit = 0; stand(wren, [0.0, 0, -0.9, 0]); await go('wren', 0.1, 0.55, 1.0, 0); S.quill.visible = true;
  const lid = new THREE.Group(), wd = new THREE.MeshStandardMaterial({ color: '#4a2e1c', roughness: 0.9 }), hole = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ color: '#05030a' })); hole.rotation.x = -Math.PI / 2; const frame = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.02, 1.12), wd); for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 1.0), wd); f.position.x = s * 0.25; const p = new THREE.Group(); p.position.x = -s * -0.5; f.position.x = -s * 0.25; p.add(f); lid.add(p); } frame.position.y = -0.004; const TD = new THREE.Group(); hole.position.y = 0.012; lid.position.y = 0.03; TD.add(frame, hole, lid); add(TD, 0.1, 0.014, 0.75);
  FX.click();
  await say([
    [null, 'There was a square cut into the floorboards. It had hinges. It was directly underneath her slippers.', { shot: [[-1.0, 1.2, 2.3], [0.1, 0.1, 0.7]] }],
    ['wren', 'Oh, Comma. You might have SAID.', { face: ['wren', { surprised: 0.8, happy: 0 }] }],
  ]);
  FX.creak(); shot([[-1.2, 1.4, 2.6], [0.1, 0.3, 0.7]], true); tween(0.25, k => { lid.children[0].rotation.z = 1.5 * k; lid.children[1].rotation.z = -1.5 * k; }); const cm = P('comma'); go('comma', 0.1, 0.95, 2); await wait(0.15); FX.whoosh(1.2); await tween(0.7, (k, r) => { wren.position.y = -2.2 * r * r; cm.position.y = -1.2 * r * r; }); wren.visible = cm.visible = false; await wait(0.5);
}

const TBL = [[2.3, 1.45, 4.35], [2.3, 0.62, 1.7]];
// ================================================================ 2. Tea with Nell
async function sceneTea() {
  await dark(async () => { music.cue('mystery'); enter('oub'); O.door.open(0); setGlow(0.12); S.quill.visible = true; wren.visible = true; comma(-0.6, 2.6, 2.6); P('comma').visible = false; shot('slide', true); }, 0.2);
  // down the slide, sitting, and out at the bottom
  const path = new THREE.CatmullRomCurve3([[-1.4, 3.0, 6.0], [-1.4, 1.95, 5.3], [-1.4, 0.8, 4.6], [-1.4, 0.2, 4.0], [-1.35, 0.06, 3.5], [-1.2, 0, 2.9]].map(p => V3(...p))); wa.sit = 1; wa.act = null; S.quill.visible = false; FX.whoosh(1.4); face('wren', { surprised: 1, happy: 0 }); await tween(1.5, (k, r) => { const p = path.getPoint(r * r * 0.4 + r * 0.6); wren.position.copy(p); wren.position.y = Math.max(-0.12, p.y - 0.12); wren.rotation.y = Math.PI + (r > 0.85 ? (r - 0.85) * 3 : 0); }); wa.sit = 0; wren.position.set(-1.2, 0, 2.9); FX.bonk(); P('comma').visible = true; S.quill.visible = true;
  await say([
    [null, 'Wren shot off the end of the slide and landed on her feet, entirely by accident. It was dark, and it smelled of old umbrellas.', { shot: [[0.9, 1.5, 1.0], [-1.2, 0.8, 3.2]] }],
    ['wren', 'Hello? Is anybody here?', { face: ['wren', { surprised: 0.5, happy: 0 }] }],
  ]);
  const nell = await cast('nell', [2.3, 0, 2.9, -1.4]); shot([[-0.6, 1.4, 1.2], [1.9, 0.95, 2.9]], true); await turnTo(wren, 1.5, 0.4);
  await say([
    ['nell', 'You FOUND it! Nobody ever finds it! Wait, wait, don’t look yet, it’s a mess. I need the lanterns. They only light if you spell at them.', { face: ['nell', { happy: 1 }], do: () => gesture('nell', 'clap') }],
  ]);
  await practice(9, 'Light the lanterns', { onCorrect: n => { setGlow(0.12 + n * 0.1); FX.chime(560 + n * 50); } }, [[0.3, 1.45, 0.3], [3.2, 2.0, 3.4]]); setGlow(1); music.cue('memory');
  await say([
    [null, 'One by one, strings of colored lanterns came alight. And Wren saw where she was.', { shot: 'open', do: () => { turnTo(wren, 2.6, 0.5); } }],
    [null, 'There were hills of odd socks. There were umbrellas, and books, and one of every pair of gloves. There was a whole staircase, going nowhere at all.', { shot: 'stairs' }],
    ['nell', 'It’s called an oubliette. It’s French, for a room where the only door is in the ceiling. This is where everything ends up when the memory of it’s been stolen. The socks didn’t go anywhere. It’s just that nobody’s looking for them.'],
    ['wren', 'You LIVE here?', { face: ['wren', { surprised: 0.7, happy: 0 }] }],
    ['nell', 'It’s lovely, really. I’ve got a hammock. I’ve got two thousand hats. Do you want some tea? Hello, I’m Nell, by the way. We’ve...'],
    ['wren', 'We’ve met. Haven’t we?', { face: ['wren', { sad: 0.3, happy: 0.3 }] }],
    [null, 'Nell stood quite still. In all that time, nobody had ever said that part for her.', { on: 'nell', face: ['nell', { surprised: 0.8, happy: 0.2 }] }],
  ]);
  await dark(async () => { wren.position.y = 0; seat(wren, O.stools[0], O.stoolTop); seat(P('nell'), O.stools[1], O.stoolTop); P('comma').position.set(2.3, 0, 2.5); P('comma').rotation.y = 0.2; shot(TBL, true); face('nell', { happy: 0.5 }); wa.face = null; }, 0.3);
  const N = [[1.95, 1.05, 2.75], [3.1, 0.82, 1.75]], WR = [[2.65, 1.05, 2.75], [1.5, 0.82, 1.75]];
  await say([
    [null, 'They had tea on top of an old trunk, sitting on two boxes. Comma sat between them with the smile of somebody whose plan has worked.', { shot: TBL }],
    ['wren', 'It was you on the train. It was your pillow. You’re in our room. I keep nearly having you, and then I look away, and it’s gone.', { shot: WR }],
    ['nell', 'It isn’t your fault. It gets stolen the moment you turn round. It’s been like that since I was nine.', { shot: N, face: ['nell', { relaxed: 0.4, happy: 0.1 }] }],
    ['wren', 'How old are you now?', { shot: WR }],
    ['nell', 'Nine.', { shot: N }],
    [null, 'She said it quite cheerfully. Then she pointed over Wren’s shoulder, at the wall.', { shot: N, do: () => gesture('nell', 'wave2', 1) }],
    [null, 'It was covered in little chalk marks. There was one for every day. They went up as high as a person could reach, and then they went on sideways.', { shot: 'marks' }],
    ['wren', 'Nell. That’s fifty YEARS.', { shot: WR, face: ['wren', { surprised: 0.8, sad: 0.4, happy: 0 }] }],
    ['nell', 'Is it? I stopped adding it up. You need somebody else to be old WITH. If nobody’s got you in mind, you just stop where you are.', { shot: N, face: ['nell', { sad: 0.5, happy: 0 }] }],
    ['wren', 'We found this. The Redactor dropped it. Does it mean anything to you?', { shot: WR, do: () => gesture('wren', 'raise', 1.5) }],
  ]);
  await paper('<h3 style="letter-spacing:.2em;text-align:center">&#9608;&#9608;&#9608;&#9608;&nbsp; LAR &nbsp;&#9608;&#9608;&#9608;</h3><p style="text-align:center"><i>(the rest has been stolen)</i></p>', 'Put it on the table', 'note');
  await say([
    [null, 'Nell didn’t touch it. She held her hand just over the top of it, the way you would over a candle.', { shot: TBL }],
    ['nell', 'That’s mine. That’s a bit of ME.', { shot: N, face: ['nell', { surprised: 0.7, sad: 0.4, happy: 0 }] }],
    ['nell', 'I used to have a whole other name after Nell. I can’t get hold of it. There’s just a hole where it was. But that’s a piece out of the middle.', { shot: N }],
    ['wren', 'There’s a photograph in our hall at home. There’s a girl with two plaits, and somebody’s stolen her out of it. She’s got her arm round my grandma.', { shot: WR, face: ['wren', { surprised: 0.5, happy: 0.2 }] }],
    ['nell', 'What’s your grandma called?', { shot: N }],
    ['wren', 'Rosalind. Rosalind Ashby.', { shot: WR }],
    [null, 'The teacup went down on the trunk with a very small click.', { shot: TBL, do: () => FX.click() }],
    ['nell', 'ROSIE! You’re ROSIE’S! Oh, I should have KNOWN! You’ve got her terrible hair!', { shot: N, face: ['nell', { happy: 1 }], do: () => gesture('nell', 'clap') }],
    ['nell', 'I waited for her to come and fetch me. I waited ages. But they’d stolen me out of her as well, hadn’t they? Is she... how is she?', { shot: N, face: ['nell', { happy: 0.2, sad: 0.5 }] }],
    ['wren', 'She isn’t here any more, Nell. She was really old. She was the best person I ever knew.', { shot: WR, face: ['wren', { sad: 0.7, happy: 0 }] }],
    [null, 'Nell was quiet for a while. The lanterns swung. Comma put her chin on Nell’s foot.', { shot: TBL }],
    ['nell', 'She got to be OLD. Good. She always wanted to. She was going to have a stick, and hit people’s ankles with it.', { shot: N, face: ['nell', { happy: 0.5, sad: 0.3 }] }],
    ['wren', 'She did. She HAD one. She called it Gerald.', { shot: WR, face: ['wren', { happy: 0.7, sad: 0.2 }] }],
    [null, 'And then they were both laughing, with their eyes full, at the same person, fifty years apart.', { shot: TBL, do: () => FX.giggle() }],
  ]);
  wa.face = null;
  await say([
    ['wren', 'I’m not going to let it steal you again. I’m going to write it down. Not on paper. Paper goes blank.', { shot: WR, face: ['wren', { angry: 0.3, happy: 0.2 }] }],
    ['nell', 'On what, then?', { shot: N }],
    ['wren', 'On ME.', { shot: WR }],
  ]);
  wa.face = null; await practice(8, 'Write it on your hand', { onCorrect: n => { sparkle(V3(1.75, 0.75, 1.85), '#9fd0ff', 8, 0.4); FX.rustle(1); } }, WR);
  await paper('<p style="font:italic 700 46px Georgia;text-align:center;margin:18px 0">NELL</p><p style="text-align:center">Written on the back of Wren’s left hand, in her very best starlight ink. Underneath it, smaller:</p><p style="text-align:center"><b>She is REAL. Go and find her.</b></p>', 'Blow on it till it dries', 'note', 1);
}

// ================================================================ 3. Out
async function sceneOut() {
  const bars = [];
  await dark(async () => { music.cue('unspeller'); enter('oub'); O.door.open(0); setGlow(1); S.quill.visible = true; stand(wren, [0.4, 0, 3.0, 0.8]); await cast('nell', [1.2, 0, 3.0, -0.8]); comma(0.9, 2.4, 0.2); shot([[0.8, 1.5, 0.9], [0.8, 0.9, 3.0]], true); }, 0.3);
  await say([
    [null, 'High above them, the round skylight went dark. Then it went darker.', { shot: 'up', do: () => { FX.eerie(); } }],
  ]);
  for (let k = 0; k < 4; k++) { const b = barMesh(1.6, 0.36, 0.1); b.rotation.x = Math.PI / 2; add(b, 0, 6.9, -0.5 + k * 0.34, 0); b.rotation.x = Math.PI / 2; FX.bar(); FX.bang(); bars.push(b); setGlow(1 - (k + 1) * 0.17); await wait(0.35); }
  await say([
    ['nell', 'It followed the paper! It wants its bit back!', { face: ['nell', { surprised: 0.9, happy: 0 }] }],
    ['wren', 'How do we get out? Back up the slide?'],
    ['nell', 'You can’t go UP it. I’ve tried it with jam on my shoes. There’s a door behind the sock hill, but it only opens if you carry something OUT, and nobody’s ever come in to do the carrying!', { shot: 'door' }],
  ]);
  shot('door', false, 1.4); go('nell', -3.5, 1.9, 2.2, -1.2); go('comma', -3.6, 2.9, 2.4); await go('wren', -4.0, 2.5, 2.2, -1.0); shot([[-1.7, 1.4, 1.7], [-4.4, 0.95, 2.5]], true);
  await graft({ job: 'The door only opens for a word that means to <b>carry out</b>.', parts: [['ex-', 'out'], ['port', 'carry'], ['inter-', 'between'], ['trans-', 'across']], answer: ['ex-', 'port'], makes: 'export', why: '<i>Ex-</i> is out, and <i>port</i> is carry. An <b>exit</b> is a way out, too. It’s the same little twig.', tries: { 'trans-+port': 'You’ve used that one on a train. It would carry you ACROSS. Into the wall.', 'inter-+port': 'Carry between? Between what? You’d be stuck in the doorway.' } });
  FX.rumble(2.5); music.cue('battle'); const socks = new THREE.Group(), cols = ['#c8503a', '#3a7a8a', '#d8a030', '#5a7a3a', '#8a5ab0', '#f0ece0']; const sg = new THREE.CapsuleGeometry(0.06, 0.2, 6, 10), list = []; for (let k = 0; k < 90; k++) { const m = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: cols[k % 6], roughness: 0.95 })); m.castShadow = true; m.userData = { x: -0.4 - Math.random() * 2.4, z: -2.6 + Math.random() * 1.6, y: 0.8 + Math.random() * 1.6, d: Math.random() * 0.5 }; m.position.set(m.userData.x, m.userData.y, m.userData.z); m.rotation.set(Math.random() * 6, Math.random() * 6, 0); socks.add(m); list.push(m); } add(socks, 0, 0, 0);
  const slide = r => list.forEach(m => { const u = m.userData, q = Math.max(0, Math.min(1, (r - u.d * 0.5) / 0.6)); m.position.x = u.x + q * 0.4; m.position.z = u.z + q * (2.4 + u.d); m.position.y = Math.max(0.06, u.y * (1 - q) + Math.abs(Math.sin(q * 14)) * 0.15 * (1 - q)); m.rotation.x += q < 1 && q > 0 ? 0.2 : 0; });
  shot([[-3.2, 1.5, 4.0], [-1.6, 0.7, 0]], true); tween(3.2, (k, r) => slide(r * 0.6));
  await say([
    ['nell', 'The socks! The whole HILL’S coming down! It’s an ' + B('avalanche') + '!', { shot: [[-3.2, 1.5, 4.0], [-1.6, 0.7, 0]], face: ['nell', { surprised: 1, happy: 0.3 }] }],
    ['wren', 'I am NOT being buried in SOCKS! Come ON, door!', { face: ['wren', { angry: 0.5, happy: 0.1 }] }],
  ]);
  wa.face = null; await castSpell(5, 'Find the way out', { shot: [[-1.5, 1.6, 1.4], [-4.7, 1.0, 2.9]], onCorrect: n => { O.door.open(n * 0.08); FX.creak(); }, onCast: (n, T, ok) => { if (ok) { tween(1.0, k => O.door.open(0.3 + k * 0.7)); setGlow(1); bars.forEach(b => { tween(0.8, k => { b.position.y = 6.9 + k * 0.4; b.scale.setScalar(1 - k * 0.98); }); }); } }, weak: m => `${m} words! The door opens a crack, and a sock falls through. Try for <b>5</b> in a row!` });
  O.door.open(1); shot([[-1.7, 1.4, 1.7], [-4.6, 0.95, 2.8]], true);
  await say([
    ['nell', 'It’s OPEN! I’ve never seen it open! Go on, quick, before you look at anything else!', { do: () => look(P('nell'), wren) }],
    ['wren', 'Come with me!', { shot: [[-2.4, 1.3, 1.7], [-4.0, 0.95, 2.5]] }],
    ['nell', 'I’ll be right behind you. I always am.', { face: ['nell', { happy: 0.5, sad: 0.3 }] }],
  ]);
  go('comma', -4.6, 2.85, 1.8); await go('wren', -4.6, 2.8, 1.8); tween(0.8, k => { wren.position.x = -4.6 - k * 0.5; wren.position.z = 2.8 + k * 0.28; }); await wait(0.4);
  await dark(async () => { music.cue('home'); enter('dorm'); D.lamp(1); S.quill.visible = true; D.beds[4].name.set('NE', 0.5); stand(wren, [1.5, 0, 2.2, Math.PI + 0.4]); D.door.open(1); await castAll([['ada', [0.5, 0, 0.7, 0.6]], ['mibs', [-0.4, 0, 1.2, 0.8]], ['cordelia', [1.0, 0, -0.2, 0.2]]]); comma(2.0, 1.7, -2.4); withSock(); shot('door', true); });
  D.door.open(0); FX.creak();
  await say([
    ['ada', 'WHERE have you BEEN? It’s five in the morning! We’ve looked in the bath!', { face: ['ada', { surprised: 0.6, happy: 0 }] }],
    ['mibs', 'You’ve got a sock on your head.', { face: ['mibs', { happy: 0.9 }] }],
    ['wren', 'I went down the... I fell into a...', { face: ['wren', { surprised: 0.5, sad: 0.3, happy: 0 }] }],
    [null, 'It had been there a moment ago. Lanterns. Tea. Somebody laughing. And now there was only a clean white space, with a draft blowing through it.', { on: 'wren' }],
    ['cordelia', 'What’s that on your hand?'],
    [null, 'Wren looked down. The ink was smudged, and it had a bit of sock fluff in it. But it was her own writing.', { on: 'wren', do: () => gesture('wren', 'raise', 2) }],
    ['wren', 'NELL. “She is REAL. Go and find her.”', { on: 'wren', face: ['wren', { surprised: 0.9, happy: 0.3 }] }],
    ['ada', 'Who’s Nell?'],
    ['wren', 'I don’t know. But I’d never lie to me about something like that.', { face: ['wren', { angry: 0.2, happy: 0.4 }] }],
    [null, 'On the plate above the fifth bed, there were two letters now.', { shot: [[2.3, 1.2, -0.8], [3.8, 0.98, -1.31]] }],
  ]);
}
C.begin([sceneDrop, sceneTea, sceneOut], { cue: 'home', start: ['dorm', 'open'], next: 'A Quillball match, in fog. Nobody can quite recall the rules.' });
