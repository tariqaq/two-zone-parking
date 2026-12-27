# voice
State: chapter 0 narrated and checked (34/34). Chapters 1-7 not started. Voice for whole film: Kokoro-82M am_michael, speed 0.95 (Apache-2.0).
## Comparison (same text; RTX 4060 8 GB)
| engine | speed (x realtime) | peak VRAM | words right |
|---|---|---|---|
| Kokoro am_michael / am_fenrir / bm_george | 45 / 37 / 40 | 1.3 GB | all |
| Qwen3 1.7B Aiden / Ryan, 1 line | 0.45 / 0.44 | 5.1 GB | all |
| Qwen3 0.6B Aiden / Ryan, 1 line | 0.47 / 0.46 | 2.9 GB | Aiden 1 wrong (hole -> hold) / all |
| Qwen3 1.7B Aiden, batch 8 / 16 / 32 | 2.6 / 3.5 / 1.3 | 6.1 / 7.7 / 11.3 GB | 31/32 |
- am_michael: f0 116 Hz, ~173 wpm at speed 1.0
## Done
- ch0: lines/c0-*.wav + lines/durations.json, 184.0 s, -18.00 LUFS, peak -1.5 dBFS, 0.88 GB, 14x realtime
- qa.py ch0: s/word 0.27-0.42, f0 108-132 Hz (median 117), MFCC similarity min 0.995, no outliers
## Next
- all 601 lines with lines_all.json (ch0 is skipped), check.py, qa.py; expected ~48 min audio, ~5 min to make
## Problems / solutions
- Qwen needs 5-6 GB for usable speed, over the 4 GB budget with renders sharing the GPU -> Kokoro
- misaki read column "A" as article "uh" -> spoken() forces "ay"
- "Master-rst" and "NEfive hundred fifty-five" garbled -> respelled for speech only (captions keep script text)
## Decisions
- Kokoro is deterministic: a new seed changes nothing. Fix a wrong line in lines/overrides.json: {"id":{"say":"respelling","speed":0.9}}, rerun tts.py
- tts.py defaults: --voice am_michael --speed 0.95
## Commands (cd voice)
- venv/Scripts/python.exe tts.py lines_all.json lines
- venv/Scripts/python.exe -B check.py lines_all.json lines
- venv/Scripts/python.exe qa.py lines_all.json lines
## Handover (21:28)
- script agent now owns voice/lines; voice agent stopped writing there
- last full check: 573/601 match (lines/bad.json, check_report.json); some diffs were text edited mid-run
- open: "A in"/"B in" heard "AN/BN"; c5-w288 "A" heard "age"; c6-w332 "I one to" heard "I won the"
- tts.py spoken() and check.py normalisation updated; lines/overrides.json has c1-p-VR1
- not done: build_timeline, verify_*.mjs, Qwen ch0 comparison
