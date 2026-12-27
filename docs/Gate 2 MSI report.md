# Gate 2 report: hardware choices

Two-Zone Parking Management System. Gate 1 is approved (74LS191 clocked from SYS_n, 1 kOhm pull-downs, modular 24 ICs). This gate was **approved on 27 Dec 2026 with the changes in section 9**. Where the text below differs from section 9, section 9 is right. Everything here is datasheet work, calculation and simulation. Nothing has been built.

## 1. Your confirmations

**24 ICs include the clock chip.** Yes. The NE555 is counted once, in Sub 1.

| Sub | Chips | Count |
|---|---|---|
| 1 | NE555, 2x 74LS175, 74LS14, 74LS08, 74LS32, 74LS86 | 7 |
| 2 | 2x 74LS191, 2x 74LS04, 74LS08, 74LS32 | 6 |
| 3 | 74LS283, 74LS08, 74LS32, 74LS86 | 4 |
| 4 | 3x 74LS47 | 3 |
| 5 | 74LS85, 2x 74LS11, 74LS32 | 4 |
| **Total** | | **24** |

This is the list with my recommendations applied. Two chips are swapped compared with Gate 1: Sub 1's 74LS04 becomes a 74LS14, and Sub 5's 74LS02 becomes a 74LS32. The total stays 24.

**Shared inverters.** Yes, they are shared. A2', A1', A0', B2', B1' and B0' are made once, in Sub 2's two 74LS04 chips (one chip per zone). Sub 3 uses them for the 74LS283 inputs, and Sub 5 uses them for EMPTY-A and EMPTY-B. Subs 3 and 5 have no copy of their own, so they need Sub 2 connected, or jumper wires to +5V and GND on those six lines, when tested alone.

**74LS191 timing against SYS_n (TI SDLS072, pages 1 and 9).**

| Datasheet rule | This design | Result |
|---|---|---|
| Counts on the rising edge of CLK | CLK = SYS_n | OK |
| D/U' must not change while CLK is LOW (false count possible) | Settles at most 60 ns after the rising edge, while SYS_n stays HIGH for about 4.7 ms | OK |
| CTEN' may change only while CLK is HIGH | Settles at most 135 ns after the rising edge | OK |
| CTEN' must be LOW at least 40 ns before the rising edge | It is stable for almost 10 ms | OK |
| CTEN' hold time 0 ns | Changes only after the edge has passed through at least two chips | OK |
| CLK pulse at least 25 ns | 4.7 ms | OK |

In simulation, D/U' and CTEN' moved 54,328 times and never once while SYS_n was LOW. The 60 and 135 ns figures add up TI's maximum delays. Those are specified with light loads, so expect somewhat longer on a breadboard. The margin is about 30,000 times.

**Chip family is 74LS.** The pull-down only works with 74LS parts:

| Family | Current out of a LOW input (max) | Voltage across 1 kOhm | Limit for LOW | Result |
|---|---|---|---|---|
| 74LS | 0.4 mA | 0.4 V | 0.8 V | OK |
| Plain 74 | 1.6 mA | 1.6 V | 0.8 V | Fails |

Every logic chip must be marked 74LS (for example SN74LS191N or HD74LS191P). Do not mix in plain 74 or 74HC parts. Each pull-down may feed only one chip input. For that reason the reset LED is driven from RST_n and not from Master-rst.

## 2. Choices to lock

### 2.1 Displays: 74LS47 with common-anode (recommended)

| | 74LS47 + common-anode | 74LS48 + common-cathode |
|---|---|---|
| Segment current | About 6 mA with 470 Ohm (chip allows 24 mA) | About 1.5 mA, fixed by the chip's internal 2 kOhm |
| Brightness | Good | Dim |
| Supply current, 3 chips, max | 39 mA | 114 mA |
| TI DIP version | SN74LS47N listed as active | No 74LS48 found in TI's current ordering list |

The digit shapes are identical. Changes compared with the old plan: the displays must be **common-anode**, the common pins 3 and 8 go to +5V, and the 470 Ohm resistors sit between each decoder output and its segment pin.

### 2.2 Adder: one 74LS283 (recommended)

A second 74LS283 that adds 6 when T = 1 also works (64 of 64 correct), but it saves nothing: Sub 3 needs 4 chips either way, and the second adder draws more current.

### 2.3 TENS digit: one NPN transistor (recommended)

T goes through 6.8 kOhm to the base of a 2N3904. The emitter goes to GND. The collector goes to two 470 Ohm resistors, one for segment b and one for segment c. The common anode goes to +5V.
- Current taken from T: 0.27 mA for the base plus 0.08 mA for the gates = 0.35 mA. The limit is 0.4 mA.
- The transistor carries about 12 mA, a gain of about 45. The 2N3904 guarantees at least 100 at 10 mA and 60 at 50 mA.
- A gate as driver would also work, but no spare inverter is left on Sub 4's board.

### 2.4 LEDs: pulled LOW by spare gates (recommended, stays at 24 ICs)

A 74LS output may supply only 0.4 mA when HIGH, but it may sink 8 mA when LOW. So every LED goes from +5V through 470 Ohm to an output that goes LOW to light it (about 6 mA, 6.8 mA worst case).

| LED | Driven by | Extra chip |
|---|---|---|
| FULL-A, FULL-B | The 2 spare inverters in Sub 2 (FULL already goes there) | None |
| AVAIL-A, AVAIL-B | FULL-x OR EMPTY-x, in Sub 5's 74LS32 | None (replaces the 74LS02) |
| REC_A | NONE OR REC_B, same chip | None |
| REC_B | O(A<B) OR O(A=B) of the 74LS85, same chip | None |
| GATE-OP | 1 spare inverter in Sub 1 | None |
| reset | RST_n through 2 spare inverters in Sub 1 | None |

All of these were checked for all 64 count pairs: 0 wrong.

The assignment asks for FULL indicators, a zone recommendation and a gate-operation LED. All are covered. The EMPTY-A, EMPTY-B and NONE LEDs are dropped (the displays already show 0, and both FULL LEDs show NONE). To keep them, add one 74LS04 in Sub 5, which makes 25 ICs. The debug LEDs of the simulation (count bits, sum bits, UP/DN, CLK) are left out.

### 2.5 Clock inverter: 74LS14 instead of 74LS04 in Sub 1 (recommended)

The NE555 output takes 100 ns typically and up to 300 ns to switch. A normal inverter can flicker on such a slow edge, and SYS_n could then tick twice. In simulation, a double tick on 5% of the clock edges caused about 1 wrong count per 13 presses. The 74LS14 has a Schmitt-trigger input (0.4 V hysteresis minimum, 0.8 V typical) made for slow edges. It has the same pinout as the 74LS04, and the chip count stays the same. This risk is a precaution; it was not measured on hardware.

### 2.6 Power: regulated 5 V adapter, 1 A or more (recommended)

| Current | Typical | Worst case |
|---|---|---|
| 24 ICs | 189 mA | 342 mA |
| Displays, 18 segments at most (at A = 0, B = 0) | 109 mA | 123 mA |
| Status LEDs, 4 at most | 24 mA | 27 mA |
| Pull-downs of pressed buttons | 5 mA | 26 mA |
| **Total** | **about 330 mA** | **about 520 mA** |

| Option | Result |
|---|---|
| Regulated 5 V, 1 A or more | Recommended. No heat problem. The voltage must be 4.75 to 5.25 V at the farthest breadboard |
| 9 V adapter + LM7805 | Works. The LM7805 burns 1.4 W typical and 2.1 W worst case. Without a heatsink it reaches about 104 C typical (30 C room) and passes its 125 C limit in the worst case. Use a heatsink of 20 C/W or better |
| 9 V battery + LM7805 | Not usable for the demo. The LM7805 needs at least 7.5 V in. The Energizer 522 sheet rates the battery only up to 50 mA (about 450 mAh). At 330 mA I estimate well under half an hour |

If the lecturer wants to see a self-built supply, use the 9 V adapter with LM7805 and heatsink, with 0.22 uF at its input and 0.1 uF at its output, close to the chip, plus a larger electrolytic capacitor on the 5 V rail.

## 3. NE555 clock values

RA = 10 kOhm (pin 8 to 7), RB = 68 kOhm (pin 7 to 6), C = 100 nF (pin 6 to GND), pins 2 and 6 joined, pin 4 to +5V, pin 5 through 10 nF to GND, output on pin 3.

| | Value |
|---|---|
| Frequency = 1.44 / ((RA + 2RB) x C) | 98.6 Hz |
| SYS_CLK HIGH / LOW | 5.41 ms / 4.71 ms (duty cycle 53%) |
| With 5% resistors and 10% capacitor | 85 to 115 Hz |

At 85, 98.6 and 115 Hz the simulation gave 0 wrong counts with button bounce up to 5 ms, and also at 115 Hz with bounce up to 8 ms. Bounce must stay shorter than one clock period (8.7 ms at the fastest). Use a film or X7R capacitor, not Y5V, which can lose much of its value. Buttons must be held for at least about 12 ms, which any normal press does.

## 4. Pinouts (read from the datasheets)

Each pinout was read twice, separately, from the datasheet drawings: 209 pins, no differences.

### 16-pin chips

| Pin | 74LS191 | 74LS175 | 74LS85 | 74LS283 | 74LS47 |
|---|---|---|---|---|---|
| 1 | B | CLR' | B3 | S2 | B |
| 2 | QB | 1Q | A<Bin | B2 | C |
| 3 | QA | 1Q' | A=Bin | A2 | LT' |
| 4 | CTEN' | 1D | A>Bin | S1 | BI'/RBO' |
| 5 | D/U' | 2D | A>Bout | A1 | RBI' |
| 6 | QC | 2Q' | A=Bout | B1 | D |
| 7 | QD | 2Q | A<Bout | C0 | A |
| 8 | GND | GND | GND | GND | GND |
| 9 | D | CLK | B0 | C4 | e |
| 10 | C | 3Q | A0 | S4 | d |
| 11 | LOAD' | 3Q' | B1 | B4 | c |
| 12 | MAX/MIN | 3D | A1 | A4 | b |
| 13 | RCO' | 4D | A2 | S3 | a |
| 14 | CLK | 4Q' | B2 | A3 | g |
| 15 | A | 4Q | A3 | B3 | f |
| 16 | VCC | VCC | VCC | VCC | VCC |

### 14-pin chips

| Pin | 74LS04 | 74LS14 | 74LS08 | 74LS32 | 74LS86 | 74LS11 |
|---|---|---|---|---|---|---|
| 1 | 1A | 1A | 1A | 1A | 1A | 1A |
| 2 | 1Y | 1Y | 1B | 1B | 1B | 1B |
| 3 | 2A | 2A | 1Y | 1Y | 1Y | 2A |
| 4 | 2Y | 2Y | 2A | 2A | 2A | 2B |
| 5 | 3A | 3A | 2B | 2B | 2B | 2C |
| 6 | 3Y | 3Y | 2Y | 2Y | 2Y | 2Y |
| 7 | GND | GND | GND | GND | GND | GND |
| 8 | 4Y | 4Y | 3Y | 3Y | 3Y | 3Y |
| 9 | 4A | 4A | 3A | 3A | 3A | 3A |
| 10 | 5Y | 5Y | 3B | 3B | 3B | 3B |
| 11 | 5A | 5A | 4Y | 4Y | 4Y | 3C |
| 12 | 6Y | 6Y | 4A | 4A | 4A | 1Y |
| 13 | 6A | 6A | 4B | 4B | 4B | 1C |
| 14 | VCC | VCC | VCC | VCC | VCC | VCC |

### NE555 (8 pins)

1 GND, 2 TRIG, 3 OUT, 4 RESET, 5 CONT, 6 THRES, 7 DISCH, 8 VCC

### Display SA56-11EWA, common-anode (10 pins)

1 e, 2 d, 3 COM, 4 c, 5 DP, 6 b, 7 a, 8 COM, 9 f, 10 g. Pins 1 to 5 are the bottom row, left to right, and 6 to 10 the top row, right to left, seen from the front. Other brands can differ, so check the sheet of the display you buy.

### 2N3904 (TO-92)

1 emitter, 2 base, 3 collector. Other NPN types can have a different order.

### Easy mistakes

- 74LS191: A is the lowest bit. QA = Q0 (pin 3), QB = Q1 (pin 2), QC = Q2 (pin 6). QD, MAX/MIN and RCO' stay open.
- 74LS283: numbering starts at 1. A1/B1 take A0'/B0', and S1 (pin 4) is the lowest sum bit.
- 74LS47: the pin named A (7) is the lowest bit, then B (1), C (2), D (6).
- 74LS11: the third input and the output of gate 1 are on pins 13 and 12, not next to pins 1 and 2.
- 74LS85: pins 2 to 4 are cascade inputs (A<B to GND, A=B to +5V, A>B to GND). Pins 5 to 7 are outputs.
- 74LS175: the order of Q, Q' and D changes from one flip-flop to the next. Follow the table pin by pin.

## 5. Changed loads compared with Gate 1

| Net | LOW load | HIGH load | Limit |
|---|---|---|---|
| T (gates + transistor) | 1.6 mA | 352 uA | 8 mA / 400 uA |
| FULL-A, FULL-B (now also the LED inverter) | 1.6 mA | 80 uA | 8 mA / 400 uA |
| RST_n (now also the reset LED inverters) | 1.2 mA | 60 uA | 8 mA / 400 uA |
| Each LED output | 6.8 mA worst case | - | 8 mA |

The counter outputs are unchanged at 2.4 mA / 120 uA.

## 6. Still true

- At count 0 or 7, an entry and exit that overlap but start at different times can leave the count off by one.
- A button pressed just before reset is released can still count once.
- Counts are random at power-up. Press Master-rst once.
- TI's 74LS86A sheet carries an "obsolete" watermark, but the same file lists SN74LS86AN as active. onsemi marks its own 2N3904 as obsolete; other makers' parts or a PN2222A can be used, after checking the pin order.

## 7. Sources

TI: SDLS072 (LS191), SDLS068A (LS175), SDLS123 (LS85), SDLS095A (LS283), SDLS111 (LS47/LS48), SDLS049C (LS14), SDLS029C (LS04), SDLS033 (LS08), SDLS131 (LS11), SDLS124 (LS86A), LS32 sheet, SLFS022K (NE555), SNOSBT0L (LM7805). Kingbright SA56-11EWA and SC56-11EWA. onsemi 2N3903/D. Energizer 522. Assignment EE008-3-2-DE.

## 8. Approval

Recommended: 74LS47 with common-anode displays, one 74LS283, NPN transistor for TENS, LEDs pulled LOW (EMPTY and NONE LEDs dropped), 74LS14 in Sub 1, regulated 5 V supply.

## 9. Changes locked at approval

| Item | Sections 1 to 8 | Locked |
|---|---|---|
| IC count | 24 | **25**. One 74LS04 added in Sub 5 for the EMPTY-A, EMPTY-B and NONE LEDs |
| Status LEDs | 8 | **11** |
| TENS transistor base | 6.8 kOhm from T | **3.3 kOhm from T, plus 2.2 kOhm pull-up from T to +5V** |
| Master-rst pull-down | 1 kOhm | **470 Ohm** |
| Supply | 5 V adapter | **9 V adapter, 1 A or more, with LM7805 and heatsink**. The 5 V adapter is an optional alternative |
| Current, typical / worst case | 330 / 520 mA | **about 335 / 540 mA** |
| LM7805 heat, typical / worst case | 1.4 / 2.1 W | **1.4 / 2.2 W** |

**Corrections.**
- Master-rst enters the 74LS14, whose LOW threshold V_T- can be as low as 0.5 V. With 1 kOhm the idle level can reach 0.4 V, which leaves only 0.1 V. Section 1 compared it with the normal 0.8 V limit, which does not apply to this input. With 470 Ohm the idle level is at most 0.19 V.
- The 0.35 mA in section 2.3 is only true when T sits at 2.7 V. At the typical 3.4 V the 6.8 kOhm resistor would take about 0.47 mA from T, which is above the 0.4 mA limit. The locked values fix this.
