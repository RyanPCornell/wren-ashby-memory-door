// Chapter 2: Five Beds.
// The welcome feast, a new teacher who arrives underneath it, Cordelia's first try at being a friend, and a dormitory
// with one bed too many.
import { openChapter, B } from './chapter.js?v=1';
import { openHall, onBench, onChair } from './hallkit.js?v=1';
import { dorm } from './rooms2.js?v=1';
import { makeMoths, prop } from './folk.js?v=1';

const C = await openChapter({ id: 'ch2', loading: 'Lighting the candles...', blurb: 'A feast, a hat, and a bed that nobody can explain.', setup: async E => { const H = await openHall(E, { empty: [['star', -1, 5.4, 11], ['star', 1, 5.4, 11]] }); return { H, keepFog: true, opts: { stage: H.hall } }; }, rooms: (E, x) => ({ hall: x.H.room, dorm: dorm() }) });
const { THREE, V3, wait, wa, wren, E, R, S, FX, music, cast, castAll, comma, stand, seat, look, P, face, gesture, act, hop, go, on, say, sparkle, puff, add, dark, card, enter, place, shot, walkTo, turnTo, tween, castSpell, practice, extra0 } = C;
const H = extra0.H, fog = E.scene.fog, bg = E.scene.background; R.hall.box = [-2.2, 7.2, 3, 14]; S.hooks.enter.push(n => { const h = n === 'hall'; E.scene.fog = h ? fog : null; H.crowd.forEach(m => { m.visible = h; }); H.kids && E.kidMeshes.forEach(m => { m.visible = false; }); E.bloomBase = h ? 0.55 : 0.4; fill.intensity = h ? 1.2 : 0.35; wren.userData.on = null; });
const fill = new THREE.PointLight(0xffe6d0, 1.2, 7, 1.5); fill.position.set(0.6, 0.6, 0); E.camera.add(fill);

const Z = { theo: 6.2, wren: 7.2, ada: 8.2, mibs: 9.2 };
async function seatTable() { for (const k of ['theo', 'ada', 'mibs']) { const p = await cast(k, [2.2, 0.36, Z[k], Math.PI / 2]); onBench(p, Z[k]); } onBench(wren, Z.wren); }

// ================================================================ 1. The soup
async function sceneFeast() {
  await card('The Welcome Feast', 'The Hall of Echoes', async () => {
    music.cue('hall'); enter('hall'); S.quill.visible = false; await seatTable(); const v = await cast('vale', [0, 0.9, -26.3, 0]); onChair(v, 0); for (const [k, x] of [['nightingale', -2.2], ['brack', 2.2]]) onChair(await cast(k, [x, 0.9, -26.3, 0]), x); comma(1.72, 7.7, 0.4); shot('wide', true);
  });
  await say([
    [null, 'The Hall of Echoes was exactly as Wren had left it: ten thousand candles, four long tables ' + B('festooned') + ' with silver, and a ceiling with real stars in it.', { shot: 'wide' }],
    ['mibs', 'I missed you, ceiling! I missed you, spoons!'],
    ['theo', 'Is it me, or are there a lot of labels missing? The salt says nothing. That’s either a ' + B('turducken') + ' or a hat. This one just says “MAY CONTAIN.”'],
    ['vale', 'Welcome back, all of you. I have three notices. First: breakfast is at eight. Second: several words have been stolen over the summer. If you notice that you have lost one, please do not panic. Tell a teacher, and stay out of the gravy.', { shot: 'valeFar' }],
    ['ada', 'Stay out of the gravy?'],
    ['wren', 'I think somebody lost the word “stairs.”'],
    ['vale', 'And third. We have a new teacher this year, for a new class. ' + 'She should have been here an hour ago. She said she would be coming... up.', { shot: 'valeFar' }],
    ['theo', 'A new teacher. Last year’s new teacher tried to eat the word LIGHT.', { face: ['theo', { surprised: 0.6, happy: 0 }] }],
    ['ada', 'We should be ' + 'fair about it. New teachers are evil only fifty percent of the time. That’s one out of two.'],
  ]);
  await practice(8, 'Light the feast', { onCorrect: n => { H.hall.flare.amt = 0.5; H.hall.flare.col.set('#ffd28a'); } }, [[4.75, 2.1, 10.6], [2.0, 1.0, 6.2]]);
  // a serving trolley with a tureen of soup on it. Then the floor begins to bulge.
  const X = 0.35, ZZ = 7.6, tu = prop.soup(), cartG = new THREE.Group(), wd = new THREE.MeshStandardMaterial({ color: '#6a4426', roughness: 0.7 }); const tb = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wd); m.position.set(x, y, z); m.castShadow = true; cartG.add(m); }; tb(0.7, 0.04, 0.6, 0, 0.5, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) tb(0.04, 0.5, 0.04, a * 0.31, 0.25, b * 0.26); add(cartG, X, 0, ZZ); add(tu, X, 0.52, ZZ);
  const earth = new THREE.MeshStandardMaterial({ color: '#5a3c28', roughness: 1, flatShading: true }), mound = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 2), earth); mound.receiveShadow = mound.castShadow = true; mound.scale.set(1, 0.01, 1); add(mound, X, -0.02, ZZ); const slabs = []; for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283, m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.36), new THREE.MeshStandardMaterial({ color: '#7a7484', roughness: 0.9 })); m.castShadow = true; m.userData.a = a; add(m, X + Math.sin(a) * 0.5, -0.09, ZZ + Math.cos(a) * 0.5, a); slabs.push(m); }
  const SOUP = [[1.35, 1.35, 9.6], [X, 0.75, ZZ]];
  await say([
    [null, 'The candles flared, and the food arrived. It came on wooden trolleys, rolling along by themselves. The first one was carrying the soup.', { shot: SOUP }],
    ['theo', 'Finally. Soup. And after that, ' + B('sorbet') + '. Nothing bad ever happens to soup.'],
  ]);
  FX.rumble(3); shot(SOUP, true); await tween(1.4, (k, r) => { tu.position.x = X + Math.sin(r * 60) * 0.012; tu.rotation.z = Math.sin(r * 40) * 0.05; });
  const rad = await cast('radish', [X, -1.75, ZZ, 0.5]); FX.bang(); await tween(1.1, k => { mound.scale.y = 0.01 + k * 0.42; mound.scale.x = mound.scale.z = 0.5 + k * 0.5; slabs.forEach(m => { m.position.y = -0.08 + k * 0.2; m.rotation.x = k * 0.6; m.position.x = X + Math.sin(m.userData.a) * (0.5 + k * 0.4); m.position.z = ZZ + Math.cos(m.userData.a) * (0.5 + k * 0.4); }); cartG.position.y = k * 0.3; cartG.rotation.z = k * 0.5; cartG.position.x = X - k * 0.95; cartG.position.z = ZZ - k * 0.3; tu.position.y = 0.52 + k * 0.1; });
  FX.grow(); mound.scale.y = 0.2; shot([[1.5, 1.6, 10.2], [X, 1.05, ZZ]], false, 1.4); await tween(2.2, k => { rad.position.y = -1.75 + k * 1.87; tu.position.y = Math.max(0.6, rad.position.y + 1.42); tu.position.x = X; tu.rotation.z = 0; });
  await say([
    [null, 'The flagstones popped up like toast. The soup rose slowly into the air. It was sitting on a hat.', { shot: [[1.5, 1.6, 10.2], [X, 1.05, ZZ]] }],
    [null, 'Under the hat was a small, muddy, delighted person with a radish in her hatband.', { shot: () => on('radish', { side: 0.5 }) }],
    ['radish', 'Am I late? I took a left at the turnips. Oh, I AM sorry, is this somebody’s soup?'],
    ['vale', 'Students, this is Professor Odelia Radish. She will be teaching Wordroots.', { shot: 'valeFar' }],
    ['radish', 'Hello, hello! Yes! Wordroots! Where words come FROM! They grow, you know. They’ve got ' + 'roots, every one of them. Mine has. <i>Radish</i> comes from <i>radix</i>, which is the Latin for “root.” So my name is Professor Root, and I teach Roots, and I came in by the roots. Isn’t that ' + B('gratifying') + '?', { do: () => gesture('radish', 'wave2') }],
    [null, 'She gave a deep and happy bow. This was a mistake.', { shot: [[1.5, 1.6, 10.2], [X, 1.0, ZZ]], do: () => { tween(0.55, (k, r) => { tu.position.x = X + r * 0.75; tu.position.y = 1.54 + Math.sin(r * 2.2) * 0.2 - r * r * 1.35; tu.position.z = ZZ + r * 0.5; tu.rotation.z = -r * 2.0; }).then(() => { FX.splash(); tu.position.y = 0.12; add(prop.puddle('#d8803a', 0.6), X + 1.0, 0.03, ZZ + 0.6); puff(V3(X + 1, 0.3, ZZ + 0.6), '#ffb46a', 8, 0.3); }); } }],
    ['theo', 'The soup. She got the soup.', { face: ['theo', { sad: 0.9, happy: 0 }] }],
    ['ada', 'New teacher. Comes out of the ground at night. Knows everything about words. I’m starting a list.', { face: ['ada', { angry: 0.2, happy: 0 }] }],
  ]);
  look(P('radish'), V3(0, 0, -20), 0.8); const cor = await cast('cordelia', [0.9, 0, 12.6, Math.PI]); go('cordelia', 1.35, 9.95, 1.2, Math.PI * 0.72);
  await say([
    [null, 'Somebody was walking over from the Ember table. She had excellent posture, and she walked as if there ought to be some ' + B('pageantry') + '.', { shot: [[-0.9, 1.5, 8.2], [1.2, 0.95, 10.4]] }],
    ['cordelia', 'Good evening. I have decided that we are friends now.'],
    ['mibs', 'YAY!', { do: () => gesture('mibs', 'raise') }],
    ['cordelia', 'I’ve never done it before, so I made a list. One: say something nice. Theo, your toad is less damp than last year.', { face: ['cordelia', { relaxed: 0.4, happy: 0.1 }] }],
    ['reginald', 'Croak.', { shot: () => on('theo', { d: 0.9, up: 0.2 }), do: () => FX.croak() }],
    ['cordelia', 'Two: tell them your faults, so we can skip ahead. Wren, you hum when you’re scared. Ada, you correct people in their sleep. Three: share a secret.'],
    ['cordelia', 'Here it is. Last night, somebody stole the word CEILING from the Ember dormitory. Now we haven’t got one. It rained on me until four in the morning.', { face: ['cordelia', { sad: 0.6, happy: 0 }] }],
    ['wren', 'Then come and stay with us! We’ve got... how many beds have we got?', { face: ['wren', { happy: 0.8 }] }],
    ['ada', 'Three of us, so four beds, I suppose. There’s usually a spare.'],
    [null, 'Under the table, Comma sneezed, the way she did when somebody got a sum wrong.', { shot: () => on('comma', { d: 1.2 }), do: () => FX.yip() }],
  ]);
}

// ================================================================ 2. Five beds
const WHO = ['ada', 'mibs', 'wren', 'cordelia'];
async function setDorm() { const D = R.dorm; enter('dorm'); D.lamp(1); D.door.open(0); D.cob.visible = true; ['ADA', 'MIBS', 'WREN', 'CORDELIA', ''].forEach((n, i) => D.beds[i].name.set(n)); S.quill.visible = true; }
async function sceneBeds() {
  const D = R.dorm;
  await card('Starlight Tower', 'The top of the stairs, past the sleeping knight', async () => { music.cue('home'); await setDorm(); D.beds[3].name.set(''); for (const [k, i] of [['ada', 0], ['mibs', 1]]) await cast(k, D.beds[i].seat, { sit: 0.5 }); await cast('cordelia', [0.9, 0, 0.6, 2.4]); stand(wren, [-0.1, 0, 0.5, Math.PI]); comma(-0.6, 0.7, 2.4); shot('open', true); });
  await say([
    [null, 'The girls’ dormitory was round, like the tower, with a stove that muttered and a ceiling full of painted stars.', { shot: 'open' }],
    ['mibs', 'This one’s mine! It’s the bounciest!'],
    ['cordelia', 'It’s very... ' + B('commodious') + '. Like being inside a large hat. I’ll take that one.', { do: () => { look(P('cordelia'), D.beds[3].head); } }],
    ['ada', 'One, two, three, four. Good. That’s everybody.', { do: () => gesture('ada', 'raise') }],
    ['wren', 'Five.', { do: () => look(wren, V3(2.6, 0, -1.8)) }],
    ['ada', 'What?'],
    ['wren', 'There are FIVE beds.', { shot: 'beds' }],
    [null, 'They all looked. There were five beds. There had been five beds last year, too. They had slept in this room for a whole year, and not one of them had ever noticed.', { shot: 'beds' }],
    ['cordelia', 'Perhaps it’s for decoration.'],
  ]);
  shot([[0.9, 1.4, -0.1], [2.5, 0.65, -1.5]], false, 1.6); go('cordelia', 0.2, 1.2, 1, 2.2); await go('wren', 1.35, -0.95, 1.0); await look(wren, D.beds[4].head);
  await say([
    [null, 'There was a cobweb on the headboard, and no name on the plate. But when Wren put her hand on the quilt, it was warm.', { shot: 'fifth', do: () => { gesture('wren', 'raise', 1.2); } }],
    ['wren', 'Somebody’s been sleeping here. Somebody was here this MORNING.', { face: ['wren', { surprised: 0.8, happy: 0 }] }],
    [null, 'Comma jumped up on the fifth bed, turned round three times, and lay down, as if she had done it a hundred times before.', { shot: [[2.1, 1.45, -0.3], [2.7, 0.7, -1.8]], do: () => { const c = P('comma'), b = D.beds[4], to = V3(b.seat[0] + 0.1, 0.53, b.seat[2] - 0.1), a = c.position.clone(); tween(0.9, (k, r) => { c.position.lerpVectors(a, to, r); c.position.y += Math.sin(r * Math.PI) * 0.5; c.rotation.y += 0.12; }).then(() => { c.position.copy(to); c.rotation.y = b.seat[3]; FX.pop(); }); } }],
  ]);
  FX.creak(); D.door.open(0); shot('door', true); tween(0.8, k => D.door.open(k)); const nell = await cast('nell', [2.1, 0, 3.15, Math.PI + 0.5]); await go('nell', 1.7, 2.3, 0.9, Math.PI + 0.5); look(wren, nell); look(P('cordelia'), nell); D.door.open(0);
  await say([
    ['nell', 'Oh good, you’re all here! Hello! I’m Nell. We’ve met. Eleven times.', { do: () => gesture('nell', 'wave') }],
    ['mibs', 'Hi, Nell! I’m Mibs!'],
    ['nell', 'I know! You snore. It’s a nice snore. It sounds like a bee reading a newspaper.'],
    ['wren', 'Is this your bed? Why isn’t your name on it?'],
    ['nell', 'It was. It keeps getting taken off. I’ve stopped asking for new ones. Excuse me, Comma, shove up.', { face: ['nell', { happy: 0.3, relaxed: 0.3 }] }],
    ['cordelia', 'How very odd. Do you mind? I’m trying to make friends, and I only planned for three.'],
  ]);
  await go('nell', 1.55, -0.6, 1.1); const bd = D.beds[4].seat; seat(nell, bd, 0.5); wa.face = null; P('comma').position.x -= 0.28;
  await say([
    [null, 'She sat down on the fifth bed, and for a minute there were exactly the right number of people in the room.', { shot: [[-0.6, 1.7, 1.6], [0.9, 0.75, -1.6]] }],
    ['wren', 'Nell, how long have you been at Quillmoor?', { on: 'wren' }],
    ['nell', 'Oh, ages. What year is it?'],
    [null, 'Before anyone could answer, something tapped at the window.', { shot: 'window', do: () => { FX.click(); setTimeout(FX.click, 300); setTimeout(FX.click, 600); } }],
  ]);
}

// ================================================================ 3. The pillow fight
async function scenePillows() {
  const D = R.dorm, NM = ['ADA', 'MIBS', 'WREN', 'CORDELIA', '']; let moths;
  await dark(async () => { music.cue('battle'); await setDorm(); await castAll([['ada', [-1.3, 0, 0.2, 0.2]], ['mibs', [-0.65, 0, -0.5, 0.1]], ['cordelia', [0.95, 0, 0.5, -0.1]], ['nell', [0.45, 0, -0.55, 0]]], {}); stand(wren, [-0.05, 0, 0.4, 0]); for (const k of ['wren', 'ada', 'mibs', 'cordelia', 'nell']) P(k).rotation.y = Math.PI; comma(1.6, 1.0, -2.4); moths = add(makeMoths(30), 0, 0, 0, 0, 'moths'); moths.userData.jump(V3(0, 2.6, -4.0)); moths.userData.S.spread = 0.5; shot('window', true); });
  FX.rustle(14, 0.14); tween(2.2, k => { moths.userData.aim.set(0, 2.5 - k * 0.2, -3.8 + k * 2.6); moths.userData.S.spread = 0.5 + k * 0.9; });
  await say([
    [null, 'The window blew open, and the night came in. It was folded out of paper, and it had wings.', { shot: 'window', cut: false }],
    ['mibs', 'MOTHS! Paper moths! They’re so PRETTY!', { face: ['mibs', { surprised: 0.7, happy: 0.8 }] }],
    ['nell', 'They’re Blanks! They’ve come for the names! Look at the beds!', { do: () => look(P('nell'), V3(-2, 0, -2)) }],
  ]);
  for (const i of [0, 1, 2, 3]) { const h = D.beds[i].head; shot([[h.x * 0.35, 1.4, h.z * 0.35 + 0.6], [h.x, 0.95, h.z]], i === 0, 2.4); await tween(0.5, k => moths.userData.aim.lerp(V3(h.x * 0.85, 1.15, h.z * 0.85), 0.2)); moths.userData.S.spread = 0.5; FX.rustle(5, 0.12); await wait(0.45); D.beds[i].name.set(''); FX.snap(); await wait(0.25); }
  await say([
    [null, 'The moths settled on the name plates, one after another, and when they flew up again, the plates were bare.', { shot: 'beds' }],
    ['cordelia', 'That is MY name! My mother had that embroidered on EVERYTHING!', { face: ['cordelia', { angry: 0.7, happy: 0 }] }],
    ['ada', 'What do we fight moths with? Think! A good ' + B('stratagem') + ' needs three steps! There’s nothing in the rulebook about moths!'],
    [null, 'Nell had already picked one up. It was large, and white, and stuffed with goose feathers.', { on: 'nell', do: () => { const p = prop.pillow(); p.name = 'pil'; P('nell').add(p); p.position.set(0, 0.92, 0.26); act('nell', null); } }],
    ['nell', 'I’ve been waiting for YEARS for somebody to have one of these with.', { face: ['nell', { happy: 1 }] }],
  ]);
  const nl = P('nell').getObjectByName('pil'); if (nl) nl.visible = false;
  const THROW = ['nell', 'mibs', 'cordelia', 'ada', 'wren']; let k0 = 0;
  const fling = () => { const w = P(THROW[k0++ % 5]), p = prop.pillow(['#f6f0e6', '#e8dcf6', '#dcecf6'][k0 % 3]); S.room.g.add(p); S.people.push(p); const a = w.position.clone().add(V3(0, 1.1, 0)), b = moths.userData.aim.clone().add(V3((Math.random() - 0.5) * 0.8, 0.1, (Math.random() - 0.5) * 0.6)); w.userData.A.gesture = 'raise'; setTimeout(() => { w.userData.A.gesture = null; }, 450); FX.whoosh(0.5); tween(0.5, (k, r) => { p.position.lerpVectors(a, b, r); p.position.y += Math.sin(r * Math.PI) * 0.4; p.rotation.x += 0.2; p.rotation.z += 0.13; }).then(() => { FX.poof(); puff(b, '#ffffff', 7, 0.22); const y0 = b.y; tween(0.6, (k, r) => { p.position.y = y0 - (y0 - 0.12) * r * r; p.rotation.x += 0.1; }); }); };
  moths.userData.aim.set(0.1, 1.65, -1.5); moths.userData.S.spread = 1.3; shot([[0.3, 1.9, 3.3], [0, 1.15, -1.2]], true); for (let k = 0; k < 4; k++) { fling(); await wait(0.28); }
  await castSpell(5, 'Pillow fight!', { shot: [[0.3, 1.9, 3.3], [0, 1.1, -1.2]], onCorrect: () => { fling(); setTimeout(fling, 180); }, onCast: (n, T, ok) => { if (ok) { moths.userData.S.speed = 2; tween(1.8, k => { moths.userData.aim.set(0, 1.65 + k * 0.9, -1.5 - k * 3.4); moths.userData.S.spread = 1.3 - k * 1.0; }).then(() => { moths.visible = false; }); } }, weak: m => `${m} words, and a lot of feathers! Try for <b>5</b> in a row!` });
  music.cue('home'); await wait(0.6);
  await say([
    [null, 'There were feathers in the stove. There were feathers in Cordelia’s ears. But the moths were going out of the window a great deal faster than they had come in.', { shot: 'open' }],
    ['cordelia', 'Is THAT what friends do? Why did nobody tell me?', { face: ['cordelia', { happy: 0.9 }], do: () => gesture('cordelia', 'clap') }],
    ['ada', 'Quick, Wren! The plates! Spell the names back on before the gaps set!'],
  ]);
  await practice(8, 'Name the beds', { onCorrect: n => { const i = Math.min(3, Math.floor((n - 1) / 2)); for (let j = 0; j <= i; j++) D.beds[j].name.set(NM[j]); FX.chime(700 + n * 40); } }, 'beds');
  NM.forEach((n, i) => i < 4 && D.beds[i].name.set(n)); FX.creak(); tween(0.7, k => D.door.open(k)); await cast('theo', [2.1, 0, 3.15, Math.PI + 0.5]); await go('theo', 1.5, 2.2, 1.2, Math.PI + 0.5);
  await say([
    ['theo', 'I heard screaming! I came to rescue you! I brought Reginald!', { do: () => ['wren', 'ada', 'mibs', 'cordelia', 'nell'].forEach(k => look(P(k), P('theo'))) }],
    ['mibs', 'You missed it! It was the best ' + B('squabble') + ' EVER!'],
    ['theo', 'Oh. Who’s everybody? One, two, three, four... five. Who’s she?'],
    ['nell', 'Hello! I’m Nell. We’ve met.'],
  ]);
  music.cue('mystery'); await dark(async () => { P('nell').visible = false; P('theo').visible = false; D.door.open(0); D.lamp(0.25); for (const [k, i] of [['ada', 0], ['mibs', 1], ['wren', 2], ['cordelia', 3]]) seat(P(k), D.beds[i].seat, 0.5); D.beds[4].name.set('N', 0.25); P('comma').position.set(D.beds[4].seat[0], 0.53, D.beds[4].seat[2] - 0.2); P('comma').rotation.y = D.beds[4].seat[3]; shot('beds', true); });
  await say([
    [null, 'Later, when the lamp was low, Wren sat on the edge of her bed and counted again.', { shot: 'beds' }],
    ['wren', 'Ada? Who were we just talking to?'],
    ['ada', 'Theo. He came to rescue us.'],
    ['wren', 'After that. Before that. There was somebody who threw the first pillow.', { face: ['wren', { surprised: 0.3, sad: 0.3, happy: 0 }] }],
    [null, 'Ada thought about it for a long time, which was not like her. “No,” she said at last. “I don’t think so. Good night, Wren.”', { on: 'ada', side: 0.5 }],
    [null, 'Comma was still on the fifth bed. And on the plate above her, very faint, as though somebody were trying to write from the other side, there was one letter.', { shot: [[1.2, 1.35, -0.2], [3.3, 0.8, -1.2]] }],
    [null, 'It was an N.', { shot: [[2.3, 1.2, -0.8], [3.8, 0.98, -1.31]] }],
  ]);
}
C.begin([sceneFeast, sceneBeds, scenePillows], { cue: 'hall', start: ['hall', 'wide'], next: 'Down past the kitchens, under the turnips, the roots are waiting.' });
