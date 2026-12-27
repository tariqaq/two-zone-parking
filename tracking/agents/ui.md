# UI (overlay)

State: done against the real timeline; verify_ui: 346 wire cards, 130 parts, no problems.

## Done
- inter-ui 4 installed; Inter + Inter Display woff2 and licence in film/public/fonts/. Added dev deps @types/react, @types/react-dom (lint type check needs them).
- film/src/fonts.ts, film/src/ui.tsx, film/dev/ui-test.tsx.
- Opening title, chapter title with letter hand-over (13 frames), chapter block + mini map, progress, wire/part/test cards, inset frames, note, captions, end card.

## Next
- Nothing open in ui. lint index.tsx reports 1 type error in src/world.ts:360 (require), not a UI file.

## Problems
- Opacity on a zero-size wrapper div is ignored by the renderer: wrap groups in AbsoluteFill.

## Decisions
- inter-ui, not @fontsource/inter: full glyph set (arrow, ohm).
- Wire length shown as "cut N mm" from data.json mm (= path + 14 mm, ends included).
- Opening title = first 'title' beat in ch 0; other 'title' beats = chapter title. End card only if last beat is 'outro'.
- Test card (right column) for kind 'test' or a beat with meter; inset frames hidden then.
- Cards (y 760-910, layout.json) cover the lower 50 px of the action area's left corner.

- Chapter block and counter hidden in lot beats, outro beats and up to the end of the opening title.
- Plates 92 % opaque. Darker gradient behind the opening title.
- Chapter 0 talk headlines: HEADLINE table in ui.tsx, keyed by beat id; a beat's note takes its place. Update the table if beat ids change.

- Test card: plain names (NAMES/partLabel), coloured dot per lit LED, "A 3, B 4, free 7"; jumper lines only where a jumper differs from the previous beat (Add / Move / Take out).
- Part drawings for every kind (VR1/Q1 with leg names); LED pairs show one drawing.
- Headlines added for c0-t24, c0-t25 (show once their notes are gone). Caption W-number strip kept.

- Review findings: bands() reads 2k2/3k3 (dev/ui-bands.mjs: 6 of 6 values ok); µF/Ω/kΩ units; group card lists every part, current one lit (slot = floor(k*n)); test card from beat.steps, hidden when empty; inset labels with + tag; film cap, Q1 top view; shopping list c0-t18; colour key c0-t26/t27.
- Test beats: one director close-up takes the upper square, compact card sits in the lower one (y548-930); two close-ups hide the card. Long inset tabs are shortened to fit one line.
- Group slot matches director: n = floor(k/(0.96/len)), k = local/(dur-1).
- timeline.json now has beat.steps; checked on real frames 20094, 39864, 63242, 93502.

- Chapter 5 test card keeps A, B, free, tens and ones lines above the probe rows.

- Nothing is built yet, so meter readings are examples: test card prints "pass: <rule>" first (passRule in ui.tsx: caption/note, plus table for c1-x04, c3-x02, c3-x04) and marks each reading "example" (24px muted).

- Close-up tabs: always 24px, within their square, hole whole (tabLabel in ui.tsx). dev/ui-labels.tsx measured 2986 labels: 0 too wide, 0 without hole.

- Round 2: card says "available A/B"; meter tabs name both holes, red/black (meterTab, 20 of 20 fit, widest 241px); preview beats get note "Preview, do not fit yet"; lower card starts y548, upper close-up ends y518, no overlap. Lint, verify_ui, ui-labels, ui-bands pass.

## Commands
- from film/: npx kinetograph still dev/ui-test.tsx <frame> -o <png>
- npx kinetograph lint dev/ui-test.tsx
- from film/: npx kinetograph still index.tsx <frame> -o <png>; node ../review/verify_ui.mjs
- node dev/ui-bands.mjs; npx kinetograph still dev/ui-findings.tsx <0..12> -o <png>
- npx kinetograph still dev/ui-labels.tsx 0 -o <png>   (all close-up tabs measured)
