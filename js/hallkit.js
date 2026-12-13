// The Hall of Echoes, ready for a chapter: candles, sky, and the whole school sitting at the long tables.
//   const H = await openHall(E)  ->  { hall, room }   (pass { stage: H.hall } to the story so spells light the Hall)
import * as THREE from 'three';
import { buildHall } from './hall.js?v=1';
import { preloadChars, makePerson, bakePerson, crowd, HAIR } from './chars.js?v=1';
import { seatOn } from './seat.js?v=1';

export async function openHall(E, { empty = [] } = {}) { // empty: [[ink, side, z0, z1], ...] seats left free for the cast
  const hall = buildHall(E), well = hall.quill.parent; E.hallBanners = E.banners;
  well.position.y = -0.75; well.children.forEach(o => { if (o.isPointLight) { o.intensity = 1.6; o.distance = 5; } if (o.isMesh && o.material.isMeshPhysicalMaterial) o.material.depthWrite = false; });
  hall.quill.scale.setScalar(0.62); hall.front.intensity = 8; hall.quill.traverse(o => { if (o.isMesh && o.material.emissiveIntensity > 0.5) o.material.emissiveIntensity = 0.35; });
  await preloadChars(); E.kidMeshes.forEach(m => m.visible = false); const meshes = [];
  const skins = [['light', null], ['light', '#fff0e6'], ['dark', null], ['dark', '#ffe6d0'], ['light', '#f4dcc4'], ['dark', '#d8c0b0']];
  const hairsF = [['Long', HAIR.black], ['Buns', HAIR.brown], ['Long', HAIR.blond], ['BuzzedFemale', HAIR.dark], ['Long', HAIR.red], ['Buns', HAIR.chestnut]], hairsM = [['SimpleParted', HAIR.brown], ['Buzzed', HAIR.black], ['SimpleParted', HAIR.blond], ['SimpleParted', HAIR.dark], ['Buzzed', HAIR.chestnut], ['SimpleParted', HAIR.red]]; let vi = 0;
  for (const ink of ['ember', 'tide', 'star', 'moss']) { const seats = hall.kids.filter(k => k.ink === ink && !empty.some(([i, s, a, b]) => i === ink && s === k.s && k.z > a && k.z < b)), mine = [];
    for (let k = 0; k < 6; k++) { const f = k % 2 === 0, sk = skins[(k + vi) % 6], hr = (f ? hairsF : hairsM)[(k * 5 + vi) % 6]; const p = await makePerson({ body: f ? 'f' : 'm', skin: sk[0], tint: sk[1], hair: hr[0], hairColor: hr[1], ink, cardigan: ['#8a8a96', '#a84a3a', '#4a6a8a', '#7a8a5a'][k % 4], kidScale: 0.74 + (k % 3) * 0.03 }); p.userData.A.sit = 1; p.userData.A.talk = k % 2; p.userData.A.look = (k % 3 - 1) * 0.4; p.setTime(k % 2 ? 'Sitting_Talking_Loop' : 'Sitting_Idle_Loop', k * 0.83); p.tick(0, 0); mine.push({ parts: bakePerson(p), matrices: [], s: p.scale.x }); vi++; }
    seats.forEach((st, i) => { const v = mine[(i * 7 + (st.s > 0 ? 3 : 0)) % mine.length], ry = st.s > 0 ? -Math.PI / 2 : Math.PI / 2; v.matrices.push(new THREE.Matrix4().compose(new THREE.Vector3(st.x + st.s * 1.02, 0.36, st.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry + (Math.random() - 0.5) * 0.25, 0)), new THREE.Vector3().setScalar(v.s))); });
    meshes.push(...crowd(E.scene, mine)); }
  const room = { g: hall.root, spots: {}, tick: (dt, t) => hall.update(dt, t), shots: {
    open: [[2.6, 3.4, -20.5], [0, 1.4, 2]], ceiling: [[0.6, 1.4, -15.5], [0, 16, 3]], head: [[0, 2.5, -21.6], [0, 2.1, -26.3]], star: [[0.4, 2.6, -15.5], [3.2, 0.9, -2]], feast: [[4.75, 2.0, 8.3], [2.2, 0.85, 8.3]], feastL: [[0.4, 1.9, 10.6], [2.4, 0.95, 7.8]], aisle: [[1.6, 1.8, 11.0], [0.0, 0.8, 7.2]], valeFar: [[0, 2.4, -22.4], [0, 2.15, -26.3]], wide: [[0, 6.5, 24], [0, 3, -10]], spell: [[1.0, 1.7, 12.0], [1.6, 1.0, 6.5]] } };
  return { hall, room, crowd: meshes, kids: hall.kids };
}
export const onBench = (p, z, side = -1, x = 3.2) => { p.userData.on = { d: 0.85, up: 0.35, side: 0.12 }; p.userData.benched = true; return seatOn(p, x + side * 0.96, z, 0.505, side < 0 ? Math.PI / 2 : -Math.PI / 2); }; // Starlight's bench (x = 8 is Moss)
export const onChair = (p, x) => seatOn(p, x, -26.36, 1.725, 0);   // the grand chairs at the head table
