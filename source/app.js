import * as THREE from 'three';
import { OrbitControls } from 'orbit';

const U = 1.27; // mm per grid unit
const $ = id => document.getElementById(id);
const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) k.startsWith('on') ? e[k] = v : e.setAttribute(k, v); e.append(...kids.filter(k => k != null)); return e; };
const V = (x, y, h = 0) => new THREE.Vector3(x * U, h, -y * U); // grid x, grid y, height in mm
const HV = (hole, h = 0) => { const p = holeXY(hole); return V(p.x, p.y, h); };

// ---------- model index ----------
const WIRES = NETS.flatMap(n => n.wires.map(w => ({ ...w, net: n.name, color: w.color || n.color }))).sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
const partById = new Map(PARTS.map(p => [p.id, p]));
const wireById = new Map(WIRES.map(w => [w.id, w]));
const netByName = new Map(NETS.map(n => [n.name, n]));
const stripPins = new Map(), stripWires = new Map();
const push = (m, k, v) => { if (!m.has(k)) m.set(k, []); m.get(k).push(v); };
for (const p of PARTS) for (const q of p.pins) push(stripPins, strip(q.hole), { p, q });
for (const w of WIRES) { push(stripWires, strip(w.from), { w, here: w.from, there: w.to }); push(stripWires, strip(w.to), { w, here: w.to, there: w.from }); }

// ---------- renderer ----------
const canvas = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1b1d20);
const camera = new THREE.PerspectiveCamera(32, 1, 4, 6000);
const controls = new OrbitControls(camera, canvas);
controls.screenSpacePanning = true;
controls.maxPolarAngle = 1.45;
controls.minDistance = 25;
controls.maxDistance = 2500;
controls.zoomToCursor = true;
scene.add(new THREE.HemisphereLight(0xffffff, 0x55585e, 2.1));
const sun = new THREE.DirectionalLight(0xffffff, 1.2);
sun.position.set(-80, 200, 120);
scene.add(sun);
let dirty = true;
const redraw = () => { dirty = true; };
controls.addEventListener('change', redraw);

// ---------- object table: one state texel per board, part, pin and wire ----------
const objs = [];
function newObj(o) { o.i = objs.length; o.boxes = []; o.vis = true; objs.push(o); return o; }
const MAXO = 2048;
const stateData = new Uint8Array(MAXO * 4);
const stateTex = new THREE.DataTexture(stateData, MAXO, 1);
stateTex.needsUpdate = true;
function patch(mat) {
  mat.onBeforeCompile = s => {
    s.uniforms.stateTex = { value: stateTex };
    s.vertexShader = 'attribute float oid;\nuniform sampler2D stateTex;\nvarying vec3 vState;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvState = texelFetch(stateTex, ivec2(int(oid + 0.5), 0), 0).rgb;\nif (vState.r > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);');
    s.fragmentShader = 'varying vec3 vState;\n' + s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\nif (vState.g > 0.5) gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.6, 0.59, 0.56), 0.82);\nif (vState.b > 0.5) gl_FragColor.rgb = gl_FragColor.rgb * 1.12 + 0.05;');
  };
  return mat;
}

// ---------- merged geometry ----------
const buf = { pos: [], nor: [], col: [], oid: [] };
const tmpC = new THREE.Color();
function add(geo, color, o, matrix) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (matrix) g.applyMatrix4(matrix);
  const p = g.attributes.position.array, n = g.attributes.normal.array;
  tmpC.set(color);
  for (let i = 0; i < p.length; i += 3) { buf.pos.push(p[i], p[i + 1], p[i + 2]); buf.nor.push(n[i], n[i + 1], n[i + 2]); buf.col.push(tmpC.r, tmpC.g, tmpC.b); buf.oid.push(o.i); }
  g.dispose();
}
const unitBox = new THREE.BoxGeometry(1, 1, 1).toNonIndexed();
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), ONE = new THREE.Vector3(1, 1, 1);
const box = (o, color, cx, cy, cz, sx, sy, sz) => add(unitBox, color, o, M.compose(new THREE.Vector3(cx, cy, cz), Q.identity(), new THREE.Vector3(sx, sy, sz)));
const cylCache = {};
function cyl(o, color, a, b, r, seg = 8, open = false) {
  const k = seg + (open ? 'o' : 'c');
  const g = cylCache[k] ||= new THREE.CylinderGeometry(1, 1, 1, seg, 1, open).toNonIndexed();
  const d = b.clone().sub(a), len = d.length(); if (len < 1e-4) return;
  add(g, color, o, M.compose(a.clone().add(b).multiplyScalar(.5), Q.setFromUnitVectors(Y, d.normalize()), new THREE.Vector3(r, len, r)));
}
const ball = new THREE.IcosahedronGeometry(1, 1);
const joint = (o, color, at, r) => add(ball, color, o, M.compose(at, Q.identity(), new THREE.Vector3(r, r, r)));
function hit(o, min, max) { o.boxes.push(new THREE.Box3(min, max)); }
const around = (c, rx, h0, h1, rz) => [new THREE.Vector3(c.x - rx, h0, c.z - rz), new THREE.Vector3(c.x + rx, h1, c.z + rz)];

// ---------- breadboards ----------
const holes = [];
function textCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t; };
const boardObj = newObj({ type: 'board' });
for (const b of BOARDS) {
  const x0 = -3, x1 = 131, ya = b.y0 - 11.5, yb = b.y0 + 32.3;
  box(boardObj, '#cfccc2', (x0 + x1) / 2 * U, -4.05, -(ya + yb) / 2 * U, (x1 - x0) * U, 8, (yb - ya) * U);
  const S = 15, [c, g] = textCanvas((x1 - x0) * S, Math.round((yb - ya) * S));
  const px = x => (x - x0) * S, py = y => (yb - (b.y0 + y)) * S;
  g.fillStyle = '#e2dfd6'; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = '#b9b6ac'; g.fillRect(px(0), py(12.3), 128 * S, 2.6 * S);
  for (const [y, col] of [[31.4, '#c22'], [26.6, '#2355c4'], [-4.6, '#c22'], [-9.4, '#2355c4']]) { g.fillStyle = col; g.fillRect(px(4), py(y) - 3, 57 * S, 6); g.fillRect(px(65), py(y) - 3, 57 * S, 6); }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const [y, t, col] of [[30, '+', '#b11'], [28, '−', '#1747a8'], [-6, '+', '#b11'], [-8, '−', '#1747a8']]) { g.fillStyle = col; g.font = 'bold ' + 2.2 * S + 'px system-ui,sans-serif'; g.fillText(t, px(1), py(y)); g.fillText(t, px(127), py(y)); }
  g.fillStyle = '#26282c'; g.font = '700 ' + 1.8 * S + 'px system-ui,sans-serif';
  for (const r of 'abcdefghij') { g.fillText(r, px(-.4), py(ROWY[r])); g.fillText(r, px(128.4), py(ROWY[r])); }
  for (let col = 1; col <= 63; col++) if (col === 1 || col % 5 === 0) { g.fillText(col, px(col * 2), py(-2.3)); g.fillText(col, px(col * 2), py(24.6)); }
  g.textAlign = 'left'; g.fillText(b.id + '  ' + b.label, px(7), py(-10.6) + 2);
  const m = new THREE.Mesh(new THREE.PlaneGeometry((x1 - x0) * U, (yb - ya) * U), new THREE.MeshBasicMaterial({ map: tex(c) }));
  m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2 * U, 0, -(ya + yb) / 2 * U); scene.add(m);
  for (let col = 1; col <= 63; col++) {
    for (const r of 'abcdefghij') holes.push(b.id + ' ' + r + col);
    for (const r of ['T+', 'T-', 'B+', 'B-']) { const h = b.id + ' ' + r + col; if (holeExists(h)) holes.push(h); }
  }
}
const holeMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.15, 1.15).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial(), holes.length);
const HOLE = new THREE.Color('#4a4c50'), HOLE_ON = new THREE.Color('#ff7a00');
holes.forEach((h, i) => { holeMesh.setMatrixAt(i, M.makeTranslation(HV(h, .12))); holeMesh.setColorAt(i, HOLE); });
holeMesh.frustumCulled = false;
scene.add(holeMesh);

// ---------- parts ----------
const SILVER = '#9a9ea5', BLACK = '#202226';
const dyn = { leds: new Map(), segs: new Map(), caps: new Map() };
const labels = [];
const partObj = new Map();
function label(text, pos, o, size, near) {
  const [c, g] = textCanvas(8, 48); g.font = '600 32px system-ui,sans-serif'; c.width = Math.ceil(g.measureText(text).width) + 16;
  g.font = '600 32px system-ui,sans-serif'; g.fillStyle = '#17191ce0'; g.fillRect(0, 0, c.width, 48); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(text, c.width / 2, 25);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(c), depthTest: false }));
  s.scale.set(size * c.width / 48, size, 1); s.position.copy(pos); s.renderOrder = 5; s.userData = { o, near, size, aspect: c.width / 48 }; scene.add(s); labels.push(s);
}
const BANDS = { '470': ['#e8d21d', '#7b3fb5', '#7a4a21'], '1k': ['#7a4a21', '#111111', '#cc2222'], '2k2': ['#cc2222', '#cc2222', '#cc2222'], '3k3': ['#ee7d11', '#ee7d11', '#cc2222'], '10k': ['#7a4a21', '#111111', '#ee7d11'], '68k': ['#2456c9', '#80838a', '#ee7d11'] };
const LEDC = { red: ['#8a2a26', '#ff3b30'], yellow: ['#8f7a18', '#ffe21f'], green: ['#236b34', '#35ff6a'] };
const icTops = [];

// bent lead from a hole up to a point
function lead(o, hole, to, r = .28) { const a = HV(hole, -1), k = HV(hole, to.y); cyl(o, SILVER, a, k, r, 6); if (k.distanceTo(to) > .05) { cyl(o, SILVER, k, to, r, 6); joint(o, SILVER, k, r); } }

for (const p of PARTS) {
  const o = newObj({ type: 'part', part: p, stage: p.stage });
  partObj.set(p.id, o);
  const pts = p.pins.map(q => HV(q.hole));
  const mid = pts.reduce((s, v) => s.add(v), new THREE.Vector3()).divideScalar(pts.length);
  const b = p.box, bc = b ? V((b[0] + b[2]) / 2, (b[1] + b[3]) / 2) : mid, bw = b ? (b[2] - b[0]) * U : 0, bd = b ? (b[3] - b[1]) * U : 0;
  const pinObjs = p.pins.map(q => newObj({ type: 'pin', part: p, pin: q, stage: p.stage }));
  pinObjs.forEach((po, i) => { if (p.kind !== 'J') hit(po, ...around(pts[i], 1.2, 0, 2.4, 1.2)); else hit(po, ...around(pts[i], 3, 0, 5, 3)); });
  if (p.kind === 'IC') {
    const n = p.pins.length / 2;
    p.pins.forEach((q, i) => { const a = pts[i], dir = i < n ? -1 : 1; box(pinObjs[i], SILVER, a.x, 2.5, a.z - dir * .25, 1, .5, 1.4); box(pinObjs[i], SILVER, a.x, 1, a.z, .9, 3, .4); });
    box(o, BLACK, bc.x, 3, bc.z, bw, 3.6, bd);
    icTops.push({ o, p, x: bc.x, z: bc.z, w: bw, d: bd });
    hit(o, ...around(bc, bw / 2, 1.2, 4.9, bd / 2));
  } else if (p.kind === 'R') {
    const a = pts[0].clone().setY(1.2), z = pts[1].clone().setY(1.2), d = z.clone().sub(a), len = d.length(); d.normalize();
    const L = Math.min(6.4, len * .8), at = t => mid.clone().setY(1.2).addScaledVector(d, t);
    lead(pinObjs[0], p.pins[0].hole, at(-L / 2)); lead(pinObjs[1], p.pins[1].hole, at(L / 2));
    cyl(o, '#cfae7c', at(-L / 2), at(L / 2), 1, 10);
    const bands = BANDS[p.value] || ['#888', '#888', '#888'];
    [-.33, -.18, -.03, .29].forEach((t, i) => cyl(o, i < 3 ? bands[i] : '#b8901a', at((t - .048) * L), at((t + .048) * L), 1.09, 10, true));
    hit(o, ...around(mid, Math.max(1.1, Math.abs(d.x) * L / 2), 0, 2.4, Math.max(1.1, Math.abs(d.z) * L / 2)));
  } else if (p.kind === 'C') {
    const d = pts[1].clone().sub(pts[0]).normalize(), film = /film/.test(p.value), c = mid.clone().setY(2.7);
    p.pins.forEach((q, i) => lead(pinObjs[i], q.hole, c.clone().addScaledVector(d, i ? .9 : -.9).setY(2), .25));
    const g = film ? new THREE.BoxGeometry(3.4, 3, 1.7) : new THREE.CylinderGeometry(1.6, 1.6, 1.1, 14).rotateX(Math.PI / 2);
    add(g, film ? '#2e7d5b' : '#c8861f', o, M.compose(c, Q.setFromUnitVectors(new THREE.Vector3(1, 0, 0), d), ONE));
    hit(o, ...around(mid, 1.5, 1, 4.4, 1.5));
  } else if (p.kind === 'CE') {
    const r = b ? Math.min(bw, bd) / 2 : 2.5, h = p.top * U, c = bc.clone();
    p.pins.forEach((q, i) => lead(pinObjs[i], q.hole, c.clone().add(pts[i].clone().sub(c).setY(0).clampLength(0, r * .7)).setY(2), .28));
    cyl(o, '#2b3a67', c.clone().setY(1.8), c.clone().setY(h), r, 20);
    cyl(o, '#c5c8cd', c.clone().setY(h), c.clone().setY(h + .2), r * .86, 20);
    const m = pts[1].clone().sub(c).setY(0).normalize(), ang = Math.atan2(m.x, m.z);
    add(new THREE.CylinderGeometry(r + .06, r + .06, h - 1.9, 8, 1, true, ang - .4, .8), '#d9dde3', o, M.makeTranslation(c.x, (h + 1.8) / 2, c.z));
    add(new THREE.PlaneGeometry(r * .8, .5).rotateX(-Math.PI / 2), '#2b3a67', o, M.makeTranslation(c.x + m.x * r * .4, h + .23, c.z + m.z * r * .4));
    hit(o, ...around(c, r, 1.8, h, r));
    label(p.value, c.clone().setY(h + 2.5), o, 2.4, 230);
  } else if (p.kind === 'LED') {
    const c = mid.clone(), col = LEDC[p.value] || LEDC.red, flat = Math.sign(pts[1].x - pts[0].x) || 1;
    p.pins.forEach((q, i) => lead(pinObjs[i], q.hole, c.clone().setX(c.x + (i ? flat : -flat) * 1.27).setY(3.2)));
    const mat = new THREE.MeshLambertMaterial({ color: col[0], emissive: 0x000000 });
    const g = new THREE.Group(); g.position.set(c.x, 0, c.z);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.35, 4.4, 20), mat); body.position.y = 5.3;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(2.35, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat); dome.position.y = 7.5;
    g.add(body, dome); scene.add(g);
    add(new THREE.CylinderGeometry(2.55, 2.55, .6, 20, 1, false, flat * Math.PI / 2 + .75, Math.PI * 2 - 1.5), col[0], o, M.makeTranslation(c.x, 3.4, c.z));
    dyn.leds.set(p.id, { g, mat, off: col[0], on: col[1], lit: false });
    hit(o, ...around(c, 2.5, 3, 9.9, 2.5));
    // neighbouring LED names are wider than the gap, so alternate them behind and in front
    const row = PARTS.filter(x => x.kind === 'LED' && x.board === p.board && x.pins[0].hole.split(' ')[1][0] === p.pins[0].hole.split(' ')[1][0]);
    const side = row.length < 3 ? 0 : row.indexOf(p) % 2 ? 4.2 : -4.2;
    label(p.label || p.id, c.clone().add(new THREE.Vector3(0, 11, side)), o, 3.1);
  } else if (p.kind === 'SW') {
    const c = bc.clone();
    p.pins.forEach((q, i) => lead(pinObjs[i], q.hole, pts[i].clone().lerp(c, .2).setY(2), .3));
    box(o, '#3c3f45', c.x, 3.4, c.z, 6, 3.2, 6);
    box(o, SILVER, c.x, 5.1, c.z, 5.6, .25, 5.6);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, 2.2, 18), new THREE.MeshLambertMaterial({ color: '#b8322a' }));
    cap.position.set(c.x, 6.2, c.z); scene.add(cap);
    const net = (p.pins.find(q => q.net && q.net !== 'VCC' && q.net !== 'GND') || {}).net;
    dyn.caps.set(p.id, { cap, net }); o.button = net;
    hit(o, ...around(c, 3, 1.8, 7.4, 3));
    label(p.label || p.id, c.clone().setY(11.5), o, 3.4);
  } else if (p.kind === 'DISP') {
    const c = bc.clone(), top = p.top * U;
    p.pins.forEach((q, i) => cyl(pinObjs[i], SILVER, pts[i].clone().setY(-1), pts[i].clone().setY(2.2), .35, 6));
    box(o, '#d9d7d2', c.x, (top + 1.8) / 2, c.z, bw, top - 1.8, bd);
    box(o, '#26282c', c.x, top + .05, c.z, bw - .9, .12, bd - .9);
    const s = Math.min(bw / 12.7, bd / 17.8), segs = {};
    // z is negative toward the top of the digit
    const seg = (n, x, z, w, d) => { const mat = new THREE.MeshBasicMaterial({ color: '#55494a' }); const geo = n === 'dp' ? new THREE.CircleGeometry(.85 * s, 12) : new THREE.PlaneGeometry(w * s, d * s); geo.rotateX(-Math.PI / 2); const m = new THREE.Mesh(geo, mat); m.position.set(c.x + x * s, top + .25, c.z + z * s); scene.add(m); segs[n] = { m, mat }; };
    seg('a', .2, -5.9, 4.6, 1.15); seg('g', -.2, 0, 4.6, 1.15); seg('d', -.6, 5.9, 4.6, 1.15);
    seg('f', -2.95, -2.95, 1.15, 4.7); seg('b', 3.05, -2.95, 1.15, 4.7); seg('e', -3.35, 2.95, 1.15, 4.7); seg('c', 2.65, 2.95, 1.15, 4.7); seg('dp', 4.6, 6.2);
    dyn.segs.set(p.id, { segs, on: {} });
    hit(o, ...around(c, bw / 2, 1.8, top + .3, bd / 2));
    label(p.id + ' ' + (p.label || ''), V((b[0] + b[2]) / 2, b[3] + 1.5, top + 1), o, 3.2);
  } else if (p.kind === 'NPN') {
    const c = mid.clone(), R = 2.4;
    p.pins.forEach((q, i) => { lead(pinObjs[i], q.hole, c.clone().setX(c.x + (i - 1) * 1.3).setY(3.4), .25); label(q.name, pts[i].clone().add(new THREE.Vector3(0, 1.5, 2.4)), o, 1.7, 110); });
    // half round body: flat face toward row a (+z)
    const shape = new THREE.Shape(); shape.moveTo(-R, -.7); shape.lineTo(R, -.7); shape.absarc(0, -.7, R, 0, Math.PI, false);
    const g = new THREE.ExtrudeGeometry(shape, { depth: 4.6, bevelEnabled: false, curveSegments: 14 }).rotateX(-Math.PI / 2);
    add(g, BLACK, o, M.makeTranslation(c.x, 3.4, c.z));
    hit(o, ...around(c, R, 3.2, 8, 2));
    label(p.id + ' ' + p.value, c.clone().setY(10.8), o, 2.4, 260);
  } else if (p.kind === 'REG') {
    const c = mid.clone(), h = p.top * U, sinkZ0 = c.z - 2.8, sinkZ1 = -b[3] * U, sx = bc.x, depth = sinkZ0 - sinkZ1;
    p.pins.forEach((q, i) => lead(pinObjs[i], q.hole, pts[i].clone().setY(5), .4));
    box(o, BLACK, c.x, 9.5, c.z - .4, 10, 9.5, 3.6);
    box(o, SILVER, c.x, 17, c.z - 1.7, 10, 6, 1.1);
    box(o, '#3b3e44', sx, (h + 3) / 2, sinkZ0 - 1, bw, h - 3, 2);
    for (let i = 0; i < 7; i++) box(o, '#474b52', sx - bw / 2 + .7 + i * (bw - 1.4) / 6, (h + 3) / 2, sinkZ0 - depth / 2, 1.4, h - 3, depth);
    hit(o, new THREE.Vector3(sx - bw / 2, 3, sinkZ1), new THREE.Vector3(sx + bw / 2, h, c.z + 1.4));
    label('LM7805: in, gnd, out', c.clone().setY(h + 4), o, 3.4);
  } else if (p.kind === 'J') {
    const x = bc.x, z = bc.z;
    box(o, '#41454c', x + 2.5, 1, z, bw - 5, 10, bd - 1);
    cyl(o, '#0c0d0f', new THREE.Vector3(x + bw / 2 - 1, 3, z), new THREE.Vector3(x + bw / 2 + .2, 3, z), 3.2, 18);
    p.pins.forEach((q, i) => { const a = pts[i]; box(pinObjs[i], '#2f7d4f', a.x, -.5, a.z, 6, 5, 6); cyl(pinObjs[i], SILVER, a.clone().setY(2), a.clone().setY(3), 1.7, 14); label(i ? '−' : '+', a.clone().add(new THREE.Vector3(-4.5, 5, 0)), o, 3.4); });
    hit(o, ...around(bc, bw / 2, -3, 6, bd / 2));
    label('9 V DC jack', new THREE.Vector3(x, 13, z), o, 3.4);
  } else {
    p.pins.forEach((q, i) => lead(pinObjs[i], q.hole, mid.clone().setY(2)));
  }
}

// IC printing: one texture atlas, one mesh
{
  const CW = 512, CH = 256, cols = 4, rows = Math.max(1, Math.ceil(icTops.length / cols));
  const [c, g] = textCanvas(CW * cols, CH * rows);
  const pos = [], nor = [], uv = [], oid = [];
  icTops.forEach((t, i) => {
    const cx = (i % cols) * CW, cy = Math.floor(i / cols) * CH, w = CW, h = Math.min(CH, Math.round(CW * t.d / t.w));
    g.save(); g.translate(cx, cy);
    g.fillStyle = '#25272c'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#000'; g.beginPath(); g.arc(0, h / 2, h * .17, -Math.PI / 2, Math.PI / 2); g.fill();
    g.strokeStyle = '#a5abb5'; g.lineWidth = 6; g.stroke();
    g.fillStyle = '#e8e8e8'; g.beginPath(); g.arc(34, h - 34, 15, 0, 7); g.fill();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const fs = Math.min(104, h * .36);
    g.font = '700 ' + fs + 'px system-ui,sans-serif'; g.fillText(t.p.type, w / 2 + 12, h * .33, w - 100);
    g.font = '600 ' + fs * .85 + 'px system-ui,sans-serif'; g.fillStyle = '#c3c8d0'; g.fillText(t.p.id, w / 2 + 12, h * .73, w - 100);
    g.restore();
    const u0 = cx / c.width, u1 = (cx + w) / c.width, v1 = 1 - cy / c.height, v0 = 1 - (cy + h) / c.height;
    const x0 = t.x - t.w / 2, x1 = t.x + t.w / 2, z0 = t.z + t.d / 2, z1 = t.z - t.d / 2, y = 4.83;
    for (const [x, z, u, v] of [[x0, z0, u0, v0], [x1, z0, u1, v0], [x1, z1, u1, v1], [x0, z0, u0, v0], [x1, z1, u1, v1], [x0, z1, u0, v1]]) { pos.push(x, y, z); nor.push(0, 1, 0); uv.push(u, v); oid.push(t.o.i); }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('oid', new THREE.Float32BufferAttribute(oid, 1));
  const mesh = new THREE.Mesh(geo, patch(new THREE.MeshBasicMaterial({ map: tex(c) })));
  mesh.frustumCulled = false; scene.add(mesh);
}

// ---------- wires ----------
const WC = { black: '#141518', red: '#d8261c', yellow: '#eab800', blue: '#1d63d8', green: '#128a3a', white: '#f4f4f4', orange: '#ee7712' };
const isJ = (x, y) => ['J1 +', 'J1 -'].some(h => { const p = holeXY(h); return p.x === x && p.y === y; });
for (const w of WIRES) {
  const o = newObj({ type: 'wire', wire: w, stage: w.stage });
  const color = WC[w.color] || w.color, r = .55;
  const pts = w.path.map(([x, y, z]) => V(x, y, z > 0 ? 1 + U * z : isJ(x, y) ? 3 : -1));
  o.pts = pts;
  for (let i = 1; i < pts.length; i++) { cyl(o, color, pts[i - 1], pts[i], r, 7, true); if (i < pts.length - 1) joint(o, color, pts[i], r); }
}

const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.Float32BufferAttribute(buf.pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(buf.nor, 3));
geo.setAttribute('color', new THREE.Float32BufferAttribute(buf.col, 3)); geo.setAttribute('oid', new THREE.Float32BufferAttribute(buf.oid, 1));
const solid = new THREE.Mesh(geo, patch(new THREE.MeshLambertMaterial({ vertexColors: true })));
solid.frustumCulled = false; scene.add(solid);
buf.pos = buf.nor = buf.col = buf.oid = null;

// end markers for build mode
const markers = [0, 1].map(() => {
  const m = new THREE.Mesh(new THREE.RingGeometry(1.5, 2.5, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ff5a00', depthTest: false }));
  m.renderOrder = 4; m.visible = false; scene.add(m); return m;
});

// ---------- visibility and highlight ----------
let stageMax = 6, showWires = true, showLabels = true, sel = null, build = -1;
function selNets() {
  if (!sel) return new Set();
  if (sel.kind === 'net') return new Set([sel.id]);
  if (sel.kind === 'wire') return new Set([wireById.get(sel.id).net]);
  if (sel.kind === 'pin') { const q = partById.get(sel.id).pins.find(q => q.n === sel.n); return new Set(q.net ? [q.net] : []); }
  return new Set(partById.get(sel.id).pins.map(q => q.net).filter(n => n && n !== 'VCC' && n !== 'GND'));
}
const wireIndex = new Map(WIRES.map((w, i) => [w.id, i]));
function visible(o) {
  if (o.type === 'board') return true;
  if (build >= 0) return o.type === 'wire' ? wireIndex.get(o.wire.id) <= build : o.stage <= WIRES[build].stage;
  return o.stage <= stageMax && (o.type !== 'wire' || showWires);
}
function refresh() {
  const nets = selNets(), w = WIRES[build];
  const ends = w ? new Set([strip(w.from), strip(w.to)]) : null;
  for (const o of objs) {
    let dim = false, lit = false;
    if (o.type !== 'board') {
      if (w) {
        if (o.type === 'wire') { lit = o.wire === w; dim = !lit; }
        else if (o.type === 'pin') dim = !ends.has(strip(o.pin.hole));
        else dim = !o.part.pins.some(q => ends.has(strip(q.hole)));
      } else if (sel) {
        const own = sel.id === o.part?.id && (sel.kind === 'part' || sel.kind === 'pin');
        if (o.type === 'wire') { lit = nets.has(o.wire.net); dim = !lit; }
        else if (o.type === 'pin') { lit = nets.has(o.pin.net); dim = !lit && !own; }
        else dim = !(own || o.part.pins.some(q => nets.has(q.net)));
      }
    }
    o.vis = visible(o); o.dim = dim;
    stateData.set([o.vis ? 0 : 255, dim ? 255 : 0, lit ? 255 : 0, 255], o.i * 4);
  }
  stateTex.needsUpdate = true;
  for (const [id, l] of dyn.leds) { const o = partObj.get(id); l.g.visible = o.vis; l.dim = o.dim; }
  for (const [id, d] of dyn.segs) { const o = partObj.get(id); d.dim = o.dim; for (const s of Object.values(d.segs)) s.m.visible = o.vis; }
  for (const [id, s] of dyn.caps) { const o = partObj.get(id); s.cap.visible = o.vis; s.cap.material.color.set(o.dim ? '#c3a39f' : '#b8322a'); }
  paintDynamic();
  // holes joined to the selected net
  const on = new Set();
  if (w) { on.add(w.from); on.add(w.to); }
  else if (nets.size) {
    const strips = new Set();
    for (const x of WIRES) if (nets.has(x.net)) { strips.add(strip(x.from)); strips.add(strip(x.to)); }
    for (const p of PARTS) for (const q of p.pins) if (nets.has(q.net)) strips.add(strip(q.hole));
    for (const h of holes) if (strips.has(strip(h))) on.add(h);
  }
  holes.forEach((h, i) => holeMesh.setColorAt(i, on.has(h) ? HOLE_ON : HOLE));
  holeMesh.instanceColor.needsUpdate = true;
  markers.forEach((m, i) => { m.visible = !!w; if (w) m.position.copy(HV(i ? w.to : w.from, .5)); });
  redraw();
}

// ---------- camera ----------
let anim = null;
function fly(target, dist, polar) {
  $('tip').hidden = true;
  const off = new THREE.Vector3().setFromSphericalCoords(dist, polar, 0);
  anim = { t0: performance.now(), p0: camera.position.clone(), q0: controls.target.clone(), p1: target.clone().add(off), q1: target.clone() };
  redraw();
}
function frame(x0, x1, y0, y1, polar) {
  const t = V((x0 + x1) / 2, (y0 + y1) / 2);
  const w = (x1 - x0) * U, h = (y1 - y0) * U * Math.cos(polar) + 14, tan = Math.tan(camera.fov * Math.PI / 360);
  fly(t, Math.max(h / 2 / tan, w / 2 / (tan * camera.aspect)) * 1.07 + 8, polar);
}
const ys = BOARDS.map(b => b.y0);
const all = polar => frame(-4, 153, Math.min(...ys) - 12, Math.max(...ys) + 33, polar);
let viewName = 'All boards';
function view(name) {
  if (build >= 0 && name !== 'Top view') exitBuild();
  if (name === 'Top view') { // straight down on whatever is being looked at
    if (viewName === 'All boards') all(.001);
    else fly(controls.target.clone(), camera.position.distanceTo(controls.target), .001);
  } else {
    viewName = name;
    if (name === 'All boards') all(.45);
    else { const b = BOARDS.find(b => b.id === name); frame(-4, name === 'BB3' ? 153 : 132, b.y0 - 12, b.y0 + 33, .55); }
  }
  for (const b of $('views').children) b.setAttribute('aria-pressed', b.textContent === name);
}
for (const name of ['All boards', ...BOARDS.map(b => b.id), 'Top view']) $('views').append(el('button', { type: 'button', onclick: () => view(name), 'aria-pressed': 'false' }, name));
function zoomTo(holeList) {
  const p = holeList.map(holeXY), xs = p.map(q => q.x), yy = p.map(q => q.y);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...yy) + Math.max(...yy)) / 2;
  const w = Math.max(36, Math.max(...xs) - Math.min(...xs) + 10), h = Math.max(30, Math.max(...yy) - Math.min(...yy) + 10);
  frame(cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2, .4);
  for (const b of $('views').children) b.setAttribute('aria-pressed', 'false');
  viewName = '';
}

// ---------- info cards ----------
const link = (text, s) => el('button', { type: 'button', class: 'link', onclick: () => select(s, true) }, text);
const netLink = n => n ? link(n, { kind: 'net', id: n }) : 'not connected';
const swatch = c => el('span', { class: 'sw', style: 'background:' + (WC[c] || c) });
function connects(p, q) {
  const k = strip(q.hole), rail = /[TB][+-]/.test(q.hole), out = [];
  for (const x of (stripWires.get(k) || []).filter(x => !rail || x.here === q.hole)) out.push(el('div', {}, link(x.w.id, { kind: 'wire', id: x.w.id }), ' to ' + x.there));
  if (!rail) for (const o of stripPins.get(k) || []) if (o.p !== p || o.q !== q) out.push(el('div', {}, 'with ', link(o.p.id + '.' + o.q.n, { kind: 'pin', id: o.p.id, n: o.q.n }), ' at ' + o.q.hole));
  if (rail) out.push(el('div', {}, 'into the ' + (q.hole.includes('+') ? '+' : '−') + ' rail'));
  if (!out.length) out.push(el('div', { class: 'muted' }, q.net ? 'no wire on this strip' : 'leave open'));
  return out;
}
function table(heads, rows) {
  return el('table', {}, el('colgroup', {}, ...heads.map((h, i) => el('col', { class: heads.length === 4 ? ['a', 'b', 'c', ''][i] : '' }))), el('thead', {}, el('tr', {}, ...heads.map(h => el('th', {}, h)))), el('tbody', {}, ...rows.map(r => el('tr', {}, ...r.map(c => el('td', {}, ...[].concat(c)))))));
}
function card() {
  const out = $('tab-info'); out.textContent = '';
  if (!sel) { out.append(el('p', { class: 'muted' }, 'Nothing selected. Tap or click a part, pin or wire.')); return; }
  out.append(el('div', { class: 'row' }, el('button', { type: 'button', onclick: () => select(null) }, 'Clear selection')));
  if (sel.kind === 'part' || sel.kind === 'pin') {
    const p = partById.get(sel.id);
    out.append(el('h2', {}, p.id + '  ' + (p.type || p.value) + (p.label ? '  "' + p.label + '"' : '')));
    out.append(el('p', {}, [p.board, 'stage ' + p.stage, p.type ? null : p.value, p.note].filter(Boolean).join(', ')));
    const hint = { IC: 'Notch on the left. Pin 1 is bottom left, row e.', NPN: 'Flat face toward row a: E, B, C from left to right.', LED: 'Pin 1 is the anode (long leg). Pin 2 is the cathode (flat side).', CE: 'The striped side is minus.' }[p.kind];
    if (hint) out.append(el('p', { class: 'muted' }, hint));
    out.append(table(['Pin', 'Hole', 'Net', 'Connects to'], p.pins.map(q => {
      const pin = link(q.n + (q.name && q.name !== String(q.n) ? ' ' + q.name : ''), { kind: 'pin', id: p.id, n: q.n });
      if (sel.kind === 'pin' && sel.n === q.n) pin.style.fontWeight = '700';
      return [pin, q.hole, netLink(q.net), connects(p, q)];
    })));
  } else if (sel.kind === 'wire') {
    const w = wireById.get(sel.id);
    out.append(el('h2', {}, 'Wire ' + w.id), el('p', { class: 'big' }, swatch(w.color), w.from + ' to ' + w.to));
    out.append(table(['Field', 'Value'], [['Colour', w.color], ['From', w.from], ['To', w.to], ['Net', netLink(w.net)], ['Cut length', w.mm + ' mm'], ['Stage', String(w.stage)], ...(w.note ? [['Note', w.note]] : [])]));
    out.append(el('div', { class: 'row' }, el('button', { type: 'button', onclick: () => goBuild(wireIndex.get(w.id)) }, 'Build from this wire')));
  } else {
    const n = netByName.get(sel.id), ws = WIRES.filter(w => w.net === sel.id), pins = [];
    for (const p of PARTS) for (const q of p.pins) if (q.net === sel.id) pins.push([link(p.id + '.' + q.n, { kind: 'pin', id: p.id, n: q.n }), p.type || p.value, q.hole]);
    out.append(el('h2', {}, 'Net ' + sel.id), el('p', {}, pins.length + ' pins, ' + ws.length + ' wires' + (n ? ', ' + n.color : '')));
    out.append(table(['Pin', 'Part', 'Hole'], pins));
    out.append(table(['Wire', 'From', 'To'], ws.map(w => [link(w.id, { kind: 'wire', id: w.id }), w.from, w.to])));
  }
}
function select(s, zoom) {
  if (build >= 0) exitBuild();
  sel = s;
  if (s) {
    const need = s.kind === 'part' || s.kind === 'pin' ? partById.get(s.id).stage : s.kind === 'wire' ? wireById.get(s.id).stage : 0;
    if (need > stageMax) setStage(need);
    if (s.kind === 'wire' && !showWires) $('showWires').checked = showWires = true;
    tab('info'); $('panel').querySelector('.body').scrollTop = 0;
    resize();
    if (zoom) {
      if (s.kind === 'wire') { const w = wireById.get(s.id); zoomTo([w.from, w.to]); }
      else if (s.kind === 'part') zoomTo(partById.get(s.id).pins.map(q => q.hole));
      else if (s.kind === 'pin') zoomTo([partById.get(s.id).pins.find(q => q.n === s.n).hole]);
      else { const hs = [...WIRES.filter(w => w.net === s.id).flatMap(w => [w.from, w.to]), ...PARTS.flatMap(p => p.pins.filter(q => q.net === s.id).map(q => q.hole))]; if (hs.length) zoomTo(hs); }
    }
  }
  card(); refresh();
}

// ---------- tabs and filters ----------
function tab(name, open = true) {
  for (const b of $('tabs').querySelectorAll('[data-tab]')) b.setAttribute('aria-selected', b.dataset.tab === name);
  for (const s of document.querySelectorAll('section')) s.classList.toggle('on', s.id === 'tab-' + name);
  if (open) setOpen(true);
}
function setOpen(v) { $('panel').classList.toggle('closed', !v); $('collapse').textContent = v ? 'Hide' : 'Show'; $('collapse').setAttribute('aria-expanded', v); }
for (const b of $('tabs').querySelectorAll('[data-tab]')) b.onclick = () => { tab(b.dataset.tab); $('panel').querySelector('.body').scrollTop = 0; };
$('collapse').onclick = () => setOpen($('panel').classList.contains('closed'));
function setStage(n) { stageMax = n; $('stageSel').value = n; }
$('stageSel').onchange = e => { if (build >= 0) exitBuild(); stageMax = +e.target.value; sel = null; card(); refresh(); };
$('showWires').onchange = e => { showWires = e.target.checked; refresh(); };
$('showLabels').onchange = e => { showLabels = e.target.checked; redraw(); };

// ---------- search ----------
function search(text) {
  const q = text.trim().toLowerCase(), out = [];
  if (!q) return out;
  const hm = /^(?:bb\s*([1-5])\s*)?([a-j]|[tb][+-])\s*(\d{1,2})$/.exec(q);
  if (hm) {
    const rail = hm[2].length === 2;
    for (const b of hm[1] ? ['BB' + hm[1]] : BOARDS.map(b => b.id)) {
      const hole = b + ' ' + (rail ? hm[2].toUpperCase() : hm[2]) + (+hm[3]);
      if (!holeExists(hole)) continue;
      for (const o of stripPins.get(strip(hole)) || []) if (!rail || o.q.hole === hole) out.push([(o.q.hole === hole ? o.q.hole : hole + ' strip') + ': ' + o.p.id + '.' + o.q.n + ' ' + (o.q.net || 'open'), { kind: 'pin', id: o.p.id, n: o.q.n }]);
      for (const x of stripWires.get(strip(hole)) || []) if (!rail || x.here === hole) out.push([x.here + ': wire ' + x.w.id + ' to ' + x.there, { kind: 'wire', id: x.w.id }]);
    }
  }
  const rank = (name, extra) => name.toLowerCase() === q ? 0 : name.toLowerCase().startsWith(q) ? 1 : (name + ' ' + extra).toLowerCase().includes(q) ? 2 : 9;
  const found = [];
  for (const p of PARTS) found.push([rank(p.id, [p.type, p.value, p.label, p.note].join(' ')), p.id + '  ' + (p.type || p.value) + (p.label ? ' ' + p.label : p.note ? ', ' + p.note : ''), { kind: 'part', id: p.id }]);
  for (const n of NETS) found.push([rank(n.name, ''), 'Net ' + n.name, { kind: 'net', id: n.name }]);
  for (const w of WIRES) found.push([rank(w.id, ''), 'Wire ' + w.id + ': ' + w.from + ' to ' + w.to, { kind: 'wire', id: w.id }]);
  return out.concat(found.filter(f => f[0] < 9).sort((a, b) => a[0] - b[0]).map(f => [f[1], f[2]])).slice(0, 40);
}
function showResults() {
  const r = search($('q').value);
  $('results').replaceChildren(...r.map(([t, s]) => el('button', { type: 'button', onclick: () => select(s, true) }, t)));
  if (!r.length && $('q').value.trim()) $('results').append(el('p', { class: 'muted' }, 'No match.'));
}
$('q').oninput = showResults;
$('q').onkeydown = e => { if (e.key === 'Enter') { const r = search($('q').value); if (r.length) select(r[0][1], true); } };

// ---------- build mode ----------
const store = { get: () => { try { return +localStorage.getItem('tzp-wire') || 0; } catch { return 0; } }, set: v => { try { localStorage.setItem('tzp-wire', v); } catch { /* file:// may refuse */ } } };
function goBuild(i) {
  build = Math.max(0, Math.min(WIRES.length - 1, i)); sel = null; store.set(build);
  const w = WIRES[build];
  const at = h => /[TB][+-]/.test(h) ? '' : (stripPins.get(strip(h)) || []).map(o => o.p.id + ' pin ' + o.q.n).join(', ');
  $('bmText').replaceChildren(
    el('h2', {}, 'Wire ' + (build + 1) + ' of ' + WIRES.length + ' (' + w.id + ', stage ' + w.stage + ')'),
    el('p', { class: 'big' }, swatch(w.color), 'from ' + w.from + ' to ' + w.to + ', ' + w.color + ', ' + w.mm + ' mm'),
    el('p', {}, ['Net ' + w.net, at(w.from) && w.from + ' meets ' + at(w.from), at(w.to) && w.to + ' meets ' + at(w.to), w.note].filter(Boolean).join('. ') + '.'));
  $('bmNum').value = build + 1; $('bmPrev').disabled = build === 0; $('bmNext').disabled = build === WIRES.length - 1;
  $('bmStart').hidden = true; $('bmExit').hidden = false; $('banner').hidden = false;
  $('banner').textContent = w.id + ': from ' + w.from + ' to ' + w.to + ', ' + w.color + ', ' + w.mm + ' mm';
  tab('build'); card(); refresh(); resize(); zoomTo([w.from, w.to]);
}
function exitBuild() {
  build = -1; $('bmStart').hidden = false; $('bmExit').hidden = true; $('banner').hidden = true; $('bmPrev').disabled = true;
  $('bmText').replaceChildren(el('p', { class: 'muted' }, 'Step through all ' + WIRES.length + ' wires in id order. Left and right arrow keys also work.'));
  refresh();
}
$('bmStart').onclick = () => goBuild(store.get());
$('bmExit').onclick = exitBuild;
$('bmPrev').onclick = () => goBuild(build - 1);
$('bmNext').onclick = () => goBuild(build < 0 ? store.get() : build + 1);
$('bmNum').max = WIRES.length;
$('bmNum').onchange = e => goBuild((+e.target.value || 1) - 1);
addEventListener('keydown', e => {
  if (/INPUT|SELECT/.test(e.target.tagName)) return;
  if (build >= 0 && e.key === 'ArrowRight') goBuild(build + 1);
  if (build >= 0 && e.key === 'ArrowLeft') goBuild(build - 1);
  if (e.key === 'Escape') build >= 0 ? exitBuild() : select(null);
});

// ---------- ERC ----------
try {
  const r = runERC(BOARDS, PARTS, NETS), n = r.checks.filter(c => c.ok).length;
  $('erc').append(el('h2', {}, 'Electrical rule check: ' + n + ' of ' + r.checks.length + ' pass'), el('p', { class: 'muted' }, 'Run in this page on the data shown. It checks the design, not your physical board.'));
  for (const c of r.checks) $('erc').append(el('div', { class: 'c' }, el('span', { class: c.ok ? 'pass' : 'fail' }, c.ok ? 'PASS ' : 'FAIL '), c.name, c.info ? el('div', { class: 'muted' }, c.info) : null, c.bad.length ? el('ul', {}, ...c.bad.map(b => el('li', {}, b))) : null));
} catch (err) { $('erc').textContent = 'ERC could not run: ' + err.message; }

// ---------- simulation ----------
let sim = null;
try { if (typeof makeSim === 'function') sim = makeSim(BOARDS, PARTS, NETS); } catch (err) { console.error('sim failed to start', err); }
if (!sim) $('runtab').hidden = true;
const held = new Set(), since = {}, pending = {};
function press(net, isDown) {
  if (!sim || !net) return;
  clearTimeout(pending[net]);
  if (held.has(net) === isDown) return;
  // a quick click or tap must still last long enough for the clocked inputs to see it
  const wait = isDown ? 0 : since[net] + 150 - performance.now();
  if (wait > 0) { pending[net] = setTimeout(() => press(net, false), wait); return; }
  since[net] = performance.now();
  isDown ? held.add(net) : held.delete(net);
  sim.press(net, isDown);
  for (const s of dyn.caps.values()) if (s.net === net) s.cap.position.y = isDown ? 5.5 : 6.2;
  $('simBtns').querySelector('[data-net="' + net + '"]')?.classList.toggle('down', isDown);
  redraw();
}
for (const [net, text] of [['A_IN', 'A in'], ['A_OUT', 'A out'], ['B_IN', 'B in'], ['B_OUT', 'B out'], ['MRST', 'Reset']]) {
  const b = el('button', { type: 'button', 'data-net': net }, text);
  b.onpointerdown = e => { try { b.setPointerCapture(e.pointerId); } catch { /* synthetic event */ } press(net, true); };
  b.onpointerup = b.onpointercancel = b.onlostpointercapture = b.onblur = () => press(net, false);
  b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); press(net, true); } };
  b.onkeyup = e => { if (e.key === ' ' || e.key === 'Enter') press(net, false); };
  b.oncontextmenu = e => e.preventDefault();
  $('simBtns').append(b);
}
addEventListener('blur', () => [...held].forEach(n => press(n, false)));
function paintDynamic() {
  for (const l of dyn.leds.values()) { const lit = l.lit && !l.dim; l.mat.color.set(lit ? l.on : l.off); l.mat.emissive.set(lit ? l.on : '#000000'); l.mat.emissiveIntensity = .75; if (l.dim) l.mat.color.lerp(new THREE.Color('#d5d2ca'), .75); }
  for (const d of dyn.segs.values()) for (const [n, s] of Object.entries(d.segs)) s.mat.color.set(d.on[n] ? '#ff3b26' : '#55494a');
}
let lastRead = '';
function readSim() {
  const r = sim.read(), key = JSON.stringify(r);
  if (key === lastRead) return;
  lastRead = key;
  for (const [id, l] of dyn.leds) l.lit = !!r.leds?.[id];
  for (const [id, d] of dyn.segs) d.on = r.segs?.[id] || {};
  $('counts').replaceChildren(el('span', { class: 'big' }, 'Zone A: ' + (r.counts?.A ?? '-') + '    Zone B: ' + (r.counts?.B ?? '-')));
  const lit = PARTS.filter(p => p.kind === 'LED' && r.leds?.[p.id]).map(p => p.label || p.id);
  $('ledText').textContent = 'LEDs on: ' + (lit.join(', ') || 'none');
  paintDynamic(); redraw();
}

// ---------- picking ----------
const ray = new THREE.Raycaster(), hp = new THREE.Vector3();
function pick(e) {
  const r = canvas.getBoundingClientRect();
  camera.updateMatrixWorld();
  ray.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, camera);
  let best = null, bd = Infinity;
  const mmPerPx = 2 * Math.tan(camera.fov * Math.PI / 360) * camera.position.distanceTo(controls.target) / r.height;
  const tol = Math.max(.7, mmPerPx * (e.pointerType === 'touch' ? 9 : 3));
  for (const o of objs) {
    if (!o.vis) continue;
    for (const b of o.boxes) if (ray.ray.intersectBox(b, hp)) { const t = hp.distanceTo(ray.ray.origin) - (o.type === 'pin' ? 1.5 : 0); if (t < bd) { bd = t; best = o; } }
    if (o.type === 'wire') for (let i = 1; i < o.pts.length; i++) {
      const d2 = ray.ray.distanceSqToSegment(o.pts[i - 1], o.pts[i], null, hp);
      if (d2 < tol * tol) { const t = hp.distanceTo(ray.ray.origin) + Math.sqrt(d2); if (t < bd) { bd = t; best = o; } }
    }
  }
  return best;
}
const asSel = o => o.type === 'wire' ? { kind: 'wire', id: o.wire.id } : o.type === 'pin' ? { kind: 'pin', id: o.part.id, n: o.pin.n } : { kind: 'part', id: o.part.id };
function tipText(o) {
  if (o.type === 'wire') { const w = o.wire; return w.id + ', ' + w.color + ': ' + w.from + ' to ' + w.to + ', net ' + w.net + ', ' + w.mm + ' mm'; }
  const p = o.part;
  if (o.type === 'pin') return p.id + ' pin ' + o.pin.n + ' (' + o.pin.name + ') ' + (p.type || p.value) + ' at ' + o.pin.hole + ', ' + (o.pin.net || 'not connected');
  return p.id + ' ' + (p.type || p.value) + (p.label ? ' ' + p.label : '') + (p.note ? ', ' + p.note : '');
}
let downAt = null, holding = null;
const pointers = new Set();
// capture phase on the parent so a press on a 3D button never starts an orbit
$('stage').addEventListener('pointerdown', e => {
  pointers.add(e.pointerId); anim = null;
  downAt = pointers.size === 1 ? { x: e.clientX, y: e.clientY, b: e.button } : null;
  if (e.button !== 0 || pointers.size > 1 || !sim) return;
  const o = pick(e);
  if (o?.button) { holding = o.button; controls.enabled = false; press(holding, true); }
}, true);
canvas.addEventListener('pointermove', e => {
  const t = $('tip');
  if (e.pointerType === 'touch' || e.buttons) { t.hidden = true; return; }
  const o = pick(e);
  canvas.style.cursor = o ? 'pointer' : '';
  t.hidden = !o;
  if (o) { t.textContent = tipText(o); const r = canvas.getBoundingClientRect(); t.style.left = Math.max(4, Math.min(e.clientX - r.left + 14, r.width - t.offsetWidth - 4)) + 'px'; t.style.top = Math.max(4, Math.min(e.clientY - r.top + 14, r.height - t.offsetHeight - 4)) + 'px'; }
});
canvas.addEventListener('pointerleave', () => { $('tip').hidden = true; });
function up(e) {
  pointers.delete(e.pointerId);
  // with the Run tab open a press on a 3D button only drives the circuit; elsewhere it also opens the card
  const running = holding && $('tab-run').classList.contains('on');
  if (holding) { press(holding, false); holding = null; controls.enabled = true; }
  if (!running && e.type === 'pointerup' && downAt && downAt.b === 0 && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) < 7 && e.target === canvas) {
    const o = pick(e);
    if (o) select(asSel(o)); else if (sel) select(null);
  }
  downAt = null;
}
addEventListener('pointerup', up); addEventListener('pointercancel', up);

// ---------- loop ----------
let size = '';
function resize() {
  const r = $('stage').getBoundingClientRect(), k = r.width + 'x' + r.height;
  if (k === size || !r.width || !r.height) return;
  size = k;
  renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); redraw();
}
new ResizeObserver(resize).observe($('stage'));
if (innerWidth <= 760) setOpen(false);
tab('find', false); resize(); exitBuild(); card();
view('All boards'); camera.position.copy(anim.p1); controls.target.copy(anim.q1); anim = null; controls.update();
let last = performance.now(), acc = 0;
function step(now) {
  const dt = Math.max(0, Math.min(.1, (now - last) / 1000)); last = now;
  if (sim) { acc += dt * 100; let n = Math.min(10, Math.floor(acc)); acc -= Math.floor(acc); if (n) { while (n--) sim.tick(); readSim(); } }
  if (anim) {
    const k = Math.min(1, Math.max(0, (now - anim.t0) / 450)), s = k * k * (3 - 2 * k);
    camera.position.lerpVectors(anim.p0, anim.p1, s); controls.target.lerpVectors(anim.q0, anim.q1, s);
    if (k === 1) anim = null;
    dirty = true;
  }
  controls.update();
  if (!dirty) return;
  dirty = false;
  // world-sized far away, capped at about 24 px tall up close so they never bury the holes
  const perPx = 2 * Math.tan(camera.fov * Math.PI / 360) / canvas.clientHeight;
  for (const s of labels) { const u = s.userData, dist = camera.position.distanceTo(s.position), h = Math.min(u.size, dist * perPx * 24); s.scale.set(h * u.aspect, h, 1); s.visible = showLabels && u.o.vis && !u.o.dim && dist < (u.near || 800); }
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(step);
