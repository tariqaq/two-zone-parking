# director (film/src/director.ts, script/build_timeline.mjs, script/check_director.mjs)
State: 32 px/frame screen limit in; checks pass on the 607-beat timeline (21:22).
## Done
- check_director OK, verify_director no problems, tsc --strict clean; top camera speed 7.28 %/frame.
- Small parts placed one by one, two leg-hole insets each; chip beats: pin 1 and opposite corner insets, closer.
- Preview/talk beats: chips as ghost outlines only. beat.steps: meter/probe, ring and inset per step.
- Temp jumpers move one by one with insets for both ends. c0 t15 labels, t19/t20 probe, t23-t27, l05 per review.
- Test rule kept: 73 beats, min LED 14.1 px; short wires min 26.9 px; hidden-hole beats 0.

- Motion: max 31 px/frame outside 11 declared cuts (director.motion().cuts); check_director enforces it, wire lay only with camera at rest, no cut between wire steps on one board.
- Wide status-light close-up (insets[0].w 36, 'BB5 f53') in ch4/6/7 LED tests; world.ts/ui.tsx edited for w. Probe clip fixed per chapter (BB2 T+8, BB2 T+16, BB3 T+17).
## Next
- Orchestrator: check rendered segments for frames with no 3D (see Problems).

## Problems
- c3-w137, w138, w165, w166: long hops along BB1; camera rests only at 0.63-0.75 of the beat, wire lays fast.
- Hole spacing under 12 px on W069 8.1, W072 8.7, W066 9.0, W074 9.3 (ends up to 180 mm apart in depth; tilt >= 30 and yaw <= 20 cannot give 12 px). Insets show each end.
- A renamed or new talk beat id falls back to the generic wide or focus shot: update illustrations().
- Glow sprites on chips are often hidden by wires: a named chip also lifts 8 mm.
- Finale beats (lot) are not held to the test rule: the car park covers part of the boards; its sign shows the counts.
- Where named lights sit on far-apart boards the shot is the whole stack (no cut to the button first).
- review/sheets.mjs chapter 5: frames 40..59 of 79 had UI only, no 3D; same frames fine as stills or shorter runs. Not from director.
- Long inset labels from beat.steps are clipped on the right (UI).
## Decisions
- Probe steps close together share one still view; the probe holds its old hole until the camera is half way.
- WireState.p = beat fraction; 1 = seated; reverse build runs p 1 -> 0.
- Single cast parts in talk beats hover 9 mm (not placed yet); a whole cast machine sits seated.
- Lights in talk beats come from simulated states of c7-x03 / c7-x04.
- Chip beats: insets on pins[0] and pins[n/2].
- LOT_LIFT = 120 mm.
## Commands
- node script/build_timeline.mjs [script.json] [durations.json] [out.json]
- node script/check_director.mjs [timeline.json]
- node review/verify_director.mjs
- node film/dev/synth.mjs  (synthetic script)
