// Shared geometry and electrical rule check. Works in node and in the page. Units: 1 grid unit = 0.05 inch = 1.27 mm.
const ROWY = { a: 0, b: 2, c: 4, d: 6, e: 8, f: 14, g: 16, h: 18, i: 20, j: 22, 'T-': 28, 'T+': 30, 'B+': -6, 'B-': -8 };
const PITCH = 44;
function parseHole(h) { const m = /^BB(\d) (?:([a-j])(\d+)|([TB][+-])(\d+))$/.exec(h); if (!m) return null; return m[2] ? { b: +m[1], row: m[2], col: +m[3] } : { b: +m[1], row: m[4], col: +m[5] }; }
function holeExists(h) { const p = parseHole(h); if (!p) return /^J1 [+-]$/.test(h); if (p.b < 1 || p.b > 5 || p.col < 1 || p.col > 63) return false; return p.row.length === 1 || (p.col >= 3 && p.col <= 61 && (p.col - 3) % 6 !== 5); }
function holeXY(h) { if (h === 'J1 +') return { x: 140, y: 2 * PITCH + 2 }; if (h === 'J1 -') return { x: 140, y: 2 * PITCH - 6 }; const p = parseHole(h); return { x: p.col * 2, y: ROWY[p.row] + (5 - p.b) * PITCH }; }
// holes that the breadboard itself joins together
function strip(h) { const p = parseHole(h); if (!p) return h; if (p.row.length === 2) return 'BB' + p.b + ' ' + p.row + (p.col <= 31 ? ' left' : ' right'); return 'BB' + p.b + ' ' + p.col + (p.row <= 'e' ? ' a-e' : ' f-j'); }
function runERC(BOARDS, PARTS, NETS) {
  const checks = [], add = (name, bad, info) => checks.push({ name, ok: bad.length === 0, bad, info });
  // 1. one lead per hole, every hole real
  const used = {}, clash = [], ghost = []; const put = (h, who) => { if (!holeExists(h)) ghost.push(who + ' at ' + h); if (used[h] && !/^J1/.test(h)) clash.push(h + ': ' + used[h] + ' and ' + who); else used[h] = who; };
  for (const p of PARTS) for (const q of p.pins) put(q.hole, p.id + '.' + q.n); const wires = NETS.flatMap(n => n.wires.map(w => ({ ...w, net: n.name }))); for (const w of wires) { put(w.from, w.id); put(w.to, w.id); }
  add('One lead per hole (0 collisions)', clash, Object.keys(used).length + ' holes used'); add('Every hole exists on an 830-point board', ghost, '63 columns, 50-hole rails');
  // 2. follow strips, rails and wires only, then compare with the intended nets
  const up = {}, find = k => { up[k] ??= k; while (up[k] !== k) k = up[k] = up[up[k]]; return k; }, join = (a, b) => { up[find(a)] = find(b); }; for (const w of wires) join(strip(w.from), strip(w.to));
  const nodeNets = {}, netNodes = {}; for (const p of PARTS) for (const q of p.pins) { const k = find(strip(q.hole)); const n = q.net || 'NC ' + p.id + '.' + q.n; (nodeNets[k] ??= new Set()).add(n); (netNodes[n] ??= new Set()).add(k); } for (const w of wires) (nodeNets[find(strip(w.from))] ??= new Set()).add(w.net);
  for (const b of BOARDS) for (const r of ['T+', 'T-', 'B+', 'B-']) for (const s of [' left', ' right']) { const k = find(b.id + ' ' + r + s), n = r[1] === '+' ? 'VCC' : 'GND'; (nodeNets[k] ??= new Set()).add(n); (netNodes[n] ??= new Set()).add(k); }
  add('No shorts between nets', Object.entries(nodeNets).filter(([, s]) => s.size > 1).map(([k, s]) => k + ' joins ' + [...s].join(', ')), Object.keys(netNodes).filter(n => !/^NC /.test(n)).length + ' nets');
  add('No open nets (every net is one piece)', Object.entries(netNodes).filter(([, s]) => s.size > 1).map(([n, s]) => n + ' is in ' + s.size + ' pieces'), wires.length + ' wires');
  add('Rail splits bridged, all 5 boards powered', ['VCC', 'GND'].filter(n => netNodes[n].size !== 1).map(n => n + ' rails not joined'), '40 half-rails');
  // 3. pins
  const drv = {}, flo = [], nc = []; for (const p of PARTS) if (p.kind === 'IC') for (const q of p.pins) { if (q.role === 'out') { if (q.net) (drv[q.net] ??= []).push(p.id + '.' + q.n); else nc.push(p.id + '.' + q.n); } else if (!q.net) flo.push(p.id + ' pin ' + q.n + ' (' + q.name + ')'); }
  const src = new Set(['VCC', 'GND', 'VIN']); for (const p of PARTS) if (p.kind === 'IC') for (const q of p.pins) if (q.role === 'in' && q.net && !drv[q.net] && !src.has(q.net)) { const passive = PARTS.some(o => o.kind !== 'IC' && o.pins.some(r => r.net === q.net)); if (!passive) flo.push(p.id + ' pin ' + q.n + ' has no source (' + q.net + ')'); }
  add('No floating IC inputs', flo, nc.length + ' unused outputs left open on purpose'); add('No output shorts (one driver per net, none on a rail)', Object.entries(drv).filter(([n, d]) => d.length > 1 || n === 'VCC' || n === 'GND').map(([n, d]) => n + ': ' + d.join(', ')), Object.keys(drv).length + ' driven nets');
  // 4. build rules
  const ics = PARTS.filter(p => p.kind === 'IC'); add('Pin-1 notch on the left, IC over the trench', ics.filter(p => { const n = p.pins.length / 2, a = parseHole(p.pins[0].hole); return p.pins.some((q, i) => { const h = parseHole(q.hole); return i < n ? h.row !== 'e' || h.col !== a.col + i : h.row !== 'f' || h.col !== a.col + 2 * n - 1 - i; }); }).map(p => p.id), ics.length + ' ICs');
  add('Each IC has its own 0.1 uF at the VCC pin', ics.filter(p => { const v = p.pins.find(q => q.name === 'VCC'); return !PARTS.some(c => c.kind === 'C' && c.for === p.id && c.pins.some(q => strip(q.hole) === strip(v.hole)) && c.pins.some(q => q.net === 'GND')); }).map(p => p.id), ics.length + ' capacitors');
  const rs = PARTS.filter(p => p.kind === 'R'); const hasR = n => rs.some(r => r.pins.some(q => q.net === n)); add('Every LED and segment has its own resistor', PARTS.flatMap(p => p.kind === 'LED' ? (hasR(p.pins[1].net) ? [] : [p.id]) : p.kind === 'DISP' ? p.pins.filter(q => q.net && q.net !== 'VCC' && !hasR(q.net)).map(q => p.id + '.' + q.n) : []), rs.filter(r => r.value === '470').length + ' x 470 Ohm');
  // 5. bodies: no overlap, no wire in a covered hole
  const box = p => p.box, over = []; for (let i = 0; i < PARTS.length; i++) for (let k = i + 1; k < PARTS.length; k++) { const a = box(PARTS[i]), b = box(PARTS[k]); if (!a || !b) continue; if (a[0] < b[2] - .01 && b[0] < a[2] - .01 && a[1] < b[3] - .01 && b[1] < a[3] - .01) over.push(PARTS[i].id + ' and ' + PARTS[k].id); } add('No part bodies overlap', over, PARTS.length + ' parts');
  const cov = []; for (const w of wires) for (const h of [w.from, w.to]) { const { x, y } = holeXY(h); for (const p of PARTS) { const a = p.box; if (a && p.kind !== 'J' && x > a[0] && x < a[2] && y > a[1] && y < a[3]) cov.push(w.id + ' at ' + h + ' is under ' + p.id); } } add('No wire goes into a covered hole', cov, '');
  const cell = {}, hit = [], thru = []; for (const w of wires) { let prev = null; const seen = new Set(); for (const pt of w.path) { if (prev) { const d = pt.map((v, i) => Math.sign(v - prev[i])); let c = prev.slice(); for (;;) { const k = c.join(); if (!seen.has(k)) { seen.add(k); if (cell[k] && cell[k] !== w.id) hit.push(cell[k] + ' and ' + w.id); cell[k] = w.id; for (const p of PARTS) if (p.kind !== 'J' && p.box && c[2] > 0 && c[2] <= p.top && c[0] > p.box[0] && c[0] < p.box[2] && c[1] > p.box[1] && c[1] < p.box[3]) thru.push(w.id + ' through ' + p.id); } if (c.every((v, i) => v === pt[i])) break; c = c.map((v, i) => v + d[i]); } } prev = pt; } }
  add('Wires never share a path or pass through a part', [...new Set([...hit, ...thru])], Object.keys(cell).length + ' path cells');
  return { ok: checks.every(c => c.ok), checks, find, nodeNets, strip };
}
if (typeof module !== 'undefined') module.exports = { ROWY, PITCH, parseHole, holeExists, holeXY, strip, runERC };
