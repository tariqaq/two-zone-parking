# Gate 3 report: shopping list

Two-Zone Parking Management System. Gates 1 and 2 are approved, including your changes (EMPTY and NONE LEDs kept, 470 Ohm on Master-rst, 7805 supply). This gate is **waiting for approval**. Quantities are counted from a pin-level netlist of the design. That netlist gives the right displays and LEDs for all 64 count pairs in a logic check. Nothing has been built.

**25 ICs in the circuit, 37 to buy with spares.**

## 1. Shopping list

| Category | Exact Part / Value / Package | Min Qty | Recommended Spares | Total to Buy | Used In (Sub #) | Notes |
|---|---|---|---|---|---|---|
| ICs | NE555P timer, DIP-8 | 1 | 1 | 2 | 1 | Mandatory. 100 Hz clock |
| ICs | SN74LS04N hex inverter, DIP-14 | 3 | 1 | 4 | 2 (x2), 5 (x1) | Mandatory. The one in Sub 5 drives the EMPTY-A, EMPTY-B and NONE LEDs |
| ICs | SN74LS08N quad AND, DIP-14 | 3 | 1 | 4 | 1, 2, 3 | Mandatory |
| ICs | SN74LS11N triple 3-input AND, DIP-14 | 2 | 1 | 3 | 5 | Mandatory |
| ICs | SN74LS14N hex Schmitt inverter, DIP-14 | 1 | 1 | 2 | 1 | Mandatory. Clock and reset inverter, also drives the GATE-OP and reset LEDs |
| ICs | SN74LS32N quad OR, DIP-14 | 4 | 1 | 5 | 1, 2, 3, 5 | Mandatory |
| ICs | SN74LS47N BCD to 7-segment, DIP-16 | 3 | 1 | 4 | 4 | Mandatory. Only for common-anode displays |
| ICs | SN74LS85N 4-bit comparator, DIP-16 | 1 | 1 | 2 | 5 | Mandatory |
| ICs | SN74LS86AN quad XOR, DIP-14 | 2 | 1 | 3 | 1, 3 | Mandatory |
| ICs | SN74LS175N quad D flip-flop, DIP-16 | 2 | 1 | 3 | 1 | Mandatory. Not 74LS174 |
| ICs | SN74LS191N up/down counter, DIP-16 | 2 | 1 | 3 | 2 | Mandatory |
| ICs | SN74LS283N 4-bit adder, DIP-16 | 1 | 1 | 2 | 3 | Mandatory |
| Transistor | 2N3904 NPN, TO-92 | 1 | 2 | 3 | 4 | Mandatory. TENS digit driver |
| Displays | 7-segment, 1 digit, 0.56 inch, red, COMMON ANODE, 10-pin (Kingbright SA56-11EWA or same pinout) | 4 | 1 | 5 | 4 | Mandatory. Zone A, Zone B, TENS, ONES |
| LEDs | 5 mm LED, red | 3 | 2 | 5 | 2, 5 | FULL-A, FULL-B (mandatory), NONE (locked by you) |
| LEDs | 5 mm LED, green | 4 | 2 | 6 | 5 | REC_A, REC_B (mandatory), AVAIL-A, AVAIL-B (optional) |
| LEDs | 5 mm LED, yellow | 4 | 2 | 6 | 1, 5 | GATE-OP (mandatory), EMPTY-A, EMPTY-B (locked by you), reset (optional) |
| Resistors | 470 Ohm, 1/4 W, 5% | 35 | 10 | 45 | 1, 2, 4, 5 | Mandatory. 23 segments, 11 LEDs, 1 Master-rst pull-down |
| Resistors | 1 kOhm, 1/4 W, 5% | 4 | 6 | 10 | 1 | Mandatory. Pull-downs for the 4 car buttons |
| Resistors | 2.2 kOhm, 1/4 W, 5% | 1 | 4 | 5 | 4 | Mandatory. Pull-up on T |
| Resistors | 3.3 kOhm, 1/4 W, 5% | 1 | 4 | 5 | 4 | Mandatory. 2N3904 base resistor |
| Resistors | 10 kOhm, 1/4 W, 5% | 1 | 4 | 5 | 1 | Mandatory. NE555 RA |
| Resistors | 68 kOhm, 1/4 W, 5% | 1 | 4 | 5 | 1 | Mandatory. NE555 RB |
| Capacitors | 0.1 uF (104) ceramic, 25 V or more | 26 | 4 | 30 | All | Mandatory. 25 bypass (one per IC) + 1 at the 7805 output |
| Capacitors | 0.1 uF (104) film, or ceramic marked X7R | 1 | 1 | 2 | 1 | Mandatory. NE555 timing. Not Y5V |
| Capacitors | 10 nF (103) ceramic | 1 | 1 | 2 | 1 | Mandatory. NE555 pin 5 |
| Capacitors | 0.22 uF (224) ceramic, 25 V or more | 1 | 1 | 2 | Power | Mandatory. 7805 input. 0.33 uF is also fine |
| Capacitors | 100 uF electrolytic, 25 V | 2 | 1 | 3 | Power | Mandatory. 7805 input and output |
| Capacitors | 10 uF electrolytic, 16 V or more | 5 | 1 | 6 | All | Mandatory. One on each breadboard supply rail |
| Power | LM7805CT or L7805CV, 5 V regulator, TO-220 | 1 | 1 | 2 | Power | Mandatory (lecturer list) |
| Power | TO-220 heatsink, 20 C/W or lower, with screw or clip and thermal paste | 1 | 0 | 1 | Power | Mandatory |
| Power | 9 V DC adapter, regulated, 1 A or more, 5.5 x 2.1 mm plug, centre-positive | 1 | 0 | 1 | Power | Mandatory. Not 12 V: the regulator would run much hotter |
| Power | DC jack 5.5 x 2.1 mm to screw terminal | 1 | 0 | 1 | Power | Mandatory |
| Power | 5 V DC adapter, regulated, 1 A or more | 0 | 0 | 0 (optional) | Power | OPTIONAL. Replaces the 7805, heatsink and 9 V adapter if the lecturer waives the 7805 |
| Power | 9 V battery + clip | 0 | 0 | 0 (optional) | Power | NOT RECOMMENDED. Short demo backup only |
| Switches | Tactile push button 6 x 6 mm, 4-pin, through-hole | 5 | 2 | 7 | 1 | Mandatory. A_IN, A_OUT, B_IN, B_OUT, Master-rst |
| Breadboards | 830-point solderless breadboard, 165 x 55 mm | 5 | 0 | 5 | All | Mandatory. One per subsystem |
| Wire | AWG 22 solid core, red | 10 m | 0 m | 10 m | All | +5V |
| Wire | AWG 22 solid core, black | 10 m | 0 m | 10 m | All | GND |
| Wire | AWG 22 solid core, blue | 15 m | 0 m | 15 m | All | Zone A signals |
| Wire | AWG 22 solid core, green | 15 m | 0 m | 15 m | All | Zone B signals |
| Wire | AWG 22 solid core, yellow | 10 m | 0 m | 10 m | All | Shared signals: clock, reset, sum, T, ONES |
| Tools | Multimeter; wire stripper for AWG 22 | 1 | 0 | 1 | All | Needed to check 5.0 V before any IC goes in. Skip if you have them |

Buying rules:
- Every logic chip must be **74LS** in a **DIP** package (TI ending "N"). No plain 74, 74HC or SMD parts. "HD74LS..P" and similar 74LS DIP parts from other makers are fine.
- Displays must be **common anode**. Common cathode does not work with the 74LS47.
- IC sockets are not needed on breadboards.
- Wire must be **solid** core, not stranded.

## 2. Your points

### REC_B LED

Driven by **gate 4 of the 74LS32 in Sub 5** (U25).

| 74LS32 pin | Connects to |
|---|---|
| 12 (4A) | 74LS85 pin 7, A<B output |
| 13 (4B) | 74LS85 pin 6, A=B output |
| 11 (4Y) | 470 Ohm, then the LED cathode. LED anode to +5V |

The output is LOW, and the LED lit, only when A > B. A and B count parked cars, so zone B then has more space. This was right in all 64 count pairs.

### All 11 LED drivers

Every LED: anode to +5V, cathode through 470 Ohm to the pin below, lit when that pin is LOW.

| LED | Driver pin | Chip |
|---|---|---|
| GATE-OP | 10 | U2 74LS14, Sub 1 |
| reset | 8 | U2 74LS14, Sub 1 |
| FULL-A / FULL-B | 12 / 12 | U10 / U11 74LS04, Sub 2 |
| EMPTY-A / EMPTY-B / NONE | 2 / 4 / 6 | U24 74LS04, Sub 5 (the added chip) |
| AVAIL-A / AVAIL-B / REC_A / REC_B | 3 / 6 / 8 / 11 | U25 74LS32, Sub 5 |

### TENS transistor

The pull-up is needed, and it works best with a smaller base resistor. All values are calculated.

| | 6.8 kOhm alone (old) | 3.3 kOhm + 2.2 kOhm pull-up (locked) |
|---|---|---|
| Current taken from the gate when T is HIGH | 0.34 to 0.55 mA, over the 0.4 mA limit | 0 to 0.31 mA |
| Base current | 0.26 to 0.47 mA | 0.64 to 0.97 mA |
| Collector current / base current | 31 to 48 | 15 to 19 |
| Current into the gate when T is LOW (limit 8 mA) | 1.6 mA | about 4 mA |

The 2N3904 guarantees a gain of at least 100 at 10 mA, so it now switches fully on with a good margin. Segments b and c each have their own 470 Ohm resistor.

### Master-rst

Yes, it enters the 74LS14 (U2 pin 3), so 470 Ohm is right.

| Pull-down | Highest idle voltage | Lowest V_T- | Margin |
|---|---|---|---|
| 1 kOhm | 0.40 V | 0.5 V | 0.10 V |
| **470 Ohm** | **0.19 V** | **0.5 V** | **0.31 V** |

The four car buttons go to 74LS175 inputs (limit 0.8 V), so they keep 1 kOhm.

### 7805 supply

9 V adapter to 7805 pin 1 (IN), pin 2 to GND, pin 3 (OUT) to the +5V rail. 100 uF and 0.22 uF from IN to GND, 100 uF and 0.1 uF from OUT to GND. Put the two small capacitors close to the 7805.

| | Typical | Worst case |
|---|---|---|
| Current | about 335 mA | about 540 mA |
| Heat in the 7805 (9 V in) | 1.4 W | 2.2 W |
| Chip temperature with a 20 C/W heatsink | about 65 C (30 C room) | about 95 C (40 C room), limit 125 C |

- The heatsink is required. Without one the worst case passes the 125 C limit.
- The heatsink and its tab are connected to GND. Keep them away from +5V and 9 V wires.
- Check with the multimeter that the plug is centre-positive and that the output is 5.0 V before any IC goes in.
- A 9 V battery cannot supply this current for long. I estimate well under half an hour.

## 3. Breadboards: 5, not 4

The parts need about 279 columns, with one free column between parts. Four boards have 252 and five have 315.

| Board | Holds | Last column used (of 63) |
|---|---|---|
| BB1 | Sub 1, Master-rst, GATE-OP and reset LEDs | 62 |
| BB2 | Sub 2, FULL-A and FULL-B LEDs | 51 |
| BB3 | Sub 3, 7805 supply (middle board, shortest power wires) | 47 |
| BB4 | Sub 4: 3 decoders, 4 displays, transistor | 56 |
| BB5 | Sub 5, its 7 LEDs, 4 car buttons | 63 |

This is a first fit. Gate 4 sets the exact holes and can move parts between boards. BB1 and BB5 are nearly full. The displays cover the centre of the board but leave 2 or 3 free holes per pin.

## 4. Wire colours

| Colour | Use | Buy |
|---|---|---|
| Red | +5V | 10 m |
| Black | GND | 10 m |
| Blue | Zone A signals | 15 m |
| Green | Zone B signals | 15 m |
| Yellow | Shared signals: clock, reset, sum, T, ONES | 10 m |

About 340 wires, roughly 33 m at assumed average lengths (5 to 25 cm). The list has about 80% extra for cutting waste and mistakes.

## 5. Approval

Gate 4 (pin-by-pin wiring tables, 3D breadboard model, build checklist) has not been started.
