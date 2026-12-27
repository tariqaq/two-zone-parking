# Sound and narration review (fresh reviewer, 2026-12-27 21:15-21:53)

Script, voice and timeline were still being changed during this review. Figures are from the last state seen (script.json 21:51). Nobody has listened by ear: everything is from transcripts and measurements.

| id | problem | proof | proposed fix | severity |
|---|---|---|---|---|
| S1 | Small-part clicks are wrong: one "part" click per beat, but the film seats non-chip parts one after another | director.ts: w=0.96/n, part lands at kk=0.42; mix.py plays once at seat=0.54*d. 34 multi-part beats; 55 of 80 part beats are >0.3 s off the first landing; worst c6-p-R27+R28+R29+R30: landings 1.7/5.6/9.6/13.6 s, one click at 8.9 s | mix.py: for non-IC groups add one click per part at t+w*(n+0.42)*d, w=0.96/len; chips at drop end 0.52*d | high |
| S2 | Second wire click can come early: the picture runs wires on wireTime(k, rest), mix.py on the plain beat clock | 155 of 346 wires more than 2 frames early, worst 0.64 s (c3-w138, c3-w166, c3-w165, c3-w137, c1-w039). First click is right | use the same start=max(0.34, rest+0.02) mapping in mix.py (export rest from motion()) | high |
| S3 | Voice, script and timeline not yet in step (work in progress) | 21:52: 14 wav durations differ from timeline; c3-w116, c4-t03, c6-w329, c7-x02 longer than their beat (c4-t03 by 1.3 s). Earlier a stale timeline gave 303 overlapping voice pairs; after the 21:50 rebuild 0 | after the last tts run: rebuild timeline, re-run check.py, confirm 0 overflow, then full mix | high (before render) |
| S4 | "Three two point two kilo-ohm pull-ups" is heard as 32.2 k | c6-p-R37+R38+R39 transcript: "32.2 kOhm pull-ups" | say "Pull-ups, three of them, two point two kilo-ohms each" | medium |
| S5 | Film is 74.5 min; SPEC.md says 45-55 | timeline 4469 s | decide: shorten or accept | medium (director) |
| S6 | Letters that sound like words: B as "be", C as "see" | c3-w114 "see 27 over to be 43" (all of 0.8/0.9/1.0 speed); c1-w038, c4-w237 "See 59/31" once. Homophones, so the sound is right; no b/d/e/g or a/8 swap found | optional: "row C" / "row B" in c3-w114 | low |
| S7 | Wire music loop (180 s) repeats about 18 times; 692 wire clicks | music clip list in mix.py | add a second loop variant or drop the music 3 dB more in long chapters | low |
| S8 | A few talk lines are much faster than the rest | chars/s median 9.5; c2-t07 16.0, c3-t04 14.9 | slow to 0.9 in overrides.json | low |
| S9 | Opening: effects come near the voice level for about 1 s | 22 of 876 speech frames with voice less than 3 dB over effects (0-75 s) | lower car/reverse by 3 dB under speech | low |

## Passed
- Wire lines: colour, from, to and order match data.json for all 346 (last run of my transcripts, faster-whisper turbo). Part lines: no wrong hole found; differences are spelling (74LS191, D53D57).
- 209 letter phrases cut out, slowed to 0.8: only 5 differed (c1-w038, c3-w114, c4-w237 homophones; c1-w045 "D56" and c3-w125 "G30" did not repeat in 3 full-line retests: correct). A first try on single letter+number snippets invented text and was discarded.
- Pacing: no clipped start or end, no inner pause over 0.66 s, no lead silence over 0.4 s, gaps between lines 0.55 s or more.
- Mix (review_mix_open/wire/test.wav): -16.0 to -16.1 LUFS, true peak -1.8 dBFS, no clipping (flat factor 0).
- Speech over music, voiced frames, full band / 300-4k: wiring 19.3 / 21.6 dB (target 15); test 18.6 / 19.5; opening 14.6 / 16.2.
- Click files have their onset at 2 ms and mix.py places them 2 ms early, so they hit the computed times exactly (see S1, S2 for the times themselves).
