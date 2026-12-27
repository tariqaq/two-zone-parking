# Spare gates and tied inputs

## Inputs tied to +5V or GND

| IC | Type | Pin | Name | Hole | Tied to | Through | Why |
|---|---|---|---|---|---|---|---|
| U1 | NE555 | 4 | RESET | BB1 e6 | +5V | W163 to BB1 B+6 | fixed level |
| U2 | 74LS14 | 13 | 6A | BB1 f52 | GND | W139 to BB1 T-52 | input of an unused gate |
| U3 | 74LS175 | 1 | CLR' | BB1 e9 | +5V | W166 to BB1 B+9 | fixed level |
| U4 | 74LS175 | 1 | CLR' | BB1 e18 | +5V | W168 to BB1 B+18 | fixed level |
| U6 | 74LS86 | 9 | 3A | BB1 f40 | GND | W144 to BB1 T-40 | input of an unused gate |
| U6 | 74LS86 | 10 | 3B | BB1 f39 | GND | W145 to BB1 T-39 | input of an unused gate |
| U6 | 74LS86 | 12 | 4A | BB1 f37 | GND | W146 to BB1 T-37 | input of an unused gate |
| U6 | 74LS86 | 13 | 4B | BB1 f36 | GND | W147 to BB1 T-36 | input of an unused gate |
| U7 | 74LS32 | 12 | 4A | BB1 f45 | GND | W149 to BB1 T-45 | input of an unused gate |
| U7 | 74LS32 | 13 | 4B | BB1 f44 | GND | W150 to BB1 T-46 | input of an unused gate |
| U8 | 74LS191 | 1 | B | BB2 e3 | GND | W075 to BB2 B-3 | fixed level |
| U8 | 74LS191 | 9 | D | BB2 f10 | GND | W077 to BB2 T-10 | fixed level |
| U8 | 74LS191 | 10 | C | BB2 f9 | GND | W078 to BB2 T-9 | fixed level |
| U8 | 74LS191 | 15 | A | BB2 f4 | GND | W079 to BB2 T-4 | fixed level |
| U9 | 74LS191 | 1 | B | BB2 e12 | GND | W080 to BB2 B-12 | fixed level |
| U9 | 74LS191 | 9 | D | BB2 f19 | GND | W082 to BB2 T-19 | fixed level |
| U9 | 74LS191 | 10 | C | BB2 f18 | GND | W083 to BB2 T-18 | fixed level |
| U9 | 74LS191 | 15 | A | BB2 f13 | GND | W084 to BB2 T-13 | fixed level |
| U14 | 74LS283 | 7 | C0 | BB3 e7 | GND | W259 to BB3 B-7 | fixed level |
| U14 | 74LS283 | 11 | B4 | BB3 f6 | GND | W261 to BB3 T-6 | fixed level |
| U14 | 74LS283 | 12 | A4 | BB3 f5 | GND | W262 to BB3 T-5 | fixed level |
| U15 | 74LS08 | 12 | 4A | BB3 f12 | GND | W264 to BB3 T-12 | input of an unused gate |
| U15 | 74LS08 | 13 | 4B | BB3 f11 | GND | W265 to BB3 T-11 | input of an unused gate |
| U16 | 74LS32 | 9 | 3A | BB3 f23 | GND | W267 to BB3 T-23 | input of an unused gate |
| U16 | 74LS32 | 10 | 3B | BB3 f22 | GND | W268 to BB3 T-22 | input of an unused gate |
| U16 | 74LS32 | 12 | 4A | BB3 f20 | GND | W269 to BB3 T-19 | input of an unused gate |
| U16 | 74LS32 | 13 | 4B | BB3 f19 | GND | W270 to BB3 T-21 | input of an unused gate |
| U17 | 74LS86 | 5 | 2B | BB3 e30 | +5V | W292 to BB3 B+30 | makes gate 2 an inverter |
| U17 | 74LS86 | 9 | 3A | BB3 f31 | GND | W272 to BB3 T-30 | input of an unused gate |
| U17 | 74LS86 | 10 | 3B | BB3 f30 | GND | W273 to BB3 T-29 | input of an unused gate |
| U17 | 74LS86 | 12 | 4A | BB3 f28 | GND | W274 to BB3 T-28 | input of an unused gate |
| U17 | 74LS86 | 13 | 4B | BB3 f27 | GND | W275 to BB3 T-25 | input of an unused gate |
| U18 | 74LS47 | 3 | LT' | BB4 e3 | +5V | W330 to BB4 B+3 | fixed level |
| U18 | 74LS47 | 5 | RBI' | BB4 e5 | +5V | W331 to BB4 B+5 | fixed level |
| U18 | 74LS47 | 6 | D | BB4 e6 | GND | W310 to BB4 B-7 | fixed level |
| U19 | 74LS47 | 3 | LT' | BB4 e21 | +5V | W333 to BB4 B+21 | fixed level |
| U19 | 74LS47 | 5 | RBI' | BB4 e23 | +5V | W334 to BB4 B+23 | fixed level |
| U19 | 74LS47 | 6 | D | BB4 e24 | GND | W312 to BB4 B-25 | fixed level |
| U20 | 74LS47 | 3 | LT' | BB4 e39 | +5V | W336 to BB4 B+39 | fixed level |
| U20 | 74LS47 | 5 | RBI' | BB4 e41 | +5V | W337 to BB4 B+41 | fixed level |
| U21 | 74LS85 | 1 | B3 | BB5 e3 | GND | W219 to BB5 B-3 | fixed level |
| U21 | 74LS85 | 2 | A&lt;Bin | BB5 e4 | GND | W220 to BB5 B-4 | fixed level |
| U21 | 74LS85 | 3 | A=Bin | BB5 e5 | +5V | W245 to BB5 B+5 | fixed level |
| U21 | 74LS85 | 4 | A&gt;Bin | BB5 e6 | GND | W221 to BB5 B-6 | fixed level |
| U21 | 74LS85 | 15 | A3 | BB5 f4 | GND | W223 to BB5 T-4 | fixed level |
| U22 | 74LS11 | 11 | 3C | BB5 f15 | +5V | W247 to BB5 T+15 | spare input of a used gate |
| U23 | 74LS11 | 9 | 3A | BB5 f25 | GND | W226 to BB5 T-25 | input of an unused gate |
| U23 | 74LS11 | 10 | 3B | BB5 f24 | GND | W227 to BB5 T-24 | input of an unused gate |
| U23 | 74LS11 | 11 | 3C | BB5 f23 | GND | W228 to BB5 T-23 | input of an unused gate |
| U24 | 74LS04 | 9 | 4A | BB5 f33 | GND | W230 to BB5 T-34 | input of an unused gate |
| U24 | 74LS04 | 11 | 5A | BB5 f31 | GND | W231 to BB5 T-30 | input of an unused gate |
| U24 | 74LS04 | 13 | 6A | BB5 f29 | GND | W232 to BB5 T-29 | input of an unused gate |

## Unused gates

| IC | Type | Gate | Inputs | Output pin (left open) |
|---|---|---|---|---|
| U2 | 74LS14 | 6 | 13 (BB1 f52) to GND | 12 (BB1 f53) |
| U6 | 74LS86 | 3 | 9 (BB1 f40) to GND, 10 (BB1 f39) to GND | 8 (BB1 f41) |
| U6 | 74LS86 | 4 | 12 (BB1 f37) to GND, 13 (BB1 f36) to GND | 11 (BB1 f38) |
| U7 | 74LS32 | 4 | 12 (BB1 f45) to GND, 13 (BB1 f44) to GND | 11 (BB1 f46) |
| U15 | 74LS08 | 4 | 12 (BB3 f12) to GND, 13 (BB3 f11) to GND | 11 (BB3 f13) |
| U16 | 74LS32 | 3 | 9 (BB3 f23) to GND, 10 (BB3 f22) to GND | 8 (BB3 f24) |
| U16 | 74LS32 | 4 | 12 (BB3 f20) to GND, 13 (BB3 f19) to GND | 11 (BB3 f21) |
| U17 | 74LS86 | 3 | 9 (BB3 f31) to GND, 10 (BB3 f30) to GND | 8 (BB3 f32) |
| U17 | 74LS86 | 4 | 12 (BB3 f28) to GND, 13 (BB3 f27) to GND | 11 (BB3 f29) |
| U23 | 74LS11 | 3 | 9 (BB5 f25) to GND, 10 (BB5 f24) to GND, 11 (BB5 f23) to GND | 8 (BB5 f26) |
| U24 | 74LS04 | 4 | 9 (BB5 f33) to GND | 8 (BB5 f34) |
| U24 | 74LS04 | 5 | 11 (BB5 f31) to GND | 10 (BB5 f32) |
| U24 | 74LS04 | 6 | 13 (BB5 f29) to GND | 12 (BB5 f30) |

## All unused outputs (leave open)

| IC | Type | Pin | Name | Hole |
|---|---|---|---|---|
| U2 | 74LS14 | 12 | 6Y | BB1 f53 |
| U3 | 74LS175 | 3 | 1Q' | BB1 e11 |
| U3 | 74LS175 | 7 | 2Q | BB1 e15 |
| U3 | 74LS175 | 11 | 3Q' | BB1 f14 |
| U3 | 74LS175 | 15 | 4Q | BB1 f10 |
| U4 | 74LS175 | 3 | 1Q' | BB1 e20 |
| U4 | 74LS175 | 7 | 2Q | BB1 e24 |
| U4 | 74LS175 | 11 | 3Q' | BB1 f23 |
| U4 | 74LS175 | 15 | 4Q | BB1 f19 |
| U6 | 74LS86 | 8 | 3Y | BB1 f41 |
| U6 | 74LS86 | 11 | 4Y | BB1 f38 |
| U7 | 74LS32 | 11 | 4Y | BB1 f46 |
| U8 | 74LS191 | 7 | QD | BB2 e9 |
| U8 | 74LS191 | 12 | MAX/MIN | BB2 f7 |
| U8 | 74LS191 | 13 | RCO' | BB2 f6 |
| U9 | 74LS191 | 7 | QD | BB2 e18 |
| U9 | 74LS191 | 12 | MAX/MIN | BB2 f16 |
| U9 | 74LS191 | 13 | RCO' | BB2 f15 |
| U14 | 74LS283 | 9 | C4 | BB3 f8 |
| U15 | 74LS08 | 11 | 4Y | BB3 f13 |
| U16 | 74LS32 | 8 | 3Y | BB3 f24 |
| U16 | 74LS32 | 11 | 4Y | BB3 f21 |
| U17 | 74LS86 | 8 | 3Y | BB3 f32 |
| U17 | 74LS86 | 11 | 4Y | BB3 f29 |
| U23 | 74LS11 | 8 | 3Y | BB5 f26 |
| U24 | 74LS04 | 8 | 4Y | BB5 f34 |
| U24 | 74LS04 | 10 | 5Y | BB5 f32 |
| U24 | 74LS04 | 12 | 6Y | BB5 f30 |

## The T_n gate

U17 (74LS86) gate 2: pin 4 = T, pin 5 = +5V. Output pin 6 at BB3 e31 is T_n.

## LED drivers

Each LED has its anode on +5V and its cathode on a resistor, so it lights when the driving output is LOW. FULL_A and FULL_B are included.

| LED | Label | Colour | Resistor | Driver IC | Signal | Output pin | Gate and inputs |
|---|---|---|---|---|---|---|---|
| LED1 | GOP | yellow | R3 | U2 74LS14 | LED_GOP | 10 (BB1 f55) | gate 5: pin 11 = GATE_OP |
| LED2 | RST | yellow | R4 | U2 74LS14 | LED_RST | 8 (BB1 f57) | gate 4: pin 9 = RST_H |
| LED3 | FULL_A | red | R6 | U10 74LS04 | LED_FULL_A | 12 (BB2 f23) | gate 6: pin 13 = FULL_A |
| LED4 | FULL_B | red | R7 | U11 74LS04 | LED_FULL_B | 12 (BB2 f34) | gate 6: pin 13 = FULL_B |
| LED5 | EMPTY_A | yellow | R40 | U24 74LS04 | LED_EMPTY_A | 2 (BB5 e29) | gate 1: pin 1 = EMPTY_A |
| LED6 | AV_A | green | R41 | U25 74LS32 | LED_AV_A | 3 (BB5 e38) | gate 1: pin 1 = FULL_A, pin 2 = EMPTY_A |
| LED7 | REC_A | green | R42 | U25 74LS32 | LED_REC_A | 8 (BB5 f42) | gate 3: pin 9 = NONE, pin 10 = REC_B |
| LED8 | NONE | red | R43 | U24 74LS04 | LED_NONE | 6 (BB5 e33) | gate 3: pin 5 = NONE |
| LED9 | EMPTY_B | yellow | R44 | U24 74LS04 | LED_EMPTY_B | 4 (BB5 e31) | gate 2: pin 3 = EMPTY_B |
| LED10 | AV_B | green | R45 | U25 74LS32 | LED_AV_B | 6 (BB5 e41) | gate 2: pin 4 = FULL_B, pin 5 = EMPTY_B |
| LED11 | REC_B | green | R46 | U25 74LS32 | LED_REC_B | 11 (BB5 f39) | gate 4: pin 12 = LT, pin 13 = EQ |

## 74LS47 LT', RBI' and BI'/RBO'

| IC | Pin | Name | Hole | Connection |
|---|---|---|---|---|
| U18 | 3 | LT' | BB4 e3 | tied to +5V by wire W330 (BB4 B+3) |
| U18 | 4 | BI'/RBO' | BB4 e4 | R37 (2k2) from BB4 a4 to BB4 B+7 (+5V); no other connection |
| U18 | 5 | RBI' | BB4 e5 | tied to +5V by wire W331 (BB4 B+5) |
| U19 | 3 | LT' | BB4 e21 | tied to +5V by wire W333 (BB4 B+21) |
| U19 | 4 | BI'/RBO' | BB4 e22 | R38 (2k2) from BB4 a22 to BB4 B+25 (+5V); no other connection |
| U19 | 5 | RBI' | BB4 e23 | tied to +5V by wire W334 (BB4 B+23) |
| U20 | 3 | LT' | BB4 e39 | tied to +5V by wire W336 (BB4 B+39) |
| U20 | 4 | BI'/RBO' | BB4 e40 | R39 (2k2) from BB4 a40 to BB4 B+43 (+5V); no other connection |
| U20 | 5 | RBI' | BB4 e41 | tied to +5V by wire W337 (BB4 B+41) |

## Transistor

### Q1 2N3904

Place it with the flat face towards row a, left to right E, B, C.

| Pin | Leg | Hole | Net |
|---|---|---|---|
| 1 | E | BB4 h49 | GND |
| 2 | B | BB4 h50 | QB1 |
| 3 | C | BB4 h51 | QC1 |
