// Chapter 12: The Memory Door.
// Inside the maple there is a library, and inside the library there is a word. It asks a price, and it is not the one you'd think.
import { openChapter, B } from './chapter.js?v=1';
import { hollow } from './rooms2.js?v=1';
import { stealWord } from './blanks.js?v=1';
import { barMesh, makeRedactor, label } from './folk.js?v=1';
import * as TX from './tex.js?v=1';

const C = await openChapter({ id: 'ch12', loading: 'Counting the rings...', blurb: 'Every tree keeps a record of every year. This one keeps everything else as well.', rooms: () => ({ tree: hollow() }) });
const { THREE, V3, wait, wa, wren, R, S, FX, music, graft, ask, cast, castAll, comma, stand, look, P, face, gesture, act, go, on, say, sparkle, puff, add, choose, dark, card, enter, place, shot, turnTo, tween, castSpell, practice } = C;
const K = R.tree, AT = { wren: [0, 0, 3.5, Math.PI], nell: [0.75, 0, 3.7, Math.PI], ada: [-0.75, 0, 3.75, Math.PI], theo: [-1.45, 0, 4.2, Math.PI], mibs: [1.5, 0, 4.2, Math.PI] };
const KIDS = [[0.0, 2.0, 1.25], [0, 0.85, 4.0]], HEART = [[1.1, 1.5, 4.9], [0, 1.65, 0]], FACES = [[-1.35, 1.5, 1.9], [0.15, 0.95, 3.6]];
async function setTree(rings = 0, back = false) { enter('tree'); K.door.open(0); K.rings(rings); K.heart.light(1); S.quill.visible = true; for (const id of ['nell', 'ada', 'theo', 'mibs']) await cast(id, AT[id]); stand(wren, AT.wren); comma(0.35, 3.0, Math.PI); if (back) for (const id of ['wren', 'nell', 'ada', 'theo', 'mibs', 'comma']) P(id).rotation.y = 0; }
const orb = () => K.amber.getWorldPosition(V3(0, 0, 0));

// ================================================================ 1. Three rings
async function sceneRings() {
  await card('The Hollow Library', 'Inside the maple', async () => { music.cue('memory'); await setTree(0); for (const id of ['wren', 'nell', 'ada', 'theo', 'mibs']) { const p = P(id); p.position.z += 1.7; } P('comma').position.z = 5.2; K.door.open(1); shot('door', true); });
  K.door.open(1); for (const id of ['nell', 'ada', 'theo', 'mibs', 'comma']) { const z = id === 'comma' ? 3.0 : AT[id][2]; go(id, P(id).position.x, z, 1.2, Math.PI); } shot([[1.6, 1.6, 0.9], [0, 0.95, 4.6]], true); await go('wren', 0, 3.5, 1.2, Math.PI); tween(1.2, k => K.door.open(1 - k));
  await say([
    [null, 'It was much, much bigger on the inside.', { shot: 'up', cut: true }],
    [null, 'The shelves went round and round, up the inside of the trunk, until they were too small to see. There were a great many books. And in the middle of it all there was a light, in a drop of amber as big as a pumpkin.', { shot: 'open' }],
    ['theo', 'I’d like to say something, but I think it’s ' + B('ineffable') + '.', { face: ['theo', { surprised: 0.9, happy: 0.3 }] }],
    ['ada', 'That means “can’t be said.” So you’ve said it.', { face: ['ada', { happy: 0.6 }] }],
    ['door', 'You took your time.', { shot: 'heart', do: () => { FX.bong(1); sparkle(orb(), '#ffd28a', 30, 1); } }],
    [null, 'It wasn’t a loud voice. It was the sort of voice that has been reading aloud all evening.', { shot: 'heart' }],
    ['mibs', 'Are you an ' + B('oracle') + '?', { face: ['mibs', { surprised: 0.7, happy: 0.2 }] }],
    ['door', 'I’m a library. It’s the same thing, but with better opening hours. I am where every memory goes to be kept. And in my heart is the First Word that does the keeping.', { shot: 'heart' }],
    ['door', 'You may come to it. But nobody comes to it by PUSHING. There are three rings on my floor. Each one is a question. Light them.', { shot: 'rings' }],
  ]);
  await practice(8, 'Light the rings', { onCorrect: n => { K.rings(n % 2 ? 0.5 : 0); FX.grow(); } }, 'rings'); K.rings(0);
  await say([['door', 'Good. You’re warm. The first ring is the oldest. What must you do with the people who came before you?', { shot: 'rings' }]]);
  await graft({ job: 'The first ring wants a word that meant <b>to look back at</b>.', parts: [['re-', 'back, again'], ['spect', 'look'], ['un-', 'not'], ['port', 'carry']], answer: ['re-', 'spect'], makes: 'respect', why: '<i>Re-</i> is back, and <i>spect</i> is look. To respect somebody is to turn round, and look at them properly.', tries: { 're-+port': 'You could carry them back. But they might not want to be carried.', 'un-+port': 'That is a very long way of saying “put it down.”' } });
  K.rings(1); FX.bong(1); sparkle(V3(0, 0.1, 2.2), '#ffd28a', 40, 1.6);
  await say([['door', 'The second ring. What do you call a day that you could never lose, not if you lived to be a hundred?', { shot: 'rings' }], ['nell', 'A day with Rosie.', { face: ['nell', { happy: 0.5, sad: 0.4 }] }], ['door', 'That’s a very good answer. But I need it in one word.', { shot: 'heart' }]]);
  await graft({ job: 'The second ring wants a word for something that <b>can be kept in mind</b>.', parts: [['memor', 'mindful'], ['-able', 'can be done'], ['-scope', 'to see with'], ['in-', 'not']], answer: ['memor', '-able'], makes: 'memorable', why: '<i>Memor</i> is mindful, and <i>-able</i> means that it can be done. Some days are so good that they stick.', tries: { 'memor+-scope': 'A thing for looking at memories! I rather wish that one were real.', 'in-+memor': 'You’re close to a real one. <i>Immemorial</i> is so old that nobody can remember it. But this ring wants the OPPOSITE.' } });
  K.rings(2); FX.bong(1); sparkle(V3(0, 0.1, 3.4), '#ffd28a', 40, 1.8);
  await say([['door', 'And the last ring. You have known this one all along. Somebody wrote it in a little book for you, when she was nine.', { shot: 'rings' }]]);
  await graft({ job: 'The last ring wants Grandma’s word: <b>to be mindful again</b>.', parts: [['re-', 'again'], ['memor', 'mindful'], ['ex-', 'out'], ['rupt', 'break']], answer: ['re-', 'memor'], makes: 'remember', why: 'It was the very first one you ever learned.', tries: { 'ex-+rupt': 'That would break out. Please do not break out of the tree.' } });
  K.rings(3); FX.bong(2); sparkle(V3(0, 0.1, 4.6), '#ffd28a', 60, 2.2); K.heart.light(1);
  await say([['door', 'Come in, then, Wren Ashby. Mind the step. There is only the matter of the price.', { shot: 'heart' }], ['wren', 'What price?', { face: ['wren', { surprised: 0.6, happy: 0 }] }]]);
}

// ================================================================ 2. The price
async function scenePrice() {
  await dark(async () => { music.cue('memory'); await setTree(3); stand(wren, [0.1, 0, 2.3, Math.PI]); stand(P('nell'), [0.85, 0, 2.9, Math.PI + 0.2]); P('comma').position.set(-0.5, 0, 2.6); shot(HEART, true); }, 0.2);
  const WF = () => { const p = on('wren', { d: 1.1 }); return p; };
  await say([
    ['door', 'One memory. A good one. You must give it to me, and it has to be a thing that you would hate to lose.', { shot: HEART }],
    ['ada', 'But that’s what the REDACTOR does!', { face: ['ada', { angry: 0.5, surprised: 0.3, happy: 0 }] }],
    ['door', 'Is it? Look at the word again, reader. He STEALS. I asked her to GIVE.', { shot: 'heart' }],
    [null, 'Wren thought about all the good ones. She had so many, and most of them had the same person in them.', { shot: WF, face: ['wren', { sad: 0.6, happy: 0 }] }],
    ['wren', 'It’ll have to be Grandma. Won’t it?', { shot: WF }],
    ['door', 'You choose. Say it out loud.', { shot: 'heart' }],
  ]);
  const pick = await choose(['The walking stick', 'The thunderstorm', 'The bread']);
  const M = [
    ['When I was four, I was frightened of the goose by the pond. So Grandma gave me her walking stick. It was called Gerald. She said, “You’re in charge of the goose now.” And I walked right past it, and the goose BOWED.', 'She laughed so much that she had to sit down on the grass.'],
    ['When I was five, there was a thunderstorm. Grandma got into my wardrobe with me, and a torch, and she gave every bang of thunder a name. Doris was the loudest one.', 'And in the morning she’d still got a coat hanger stuck in her hair.'],
    ['When I was six, we made bread, and it didn’t rise. It was as flat as a hat. So Grandma put it on her head, and she wore it to the shops.', 'Three people told her how much they liked it.'],
  ][pick];
  await say([
    ['wren', M[0], { shot: WF, face: ['wren', { happy: 0.6, sad: 0.3 }] }],
    ['wren', M[1], { shot: WF, keep: true, face: ['wren', { happy: 0.7, sad: 0.4 }] }],
  ]);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.glowSprite('rgba(255,250,230,1)', 'rgba(255,200,120,0.6)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(0.45); add(s, 0.1, 1.0, 2.1); shot([[1.9, 1.7, 3.4], [0, 1.4, 1.0]], true); FX.chime(660); const o = orb(); await tween(2.4, (k, r) => { s.position.set(0.1 + (o.x - 0.1) * r, 1.0 + (o.y - 1.0) * r + Math.sin(r * 3.14) * 0.35, 2.1 + (o.z + 0.3 - 2.1) * r); s.scale.setScalar(0.45 + Math.sin(k * 14) * 0.04); }); s.visible = false; sparkle(orb(), '#ffe8b0', 60, 1.6); FX.grow(); K.heart.light(1.25);
  await say([
    [null, 'It went out of her like a breath on a cold day, small and gold. It floated up to the amber, and it went in. Wren shut her eyes, and waited for the hole.', { shot: [[1.9, 1.7, 3.4], [0, 1.4, 1.0]] }],
    ['wren', 'It’s... it’s still here. I’ve still GOT it.', { shot: WF, face: ['wren', { surprised: 0.9, happy: 0.4 }] }],
    ['door', 'Naturally. That’s how it works, when you give one away. Now you have it, and I have it, and so have all of your friends. That’s five times as many as there were.', { shot: 'heart' }],
    ['nell', 'And me! I’ve got one of Rosie OLD!', { face: ['nell', { happy: 1 }] }],
    ['door', 'A stolen memory is gone for everyone. A told one grows. It is the only trick I know, and he has never once worked it out.', { shot: 'heart' }],
  ]);
  // the thin black line
  let red; music.cue('unspeller'); K.heart.light(0.8); const ln = []; for (let k = 0; k < 4; k++) { const b = barMesh(0.9, 0.07, 0.16); add(b, 0, 0.04, 6.3); ln.push(b); }
  await say([
    [null, 'Comma’s fur stood up. Behind them, something was sliding in underneath the little round door.', { shot: 'door', do: () => { FX.eerie(); ln.forEach((b, k) => { b.visible = false; setTimeout(() => { b.visible = true; FX.bar(); tween(0.9, r => { b.position.set((k % 2 ? 0.1 : -0.1), 0.04 + r * k * 0.4, 6.3 - r * 0.7); }); }, k * 420); }); ['wren', 'nell', 'ada', 'theo', 'mibs', 'comma'].forEach(id => turnTo(P(id), 0, 0.6)); } }],
  ]);
  red = add(makeRedactor(), 0, 0, 5.4, Math.PI, 'redactor'); red.scale.setScalar(1.2); red.userData.S.mode = 'glide'; ln.forEach(b => { b.visible = false; }); FX.bar();
  await say([
    [null, 'It stood up, line by line, until it was nearly as tall as the door. For once, it had stopped being polite.', { shot: [[1.3, 2.0, 0.9], [0, 1.3, 5.2]] }],
  ]);
}

// ================================================================ 3. The name
async function sceneName() {
  let red; const books = [];
  const RD = [[1.5, 2.1, 0.9], [0, 1.3, 5.0]], US = [[-0.9, 1.7, 5.0], [0.1, 1.0, 2.2]];
  await dark(async () => {
    music.cue('battle'); await setTree(3, true); stand(wren, [0, 0, 2.5, 0]); stand(P('nell'), [0.7, 0, 2.2, 0]); stand(P('ada'), [-0.7, 0, 2.25, 0]); stand(P('theo'), [-1.4, 0, 1.9, 0.15]); stand(P('mibs'), [1.45, 0, 1.9, -0.15]); P('comma').position.set(0.35, 0, 2.9); red = add(makeRedactor(), 0, 0, 5.0, Math.PI, 'redactor'); red.scale.setScalar(1.2); red.userData.S.reach = 1.5; K.heart.light(0.7);
    const cols = ['#8e1b22', '#1f4d2b', '#3b2370', '#c98a2a', '#0f5b63', '#a84a6a']; const G = new THREE.Group(); for (let k = 0; k < 22; k++) { const b = new THREE.Group(), c = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.34), new THREE.MeshStandardMaterial({ color: cols[k % 6], roughness: 0.8 })), p = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.345), new THREE.MeshStandardMaterial({ color: '#f4ead0' })); p.position.x = 0.02; b.add(c, p); b.userData = { a: k * 0.9, r: 4.2 + (k % 4) * 0.4, y: 2.6 + (k % 7) * 0.8 }; G.add(b); books.push(b); } G.userData = { S: {} }; G.k = 1; G.tick = (dt, t) => books.forEach((b, i) => { const u = b.userData, a = u.a + t * 1.1 * G.k; b.position.set(Math.sin(a) * u.r, u.y + Math.sin(t * 2 + i) * 0.3, Math.cos(a) * u.r); b.rotation.set(t * 1.3 + i, a, t + i); }); add(G, 0, 0, 0, 0, 'storm'); shot(RD, true); }, 0.2);
  await say([
    [null, 'Books tore off the shelves and went round and round like leaves. The long black hand reached out, over the tops of their heads, straight for the amber.', { shot: RD, do: () => { FX.rumble(3); FX.rustle(16, 0.12); } }],
    ['door', 'Keeper! Hold the light!', { shot: [[1.7, 1.6, 3.9], [0, 1.6, 0.4]], do: () => K.heart.light(0.5) }],
    ['wren', 'Everybody! All together! Every word you’ve GOT!', { shot: US, face: ['wren', { angry: 0.5, happy: 0.1 }] }],
  ]);
  wa.face = null; await castSpell(6, 'Hold the light!', { shot: RD, onCorrect: n => { K.heart.light(0.5 + n * 0.1); red.userData.S.flare = 1; FX.crunch(); tween(0.5, k => { red.position.z = 5.0 + Math.sin(k * Math.PI) * 0.35; }); }, onCast: (n, T, ok) => { if (ok) { K.heart.light(1.2); red.userData.S.reach = 0.2; } }, weak: m => `${m} words! The amber flickers like a candle in a window. Don’t let it out! Try for <b>6</b> in a row!` });
  const pale = new THREE.PointLight(0xffffff, 0, 0.75, 1); pale.position.set(0.7, 1.1, 2.7); add(pale, 0.7, 1.1, 2.7); K.heart.light(0.9); music.cue('unspeller');
  const scrap = new THREE.Group(); { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.2), new THREE.MeshBasicMaterial({ map: label('..RKIN', { bg: '#fbf4e2', size: 60 }), side: THREE.DoubleSide })); scrap.add(m); scrap.userData = { S: {} }; scrap.tick = (dt, t) => { m.position.y = Math.sin(t * 2) * 0.02; m.rotation.z = Math.sin(t * 1.3) * 0.05; }; }
  const NL = () => on('nell', { d: 1.1 });
  await say([
    [null, 'The light held. The Redactor pulled back its hand. It looked at the amber, and it looked at Wren. And then, quite slowly, it turned its long black head, and it looked at Nell.', { shot: RD, do: () => { red.userData.S.reach = 1; turnTo(red, Math.PI - 0.15, 1); } }],
    [null, 'It opened its other hand. Lying in the middle of it was a piece of a word.', { shot: [[0.5, 1.75, 2.9], [-0.35, 1.5, 4.6]], do: () => { add(scrap, -0.5, 1.5, 4.35, Math.PI); FX.chime(392); } }],
    ['nell', 'Wren? I’ve gone cold. It’s got the rest of me. It’s had it in its hand the whole time.', { shot: NL, face: ['nell', { surprised: 0.6, sad: 0.7, happy: 0 }], do: () => { tween(3, k => { pale.intensity = k * 2.4; }); } }],
    [null, 'She was going pale at the edges, like a photograph that has been left in the sun.', { shot: NL }],
    ['theo', 'I’m looking at her! I’m LOOKING! It isn’t working!', { face: ['theo', { sad: 0.8, surprised: 0.5, happy: 0 }] }],
    ['ada', 'It’s her NAME. It’s what the whole thing is hanging on. Wren, what was it? Your hand! Read your HAND!', { face: ['ada', { surprised: 0.8, angry: 0.2, happy: 0 }] }],
    [null, 'Wren looked down. It was all there, in smudged blue ink. NELL. L, A, R. A little bird, with its beak wide open. And K, I, N, which means “a little one.”', { shot: () => on('wren', { d: 1.0 }), do: () => gesture('wren', 'raise', 3) }],
    ['wren', 'It goes straight up in the morning, and it sings. That’s what you said. It isn’t a DUCK.', { shot: () => on('wren', { d: 1.0 }), face: ['wren', { surprised: 0.7, happy: 0.3 }] }],
    ['wren', 'A little one. A little... Oh, NELL!', { shot: () => on('wren', { d: 1.0 }), face: ['wren', { happy: 0.8, surprised: 0.5 }] }],
  ]);
  wa.face = null; await ask('larkin', 'Spell Nell’s last name', tries => tries < 2 ? 'It starts with the bird that sings at sunrise: l, a, r, and one more letter. Then add the piece that means “little one.”' : 'Lark + kin. It’s spelled <b>Larkin</b>: l-a-r-k-i-n.', [[1.35, 1.35, 3.5], [0.7, 0.95, 2.2]]);
  scrap.visible = false; music.cue('battle'); FX.bong(2); sparkle(V3(0.7, 1.0, 2.4), '#ffe2a0', 60, 2); pale.intensity = 0;
  await say([
    ['wren', 'LARKIN! She’s NELL LARKIN! The little LARK! She was Rosalind Ashby’s best friend, and she sealed the Silent Door, and she was THERE!', { shot: US, face: ['wren', { angry: 0.2, happy: 0.9 }] }],
    [null, 'The Redactor shuddered, all the way down. One of its bars split, straight across. There was white writing on the inside.', { shot: RD, do: () => { red.userData.S.flare = 1; FX.crunch(); FX.bang(); } }],
    ['ada', 'It’s made of WORDS! It’s made of everything it ever crossed out! Don’t push it away, Wren! WRITE on it! Write her BACK!', { shot: US, face: ['ada', { surprised: 0.8, happy: 0.6 }] }],
  ]);
  wa.face = null; const gl = (n, up = 1) => { for (let k = 0; k < n; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.glyph('nelllarkinrememberbreadrose'[Math.random() * 27 | 0]), color: new THREE.Color(1.6, 1.3, 0.8), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(0.16 + Math.random() * 0.16); const a = Math.random() * 6.28, y0 = 0.3 + Math.random() * 2.2, x0 = (Math.random() - 0.5) * 0.8; add(s, x0, y0, 5.0); tween(2.5 + Math.random() * 2, (k2, r) => { s.position.set(x0 + Math.sin(a + r * 5) * r * 2.6, y0 + r * r * 13 * up, 5.0 - r * 4 + Math.cos(a + r * 5) * r * 2.4); s.material.opacity = 1 - r * r; }).then(() => { s.removeFromParent(); }); } };
  await castSpell(7, 'Write her back', { shot: RD, onCorrect: n => { gl(8, 0.6); red.userData.S.flare = 1; FX.chime(520 + n * 60); red.scale.setScalar(1.2 - n * 0.035); }, onCast: (n, T, ok) => { if (ok) { red.userData.scatter(); gl(90); FX.grow(); K.heart.light(1.3); music.cue('farewell'); } }, weak: m => `${m} words! The letters flare up, and fade. Keep WRITING! Try for <b>7</b> in a row!` });
  red.visible = false; gl(50); const st = P('storm'); tween(3, k => { st.k = 1 - k * 0.8; books.forEach(b => { b.scale.setScalar(Math.max(0.01, 1 - k)); }); }).then(() => { st.visible = false; });
  ['bread', 'Mr. Bellweather', 'Lady Pemberly', 'the rules', 'a lullaby', 'Thursday'].forEach((w, i) => setTimeout(() => stealWord(C.E.scene, w, V3((i % 3 - 1) * 0.6, 1.2, 4.6), V3((i % 3 - 1) * 3.4, 9 + i, -2 + i * 0.5), 3.2), i * 420));
  await say([
    [null, 'It came undone, the way a scarf does when you find the right end of the wool. There wasn’t anybody inside. There never had been. There were only words, thousands and thousands of them, and they were all going home.', { shot: [[1.5, 1.4, 1.2], [-0.2, 4.6, 5.0]] }],
    ['mibs', 'There goes “Thursday.” I’d WONDERED where that had got to.', { face: ['mibs', { happy: 0.9, surprised: 0.3 }] }],
  ]);
  await wait(0.6);
}

// ================================================================ 4. What Rosalind left
async function sceneNell() {
  await dark(async () => { music.cue('farewell'); await setTree(3); K.heart.light(1); stand(wren, [-0.5, 0, 2.6, Math.PI]); stand(P('nell'), [0.45, 0, 2.5, Math.PI]); stand(P('ada'), [-1.3, 0, 3.1, Math.PI - 0.2]); stand(P('theo'), [1.2, 0, 3.2, Math.PI + 0.3]); stand(P('mibs'), [-0.1, 0, 3.6, Math.PI]); P('comma').position.set(0.0, 0, 2.3); shot(HEART, true); }, 0.3);
  const two = [[-0.2, 1.35, 0.85], [0, 0.95, 2.6]];
  await say([
    [null, 'It was very quiet. The books had all gone back to bed. Nell Larkin was looking at her own two hands, as if somebody had just handed them to her.', { shot: two }],
    ['nell', 'I had a brother. He was called Wilf. He had ears like a taxi with the doors open. I can remember his EARS.', { shot: () => on('nell', { d: 1.0 }), face: ['nell', { happy: 0.8, sad: 0.6 }] }],
    ['door', 'There’s something else here with your name on it, Nell Larkin. It has been here for a long time. Somebody came in one day, and gave it to me. She couldn’t say who it was for. That made her very cross.', { shot: 'heart' }],
  ]);
  K.heart.light(0.3); const gm = await cast('grandma', [0.0, 0, 1.5, 0]); gm.userData.model.traverse(m => { if (m.isMesh) m.castShadow = false; }); silver(gm, 0.02); await tween(1.8, k => silver(gm, k)); FX.chime(880);
  const GM = [[0.35, 1.42, 2.75], [0, 1.36, 1.5]];
  await say([
    [null, 'A little of the light came down out of the amber. It was pale silver. And it was somebody that two of the people in that room had loved.', { shot: [[1.8, 1.6, 3.6], [0, 1.1, 1.6]] }],
    ['grandma', 'Hello. I don’t know who you are. Isn’t that silly? But I know that you’re THERE.', { shot: GM }],
    ['grandma', 'I keep on laying an extra cup for tea. I buy two of things. Whenever anything funny happens, I turn round to tell somebody, and there’s a space. It’s just my height. I think that it has got plaits.', { shot: GM }],
    ['nell', 'Rosie.', { shot: () => on('nell', { d: 1.0 }), face: ['nell', { sad: 0.9, happy: 0.3 }] }],
    ['grandma', 'They tell me that I sealed that door all by myself. Well, I know what I’m like, and I could never have done it by myself. So it was you. Whoever you are. I can’t remember it. But I can RESPECT it. I’m looking back as hard as I can.', { shot: GM }],
    ['grandma', 'If somebody has found you, then I expect that it was somebody stubborn. I do hope she’s one of mine. Have some tea. Use the good cups. And don’t you dare stay nine for my sake. It’s LOVELY, being old. You can hit people with a stick.', { shot: GM, face: ['grandma', { happy: 0.9 }] }],
    [null, 'She put her head on one side, as though she were listening for something. Then she smiled, and she went back up into the light.', { shot: [[1.8, 1.6, 3.6], [0, 1.1, 1.6]], do: () => tween(2.6, k => { silver(gm, 1 - k); gm.position.y = k * 0.5; if (k >= 1) { gm.visible = false; K.heart.light(1); } }) }],
    [null, 'Nobody could say anything for a bit. Wren and Nell held on to each other, and cried, and then they caught each other’s eye. And of course that did it.', { shot: two, do: () => { turnTo(wren, Math.PI / 2, 0.6); turnTo(P('nell'), -Math.PI / 2, 0.6); gesture('wren', 'hug', 4); gesture('nell', 'hug', 4); tween(0.8, k => { wren.position.x = -0.5 + k * 0.28; P('nell').position.x = 0.45 - k * 0.22; }); } }],
    ['door', 'A First Word needs a Keeper. I had thought of asking the Ashby girl, but she’s already got one, and it’s rude to be greedy. I should like to ask somebody who knows exactly what it costs to be lost.', { shot: 'heart' }],
    ['nell', 'ME?', { shot: () => { P('nell').rotation.y = Math.PI; return on('nell', { d: 1.0 }); }, face: ['nell', { surprised: 1, happy: 0.4 }] }],
    ['door', 'Nell Larkin, Keeper of Memory. If you’d like to. You would have to grow up, of course.', { shot: 'heart', do: () => { sparkle(orb(), '#ffe2a0', 80, 2); FX.bong(1); } }],
    ['nell', 'Yes, PLEASE.', { shot: () => on('nell', { d: 1.0 }), face: ['nell', { happy: 1 }] }],
  ]);
  sparkle(V3(0.25, 0.9, 2.4), '#ffe2a0', 60, 1.4); FX.grow(); K.rings(3);
  await say([
    ['theo', 'Has anybody else noticed that she’s a bit TALLER?', { shot: two, do: () => { const n = P('nell'); tween(2, k => n.scale.setScalar(1 + k * 0.035)); }, face: ['theo', { surprised: 0.7, happy: 0.6 }] }],
    ['wren', 'Come on. It’s breakfast time. My dad’s out there, and he’s going to want to give you about nine kinds of bread.', { shot: two, face: ['wren', { happy: 1 }], do: () => turnTo(wren, Math.PI - 0.6, 0.5) }],
  ]);
}
function silver(p, k) { p.userData.model.traverse(m => { if (!m.isMesh) return; const ms = [].concat(m.material); const n = ms[0].name, L = /Tops|Onepiece|Accessory/.test(n) ? 2 : /Bottoms|Shoes/.test(n) ? 3 : /Hair/i.test(n) ? 4 : /Body|Face_00_SKIN/.test(n) ? 5 : /EyeWhite/.test(n) ? 6 : /Iris/.test(n) ? 7 : /Highlight/.test(n) ? 8 : 9; m.renderOrder = L; ms.forEach(mt => { if (mt.isOutline) { mt.visible = false; return; } if (!mt.userData.sv) { mt.userData.sv = true; mt.transparent = true; mt.depthWrite = L <= 5; if (mt.color) mt.color.multiply(new THREE.Color('#8ea2d0')); if (mt.shadeColorFactor) mt.shadeColorFactor.multiply(new THREE.Color('#7088c0')); if (mt.emissive) mt.emissive.set('#16203a'); mt.needsUpdate = true; } mt.opacity = 0.8 * k; if (mt.uniforms?.opacity) mt.uniforms.opacity.value = 0.8 * k; }); }); }
C.begin([sceneRings, scenePrice, sceneName, sceneNell], { cue: 'memory', start: ['tree', 'open'], next: 'Founders’ Day, and the good cups.' });
