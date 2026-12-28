---
title: "Video Without a Video Model: 9 Open-Source Projects That Generate Film in Code"
difficulty: beginner
roles: [content-creator, designer, developer]
type: guide
duration: 30min
tools: [Claude Code, Remotion, Three.js, Manim, Blender, FFmpeg]
prerequisites: ["en/4-advanced-topics/multimodal-video"]
tags: [AI Video, Code-Generated Video, Open Source, Claude Skills, Remotion, Manim, Blender, Content Creation]
author: "konglong"
created: 2026-12-28
updated: 2026-12-28
version: 1.0
---

# Video Without a Video Model: 9 Open-Source Projects That Generate Film in Code

> These nine projects take a different route: **instead of calling a video model like Sora or Kling, a coding agent writes the imagery as code and renders it frame by frame.** Text, data, and formulas stay exact, changing one word costs no re-roll, and the render bill is mostly your own CPU.

**The division of labor: video models are good at realism and surprise; code rendering is good at accuracy and reproducibility.** For explainers, product demos, data animation, and formula derivations, the code route is usually steadier, cheaper, and easier to revise than a video model.

Details below were checked against each project's GitHub repo and README on 2026-12-28; star counts are from that date. Features and licenses follow each repo's latest notes.

## Quick picker

| Project | One-line role | Core tech | Best for |
| --- | --- | --- | --- |
| [teardown](#1-teardown-3d-mechanical-teardowns) | Name a machine, get an explorable 3D simulator | Three.js + single HTML file | How machines work, part breakdowns |
| [lemo-opuscar](#2-lemo-opuscar-99-film-styles) | A toolbox of 99 code-made film styles | Canvas / WebGL / Blender | Style-driven complete shorts |
| [video-shotcraft](#3-video-shotcraft-product-promo-shots) | 150 2.5D motion shots + beat-synced editing | Remotion | Product promos, web demos |
| [claude-animated-shorts](#4-claude-animated-shorts-vertical-painted-town) | Vertical 2D characters in a 3D painted town | Three.js + Remotion | History and narrative shorts |
| [explainer-video](#5-explainer-video-133-templates) | 133 explainer / product-demo templates | Three.js / Canvas | Knowledge explainers, SaaS launches |
| [huashu-art-motion](#6-huashu-art-motion-36-art-styles) | 36 art-history styles + 9 narration grammars | Canvas / SVG | Art and ink-wash animation |
| [earshot](#7-earshot-922-code-made-sounds) | 922 foley and UI sounds synthesized in code | Python (CPU) | Sound for everything above |
| [Manim & ManimML](#8-manim-manimml-math-and-ai-animation) | Precise math / algorithm / ML animation | Python | Formula derivations, ML visuals |
| [MCP for Blender](#9-mcp-for-blender-ai-drives-blender) | Let an AI model, light, and shoot in Blender | Blender + MCP | Real 3D scenes and animation |

The first seven mostly install as Claude Code / Codex skills; the last two are standalone Python / 3D toolchains.

## 1. teardown: 3D mechanical teardowns

Repo: [elvarofficial/teardown](https://github.com/elvarofficial/teardown) · MIT · JavaScript

Name a machine in plain words (a 4-stroke motorcycle engine, a mechanical watch, a hydraulic excavator arm) and the agent builds it as **one interactive offline HTML page**: the machine runs in the middle, panels around it read live numbers, a button opens the part doing the work, and the page tours itself when idle. Ships with three complete examples: a V8 engine, a Cessna, and a strandbeest.

- Records frame by frame to a 60 fps MP4, with procedural sound mastered to −14 LUFS.
- Requires Node.js 20+; FFmpeg for video, Python 3 for sound.

```bash
npx skills add elvarofficial/teardown -g -a claude-code
# once, in the installed folder:
npm install && npx playwright install chromium
```

Great for "show how this thing works." It is a visual simulation, not engineering-grade CAD — don't read its numbers as real physical parameters.

## 2. lemo-opuscar: 99 film styles

Repo: [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) · mixed license (see below) · JavaScript

A "film made in code" style toolbox: **99 film styles in 15 categories**, each with a short demo made entirely in code and its own style page. Pick a style, bring your story, and the agent directs, draws, scores, and mixes — no video generation, no stock footage.

- Make a style your own (palette, type, pace, signature moves) and keep it, or start from blank.
- Vertical feeds supported at 1080×1920 / 1080×1440; a director flow confirms purpose, platform, and brand colors step by step.
- Bilingual [online gallery](https://lemomo-ai.github.io/lemo-opuscar/) to preview before choosing.

**Mind the license**: code is MIT, demo films are CC BY 4.0, but the style docs (each `STYLE.md`, the director guides) are **CC BY-NC 4.0**. The author additionally grants you permission to use those docs **to make your own films, including commercial and client films** — your film is yours, no credit needed. But repackaging the docs themselves into a paid product or service requires a separate commercial license. Making films with it is fine; reselling its style library is not.

## 3. video-shotcraft: product promo shots

Repo: [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) · Apache-2.0 · TypeScript

Tell Claude Code or Codex "make a promo for my product" and it **captures your real product pages**, animates them with Remotion, cuts to the beat, adds sound design, checks every frame, and hands you an MP4.

- **124 shot recipe cards in 10 categories, 150 shots total**, with a [live gallery](https://vincentwei1021.github.io/video-shotcraft/) to preview, filter, and copy card names.
- A Motion Workbench web UI lets you drag shots and fine-tune; preview and final render are frame-identical.
- One-click export to an **editable JianYing (CapCut CN) draft**: per-shot clips, native caption tracks, separate SFX/BGM tracks (verified on JianYing Pro 11.2 for macOS; Windows untested).
- BGM beat analysis needs `uv` for a one-off Python script.

The smoothest pick for product launches and feature demos; "keep editing in JianYing afterward" is its practical edge over pure-code output.

## 4. claude-animated-shorts: vertical painted town

Repo: [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) · MIT (code and docs) · TypeScript

Drops 2D characters into a colorful 3D town with ink outlines, painted textures, lens blur, gliding cameras, and a march score to make **55–70 second vertical narrative shorts**. Everything renders locally in Remotion via Three.js, no AI video generator. The demo is a 67-second short about the 1831 Broughton bridge collapse.

- Ships a `STYLE_BIBLE.md` **measured from 20 reference shorts**, seven reports on motion, depth, texture, and lighting, and 1,200 reference frames.
- Agents check your frames against the reports; final output is a 2K render and sound mix.
- Watch disk space: every Remotion bundle copies `public/` (~1.3 GB) into a temp folder, so point `REMOTION_TMP` at a large drive.

Reference frames are for studying the look only — story, characters, and voice should be your own. Viral-viewer claims belong to the author's video page, not to something the repo verifies.

## 5. explainer-video: 133 templates

Repo: [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) · MIT · HTML / JS

Recreates the visual styles of big educational channels in pure code: **133 deterministic Three.js / WebGL / Canvas templates**, 100+ inspired by channels like Vox, Kurzgesagt, Fern, and 3Blue1Brown, plus 33 for SaaS 3D launches, CLI demos, and Shorts. Renders 1080p MP4 locally with voice, captions, and sound.

- An [online gallery](https://doorlessai.github.io/explainer-video/) to audition each style.
- Works with Claude Code, Codex, Google Antigravity, and Cursor.
- Templates are deterministic: text, charts, and numbers are drawn by code, so words never garble and editing one word doesn't re-render everything.

The most on-target pick for knowledge explainers, where "accurate text and data" is the core advantage over video models.

## 6. huashu-art-motion: 36 art styles

Repo: [alchaincyf/huashu-art-motion](https://github.com/alchaincyf/huashu-art-motion) · MIT · JavaScript

Turns art-history styles into paintings that move: **36 art-style recipe cards** (Van Gogh, Monet, Dunhuang murals, ancient Egyptian murals, ukiyo-e, 8-bit pixel, and more) plus **9 explainer animation grammars** and 8 parameterized clip types, with reference code for narrated films. The skill instructions and most reference docs are in Chinese.

- The same characters can "travel" across styles: one cat, one table, from a 40,000 BCE cave to 2026, across 35 continuously transitioning scenes.
- Reference implementations for narrated films, with QA such as blank-frame and still-frame detection.

```bash
npx skills add alchaincyf/huashu-art-motion
```

Install only from the official `alchaincyf/huashu-art-motion` repo; same-named skills under other accounts are not published or reviewed by the author.

## 7. earshot: 922 code-made sounds

Repo: [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) · MIT · Python

Gives sound to a coding agent that can't hear: describe what you want in plain words and it picks the best fit from **922 sound designs in 384 families**, then renders a fresh take in code. When the catalogue lacks it, `earshot build` assembles it from recorded parts and rates how well it fits.

- Runs **entirely on local CPU** — no audio model, no GPU, no network; works as a CLI, Python package, MCP server, and Claude Code plugin.
- One-call packs: `ui` (17 interface sounds), `game` (22), `arcade` (16 chip sounds), `film` (17 motion sounds), each set leveled against itself (peaks −1 dBFS, momentary no louder than −14 LUFS, tunable via `--lufs`).
- Sounds you synthesize are yours to use; realistic ones derive from public-domain recordings, each credited in `CREDITS.md`.

```bash
npx skills add Leonxlnx/earshot                                    # the agent skill
pip install "earshot @ git+https://github.com/Leonxlnx/earshot"    # the tool
```

The name `earshot` on PyPI is a different project — install from GitHub. A natural sound companion to projects 1–6.

## 8. Manim & ManimML: math and AI animation

Repos: [ManimCommunity/manim](https://github.com/ManimCommunity/manim) (MIT) | [helblazer811/ManimML](https://github.com/helblazer811/ManimML) (MIT) · Python

The engine behind 3Blue1Brown. **Manim** describes formulas, vector graphics, and 3D surfaces in Python and renders them to animation, fast on an ordinary machine with no discrete GPU. **ManimML** builds on it to visualize common machine-learning concepts (network structure, forward/backprop, convolution, attention) in a few lines.

- Exact control over formulas, coordinates, and transforms — the de facto standard for explaining math, algorithms, and AI.
- Mainstream AI models know Manim syntax well, so agent-written Manim scripts succeed more often than with niche libraries.
- ManimML's last update was in 2024; verify compatibility with newer Manim APIs yourself.

## 9. MCP for Blender: AI drives Blender

Repo: [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) (formerly `blender-mcp`) · GPL-3.0 · Python

Connects Blender to any LLM over MCP so the AI **operates the free, open-source Blender directly**: writes code to model, light, frame, and move the camera, renders animation, pulls free assets from Poly Haven, and inspects the scene from multiple angles. The PyPI package is now `mcp-for-blender`; existing configs need no change.

- A third-party integration, not affiliated with the Blender Foundation; the only official repo is `ahujasid/mcp-for-blender` — don't use ZIPs from other accounts.
- **GPL-3.0**: embedding it into your own closed-source product carries copyleft obligations, so read the terms before commercial use.
- Unlike the "code-drawn 2.5D" projects above, this route produces **real 3D scenes**, suited to work needing true lighting, volume, and camera moves.

## How to choose: three questions

1. **Do you want realism and surprise, or accuracy and reproducibility?** The former points to a video model (see the [AI video workflow](./video-generation-workflow.md)); the latter to the code route here. Explainers, data, formulas, and UI demos are almost always the latter.
2. **What does changing one word or number cost?** In code you edit text and re-render a segment; a video model usually re-rolls the whole clip. For heavily revised content, code wins over time.
3. **Can you use it commercially?** MIT / Apache-2.0 (teardown, video-shotcraft, explainer-video, earshot, Manim) are the easiest; lemo-opuscar lets you make films freely but forbids reselling its style library; MCP for Blender is GPL-3.0, so integrate carefully. **Third-party assets — music, fonts, voice tracks, reference frames — carry their own licenses and do not inherit the main project's.**

## Combining them

These projects chain into one pipeline rather than forcing a single choice:

- Draw **visuals** with explainer-video / video-shotcraft / Manim, add **sound** with earshot, fill **3D shots** with MCP for Blender, and assemble with FFmpeg.
- One Manim formula animation + earshot UI sounds + JianYing captions is already a complete knowledge short.
- To unify the look, set the style first with lemo-opuscar / huashu-art-motion, then push the other tools toward it.

## Next steps

- [AI Video Workflow: From a Five-Second Shot to a Finished Short](./video-generation-workflow.md): generation, review, and editing on the video-model route.
- [Omnimodal AI & Video Generation](./multimodal-video.md): the division of labor between video models and code rendering.
- [The Office Cat: an 18-second animated comic](./work-cat-ai-content-case.md): another zero-drift approach using layered compositing and code.
