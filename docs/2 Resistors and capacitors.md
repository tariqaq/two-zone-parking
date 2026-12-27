# Resistors and capacitors

## Segment resistors (23)

"Decoder pin" is the output that drives the resistor. For the TENS digit it is the transistor collector.

| Id | Value | Decoder pin | Decoder hole | Resistor from | Resistor to | Display pin | Display hole |
|---|---|---|---|---|---|---|---|
| R13 | 470 | U18 pin 13 (a) | BB4 f4 | BB4 h4 | BB4 h11 | DS1 Zone A pin 7 (a) | BB4 h16 |
| R14 | 470 | U18 pin 12 (b) | BB4 f5 | BB4 j12 | BB4 j17 | DS1 Zone A pin 6 (b) | BB4 h17 |
| R15 | 470 | U18 pin 11 (c) | BB4 f6 | BB4 a12 | BB4 a16 | DS1 Zone A pin 4 (c) | BB4 d16 |
| R16 | 470 | U18 pin 10 (d) | BB4 f7 | BB4 b10 | BB4 b14 | DS1 Zone A pin 2 (d) | BB4 d14 |
| R17 | 470 | U18 pin 9 (e) | BB4 f8 | BB4 c9 | BB4 c13 | DS1 Zone A pin 1 (e) | BB4 d13 |
| R18 | 470 | U18 pin 15 (f) | BB4 f2 | BB4 j2 | BB4 j9 | DS1 Zone A pin 9 (f) | BB4 h14 |
| R19 | 470 | U18 pin 14 (g) | BB4 f3 | BB4 i3 | BB4 i10 | DS1 Zone A pin 10 (g) | BB4 h13 |
| R20 | 470 | U19 pin 13 (a) | BB4 f22 | BB4 h22 | BB4 h29 | DS2 Zone B pin 7 (a) | BB4 h34 |
| R21 | 470 | U19 pin 12 (b) | BB4 f23 | BB4 j30 | BB4 j35 | DS2 Zone B pin 6 (b) | BB4 h35 |
| R22 | 470 | U19 pin 11 (c) | BB4 f24 | BB4 a30 | BB4 a34 | DS2 Zone B pin 4 (c) | BB4 d34 |
| R23 | 470 | U19 pin 10 (d) | BB4 f25 | BB4 b28 | BB4 b32 | DS2 Zone B pin 2 (d) | BB4 d32 |
| R24 | 470 | U19 pin 9 (e) | BB4 f26 | BB4 c27 | BB4 c31 | DS2 Zone B pin 1 (e) | BB4 d31 |
| R25 | 470 | U19 pin 15 (f) | BB4 f20 | BB4 j20 | BB4 j27 | DS2 Zone B pin 9 (f) | BB4 h32 |
| R26 | 470 | U19 pin 14 (g) | BB4 f21 | BB4 i21 | BB4 i28 | DS2 Zone B pin 10 (g) | BB4 h31 |
| R27 | 470 | U20 pin 13 (a) | BB4 f40 | BB4 c47 | BB4 c51 | DS4 ONES pin 7 (a) | BB4 h62 |
| R28 | 470 | U20 pin 12 (b) | BB4 f41 | BB4 g41 | BB4 g45 | DS4 ONES pin 6 (b) | BB4 h63 |
| R29 | 470 | U20 pin 11 (c) | BB4 f42 | BB4 h42 | BB4 h46 | DS4 ONES pin 4 (c) | BB4 d62 |
| R30 | 470 | U20 pin 10 (d) | BB4 f43 | BB4 i43 | BB4 i47 | DS4 ONES pin 2 (d) | BB4 d60 |
| R31 | 470 | U20 pin 9 (e) | BB4 f44 | BB4 j44 | BB4 j48 | DS4 ONES pin 1 (e) | BB4 d59 |
| R32 | 470 | U20 pin 15 (f) | BB4 f38 | BB4 a45 | BB4 a49 | DS4 ONES pin 9 (f) | BB4 h60 |
| R33 | 470 | U20 pin 14 (g) | BB4 f39 | BB4 b46 | BB4 b50 | DS4 ONES pin 10 (g) | BB4 h59 |
| R35 | 470 | Q1 pin 3 (C) | BB4 h51 | BB4 j51 | BB4 j57 | DS3 TENS pin 6 (b) | BB4 h57 |
| R36 | 470 | Q1 pin 3 (C) | BB4 h51 | BB4 a52 | BB4 a56 | DS3 TENS pin 4 (c) | BB4 d56 |

## Other resistors

| Id | Value | From hole | To hole | Purpose |
|---|---|---|---|---|
| R1 | 10k | BB1 T+4 | BB1 j4 | NE555 RA |
| R2 | 68k | BB1 h4 | BB1 h8 | NE555 RB |
| R3 | 470 | BB1 i55 | BB1 i59 | GOP LED |
| R4 | 470 | BB1 g57 | BB1 e60 | RST LED |
| R5 | 470 | BB1 a63 | BB1 B-61 | MRST pull-down |
| R6 | 470 | BB2 j23 | BB2 j29 | FULL_A LED |
| R7 | 470 | BB2 j34 | BB2 j40 | FULL_B LED |
| R8 | 1k | BB3 a36 | BB3 B-36 | A_IN pull-down |
| R9 | 1k | BB3 a40 | BB3 B-40 | A_OUT pull-down |
| R10 | 1k | BB3 a44 | BB3 B-45 | B_IN pull-down |
| R11 | 1k | BB3 a48 | BB3 B-48 | B_OUT pull-down |
| R12 | 2k2 | BB3 a12 | BB3 B+15 | pull-up on T |
| R34 | 3k3 | BB4 e48 | BB4 g50 | 2N3904 base |
| R37 | 2k2 | BB4 a4 | BB4 B+7 | 74LS47 BI'/RBO' pull-up |
| R38 | 2k2 | BB4 a22 | BB4 B+25 | 74LS47 BI'/RBO' pull-up |
| R39 | 2k2 | BB4 a40 | BB4 B+43 | 74LS47 BI'/RBO' pull-up |
| R40 | 470 | BB5 j44 | BB5 j48 | EMPTY_A LED |
| R41 | 470 | BB5 i47 | BB5 i51 | AV_A LED |
| R42 | 470 | BB5 j50 | BB5 j54 | REC_A LED |
| R43 | 470 | BB5 i53 | BB5 i57 | NONE LED |
| R44 | 470 | BB5 a44 | BB5 a48 | EMPTY_B LED |
| R45 | 470 | BB5 b47 | BB5 b51 | AV_B LED |
| R46 | 470 | BB5 a50 | BB5 a54 | REC_B LED |

## Capacitors

| Id | Value | From hole | To hole | Purpose |
|---|---|---|---|---|
| C1 | 0.1 uF | BB1 j3 | BB1 T-3 | bypass for U1 |
| C2 | 0.1 uF | BB1 j51 | BB1 T-51 | bypass for U2 |
| C3 | 0.1 uF | BB1 j9 | BB1 T-9 | bypass for U3 |
| C4 | 0.1 uF | BB1 j18 | BB1 T-18 | bypass for U4 |
| C5 | 0.1 uF | BB1 j27 | BB1 T-27 | bypass for U5 |
| C6 | 0.1 uF | BB1 j35 | BB1 T-35 | bypass for U6 |
| C7 | 0.1 uF | BB1 j43 | BB1 T-43 | bypass for U7 |
| C8 | 0.1 uF | BB2 j3 | BB2 T-3 | bypass for U8 |
| C9 | 0.1 uF | BB2 j12 | BB2 T-12 | bypass for U9 |
| C10 | 0.1 uF | BB2 j21 | BB2 T-21 | bypass for U10 |
| C11 | 0.1 uF | BB2 j32 | BB2 T-33 | bypass for U11 |
| C12 | 0.1 uF | BB2 j43 | BB2 T-43 | bypass for U12 |
| C13 | 0.1 uF | BB2 j51 | BB2 T-51 | bypass for U13 |
| C14 | 0.1 uF | BB3 j1 | BB3 T-3 | bypass for U14 |
| C15 | 0.1 uF | BB3 j10 | BB3 T-10 | bypass for U15 |
| C16 | 0.1 uF | BB3 j18 | BB3 T-18 | bypass for U16 |
| C17 | 0.1 uF | BB3 j26 | BB3 T-27 | bypass for U17 |
| C18 | 0.1 uF | BB4 j1 | BB4 T-3 | bypass for U18 |
| C19 | 0.1 uF | BB4 j19 | BB4 T-19 | bypass for U19 |
| C20 | 0.1 uF | BB4 j37 | BB4 T-37 | bypass for U20 |
| C21 | 0.1 uF | BB5 j3 | BB5 T-3 | bypass for U21 |
| C22 | 0.1 uF | BB5 j12 | BB5 T-12 | bypass for U22 |
| C23 | 0.1 uF | BB5 j20 | BB5 T-21 | bypass for U23 |
| C24 | 0.1 uF | BB5 j28 | BB5 T-28 | bypass for U24 |
| C25 | 0.1 uF | BB5 j36 | BB5 T-36 | bypass for U25 |
| C26 | 0.1 uF film | BB1 j8 | BB1 T-7 | NE555 timing |
| C27 | 10 nF | BB1 j6 | BB1 T-6 | NE555 pin 5 |
| C29 | 0.22 uF | BB3 c57 | BB3 c58 | 7805 input |
| C30 | 0.1 uF | BB3 b59 | BB3 b58 | 7805 output |

## Electrolytic capacitors

These have polarity. "From hole" takes the + leg, "To hole" takes the - leg.

| Id | Value | From hole | To hole | Purpose |
|---|---|---|---|---|
| C28 | 100 uF | BB3 c53 | BB3 c51 | 7805 input |
| C31 | 100 uF | BB3 B+55 | BB3 B-55 | 7805 output |
| C32 | 10 uF | BB1 T+13 | BB1 T-13 | BB1 supply |
| C33 | 10 uF | BB2 T+59 | BB2 T-59 | BB2 supply |
| C34 | 10 uF | BB3 T+49 | BB3 T-49 | BB3 supply |
| C35 | 10 uF | BB4 T+9 | BB4 T-9 | BB4 supply |
| C36 | 10 uF | BB5 T+61 | BB5 T-61 | BB5 supply |
