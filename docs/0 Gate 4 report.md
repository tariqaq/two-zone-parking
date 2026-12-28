# Gate 4 report: wiring, 3D model, build plan

Two-Zone Parking Management System, 25 ICs on 5 breadboards. Everything here is checked by calculation and simulation. **Nothing has been built yet.**

| File | Content |
|---|---|
| 3D breadboard (index.html) | Interactive model with rule check, wire-by-wire build mode and live simulation |
| 1 Pin tables | Every pin of every part: hole, net, where it goes |
| 2 Resistors and capacitors | Exact holes, with all 23 segment resistors in their own table |
| 3 Wire list | All 346 wires in build order, with colour, holes and cut length |
| 4 Spare gates and tied inputs | Every unused gate and every input tied to +5V or GND |
| 5 Build and test checklist | 6 stages with expected results |

## Your four points

**1. Spacing.**
- The 4 car buttons are on BB3, columns 34 to 48. The 7805 supply moved to the right end of BB3 (columns 51 to 61), away from the chips and next to the DC jack.
- BB5 ends at column 58. Its 7 LEDs are 7.6 mm apart in two rows: zone A and NONE above the trench, zone B below.
- BB1: the two LEDs are on opposite sides of the trench. U2 (74LS14) moved to the right end, next to the LEDs and Master-rst.
- BB2: FULL-A and FULL-B are 11 columns apart, each beside its own inverter chip.
- NE555 parts: 10 kOhm from T+4 to j4, 68 kOhm from h4 to h8, 0.1 uF from j8 to T-7, 10 nF from j6 to T-6. All leads span about 7.6 mm or more.

**2. BB4 resistors and displays.**
- All 23 segment resistors have exact holes (file 2).
- The displays sit in rows **d and h**, not c and g. Both have the correct 15.24 mm spacing. With d and h, three rows (a, b, c) stay free below the display and two (i, j) above it. The lower segments need three resistors side by side, so they need those three rows.
- Every used display pin has a free hole for its wire or resistor.

**3. Spare gates.**
- T_n: U17 (74LS86) gate 2, pins 4 and 5 in, pin 6 out. It is an XOR gate used as an inverter, with pin 5 at +5V.
- FULL-A LED: U10 (74LS04) pin 13 in, pin 12 out. FULL-B LED: U11 pin 13 in, pin 12 out.
- 13 gates are unused. All their inputs are tied to GND. No chip input is left open.

**4. Transistor, decoder, wiring.**
- 2N3904: flat face towards row a. Left to right E (h49), B (h50), C (h51).
- 74LS47: LT' and RBI' go straight to +5V. BI'/RBO' is also an output, so it goes to +5V through 2.2 kOhm and not directly. With the pull-up on T the design needs four 2.2 kOhm resistors. The shopping list has 10.
- Wires run flat with right-angle bends, around the parts and never through one. The longest is 258 mm. No two wires share a path.

## Checks

| Check | Result |
|---|---|
| Rule check in the 3D page | 13 of 13 pass: 1,306 holes used, 0 double use, 0 shorts, 0 open nets, 0 floating inputs, rails bridged, 25 bypass capacitors |
| Simulation from the holes and wires | 20,082 checks, 0 wrong |
| Second, separately written test (verify.py) | 24,000 random presses, all 64 count pairs, 0 errors. Four faults put in on purpose were all found |

Limits of these checks: they have no gate delays (the 74LS191 timing was checked in Gates 1 and 2), and they cannot see loose contacts or bad parts.

## Good to know

- The model uses 18 m of wire: red 2.7, black 2.5, blue 4.5, green 4.8, yellow 3.5. The shopping list has 10 m of each colour, at least twice the need.
- Look at your boards first: some have the red and blue rails in the other order. Follow the colour, not the position.
- Push buttons: the two legs that face each other across the trench must be the pair that is always connected. Check with the multimeter.
- The 2N3904 legs must be spread to 2.54 mm.
