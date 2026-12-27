# script module
State: review round 1 fixes done; script.json, voice lines and timeline.json rebuilt; all checks pass.

## Done
- Order per chapter: title, talk, small parts, all wires, power off, chips (one beat each), tests. Ch4: the four jumpers come out right before the chips.
- Merged short part and test beats: 639 -> 601 beats; timeline 68.8 -> 62.7 min (voice lengths estimated).
- Units spoken as words ("nine volt adapter"). Lot beat c0-l01 ends at a 1, b 0; spoken counts and arrow checked.
- check_script.mjs also checks build order, table rows, lot counts.

## Review round 1
- 9.2 V jack measurement right after the jack (nothing wired); rail steps on top and bottom, both halves, all boards.
- Logic levels use LED probe steps (77); meter rail steps (20). Probe convention stated in c2-probe-a/b/c and c5-probe.
- Ch3/4/5 starting counts, c7-x14 button turns, c6-x10 moved beside the 6 and 9 rows, preview flags, wording fixes, c4-x01 split.
- 607 beats, 65.9 min on real voice (44 lines re-made). Changed lines not run through check.py.

## Next
- Re-run build_timeline.mjs once voice/lines/durations.json exists.

## Problems and fixes
- review/verify_ui.mjs allows only pins on the wire's own ends: a far driver is now named by chip only ("from U22").
- sim temp jumpers need path: [].
- 74LS191 counts past 7 (QD) before FULL exists; visible 3 bits read 0.

## Decisions
- Caption text is converted to spoken text by code (one source).
- states.pressed uses switch part ids (SW1..SW5); states.segs keys DS1..DS4, sorted lit letters.
- Temporary jumpers are listed on every beat while present.
- Table rows with the same answer share one beat, one state per row.

## Commands
- node script/build_script.mjs
- node script/check_script.mjs
- node script/build_timeline.mjs
- node review/verify_script.mjs
(run from "video")
