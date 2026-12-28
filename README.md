# Two-Zone Parking Management System

A digital parking counter for two zones with 7 spaces each, built from 74LS chips on five breadboards. No microcontroller.

**[Open the interactive 3D breadboard](https://tariqaq.github.io/two-zone-parking/)**

![All five boards](images/All%20boards.png)

## What it does

- Counts cars per zone, never below 0 or above 7. One button press is one count.
- Shows each zone's count and the total free spaces (0 to 14).
- Recommends the zone with more space (A when equal, none when both are full).
- LEDs for full, empty, available, gate operation and reset.

## Files

| Folder | Content |
|---|---|
| `index.html` | The 3D breadboard. Works offline: download it and open it in a browser |
| `docs/` | Design reports (Gates 1 to 4), [shopping list](docs/Gate%203%20MSI%20report.md), pin tables, wire list, build and test checklist |
| `images/` | Labelled drawing of each board, shopping list as pictures |
| `circuitverse/` | Simulation files and pictures of the earlier gate-level version. The breadboard version uses counter, adder and comparator chips instead |
| `source/` | The netlist, placement, wire router, rule check, simulator and tests |

## Subsystems

| Board | Part | Main chips |
|---|---|---|
| BB1 | Sub 1: inputs, clock, reset | NE555, 74LS14, 74LS175 |
| BB2 | Sub 2: counters | 74LS191 |
| BB3 | Sub 3: free spaces, 7805 supply, car buttons | 74LS283 |
| BB4 | Sub 4: displays | 74LS47, 2N3904 |
| BB5 | Sub 5: status LEDs | 74LS85, 74LS11 |

## Status

The design passes its rule check and two separate simulations. It has not been built in hardware yet.

## Rebuild

With Node.js, in `source/`: `node layout.mjs`, then `node build.mjs` (writes `source/dist/index.html`). Tests: `node simtest.cjs` and `python verify.py`.

## Licence note

The 3D page includes [three.js](https://threejs.org) (MIT licence, see `source/vendor/LICENSE`).
