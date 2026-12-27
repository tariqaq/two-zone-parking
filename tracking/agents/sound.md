# sound
State: effects now timed from the picture (events.json); final mix not made, waiting for the final timeline.
## Done
- common.py, make_sfx.py (17 effects), make_music.py (6 cues), mix.py, make_synth.py, README.md
- cues at -18 LUFS: opening 68.6 s, loop 180 s (seamless), sting 9.2 s, tension 120 s, resolve 12.8 s, finale 98.3 s
- demo: sound/out/demo_30s.wav, -16.0 LUFS, -1.8 dBTP
- synthetic 57.7 min: -16.01 LUFS (ffmpeg ebur128 -16.0), -1.8 dBTP, 225 s, peak RAM 217 MB
- real timeline without voice (62.7 min): -16.2 LUFS, -1.8 dBTP, 238 s; output removed (no voice)
## Next
- run mix.py once voice/lines is complete (38 of ~601 lines seen), check numbers and listen
## Problems / solutions
- pure Python feedback reverb too slow -> generated impulse response + FFT convolution
- one full run died with ArrayMemoryError while other agents worked -> oversampling in 1 s pieces per channel, temp file removed on failure
- 45 lit test beats replayed the release cue -> one release per run of tests
- finale cut off when short on time -> joined part way so the ending is always heard
## Decisions
- everything synthesised (numpy/scipy), additive voices, no partial above 18 kHz
- cue levels in LUFS: wiring -34 (no ducking), talk -27 ducked 10, opening -20 ducked 10
- range without speech is not normalised
- un-building swell: chapter 0 beat that says "lift out"/"backwards" (now c0-l05 at 34 s)
- film is 62.7 min in the current timeline (SPEC says 45-55): for the orchestrator
## Picture timing (review S1, S2)
- build_events.mjs samples director.ts every frame -> film/src/events.json; mix.py reads it (own time formulas removed)
- 1622 events; 200 random landings vs picture and vs beat-clock formulas: 0 frames difference, 0 missing
- contact sounds: 1021, loudest sum -4.4 dB = loudest single (test_events.py)
- a part counts as landed at 0.05 mm above the board
- mix.py refuses an events.json older than timeline.json or director.ts
- make_synth.py timelines now need their own events file (--events)
- review S9 (car/reverse 3 dB under speech) not done: only timing was asked
## Run
- cd sound; node build_events.mjs --test 200; .venv/Scripts/python.exe mix.py
- cd sound; uv venv .venv; uv pip install --python .venv/Scripts/python.exe numpy scipy soundfile
- .venv/Scripts/python.exe make_sfx.py; make_music.py; mix.py [--from S --to S]
