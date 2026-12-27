# lot (miniature car park)

State: done; beat-to-beat transitions (a0,b0 -> a,b) and blank tens digit added and checked.

## Done
- film/src/lot.ts: createLot() -> {group, set(LotState)}. Slab, 2 x 7 bays, gates, sign, trees, lamps, fireflies, cars.
- Every scene goes from a0,b0 parked at k=0 to a,b parked at k=1. Zone with n cars = bays 0..n-1; colour belongs to the bay.
- Sign tens digit: 1 or blank, like the real display.
- dev/lot_check.cjs: 9 film beats and all 4096 transitions in arrive, fill, full, finale: 0 overlaps, 0 wrong counts or parked cars at beat ends, no instance overflow.
- Data per frame 147.1 KB (computed from array sizes; limit 150). Little room left.
- At 8 s a beat: up to 5 cars moving at once, top speed 146 mm/s (full beat).

## Next
- Nothing. Director wires it in.

## Problems and fixes
- Counts jumped between beats: counts now derived from a0,b0.
- Cars hung in the air off the front edge: added a driveway to z = 168.
- 7-segment A looked like R on the sign: A and B are drawn strokes.
- Ghost 8s behind FULL hurt reading: removed for FULL only.
- Coloured dots under the slab in old stills were the test's stand-in wires (dev/lot.tsx, now reveal frames only). lot.ts draws nothing below y = -12.

## Decisions
- Unlit materials with shading baked into vertex colours; no world lights needed, no textures.
- Without a0,b0: arrive a-1, fill (min(a,1),0), full b-1, others static.
- full: the last car is a B car, with an extra gap before it. finale with equal non-zero counts: one car leaves, one takes its bay.
- Leaving cars go first (300 mm apart), arrivals wait for the aisle.
- The count changes when a car passes its gate.
- set() writes group.visible, position.y (= lift) and scale (show): wrap the group to move it.
- Sign: A when a <= b and not both full, B when b < a, FULL at 7 and 7.
- Frame: x right, +z front (camera side), about 420 x 260 mm, driveway to z = 168, sign top about y = 140.
- Good test camera: pos (0,385,500), target (0,8,0), fov 32.

## Commands (from film/)
- node dev/lot_check.cjs   (about 75 s)
- npx kinetograph still dev/lot.tsx <frame> -o <png>  (100 frames each: arrive, fill, full, reveal, four finale beats)
