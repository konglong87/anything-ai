---
title: "GPT-6.3 Astra Showcase: A Model That Sees, Hears, and Keeps Working"
difficulty: intermediate
roles: [designer, programmer, student]
type: case
duration: 25min
tools: [chatgpt, codex]
prerequisites: ["4-advanced-topics/multimodal-video"]
tags: [GPT-6.3, Astra, Blender, MCP, Audio Understanding, Video Understanding, Persistent Mode]
author: "konglong"
created: 2026-12-16
updated: 2026-12-16
version: 1.0
---

# GPT-6.3 Astra Showcase: A Model That Sees, Hears, and Keeps Working

> In one sentence: GPT-6.3 Astra (released 2026-12-11) adds **native audio understanding, video understanding, and persistent mode**. Every case below builds on one of them.

## What's new

| Capability | In plain words | Cases |
|---|---|---|
| Native audio understanding | Listens to recordings directly, no transcript needed; tone and background sounds become evidence | Car-sound diagnosis, handwriting guessing |
| Video understanding | Inspects frames, replays or zooms into a few seconds, and matches sound to picture | Handwriting, lip reading, 3D replays |
| Persistent mode | Works on one task for hours (sometimes over a day), retrying and checking itself | Blender world building |

Access: pick GPT-6.3 Astra in the ChatGPT desktop app; in Codex use `/model`, and turn on persistent mode with the ∞ button; in the API use model `gpt-6.3-astra` (Responses API; persistent reasoning is beta, up to 24h).

## Case 1: Build "Along the River During the Qingming Festival" in Blender via MCP

**How it works**: this is not an AI video model. Astra writes Python, Blender turns it into a real 3D scene (geometry, materials, lights, cameras), and a renderer draws each frame. You can still move the camera afterwards, and nothing morphs between frames. A community creator reported building the Qingming world in about 3 hours.

**Two setups**

```bash
# 1. Codex drives your open Blender (watch it build live)
uvx mcp-for-blender setup
codex mcp add blender -- uvx mcp-for-blender

# 2. No plugin: script + background command-line render (good for long jobs)
blender -b -P scene.py
blender -b scene.blend -a
```

> MCP for Blender is a community plugin and needs Blender 3.0+. On macOS the binary is `/Applications/Blender.app/Contents/MacOS/Blender`.

**Prompt skeleton**

```text
Using the Blender MCP, build a cinematic 3D "Rainbow Bridge on the Bian River" (Qingming scroll) from scratch and render a
30-second, 24 fps, 720-frame, 4K multi-shot fly-through.

Art rule: all people are mid/far-distance back or side views; no frontal face close-ups.
Work in 5 stages; after each, take a check shot and fix clipping, floating, wrong scale, under/over-exposure before moving on:
1. Scene and landmarks: river, stone embankments, wooden arch bridge, 5-6 boats, eaves buildings, one tavern with full interior
2. Props and people: stalls, baskets, banners; 18-25 Song-dynasty figures with real walk cycles, porters, rowers; feet on the surface
3. Materials and light: PBR materials, warm dawn light + mist, AgX color management, depth of field on close-ups
4. Six cameras switched with timeline Camera Markers, eased moves
5. Self-check and output: test frames at 960x540 first; then 3840x2160, EEVEE Next, H.264 to qingming_4k.mp4;
   save qingming_4k.blend; render all 720 frames with `blender -b ... -a`, monitor progress, verify resolution and duration
```

**Why this works**
- Stages with self-checks turn "make it beautiful" into verifiable steps, which suits persistent mode.
- Low-res test frames first, long render last.
- Command-line rendering avoids MCP single-call timeouts.
- Back-view-only people deliberately avoid the hardest things for models to keep stable (faces, hands).

**Similar cases** (all real Blender 3D, not video models): Sutro Baths reconstruction, London's Crystal Palace, the Wandering Earth 2 space elevator, WALL-E (84 tread links, native 4K), a zero-asset playable 3D open world.

## Case 2: Diagnose a car from its sound

**Demo**: a creator gave Codex an ~11-second engine-bay recording with "What's wrong with this car? Use only what you hear." It answered worn outer CV joint and generated a 3D part animation with a waveform timeline. Across five other clips it diagnosed four correctly; the miss was its second guess.

**Prompt**

```text
This is a recording from a car's engine bay (about 10 seconds). Use only the sound:
1. Give 3 possible faults, ranked, each with the sound features you relied on (rhythm, pitch, relation to RPM)
2. Say what you are least sure about and what extra info would help (cold start? only when turning?)
3. Do not pretend to be certain: this is a first guess, not a repair verdict
```

**Notes**
- Ask for ranked candidates rather than one answer.
- A commenter pointed out the source video's title named the fault, so context leakage cannot be ruled out. Strip titles and filenames when testing.
- Confirm with an actual inspection or service record.

## Case 3: Guess the writing when the pen tip is off camera

**Demos**: the video shows only a hand and the upper pen barrel; paper and tip are out of frame, but pen scratches are audible.
- English: several creators got "Hello World", capitalization included.
- Chinese: creator Yuumi's 10.4s clip took Codex about 12m19s and returned "南昌大学" (Nanchang University), matching what was written.
- Control test: a creator used computer-synthesized writing sounds only and all 8 number guesses failed, which suggests hand motion in the picture is the main clue and sound is supporting evidence.

**How it works**: the picture gives the pen barrel's path, the sound hints when the tip touched paper, and language priors narrow the candidates.

**Prompt (condensed from TechGuyver's public approach)**

```text
I wrote four capital-letter English words in a notebook, one per line, with pauses. The video shows the back of the pen and its scratching;
the tip and page are out of frame. Build a local pen tracker using only my video:
1. Find four writing bursts; track the visible pen frame by frame; estimate contact from scratch sounds; leave gaps where tracking fails
2. Test several pen angles, tip distances and audio offsets; show three plausible paths side by side
3. Export replay.mp4: original on the left, estimated strokes in sync on the right
4. Rank candidate words per line; save the best guess to guess.txt, marking uncertain letters with ?
```

**Note**: a correct answer and a correct stroke animation are different claims. These runs can take minutes to over ten minutes.

## Case 4: Lip reading (guess the speech from mouth shapes)

**Demo**: a Chinese creator tested a silent video; with help from an external lip-reading tool the model matched 40 of 90 characters (about 44%).

**Use it responsibly**
- Many sounds share mouth shapes (b/p/m), so give topic context up front.
- Treat the output as a clue, not a transcript; verify against an authorized transcript or the speaker.
- Only analyze video you have the right to process.

## Turn the cases into your own workflows

| Goal | Input | Key tip |
|---|---|---|
| Diagnose abnormal sounds | Audio clip | Ranked candidates + audible evidence + uncertainty |
| Guess hidden content | Video with sound | Let the model build a tool and visualize intermediate results first |
| Review footage | Game or demo recording | Ask it to replay a few seconds at higher frame rate |
| Long creative builds | Clear goal + checks | Persistent mode, staged, low-res first |

**Three general rules**
1. State what "correct" looks like so the model can iterate.
2. Ask for evidence and confidence with every conclusion.
3. Remove leaking context (titles, filenames, comments) when testing.

## Honest caveats

- Most results are community demos with selection bias; 10+ minute runtimes and ~44% lip-reading accuracy are far from production use.
- Persistent mode can use far more tokens; start small.
- Do not use sound or lip inference to surveil people or infer private information.

## Sources

- OpenAI: [Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)
- OpenAI API: [Using GPT-6.3](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra.md)
- ChatGPT Learn: [GPT-6.3 Astra](https://learn.chatgpt.com/docs/whats-new/gpt-63-astra)
- RickAI: [GPT 6.3 builds whole worlds in Blender](https://rickai.app/resources/gpt-6-3-blender-setup/)
- Atlas Cloud: [GPT 6.3 Astra Handwriting Tests](https://www.atlascloud.ai/blog/tips/gpt-6.3-astra-handwriting)
- TechGuyver: [GPT 6.3 Astra vs. hidden handwriting](https://soulepreneur.com/posts/hidden-handwriting)
- iFeng Tech: [GPT-6.3 Astra blind handwriting and lip reading](https://tech.ifeng.com/c/8yqzZ6c7fUs)
- BeatAPI: [GPT-6.3 Astra Prompt Gallery](https://beatapi.io/gpt-6-3-astra-prompts)

## Related

- [Omnimodal AI & Video Generation](./multimodal-video.md)
- [MCP (Model Context Protocol)](./mcp.md)
