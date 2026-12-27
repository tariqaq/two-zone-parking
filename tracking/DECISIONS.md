# Decisions

| Date | Decision | Reason |
|---|---|---|
| 2026-12-27 | Kinetograph draws a three.js scene; Cinetic guides direction and review | Both were asked for. The three.js parts of the 3D page can be reused. |
| 2026-12-27 | Instanced geometry only, below 700 KB a frame | The renderer sends every buffer again for each frame. This cut a frame from 478 ms to 38 ms. |
| 2026-12-27 | Film order is the build order: brief, power, counters, inputs, status lights, adder, displays, full test | Same order as the build checklist, so each chapter ends with a real test. |
| 2026-12-27 | One step per wire, W001 to W346, with hole names, pins and length on screen | The viewer must be able to wire everything from the video alone. |
| 2026-12-27 | Holes, colours and test values come from `source/data.json` and the simulator by code | No typing errors. |
| 2026-12-27 | Chips go in after the wires of their stage; a faint outline shows their place before | Same as the build checklist. Checked: none of the 346 wires crosses a chip position. |
| 2026-12-27 | Voice, music and sound effects are made locally | No paid service, no licence questions. |
| 2026-12-27 | Colour on screen means wire colour; orange is the only accent | Subsystems are told apart by name, number and the lit board in the mini map. |
