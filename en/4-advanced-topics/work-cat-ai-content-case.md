---
title: "The Office Cat: From AI Illustrations to an 18-Second Animated Comic"
difficulty: intermediate
roles: [content-creator, designer, programmer, student]
type: case
duration: 30min
tools: [Jiuan Image, FFmpeg, Kokoro]
prerequisites: ["en/4-advanced-topics/multimodal-video"]
tags: [AI Illustration, AI Video, Multimodal, Content Creation]
author: "konglong"
created: 2026-12-24
updated: 2026-12-24
version: 1.0
---

<script setup>
import WorkCatFilm from '../../.vitepress/theme/cases/WorkCatFilm.vue'
import WorkCatArt from '../../.vitepress/theme/cases/WorkCatArt.vue'
</script>

# The Office Cat: From AI Illustrations to an 18-Second Animated Comic

At 2 a.m., a swarm of bugs crawls out of a server. The alarm goes off. What does the office cat do? Watch the narrated cut, then compare the first cut at 0:11. The film uses Mandarin narration and Chinese titles. An English transcript follows below.

<WorkCatFilm />

The original joke was a single line: “AI works overtime. I sleep.” We used Jiuan Image for the artwork and Python to animate separate layers. The biggest change between cuts was giving the cat a new action: **rolling over**.

## 1. Turn the joke into visible actions

| Time | Action | What the narration adds |
| --- | --- | --- |
| 0–4.60 s | A robot types with alternating hands. | The late hour makes the robot seem diligent. |
| 4.60–8.25 s | Beetles emerge from a server bay. An alarm flashes. | Treat software bugs as newly hatched insects. |
| 8.25–12.56 s | The cat raises its paws and turns away. | Pause after promising a swift response. |
| 12.56–18 s | A second cat signs a report with a wok on its back. | The Chinese idiom “carry the wok” means “take the blame.” |

## 2. Keep the character recognizable

Open an image for a closer look. The top row explores an office cutaway, an apocalyptic city and a combined poster. The bottom row shows the cat sleeping, watching the crash and taking the blame.

<WorkCatArt group="concepts" />

The red pipe in the cutaway delivers bugs straight into the wok. That works on a poster, but it spoils the ending on film. We opened with the keyboard instead.

In the second round, we kept the black ear, orange stripes, yellow checked shirt and blue lanyard. A–C focus on sleep. D–F also show the bug crisis.

<WorkCatArt group="styles" />

**Try it:** Which composition works without a caption? Which would you animate? The floor in D separates two shots, while the book in E invites a close-up.

## 3. Animate a turn with nine poses

Use the first sleeping cat as a reference. Drag the slider to step through the poses and watch the paws, face and tail change position.

<WorkCatArt group="motion" />

Adapt this short prompt for your own character:

```text
Keep the white cat, one black ear, orange stripes, yellow checks and blue lanyard.
Use one fixed camera and scale. Draw a 3 by 3 sheet on white with no grid or text.
Read left to right, top to bottom. Show nine distinct poses in a single roll.
Row 1: on its back, paws up, turning right. Row 2: profile, curl, turn away.
Row 3: back visible, snuggle down, settle facing away.
Leave space around each silhouette. No bed or scenery.
```

Align the **bottom** of each silhouette with the mattress. Centering each pose makes the cat float as it curls up. Start the turn at 10.87 seconds and hold the final pose. The other shots need fewer drawings: isolate the robot’s hands and alternate them, then stagger the beetles as they crawl out of the dark slot.

## 4. Time the punchline

We used [Kokoro ONNX](https://github.com/thewh1teagle/kokoro-onnx) to synthesize the Mandarin voice one phrase at a time. Keeping the response and the reveal separate lets you tune the pause. Read the English version in a straight documentary voice:

> Two in the morning. The AI is still writing code. Within seconds, a fresh brood of bugs is born.<br>
> The alarm sounds. The office cat responds immediately.<br>
> It rolls over.<br>
> The one that stayed awake takes the blame at the next morning’s review.

## 5. Make a silent copy

Select **Silent** above for a ready-to-edit copy. To try the export yourself, download **Narrated** and run [FFmpeg](https://ffmpeg.org/ffmpeg.html) in the download folder:

```bash
ffmpeg -i work-cat-narrated.mp4 -map 0:v:0 -c:v copy -an -movflags +faststart my-silent.mp4
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames -of compact my-silent.mp4
```

Expect a single `video` stream, 720 × 1280 at 30 fps, 540 frames, with no `audio` stream. Watch the roll again at 0:11. Does the joke still land without sound?

[AI video concepts](./multimodal-video.md) · [Content creator guide](../roles/content-creator/README.md)
