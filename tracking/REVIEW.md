# Review of the agents' work

Every module is checked by the orchestrator with its own test before it is used. An agent's own report does not count as proof.

| Module | Check by the orchestrator | Result |
|---|---|---|
| Voice | Listen test by numbers, transcription of the samples by a second model, licence read at the source, same voice over many short lines | Accepted after rewording: 343 of 346 wire lines understood exactly by a second model, the other 3 differ only in how "minus" was written down. |
| Narration script | Separate checker: 346 wires once and in order, 130 parts in the right stage, hole names and colours equal to `source/data.json`; test values run again in the simulator; whole text read | Accepted after round 2. 607 steps, 346 wires and 130 parts correct, 79 light and digit states equal to independent rules. 66 minutes, kept on purpose: every step stays followable. |
| 3D world | Stills of all boards and each wire phase compared with the published page; frame time and data size measured | Accepted. Wire colours stay true, bends smooth, chip outlines drawn. A frame no longer carries 100 MB of texture pixels. |
| Camera and timeline | Both holes of all 346 wires inside the picture area; nothing placed is lost later; same frame gives the same state twice | Data check passed on the real script: 0 problems, 346 wires. Sent back: explanations in chapter 0 show a still board, each needs its own picture. |
| Overlay and captions | Stills in every chapter: text matches the data, no overlap, readable at phone size | 346 wire cards and 130 parts equal to the data, 0 problems (stand-in script). Repeat on the real script and in the draft film. |
| Miniature car park | Car count equals the sign; recommendation equals the simulator for all 64 pairs | Accepted. Counts now continue from beat to beat, sign shows a blank tens digit below 10. Joined opening looked at frame by frame. |
| Sound | Loudness and peak measured with ffmpeg; clicks at the seat times; speech in front | Loudness, peak and clarity passed in the review (speech 19 dB above music while wiring). Sent back: clicks must follow the true moments of the picture. |
| Render and checking tools | Frame count exact, joins clean, a planted fault is found | Accepted after a test on chapter 7: 5374 of 5374 frames, clean joins. Final check on the full film to come. |

After the draft render, new agents that did not build anything review the film chapter by chapter. Each finding is confirmed by the orchestrator, fixed, and looked at again.

## Review round 1, 776 pictures of all 601 steps

Six reviewers who built nothing looked at every picture. The wire steps agree with the design data. Findings and their state:

| No. | Finding | Weight | State |
|---|---|---|---|
| 1 | The 9 V check was shown with the circuit already connected | blocker, safety | solved: measured on the bare jack, before any wire |
| 2 | The test probe in the introduction was drawn as a part of the circuit | blocker | solved: own model of a loose probe |
| 3 | Colour bands of the 2.2 k and 3.3 k resistors wrong on the card | blocker | solved, all six values checked |
| 4 | Status lights out of the picture in the tests of stage 4 | major | solved: rule in the camera check, close-up of the status lights |
| 5 | Small parts without a close-up of their holes and polarity | major | solved: close-ups for every part |
| 6 | Chips shown in place during explanations, before the wires | major | solved: outlines only |
| 7 | Meter showed words such as HIGH instead of a reading | major | solved: probe steps, example readings marked as examples |
| 8 | Bottom rails were not measured in the power test | major | solved |
| 9 | Target holes hidden behind displays | major | solved; 238 more wire ends hidden by passing wires were found by code and freed |
| 10 | About 30 smaller points: units, empty cards, wording | minor | most solved, rest in round 2 |

## Review round 2, 887 pictures

Six new reviewers checked the round 1 fixes and looked for new faults.

| No. | Finding | Weight | State |
|---|---|---|---|
| 1 | The lesson about the test probe showed it dark on a pin that is tied to ground | blocker | solved, state now simulated by code |
| 2 | Jumpers were moved with the power on in one test, against the film's own rule | major | solved, unplug first in all four steps |
| 3 | Capacitor stripes and rail bridges could not be seen in the check before power | major | solved with close-ups |
| 4 | Spoken "high" and the probe picture were out of step in two tests | major | solved, timing measured on all test steps |
| 5 | A passing wire covered the marked hole in close-ups | major | solved, 0 of 692 ends hidden |
| 6 | About 25 smaller points | minor | most solved; the display bits keep two names (S1 and "bit zero") |

## Final check, 517 pictures

Two new reviewers looked at all explanation, part and test steps: no blocker and no major finding. The sound review found late and missing clicks; they now follow the picture exactly.
