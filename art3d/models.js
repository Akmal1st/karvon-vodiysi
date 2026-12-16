/* O'yindagi har bir bino uchun 3D model. Har biri o'z kataklari markazida quriladi:
   s katakli bino x va z bo'yicha -s..+s birlikni egallaydi (1 katak = 2 birlik).
   Old yuzlar: +z (ekranda chap-old) va +x (o'ng-old). q: bino turi yoki dala bosqichi, win: qish. */
import {THREE, M, rnd, add, box, cyl, dome, arch, windowAt, doorAt, beams, roof, shed, pole, awning, sphere, rock, crown, tree, many, leafMat} from "./lib.js";

const P = {red: 0xb3263f, blue: 0x2f6fb0, orange: 0xe58a2c, turq: 0x1f9fa3, yellow: 0xeec04a, green: 0x5f8f45};
/* oddiy uy qutisi: devor, tom, to'sinlar, eshik va derazalar */
function hut(x0, z0, x1, z1, h, wall, o = {}) { box(x0, z0, x1, z1, 0, h, wall, .06); roof(x0, z0, x1, z1, h, M.dirt, wall); beams("z", x0, x1, h - .18, z1); if (o.beamsX !== false) beams("x", z0, z1, h - .18, x1);
  if (o.door != null) doorAt("z", o.door, .34, .62, z1); for (const c of o.wz || []) windowAt("z", c, .2, .62, .26, z1); for (const c of o.wx || []) windowAt("x", c, .2, .62, .26, x1); }
function stack(x, z, n, w, h, d, mat, gap = .02) { for (let i = 0; i < n; i++) box(x - w / 2, z - d / 2 + i * (d + gap), x + w / 2, z + d / 2 + i * (d + gap), 0, h, mat, .02); }
function logs(x, z, n, len = .6, axis = "x") { let k = 0; for (let row = 0; k < n; row++) for (let i = 0; i < 4 - row && k < n; i++, k++) { const m = cyl(0, 0, .07, .07, 0, len, M.wood, 10); if (axis == "x") { m.rotation.z = Math.PI / 2; m.position.set(x, .07 + row * .12, z + (i - (3 - row) / 2) * .145); } else { m.rotation.x = Math.PI / 2; m.position.set(x + (i - (3 - row) / 2) * .145, .07 + row * .12, z); } } }
function pot(x, z, s = 1, mat = M.terracotta) { const pts = [[0, 0], [.07, 0], [.11, .06], [.12, .14], [.08, .22], [.05, .26], [.065, .28], [0, .28]].map(([a, b]) => new THREE.Vector2(a * s, b * s)); add(new THREE.LatheGeometry(pts, 16), mat, x, 0, z); }
function plot(s, mat = M.soil) { const m = box(-s + .06, -s + .06, s - .06, s - .06, 0, .06, mat, .03); m.castShadow = false; for (const [a, b, c, d] of [[-s + .02, -s + .02, s - .02, -s + .1], [-s + .02, s - .1, s - .02, s - .02], [-s + .02, -s + .02, -s + .1, s - .02], [s - .1, -s + .02, s - .02, s - .02]]) box(a, b, c, d, 0, .11, M.dirt, .03); }
function fence(x0, z0, x1, z1) { const len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(len / .35)); for (let i = 0; i <= n; i++) { const t = i / n; pole(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, 0, .32, .025); }
  for (const y of [.14, .27]) { const m = add(new THREE.BoxGeometry(len, .03, .03), M.wood, (x0 + x1) / 2, y, (z0 + z1) / 2); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); } }
function crops(s, n, fn) { const pts = []; for (let r = -s + .25; r < s - .2; r += .28) for (let c = -s + .2; c < s - .15; c += .09) pts.push([c + (rnd() - .5) * .04, r + (rnd() - .5) * .05]); return fn(pts); }
function minaret(x, z, r, h, cap = M.dome) { cyl(x, z, r * 1.15, r, 0, h, M.brick, 20); cyl(x, z, r * 1.05, r * 1.05, h * .7, h * .7 + .14, M.tiles, 20); cyl(x, z, r * .9, r * 1.45, h, h + .12, M.pale, 20); const d = dome(x, z, r * 1.05, h + .12, cap, 1.2); return d; }
function tapchan(x0, z0, x1, z1) { box(x0, z0, x1, z1, 0, .32, M.wood, .02); box(x0 + .06, z0 + .06, x1 - .06, z1 - .06, .32, .36, M.rug, .01); for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) box(x - .04, z - .04, x + .04, z + .04, .32, .55, M.wood, .01); }

export const MODELS = {
  saroy: {s: 3, build() {
    box(-2.85, -2.85, 2.85, 2.85, 0, .35, M.brick, .06);
    box(-2.3, -2.3, 2.3, 2.1, .35, 2.6, M.brick, .06); for (const y of [.75, 2.35]) box(-2.32, -2.32, 2.32, 2.12, y, y + .18, M.tiles, .01);
    roof(-2.3, -2.3, 2.3, 2.1, 2.6, M.dirt, M.brick);
    /* peshtoq */
    box(-1.25, 2.0, 1.25, 2.55, .35, 3.7, M.tiles, .04); arch("z", 0, 1.35, .35, 2.7, 2.56, M.dark, .08); doorAt("z", 0, .8, 1.5, 2.6);
    for (const c of [-1.75, 1.75]) { windowAt("z", c, .32, 1.05, .6, 2.12, true); arch("z", c, .5, .95, .85, 2.11, M.tiles, .03); }
    for (const c of [-1.4, 0, 1.4]) { windowAt("x", c, .32, 1.05, .6, 2.3, true); arch("x", c, .5, .95, .85, 2.29, M.tiles, .03); }
    cyl(-.1, -.4, 1.45, 1.45, 2.6, 3.35, M.tiles, 48); dome(-.1, -.4, 1.5, 3.35, M.dome, 1.15, 12); cyl(-.1, -.4, .03, .02, 5.0, 5.55, M.gold, 8); sphere(-.1, 5.25, -.4, .09, M.gold);
    for (const [x, z] of [[-2.55, 2.4], [2.55, 2.4], [-2.55, -2.55], [2.55, -2.55]]) minaret(x, z, .28, 3.9); } },
  uy: {s: 1, variants: 8, build(q, win) { const l = q >= 4, v = q % 4, wall = [M.plaster, M.sand, M.clayW, M.pale][v], h = l ? 1.9 : 1.15;
    hut(-.8, -.8, .8, .75, h, wall, {door: -.35, wz: [.35], wx: [.1]});
    if (l) { windowAt("z", -.35, .2, 1.35, .26, .75); windowAt("z", .35, .2, 1.35, .26, .75); box(-.55, .76, .55, .98, 1.05, 1.1, M.wood, .01); for (let c = -.5; c <= .5; c += .2) pole(c, .95, 1.1, 1.35, .015); box(-.55, .93, .55, .97, 1.33, 1.37, M.wood, .01); }
    if (v == 1) dome(.1, -.1, .45, h, M.pale, .7); else if (v == 2) { box(-.6, -.6, .05, .05, h, h + .55, wall, .05); roof(-.6, -.6, .05, .05, h + .55, M.dirt, wall); windowAt("z", -.28, .16, h + .14, .22, .05); }
    else if (v == 3 && !win) for (let i = 0; i < 14; i++) sphere(-.4 + rnd() * .9, h + .07, -.5 + rnd() * .9, .045, M.color(0xef8f33));
    if (v == 0 || v == 2) box(.12, .755, .5, .78, h - .75, h - .25, M.rug, .005);
    pot(-.7, .88, 1.2); if (v % 2) pot(-.56, .92, .9, M.clay); crown(.82, .25, .85, .22, 0x55803c, 3); } },
  wood: {s: 1, build(q, win) { box(-.8, -.7, .25, .45, 0, .9, M.darkwood, .03); shed(-.88, -.78, .33, .58, .88, 1.25, win ? M.wood : M.straw); doorAt("z", -.3, .3, .58, .45);
    logs(.6, -.2, 10, .75, "z"); cyl(.4, .7, .14, .14, 0, .22, M.wood, 12); const ax = box(.38, .66, .42, .7, .22, .5, M.wood, .01); ax.rotation.z = .3; tree(-.6, .75, .6, 0x4f7a3a); } },
  stone: {s: 1, build() { rock(-.35, -.35, .55, M.rock, .9, 1); rock(.4, -.45, .4, M.rock, .7, 4); rock(-.5, .35, .35, M.rock, .6, 7);
    stack(.45, .3, 2, .32, .2, .26, M.grey); box(.3, .62, .62, .86, .2, .38, M.grey, .02); pole(.0, .2, 0, 1.5, .04); const arm = pole(.0, .2, 0, .9, .03); arm.rotation.z = 1.1; arm.position.set(-.38, 1.35, .2); } },
  brick: {s: 1, build() { box(-.85, -.85, .5, .5, 0, .2, M.redbrick, .03); cyl(-.2, -.2, .62, .6, .2, .75, M.redbrick, 28); dome(-.2, -.2, .6, .75, M.redbrick, .9);
    cyl(-.55, -.55, .1, .08, .8, 1.6, M.redbrick, 10); const f = arch("z", -.2, .36, .2, .45, .4, M.dark, .08); const glow = arch("z", -.2, .22, .22, .2, .42, M.color(0xff8a2c, .5), .03); glow.material = new THREE.MeshStandardMaterial({color: 0xff9a3c, emissive: 0xff6a1c, emissiveIntensity: 1.2}); glow.userData.win = true;
    for (let i = 0; i < 3; i++) stack(.68, -.6 + i * .38, 1, .26, .32, .3, M.redbrick); } },
  ombor: {s: 2, build(q, win) { hut(-1.75, -1.75, 1.75, 1.3, 1.9, M.sand, {});
    for (const c of [-1, 0, 1]) doorAt("z", c, .5, .95, 1.3, M.wood); for (const c of [-.8, .4]) windowAt("x", c, .22, 1.0, .3, 1.75);
    for (const c of [-.75, .75]) dome(c, -.3, .55, 1.9, M.clayW, .8);
    for (const [x, z] of [[-1.3, 1.65], [-.9, 1.7], [1.4, 1.62]]) { cyl(x, z, .17, .19, 0, .42, M.straw, 12); } stack(.6, 1.5, 1, .5, .3, .3, M.wood); } },
  wheat: {s: 2, variants: 4, field: true, build(q, win) { plot(2); if (win) return; const h = [.12, .3, .52, .62][q], col = [0x8fa640, 0x86b048, 0xb9b84a, 0xdcb44a][q];
    crops(2, 0, pts => { const st = new THREE.CylinderGeometry(.008, .014, 1, 4); st.translate(0, .5, 0); many(st, M.color(0xffffff, .9), pts.length * 3, (o, i) => { const [x, z] = pts[i / 3 | 0]; o.position.set(x + (rnd() - .5) * .06, .05, z + (rnd() - .5) * .06); o.rotation.set((rnd() - .5) * .3, 0, (rnd() - .5) * .3); o.scale.set(1, h * (.8 + rnd() * .4), 1); const c = new THREE.Color(col); c.offsetHSL(0, 0, (rnd() - .5) * .08); return c; });
      if (q >= 2) many(new THREE.CapsuleGeometry(.018, .07, 2, 5), M.color(q == 3 ? 0xe8c25a : 0xb8c060), pts.length * 3, (o, i) => { const [x, z] = pts[i / 3 | 0]; o.position.set(x + (rnd() - .5) * .06, .05 + h * (.85 + rnd() * .3), z + (rnd() - .5) * .06); o.rotation.set((rnd() - .5) * .5, 0, (rnd() - .5) * .5); }); }); } },
  paxta: {s: 2, variants: 4, field: true, build(q, win) { plot(2); if (win) return; const r = [.05, .1, .14, .15][q];
    const pts = []; for (let z = -1.7; z < 1.75; z += .3) for (let x = -1.75; x < 1.8; x += .2) pts.push([x + (rnd() - .5) * .05, z]);
    const bush = new THREE.IcosahedronGeometry(1, 1); many(bush, M.color(0xffffff, .85), pts.length, (o, i) => { o.position.set(pts[i][0], .06 + r * .8, pts[i][1]); o.scale.set(r, r * .9, r); const c = new THREE.Color(0x5f8f45); c.offsetHSL(0, 0, (rnd() - .5) * .1); return c; });
    if (q >= 2) many(new THREE.IcosahedronGeometry(.035, 1), M.color(0xfbfaf4, .9), pts.length * (q == 3 ? 4 : 2), (o, i) => { const [x, z] = pts[i % pts.length]; o.position.set(x + (rnd() - .5) * r * 1.6, .08 + r * (1 + rnd() * .6), z + (rnd() - .5) * r * 1.6); }); } },
  bog: {s: 2, variants: 4, field: true, build(q, win) { plot(2, M.dirt); for (const [x, z] of [[-1.2, -1.2], [.1, -1.3], [1.25, -1.1], [-1.2, .05], [.05, 0], [1.2, .15], [-1.1, 1.3], [.2, 1.3], [1.3, 1.3]]) {
      if (win) { tree(x, z, .75, 0x7d6e5e); continue; } tree(x, z, .75, q == 0 ? 0xf0b5c2 : 0x5f9a44);
      if (q == 3) for (let i = 0; i < 7; i++) sphere(x + (rnd() - .5) * .6, .85 + rnd() * .45, z + (rnd() - .5) * .6, .05, M.color(0xff9a3c, .6)); } } },
  tut: {s: 2, variants: 4, field: true, build(q, win) { plot(2, M.dirt); for (const [x, z] of [[-1.3, -1.2], [-1.3, 0], [-1.3, 1.2], [0, 1.4], [1.3, 1.4]]) tree(x, z, .8, win ? 0x7d6e5e : 0x4c8a4a);
    hut(-.4, -1.5, 1.6, .7, 1.25, M.sand, {door: .3, wz: [1.1], wx: [-.6]}); shed(-.5, -1.6, 1.7, .8, 1.25, 1.55, M.straw);
    for (let i = 0; i <= q; i++) sphere(1.75, .1 + i * .02, .9 - i * .2, .09, M.color(0xf8f2e2), 1.3); } },
  sigir: {s: 2, build(q, win) { plot(2, M.dirt); box(-1.75, -1.75, .6, -.25, 0, 1.1, M.clayW, .05); shed(-1.85, -1.85, .7, -.15, 1.05, 1.5, M.darkwood); doorAt("z", -.6, .7, .85, -.25, M.wood); windowAt("x", -1.0, .25, .6, .2, .6);
    fence(-1.8, -.1, -1.8, 1.8); fence(-1.8, 1.8, 1.8, 1.8); fence(1.8, -1.8, 1.8, 1.8); for (const [x, z] of [[1.25, -1.2]]) { cyl(x, z, .4, .25, 0, .7, M.straw, 16); dome(x, z, .26, .7, M.straw, .8); } box(-1.2, 1.25, -.2, 1.55, 0, .25, M.wood, .02); } },
  novvoy: {s: 1, build() { hut(-.8, -.8, .8, .25, 1.2, M.sand, {door: -.35, wz: [.35], wx: [-.3]}); dome(.35, -.35, .3, 1.2, M.clayW, 1);
    awning(-.05, .25, .8, .85, 1.0, .82, M.cloth(P.red)); box(.05, .55, .7, .75, 0, .5, M.wood, .02); for (let i = 0; i < 4; i++) { const b = sphere(.15 + i * .15, .54, .65, .08, M.color(0xd8a050), .45); }
    const t = cyl(-.55, .6, .26, .2, 0, .5, M.clay, 20); dome(-.55, .6, .2, .5, M.clay, .6); cyl(-.55, .6, .08, .08, .55, .6, M.dark, 12); } },
  toquv: {s: 1, build() { hut(-.8, -.8, .8, .5, 1.25, M.sand, {door: -.45, wx: [-.2]}); box(-.5, -.5, .3, .1, 1.25, 1.6, M.pale, .04);
    awning(-.05, .5, .85, .9, 1.0, .85, M.cloth(0xe8dcc0)); /* dastgoh */ for (const x of [.05, .7]) for (const z of [.6, .82]) pole(x, z, 0, .6, .02); box(.05, .58, .7, .84, .55, .58, M.wood, .005);
    [P.blue, P.yellow, P.red].forEach((c, i) => box(.12 + i * .2, .7, .28 + i * .2, .72, .1, .55, M.cloth(c), .002)); } },
  atlas: {s: 1, build() { hut(-.8, -.8, .8, .65, 1.4, M.pale, {wx: [-.3, .3]}); arch("z", 0, .7, 0, 1.05, .66, M.tiles, .04); doorAt("z", 0, .4, .8, .7); dome(0, -.1, .45, 1.4, M.color(P.red, .5), .9);
    for (const [x, c] of [[-.55, 0], [.55, 1]]) { pole(x - .15, .9, 0, .9, .02); pole(x + .15, .9, 0, .9, .02); box(x - .14, .89, x + .14, .91, .12, .86, M.ikat, .002); } } },
  iron: {s: 1, build() { rock(-.2, -.3, .75, M.redrock, 1.1, 2); rock(.55, -.4, .45, M.redrock, .8, 5); arch("z", -.25, .55, 0, .75, .38, M.dark, .2, false);
    for (const x of [-.55, .05]) pole(x, .42, 0, .78, .045); const b = box(-.6, .38, .1, .46, .74, .84, M.wood, .01); rock(.6, .6, .12, M.redrock, .6, 9);
    box(.3, .55, .75, .85, .12, .35, M.darkwood, .02); for (const x of [.36, .69]) { const w = cyl(0, 0, .09, .09, 0, .04, M.iron, 12); w.rotation.x = Math.PI / 2; w.position.set(x, .1, .86); } } },
  temir: {s: 1, build() { hut(-.85, -.85, .55, .45, 1.2, M.clayW, {wx: [-.3]}); arch("z", -.15, .6, 0, .85, .46, M.dark, .08); const f = arch("z", -.15, .3, .12, .22, .48, M.color(0xff8a2c), .02); f.material = new THREE.MeshStandardMaterial({color: 0xff9a3c, emissive: 0xff6a1c, emissiveIntensity: 1.4}); f.userData.win = true;
    box(-.75, -.75, -.4, -.4, 1.2, 1.95, M.redbrick, .03); box(.6, .55, .9, .75, 0, .28, M.wood, .02); box(.62, .58, .88, .72, .28, .4, M.iron, .02); box(.7, -.3, .85, .2, 0, .7, M.iron, .02); } },
  bozor: {s: 2, build(q, win) { box(-1.9, -1.9, 1.9, 1.9, 0, .05, M.dirt, .02).castShadow = false; [[-1.0, -1.0, P.red], [1.0, -1.0, P.blue], [-1.0, 1.0, P.orange], [1.0, 1.0, P.turq]].forEach(([x, z, c], k) => {
      box(x - .6, z - .1, x + .6, z + .25, 0, .5, M.wood, .02); awning(x - .7, z - .55, x + .7, z + .6, 1.25, 1.0, M.cloth(c));
      const goods = [[0xef8f33, .08], [0xc22f49, .07], [0x7fae4c, .11], [0xf0c143, .07]][k]; for (let i = 0; i < 7; i++) sphere(x - .45 + i * .15, .57, z + .05 + (i % 2) * .08, goods[1], M.color(goods[0], .6));
      pot(x - .45, z + .45, .9); pot(x + .5, z + .5, 1.1, M.clay); }); cyl(0, 0, .22, .25, 0, .35, M.brick, 16); } },
  karvon: {s: 2, build() { const H = 1.55; for (const [a, b, c, d] of [[-1.9, -1.9, 1.9, -1.2], [-1.9, 1.2, 1.9, 1.9], [-1.9, -1.2, -1.2, 1.2], [1.2, -1.2, 1.9, 1.2]]) box(a, b, c, d, 0, H, M.plaster, .04);
    box(-1.2, -1.2, 1.2, 1.2, 0, .04, M.dirt, .01); roof(-1.9, -1.9, 1.9, 1.9, H, M.dirt, M.plaster);
    box(-.75, 1.75, .75, 2.0, 0, 2.2, M.brick, .03); arch("z", 0, .9, 0, 1.55, 2.01, M.dark, .08); box(-.8, 1.95, .8, 2.02, 1.75, 1.95, M.tiles, .01);
    for (const c of [-1.3, 1.3]) windowAt("z", c, .22, .7, .3, 1.9, true); for (const c of [-1.2, 0, 1.2]) windowAt("x", c, .22, .7, .3, 1.9, true);
    for (const c of [-.6, 0, .6]) arch("z", c, .32, 0, .8, -1.2, M.dark, .05); for (const [x, z] of [[-1.9, -1.9], [1.9, -1.9], [-1.9, 1.9], [1.9, 1.9]]) { cyl(x, z, .28, .24, 0, 1.95, M.plaster, 16); dome(x, z, .25, 1.95, M.clayW, .8); }
    cyl(0, 0, .3, .3, 0, .35, M.brick, 16); } },
  quduq: {s: 1, build() { cyl(0, 0, .45, .48, 0, .45, M.brick, 24, true).material.side = THREE.DoubleSide; add(new THREE.CircleGeometry(.42, 24), M.color(0x1f3d44, .1), 0, .3, 0).rotation.x = -Math.PI / 2;
    for (const s of [-.4, .4]) box(s - .04, -.04, s + .04, .04, 0, 1.1, M.wood, .01); const b = cyl(0, 0, .04, .04, 0, .9, M.wood, 8); b.rotation.z = Math.PI / 2; b.position.set(0, 1.0, 0); box(-.06, -.06, .06, .06, .55, .7, M.darkwood, .01);
    shed(-.55, -.25, .55, .25, 1.05, 1.3, M.wood, "x"); pot(.6, .55, 1.2); } },
  sardoba: {s: 1, build() { cyl(0, -.1, .78, .78, 0, .5, M.sand, 32); dome(0, -.1, .76, .5, M.clayW, .8); box(-.32, .45, .32, .95, 0, .95, M.plaster, .04); arch("z", 0, .3, 0, .7, .96, M.color(0x1d6f83, .3), .06); cyl(0, -.1, .1, .1, 1.08, 1.25, M.clayW, 12); } },
  choy: {s: 1, build(q, win) { hut(-.8, -.85, .8, -.15, 1.25, M.pale, {wx: [-.5]}); for (const c of [-.4, .35]) windowAt("z", c, .26, .35, .55, -.15, true);
    tapchan(-.75, .05, .75, .8); box(-.2, .3, .2, .55, .36, .48, M.wood, .01); sphere(0, .56, .42, .08, M.color(0x3b6fb0, .4), .8); cyl(.2, .4, .06, .05, .36, .58, M.gold, 12);
    for (const [x, z] of [[-.78, .85], [.78, .85]]) pole(x, z, 0, 1.15, .035); shed(-.85, -.2, .85, .9, 1.05, 1.25, win ? M.wood : M.cloth(P.turq)); } },
  hammom: {s: 1, build() { box(-.85, -.85, .85, .85, 0, .8, M.sand, .06); roof(-.85, -.85, .85, .85, .8, M.dirt, M.sand); doorAt("z", 0, .32, .6, .85, M.color(P.blue, .6)); windowAt("x", -.3, .16, .4, .2, .85);
    for (const [x, z, r] of [[-.4, -.4, .32], [.4, -.35, .27], [-.38, .38, .26], [.35, .35, .36]]) dome(x, z, r, .8, M.color(0x8fc7c0, .5), .85); cyl(.6, -.65, .07, .06, .8, 1.35, M.redbrick, 10); } },
  gul: {s: 1, build(q, win) { box(-.9, -.9, .9, .9, 0, .08, M.color(win ? 0xb8b2a0 : 0x6f9a44), .03).castShadow = false; for (const [a, b, c, d] of [[-.92, -.92, .92, -.82], [-.92, .82, .92, .92], [-.92, -.92, -.82, .92], [.82, -.92, .92, .92]]) box(a, b, c, d, 0, .14, M.pale, .02);
    cyl(0, 0, .28, .3, 0, .22, M.pale, 20); add(new THREE.CircleGeometry(.24, 20), M.color(0x36a6ba, .1), 0, .2, 0).rotation.x = -Math.PI / 2; if (win) return;
    const cols = [0xc22f49, 0xffd04d, 0xf58fb0, 0xfafafa, 0xe0602c]; many(new THREE.IcosahedronGeometry(.11, 1), M.color(0xffffff, .9), 40, (o, i) => { const a = rnd() * 6.28, d = .42 + rnd() * .38; o.position.set(Math.cos(a) * d * (Math.abs(Math.cos(a)) > .7 ? 1 : 1), .12, Math.sin(a) * d); o.scale.set(1, .7, 1); const c = new THREE.Color(0x4f8a3c); c.offsetHSL(0, 0, (rnd() - .5) * .1); return c; });
    many(new THREE.IcosahedronGeometry(.035, 1), M.color(0xffffff, .7), 90, (o, i) => { const a = rnd() * 6.28, d = .4 + rnd() * .42; o.position.set(Math.cos(a) * d, .2 + rnd() * .06, Math.sin(a) * d); return cols[i % 5]; }); } },
  rasad: {s: 2, build() { box(-1.85, -1.85, 1.85, 1.85, 0, .3, M.sand, .05); cyl(0, 0, 1.45, 1.42, .3, 2.6, M.brick, 48); for (const [y, m] of [[.75, M.tiles], [2.0, M.lapis]]) cyl(0, 0, 1.47, 1.47, y, y + .22, m, 48);
    dome(0, 0, 1.25, 2.6, M.lapis, .7, 0); /* sekstant tirqishi */ box(-.12, .55, .12, 1.48, 1.0, 3.3, M.dark, .01); arch("z", 0, .5, .3, .9, 1.45, M.dark, .06);
    for (const a of [-.9, .9]) windowAt("x", a, .2, 1.3, .35, Math.sqrt(1.45 ** 2 - a * a) - .02, true);
    const t = cyl(0, 0, .05, .07, 0, 1.0, M.iron, 12); t.rotation.z = -.7; t.position.set(.3, 3.4, .1); } },
  minora: {s: 1, build() { box(-.6, -.6, .6, .6, 0, .3, M.grey, .04); cyl(0, 0, .45, .38, .3, 2.9, M.brick, 24); cyl(0, 0, .4, .4, 1.4, 1.62, M.tiles, 24); arch("z", 0, .3, .3, .6, .44, M.dark, .06);
    cyl(0, 0, .62, .62, 2.9, 3.05, M.wood, 24); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; pole(Math.cos(a) * .52, Math.sin(a) * .52, 3.05, 3.55, .03); } dome(0, 0, .65, 3.55, M.color(P.red, .6), .6); windowAt("x", 0, .14, 2.1, .3, .38, true); } },
  qorgon: {s: 2, build() { const H = 1.7; for (const [a, b, c, d] of [[-1.8, -1.8, 1.8, -1.35], [-1.8, 1.35, 1.8, 1.8], [-1.8, -1.35, -1.35, 1.35], [1.35, -1.35, 1.8, 1.35]]) box(a, b, c, d, 0, H, M.clayW, .04);
    box(-1.35, -1.35, 1.35, 1.35, 0, .04, M.dirt, .01); for (let c = -1.65; c <= 1.7; c += .3) { box(c - .08, 1.62, c + .08, 1.8, H, H + .25, M.clayW, .02); box(1.62, c - .08, 1.8, c + .08, H, H + .25, M.clayW, .02); box(c - .08, -1.8, c + .08, -1.62, H, H + .25, M.clayW, .02); box(-1.8, c - .08, -1.62, c + .08, H, H + .25, M.clayW, .02); }
    arch("z", 0, .9, 0, 1.25, 1.81, M.dark, .1, false); doorAt("z", 0, .7, 1.05, 1.82, M.darkwood);
    for (const [x, z] of [[-1.75, -1.75], [1.75, -1.75], [-1.75, 1.75], [1.75, 1.75]]) { cyl(x, z, .42, .36, 0, 2.3, M.clayW, 20); cyl(x, z, .4, .4, 1.8, 1.95, M.color(P.red, .7), 20); cyl(x, z, .44, .44, 2.3, 2.42, M.clayW, 20); }
    for (const c of [-.8, .8]) windowAt("x", c, .12, 1.0, .3, 1.8, false); pole(0, 0, 0, 2.6, .03); const fl = box(0, -.01, .45, .01, 2.25, 2.55, M.cloth(P.red), .002); } },
};

/* daraxtlar: q turi (0 oddiy, 1 terak, 2 katta, 3 kesilgan to'nka, 4 kichik, 5 buta), sea fasl (0 bahor, 1 yoz, 2 kuz, 3 qish) */
const LEAF = [[0x6f9444, 0x5d8a3c, 0xc98d3a], [0x4f7f45, 0x44743f, 0x8a8240], [0x6a9244, 0x557f38, 0xb0623a]];
export function treeModel(q, sea) { const win = sea == 3, x = 0, z = 0;
  if (q == 3) { cyl(0, 0, .13, .11, 0, .3, M.darkwood, 12); add(new THREE.CircleGeometry(.11, 12), M.color(0xd9b07a), 0, .301, 0).rotation.x = -Math.PI / 2; return; }
  if (q == 1) { cyl(0, 0, .06, .05, 0, .5, M.darkwood, 8); const pts = [0, .28, .36, .34, .27, .17, 0].map((r, i) => new THREE.Vector2(r, i * .42));
    const g = new THREE.LatheGeometry(pts, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + (Math.sin(p.getY(i) * 9 + Math.atan2(p.getZ(i), p.getX(i)) * 3) * .06); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals();
    const c = new THREE.Color([0x4f7f45, 0x44743f, 0x8a8240, 0x4a6f5f][sea]), cols = []; for (let i = 0; i < p.count; i++) { const l = .75 + p.getY(i) / 2.5 * .35; cols.push(c.r * l, c.g * l, c.b * l); } g.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
    add(g, leafMat, 0, .3, 0); return; }
  if (q == 5) { const c = [0x7f9a4a, 0x6f8c44, 0xa5864a, 0x8a8a70][sea]; crown(-.12, .25, 0, .34, c, 3, .7); crown(.2, .2, .12, .26, c, 2, .7); if (sea == 0) for (let i = 0; i < 10; i++) sphere((rnd() - .5) * .6, .3 + rnd() * .2, (rnd() - .5) * .5, .035, M.color(0xf7d3dd)); return; }
  const s = q == 2 ? 1.6 : q == 4 ? 1.1 : 1.3;
  /* qish: yalang'och shoxlar uzoqdan kulrang-jigarrang toj bo'lib ko'rinadi, ustida qor */
  if (win) { tree(x, z, s, 0x7d6e5e); return; }
  tree(x, z, s, LEAF[q == 2 ? 2 : 0][sea] ?? 0x5d8a3c); if (sea == 0 && q != 2) for (let i = 0; i < 14; i++) sphere((rnd() - .5) * .8 * s, (1.1 + rnd() * .6) * s, (rnd() - .5) * .8 * s, .04, M.color(0xf0c4cf)); }
/* qoyalar: q shakl, ore=1 temir (qizg'ish) */
export function rockModel(q, ore) { const m = ore ? M.redrock : M.rock, n = 3 + q % 2; rock(-.1, -.15, .7 + q * .04, m, 1.9 + (q & 1) * .4, q * 3 + 1, true);
  for (let i = 1; i < n; i++) { const a = i * 2.1 + q, d = .62; rock(Math.cos(a) * d, Math.sin(a) * d, .32 + rnd() * .2, m, 1.3, q * 5 + i, true); } }
