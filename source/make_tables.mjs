import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = path.dirname(fileURLToPath(import.meta.url));
const { parseHole, strip } = createRequire(import.meta.url)('./core.js');
const { BOARDS, PARTS, NETS } = JSON.parse(fs.readFileSync(path.join(here, 'data.json'), 'utf8'));
const out = path.join(here, 'docs');
fs.mkdirSync(out, { recursive: true });

const STAGES = { 1: 'power', 2: 'Sub 2', 3: 'Sub 1 + buttons', 4: 'Sub 5', 5: 'Sub 3', 6: 'Sub 4' };
const num = s => Number(String(s).replace(/\D/g, ''));
const byId = (a, b) => num(a.id) - num(b.id);
const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\|/g, '\\|');
const netName = n => n === 'VCC' ? '+5V' : (n || 'none');
const text = s => esc(String(s).replace(/\bVCC\b/g, '+5V'));
const table = (head, rows) => ['| ' + head.join(' | ') + ' |', '|' + head.map(() => '---').join('|') + '|', ...rows.map(r => '| ' + r.join(' | ') + ' |')].join('\n');
const wires = NETS.flatMap(n => n.wires.map(w => ({ ...w, net: n.name })));
const onNet = {};
for (const p of PARTS) for (const q of p.pins) if (q.net) (onNet[q.net] ??= []).push({ p, q });
const isRail = h => { const x = parseHole(h); return !!x && x.row.length === 2; };
const isPower = n => n === 'VCC' || n === 'GND';

// shortest run of wires from a hole's strip to a power rail
function toRail(hole) {
  if (isRail(hole)) return { rail: hole };
  const queue = [{ node: strip(hole), first: null }], seen = new Set([strip(hole)]);
  while (queue.length) {
    const { node, first } = queue.shift();
    for (const w of wires) for (const [a, b] of [[w.from, w.to], [w.to, w.from]]) {
      if (strip(a) !== node) continue;
      const f = first || w.id;
      if (isRail(b)) return { rail: b, wire: f };
      if (!seen.has(strip(b))) { seen.add(strip(b)); queue.push({ node: strip(b), first: f }); }
    }
  }
  throw new Error('no rail found from ' + hole);
}

// gates are read from pin names: 1A, 1B, 1C inputs and 1Y output
function gateOf(p, q) {
  const m = /^(\d)[ABCY]$/.exec(q.name);
  if (!m) return null;
  const pins = p.pins.filter(x => new RegExp('^' + m[1] + '[ABCY]$').test(x.name));
  return { no: m[1], out: pins.find(x => x.name.endsWith('Y')), inputs: pins.filter(x => !x.name.endsWith('Y')) };
}
const isSpareInput = (p, q) => q.role === 'in' && isPower(q.net) && !!gateOf(p, q);
const invertsByTie = (p, q) => p.type === '74LS86' && q.net === 'VCC' && !!gateOf(p, q)?.out.net;

function connects(p, q) {
  if (!q.net) return q.role === 'out' ? 'not connected (unused output)' : 'not connected';
  if (isPower(q.net)) {
    const r = toRail(q.hole);
    let s = netName(q.net) + ' rail (' + r.rail + ')' + (r.wire ? ' by wire ' + r.wire : ', lead goes straight into the rail');
    if (isSpareInput(p, q)) s += invertsByTie(p, q) ? '; tied high so the gate inverts' : '; spare input, tied';
    return s;
  }
  const others = onNet[q.net].filter(o => o.q !== q).map(o => o.p.id + ' pin ' + o.q.n + ' (' + o.q.hole + ')');
  return others.length ? others.join(', ') : 'no other part pin';
}

// ---------- 1. pin tables ----------
const heading = p => {
  const cols = p.pins.map(q => parseHole(q.hole)?.col).filter(Boolean);
  const where = cols.length ? p.board + ', columns ' + Math.min(...cols) + '-' + Math.max(...cols) : 'off-board';
  return '### ' + [p.id, text(p.value)].join(' ') + (p.label ? ' ' + text(p.label) : '') + ' (' + where + ')';
};
const pinRows = p => [...p.pins].sort((a, b) => a.n - b.n).map(q => [q.n, text(q.name), q.hole, text(netName(q.net)), text(connects(p, q))]);
const PIN_HEAD = ['Pin', 'Name', 'Hole', 'Net', 'Connects to'];
let pinDoc = '# Pin tables\n\nEvery pin, in number order. Hole names: board, then row and column. T+, T-, B+, B- are the power rails.\n';
const ics = PARTS.filter(p => p.kind === 'IC').sort(byId);
let icPinRows = 0;
for (const b of BOARDS) {
  const list = ics.filter(p => p.board === b.id);
  if (!list.length) continue;
  pinDoc += '\n## ' + b.id + ' - ' + text(b.label) + '\n';
  for (const p of list) { const rows = pinRows(p); icPinRows += rows.length; pinDoc += '\n' + heading(p) + '\n\n' + table(PIN_HEAD, rows) + '\n'; }
}
for (const [kind, title] of [['DISP', 'Displays'], ['NPN', 'Transistor'], ['REG', 'Regulator'], ['LED', 'LEDs'], ['SW', 'Buttons'], ['J', 'DC jack']]) {
  const list = PARTS.filter(p => p.kind === kind).sort(byId);
  if (!list.length) continue;
  pinDoc += '\n## ' + title + '\n';
  for (const p of list) pinDoc += '\n' + heading(p) + '\n\n' + table(PIN_HEAD, pinRows(p)) + '\n';
}

// ---------- 2. resistors and capacitors ----------
const dispPin = r => r.pins.flatMap(q => (onNet[q.net] || []).filter(o => o.p.kind === 'DISP' && !isPower(q.net)).map(o => ({ ...o, rq: q })))[0];
const rs = PARTS.filter(p => p.kind === 'R').sort(byId);
const seg = rs.filter(dispPin);
const segRows = seg.map(r => {
  const d = dispPin(r), other = r.pins.find(q => q !== d.rq);
  const src = onNet[other.net].find(o => (o.p.kind === 'IC' && o.q.role === 'out') || (o.p.kind === 'NPN' && o.q.name === 'C'));
  if (!src) throw new Error('no driver for ' + r.id);
  return [r.id, text(r.value), text(src.p.id + ' pin ' + src.q.n + ' (' + src.q.name + ')'), src.q.hole, other.hole, d.rq.hole, d.p.id + (d.p.label ? ' ' + text(d.p.label) : '') + ' pin ' + d.q.n + ' (' + text(d.q.name) + ')', d.q.hole];
});
const partRows = list => list.map(p => [p.id, text(p.value), p.pins[0].hole, p.pins[1].hole, text(p.note || p.label || netName(p.pins[0].net))]);
const HEAD2 = ['Id', 'Value', 'From hole', 'To hole', 'Purpose'];
const rcDoc = '# Resistors and capacitors\n\n## Segment resistors (' + seg.length + ')\n\n"Decoder pin" is the output that drives the resistor. For the TENS digit it is the transistor collector.\n\n' +
  table(['Id', 'Value', 'Decoder pin', 'Decoder hole', 'Resistor from', 'Resistor to', 'Display pin', 'Display hole'], segRows) +
  '\n\n## Other resistors\n\n' + table(HEAD2, partRows(rs.filter(r => !seg.includes(r)))) +
  '\n\n## Capacitors\n\n' + table(HEAD2, partRows(PARTS.filter(p => p.kind === 'C').sort(byId))) +
  '\n\n## Electrolytic capacitors\n\nThese have polarity. "From hole" takes the + leg, "To hole" takes the - leg.\n\n' + table(HEAD2, partRows(PARTS.filter(p => p.kind === 'CE').sort(byId))) + '\n';

// ---------- 3. wire list ----------
const boardOf = w => (parseHole(w.from) || parseHole(w.to)).b;
let wireDoc = '# Wire list\n\nCut length is in mm. A wire is listed under the board where it starts (jack wires under the board where they end). Tick the Done column as you go.\n';
let wireRows = 0;
for (const s of [...new Set(wires.map(w => w.stage))].sort((a, b) => a - b)) {
  wireDoc += '\n## Stage ' + s + (STAGES[s] ? ': ' + STAGES[s] : '') + '\n';
  for (const b of BOARDS) {
    const list = wires.filter(w => w.stage === s && 'BB' + boardOf(w) === b.id).sort(byId);
    if (!list.length) continue;
    wireRows += list.length;
    wireDoc += '\n### ' + b.id + '\n\n' + table(['Wire', 'Colour', 'From', 'To', 'Net', 'Length mm', 'Done'], list.map(w => [w.id, w.color, w.from, w.to, text(netName(w.net)), w.mm, ' '])) + '\n';
  }
}
const colours = [...new Set(wires.map(w => w.color))].sort();
const metres = list => (list.reduce((t, w) => t + w.mm, 0) / 1000).toFixed(2);
wireDoc += '\n## Totals per colour\n\n' + table(['Colour', 'Wires', 'Metres'], [...colours.map(c => { const l = wires.filter(w => w.color === c); return [c, l.length, metres(l)]; }), ['all', wires.length, metres(wires)]]) + '\n';

// ---------- 4. spare gates and tied inputs ----------
const pinText = (p, q) => p.id + ' pin ' + q.n + ' (' + q.name + ') at ' + q.hole;
const tied = [], spareOut = [], spareGates = [];
for (const p of ics) for (const q of [...p.pins].sort((a, b) => a.n - b.n)) {
  const g = gateOf(p, q);
  if (q.role === 'in' && isPower(q.net)) {
    const r = toRail(q.hole);
    const use = !g ? 'fixed level' : !g.out.net ? 'input of an unused gate' : invertsByTie(p, q) ? 'makes gate ' + g.no + ' an inverter' : 'spare input of a used gate';
    tied.push([p.id, text(p.value), q.n, text(q.name), q.hole, netName(q.net), r.wire ? r.wire + ' to ' + r.rail : r.rail, use]);
  }
  if (q.role === 'out' && !q.net) spareOut.push([p.id, text(p.value), q.n, text(q.name), q.hole]);
  if (g && g.out === q && !q.net) spareGates.push([p.id, text(p.value), g.no, g.inputs.map(i => i.n + ' (' + i.hole + ') to ' + netName(i.net)).join(', '), q.n + ' (' + q.hole + ')']);
}
const gateDesc = (p, q) => {
  const g = gateOf(p, q);
  return g ? 'gate ' + g.no + ': ' + g.inputs.map(i => 'pin ' + i.n + ' = ' + netName(i.net)).join(', ') : 'output ' + q.name;
};
const driverOf = net => (onNet[net] || []).find(o => o.p.kind === 'IC' && o.q.role === 'out');
const tn = driverOf('T_n');
const ledRows = PARTS.filter(p => p.kind === 'LED').sort(byId).map(led => {
  const k = led.pins.find(q => q.name === 'cathode');
  const r = onNet[k.net].find(o => o.p.kind === 'R');
  const far = r.p.pins.find(q => q !== r.q);
  const d = driverOf(far.net);
  if (!d) throw new Error('no driver for ' + led.id);
  return [led.id, text(led.label), text(led.value), r.p.id, d.p.id + ' ' + text(d.p.value), text(netName(far.net)), d.q.n + ' (' + d.q.hole + ')', text(gateDesc(d.p, d.q))];
});
const decoderRows = [];
for (const p of ics.filter(p => p.type === '74LS47')) for (const q of p.pins.filter(q => /^(LT'|RBI'|BI')/.test(q.name)).sort((a, b) => a.n - b.n)) {
  let how;
  if (isPower(q.net)) { const r = toRail(q.hole); how = 'tied to ' + netName(q.net) + (r.wire ? ' by wire ' + r.wire : '') + ' (' + r.rail + ')'; }
  else {
    const o = onNet[q.net].filter(x => x.q !== q);
    how = o.map(x => { const far = x.p.pins.find(y => y !== x.q); return x.p.id + ' (' + x.p.value + ') from ' + x.q.hole + ' to ' + far.hole + ' (' + netName(far.net) + ')'; }).join(', ') + '; no other connection';
  }
  decoderRows.push([p.id, q.n, text(q.name), q.hole, text(how)]);
}
const npn = PARTS.filter(p => p.kind === 'NPN');
const spareDoc = '# Spare gates and tied inputs\n\n## Inputs tied to +5V or GND\n\n' +
  table(['IC', 'Type', 'Pin', 'Name', 'Hole', 'Tied to', 'Through', 'Why'], tied) +
  '\n\n## Unused gates\n\n' + table(['IC', 'Type', 'Gate', 'Inputs', 'Output pin (left open)'], spareGates) +
  '\n\n## All unused outputs (leave open)\n\n' + table(['IC', 'Type', 'Pin', 'Name', 'Hole'], spareOut) +
  '\n\n## The T_n gate\n\n' + (tn ? text(tn.p.id + ' (' + tn.p.value + ') ' + gateDesc(tn.p, tn.q) + '. Output pin ' + tn.q.n + ' at ' + tn.q.hole + ' is T_n.') : 'No gate drives T_n in the data.') +
  '\n\n## LED drivers\n\nEach LED has its anode on +5V and its cathode on a resistor, so it lights when the driving output is LOW. FULL_A and FULL_B are included.\n\n' +
  table(['LED', 'Label', 'Colour', 'Resistor', 'Driver IC', 'Signal', 'Output pin', 'Gate and inputs'], ledRows) +
  "\n\n## 74LS47 LT', RBI' and BI'/RBO'\n\n" + table(['IC', 'Pin', 'Name', 'Hole', 'Connection'], decoderRows) +
  '\n\n## Transistor\n\n' + npn.map(p => '### ' + p.id + ' ' + text(p.value) + '\n\nPlace it with the flat face towards row a, left to right E, B, C.\n\n' +
    table(['Pin', 'Leg', 'Hole', 'Net'], [...p.pins].sort((a, b) => a.n - b.n).map(q => [q.n, q.name, q.hole, text(netName(q.net))]))).join('\n\n') + '\n';

const docs = { '1 Pin tables.md': pinDoc, '2 Resistors and capacitors.md': rcDoc, '3 Wire list.md': wireDoc, '4 Spare gates and tied inputs.md': spareDoc };
for (const [name, body] of Object.entries(docs)) fs.writeFileSync(path.join(out, name), body);

// ---------- checks ----------
const problems = [];
const expectPins = ics.reduce((t, p) => t + p.pins.length, 0);
if (icPinRows !== expectPins) problems.push('IC pin rows ' + icPinRows + ' of ' + expectPins);
for (const p of ics) if (new Set(p.pins.map(q => q.n)).size !== p.pins.length) problems.push('duplicate pin number on ' + p.id);
const wireIds = [...wireDoc.matchAll(/^\| (W\d+) /gm)].map(m => m[1]);
if (wireRows !== wires.length || new Set(wireIds).size !== wires.length || wireIds.length !== wires.length) problems.push('wire rows ' + wireIds.length + ' of ' + wires.length);
for (const [name, body] of Object.entries(docs)) {
  let cols = 0, done = false;
  body.split('\n').forEach((line, i) => {
    if (!line.startsWith('|')) { cols = 0; return; }
    const cells = line.split(/(?<!\\)\|/).slice(1, -1);
    if (!cols) { cols = cells.length; done = cells[cols - 1].trim() === 'Done'; }
    if (cells.length !== cols) problems.push(name + ' line ' + (i + 1) + ': column count');
    cells.forEach((c, k) => { if (!c.trim() && !(done && k === cols - 1)) problems.push(name + ' line ' + (i + 1) + ': empty cell'); });
    if (/undefined|NaN|\bVCC\b/.test(line)) problems.push(name + ' line ' + (i + 1) + ': bad text');
  });
}
console.log('ICs ' + ics.length + ', IC pin rows ' + icPinRows + ', wires ' + wireIds.length + ', segment resistors ' + seg.length + ', LEDs ' + ledRows.length);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('checks passed');
