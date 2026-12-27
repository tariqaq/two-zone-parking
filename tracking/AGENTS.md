# Agents

Who does what on the build video. One orchestrator (Opus 5.6) plans, reviews and joins the work. The agents (Sonnet 5.6, medium effort) work in parallel, each on its own files. Their own progress notes are in [agents/](agents/), the review reports in [reviews/](reviews/).

## Builders

| Agent | Owns | Rounds so far | State at 21:35 |
|---|---|---|---|
| Voice | Local male voice, 601 first recordings, transcription check | 3 | Finished. Recordings handed to the script agent. |
| 3D world | Boards, parts, wires, lights, probe, meter, close-ups | 3 | Round 1 fixes done. |
| Script | 607 spoken steps, captions, test values, timeline | 5 | Working: rewording wire lines that can be misheard, speaking them again. |
| Camera | Camera path, what is shown when, timeline tool | 7 | Working: limit of 32 px per frame for camera moves. |
| Overlay | Titles, cards, captions, close-up frames | 7 | Working: long labels above the close-ups. |
| Car park | Miniature car park for opening and finale | 2 | Finished and accepted. |
| Sound | Music, effects, mix | 1 | Built. Waiting for the sound review. |
| Render tools | Segment renderer, clip cutter, quality check | 1 | Finished and accepted. |

## Reviewers, round 1 (built nothing themselves)

| Agent | Looked at | Result |
|---|---|---|
| Chapters 0 and 1 | 26 sheets | 2 blockers, 5 major, 10 minor |
| Chapter 2 | 19 sheets | 4 major, 5 minor |
| Chapter 3 | 23 sheets | 7 major, 9 minor |
| Chapter 4 | 22 sheets | 3 major, 5 minor |
| Chapters 5 to 7 | 40 sheets | 1 blocker, 7 major, 11 minor |
| Narration and sound | 601 recordings, three test mixes | Working |

## What the orchestrator did itself

- Shared spec, types and layout; the file that joins the modules.
- Own checks that share no code with the agents: script, camera, overlay text, light and digit states, spoken lines, every frame of the film, camera speed on screen.
- Read the whole script twice, looked at joined pictures of every chapter, decided what goes back.
- Three progress clips.
