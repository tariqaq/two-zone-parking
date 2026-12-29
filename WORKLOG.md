# Work log

What was done and when, newest day first. Times are local (UTC+8).
Current state: [tracking/STATUS.md](tracking/STATUS.md). Tasks: [tracking/TASKS.md](tracking/TASKS.md). Choices and reasons: [tracking/DECISIONS.md](tracking/DECISIONS.md). Problems: [tracking/ISSUES.md](tracking/ISSUES.md). Reviews: [tracking/REVIEW.md](tracking/REVIEW.md). Agents: [tracking/AGENTS.md](tracking/AGENTS.md).

## 2026-12-29: shopping list check

| Time | What | Result |
|---|---|---|
| 02:03 | Ten reviewers checked the shopping list against the final wiring and data sheets | Nothing that stops the build. All quantities right except the 2.2 kOhm resistor: need 4, not 1. |
| 02:11 | Shopping list updated | 2.2 kOhm: buy 10. Regulator L7805CV. Female DC jack. Long legs on the NE555 timing capacitor. 10 m of each wire colour. Small screwdriver added. Every need number compared with the netlist by script. |
| 02:11 | New shopping list pictures | Three pictures in `images/`, drawn from the updated table, changed lines marked. |
| 22:42 | Whole list in one picture | `images/Shopping list - all in one.png`, same content as the three pictures. |

## 2026-12-27: build video

| Time | What | Result |
|---|---|---|
| 20:37 | Read Kinetograph and Cinetic before running anything from them | Kinetograph renders the film. Cinetic is the guide for directing, pacing and review. |
| 20:38 | Installed Kinetograph 0.4.4 inside the video project | `kinetograph doctor`: addon loaded, Skia on Vulkan, WebGL through ANGLE on D3D11, WebGPU on the RTX 4060. |
| 20:38 | Started the local voice work | Free open models only, male voice. |
| 20:42 | First render test, one merged mesh of 1 million vertices | Picture correct, with shadows and two close-up insets. Too slow: 478 ms a frame. |
| 20:44 | Second render test, instanced geometry | 38 ms a frame. NVENC works through the system ffmpeg, about 20 frames per second in one process. |
| 20:45 | Wrote the shared spec and started seven more agents | Eight run in parallel: voice, 3D world, script, camera, overlay, car park, sound, render and checking tools. |
| 20:47 | Set up the tracking files and the sync script | Every sync commits the video source locally and pushes these files. |
| 20:52 | First joined pictures: 3D boards, overlay and close-ups together | Work, with faults listed in the review sheet. |
| 20:54 | Reviewed camera, overlay, script and car park with separate checks | Data correct everywhere. Four modules sent back with a list of changes. |
| 21:00 | Script accepted after one revision | 601 lines, chips after wires as in the checklist, about 63 minutes. |
| 21:03 | Progress snippet 1 sent | Car park opening, 27 seconds. |
| 21:04 | Voice for chapter 0 done | 34 lines, 184 seconds, all heard correctly by a second model. |
| 21:06 | 3D world accepted; cause of slow rendering found and removed | From about 0.5 to 36 frames per second at 1080p. |
| 21:08 | Progress snippet 2 sent | Opening and the first wires, 83 seconds, no voice yet. |
| 21:08 | All 601 voice lines spoken | 56.8 minutes of speech, in check. |
| 21:12 | Every step of the film rendered as pictures, 776 in 64 seconds | Six new agents reviewed all of them: 4 blockers, about 25 major and 45 minor findings. |
| 21:17 | Fix round 1 given to script, overlay, 3D world and camera | One blocker was a safety fault: 9 V measured on a connected circuit. |
| 21:23 | Progress snippet 3 sent | Counters chapter with voice, music and captions, 133 seconds. |
| 21:24 | Script accepted again | 607 steps. All 79 light and digit states match an independent set of rules. |
| 21:28 | Render and checking tools accepted for use | About 46 frames per second, so about 43 minutes for the 66 minute film. |
| 21:28 | Voice check found wording traps | "Next red" sounds like "next read", "twenty to" like "twenty-two". All wire lines are being reworded. |
| 21:31 | Camera round 1 done | Close-ups of both leg holes for every small part, tests framed on what they test, 73 test scenes checked by code. |
| 21:32 | Camera speed measured over all 118,693 frames | 2.4 percent of the frames move faster than 30 px, top 167 px. Sent back with a limit of 32 px. |
| 21:35 | Tracking extended | Table of all agents, their notes and the review reports are now part of every sync. |
| 21:36 | Camera speed limit in place | Highest speed 31 px per frame, before 167. |
| 21:38 | Second picture set, 887 pictures, six new reviewers | Round 1 confirmed solved except four points; 1 new blocker, 6 major, about 30 minor. |
| 21:42 | 238 wire ends hidden by passing wires in close-ups found by code | All freed, 0 left of 692 ends. |
| 21:46 | Missing 3D layer in 10 pictures traced to several renders sharing the GPU | Each segment is now checked and drawn again when needed; the check catches a planted fault. |
| 21:52 | Last camera fixes done | Probe lesson shows the true states; unplug, move and result are now close-ups. |
| 21:53 | Sound review | Loudness and clarity passed. Clicks were early or missing for groups of parts; they now follow the picture (0 frames difference on 200 tests). |
| 21:56 | Final check of 517 pictures by two new reviewers | No blocker and no major finding. |
| 22:00 | Texts frozen | 615 steps, 134,463 frames, 74.7 minutes. All 346 wire lines understood exactly by a second model. |
| 22:02 | Final sound mix | 74.7 minutes, -16.0 LUFS, peak -1.8 dB. |
| 22:12 | True cause of the empty pictures found | Too many render workers at once, not other programs. With 2 workers 0 of 272 pictures are empty. |
| 22:13 | Final chapter rendered and scanned | 5,687 frames, none empty, no flashes, no freezes. |
| 22:14 | Progress snippet 4 sent, full render started | 111 segments left. |
| 22:24 | Two good parts of the film wrongly rejected by the empty-picture check | The check looked only at the middle, where the table is dark. It now looks at a wider area and still finds all 33 known bad pictures. |
| 23:09 | Full film rendered | 1920 x 1080, 30 frames per second, 134,463 frames, 74.7 minutes, 4.7 GB, 8 chapter marks. |
| 23:12 | Every frame scanned | No black, empty or damaged frame, no flashes, no still picture longer than 6 seconds. Sound -16.1 LUFS, peak -1.3 dB, same length as the picture. |
| 23:13 | Voice timing measured in the finished file | 60 lines, 0 ms offset. |
| 00:04 | Film delivered | Full file, on the laptop and on the phone. |

## Before 2026-12-27

The design was finished in four gates. The results are in `docs/`:

- Gate 1 to 3: chip choice, logic and board layout.
- Gate 4: hole-level wiring of 25 ICs on 5 breadboards, wire list, build checklist and the 3D page. The checks and their results are in the Gate 4 report. Nothing has been built in hardware yet.
