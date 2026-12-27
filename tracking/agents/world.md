# world (film/src/world.ts)
State: review round done (probe, J1 marks, meter, name tags, close-up hiding, LED legs, dark, dimmed digits, car park fade); seen in stills.
## Done
- world.ts: boards, parts, wires (flight/lay phases), LEDs, displays, buttons, meter, temp jumpers, marks, flow, insets, lot group at x 81.3 z -125, IC ghost outlines.
- tools-tex/make_tex.py -> public/tex (boards, IC tops, ghost, glyphs, bench, glow).
- Highlight: own colour brighter plus near-white rim; parts never tinted. Dim halved; black never dimmed.
- Insets: no hole label; thin ring r 1.3-1.6 mm; no glow over the hole.
## Measured (kinetograph bench, 1080p)
- Before texture fix: js 2771 ms + stringify 371 ms a frame.
- After: dev full build, one frame: js 29 ms, stringify 4 ms, total 60 ms.
- Film ranges, mean without the first (setup, about 550 ms) frame: js about 43 ms (13059..13098), 58 ms (25891..25930); stringify 6-7 ms. Minimum js 26 / 38 ms.
## Next
- index.tsx (not mine) must call world.apply(st, frame / 30), else flow pulses and ring pulse stand still.
- js target of 40 ms is missed on some ranges.
## Problems and fixes
- Frame records held all texture pixels (100 MB): three fills textures with texSubImage2D. Fix: mark textures isVideoTexture, so texImage2D is used and only the file name is recorded.
- Textures load after the first draw: redraw once when all have loaded.
- Lumpy wire bends: one instanced tube, rings mitred in the vertex shader.
## Decisions
- Instanced immediate-mode drawing; holes and print baked into board PNGs.
- WireState.p is the beat fraction (phases.json).
## Commands (from film/)
- python tools-tex/make_tex.py
- bash dev/world_stills.sh <outdir> <frame...>   (dev/world.tsx: frames 0-18)
- npx kinetograph bench index.tsx --range 25891..25930

## Review round 2
- Added FrameState.probe, FrameState.labels, +/- plates at J1, fitted two-line meter text, long LED leg with + plate while glow > 0.
- Insets hide parts and temporary jumpers that stand over a ringed hole (twin instance batches).
- dark is scaled by 0.55 outside lot scenes. Lit display segments are never dimmed. Reveal fades the car park by k .45-.75.
- Meter place: x 202, or 228 when z is beside the DC jack (-172..-50); z = clamp(mean probe z, -240, -25). director.ts frames x 232, which still covers both.
- Measured js mean without first frame: 45-52 ms (ranges at W013, c1-x06, c2-x05), stringify 6-7 ms; target 40 missed.

## Close-up wire cut
- In insets only, wires not ending in the ringed hole and within 1.6 mm of it are cut 3.2 mm around it (cutAround in world.ts).
- Checked on 692 wire ends: hidden before 238 (placed wires), 410 (all wires); now 0. Stills: W212, W216.

## Review round 2 (last batch)
- Electrolytics: pale stripe sleeve with minus dashes turned towards the camera, white top segment with "-".
- LED "+" tags only in LED part beats (inset label "LEDn ..." and glow > .35). Jack screws cross slot.
- Probe touches chip pins at the leg (also lifted chips), leans away from the body; probed inset near plane 165.
- "BLACK" tag at the black meter lead's hole in close-ups. Stills checked: c0-t20, c1-p-C28, c1-x07, c0-t06, c1-p-J1, c4-p-LED8.
