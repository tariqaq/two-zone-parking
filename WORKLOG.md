# Work log

What was done on this project, newest day first. Each entry says what changed, how it was checked, and what is still open.
The instruction video itself is not in this repository. It stays on the laptop.

## 2026-12-27: instruction video (in progress)

**Goal.** One long 1080p, 30 fps video in 3D that shows how to wire the whole system, one subsystem at a time: 130 parts and 346 wires, in the six build stages of [the build checklist](docs/5%20Build%20and%20test%20checklist.md). Local male narrator, English captions at the bottom.

| Step | State | Notes |
|---|---|---|
| Read Kinetograph and Cinetic before running them | done | Kinetograph renders the film. Cinetic is the guide for directing, pacing and review. |
| Install Kinetograph 0.4.4 in the video project | done | `kinetograph doctor`: addon loaded, Skia on Vulkan, WebGL through ANGLE on D3D11, WebGPU on the RTX 4060. |
| Test render of a three.js scene, about 1 million vertices with shadows | running | Measures frames per second and tries the NVENC encoder. |
| Local text-to-speech, male voice | running | Free open models only. Candidates are Qwen3-TTS and Kokoro. |
| Script, 3D film, captions | to do | Generated from `source/data.json`, so hole names and colours match the wire list. |
| Review by separate agents, then fixes | to do | |

## Before 2026-12-27

The design was finished in four gates. The results are in `docs/`:

- Gate 1 to 3: chip choice, logic and board layout.
- Gate 4: hole-level wiring of 25 ICs on 5 breadboards, wire list, build checklist and the 3D page. The checks and their results are in the Gate 4 report. Nothing has been built in hardware yet.
