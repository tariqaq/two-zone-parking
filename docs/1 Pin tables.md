# Pin tables

Every pin, in number order. Hole names: board, then row and column. T+, T-, B+, B- are the power rails.

## BB1 - Sub 1: inputs, clock, reset

### U1 NE555 (BB1, columns 3-6)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | GND | BB1 e3 | GND | GND rail (BB1 B-3) by wire W137 |
| 2 | TRIG | BB1 e4 | TC | U1 pin 6 (BB1 f5), R2 pin 2 (BB1 h8), C26 pin 1 (BB1 j8) |
| 3 | OUT | BB1 e5 | SYS_CLK | U2 pin 1 (BB1 e51) |
| 4 | RESET | BB1 e6 | +5V | +5V rail (BB1 B+6) by wire W163 |
| 5 | CONT | BB1 f6 | CV | C27 pin 1 (BB1 j6) |
| 6 | THRES | BB1 f5 | TC | U1 pin 2 (BB1 e4), R2 pin 2 (BB1 h8), C26 pin 1 (BB1 j8) |
| 7 | DISCH | BB1 f4 | DIS | R1 pin 2 (BB1 j4), R2 pin 1 (BB1 h4) |
| 8 | +5V | BB1 f3 | +5V | +5V rail (BB1 T+3) by wire W164 |

### U2 74LS14 (BB1, columns 51-57)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB1 e51 | SYS_CLK | U1 pin 3 (BB1 e5) |
| 2 | 1Y | BB1 e52 | SYS_n | U3 pin 9 (BB1 f16), U4 pin 9 (BB1 f25), U8 pin 14 (BB2 f5), U9 pin 14 (BB2 f14) |
| 3 | 2A | BB1 e53 | MRST | SW1 pin 3 (BB1 f63), SW1 pin 4 (BB1 e63), R5 pin 1 (BB1 a63) |
| 4 | 2Y | BB1 e54 | RST_n | U2 pin 5 (BB1 e55), U8 pin 11 (BB2 f8), U9 pin 11 (BB2 f17) |
| 5 | 3A | BB1 e55 | RST_n | U2 pin 4 (BB1 e54), U8 pin 11 (BB2 f8), U9 pin 11 (BB2 f17) |
| 6 | 3Y | BB1 e56 | RST_H | U2 pin 9 (BB1 f56) |
| 7 | GND | BB1 e57 | GND | GND rail (BB1 B-57) by wire W138 |
| 8 | 4Y | BB1 f57 | LED_RST | R4 pin 1 (BB1 g57) |
| 9 | 4A | BB1 f56 | RST_H | U2 pin 6 (BB1 e56) |
| 10 | 5Y | BB1 f55 | LED_GOP | R3 pin 1 (BB1 i55) |
| 11 | 5A | BB1 f54 | GATE_OP | U7 pin 8 (BB1 f49) |
| 12 | 6Y | BB1 f53 | none | not connected (unused output) |
| 13 | 6A | BB1 f52 | GND | GND rail (BB1 T-52) by wire W139; spare input, tied |
| 14 | +5V | BB1 f51 | +5V | +5V rail (BB1 T+51) by wire W165 |

### U3 74LS175 (BB1, columns 9-16)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | CLR' | BB1 e9 | +5V | +5V rail (BB1 B+9) by wire W166 |
| 2 | 1Q | BB1 e10 | A_I1 | U3 pin 5 (BB1 e13), U5 pin 1 (BB1 e27), U7 pin 1 (BB1 e43) |
| 3 | 1Q' | BB1 e11 | none | not connected (unused output) |
| 4 | 1D | BB1 e12 | A_IN | SW2 pin 3 (BB3 f36), SW2 pin 4 (BB3 e36), R8 pin 1 (BB3 a36) |
| 5 | 2D | BB1 e13 | A_I1 | U3 pin 2 (BB1 e10), U5 pin 1 (BB1 e27), U7 pin 1 (BB1 e43) |
| 6 | 2Q' | BB1 e14 | A_I2n | U5 pin 2 (BB1 e28) |
| 7 | 2Q | BB1 e15 | none | not connected (unused output) |
| 8 | GND | BB1 e16 | GND | GND rail (BB1 B-16) by wire W140 |
| 9 | CLK | BB1 f16 | SYS_n | U2 pin 2 (BB1 e52), U4 pin 9 (BB1 f25), U8 pin 14 (BB2 f5), U9 pin 14 (BB2 f14) |
| 10 | 3Q | BB1 f15 | A_O1 | U3 pin 13 (BB1 f12), U5 pin 4 (BB1 e30), U7 pin 2 (BB1 e44) |
| 11 | 3Q' | BB1 f14 | none | not connected (unused output) |
| 12 | 3D | BB1 f13 | A_OUT | SW3 pin 3 (BB3 f40), SW3 pin 4 (BB3 e40), R9 pin 1 (BB3 a40) |
| 13 | 4D | BB1 f12 | A_O1 | U3 pin 10 (BB1 f15), U5 pin 4 (BB1 e30), U7 pin 2 (BB1 e44) |
| 14 | 4Q' | BB1 f11 | A_O2n | U5 pin 5 (BB1 e31) |
| 15 | 4Q | BB1 f10 | none | not connected (unused output) |
| 16 | +5V | BB1 f9 | +5V | +5V rail (BB1 T+9) by wire W167 |

### U4 74LS175 (BB1, columns 18-25)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | CLR' | BB1 e18 | +5V | +5V rail (BB1 B+18) by wire W168 |
| 2 | 1Q | BB1 e19 | B_I1 | U4 pin 5 (BB1 e22), U5 pin 9 (BB1 f32), U7 pin 4 (BB1 e46) |
| 3 | 1Q' | BB1 e20 | none | not connected (unused output) |
| 4 | 1D | BB1 e21 | B_IN | SW4 pin 3 (BB3 f44), SW4 pin 4 (BB3 e44), R10 pin 1 (BB3 a44) |
| 5 | 2D | BB1 e22 | B_I1 | U4 pin 2 (BB1 e19), U5 pin 9 (BB1 f32), U7 pin 4 (BB1 e46) |
| 6 | 2Q' | BB1 e23 | B_I2n | U5 pin 10 (BB1 f31) |
| 7 | 2Q | BB1 e24 | none | not connected (unused output) |
| 8 | GND | BB1 e25 | GND | GND rail (BB1 B-25) by wire W141 |
| 9 | CLK | BB1 f25 | SYS_n | U2 pin 2 (BB1 e52), U3 pin 9 (BB1 f16), U8 pin 14 (BB2 f5), U9 pin 14 (BB2 f14) |
| 10 | 3Q | BB1 f24 | B_O1 | U4 pin 13 (BB1 f21), U5 pin 12 (BB1 f29), U7 pin 5 (BB1 e47) |
| 11 | 3Q' | BB1 f23 | none | not connected (unused output) |
| 12 | 3D | BB1 f22 | B_OUT | SW5 pin 3 (BB3 f48), SW5 pin 4 (BB3 e48), R11 pin 1 (BB3 a48) |
| 13 | 4D | BB1 f21 | B_O1 | U4 pin 10 (BB1 f24), U5 pin 12 (BB1 f29), U7 pin 5 (BB1 e47) |
| 14 | 4Q' | BB1 f20 | B_O2n | U5 pin 13 (BB1 f28) |
| 15 | 4Q | BB1 f19 | none | not connected (unused output) |
| 16 | +5V | BB1 f18 | +5V | +5V rail (BB1 T+18) by wire W169 |

### U5 74LS08 (BB1, columns 27-33)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB1 e27 | A_I1 | U3 pin 2 (BB1 e10), U3 pin 5 (BB1 e13), U7 pin 1 (BB1 e43) |
| 2 | 1B | BB1 e28 | A_I2n | U3 pin 6 (BB1 e14) |
| 3 | 1Y | BB1 e29 | UP_A | U6 pin 1 (BB1 e35), U10 pin 9 (BB2 f26), U12 pin 1 (BB2 e43) |
| 4 | 2A | BB1 e30 | A_O1 | U3 pin 10 (BB1 f15), U3 pin 13 (BB1 f12), U7 pin 2 (BB1 e44) |
| 5 | 2B | BB1 e31 | A_O2n | U3 pin 14 (BB1 f11) |
| 6 | 2Y | BB1 e32 | POUT_A | U6 pin 2 (BB1 e36) |
| 7 | GND | BB1 e33 | GND | GND rail (BB1 B-34) by wire W142 |
| 8 | 3Y | BB1 f33 | UP_B | U6 pin 4 (BB1 e38), U11 pin 9 (BB2 f37), U12 pin 9 (BB2 f48) |
| 9 | 3A | BB1 f32 | B_I1 | U4 pin 2 (BB1 e19), U4 pin 5 (BB1 e22), U7 pin 4 (BB1 e46) |
| 10 | 3B | BB1 f31 | B_I2n | U4 pin 6 (BB1 e23) |
| 11 | 4Y | BB1 f30 | POUT_B | U6 pin 5 (BB1 e39) |
| 12 | 4A | BB1 f29 | B_O1 | U4 pin 10 (BB1 f24), U4 pin 13 (BB1 f21), U7 pin 5 (BB1 e47) |
| 13 | 4B | BB1 f28 | B_O2n | U4 pin 14 (BB1 f20) |
| 14 | +5V | BB1 f27 | +5V | +5V rail (BB1 T+27) by wire W170 |

### U6 74LS86 (BB1, columns 35-41)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB1 e35 | UP_A | U5 pin 3 (BB1 e29), U10 pin 9 (BB2 f26), U12 pin 1 (BB2 e43) |
| 2 | 1B | BB1 e36 | POUT_A | U5 pin 6 (BB1 e32) |
| 3 | 1Y | BB1 e37 | XOR_A | U10 pin 11 (BB2 f24) |
| 4 | 2A | BB1 e38 | UP_B | U5 pin 8 (BB1 f33), U11 pin 9 (BB2 f37), U12 pin 9 (BB2 f48) |
| 5 | 2B | BB1 e39 | POUT_B | U5 pin 11 (BB1 f30) |
| 6 | 2Y | BB1 e40 | XOR_B | U11 pin 11 (BB2 f35) |
| 7 | GND | BB1 e41 | GND | GND rail (BB1 B-41) by wire W143 |
| 8 | 3Y | BB1 f41 | none | not connected (unused output) |
| 9 | 3A | BB1 f40 | GND | GND rail (BB1 T-40) by wire W144; spare input, tied |
| 10 | 3B | BB1 f39 | GND | GND rail (BB1 T-39) by wire W145; spare input, tied |
| 11 | 4Y | BB1 f38 | none | not connected (unused output) |
| 12 | 4A | BB1 f37 | GND | GND rail (BB1 T-37) by wire W146; spare input, tied |
| 13 | 4B | BB1 f36 | GND | GND rail (BB1 T-36) by wire W147; spare input, tied |
| 14 | +5V | BB1 f35 | +5V | +5V rail (BB1 T+34) by wire W171 |

### U7 74LS32 (BB1, columns 43-49)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB1 e43 | A_I1 | U3 pin 2 (BB1 e10), U3 pin 5 (BB1 e13), U5 pin 1 (BB1 e27) |
| 2 | 1B | BB1 e44 | A_O1 | U3 pin 10 (BB1 f15), U3 pin 13 (BB1 f12), U5 pin 4 (BB1 e30) |
| 3 | 1Y | BB1 e45 | OR_A | U7 pin 9 (BB1 f48) |
| 4 | 2A | BB1 e46 | B_I1 | U4 pin 2 (BB1 e19), U4 pin 5 (BB1 e22), U5 pin 9 (BB1 f32) |
| 5 | 2B | BB1 e47 | B_O1 | U4 pin 10 (BB1 f24), U4 pin 13 (BB1 f21), U5 pin 12 (BB1 f29) |
| 6 | 2Y | BB1 e48 | OR_B | U7 pin 10 (BB1 f47) |
| 7 | GND | BB1 e49 | GND | GND rail (BB1 B-49) by wire W148 |
| 8 | 3Y | BB1 f49 | GATE_OP | U2 pin 11 (BB1 f54) |
| 9 | 3A | BB1 f48 | OR_A | U7 pin 3 (BB1 e45) |
| 10 | 3B | BB1 f47 | OR_B | U7 pin 6 (BB1 e48) |
| 11 | 4Y | BB1 f46 | none | not connected (unused output) |
| 12 | 4A | BB1 f45 | GND | GND rail (BB1 T-45) by wire W149; spare input, tied |
| 13 | 4B | BB1 f44 | GND | GND rail (BB1 T-46) by wire W150; spare input, tied |
| 14 | +5V | BB1 f43 | +5V | +5V rail (BB1 T+42) by wire W172 |

## BB2 - Sub 2: counters

### U8 74LS191 (BB2, columns 3-10)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | B | BB2 e3 | GND | GND rail (BB2 B-3) by wire W075 |
| 2 | QB | BB2 e4 | A1 | U10 pin 3 (BB2 e23), U18 pin 1 (BB4 e1), U21 pin 12 (BB5 f7), U22 pin 2 (BB5 e13) |
| 3 | QA | BB2 e5 | A0 | U10 pin 1 (BB2 e21), U18 pin 7 (BB4 e7), U21 pin 10 (BB5 f9), U22 pin 1 (BB5 e12) |
| 4 | CTEN' | BB2 e6 | CTEN_A | U13 pin 6 (BB2 e56) |
| 5 | D/U' | BB2 e7 | DN_A | U10 pin 8 (BB2 f27), U12 pin 4 (BB2 e46) |
| 6 | QC | BB2 e8 | A2 | U10 pin 5 (BB2 e25), U18 pin 2 (BB4 e2), U21 pin 13 (BB5 f6), U22 pin 13 (BB5 f13) |
| 7 | QD | BB2 e9 | none | not connected (unused output) |
| 8 | GND | BB2 e10 | GND | GND rail (BB2 B-10) by wire W076 |
| 9 | D | BB2 f10 | GND | GND rail (BB2 T-10) by wire W077 |
| 10 | C | BB2 f9 | GND | GND rail (BB2 T-9) by wire W078 |
| 11 | LOAD' | BB2 f8 | RST_n | U2 pin 4 (BB1 e54), U2 pin 5 (BB1 e55), U9 pin 11 (BB2 f17) |
| 12 | MAX/MIN | BB2 f7 | none | not connected (unused output) |
| 13 | RCO' | BB2 f6 | none | not connected (unused output) |
| 14 | CLK | BB2 f5 | SYS_n | U2 pin 2 (BB1 e52), U3 pin 9 (BB1 f16), U4 pin 9 (BB1 f25), U9 pin 14 (BB2 f14) |
| 15 | A | BB2 f4 | GND | GND rail (BB2 T-4) by wire W079 |
| 16 | +5V | BB2 f3 | +5V | +5V rail (BB2 T+3) by wire W100 |

### U9 74LS191 (BB2, columns 12-19)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | B | BB2 e12 | GND | GND rail (BB2 B-12) by wire W080 |
| 2 | QB | BB2 e13 | B1 | U11 pin 3 (BB2 e34), U19 pin 1 (BB4 e19), U21 pin 11 (BB5 f8), U23 pin 2 (BB5 e21) |
| 3 | QA | BB2 e14 | B0 | U11 pin 1 (BB2 e32), U19 pin 7 (BB4 e25), U21 pin 9 (BB5 f10), U23 pin 1 (BB5 e20) |
| 4 | CTEN' | BB2 e15 | CTEN_B | U13 pin 11 (BB2 f54) |
| 5 | D/U' | BB2 e16 | DN_B | U11 pin 8 (BB2 f38), U12 pin 12 (BB2 f45) |
| 6 | QC | BB2 e17 | B2 | U11 pin 5 (BB2 e36), U19 pin 2 (BB4 e20), U21 pin 14 (BB5 f5), U23 pin 13 (BB5 f21) |
| 7 | QD | BB2 e18 | none | not connected (unused output) |
| 8 | GND | BB2 e19 | GND | GND rail (BB2 B-19) by wire W081 |
| 9 | D | BB2 f19 | GND | GND rail (BB2 T-19) by wire W082 |
| 10 | C | BB2 f18 | GND | GND rail (BB2 T-18) by wire W083 |
| 11 | LOAD' | BB2 f17 | RST_n | U2 pin 4 (BB1 e54), U2 pin 5 (BB1 e55), U8 pin 11 (BB2 f8) |
| 12 | MAX/MIN | BB2 f16 | none | not connected (unused output) |
| 13 | RCO' | BB2 f15 | none | not connected (unused output) |
| 14 | CLK | BB2 f14 | SYS_n | U2 pin 2 (BB1 e52), U3 pin 9 (BB1 f16), U4 pin 9 (BB1 f25), U8 pin 14 (BB2 f5) |
| 15 | A | BB2 f13 | GND | GND rail (BB2 T-13) by wire W084 |
| 16 | +5V | BB2 f12 | +5V | +5V rail (BB2 T+12) by wire W101 |

### U10 74LS04 (BB2, columns 21-27)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB2 e21 | A0 | U8 pin 3 (BB2 e5), U18 pin 7 (BB4 e7), U21 pin 10 (BB5 f9), U22 pin 1 (BB5 e12) |
| 2 | 1Y | BB2 e22 | A0' | U14 pin 5 (BB3 e5), U22 pin 3 (BB5 e14) |
| 3 | 2A | BB2 e23 | A1 | U8 pin 2 (BB2 e4), U18 pin 1 (BB4 e1), U21 pin 12 (BB5 f7), U22 pin 2 (BB5 e13) |
| 4 | 2Y | BB2 e24 | A1' | U14 pin 3 (BB3 e3), U22 pin 4 (BB5 e15) |
| 5 | 3A | BB2 e25 | A2 | U8 pin 6 (BB2 e8), U18 pin 2 (BB4 e2), U21 pin 13 (BB5 f6), U22 pin 13 (BB5 f13) |
| 6 | 3Y | BB2 e26 | A2' | U14 pin 14 (BB3 f3), U22 pin 5 (BB5 e16) |
| 7 | GND | BB2 e27 | GND | GND rail (BB2 B-27) by wire W085 |
| 8 | 4Y | BB2 f27 | DN_A | U8 pin 5 (BB2 e7), U12 pin 4 (BB2 e46) |
| 9 | 4A | BB2 f26 | UP_A | U5 pin 3 (BB1 e29), U6 pin 1 (BB1 e35), U12 pin 1 (BB2 e43) |
| 10 | 5Y | BB2 f25 | XORn_A | U13 pin 4 (BB2 e54) |
| 11 | 5A | BB2 f24 | XOR_A | U6 pin 3 (BB1 e37) |
| 12 | 6Y | BB2 f23 | LED_FULL_A | R6 pin 1 (BB2 j23) |
| 13 | 6A | BB2 f22 | FULL_A | U12 pin 2 (BB2 e44), U22 pin 9 (BB5 f17), U22 pin 12 (BB5 f14), U25 pin 1 (BB5 e36) |
| 14 | +5V | BB2 f21 | +5V | +5V rail (BB2 T+21) by wire W102 |

### U11 74LS04 (BB2, columns 32-38)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB2 e32 | B0 | U9 pin 3 (BB2 e14), U19 pin 7 (BB4 e25), U21 pin 9 (BB5 f10), U23 pin 1 (BB5 e20) |
| 2 | 1Y | BB2 e33 | B0' | U14 pin 6 (BB3 e6), U23 pin 3 (BB5 e22) |
| 3 | 2A | BB2 e34 | B1 | U9 pin 2 (BB2 e13), U19 pin 1 (BB4 e19), U21 pin 11 (BB5 f8), U23 pin 2 (BB5 e21) |
| 4 | 2Y | BB2 e35 | B1' | U14 pin 2 (BB3 e2), U23 pin 4 (BB5 e23) |
| 5 | 3A | BB2 e36 | B2 | U9 pin 6 (BB2 e17), U19 pin 2 (BB4 e20), U21 pin 14 (BB5 f5), U23 pin 13 (BB5 f21) |
| 6 | 3Y | BB2 e37 | B2' | U14 pin 15 (BB3 f2), U23 pin 5 (BB5 e24) |
| 7 | GND | BB2 e38 | GND | GND rail (BB2 B-37) by wire W086 |
| 8 | 4Y | BB2 f38 | DN_B | U9 pin 5 (BB2 e16), U12 pin 12 (BB2 f45) |
| 9 | 4A | BB2 f37 | UP_B | U5 pin 8 (BB1 f33), U6 pin 4 (BB1 e38), U12 pin 9 (BB2 f48) |
| 10 | 5Y | BB2 f36 | XORn_B | U13 pin 12 (BB2 f53) |
| 11 | 5A | BB2 f35 | XOR_B | U6 pin 6 (BB1 e40) |
| 12 | 6Y | BB2 f34 | LED_FULL_B | R7 pin 1 (BB2 j34) |
| 13 | 6A | BB2 f33 | FULL_B | U12 pin 10 (BB2 f47), U22 pin 10 (BB5 f16), U23 pin 12 (BB5 f22), U25 pin 4 (BB5 e39) |
| 14 | +5V | BB2 f32 | +5V | +5V rail (BB2 T+30) by wire W103 |

### U12 74LS08 (BB2, columns 43-49)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB2 e43 | UP_A | U5 pin 3 (BB1 e29), U6 pin 1 (BB1 e35), U10 pin 9 (BB2 f26) |
| 2 | 1B | BB2 e44 | FULL_A | U10 pin 13 (BB2 f22), U22 pin 9 (BB5 f17), U22 pin 12 (BB5 f14), U25 pin 1 (BB5 e36) |
| 3 | 1Y | BB2 e45 | CUP_A | U13 pin 1 (BB2 e51) |
| 4 | 2A | BB2 e46 | DN_A | U8 pin 5 (BB2 e7), U10 pin 8 (BB2 f27) |
| 5 | 2B | BB2 e47 | EMPTY_A | U22 pin 6 (BB5 e17), U24 pin 1 (BB5 e28), U25 pin 2 (BB5 e37) |
| 6 | 2Y | BB2 e48 | CDN_A | U13 pin 2 (BB2 e52) |
| 7 | GND | BB2 e49 | GND | GND rail (BB2 B-49) by wire W087 |
| 8 | 3Y | BB2 f49 | CUP_B | U13 pin 9 (BB2 f56) |
| 9 | 3A | BB2 f48 | UP_B | U5 pin 8 (BB1 f33), U6 pin 4 (BB1 e38), U11 pin 9 (BB2 f37) |
| 10 | 3B | BB2 f47 | FULL_B | U11 pin 13 (BB2 f33), U22 pin 10 (BB5 f16), U23 pin 12 (BB5 f22), U25 pin 4 (BB5 e39) |
| 11 | 4Y | BB2 f46 | CDN_B | U13 pin 10 (BB2 f55) |
| 12 | 4A | BB2 f45 | DN_B | U9 pin 5 (BB2 e16), U11 pin 8 (BB2 f38) |
| 13 | 4B | BB2 f44 | EMPTY_B | U23 pin 6 (BB5 e25), U24 pin 3 (BB5 e30), U25 pin 5 (BB5 e40) |
| 14 | +5V | BB2 f43 | +5V | +5V rail (BB2 T+43) by wire W104 |

### U13 74LS32 (BB2, columns 51-57)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB2 e51 | CUP_A | U12 pin 3 (BB2 e45) |
| 2 | 1B | BB2 e52 | CDN_A | U12 pin 6 (BB2 e48) |
| 3 | 1Y | BB2 e53 | CLAMP_A | U13 pin 5 (BB2 e55) |
| 4 | 2A | BB2 e54 | XORn_A | U10 pin 10 (BB2 f25) |
| 5 | 2B | BB2 e55 | CLAMP_A | U13 pin 3 (BB2 e53) |
| 6 | 2Y | BB2 e56 | CTEN_A | U8 pin 4 (BB2 e6) |
| 7 | GND | BB2 e57 | GND | GND rail (BB2 B-57) by wire W088 |
| 8 | 3Y | BB2 f57 | CLAMP_B | U13 pin 13 (BB2 f52) |
| 9 | 3A | BB2 f56 | CUP_B | U12 pin 8 (BB2 f49) |
| 10 | 3B | BB2 f55 | CDN_B | U12 pin 11 (BB2 f46) |
| 11 | 4Y | BB2 f54 | CTEN_B | U9 pin 4 (BB2 e15) |
| 12 | 4A | BB2 f53 | XORn_B | U11 pin 10 (BB2 f36) |
| 13 | 4B | BB2 f52 | CLAMP_B | U13 pin 8 (BB2 f57) |
| 14 | +5V | BB2 f51 | +5V | +5V rail (BB2 T+51) by wire W105 |

## BB3 - Sub 3: adder, power supply, car buttons

### U14 74LS283 (BB3, columns 1-8)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | S2 | BB3 e1 | S1 | U16 pin 1 (BB3 e18), U16 pin 4 (BB3 e21), U17 pin 1 (BB3 e26) |
| 2 | B2 | BB3 e2 | B1' | U11 pin 4 (BB2 e35), U23 pin 4 (BB5 e23) |
| 3 | A2 | BB3 e3 | A1' | U10 pin 4 (BB2 e24), U22 pin 4 (BB5 e15) |
| 4 | S1 | BB3 e4 | S0 | U20 pin 7 (BB4 e43) |
| 5 | A1 | BB3 e5 | A0' | U10 pin 2 (BB2 e22), U22 pin 3 (BB5 e14) |
| 6 | B1 | BB3 e6 | B0' | U11 pin 2 (BB2 e33), U23 pin 3 (BB5 e22) |
| 7 | C0 | BB3 e7 | GND | GND rail (BB3 B-7) by wire W259 |
| 8 | GND | BB3 e8 | GND | GND rail (BB3 B-9) by wire W260 |
| 9 | C4 | BB3 f8 | none | not connected (unused output) |
| 10 | S4 | BB3 f7 | S3 | U15 pin 1 (BB3 e10), U15 pin 9 (BB3 f15) |
| 11 | B4 | BB3 f6 | GND | GND rail (BB3 T-6) by wire W261 |
| 12 | A4 | BB3 f5 | GND | GND rail (BB3 T-5) by wire W262 |
| 13 | S3 | BB3 f4 | S2 | U15 pin 4 (BB3 e13), U16 pin 2 (BB3 e19) |
| 14 | A3 | BB3 f3 | A2' | U10 pin 6 (BB2 e26), U22 pin 5 (BB5 e16) |
| 15 | B3 | BB3 f2 | B2' | U11 pin 6 (BB2 e37), U23 pin 5 (BB5 e24) |
| 16 | +5V | BB3 f1 | +5V | +5V rail (BB3 T+3) by wire W289 |

### U15 74LS08 (BB3, columns 10-16)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB3 e10 | S3 | U14 pin 10 (BB3 f7), U15 pin 9 (BB3 f15) |
| 2 | 1B | BB3 e11 | OR_T | U16 pin 3 (BB3 e20) |
| 3 | 1Y | BB3 e12 | T | U17 pin 2 (BB3 e27), U17 pin 4 (BB3 e29), R12 pin 1 (BB3 a12), R34 pin 1 (BB4 e48) |
| 4 | 2A | BB3 e13 | S2 | U14 pin 13 (BB3 f4), U16 pin 2 (BB3 e19) |
| 5 | 2B | BB3 e14 | OR_D2 | U16 pin 6 (BB3 e23) |
| 6 | 2Y | BB3 e15 | D2 | U20 pin 2 (BB4 e38) |
| 7 | GND | BB3 e16 | GND | GND rail (BB3 B-16) by wire W263 |
| 8 | 3Y | BB3 f16 | D3 | U20 pin 6 (BB4 e42) |
| 9 | 3A | BB3 f15 | S3 | U14 pin 10 (BB3 f7), U15 pin 1 (BB3 e10) |
| 10 | 3B | BB3 f14 | T_n | U16 pin 5 (BB3 e22), U17 pin 6 (BB3 e31) |
| 11 | 4Y | BB3 f13 | none | not connected (unused output) |
| 12 | 4A | BB3 f12 | GND | GND rail (BB3 T-12) by wire W264; spare input, tied |
| 13 | 4B | BB3 f11 | GND | GND rail (BB3 T-11) by wire W265; spare input, tied |
| 14 | +5V | BB3 f10 | +5V | +5V rail (BB3 T+10) by wire W290 |

### U16 74LS32 (BB3, columns 18-24)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB3 e18 | S1 | U14 pin 1 (BB3 e1), U16 pin 4 (BB3 e21), U17 pin 1 (BB3 e26) |
| 2 | 1B | BB3 e19 | S2 | U14 pin 13 (BB3 f4), U15 pin 4 (BB3 e13) |
| 3 | 1Y | BB3 e20 | OR_T | U15 pin 2 (BB3 e11) |
| 4 | 2A | BB3 e21 | S1 | U14 pin 1 (BB3 e1), U16 pin 1 (BB3 e18), U17 pin 1 (BB3 e26) |
| 5 | 2B | BB3 e22 | T_n | U15 pin 10 (BB3 f14), U17 pin 6 (BB3 e31) |
| 6 | 2Y | BB3 e23 | OR_D2 | U15 pin 5 (BB3 e14) |
| 7 | GND | BB3 e24 | GND | GND rail (BB3 B-24) by wire W266 |
| 8 | 3Y | BB3 f24 | none | not connected (unused output) |
| 9 | 3A | BB3 f23 | GND | GND rail (BB3 T-23) by wire W267; spare input, tied |
| 10 | 3B | BB3 f22 | GND | GND rail (BB3 T-22) by wire W268; spare input, tied |
| 11 | 4Y | BB3 f21 | none | not connected (unused output) |
| 12 | 4A | BB3 f20 | GND | GND rail (BB3 T-19) by wire W269; spare input, tied |
| 13 | 4B | BB3 f19 | GND | GND rail (BB3 T-21) by wire W270; spare input, tied |
| 14 | +5V | BB3 f18 | +5V | +5V rail (BB3 T+18) by wire W291 |

### U17 74LS86 (BB3, columns 26-32)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB3 e26 | S1 | U14 pin 1 (BB3 e1), U16 pin 1 (BB3 e18), U16 pin 4 (BB3 e21) |
| 2 | 1B | BB3 e27 | T | U15 pin 3 (BB3 e12), U17 pin 4 (BB3 e29), R12 pin 1 (BB3 a12), R34 pin 1 (BB4 e48) |
| 3 | 1Y | BB3 e28 | D1 | U20 pin 1 (BB4 e37) |
| 4 | 2A | BB3 e29 | T | U15 pin 3 (BB3 e12), U17 pin 2 (BB3 e27), R12 pin 1 (BB3 a12), R34 pin 1 (BB4 e48) |
| 5 | 2B | BB3 e30 | +5V | +5V rail (BB3 B+30) by wire W292; tied high so the gate inverts |
| 6 | 2Y | BB3 e31 | T_n | U15 pin 10 (BB3 f14), U16 pin 5 (BB3 e22) |
| 7 | GND | BB3 e32 | GND | GND rail (BB3 B-34) by wire W271 |
| 8 | 3Y | BB3 f32 | none | not connected (unused output) |
| 9 | 3A | BB3 f31 | GND | GND rail (BB3 T-30) by wire W272; spare input, tied |
| 10 | 3B | BB3 f30 | GND | GND rail (BB3 T-29) by wire W273; spare input, tied |
| 11 | 4Y | BB3 f29 | none | not connected (unused output) |
| 12 | 4A | BB3 f28 | GND | GND rail (BB3 T-28) by wire W274; spare input, tied |
| 13 | 4B | BB3 f27 | GND | GND rail (BB3 T-25) by wire W275; spare input, tied |
| 14 | +5V | BB3 f26 | +5V | +5V rail (BB3 T+25) by wire W293 |

## BB4 - Sub 4: displays

### U18 74LS47 (BB4, columns 1-8)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | B | BB4 e1 | A1 | U8 pin 2 (BB2 e4), U10 pin 3 (BB2 e23), U21 pin 12 (BB5 f7), U22 pin 2 (BB5 e13) |
| 2 | C | BB4 e2 | A2 | U8 pin 6 (BB2 e8), U10 pin 5 (BB2 e25), U21 pin 13 (BB5 f6), U22 pin 13 (BB5 f13) |
| 3 | LT' | BB4 e3 | +5V | +5V rail (BB4 B+3) by wire W330 |
| 4 | BI'/RBO' | BB4 e4 | BI_A | R37 pin 1 (BB4 a4) |
| 5 | RBI' | BB4 e5 | +5V | +5V rail (BB4 B+5) by wire W331 |
| 6 | D | BB4 e6 | GND | GND rail (BB4 B-7) by wire W310 |
| 7 | A | BB4 e7 | A0 | U8 pin 3 (BB2 e5), U10 pin 1 (BB2 e21), U21 pin 10 (BB5 f9), U22 pin 1 (BB5 e12) |
| 8 | GND | BB4 e8 | GND | GND rail (BB4 B-9) by wire W311 |
| 9 | e | BB4 f8 | KA_e | R17 pin 1 (BB4 c9) |
| 10 | d | BB4 f7 | KA_d | R16 pin 1 (BB4 b10) |
| 11 | c | BB4 f6 | KA_c | R15 pin 1 (BB4 a12) |
| 12 | b | BB4 f5 | KA_b | R14 pin 1 (BB4 j12) |
| 13 | a | BB4 f4 | KA_a | R13 pin 1 (BB4 h4) |
| 14 | g | BB4 f3 | KA_g | R19 pin 1 (BB4 i3) |
| 15 | f | BB4 f2 | KA_f | R18 pin 1 (BB4 j2) |
| 16 | +5V | BB4 f1 | +5V | +5V rail (BB4 T+3) by wire W332 |

### U19 74LS47 (BB4, columns 19-26)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | B | BB4 e19 | B1 | U9 pin 2 (BB2 e13), U11 pin 3 (BB2 e34), U21 pin 11 (BB5 f8), U23 pin 2 (BB5 e21) |
| 2 | C | BB4 e20 | B2 | U9 pin 6 (BB2 e17), U11 pin 5 (BB2 e36), U21 pin 14 (BB5 f5), U23 pin 13 (BB5 f21) |
| 3 | LT' | BB4 e21 | +5V | +5V rail (BB4 B+21) by wire W333 |
| 4 | BI'/RBO' | BB4 e22 | BI_B | R38 pin 1 (BB4 a22) |
| 5 | RBI' | BB4 e23 | +5V | +5V rail (BB4 B+23) by wire W334 |
| 6 | D | BB4 e24 | GND | GND rail (BB4 B-25) by wire W312 |
| 7 | A | BB4 e25 | B0 | U9 pin 3 (BB2 e14), U11 pin 1 (BB2 e32), U21 pin 9 (BB5 f10), U23 pin 1 (BB5 e20) |
| 8 | GND | BB4 e26 | GND | GND rail (BB4 B-27) by wire W313 |
| 9 | e | BB4 f26 | KB_e | R24 pin 1 (BB4 c27) |
| 10 | d | BB4 f25 | KB_d | R23 pin 1 (BB4 b28) |
| 11 | c | BB4 f24 | KB_c | R22 pin 1 (BB4 a30) |
| 12 | b | BB4 f23 | KB_b | R21 pin 1 (BB4 j30) |
| 13 | a | BB4 f22 | KB_a | R20 pin 1 (BB4 h22) |
| 14 | g | BB4 f21 | KB_g | R26 pin 1 (BB4 i21) |
| 15 | f | BB4 f20 | KB_f | R25 pin 1 (BB4 j20) |
| 16 | +5V | BB4 f19 | +5V | +5V rail (BB4 T+18) by wire W335 |

### U20 74LS47 (BB4, columns 37-44)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | B | BB4 e37 | D1 | U17 pin 3 (BB3 e28) |
| 2 | C | BB4 e38 | D2 | U15 pin 6 (BB3 e15) |
| 3 | LT' | BB4 e39 | +5V | +5V rail (BB4 B+39) by wire W336 |
| 4 | BI'/RBO' | BB4 e40 | BI_O | R39 pin 1 (BB4 a40) |
| 5 | RBI' | BB4 e41 | +5V | +5V rail (BB4 B+41) by wire W337 |
| 6 | D | BB4 e42 | D3 | U15 pin 8 (BB3 f16) |
| 7 | A | BB4 e43 | S0 | U14 pin 4 (BB3 e4) |
| 8 | GND | BB4 e44 | GND | GND rail (BB4 B-45) by wire W314 |
| 9 | e | BB4 f44 | KO_e | R31 pin 1 (BB4 j44) |
| 10 | d | BB4 f43 | KO_d | R30 pin 1 (BB4 i43) |
| 11 | c | BB4 f42 | KO_c | R29 pin 1 (BB4 h42) |
| 12 | b | BB4 f41 | KO_b | R28 pin 1 (BB4 g41) |
| 13 | a | BB4 f40 | KO_a | R27 pin 1 (BB4 c47) |
| 14 | g | BB4 f39 | KO_g | R33 pin 1 (BB4 b46) |
| 15 | f | BB4 f38 | KO_f | R32 pin 1 (BB4 a45) |
| 16 | +5V | BB4 f37 | +5V | +5V rail (BB4 T+37) by wire W338 |

## BB5 - Sub 5: status LEDs

### U21 74LS85 (BB5, columns 3-10)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | B3 | BB5 e3 | GND | GND rail (BB5 B-3) by wire W219 |
| 2 | A&lt;Bin | BB5 e4 | GND | GND rail (BB5 B-4) by wire W220 |
| 3 | A=Bin | BB5 e5 | +5V | +5V rail (BB5 B+5) by wire W245 |
| 4 | A&gt;Bin | BB5 e6 | GND | GND rail (BB5 B-6) by wire W221 |
| 5 | A&gt;Bout | BB5 e7 | REC_B | U25 pin 10 (BB5 f40) |
| 6 | A=Bout | BB5 e8 | EQ | U25 pin 13 (BB5 f37) |
| 7 | A&lt;Bout | BB5 e9 | LT | U25 pin 12 (BB5 f38) |
| 8 | GND | BB5 e10 | GND | GND rail (BB5 B-10) by wire W222 |
| 9 | B0 | BB5 f10 | B0 | U9 pin 3 (BB2 e14), U11 pin 1 (BB2 e32), U19 pin 7 (BB4 e25), U23 pin 1 (BB5 e20) |
| 10 | A0 | BB5 f9 | A0 | U8 pin 3 (BB2 e5), U10 pin 1 (BB2 e21), U18 pin 7 (BB4 e7), U22 pin 1 (BB5 e12) |
| 11 | B1 | BB5 f8 | B1 | U9 pin 2 (BB2 e13), U11 pin 3 (BB2 e34), U19 pin 1 (BB4 e19), U23 pin 2 (BB5 e21) |
| 12 | A1 | BB5 f7 | A1 | U8 pin 2 (BB2 e4), U10 pin 3 (BB2 e23), U18 pin 1 (BB4 e1), U22 pin 2 (BB5 e13) |
| 13 | A2 | BB5 f6 | A2 | U8 pin 6 (BB2 e8), U10 pin 5 (BB2 e25), U18 pin 2 (BB4 e2), U22 pin 13 (BB5 f13) |
| 14 | B2 | BB5 f5 | B2 | U9 pin 6 (BB2 e17), U11 pin 5 (BB2 e36), U19 pin 2 (BB4 e20), U23 pin 13 (BB5 f21) |
| 15 | A3 | BB5 f4 | GND | GND rail (BB5 T-4) by wire W223 |
| 16 | +5V | BB5 f3 | +5V | +5V rail (BB5 T+3) by wire W246 |

### U22 74LS11 (BB5, columns 12-18)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB5 e12 | A0 | U8 pin 3 (BB2 e5), U10 pin 1 (BB2 e21), U18 pin 7 (BB4 e7), U21 pin 10 (BB5 f9) |
| 2 | 1B | BB5 e13 | A1 | U8 pin 2 (BB2 e4), U10 pin 3 (BB2 e23), U18 pin 1 (BB4 e1), U21 pin 12 (BB5 f7) |
| 3 | 2A | BB5 e14 | A0' | U10 pin 2 (BB2 e22), U14 pin 5 (BB3 e5) |
| 4 | 2B | BB5 e15 | A1' | U10 pin 4 (BB2 e24), U14 pin 3 (BB3 e3) |
| 5 | 2C | BB5 e16 | A2' | U10 pin 6 (BB2 e26), U14 pin 14 (BB3 f3) |
| 6 | 2Y | BB5 e17 | EMPTY_A | U12 pin 5 (BB2 e47), U24 pin 1 (BB5 e28), U25 pin 2 (BB5 e37) |
| 7 | GND | BB5 e18 | GND | GND rail (BB5 B-18) by wire W224 |
| 8 | 3Y | BB5 f18 | NONE | U24 pin 5 (BB5 e32), U25 pin 9 (BB5 f41) |
| 9 | 3A | BB5 f17 | FULL_A | U10 pin 13 (BB2 f22), U12 pin 2 (BB2 e44), U22 pin 12 (BB5 f14), U25 pin 1 (BB5 e36) |
| 10 | 3B | BB5 f16 | FULL_B | U11 pin 13 (BB2 f33), U12 pin 10 (BB2 f47), U23 pin 12 (BB5 f22), U25 pin 4 (BB5 e39) |
| 11 | 3C | BB5 f15 | +5V | +5V rail (BB5 T+15) by wire W247; spare input, tied |
| 12 | 1Y | BB5 f14 | FULL_A | U10 pin 13 (BB2 f22), U12 pin 2 (BB2 e44), U22 pin 9 (BB5 f17), U25 pin 1 (BB5 e36) |
| 13 | 1C | BB5 f13 | A2 | U8 pin 6 (BB2 e8), U10 pin 5 (BB2 e25), U18 pin 2 (BB4 e2), U21 pin 13 (BB5 f6) |
| 14 | +5V | BB5 f12 | +5V | +5V rail (BB5 T+12) by wire W248 |

### U23 74LS11 (BB5, columns 20-26)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB5 e20 | B0 | U9 pin 3 (BB2 e14), U11 pin 1 (BB2 e32), U19 pin 7 (BB4 e25), U21 pin 9 (BB5 f10) |
| 2 | 1B | BB5 e21 | B1 | U9 pin 2 (BB2 e13), U11 pin 3 (BB2 e34), U19 pin 1 (BB4 e19), U21 pin 11 (BB5 f8) |
| 3 | 2A | BB5 e22 | B0' | U11 pin 2 (BB2 e33), U14 pin 6 (BB3 e6) |
| 4 | 2B | BB5 e23 | B1' | U11 pin 4 (BB2 e35), U14 pin 2 (BB3 e2) |
| 5 | 2C | BB5 e24 | B2' | U11 pin 6 (BB2 e37), U14 pin 15 (BB3 f2) |
| 6 | 2Y | BB5 e25 | EMPTY_B | U12 pin 13 (BB2 f44), U24 pin 3 (BB5 e30), U25 pin 5 (BB5 e40) |
| 7 | GND | BB5 e26 | GND | GND rail (BB5 B-25) by wire W225 |
| 8 | 3Y | BB5 f26 | none | not connected (unused output) |
| 9 | 3A | BB5 f25 | GND | GND rail (BB5 T-25) by wire W226; spare input, tied |
| 10 | 3B | BB5 f24 | GND | GND rail (BB5 T-24) by wire W227; spare input, tied |
| 11 | 3C | BB5 f23 | GND | GND rail (BB5 T-23) by wire W228; spare input, tied |
| 12 | 1Y | BB5 f22 | FULL_B | U11 pin 13 (BB2 f33), U12 pin 10 (BB2 f47), U22 pin 10 (BB5 f16), U25 pin 4 (BB5 e39) |
| 13 | 1C | BB5 f21 | B2 | U9 pin 6 (BB2 e17), U11 pin 5 (BB2 e36), U19 pin 2 (BB4 e20), U21 pin 14 (BB5 f5) |
| 14 | +5V | BB5 f20 | +5V | +5V rail (BB5 T+19) by wire W249 |

### U24 74LS04 (BB5, columns 28-34)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB5 e28 | EMPTY_A | U12 pin 5 (BB2 e47), U22 pin 6 (BB5 e17), U25 pin 2 (BB5 e37) |
| 2 | 1Y | BB5 e29 | LED_EMPTY_A | R40 pin 1 (BB5 j44) |
| 3 | 2A | BB5 e30 | EMPTY_B | U12 pin 13 (BB2 f44), U23 pin 6 (BB5 e25), U25 pin 5 (BB5 e40) |
| 4 | 2Y | BB5 e31 | LED_EMPTY_B | R44 pin 1 (BB5 a44) |
| 5 | 3A | BB5 e32 | NONE | U22 pin 8 (BB5 f18), U25 pin 9 (BB5 f41) |
| 6 | 3Y | BB5 e33 | LED_NONE | R43 pin 1 (BB5 i53) |
| 7 | GND | BB5 e34 | GND | GND rail (BB5 B-34) by wire W229 |
| 8 | 4Y | BB5 f34 | none | not connected (unused output) |
| 9 | 4A | BB5 f33 | GND | GND rail (BB5 T-34) by wire W230; spare input, tied |
| 10 | 5Y | BB5 f32 | none | not connected (unused output) |
| 11 | 5A | BB5 f31 | GND | GND rail (BB5 T-30) by wire W231; spare input, tied |
| 12 | 6Y | BB5 f30 | none | not connected (unused output) |
| 13 | 6A | BB5 f29 | GND | GND rail (BB5 T-29) by wire W232; spare input, tied |
| 14 | +5V | BB5 f28 | +5V | +5V rail (BB5 T+29) by wire W250 |

### U25 74LS32 (BB5, columns 36-42)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | 1A | BB5 e36 | FULL_A | U10 pin 13 (BB2 f22), U12 pin 2 (BB2 e44), U22 pin 9 (BB5 f17), U22 pin 12 (BB5 f14) |
| 2 | 1B | BB5 e37 | EMPTY_A | U12 pin 5 (BB2 e47), U22 pin 6 (BB5 e17), U24 pin 1 (BB5 e28) |
| 3 | 1Y | BB5 e38 | LED_AV_A | R41 pin 1 (BB5 i47) |
| 4 | 2A | BB5 e39 | FULL_B | U11 pin 13 (BB2 f33), U12 pin 10 (BB2 f47), U22 pin 10 (BB5 f16), U23 pin 12 (BB5 f22) |
| 5 | 2B | BB5 e40 | EMPTY_B | U12 pin 13 (BB2 f44), U23 pin 6 (BB5 e25), U24 pin 3 (BB5 e30) |
| 6 | 2Y | BB5 e41 | LED_AV_B | R45 pin 1 (BB5 b47) |
| 7 | GND | BB5 e42 | GND | GND rail (BB5 B-42) by wire W233 |
| 8 | 3Y | BB5 f42 | LED_REC_A | R42 pin 1 (BB5 j50) |
| 9 | 3A | BB5 f41 | NONE | U22 pin 8 (BB5 f18), U24 pin 5 (BB5 e32) |
| 10 | 3B | BB5 f40 | REC_B | U21 pin 5 (BB5 e7) |
| 11 | 4Y | BB5 f39 | LED_REC_B | R46 pin 1 (BB5 a50) |
| 12 | 4A | BB5 f38 | LT | U21 pin 7 (BB5 e9) |
| 13 | 4B | BB5 f37 | EQ | U21 pin 6 (BB5 e8) |
| 14 | +5V | BB5 f36 | +5V | +5V rail (BB5 T+37) by wire W251 |

## Displays

### DS1 SA56-11EWA Zone A (BB4, columns 13-17)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | e | BB4 d13 | DA_e | R17 pin 2 (BB4 c13) |
| 2 | d | BB4 d14 | DA_d | R16 pin 2 (BB4 b14) |
| 3 | COM | BB4 d15 | +5V | +5V rail (BB4 B+17) by wire W339 |
| 4 | c | BB4 d16 | DA_c | R15 pin 2 (BB4 a16) |
| 5 | DP | BB4 d17 | none | not connected |
| 6 | b | BB4 h17 | DA_b | R14 pin 2 (BB4 j17) |
| 7 | a | BB4 h16 | DA_a | R13 pin 2 (BB4 h11) |
| 8 | COM | BB4 h15 | +5V | +5V rail (BB4 T+15) by wire W340 |
| 9 | f | BB4 h14 | DA_f | R18 pin 2 (BB4 j9) |
| 10 | g | BB4 h13 | DA_g | R19 pin 2 (BB4 i10) |

### DS2 SA56-11EWA Zone B (BB4, columns 31-35)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | e | BB4 d31 | DB_e | R24 pin 2 (BB4 c31) |
| 2 | d | BB4 d32 | DB_d | R23 pin 2 (BB4 b32) |
| 3 | COM | BB4 d33 | +5V | +5V rail (BB4 B+35) by wire W341 |
| 4 | c | BB4 d34 | DB_c | R22 pin 2 (BB4 a34) |
| 5 | DP | BB4 d35 | none | not connected |
| 6 | b | BB4 h35 | DB_b | R21 pin 2 (BB4 j35) |
| 7 | a | BB4 h34 | DB_a | R20 pin 2 (BB4 h29) |
| 8 | COM | BB4 h33 | +5V | +5V rail (BB4 T+36) by wire W342 |
| 9 | f | BB4 h32 | DB_f | R25 pin 2 (BB4 j27) |
| 10 | g | BB4 h31 | DB_g | R26 pin 2 (BB4 i28) |

### DS3 SA56-11EWA TENS (BB4, columns 53-57)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | e | BB4 d53 | none | not connected |
| 2 | d | BB4 d54 | none | not connected |
| 3 | COM | BB4 d55 | +5V | +5V rail (BB4 B+57) by wire W343 |
| 4 | c | BB4 d56 | DT_c | R36 pin 2 (BB4 a56) |
| 5 | DP | BB4 d57 | none | not connected |
| 6 | b | BB4 h57 | DT_b | R35 pin 2 (BB4 j57) |
| 7 | a | BB4 h56 | none | not connected |
| 8 | COM | BB4 h55 | +5V | +5V rail (BB4 T+55) by wire W344 |
| 9 | f | BB4 h54 | none | not connected |
| 10 | g | BB4 h53 | none | not connected |

### DS4 SA56-11EWA ONES (BB4, columns 59-63)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | e | BB4 d59 | DO_e | R31 pin 2 (BB4 j48) |
| 2 | d | BB4 d60 | DO_d | R30 pin 2 (BB4 i47) |
| 3 | COM | BB4 d61 | +5V | +5V rail (BB4 B+61) by wire W345 |
| 4 | c | BB4 d62 | DO_c | R29 pin 2 (BB4 h46) |
| 5 | DP | BB4 d63 | none | not connected |
| 6 | b | BB4 h63 | DO_b | R28 pin 2 (BB4 g45) |
| 7 | a | BB4 h62 | DO_a | R27 pin 2 (BB4 c51) |
| 8 | COM | BB4 h61 | +5V | +5V rail (BB4 T+61) by wire W346 |
| 9 | f | BB4 h60 | DO_f | R32 pin 2 (BB4 a49) |
| 10 | g | BB4 h59 | DO_g | R33 pin 2 (BB4 b50) |

## Transistor

### Q1 2N3904 (BB4, columns 49-51)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | E | BB4 h49 | GND | GND rail (BB4 T-49) by wire W315 |
| 2 | B | BB4 h50 | QB1 | R34 pin 2 (BB4 g50) |
| 3 | C | BB4 h51 | QC1 | R35 pin 1 (BB4 j51), R36 pin 1 (BB4 a52) |

## Regulator

### VR1 LM7805 (BB3, columns 57-59)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | IN | BB3 e57 | VIN | J1 pin 1 (J1 +), C28 pin 1 (BB3 c53), C29 pin 1 (BB3 c57) |
| 2 | GND | BB3 e58 | GND | GND rail (BB3 B-58) by wire W016 |
| 3 | OUT | BB3 e59 | +5V | +5V rail (BB3 B+59) by wire W037 |

## LEDs

### LED1 yellow GOP (BB1, columns 59-60)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | anode | BB1 g60 | +5V | +5V rail (BB1 T+60) by wire W173 |
| 2 | cathode | BB1 g59 | LK_GOP | R3 pin 2 (BB1 i59) |

### LED2 yellow RST (BB1, columns 59-60)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | anode | BB1 c59 | +5V | +5V rail (BB1 B+59) by wire W174 |
| 2 | cathode | BB1 c60 | LK_RST | R4 pin 2 (BB1 e60) |

### LED3 red FULL_A (BB2, columns 29-30)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | anode | BB2 g30 | +5V | +5V rail (BB2 T+29) by wire W106 |
| 2 | cathode | BB2 g29 | LK_FULL_A | R6 pin 2 (BB2 j29) |

### LED4 red FULL_B (BB2, columns 40-41)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | anode | BB2 g41 | +5V | +5V rail (BB2 T+41) by wire W107 |
| 2 | cathode | BB2 g40 | LK_FULL_B | R7 pin 2 (BB2 j40) |

### LED5 yellow EMPTY_A (BB5, columns 48-49)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | anode | BB5 g49 | +5V | +5V rail (BB5 T+48) by wire W252 |
| 2 | cathode | BB5 g48 | LK_EMPTY_A | R40 pin 2 (BB5 j48) |

### LED6 green AV_A (BB5, columns 51-52)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | anode | BB5 g52 | +5V | +5V rail (BB5 T+52) by wire W253 |
| 2 | cathode | BB5 g51 | LK_AV_A | R41 pin 2 (BB5 i51) |

### LED7 green REC_A (BB5, columns 54-55)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | anode | BB5 g55 | +5V | +5V rail (BB5 T+55) by wire W254 |
| 2 | cathode | BB5 g54 | LK_REC_A | R42 pin 2 (BB5 j54) |

### LED8 red NONE (BB5, columns 57-58)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | anode | BB5 g58 | +5V | +5V rail (BB5 T+58) by wire W255 |
| 2 | cathode | BB5 g57 | LK_NONE | R43 pin 2 (BB5 i57) |

### LED9 yellow EMPTY_B (BB5, columns 48-49)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | anode | BB5 d49 | +5V | +5V rail (BB5 B+49) by wire W256 |
| 2 | cathode | BB5 d48 | LK_EMPTY_B | R44 pin 2 (BB5 a48) |

### LED10 green AV_B (BB5, columns 51-52)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | anode | BB5 d52 | +5V | +5V rail (BB5 B+52) by wire W257 |
| 2 | cathode | BB5 d51 | LK_AV_B | R45 pin 2 (BB5 b51) |

### LED11 green REC_B (BB5, columns 54-55)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | anode | BB5 d55 | +5V | +5V rail (BB5 B+55) by wire W258 |
| 2 | cathode | BB5 d54 | LK_REC_B | R46 pin 2 (BB5 a54) |

## Buttons

### SW1 push button Master-rst (BB1, columns 61-63)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | top left | BB1 f61 | +5V | +5V rail (BB1 T+61) by wire W175 |
| 2 | bottom left | BB1 e61 | +5V | +5V rail (BB1 B+60) by wire W176 |
| 3 | top right | BB1 f63 | MRST | U2 pin 3 (BB1 e53), SW1 pin 4 (BB1 e63), R5 pin 1 (BB1 a63) |
| 4 | bottom right | BB1 e63 | MRST | U2 pin 3 (BB1 e53), SW1 pin 3 (BB1 f63), R5 pin 1 (BB1 a63) |

### SW2 push button A_IN (BB3, columns 34-36)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | top left | BB3 f34 | +5V | +5V rail (BB3 T+34) by wire W177 |
| 2 | bottom left | BB3 e34 | +5V | +5V rail (BB3 B+34) by wire W178 |
| 3 | top right | BB3 f36 | A_IN | U3 pin 4 (BB1 e12), SW2 pin 4 (BB3 e36), R8 pin 1 (BB3 a36) |
| 4 | bottom right | BB3 e36 | A_IN | U3 pin 4 (BB1 e12), SW2 pin 3 (BB3 f36), R8 pin 1 (BB3 a36) |

### SW3 push button A_OUT (BB3, columns 38-40)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | top left | BB3 f38 | +5V | +5V rail (BB3 T+37) by wire W179 |
| 2 | bottom left | BB3 e38 | +5V | +5V rail (BB3 B+37) by wire W180 |
| 3 | top right | BB3 f40 | A_OUT | U3 pin 12 (BB1 f13), SW3 pin 4 (BB3 e40), R9 pin 1 (BB3 a40) |
| 4 | bottom right | BB3 e40 | A_OUT | U3 pin 12 (BB1 f13), SW3 pin 3 (BB3 f40), R9 pin 1 (BB3 a40) |

### SW4 push button B_IN (BB3, columns 42-44)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | top left | BB3 f42 | +5V | +5V rail (BB3 T+42) by wire W181 |
| 2 | bottom left | BB3 e42 | +5V | +5V rail (BB3 B+42) by wire W182 |
| 3 | top right | BB3 f44 | B_IN | U4 pin 4 (BB1 e21), SW4 pin 4 (BB3 e44), R10 pin 1 (BB3 a44) |
| 4 | bottom right | BB3 e44 | B_IN | U4 pin 4 (BB1 e21), SW4 pin 3 (BB3 f44), R10 pin 1 (BB3 a44) |

### SW5 push button B_OUT (BB3, columns 46-48)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | top left | BB3 f46 | +5V | +5V rail (BB3 T+47) by wire W183 |
| 2 | bottom left | BB3 e46 | +5V | +5V rail (BB3 B+46) by wire W184 |
| 3 | top right | BB3 f48 | B_OUT | U4 pin 12 (BB1 f22), SW5 pin 4 (BB3 e48), R11 pin 1 (BB3 a48) |
| 4 | bottom right | BB3 e48 | B_OUT | U4 pin 12 (BB1 f22), SW5 pin 3 (BB3 f48), R11 pin 1 (BB3 a48) |

## DC jack

### J1 DC jack 5.5 x 2.1 mm, 9 V (off-board)

| Pin | Name | Hole | Net | Connects to |
|---|---|---|---|---|
| 1 | + (centre) | J1 + | VIN | VR1 pin 1 (BB3 e57), C28 pin 1 (BB3 c53), C29 pin 1 (BB3 c57) |
| 2 | - | J1 - | GND | GND rail (BB3 B-61) by wire W015 |
