// Chapter 5: The Redactor.
// A Thursday has been crossed out. Professor Nightingale teaches them how to cross it back in, and that night, after
// curfew, they meet whoever is holding the pen.
import { openChapter, B } from './chapter.js?v=1';
import { stairhall, spellcraft } from './rooms3.js?v=1';
import { barMesh, makeRedactor, prop } from './folk.js?v=1';

const C = await openChapter({ id: 'ch5', loading: 'Sharpening the pencils...', blurb: 'There is no Thursday this week. Please do not ask where it went.', rooms: () => ({ class: spellcraft(), hall: stairhall() }) });
const { THREE, V3, wait, wa, wren, R, S, FX, music, graft, cast, castAll, comma, stand, seat, look, P, face, gesture, go, on, say, sparkle, puff, add, card, dark, enter, place, shot, turnTo, tween, castSpell, practice } = C;
const K = R.class, H = R.hall; K.box = [-3.6, 3.6, -4.2, 4.6]; H.box = [-7.2, 7.2, -4.2, 9.4];
const BZ = -4.9, BOARD = [[0.9, 1.75, -1.7], [0, 1.95, -5]];

// ================================================================ 1. The barred Thursday
async function sceneClass() {
  let bar;
  await card('Counterspelling', 'Friday, the day after Wednesday', async () => { music.cue('hall'); enter('class'); K.board.clear(); K.board.title('This week', ''); ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', '(LAUNDRY)'].forEach(w => K.board.add(w)); S.quill.visible = true; for (const k of ['theo', 'mibs', 'ada', 'cordelia']) { const [x, , z, ry] = K.spots[k]; await cast(k, [x, 0, z, ry], { sit: 0.5 }); } { const [x, , z, ry] = K.spots.wren; seat(wren, [x, 0, z, ry], 0.5); } await cast('nightingale', [1.35, 0, -2.75, -0.25]); comma(0.2, 1.0, Math.PI);
    bar = barMesh(1.05, 0.2, 0.06); add(bar, -1.45, 1.875, BZ + 0.06); shot('open', true); });
  await say([
    [null, 'On Friday morning, Professor Nightingale was standing at the board with her arms folded. She was looking at it the way most people look at a slug.', { shot: 'open' }],
    ['nightingale', 'Yesterday was crossed out.', { face: ['nightingale', { angry: 0.2, happy: 0 }] }],
    [null, 'It was true. There was Monday, and Tuesday, and Wednesday. And then there was a thick black bar.', { shot: BOARD }],
    ['nightingale', 'All of it. The whole school went to bed on Wednesday and got up this morning. Nobody has done yesterday’s homework, because nobody HAD a yesterday. And it was my birthday.'],
    ['mibs', 'Oh NO. Happy birthday!', { face: ['mibs', { sad: 0.6, happy: 0 }] }],
    ['nightingale', 'Thank you, Miss Castillo. I was going to have a bun. This is not a ' + B('haphazard') + ' theft. Somebody is stealing words on purpose, and these bars are the mark of it. It is called redacting. The answer to it is called Counterspelling.'],
    ['ada', 'How do you counter a bar?', { do: () => gesture('ada', 'raise') }],
    ['nightingale', 'You look underneath. A thief can take a word. It is a great deal harder to take where the word CAME from. <i>' + B('Evanescent') + '</i>, Mr. Okoro. What does it mean?'],
    ['theo', 'Um. Something that doesn’t last? It vanishes?', { face: ['theo', { surprised: 0.4, happy: 0 }] }],
    ['nightingale', 'From the Latin for “to disappear.” You see? You knew it by its family. <i>' + B('Manacle') + '</i>. Miss Thorne?'],
    ['cordelia', 'A sort of handcuff. It means “little hand.” I know because Grandmama has some.', { face: ['cordelia', { happy: 0.3 }] }],
    ['theo', 'WHY has your grandmama got some?'],
    ['cordelia', 'We don’t ask.'],
    ['nightingale', 'And <i>curfew</i>. Old French for “cover the fire.” A bell rang at night, so that nobody would burn the town down. I mention it because some people in this room think it means “the time we go exploring.” Quills up.', { face: ['nightingale', { angry: 0.1, happy: 0.1 }], do: () => look(P('nightingale'), wren) }],
  ]);
  await practice(9, 'Counterspelling', { onCorrect: n => { if (n % 9) bar.scale.x = Math.max(0.1, 1 - n * 0.1); bar.position.x = -1.45 - (1 - bar.scale.x) * 0.5; FX.crunch(); } }, BOARD);
  bar.visible = false; FX.ding(); puff(V3(-1.4, 1.9, BZ + 0.2), '#ffe2a0', 10, 0.3);
  await say([
    [null, 'The bar cracked from end to end and dropped off the board in crumbs. Underneath it, good as new, was THURSDAY.', { shot: BOARD }],
    ['nightingale', 'Adequate.', { face: ['nightingale', { happy: 0.3 }] }],
    ['ada', 'She said ADEQUATE. That’s the nicest thing she’s ever said to anyone.'],
    ['nightingale', 'It will now be yesterday until lunchtime. You may each have a bun. And nobody, under any circumstances, is to leave the dormitories tonight. I shall ' + B('chastise') + ' anyone who does. In alphabetical order.'],
    ['wren', 'So we’re going out tonight, then.', { on: 'wren', face: ['wren', { happy: 0.5 }] }],
    ['ada', 'Obviously. Radish moves about at night. If she’s innocent, we’ll prove it. If she isn’t, at least I’ll have been right.'],
  ]);
}

// ================================================================ 2. After curfew
let red; const run = { on: 0, a: 0, gap: 1.5, list: [] };
const tickRun = dt => { if (!run.on) return; run.a += dt * 0.78; const at = (a, p, sc = 1) => { p.position.x = Math.sin(a) * 4.0 * sc; p.position.z = 3.1 + Math.cos(a) * 3.4 * sc; p.rotation.y = Math.atan2(Math.cos(a) * 4.0, -Math.sin(a) * 3.4); }; run.list.forEach((p, i) => at(run.a - i * 0.2, p, i % 2 ? 0.86 : 1.06)); at(run.a - run.gap, red); red.rotation.y = Math.atan2(5.4 - red.position.x, 9.2 - red.position.z) * 0.7; };
async function sceneRun() {
  const CREW = ['ada', 'theo', 'mibs', 'cordelia'];
  await card('Cover the Fire', 'Ten minutes past curfew', async () => { music.cue('mystery'); enter('hall'); H.plaque.set('A PORTRAIT OF LADY PEMBERLY'); H.armors.forEach(a => { a.userData.visor = 0; a.userData.rattle = 0; }); H.fly.userData.swing = 0; H.door.seam.opacity = 0; S.CAST.pemberly = { p: H.pemPerson }; S.quill.visible = true; stand(wren, [5.0, 0, 2.4, -2.1]); await castAll([['ada', [5.6, 0, 2.9, -2.1]], ['theo', [5.4, 0, 3.6, -2.2]], ['mibs', [6.1, 0, 2.3, -2.0]], ['cordelia', [6.2, 0, 3.3, -2.1]]]); comma(4.5, 2.9, -2.1);
    red = add(makeRedactor(), 0, 3.4, -9.6, 0, 'redactor'); red.visible = false; shot([[2.9, 1.6, 0.4], [5.6, 0.9, 2.9]], true); });
  await say([
    [null, 'They hid beside the suits of armor, which is the proper place to hide in any castle.', { shot: [[2.9, 1.6, 0.4], [5.6, 0.9, 2.9]] }],
    ['cordelia', 'I’ve never broken a rule on PURPOSE before. I’ve brought a list of excuses.', { face: ['cordelia', { happy: 0.5, surprised: 0.3 }] }],
    ['theo', 'What’s number one?'],
    ['cordelia', '“I am sleepwalking.” Number two is “So are they.”'],
    ['wren', 'Shh. Somebody’s coming.'],
  ]);
  const rad = await cast('radish', [-5.6, -1.9, 1.2, 1.0]); FX.rumble(1); shot([[-3.0, 1.4, 3.6], [-5.5, 0.9, 1.2]], true); await tween(1.3, k => { rad.position.y = -1.9 + k * 1.9; }); FX.pop();
  await say([
    [null, 'Professor Radish came up out of the floor like a very cautious mushroom. She looked left. She looked right. She picked up one end of the rug and looked under that.', { shot: [[-3.0, 1.4, 3.6], [-5.5, 0.9, 1.2]] }],
    ['radish', 'Roots are cold all along this side. It’s in the castle. Oh, my poor dears, it’s already IN.', { face: ['radish', { sad: 0.6, happy: 0 }] }],
  ]);
  await tween(1.0, k => { rad.position.y = -1.9 * k; }); rad.visible = false; FX.pop();
  await say([
    ['ada', 'WHAT’S in?', { face: ['ada', { surprised: 0.6, happy: 0 }] }],
    [null, 'And all along the hall, one after another, the torches burned low.', { shot: [[2.4, 1.6, 6.2], [-0.4, 3.4, -8.0]], do: () => { FX.eerie(); } }],
  ]);
  red.visible = true; red.userData.S.mode = 'glide'; music.cue('unspeller'); shot([[2.2, 1.5, 3.4], [0, 3.0, -7]], true); const r0 = red.position.clone(); await tween(3.6, k => { red.position.set(0, 3.4 * (1 - k), r0.z + (-1.4 - r0.z) * k); });
  red.userData.S.mode = 'idle';
  await say([
    [null, 'Something was coming down the grand staircase. It wasn’t using the stairs.', { shot: [[2.4, 1.5, 2.4], [0, 1.4, -1.4]] }],
    [null, 'It was tall, and it was made entirely of thick black lines, the sort you draw through a word when you don’t want anybody to read it. It made a small dry sound, like a pen.', { shot: [[1.0, 1.0, 1.2], [0, 1.6, -1.4]], do: () => FX.rustle(4, 0.2) }],
  ]);
  shot('plaque', true); red.userData.S.reach = 1; FX.bar(); const pb = barMesh(0.72, 0.1, 0.03); add(pb, -7.9, 1.92, 2.45, Math.PI / 2); pb.scale.x = 0.02; await tween(0.6, k => pb.scale.x = 0.02 + 0.98 * k); red.userData.S.reach = 0;
  await say([
    ['pemberly', 'Good heavens! You there, you tall person! I am Lady... I am the Lady... Who AM I?', { shot: 'pem' }],
    ['theo', 'It stole her NAME. It just reached out and crossed it off.', { face: ['theo', { surprised: 1, happy: 0 }] }],
    ['ada', 'Redactor. It’s a REDACTOR. I thought they were only in books.'],
    [null, 'Theo’s toad chose that moment to say what he thought about it.', { shot: () => on('theo', { d: 1.0, up: 0.28 }), do: () => FX.croak() }],
    [null, 'The tall shape stopped. Very slowly, it turned round. It had two white lines where its eyes should be.', { shot: [[1.7, 1.5, 0.6], [0, 1.75, -1.4]], do: () => turnTo(red, 1.0, 0.8) }],
    ['wren', 'RUN!', { face: ['wren', { surprised: 1, happy: 0 }] }],
  ]);
  music.cue('battle'); wa.face = null; run.list = [wren, ...CREW.map(P), P('comma')]; run.a = 1.2; run.gap = 2.2; run.on = 1; S.extra.add(tickRun); red.userData.S.mode = 'glide'; red.userData.S.reach = 1; [wren, ...CREW.map(P)].forEach(p => { p.userData.A.speed = 3; }); P('comma').userData.S.mode = 'walk';
  const CH = [[5.4, 3.0, 9.2], [-0.4, 0.8, 2.6]]; shot(CH, true); await wait(0.6);
  await practice(10, 'Run!', { onCorrect: n => { run.gap = Math.min(2.9, 1.9 + n * 0.1); FX.whoosh(0.4); } }, CH);
  await say([
    [null, 'They ran round the rug. They ran round the rug again. It is surprising how long you can be chased round a rug.', { shot: CH }],
    ['cordelia', 'I am SLEEPWALKING! I am SLEEPWALKING!', { shot: CH }],
    ['ada', 'It doesn’t CARE!', { shot: CH }],
    ['wren', 'The doors! Head for the DOORS!', { shot: CH }],
  ]);
  run.on = 0; S.extra.delete(tickRun); [wren, ...CREW.map(P)].forEach(p => { p.userData.A.speed = 0; });
}

// ================================================================ 3. Between, and break
async function sceneStop() {
  const CREW = [['ada', [1.0, 0, 8.6, Math.PI]], ['theo', [-0.85, 0, 8.7, Math.PI]], ['mibs', [-1.6, 0, 8.5, Math.PI - 0.2]], ['cordelia', [1.75, 0, 8.6, Math.PI + 0.2]]], FACE = [[1.5, 1.35, 5.8], [0.1, 0.95, 8.6]], IT = [[1.3, 1.5, 7.2], [0, 1.3, 2.6]];
  await dark(async () => { music.cue('battle'); enter('hall'); S.CAST.pemberly = { p: H.pemPerson }; S.quill.visible = true; stand(wren, [0.1, 0, 8.1, Math.PI]); await castAll(CREW); comma(0.5, 7.7, Math.PI); red = add(makeRedactor(), 0, 0, -0.6, 0, 'redactor'); red.userData.S.mode = 'glide'; const pb = barMesh(0.72, 0.1, 0.03); add(pb, -7.9, 1.92, 2.45, Math.PI / 2); shot(FACE, true); }, 0.4);
  const trail = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1), new THREE.MeshStandardMaterial({ color: '#08060c', roughness: 0.5, transparent: true, opacity: 0.92 })); trail.rotation.x = -Math.PI / 2; add(trail, 0, 0.022, -3); trail.rotation.x = -Math.PI / 2;
  tween(7, k => { red.position.z = -0.6 + k * 3.4; const a = -4.2, b = red.position.z; trail.scale.y = b - a; trail.position.z = (a + b) / 2; });
  await say([
    ['mibs', 'The doors are LOCKED!', { shot: FACE, do: () => FX.bang() }],
    ['cordelia', 'Of course they’re locked! It’s CURFEW!', { shot: FACE }],
    [null, 'The Redactor came gliding up the rug. Everywhere it went, the gold pattern turned black behind it.', { shot: IT }],
    ['ada', 'Don’t say your names! Don’t say ANYTHING you want to keep!', { face: ['ada', { surprised: 0.9, happy: 0 }] }],
    ['wren', 'It’s all joined up. It’s one long line. Then I need something to BREAK it. Something to go right between it and us!'],
  ]);
  shot(IT, false);
  await graft({ job: 'The Redactor is one long line that never stops. Grow a word that will <b>break in between</b>.', parts: [['inter-', 'between'], ['rupt', 'break'], ['re-', 'again'], ['port', 'carry']], answer: ['inter-', 'rupt'], makes: 'interrupt', why: '<i>Inter-</i> is between, and <i>rupt</i> is break. When you interrupt somebody, you break in between their words. It’s the only time it’s ever been polite.', tries: { 're-+rupt': 'Break AGAIN? It hasn’t broken once yet.', 'inter-+port': 'Carry between? That would only bring it closer!' } });
  // a wall of golden light cracks open across the rug
  const lc = document.createElement('canvas'); lc.width = 64; lc.height = 128; { const x = lc.getContext('2d'); for (let q = 0; q < 16; q++) { const h = 60 + Math.abs(Math.sin(q * 2.7)) * 68, gr = x.createLinearGradient(0, 128 - h, 0, 128); gr.addColorStop(0, 'rgba(255,220,140,0)'); gr.addColorStop(1, 'rgba(255,220,140,1)'); x.fillStyle = gr; x.fillRect(q * 4, 128 - h, 4, h); } }
  const lm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(lc), color: new THREE.Color(1.1, 0.85, 0.4), transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }), wall = new THREE.Group(); let x0 = -4.6; for (let k = 0; k < 12; k++) { const a = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.07 + (k % 3) * 0.04), lm); a.position.set(x0 + k * 0.8, 0.05, Math.sin(k * 2.3) * 0.15); a.rotation.x = -Math.PI / 2; const b = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.6 + Math.sin(k * 1.7) * 0.5), lm); b.position.set(x0 + k * 0.8, 0.85, Math.sin(k * 2.3) * 0.15); wall.add(a, b); } add(wall, 0, 0, 5.0); FX.crunch(); FX.bong(); shot([[3.4, 1.9, 8.2], [-0.4, 1.0, 4.0]], true); await tween(0.8, k => { lm.opacity = k * 0.75; wall.scale.y = 0.05 + k * 0.95; }); red.userData.S.mode = 'idle';
  await say([
    ['wren', 'EXCUSE ME!', { on: 'wren', face: ['wren', { angry: 0.5, happy: 0 }] }],
    [null, 'A crack of golden light tore straight across the floor. The Redactor stopped dead on the other side of it. It had been interrupted.', { shot: [[3.4, 1.9, 8.2], [-0.4, 1.0, 4.0]] }],
    ['ada', 'That won’t hold for long! Counterspelling, everybody! Look UNDER the bars!'],
  ]);
  wa.face = null; await castSpell(6, 'Strike out the bars', { shot: [[2.4, 1.7, 9.2], [0, 1.2, 3.0]], onCorrect: n => { red.userData.S.flare = 1; red.position.x = Math.sin(n * 2) * 0.12; FX.crunch(); }, onCast: (n, T, ok) => { if (ok) { red.userData.scatter(); FX.rustle(12, 0.1); tween(1.6, k => { lm.opacity = 0.75 * (1 - k); }); } }, weak: m => `${m} words! Three of its lines fall off. Try for <b>6</b> in a row!` });
  red.visible = false; wall.visible = false; trail.visible = false; music.cue('mystery'); const scrap = new THREE.Group(), pp = prop.card('L A R', 0.5, 0.25); pp.rotation.x = -Math.PI / 2; scrap.add(pp); for (const x of [-0.3, 0.3]) { const b = barMesh(0.16, 0.22, 0.02); b.rotation.x = -Math.PI / 2; b.position.set(x, 0.004, 0); scrap.add(b); } add(scrap, 0.05, 0.02, 5.4, 0.15);
  await say([
    [null, 'It came apart. All at once it wasn’t a person any more, only a lot of loose black lines, and they went rattling away up the stairs like dropped knitting needles.', { shot: 'stairs' }],
    ['mibs', 'And DON’T come BACK!', { do: () => gesture('mibs', 'raise') }],
    [null, 'It had left something behind. A scrap of old paper lay on the rug. Most of what was written on it had been crossed out.', { shot: [[0.5, 0.95, 6.3], [0.05, 0.0, 5.4]] }],
    ['ada', 'L, A, R. That’s all there is. The rest has been stolen. It must be the middle of something. Collar? Polar?', { do: () => ['wren', 'ada', 'theo', 'mibs', 'cordelia'].forEach(k => look(P(k), V3(0.05, 0, 5.4), 0.4)) }],
    ['theo', 'Larder.', { face: ['theo', { happy: 0.5 }] }],
    ['ada', 'It didn’t come all the way down here for a LARDER, Theo.'],
    ['theo', '<i>I</i> would.'],
  ]);
  const ng = await cast('nightingale', [0.9, 0, -3.2, 0]); FX.click(); go('nightingale', 0.55, 4.3, 1.6, 0);
  ['wren', 'ada', 'theo', 'mibs', 'cordelia'].forEach(k => turnTo(P(k), Math.PI, 0.4));
  await say([
    ['nightingale', 'Miss Ashby. Miss Finch. Mr. Okoro. Miss Castillo. Miss Thorne. I see that we are not in our dormitories.'],
    ['cordelia', 'I am sleepwalking.', { face: ['cordelia', { relaxed: 0.8, happy: 0 }] }],
    ['nightingale', 'Then you will sleepwalk back. Ten marks from each of you, for being out after curfew.'],
    [null, 'She looked at the black crumbs on the rug, and at the five of them, still holding their quills. She was quiet for rather a long time.', { on: 'nightingale' }],
    ['nightingale', 'And twenty marks each for what you did when you got here. I have taught that spell for nineteen years, and I have never seen a first attempt that was ' + 'MORE than adequate.', { face: ['nightingale', { happy: 0.5 }] }],
    ['ada', 'MORE than adequate. I’m going to have that embroidered.', { face: ['ada', { happy: 1 }] }],
    ['wren', 'Professor, what does it want?'],
    ['nightingale', 'It is a ' + B('harbinger') + ', Miss Ashby. Someone who is sent on ahead. I should very much like to know what is coming after it.', { face: ['nightingale', { sad: 0.3, happy: 0 }] }],
  ]);
}
C.begin([sceneClass, sceneRun, sceneStop], { cue: 'hall', start: ['class', 'open'], next: 'A quiet evening in the library. It does not stay quiet.' });
