// Pin-level netlist of the approved design (Gate 1 + Gate 2). One source for the BOM count (Gate 3) and the wiring (Gate 4).
export const P = {
 '74LS191': ['B','QB','QA',"CTEN'","D/U'",'QC','QD','GND','D','C',"LOAD'",'MAX/MIN',"RCO'",'CLK','A','VCC'],
 '74LS175': ["CLR'",'1Q',"1Q'",'1D','2D',"2Q'",'2Q','GND','CLK','3Q',"3Q'",'3D','4D',"4Q'",'4Q','VCC'],
 '74LS85': ['B3','A<Bin','A=Bin','A>Bin','A>Bout','A=Bout','A<Bout','GND','B0','A0','B1','A1','A2','B2','A3','VCC'],
 '74LS283': ['S2','B2','A2','S1','A1','B1','C0','GND','C4','S4','B4','A4','S3','A3','B3','VCC'],
 '74LS47': ['B','C',"LT'","BI'/RBO'","RBI'",'D','A','GND','e','d','c','b','a','g','f','VCC'],
 quad: ['1A','1B','1Y','2A','2B','2Y','GND','3Y','3A','3B','4Y','4A','4B','VCC'],
 hex: ['1A','1Y','2A','2Y','3A','3Y','GND','4Y','4A','5Y','5A','6Y','6A','VCC'],
 '74LS11': ['1A','1B','2A','2B','2C','2Y','GND','3Y','3A','3B','3C','1Y','1C','VCC'],
 NE555: ['GND','TRIG','OUT','RESET','CONT','THRES','DISCH','VCC'] };
const map = { '74LS08': 'quad', '74LS32': 'quad', '74LS86': 'quad', '74LS04': 'hex', '74LS14': 'hex' };
export const U = []; export const X = [];
const ic = (sub, type, pins) => { const names = P[map[type] || type], o = { id: 'U' + (U.length + 1), sub, type, names, nets: names.map(n => n === 'VCC' ? 'VCC' : n === 'GND' ? 'GND' : pins[n]) }; for (const k in pins) if (!names.includes(k)) throw Error(type + ' has no pin ' + k); U.push(o); };
const gates = (g, n) => { const o = {}; for (let i = 1; i <= n; i++) { const [y, ...x] = g[i - 1] || [null, 'GND', 'GND', 'GND']; o[i + 'Y'] = y; o[i + 'A'] = x[0]; if (g.w > 1) o[i + 'B'] = x[1]; if (g.w > 2) o[i + 'C'] = x[2]; } return o; };
const G = (w, ...g) => { g.w = w; return g; };
// Sub 1
ic(1, 'NE555', { TRIG: 'TC', OUT: 'SYS_CLK', RESET: 'VCC', CONT: 'CV', THRES: 'TC', DISCH: 'DIS' });
ic(1, '74LS14', gates(G(1, ['SYS_n', 'SYS_CLK'], ['RST_n', 'MRST'], ['RST_H', 'RST_n'], ['LED_RST', 'RST_H'], ['LED_GOP', 'GATE_OP']), 6));
for (const z of 'AB') ic(1, '74LS175', { "CLR'": 'VCC', CLK: 'SYS_n', '1D': z + '_IN', '1Q': z + '_I1', '2D': z + '_I1', "2Q'": z + '_I2n', '3D': z + '_OUT', '3Q': z + '_O1', '4D': z + '_O1', "4Q'": z + '_O2n' });
ic(1, '74LS08', gates(G(2, ['UP_A', 'A_I1', 'A_I2n'], ['POUT_A', 'A_O1', 'A_O2n'], ['UP_B', 'B_I1', 'B_I2n'], ['POUT_B', 'B_O1', 'B_O2n']), 4));
ic(1, '74LS86', gates(G(2, ['XOR_A', 'UP_A', 'POUT_A'], ['XOR_B', 'UP_B', 'POUT_B']), 4));
ic(1, '74LS32', gates(G(2, ['OR_A', 'A_I1', 'A_O1'], ['OR_B', 'B_I1', 'B_O1'], ['GATE_OP', 'OR_A', 'OR_B']), 4));
// Sub 2
for (const z of 'AB') ic(2, '74LS191', { A: 'GND', B: 'GND', C: 'GND', D: 'GND', "LOAD'": 'RST_n', CLK: 'SYS_n', "D/U'": 'DN_' + z, "CTEN'": 'CTEN_' + z, QA: z + '0', QB: z + '1', QC: z + '2' });
for (const z of 'AB') ic(2, '74LS04', gates(G(1, [z + "0'", z + '0'], [z + "1'", z + '1'], [z + "2'", z + '2'], ['DN_' + z, 'UP_' + z], ['XORn_' + z, 'XOR_' + z], ['LED_FULL_' + z, 'FULL_' + z]), 6));
ic(2, '74LS08', gates(G(2, ['CUP_A', 'UP_A', 'FULL_A'], ['CDN_A', 'DN_A', 'EMPTY_A'], ['CUP_B', 'UP_B', 'FULL_B'], ['CDN_B', 'DN_B', 'EMPTY_B']), 4));
ic(2, '74LS32', gates(G(2, ['CLAMP_A', 'CUP_A', 'CDN_A'], ['CTEN_A', 'XORn_A', 'CLAMP_A'], ['CLAMP_B', 'CUP_B', 'CDN_B'], ['CTEN_B', 'XORn_B', 'CLAMP_B']), 4));
// Sub 3
ic(3, '74LS283', { A1: "A0'", B1: "B0'", A2: "A1'", B2: "B1'", A3: "A2'", B3: "B2'", A4: 'GND', B4: 'GND', C0: 'GND', S1: 'S0', S2: 'S1', S3: 'S2', S4: 'S3' });
ic(3, '74LS08', gates(G(2, ['T', 'S3', 'OR_T'], ['D2', 'S2', 'OR_D2'], ['D3', 'S3', 'T_n']), 4));
ic(3, '74LS32', gates(G(2, ['OR_T', 'S1', 'S2'], ['OR_D2', 'S1', 'T_n']), 4));
ic(3, '74LS86', gates(G(2, ['D1', 'S1', 'T'], ['T_n', 'T', 'VCC']), 4));
// Sub 4
const seg = 'abcdefg'; for (const [d, n] of [['A', ['A0', 'A1', 'A2', 'GND']], ['B', ['B0', 'B1', 'B2', 'GND']], ['O', ['S0', 'D1', 'D2', 'D3']]]) ic(4, '74LS47', { A: n[0], B: n[1], C: n[2], D: n[3], "LT'": 'VCC', "RBI'": 'VCC', "BI'/RBO'": 'BI_' + d, ...Object.fromEntries([...seg].map(s => [s, 'K' + d + '_' + s])) });
// Sub 5
ic(5, '74LS85', { A0: 'A0', A1: 'A1', A2: 'A2', A3: 'GND', B0: 'B0', B1: 'B1', B2: 'B2', B3: 'GND', 'A<Bin': 'GND', 'A=Bin': 'VCC', 'A>Bin': 'GND', 'A>Bout': 'REC_B', 'A=Bout': 'EQ', 'A<Bout': 'LT' });
ic(5, '74LS11', gates(G(3, ['FULL_A', 'A0', 'A1', 'A2'], ['EMPTY_A', "A0'", "A1'", "A2'"], ['NONE', 'FULL_A', 'FULL_B', 'VCC']), 3));
ic(5, '74LS11', gates(G(3, ['FULL_B', 'B0', 'B1', 'B2'], ['EMPTY_B', "B0'", "B1'", "B2'"]), 3));
ic(5, '74LS04', gates(G(1, ['LED_EMPTY_A', 'EMPTY_A'], ['LED_EMPTY_B', 'EMPTY_B'], ['LED_NONE', 'NONE']), 6));
ic(5, '74LS32', gates(G(2, ['LED_AV_A', 'FULL_A', 'EMPTY_A'], ['LED_AV_B', 'FULL_B', 'EMPTY_B'], ['LED_REC_A', 'NONE', 'REC_B'], ['LED_REC_B', 'LT', 'EQ']), 4));
// other parts: [sub, kind, value, net, net, ...]
const x = (sub, kind, val, ...nets) => X.push({ sub, kind, val, nets });
x(1, 'R', '10k', 'VCC', 'DIS'); x(1, 'R', '68k', 'DIS', 'TC'); x(1, 'C', '100n timing', 'TC', 'GND'); x(1, 'C', '10n', 'CV', 'GND');
for (const b of ['A_IN', 'A_OUT', 'B_IN', 'B_OUT', 'MRST']) { x(1, 'SW', 'button', 'VCC', b); x(1, 'R', b === 'MRST' ? '470' : '1k', b, 'GND'); }
for (const [s, l] of [[1, 'RST'], [1, 'GOP'], [2, 'FULL_A'], [2, 'FULL_B'], [5, 'EMPTY_A'], [5, 'EMPTY_B'], [5, 'NONE'], [5, 'AV_A'], [5, 'AV_B'], [5, 'REC_A'], [5, 'REC_B']]) { x(s, 'R', '470', 'LED_' + l, 'LK_' + l); x(s, 'LED', l, 'VCC', 'LK_' + l); }
for (const d of 'ABO') { for (const s of seg) x(4, 'R', '470', 'K' + d + '_' + s, 'D' + d + '_' + s); x(4, 'DISP', d, 'VCC', 'VCC', ...[...seg].map(s => 'D' + d + '_' + s)); }
x(4, 'R', '3k3', 'T', 'QB1'); x(4, 'R', '2k2', 'VCC', 'T'); x(4, 'NPN', '2N3904', 'GND', 'QB1', 'QC1'); for (const s of 'bc') x(4, 'R', '470', 'QC1', 'DT_' + s); x(4, 'DISP', 'T', 'VCC', 'VCC', 'DT_b', 'DT_c');
for (const u of U) x(u.sub, 'C', '100n bypass', 'VCC', 'GND');
export const isOut = (t, n) => /^(\dY|\dQ'?|Q[A-D]|MAX\/MIN|RCO'|[a-g]|S\d|C4|OUT|A.B?out)$/.test(n) || /out$/.test(n);
