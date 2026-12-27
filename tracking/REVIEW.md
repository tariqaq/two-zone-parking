# Review of the agents' work

Every module is checked by the orchestrator with its own test before it is used. An agent's own report does not count as proof.

| Module | Check by the orchestrator | Result |
|---|---|---|
| Voice | Listen test by numbers, transcription of the samples by a second model, licence read at the source, same voice over many short lines | All 601 lines spoken (56.8 minutes), Kokoro-82M am_michael, Apache-2.0, local. Second check of all 346 wire lines against the data is running. |
| Narration script | Separate checker: 346 wires once and in order, 130 parts in the right stage, hole names and colours equal to `source/data.json`; test values run again in the simulator; whole text read | Accepted. 601 lines, 346 wires and 130 parts correct, chips after wires, whole text read by the orchestrator. About 63 minutes with estimated speech. |
| 3D world | Stills of all boards and each wire phase compared with the published page; frame time and data size measured | Accepted. Wire colours stay true, bends smooth, chip outlines drawn. A frame no longer carries 100 MB of texture pixels. |
| Camera and timeline | Both holes of all 346 wires inside the picture area; nothing placed is lost later; same frame gives the same state twice | Data check passed on the real script: 0 problems, 346 wires. Sent back: explanations in chapter 0 show a still board, each needs its own picture. |
| Overlay and captions | Stills in every chapter: text matches the data, no overlap, readable at phone size | 346 wire cards and 130 parts equal to the data, 0 problems (stand-in script). Repeat on the real script and in the draft film. |
| Miniature car park | Car count equals the sign; recommendation equals the simulator for all 64 pairs | Accepted. Counts now continue from beat to beat, sign shows a blank tens digit below 10. Joined opening looked at frame by frame. |
| Sound | Loudness and peak measured with ffmpeg; clicks at the seat times; speech in front | Built, -16 LUFS and -1.8 dBTP on test runs, measured again with ffmpeg by the agent. Own check follows on the mix with real speech. |
| Render and checking tools | Frame count exact, joins clean, a planted fault is found | waiting |

After the draft render, new agents that did not build anything review the film chapter by chapter. Each finding is confirmed by the orchestrator, fixed, and looked at again.
