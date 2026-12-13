// Chapter 8: Quillball, More or Less.
// Starlight against Moss, in fog, and somebody has stolen the rules. It is very funny until the cheering stops.
import { openChapter, B } from './chapter.js?v=1';
import { pitch } from './rooms5.js?v=1';
import { makeFlight } from './flight.js?v=1';
import { barMesh, makeRedactor } from './folk.js?v=1';

const C = await openChapter({ id: 'ch8', loading: 'Looking for the rulebook...', blurb: 'Two teams. One ball. No idea.', names: { hamish: ['Hamish Pell', '#9fe0b0'] }, rooms: () => ({ pitch: pitch() }), setup: async () => ({ keepFog: true }) });
const { THREE, V3, wait, wa, wren, E, R, S, FX, music, cast, castAll, comma, stand, look, P, face, gesture, go, on, say, sparkle, puff, add, card, dark, enter, place, shot, turnTo, tween, castSpell, practice } = C;
const K = R.pitch, FL = makeFlight(C), [WQ, MQ] = K.quills; let ball, fogK = 1; K.box = [-20, 22, -24, 24];
const fog = new THREE.Fog('#b2bed2', 4, 60); const setFog = k => { fogK = k; fog.near = 10 - k * 7; fog.far = 120 - k * 92; };
const fill = new THREE.PointLight(0xfff0e0, 1.6, 6, 1.4); fill.position.set(0.4, 0.4, 0); E.camera.add(fill);
const STANDS = [[-9.5, 2.9, 1.5], [-16, 3.2, -2]];
const resetQ = () => { WQ.position.set(-1.2, 0.62, 3.2); MQ.position.set(1.2, 0.62, 3.2); for (const q of [WQ, MQ]) q.rotation.set(0, 0, 0); };
async function setPitch(k) { enter('pitch'); E.scene.fog = fog; setFog(k); resetQ(); S.quill.visible = false; K.hoops.forEach(h => { h.material.emissive.set('#000000'); h.material.emissiveIntensity = 0; }); ball = FL.ball(); }
const hoop = (i, c) => { const m = K.hoops[i].material; m.emissive.set(c); tween(0.6, kk => { m.emissiveIntensity = kk * 1.5; }); puff(K.hoops[i].position.clone(), c, 22, 0.9); };
const hamish = at => cast('stu-a', at, { as: 'hamish', ink: 'moss' });

// ================================================================ 1. The rules, more or less
async function sceneRules() {
  await card('Starlight v. Moss', 'The Quillball pitch, in fog', async () => { music.cue('match'); await setPitch(0.12); K.cheer.k = 0.35; stand(wren, [-1.1, 0, 4.9, Math.PI]); await hamish([1.2, 0, 4.9, Math.PI]); await cast('wexley', K.spots.wexley); await castAll([['theo', [-3.0, 0, 6.0, 2.5]], ['mibs', [-3.8, 0, 6.6, 2.4]], ['ada', [-2.3, 0, 6.6, 2.7]]]); const q = await cast('quibble', K.spots.quibble); comma(-1.8, 5.5, Math.PI); add(ball, 0, 0.35, 0.5, 0, 'ball'); shot('open', true); });
  const WX = [[0.35, 1.6, 3.5], [0, 1.5, 1.4]], QB = [[-11.6, 4.35, -11.6], [-13.0, 4.45, -13.3]];
  await say([
    [null, 'By November it had snowed, and the fog had come down on top of the snow. It was like being inside a pillow. It was, Coach Wexley said, perfect weather for Quillball.', { shot: 'open' }],
    ['wexley', 'Fliers, to me! Ashby for Starlight! Pell for Moss! Right. The rules. Listen carefully, because I’m only going to... to...', { shot: WX, do: () => FX.whistle() }],
    [null, 'She opened the rulebook. She turned it round. She shook it.', { shot: WX, do: () => { C.book('wexley'); FX.rustle(4, 0.1); } }],
    ['wexley', 'They’re GONE. There’s nothing in here but page numbers! Does anybody remember the rules of Quillball?', { shot: WX, face: ['wexley', { surprised: 0.9, happy: 0 }] }],
    [null, 'Nobody did. Two hundred people in scarves looked at each other.', { shot: STANDS }],
    ['hamish', 'There’s a ball. I’m nearly sure there’s a ball.', { face: ['hamish', { surprised: 0.5, happy: 0.1 }] }],
    ['mibs', 'I think the first one to EAT the ball wins!', { do: () => gesture('mibs', 'raise') }],
    ['ada', 'That can’t be right. It would be over very quickly, and then there’d be no ball.'],
    ['theo', 'I think you’re supposed to apologize.', { face: ['theo', { happy: 0.3 }] }],
    ['wexley', 'What for?', { shot: WX }],
    ['theo', 'If you score. To the other team. It’s only polite.'],
    ['wexley', 'I LIKE it. It’s in. What else?', { shot: WX, face: ['wexley', { happy: 0.9 }] }],
    ['quibble', 'Good AFTERNOON, everybody! Welcome to what I am almost certain is a Quillball match! I shall be describing it to you. I have no idea what any of it is called!', { shot: QB, do: () => gesture('quibble', 'wave2') }],
    ['wren', 'So we fly, and there’s a ball, and we say sorry.', { face: ['wren', { happy: 0.6, surprised: 0.2 }] }],
    ['hamish', 'That’s good enough for me. May the least ' + B('incompetent') + ' one win.', { face: ['hamish', { happy: 0.7 }] }],
  ]);
  FL.mount(wren, WQ); FL.mount(P('hamish'), MQ); FX.whoosh(); shot([[0, 1.9, 8.4], [0, 1.1, 3.0]], true); await wait(0.6);
  await practice(8, 'Kick off!', { onCorrect: n => { WQ.position.y = 0.62 + n * 0.1; MQ.position.y = 0.62 + n * 0.08; FX.whoosh(0.3); K.cheer.k = 0.4 + n * 0.06; } }, [[0, 1.9, 8.4], [0, 1.3, 3.0]]);
  FX.whistle(); FL.flyAlong(MQ, [[1.4, 3, -1], [3, 5.5, -5]], 2.2); shot([[2.2, 2.0, 7.4], [-0.4, 4.2, -5]], true, 1); FL.throwTo(ball, V3(0.4, 6.5, -6), 1.6, 1.5); await FL.flyAlong(WQ, [[-1.4, 3, 0], [-1.6, 6, -4.5]], 2.2);
}

// ================================================================ 2. The match, more or less
async function sceneMatch() {
  const SKY = [[-0.4, 6.4, 1.6], [0.2, 6.4, -6]], QB = [[-11.6, 4.35, -11.6], [-13.0, 4.45, -13.3]];
  await dark(async () => { music.cue('match'); await setPitch(0.3); K.cheer.k = 0.8; await hamish([0, 0, 0, 0]); FL.mount(wren, WQ); FL.mount(P('hamish'), MQ); WQ.position.set(-1.6, 6, -4.5); MQ.position.set(1.6, 6.1, -5.0); WQ.rotation.y = MQ.rotation.y = Math.PI; await cast('quibble', K.spots.quibble); add(ball, 0, 6.8, -3.4, 0, 'ball'); shot(SKY, true); }, 0.4);
  let h1 = FL.hover(WQ, [-1.3, 6, -4.6], Math.PI), h2 = FL.hover(MQ, [1.4, 6.1, -4.9], Math.PI);
  await say([
    ['quibble', 'And they’re OFF! Ashby has the round thing! Pell has also got the round thing! They’re both holding it, and neither of them likes to take it!', { shot: QB }],
    ['hamish', 'After you.', { shot: SKY }],
    ['wren', 'No, no. After YOU.', { shot: SKY }],
    ['quibble', 'The manners! Look at the ' + B('netiquette') + '! I haven’t seen politeness like this since my aunt got stuck in a revolving door!', { shot: QB }],
  ]);
  h2(); FL.hold(ball, MQ); shot([[4.0, 7.6, 2.0], [0.4, 8.6, -14]], true); await FL.flyAlong(MQ, [[0.6, 8.0, -9], [0, 10.2, -15.5]], 2.0); await FL.throwTo(ball, K.hoops[1].position.clone(), 0.7, 0.4); hoop(1, '#8ae09a'); FX.ding(); K.cheer.k = 1; h2 = FL.hover(MQ, [0.6, 9.6, -14], 0);
  await say([
    ['quibble', 'It’s gone THROUGH something! I think that’s good! Is that good?', { shot: [[2.2, 9.2, -10.5], [0.2, 9.9, -19]] }],
    ['hamish', 'SORRY!', { shot: [[1.0, 9.9, -12.2], [0.5, 9.9, -14]] }],
    ['quibble', 'He’s sorry! It counts! One apology to Moss!', { shot: QB }],
  ]);
  h1(); ball.position.set(-0.5, 6.6, 0); R.pitch.g.attach(ball); shot([[-3.8, 7.4, -1.6], [-0.4, 8.6, 14]], true); FL.hold(ball, WQ); await FL.flyAlong(WQ, [[-2.4, 7.6, 2], [0.8, 9.4, 8], [0, 10.2, 15.4]], 2.3); await FL.throwTo(ball, K.hoops[4].position.clone(), 0.7, 0.4); hoop(4, '#b48cff'); FX.ding();
  h1 = FL.hover(WQ, [0.4, 9.6, 13.4], Math.PI);
  await say([
    ['wren', 'SORRY! I’m so sorry, Hamish!', { shot: [[-0.8, 10.0, 11.4], [0.4, 9.8, 13.4]], face: ['wren', { happy: 0.9 }] }],
    ['quibble', 'A beautiful apology! Full of feeling! One all! And now the round thing has gone off the far end, and the fog’s coming down, and I can’t see my own sandwich!', { shot: QB }],
  ]);
  ball.visible = false; tween(2.5, k => setFog(0.3 + k * 0.62)); FX.eerie();
  h1(); h2(); await FL.flyAlong(WQ, [[0.2, 8.4, 8], [-0.6, 7, 3]], 1.6); h1 = FL.hover(WQ, [-0.6, 7, 2.2], Math.PI * 0.9); const FG = [[0.9, 7.5, 5.0], [-0.6, 7.0, 0.5]];
  await practice(9, 'Find the Inkling', { onCorrect: n => { const a = n * 0.7; h1(); h1 = FL.hover(WQ, [-0.6 + Math.sin(a) * 1.6, 7 + Math.sin(a * 1.7) * 0.5, 2.2 - n * 0.12], Math.PI * 0.9 + Math.sin(a) * 0.6); FX.whoosh(0.3); } }, FG);
  music.cue('unspeller'); K.cheer.k = 0; FX.eerie();
  await say([
    ['wren', 'Hamish? Have you got it?', { shot: () => on('wren', { d: 1.5 }), face: ['wren', { surprised: 0.4, happy: 0 }] }],
    [null, 'Nobody answered. And then Wren noticed what was wrong. It was the cheering. There had been two hundred people cheering, and it had stopped. Not faded away. STOPPED, like somebody shutting a lid.', { shot: STANDS }],
    [null, 'In the stands they were all still waving their arms. Their mouths were all still open. Somebody had stolen the sound right out of them.', { shot: [[-9.5, 2.9, 1.5], [-16, 3.2, -2.0]], do: () => { K.cheer.k = 0.5; } }],
  ]);
  h1();
}

// ================================================================ 3. Through the fog
async function sceneFog() {
  let red, bars = [];
  await dark(async () => { music.cue('unspeller'); await setPitch(0.95); K.cheer.k = 0.5; S.quill.visible = false; FL.mount(wren, WQ); WQ.position.set(0, 7, 4); WQ.rotation.y = 0; await cast('nell', [-15.9, 1.2, 1.0, Math.PI / 2]); red = add(makeRedactor(), 0, 5.6, -6, 0, 'redactor'); red.scale.setScalar(1.5); red.userData.S.mode = 'glide'; shot([[1.2, 7.7, 6.6], [0, 7.0, -2]], true); }, 0.4);
  let h1 = FL.hover(WQ, [0, 7, 4], 0); tween(5, k => { red.position.z = -8 + k * 5.5; }); const RD = [[1.1, 7.7, 6.4], [0, 6.9, -1]];
  await say([
    [null, 'Something was standing in the middle of the air, where the Inkling ought to have been. It was holding the ball in one long black hand. It was crossing it out.', { shot: RD }],
    ['wren', 'You can’t DO that! That’s not in the rules!', { shot: () => on('wren', { d: 1.4 }), face: ['wren', { angry: 0.6, happy: 0 }] }],
    [null, 'A thick black bar slammed down out of the fog on her left. Then one on her right.', { shot: RD, do: () => { for (const [x, d] of [[-2.2, 0.1], [2.3, 0.7]]) { const b = barMesh(0.4, 6, 0.3); add(b, x, 14, 1.5); bars.push(b); setTimeout(() => { tween(0.4, k => { b.position.y = 14 - k * 7; }).then(() => { FX.bang(); FX.bar(); }); }, d * 1000); } } }],
    [null, 'She couldn’t tell which way was the ground. She couldn’t tell which way was the castle. There wasn’t a sound in the whole white world, except for one.', { shot: () => on('wren', { d: 1.4 }), face: ['wren', { surprised: 0.7, sad: 0.4, happy: 0 }] }],
    [null, '“Come ON, Wren! Come on, STARLIGHT! Over HERE! This way!”', { shot: 'friendsStand', do: () => { const A = P('nell').userData.A; A.gesture = 'raise'; } }],
    [null, 'In the third row, one girl with two long plaits was jumping up and down and yelling her head off. The Redactor had stolen two hundred voices. It hadn’t stolen hers. It had never known that she was there.', { shot: [[-13.4, 2.5, 0.4], [-15.9, 2.1, 1.0]], do: () => { const p = P('nell'); let t = 0; const f = dt => { t += dt; p.position.y = 1.2 + Math.abs(Math.sin(t * 6)) * 0.12; }; S.extra.add(f); S.CAST.nell.stop = () => { S.extra.delete(f); p.position.y = 1.2; }; FX.yip(); } }],
    ['wren', 'I know that voice. I KNOW that voice! It’s... hang on. I wrote it down!', { shot: () => on('wren', { d: 1.4 }), face: ['wren', { surprised: 0.8, happy: 0.3 }], do: () => gesture('wren', 'raise', 2) }],
    ['wren', 'NELL! It’s NELL! I can hear you, NELL!', { shot: () => on('wren', { d: 1.3 }), face: ['wren', { happy: 1 }] }],
    [null, 'The tall shape jerked, as if somebody had trodden on its foot. It did not like that name at all.', { shot: RD, do: () => { red.userData.S.flare = 1; tween(0.5, k => { red.position.x = Math.sin(k * 12) * 0.2 * (1 - k); }); FX.crunch(); } }],
    ['wren', 'Keep shouting! I’ll follow you! Everybody else, HOLD ON!', { shot: () => on('wren', { d: 1.4 }), face: ['wren', { angry: 0.3, happy: 0.5 }] }],
  ]);
  wa.face = null; music.cue('battle'); h1(); FL.flyAlong(WQ, [[-1.4, 7.6, 2.4], [0, 7.4, 4.6]], 1.6).then(() => { h1 = FL.hover(WQ, [0, 7.2, 4.2], 0); });
  await castSpell(6, 'Through the fog', { shot: [[1.5, 8.0, 7.4], [-0.2, 7.1, -0.5]], onCorrect: n => { setFog(0.95 - n * 0.06); red.userData.S.flare = 1; FX.crunch(); bars.forEach((b, i) => { b.rotation.z += (i ? -1 : 1) * 0.04; }); }, onCast: (n, T, ok) => { if (ok) { red.userData.scatter(); tween(2.2, k => setFog(0.6 - k * 0.55)); bars.forEach((b, i) => tween(1.2, k => { b.position.y = 7 - k * 9; b.rotation.z += (i ? -1 : 1) * 0.03; }).then(() => { b.visible = false; })); K.cheer.k = 1; music.cue('match'); } }, weak: m => `${m} words! The fog thins a little. “LOUDER!” yells Nell. Try for <b>6</b> in a row!` });
  red.visible = false; K.cheer.k = 1; setFog(0.05); FX.whistle();
  add(ball, 0.4, 6.8, 1.6, 0, 'ball'); ball.visible = true;
  await say([
    [null, 'The fog blew off the pitch in one enormous yawn. And the sound came back, all at once, two hundred people in the middle of the same word.', { shot: STANDS, do: () => FX.ding() }],
    [null, 'The black lines went clattering away over the pines. The Inkling dropped out of them, and Wren caught it in her lap.', { shot: RD, do: () => { FL.throwTo(ball, WQ.position.clone().add(V3(0, 0.1, -0.6)), 0.7, 0.4).then(() => { FL.hold(ball, WQ); ball.position.set(0, 0.3, -0.35); ball.scale.setScalar(0.7); }); } }],
    ['wren', 'Does anybody know who’s winning?', { shot: () => on('wren', { d: 1.5 }), face: ['wren', { happy: 0.9 }] }],
  ]);
  P('nell') && S.CAST.nell.stop && S.CAST.nell.stop(); h1();
  // back on the ground, and somebody to introduce
  await dark(async () => { music.cue('home'); await setPitch(0.05); K.cheer.k = 0.4; S.quill.visible = false; if (wren.parent !== E.scene) E.scene.add(wren); wa.sit = 0; wren.rotation.set(0, 0, 0); stand(wren, [-0.5, 0, 4.2, 0.1]); await cast('nell', [0.25, 0, 4.2, -0.1]); await castAll([['ada', [-0.75, 0, 6.0, 2.9]], ['theo', [0.0, 0, 6.25, Math.PI]], ['mibs', [0.75, 0, 6.0, -2.9]], ['cordelia', [1.5, 0, 5.4, -2.4]]]); await cast('wexley', [-2.1, 0, 4.9, 1.3]); comma(0.0, 5.0, Math.PI); shot([[2.6, 1.7, 7.9], [-0.1, 0.9, 4.8]], true); });
  const G = [[0.15, 1.35, 5.75], [-0.1, 0.92, 4.2]];
  await say([
    ['wexley', 'One all, and both of you sorry. I’m calling it a draw. Best match I ever saw. I must write that rule down.', { do: () => gesture('wexley', 'clap') }],
    ['wren', 'Everybody, LISTEN. This is Nell. Nobody look away. Nobody BLINK. She was on the train. She was in the pillow fight. She’s been with us the whole time!', { shot: G, face: ['wren', { happy: 0.7, surprised: 0.2 }] }],
    ['nell', 'Hello. We’ve met.', { shot: G, face: ['nell', { happy: 0.4, sad: 0.3 }] }],
    ['mibs', 'You threw the FIRST PILLOW!', { face: ['mibs', { surprised: 0.8, happy: 0.7 }] }],
    ['ada', 'There are five beds because there are five of US. It isn’t a spare. Oh, I’ve been so STUPID. I can COUNT!', { face: ['ada', { surprised: 0.8, sad: 0.3, happy: 0 }] }],
    ['cordelia', 'It gets stolen when we look away. So somebody must always be looking. I shall draw up a rota. I’m extremely good at rotas.', { face: ['cordelia', { happy: 0.5 }] }],
    ['theo', 'I’ll do mealtimes. Reginald can do nights. He doesn’t blink.', { shot: () => on('theo', { d: 1.05, up: 0.22 }), do: () => FX.croak() }],
    [null, 'Nell didn’t say anything clever. She didn’t say anything at all. For the first time in fifty years, five people were looking at her at once, and not one of them was looking away.', { shot: G, face: ['nell', { sad: 0.4, happy: 0.7 }] }],
    ['nell', 'Would somebody mind holding my hand? Only until I’m sure.', { shot: G }],
    [null, 'They all did. It was a bit of a muddle. Comma had to make do with a shoelace.', { shot: [[2.6, 1.7, 7.9], [-0.1, 0.9, 4.8]], do: () => { go('ada', -0.95, 4.9, 1.2, 0.9); go('mibs', 0.85, 4.8, 1.2, -1.0); go('theo', 0.15, 5.2, 1.2, Math.PI); go('cordelia', 1.0, 4.2, 1.2, -1.4); go('comma', 0.2, 4.55, 1.4); FX.giggle(); } }],
  ]);
}
C.begin([sceneRules, sceneMatch, sceneFog], { cue: 'match', start: ['pitch', 'open'], next: 'There is only one way through a labyrinth, and it is in the sewing box.' });
