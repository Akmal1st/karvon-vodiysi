/* 3D modellar uchun umumiy narsalar: shovqin, kodda yasalgan fakturalar, materiallar, yordamchi shakllar.
   Hamma fakturalar shu yerda chiziladi, tashqi rasm yo'q. */
import * as THREE from "three";
import {RoundedBoxGeometry} from "../proto3d/vendor/RoundedBoxGeometry.js";
import {mergeVertices} from "three/addons/utils/BufferGeometryUtils.js";
export {THREE, mergeVertices};

export let seed = 7;
export const setSeed = s => seed = s;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export function hash(x, y) { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
function vnoise(x, y) { const a = Math.floor(x), b = Math.floor(y), s = t => t * t * (3 - 2 * t), u = s(x - a), v = s(y - b), m = (p, q, t) => p + (q - p) * t; return m(m(hash(a, b), hash(a + 1, b), u), m(hash(a, b + 1), hash(a + 1, b + 1), u), v); }
export const fbm = (x, y, o = 5) => { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); a *= .5; f *= 2.03; } return s; };
const lerp = (a, b, t) => a + (b - a) * t, mixc = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

function tex(size, paint, repeat = 1) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d"), img = g.createImageData(size, size), bump = new Uint8ClampedArray(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const [r, gg, b, h] = paint(x / size, y / size, x, y), i = (y * size + x) * 4; img.data[i] = r; img.data[i + 1] = gg; img.data[i + 2] = b; img.data[i + 3] = 255; bump[y * size + x] = h; }
  g.putImageData(img, 0, 0);
  const bc = document.createElement("canvas"); bc.width = bc.height = size; const bg = bc.getContext("2d"), bi = bg.createImageData(size, size);
  for (let i = 0; i < size * size; i++) { bi.data[i * 4] = bi.data[i * 4 + 1] = bi.data[i * 4 + 2] = bump[i]; bi.data[i * 4 + 3] = 255; }
  bg.putImageData(bi, 0, 0);
  const map = new THREE.CanvasTexture(c), bm = new THREE.CanvasTexture(bc);
  for (const t of [map, bm]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 8; }
  map.colorSpace = THREE.SRGBColorSpace; return {map, bump: bm};
}
/* suvoq: och, bo'yoqsiz; rangi material.color bilan beriladi */
const plaster = tex(512, (u, v) => { const n = fbm(u * 18, v * 18), d = fbm(u * 70, v * 70, 3), stain = fbm(u * 3 + 9, v * 3);
  let c = mixc([236, 226, 210], [212, 198, 180], n * .9 + (v > .82 ? (v - .82) * 2.2 : 0)); c = mixc(c, [180, 168, 150], Math.max(0, stain - .58) * 1.4); c = c.map(x => x * (.93 + d * .14));
  return [...c, 128 + (n - .5) * 120 + (d - .5) * 70]; });
const brick = tex(512, (u, v) => { const rows = 16, row = Math.floor(v * rows), off = row % 2 ? .5 : 0, cols = 6, cu = (u * cols + off) % 1, cv = (v * rows) % 1;
  const mortar = cu < .05 || cv < .12, id = hash(Math.floor(u * cols + off), row), n = fbm(u * 40, v * 40, 3);
  let c = mortar ? [205, 190, 160] : mixc([196, 150, 102], [168, 120, 80], id * .8); c = c.map(z => z * (.9 + n * .2)); return [...c, mortar ? 70 : 170 + n * 60]; });
const tiles = tex(512, (u, v) => { const k = 8, a = (u * k) % 1, b = (v * k) % 1, cx = Math.floor(u * k), cy = Math.floor(v * k);
  const star = Math.abs(a - .5) + Math.abs(b - .5) < .32, ring = Math.hypot(a - .5, b - .5) < .17, grout = a < .04 || b < .04;
  let c = grout ? [228, 222, 205] : star ? ((cx + cy) % 2 ? [24, 150, 160] : [32, 82, 150]) : [242, 236, 220]; if (ring && !grout) c = [214, 170, 60];
  const n = fbm(u * 60, v * 60, 3); c = c.map(z => z * (.9 + n * .16)); return [...c, grout ? 60 : 190]; });
const domeTex = tex(512, (u, v) => { const k = 28, a = (u * k) % 1, b = (v * k * .6) % 1, grout = a < .06 || b < .08, id = hash(Math.floor(u * k), Math.floor(v * k * .6));
  let c = grout ? [210, 220, 214] : mixc([28, 160, 168], [44, 196, 190], id); if (!grout && id > .92) c = [36, 84, 152];
  const n = fbm(u * 50, v * 50, 2); c = c.map(z => z * (.88 + n * .2)); return [...c, grout ? 70 : 200]; });
const dirt = tex(512, (u, v) => { const n = fbm(u * 14, v * 14), m = fbm(u * 80, v * 80, 3); let c = mixc([196, 166, 120], [168, 136, 94], n); c = c.map(z => z * (.88 + m * .24)); if (m > .72) c = [150, 132, 110]; return [...c, 120 + (m - .5) * 200]; });
const soil = tex(512, (u, v) => { const n = fbm(u * 10, v * 10), m = fbm(u * 90, v * 90, 3), furrow = Math.sin(v * Math.PI * 2 * 9) * .5 + .5;
  let c = mixc([132, 96, 64], [104, 74, 50], n); c = c.map(z => z * (.82 + furrow * .22 + m * .16)); return [...c, 60 + furrow * 150 + (m - .5) * 60]; });
const wood = tex(256, (u, v) => { const n = fbm(u * 3, v * 40, 4), c = mixc([140, 98, 62], [98, 66, 42], n); return [...c, 128 + (n - .5) * 200]; });
const rockT = tex(512, (u, v) => { const n = fbm(u * 9, v * 9), m = fbm(u * 50, v * 50, 3), cr = Math.abs(fbm(u * 6 + 3, v * 6) - .5) < .015; let c = [200, 200, 196].map(z => z * (.75 + n * .3 + (m - .5) * .2) * (cr ? .6 : 1)); return [...c, 100 + n * 100 + m * 50 - (cr ? 80 : 0)]; });
export const leafT = tex(512, (u, v, x, y) => { const n = hash(x >> 2, y >> 2), m = fbm(u * 40, v * 40, 3); const k = 200 + (n - .5) * 90 + (m - .5) * 60; return [k, k, k, n > .5 ? 230 : 40]; }, 3);
/* atlas: abr naqshi, chetlari "oqib ketgan" */
const ikat = tex(256, (u, v) => { const w = Math.sin(v * 14 + Math.sin(u * 9) * .8) + (fbm(u * 30, v * 4, 2) - .5) * .9, band = ((Math.floor(u * 5 + Math.sin(v * 6) * .2) % 5) + 5) % 5;
  const cols = [[196, 40, 70], [244, 196, 60], [36, 90, 160], [250, 240, 225], [30, 150, 140]]; const c = w > .2 ? cols[band] : w > -.4 ? cols[(band + 2) % 5] : cols[3]; return [...c, 128]; });
const rug = tex(256, (u, v) => { const b = Math.min(u, v, 1 - u, 1 - v), diam = Math.abs(((u * 4) % 1) - .5) + Math.abs(((v * 3) % 1) - .5) < .28;
  const c = b < .08 ? [40, 30, 60] : b < .12 ? [230, 200, 120] : diam ? [235, 205, 140] : [150, 30, 45]; return [...c.map(z => z * (.9 + hash(u * 256 | 0, v * 256 | 0) * .15)), 128]; });

const S = (o) => new THREE.MeshStandardMaterial(o);
const T = (t, rep = 1) => { const m = t.map.clone(), b = t.bump.clone(); for (const x of [m, b]) { x.repeat.set(rep, rep); x.needsUpdate = true; } return [m, b]; };
const TM = (t, rep, o = {}) => { const [map, bumpMap] = T(t, rep); return S({map, bumpMap, bumpScale: 2, roughness: .92, ...o}); };
export const M = {
  plaster: TM(plaster, 1, {color: 0xd9b88e, bumpScale: 2.2, roughness: .95}),
  sand: TM(plaster, 1, {color: 0xe8cf9f, bumpScale: 2.2, roughness: .95}),
  clayW: TM(plaster, 1, {color: 0xd8a06c, bumpScale: 2.2, roughness: .95}),
  pale: TM(plaster, 1, {color: 0xf2e2c4, bumpScale: 2.2, roughness: .95}),
  grey: TM(plaster, 1, {color: 0xc4c6bc, bumpScale: 2.2, roughness: .95}),
  brick: TM(brick, 1, {bumpScale: 2.5, roughness: .9}),
  redbrick: TM(brick, 1, {color: 0xe0a080, bumpScale: 2.5, roughness: .9}),
  tiles: TM(tiles, 1, {bumpScale: 1.2, roughness: .35, metalness: .05}),
  dome: TM(domeTex, 1, {bumpScale: 1.4, roughness: .3, metalness: .08}),
  lapis: TM(domeTex, 1, {color: 0x6f8fd8, bumpScale: 1.4, roughness: .3, metalness: .08}),
  dirt: TM(dirt, 1, {bumpScale: 2.5, roughness: 1}),
  soil: TM(soil, 1, {bumpScale: 3, roughness: 1}),
  wood: TM(wood, 1, {bumpScale: 1.5, roughness: .85}),
  darkwood: TM(wood, 1, {color: 0x8a6a50, bumpScale: 1.5, roughness: .85}),
  rock: TM(rockT, 1, {color: 0xb9b8b0, bumpScale: 4, roughness: .95}),
  redrock: TM(rockT, 1, {color: 0xc48468, bumpScale: 4, roughness: .95}),
  ikat: S({map: ikat.map, roughness: .55}),
  rug: S({map: rug.map, roughness: .9}),
  dark: S({color: 0x2a1c14, roughness: 1}),
  win: S({color: 0x1d1714, roughness: .6}),
  iron: S({color: 0x4a4e52, roughness: .45, metalness: .7}),
  gold: S({color: 0xd9a63a, roughness: .3, metalness: .8}),
  clay: S({color: 0xb5754a, roughness: .9}),
  terracotta: S({color: 0xc46f48, roughness: .85}),
  straw: S({color: 0xd9b45a, roughness: .95}),
  cloth: c => S({color: c, roughness: .8, side: THREE.DoubleSide}),
  color: (c, r = .8) => S({color: c, roughness: r}),
};
export const leafMat = S({vertexColors: true, map: leafT.map, bumpMap: leafT.bump, bumpScale: 4, roughness: .85});

/* ---------- shakllar: hammasi joriy guruhga (G) qo'shiladi ---------- */
let G = null; export const setGroup = g => G = g;
export function add(geo, mat, x, y, z, parent = G) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
/* quti: x0..x1, z0..z1, y0..y1 */
export function box(x0, z0, x1, z1, y0, y1, mat, r = .05) { const w = x1 - x0, d = z1 - z0, h = y1 - y0, rr = Math.min(r, w / 2.2, d / 2.2, h / 2.2);
  const g = rr > .005 ? new RoundedBoxGeometry(w, h, d, 2, rr) : new THREE.BoxGeometry(w, h, d); fitUV(g, w, h, d); return add(g, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); }
/* faktura zichligi o'lchamga qarab: 1 birlik = fakturaning 0.5 qismi */
function fitUV(g, w, h, d) { const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
  if (ay > .5) uv.setXY(i, x * .5, z * .5); else if (ax > .5) uv.setXY(i, z * .5, y * .5); else uv.setXY(i, x * .5, y * .5); } }
export function cyl(x, z, r0, r1, y0, y1, mat, seg = 28, open = false) { const g = new THREE.CylinderGeometry(r1, r0, y1 - y0, seg, 1, open); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * r0 * 3, uv.getY(i) * (y1 - y0) * .5); return add(g, mat, x, (y0 + y1) / 2, z); }
export function dome(x, z, r, y, mat, hk = 1, ribs = 0) { const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20, a = t * Math.PI / 2; pts.push(new THREE.Vector2(Math.max(.001, Math.cos(a) * r * (1 - t * t * .1)), Math.sin(a) * r * hk + (t > .92 ? (t - .92) * r * 1.2 : 0))); }
  const g = new THREE.LatheGeometry(pts, 48); if (ribs) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const px = p.getX(i), pz = p.getZ(i), rr = Math.hypot(px, pz), a = Math.atan2(pz, px), k = 1 + Math.abs(Math.sin(a * ribs)) * .05 * (rr / r); p.setX(i, px * k); p.setZ(i, pz * k); } g.computeVertexNormals(); }
  return add(g, mat, x, y, z); }
/* ravoq shaklidagi teshik (eshik/deraza), devor yuzasiga: face "z" (+z yuz) yoki "x" (+x yuz) */
export function arch(face, c, w, y0, h, at, mat = M.dark, depth = .06, pointed = true) { const s = new THREE.Shape(), hw = w / 2, hs = h - hw * (pointed ? 1.15 : 1);
  s.moveTo(-hw, 0); s.lineTo(-hw, hs); if (pointed) { s.quadraticCurveTo(-hw, h - hw * .2, 0, h); s.quadraticCurveTo(hw, h - hw * .2, hw, hs); } else s.absarc(0, hs, hw, Math.PI, 0, true); s.lineTo(hw, 0);
  const g = new THREE.ExtrudeGeometry(s, {depth, bevelEnabled: false}); const m = add(g, mat, 0, y0, 0); if (face == "z") m.position.set(c, y0, at - depth * .4); else { m.rotation.y = Math.PI / 2; m.position.set(at - depth * .4, y0, c); } m.castShadow = false; return m; }
/* deraza: kechasi yonadi (userData.win) */
export function windowAt(face, c, w, y0, h, at, pointed = false) { const m = arch(face, c, w, y0, h, at, M.win, .05, pointed); m.userData.win = true; return m; }
export function doorAt(face, c, w, h, at, mat = M.darkwood) { const fr = arch(face, c, w + .12, 0, h + .08, at, M.wood, .05, true); const d = arch(face, c, w, 0, h, at + .015, mat, .05, true); return d; }
/* tom ustidagi to'sin uchlari */
export function beams(face, a, b, y, at) { for (let c = a + .15; c < b - .05; c += .3) { const m = add(new THREE.CylinderGeometry(.035, .04, .28, 6), M.wood, 0, y, 0); if (face == "z") { m.rotation.x = Math.PI / 2; m.position.set(c, y, at + .08); } else { m.rotation.z = Math.PI / 2; m.position.set(at + .08, y, c); } } }
/* tekis tom: parapet bilan */
export function roof(x0, z0, x1, z1, y, mat, wall = mat) { box(x0 + .06, z0 + .06, x1 - .06, z1 - .06, y - .02, y + .03, M.dirt, 0); for (const [a, b, c, d] of [[x0, z0, x1, z0 + .1], [x0, z1 - .1, x1, z1], [x0, z0, x0 + .1, z1], [x1 - .1, z0, x1, z1]]) box(a, b, c, d, y, y + .16, wall, .03); }
/* bir tomonga qiya tom (yog'och yoki qamish) */
export function shed(x0, z0, x1, z1, yLow, yHigh, mat, axis = "z") { const w = x1 - x0, d = z1 - z0, len = axis == "z" ? d : w, rise = yHigh - yLow, L = Math.hypot(len, rise), g = new THREE.BoxGeometry(axis == "z" ? w : L, .07, axis == "z" ? L : d);
  fitUV(g, w, .07, d); const m = add(g, mat, (x0 + x1) / 2, (yLow + yHigh) / 2, (z0 + z1) / 2); if (axis == "z") m.rotation.x = Math.atan2(rise, len); else m.rotation.z = -Math.atan2(rise, len); return m; }
export function pole(x, z, y0, y1, r = .04, mat = M.wood) { return cyl(x, z, r, r * .85, y0, y1, mat, 8); }
/* soyabon (mato) */
export function awning(x0, z0, x1, z1, yBack, yFront, cloth) { const m = shed(x0, z0, x1, z1, yFront, yBack, cloth); for (const [x, z] of [[x0 + .04, z1 - .04], [x1 - .04, z1 - .04]]) pole(x, z, 0, yFront); return m; }
export function sphere(x, y, z, r, mat, sy = 1) { const m = add(new THREE.SphereGeometry(r, 16, 12), mat, x, y, z); m.scale.y = sy; return m; }
/* xira tosh: noise bilan buzilgan dodekaedr */
export function rock(x, z, r, mat = M.rock, sy = .7, k = 0, crag = false) { const g = mergeVertices(new THREE.DodecahedronGeometry(r, crag ? 1 : 2)), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i), q = v.clone().normalize(), f = 1 + (fbm(q.x * 2.2 + k, q.y * 2.2 + q.z * 2.2, 3) - .5) * (crag ? 1 : .7) + (crag ? (hash(i, k) - .5) * .25 : 0); p.setXYZ(i, v.x * f, Math.max(-.05, v.y * f * sy), v.z * f); }
  g.computeVertexNormals(); const uv = []; for (let i = 0; i < p.count; i++) uv.push(p.getX(i) * .6 + p.getY(i) * .3, p.getZ(i) * .6 + p.getY(i) * .3); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return add(g, mat, x, 0, z); }
/* bargli daraxt toji: silliq, vertex rangli */
export function crown(x, y, z, r, color, n = 7, flat = .85) { const base = new THREE.Color(color);
  for (let i = 0; i < n; i++) { const rr = r * (.55 + rnd() * .35), a = rnd() * 6.28, d = rnd() * r * .55; let g = mergeVertices(new THREE.IcosahedronGeometry(rr, 3)); const p = g.attributes.position, cols = [];
    for (let j = 0; j < p.count; j++) { const v = new THREE.Vector3().fromBufferAttribute(p, j), q = v.clone().normalize(), k = 1 + (fbm(q.x * 3 + i * 7 + x, q.y * 3 + q.z * 3, 3) - .5) * .5; p.setXYZ(j, v.x * k, v.y * k * flat, v.z * k); const l = .7 + (q.y + 1) * .22 + (hash(j, i) - .5) * .2; cols.push(base.r * l, base.g * l, base.b * l); }
    g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3)); g.computeVertexNormals(); add(g, leafMat, x + Math.cos(a) * d, y + (rnd() - .3) * r * .5, z + Math.sin(a) * d); } }
export function tree(x, z, s, color, opts = {}) { cyl(x, z, .08 * s, .05 * s, 0, 1.0 * s, M.darkwood, 8); if (opts.bare) { for (let i = 0; i < 9; i++) { const L = (.5 + rnd() * .4) * s, b = add(new THREE.CylinderGeometry(.012 * s, .035 * s, L, 5), M.darkwood, 0, 0, 0), a = rnd() * 6.28, t = .5 + rnd() * .5;
    b.rotation.set(Math.cos(a) * t, 0, Math.sin(a) * t); b.position.set(x - Math.sin(a) * t * L / 2 * -1, (.9 + rnd() * .3) * s + L / 2 * Math.cos(t), z + Math.cos(a) * t * L / 2 * 0); } return; }
  crown(x, 1.3 * s, z, .7 * s, color, 8); }
/* instansiyalangan ko'p mayda narsa */
export function many(geo, mat, n, place) { const im = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D(), c = new THREE.Color(); for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); const col = place(o, i); o.updateMatrix(); im.setMatrixAt(i, o.matrix); if (col != null) { c.set(col); im.setColorAt(i, c); } }
  im.castShadow = im.receiveShadow = true; G.add(im); return im; }
