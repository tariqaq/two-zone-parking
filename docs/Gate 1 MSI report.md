# Gate 1 report: MSI-first architecture

Two-Zone Parking Management System. Status: **waiting for approval**. Everything here is calculation and simulation; nothing has been built on a breadboard.

## 1. Verdict

| Item | Result |
|---|---|
| Sub 3, Sub 4 mapping, Sub 5 equations | Correct for all 64 (A, B) pairs |
| Option A (74LS191) as written | Equations correct, **timing breaks the TI datasheet rule**. Do not build as written |
| Option A corrected (section 3) | 0 errors in all tests. **Recommended** |
| Option B (74LS193) with CLK_BASE = CLK-x | Correct, but needs a squared-up clock (section 4) |
| Option B with CLK_BASE = TICK | Wrong: idle zones count down on every tick |
| 10 kOhm pull-downs on 74LS inputs | **Do not work**. Use 1 kOhm (section 5) |
| Fan-out | Heaviest output uses 30% of its limit |

## 2. Equation check

- S = (7 - A) + (7 - B) = 14 - A - B, range 0 to 14, so the 74LS283 never overflows.
- BCD converter: T = S3 AND (S1 OR S2), D0 = S0, D1 = S1 XOR T, D2 = S2 AND (S1 OR T_n), D3 = S3 AND T_n. The ONES value is always 0 to 9.
- 74LS85: REC_B = O(A>B). With A = B the cascade inputs (A=B HIGH, others LOW) keep O(A>B) LOW, so ties go to REC_A.
- FULL, EMPTY, AVAIL, NONE and REC_A match the required behaviour in all 64 cases. REC_A and REC_B are never on together, and both are off when both zones are full.
- 74LS48: ZONE-A and ZONE-B only see 0 to 7 and ONES only sees 0 to 9, so no odd symbols appear. The 74LS47 and 74LS48 draw 6 without the top bar and 9 without the bottom bar.

## 3. Option A: the problem and the fix

**Rule (TI SDLS072, page 1):** on the 74LS191, CTEN' may change level only while CLK is HIGH, and a false count may occur if D/U' changes while CLK is LOW.

**As written:** CLK = CLK-x rests LOW and pulses HIGH for 5 ms per press. UP/DN-x changes just after CLK-x has gone LOW, so D/U' (and sometimes CTEN') changes in the forbidden half. This happens around every counted entry. Waiting for the signals to "settle while CLK = 0" does not help, because the change itself is what the datasheet forbids. In a worst-case model where the chip reacts as the datasheet warns, 2,400 of 10,240 press cases gave a wrong count.

**Fix:** clock both 74LS191 chips from the same net as the 74LS175 chips.

- CLK = SYS_n (free running, same rising edge as the flip-flops)
- D/U' = DN-x = NOT(UP/DN-x) (HIGH counts down)
- CTEN'-x = NOT(XOR_x) OR (UP/DN-x AND FULL-x) OR (DN-x AND EMPTY-x)
- LOAD' = RST_n, data inputs D to A = 0000

Why it works: every control signal now changes within about 150 ns after the rising edge, while CLK stays HIGH for milliseconds. The counter acts on the next rising edge.

Effect on Sub 1: TICK, GATE_A and GATE_B are no longer needed, and the count appears half a clock tick (5 ms) later. One press still gives one count, and an entry and exit in the same tick still cancel. If the CLK-A/CLK-B LEDs must stay, add 3 AND gates (one more 74LS08). Those LEDs flash for only 5 ms and are hardly visible.

## 4. Option B: conditions

- CLK_BASE must be CLK-x, never TICK.
- UP_REQ-x = UP/DN-x AND NOT(FULL-x). DN_REQ-x = NOR(UP/DN-x, EMPTY-x).
- The NE555 edge is slow (100 ns typical, 300 ns maximum). Two gates reading it directly can switch at different moments. With 40 ns of difference the simulation gave 8,552 wrong counts in 20,480 press cases.
- Fix: CK0 = NOT(SYS_CLK), CK1 = NOT(CK0), TICK = CK1 AND RST_n, and SYS_n = CK1 through three inverters. This gave 0 errors from half the typical delay up to the maximum delay. With extreme delay spread (30% of typical mixed with maximum) 14 errors remained in about 378,000 checks, so Option A corrected is safer.
- Master-rst drives three inputs here, so its pull-down must be 470 Ohm.

## 5. Electrical hazards found

1. **Pull-downs.** A 74LS input pushes current out when LOW (up to 0.4 mA). Through 10 kOhm the 74LS175 D input rests near 1.2 V typical and higher in the worst case. A valid LOW is 0.8 V or less. Use **1 kOhm** (0.4 V worst case) on A_IN, A_OUT, B_IN, B_OUT and Master-rst.
2. **LEDs on logic outputs.** An LED with 1 kOhm draws roughly 1 to 1.5 mA. The guaranteed HIGH current of a 74LS output is 0.4 mA. It normally works, but the datasheet does not guarantee it. Options for Gate 2: transistor or ULN2803 LED drivers, or 3.3 kOhm with high-brightness LEDs.
3. **TENS.** T cannot supply segments b and c directly. Use an NPN driver (Gate 2).
4. **Power-up.** The counters start at a random value. Press Master-rst once after switching on.
5. **Known limits kept from the approved design.** At count 0 or 7, an overlapping entry and exit that start at different times can leave the count off by one. A button pressed just before reset is released can still count once.

## 6. IC count (one combined table)

| Chip | Sub 1 | Sub 2 | Sub 3 | Sub 4 | Sub 5 | Modular total | Pooled total |
|---|---|---|---|---|---|---|---|
| NE555 | 1 | | | | | 1 | 1 |
| 74LS175 | 2 | | | | | 2 | 2 |
| 74LS191 | | 2 | | | | 2 | 2 |
| 74LS283 | | | 1 | | | 1 | 1 |
| 74LS48 | | | | 3 | | 3 | 3 |
| 74LS85 | | | | | 1 | 1 | 1 |
| 74LS04 | 1 (2 of 6) | 2 (10 of 12) | | | | 3 | 2 |
| 74LS08 | 1 (4 of 4) | 1 (4 of 4) | 1 (3 of 4) | | | 3 | 3 |
| 74LS11 | | | | | 2 (5 of 6) | 2 | 2 |
| 74LS32 | 1 (3 of 4) | 1 (4 of 4) | 1 (2 of 4) | | | 3 | 3 |
| 74LS86 | 1 (2 of 4) | | 1 (2 of 4) | | | 2 | 1 |
| 74LS02 | | | | | 1 (3 of 4) | 1 | 1 |
| **Total** | **7** | **6** | **4** | **3** | **4** | **24** | **22** |

- This is Option A corrected. TENS adds an NPN driver, not an IC.
- Modular: T_n uses a spare 74LS86 gate (input tied to +5V), and NONE uses a spare 74LS11 gate.
- Pooled: T_n uses the spare 74LS02 gate.
- Option B: 26 modular, 23 pooled.
- Recommendation: the 24-IC modular build. It costs 2 more chips, and each teammate keeps a complete board.

## 7. Net map between subsystems (Option A corrected)

| From | To | Nets |
|---|---|---|
| Sub 1 | Sub 2 | `SYS_n`, `RST_n`, `UP/DN-A`, `UP/DN-B`, `XOR_A`, `XOR_B` |
| Sub 2 | Sub 3 | `A2'` `A1'` `A0'` `B2'` `B1'` `B0'` |
| Sub 2 | Sub 4 | `A2 A1 A0`, `B2 B1 B0` |
| Sub 2 | Sub 5 | `A2 A1 A0`, `B2 B1 B0` and all six inverted lines |
| Sub 5 | Sub 2 | `FULL-A`, `EMPTY-A`, `FULL-B`, `EMPTY-B` (clamp feedback) |
| Sub 3 | Sub 4 | `S0` (= D0), `D1`, `D2`, `D3`, `T` |

Tie-offs:
- 74LS175: CLR' to +5V.
- 74LS191: data inputs A to D to GND.
- 74LS283: A4, B4 and C0 to GND.
- 74LS85: A3 and B3 to GND, cascade A=B to +5V, cascade A>B and A<B to GND.
- 74LS48: LT' and RBI' to +5V, BI'/RBO' open or pulled HIGH, D input of ZONE-A and ZONE-B to GND.

Sub 2 cannot be tested without FULL and EMPTY from Sub 5, so build Sub 5 (or tie those four nets LOW for a first test, which removes the 0 and 7 limits).

## 8. Fan-out per output pin (Option A corrected)

Limit per 74LS output: 8 mA LOW, 400 uA HIGH. LED current is not included. Chips are listed for the modular 24-IC build. Loads are the TI maximum values: normal input 0.4 mA / 20 uA, 74LS86 and 74LS283 data inputs 0.8 mA / 40 uA, 74LS85 data inputs and 74LS191 CTEN' 1.2 mA / 60 uA.

| Net | Driven by | LOW load (mA) | HIGH load (uA) | Goes to |
|---|---|---|---|---|
| `A0` | 74LS191 | 2.4 | 120 | A0', FULL-A, U48-ZONE-A.A, U85 |
| `A1` | 74LS191 | 2.4 | 120 | A1', FULL-A, U48-ZONE-A.B, U85 |
| `A2` | 74LS191 | 2.4 | 120 | A2', FULL-A, U48-ZONE-A.C, U85 |
| `B0` | 74LS191 | 2.4 | 120 | B0', FULL-B, U48-ZONE-B.A, U85 |
| `B1` | 74LS191 | 2.4 | 120 | B1', FULL-B, U48-ZONE-B.B, U85 |
| `B2` | 74LS191 | 2.4 | 120 | B2', FULL-B, U48-ZONE-B.C, U85 |
| `SYS_n` | 74LS04 | 1.6 | 80 | U175-A.CLK, U175-B.CLK, U191-A.CLK, U191-B.CLK |
| `UP/DN-A` | 74LS08 | 1.6 | 80 | XOR_A (XOR gate), DN-A, C_UP-A |
| `UP/DN-B` | 74LS08 | 1.6 | 80 | XOR_B (XOR gate), DN-B, C_UP-B |
| `S1` | 74LS283 | 1.6 | 80 | OR_T, D1 (XOR gate), OR_D2 |
| `FF1_IN-A` | 74LS175 | 1.2 | 60 | FF2_IN-A.D, UP/DN-A, OR_A |
| `FF1_OUT-A` | 74LS175 | 1.2 | 60 | FF2_OUT-A.D, P_OUT-A, OR_A |
| `FF1_IN-B` | 74LS175 | 1.2 | 60 | FF2_IN-B.D, UP/DN-B, OR_B |
| `FF1_OUT-B` | 74LS175 | 1.2 | 60 | FF2_OUT-B.D, P_OUT-B, OR_B |
| `A0'` | 74LS04 | 1.2 | 60 | EMPTY-A, U283 |
| `A1'` | 74LS04 | 1.2 | 60 | EMPTY-A, U283 |
| `A2'` | 74LS04 | 1.2 | 60 | EMPTY-A, U283 |
| `FULL-A` | 74LS11 | 1.2 | 60 | C_UP-A, NONE, AVAIL-A |
| `B0'` | 74LS04 | 1.2 | 60 | EMPTY-B, U283 |
| `B1'` | 74LS04 | 1.2 | 60 | EMPTY-B, U283 |
| `B2'` | 74LS04 | 1.2 | 60 | EMPTY-B, U283 |
| `FULL-B` | 74LS11 | 1.2 | 60 | C_UP-B, NONE, AVAIL-B |
| `T` | 74LS08 | 1.6 | 80 | T_n (spare XOR gate), D1 (XOR gate) |
| `CTEN'-A` | 74LS32 | 1.2 | 60 | U191-A.CTEN' |
| `CTEN'-B` | 74LS32 | 1.2 | 60 | U191-B.CTEN' |
| `P_OUT-A` | 74LS08 | 0.8 | 40 | XOR_A (XOR gate) |
| `P_OUT-B` | 74LS08 | 0.8 | 40 | XOR_B (XOR gate) |
| `DN-A` | 74LS04 | 0.8 | 40 | C_DN-A, U191-A.D/U |
| `EMPTY-A` | 74LS11 | 0.8 | 40 | C_DN-A, AVAIL-A |
| `RST_n` | 74LS04 | 0.8 | 40 | U191-A.LOAD', U191-B.LOAD' |
| `DN-B` | 74LS04 | 0.8 | 40 | C_DN-B, U191-B.D/U |
| `EMPTY-B` | 74LS11 | 0.8 | 40 | C_DN-B, AVAIL-B |
| `S2` | 74LS283 | 0.8 | 40 | OR_T, D2 |
| `S3` | 74LS283 | 0.8 | 40 | T, D3 |
| `T_n` | 74LS86 (spare gate) | 0.8 | 40 | OR_D2, D3 |
| `Master-rst` | button / NE555 | 0.4 | 20 | RST_n |
| `SYS_CLK` | button / NE555 | 0.4 | 20 | SYS_n |
| `A_IN` | button / NE555 | 0.4 | 20 | FF1_IN-A.D |
| `A_OUT` | button / NE555 | 0.4 | 20 | FF1_OUT-A.D |
| `FF2_IN-A'` | 74LS175 | 0.4 | 20 | UP/DN-A |
| `FF2_OUT-A'` | 74LS175 | 0.4 | 20 | P_OUT-A |
| `B_IN` | button / NE555 | 0.4 | 20 | FF1_IN-B.D |
| `B_OUT` | button / NE555 | 0.4 | 20 | FF1_OUT-B.D |
| `FF2_IN-B'` | 74LS175 | 0.4 | 20 | UP/DN-B |
| `FF2_OUT-B'` | 74LS175 | 0.4 | 20 | P_OUT-B |
| `OR_A` | 74LS32 | 0.4 | 20 | GATE-OP |
| `OR_B` | 74LS32 | 0.4 | 20 | GATE-OP |
| `C_UP-A` | 74LS08 | 0.4 | 20 | CLAMP-A |
| `C_DN-A` | 74LS08 | 0.4 | 20 | CLAMP-A |
| `XOR_A` | 74LS86 | 0.4 | 20 | XOR_n-A |
| `CLAMP-A` | 74LS32 | 0.4 | 20 | CTEN'-A |
| `XOR_n-A` | 74LS04 | 0.4 | 20 | CTEN'-A |
| `C_UP-B` | 74LS08 | 0.4 | 20 | CLAMP-B |
| `C_DN-B` | 74LS08 | 0.4 | 20 | CLAMP-B |
| `XOR_B` | 74LS86 | 0.4 | 20 | XOR_n-B |
| `CLAMP-B` | 74LS32 | 0.4 | 20 | CTEN'-B |
| `XOR_n-B` | 74LS04 | 0.4 | 20 | CTEN'-B |
| `OR_T` | 74LS32 | 0.4 | 20 | T |
| `OR_D2` | 74LS32 | 0.4 | 20 | D2 |
| `S0` | 74LS283 | 0.4 | 20 | U48-ONES.A |
| `D1` | 74LS86 | 0.4 | 20 | U48-ONES.B |
| `D2` | 74LS08 | 0.4 | 20 | U48-ONES.C |
| `D3` | 74LS08 | 0.4 | 20 | U48-ONES.D |
| `NONE` | 74LS11 (spare gate) | 0.4 | 20 | REC_A |
| `REC_B` | 74LS85 | 0.4 | 20 | REC_A |

No gate load (LED only): `GATE-OP`, `AVAIL-A`, `AVAIL-B`, `REC_A`. T also drives the TENS driver.

Option B: the heaviest nets are the same (counter outputs, 2.4 mA / 120 uA). No output is above 30% of its limit.

## 9. Tests run

Gate-level timing simulation, 10 ms clock, random delays per gate from the TI typical and maximum figures, button bounce up to 5 ms.

| Test | A as written | A corrected | B, clock fixed |
|---|---|---|---|
| 64 count pairs, all outputs | 0 wrong | 0 wrong | 0 wrong |
| 64 pairs x 16 press patterns | 0 of 10,240 wrong, but the datasheet rule is broken; 2,400 wrong in the worst-case model | 0 of 40,960 | 0 of 40,960 |
| Random button walk with resets | 0 of 50,602 wrong, rule broken; 3,979 wrong in the worst-case model | 0 of 337,470 | 0 of 337,470 |
| Reset at 400 clock phases, button held or not | 0 of 1,600 | 0 of 1,600 | 0 of 1,600 |

A second, separately written logic check agreed on the equations and also found that CLK_BASE = TICK is wrong. It has no gate delays, so it does not test timing.

TI does not publish minimum delays, so the fast end is an assumption (30% of typical for Option A corrected, 50% for Option B).

Data sources: TI sheets SDLS072 (LS191), SDLS074 (LS193), SDLS068A (LS175), SDLS123 (LS85), SDLS095A (LS283), SDLS111 (LS47/LS48), SDLS124 (LS86A), SDLS033 (LS08), SDLS131 (LS11), SLFS022K (NE555), and the LS02, LS04 and LS32 sheets.

## 10. Needs your approval

1. Option A corrected: 74LS191 clocked from SYS_n, with TICK, GATE_A and GATE_B removed.
2. 1 kOhm pull-downs instead of 10 kOhm.
3. Modular 24-IC build or pooled 22-IC build.

Gate 2 has not been started.
