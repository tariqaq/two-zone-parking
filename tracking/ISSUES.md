# Issues

| No. | Found | Problem | State |
|---|---|---|---|
| 1 | 2026-12-27 | Rendering a merged mesh took 478 ms a frame | Fixed: instanced geometry, 38 ms |
| 2 | 2026-12-27 | The renderer ignores system fonts and falls back to its own | Fixed: Inter is registered from a file in the project |
| 10 | 2026-12-27 | Some review pictures came out without the 3D layer | Fixed: it happened with the default number of render workers (77 of 272 pictures empty) and not with 2 workers (0 of 272). The final render uses 2, and each segment is checked and drawn again if a frame has no 3D picture |
| 9 | 2026-12-27 | Camera moves up to 167 px per frame make the hole pattern flicker | Fixed: at most 31 px per frame, measured over all frames |
| 8 | 2026-12-27 | Spoken traps: "next red" and "next read", "twenty to" and "twenty-two" | Open: all wire lines reworded and spoken again |
| 7 | 2026-12-27 | Joined film rendered at 0.5 frames per second: every frame carried all texture pixels | Fixed: only file names are recorded |
| 4 | 2026-12-27 | Highlighted wires changed colour in the 3D picture | Fixed: highlight keeps the wire colour, black is never dimmed |
| 5 | 2026-12-27 | Film order placed chips before wires, against the checklist | Fixed: chips after wires in script and picture |
| 6 | 2026-12-27 | Car counts jumped between two opening shots | Fixed: each shot starts with the counts of the one before |
| 3 | 2026-12-27 | About 20 frames per second in one process means over an hour for a 50 minute film | Better: 36 frames per second after the texture fix, about one hour for the film |
