# tools (render, snippet, QA)
State: done and tested on the real film (chapter 7: 5374/5374 frames, joined and checked).
## Done
- tools/render.mjs, snippet.mjs, qa.py, lib.mjs, README.md; venv tools/.venv (numpy, pillow).
- spike2 test: 4 segments joined, every pts step equal, chapters, AAC 192k, faststart, cached segments skipped, audio length = video length.
- Real film, chapter 7: 26.8 fps with other agents rendering; qa.py ran (only failure: no out/mix.wav yet).
## Measured (RTX 4060, 1080p, film/index.tsx wire section, 600 frames, mostly quiet GPU), fps jobs x concurrency
- 1x1 33, 1x2 35, 1x4 36, 2x1 46, 2x2 41, 3x1 50, 3x2 33. GPU 61-64 C, VRAM peak 6.1-7.8 GB.
- With other renders running: 14-27 fps.
- NVENC 9M: real rate 8.4 Mbps, PSNR 36.5 dB vs PNG still, text crisp.
## Next
- Full render once director/world/ui/sound are final; render on a quiet GPU.
## Problems
- Concat drifted 0.3 ms at a join; fixed with a duration line per file.
- Under load: textures rewritten mid-render and "memory allocation failed"; render.mjs retries 3 times, then with concurrency 1; rerun resumes.
## Decisions
- Default --jobs 2 --concurrency 1 (nearly as fast as 3x1, less memory). NVENC 9M, draft 4M.
- Segments ~40 s, whole beats, never across chapters. Hash: sources + public + beats + placed state + neighbour beats.
## Commands
- tools/README.md
