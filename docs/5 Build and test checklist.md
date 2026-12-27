# Build and test checklist

Build in this order. Do not start a stage before the one above it passes. Wire ids are in "3 Wire list.md"; the 3D model shows the same wires one by one.

## Rules for every stage

- [ ] Unplug the 9 V adapter before you add or move any wire or chip.
- [ ] Put in the wires and small parts of the stage first, then the chips.
- [ ] Every chip: notch to the LEFT, pin 1 at the lower left.
- [ ] On the supply rails follow the colour (red +5V, blue or black GND). Some boards have the two rails the other way round.
- [ ] If a chip or the 7805 gets too hot to touch, or the supply takes more than about 600 mA, unplug at once and look for a wrong wire.

**Test probe.** One LED with a 470 Ohm resistor, anode side to +5V. Touch the free end to a pin: LED on = LOW, LED off = HIGH.

## Stage 1: power

11 parts, 45 wires (W001 to W045). No logic chips yet.

- [ ] Check the adapter plug with the multimeter: centre is +, about 9 V.
- [ ] 7805 in BB3: pin 1 IN in BB3 e57, pin 2 GND in BB3 e58, pin 3 OUT in BB3 e59. Printed side towards row a, heatsink behind it.
- [ ] All electrolytic capacitors: minus stripe to GND.
- [ ] All 20 rail splits bridged, all 5 boards joined.
- [ ] Adapter unplugged: no continuous beep between +5V and GND.
- [ ] Plug in. +5V to GND reads **4.75 to 5.25 V** on every board, on the left and right half of all rails. **Do not put in any chip before this is right.**
- [ ] After 5 minutes the 7805 is not hot.

## Stage 2: Sub 2, counters (BB2)

16 parts (U8, U9, U10, U11, U12, U13 and small parts), 66 wires (W046 to W111).

Until Sub 5 exists, FULL and EMPTY have no driver. Add four **temporary** jumpers to GND on BB5 (its chips are not in yet):

| Signal | Temporary jumper from | To |
|---|---|---|
| FULL-A | BB5 j14 | any BB5 T- hole |
| EMPTY-A | BB5 a17 | any BB5 T- hole |
| FULL-B | BB5 g22 | any BB5 T- hole |
| EMPTY-B | BB5 a25 | any BB5 T- hole |

- [ ] Also temporary: RST_n, from BB1 c54 to any BB1 T- hole.
- [ ] Power on. QA, QB, QC of both counters are LOW: U8 pin 3 (BB2 e5), U8 pin 2 (BB2 e4), U8 pin 6 (BB2 e8), U9 pin 3 (BB2 e14), U9 pin 2 (BB2 e13), U9 pin 6 (BB2 e17).
- [ ] The inverted lines are HIGH: U10 pin 2 (BB2 e22), U10 pin 4 (BB2 e24), U10 pin 6 (BB2 e26), U11 pin 2 (BB2 e33), U11 pin 4 (BB2 e35), U11 pin 6 (BB2 e37).
- [ ] Move the FULL-A jumper from GND to +5V for a moment: LED FULL-A lights. Same for FULL-B. Put both back to GND.
- [ ] Power off. Remove the RST_n jumper. Leave the other four in.

## Stage 3: Sub 1 and the buttons (BB1, BB3)

32 parts (U1, U2, U3, U4, U5, U6, U7 and small parts), 73 wires (W112 to W184).

- [ ] Clock: U1 pin 3 (BB1 e5) reads about 100 Hz (85 to 115 Hz is fine). Without a Hz range: the meter shows a steady value of about 1.5 to 2.5 V DC.
- [ ] Same frequency at U2 pin 2 (BB1 e52).
- [ ] Hold Master-rst: the reset LED lights and both counts are 0.
- [ ] Hold any car button: the GATE-OP LED lights. Release: it goes off.
- [ ] Press A in once: QA of U8 goes HIGH. Press again: QA LOW, QB HIGH. One press gives one count, also when you hold it for 5 seconds.
- [ ] A out counts down. Same test for zone B on U9.
- [ ] The count goes from 7 back to 0 in this stage. That is expected, because FULL and EMPTY are still tied to GND.

## Stage 4: Sub 5, status LEDs (BB5)

24 parts (U21, U22, U23, U24, U25 and small parts), 74 wires (W185 to W258).

- [ ] Power off. **Remove all four temporary FULL and EMPTY jumpers before U22 and U23 go in.** If one stays, a chip output is shorted to GND.
- [ ] Power on, press Master-rst. Then check:

| Cars in A | Cars in B | LEDs that are on |
|---|---|---|
| 0 | 0 | EMPTY-A, EMPTY-B, REC_A |
| 1 | 0 | AVAIL-A, EMPTY-B, REC_B |
| 0 | 1 | EMPTY-A, AVAIL-B, REC_A |
| 3 | 4 | AVAIL-A, AVAIL-B, REC_A |
| 4 | 4 | AVAIL-A, AVAIL-B, REC_A |
| 5 | 0 | AVAIL-A, EMPTY-B, REC_B |
| 7 | 0 | FULL-A, EMPTY-B, REC_B |
| 0 | 7 | EMPTY-A, FULL-B, REC_A |
| 7 | 6 | FULL-A, AVAIL-B, REC_B |
| 7 | 7 | FULL-A, FULL-B, NONE |

- [ ] At 7 cars, one more "in" changes nothing. At 0 cars, one more "out" changes nothing.
- [ ] In and out pressed together in one zone: the count stays the same.

## Stage 5: Sub 3, free spaces (BB3)

8 parts (U14, U15, U16, U17 and small parts), 35 wires (W259 to W293).

Check with the probe or the meter (1 = HIGH, 0 = LOW). T is U15 pin 3 (BB3 e12), D3 U15 pin 8 (BB3 f16), D2 U15 pin 6 (BB3 e15), D1 U17 pin 3 (BB3 e28), D0 U14 pin 4 (BB3 e4).

| A | B | Free | T | D3 D2 D1 D0 |
|---|---|---|---|---|
| 0 | 0 | 14 | 1 | 0 1 0 0 |
| 1 | 0 | 13 | 1 | 0 0 1 1 |
| 0 | 1 | 13 | 1 | 0 0 1 1 |
| 3 | 4 | 7 | 0 | 0 1 1 1 |
| 4 | 4 | 6 | 0 | 0 1 1 0 |
| 5 | 0 | 9 | 0 | 1 0 0 1 |
| 7 | 0 | 7 | 0 | 0 1 1 1 |
| 0 | 7 | 7 | 0 | 0 1 1 1 |
| 7 | 6 | 1 | 0 | 0 0 0 1 |
| 7 | 7 | 0 | 0 | 0 0 0 0 |

## Stage 6: Sub 4, displays (BB4)

39 parts (U18, U19, U20 and small parts), 53 wires (W294 to W346).

- [ ] Displays are common **anode**. Pins 1 to 5 in row d, decimal point at the lower right.
- [ ] 2N3904: flat face towards row a. Left to right E BB4 h49, B BB4 h50, C BB4 h51.
- [ ] Power on, press Master-rst: Zone A shows 0, Zone B shows 0, free spaces show 14.

| A | B | TENS | ONES |
|---|---|---|---|
| 0 | 0 | 1 | 4 |
| 1 | 0 | 1 | 3 |
| 0 | 1 | 1 | 3 |
| 3 | 4 | dark | 7 |
| 4 | 4 | dark | 6 |
| 5 | 0 | dark | 9 |
| 7 | 0 | dark | 7 |
| 0 | 7 | dark | 7 |
| 7 | 6 | dark | 1 |
| 7 | 7 | dark | 0 |

- [ ] The 6 has no top bar and the 9 has no bottom bar. That is how the 74LS47 draws them.

## Final test

- [ ] Check every assignment point once: count per zone, no count below 0 or above 7, total free, FULL lights, recommended zone (A when equal, none when both are full), gate-operation LED, reset, one press = one count, in and out together = no change.
- [ ] +5V at BB1 and BB5 is still 4.75 V or more with everything on.
- [ ] Run for 15 minutes, then repeat the first five rows of the tables.

## Known behaviour

- The counts are random when the power comes on. Press Master-rst once.
- A button pressed just before Master-rst is released can still count once.
- At 0 or 7, an in and an out that overlap but do not start together can leave the count off by one.
