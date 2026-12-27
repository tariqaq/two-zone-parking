# Review of the agents' work

Every module is checked by the orchestrator with its own test before it is used. An agent's own report does not count as proof.

| Module | Check by the orchestrator | Result |
|---|---|---|
| Voice | Listen test by numbers, transcription of the samples by a second model, licence read at the source, same voice over many short lines | waiting |
| Narration script | Separate checker: 346 wires once and in order, 130 parts in the right stage, hole names and colours equal to `source/data.json`; test values run again in the simulator; whole text read | First version: 346 wires and 130 parts correct, 0 problems. Sent back: chips must go in after the wires, as in the checklist; about 67 minutes is too long. |
| 3D world | Stills of all boards and each wire phase compared with the published page; frame time and data size measured | First stills good. Sent back: the highlight turned green wires orange; dimmed black looked brown; lumps in bent wires. |
| Camera and timeline | Both holes of all 346 wires inside the picture area; nothing placed is lost later; same frame gives the same state twice | Passed on a stand-in script: 0 problems, tilt 30 to 40 degrees, 4 wires with holes closer than 12 px (lowest 10.0). Repeat on the real script. |
| Overlay and captions | Stills in every chapter: text matches the data, no overlap, readable at phone size | 346 wire cards and 130 parts equal to the data, 0 problems (stand-in script). Repeat on the real script and in the draft film. |
| Miniature car park | Car count equals the sign; recommendation equals the simulator for all 64 pairs | Arrow rule correct. Sent back: counts jumped between beats; the sign showed a leading zero that the real display cannot show. |
| Sound | Loudness and peak measured with ffmpeg; clicks at the seat times; speech in front | waiting |
| Render and checking tools | Frame count exact, joins clean, a planted fault is found | waiting |

After the draft render, new agents that did not build anything review the film chapter by chapter. Each finding is confirmed by the orchestrator, fixed, and looked at again.
