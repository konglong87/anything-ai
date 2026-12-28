---
title: "AI Video Workflow: From a Five-Second Shot to a Finished Short"
difficulty: beginner
roles: [content-creator, designer, student]
type: tutorial
duration: 1hour
tools: [Seedance, Runway, FFmpeg]
prerequisites: ["en/4-advanced-topics/multimodal-video"]
tags: [AI Video, Video Generation, Storyboard, Video Editing, Content Creation]
author: "konglong"
created: 2026-12-27
updated: 2026-12-28
version: 1.2
---

# AI Video Workflow: From a Five-Second Shot to a Finished Short

> Complete four exercises: generate a five-second product shot, expand the same idea into a three-shot short, decide whether an "AI operating a computer" video is a recording or a synthetic demonstration, then build a new shot from the structure of a reference video.

**The basic division of labor: a language model clarifies the idea, a video model generates imagery, and an editor assembles the finished piece.** These capabilities may live in one product or several. Check the actual interface and documentation of the tools you use.

## A five-step SOP you can follow

Remember the production line as five words: **script → assets → prompts → generation → post-production**. The exercises below test each step separately, which makes the process easier to follow on a first project.

### 1. Write the script

Start with one sentence for the main line, three satisfying beats, and an ending hook. Ask the model for shot-level output instead of a story summary. Each shot should name the scene, people, action, dialogue, purpose, and duration.

```text
Turn this idea into a short video script for AI video generation.

Topic:
Target audience:
Video duration:
One-sentence main line:

Return:
1. One-sentence main line
2. Three satisfying beats
3. Ending hook
4. Storyboard table
5. Scene, people, action, dialogue, and duration for every shot

Give each shot one main action. Avoid too many people, complex camera moves,
or several events happening at the same time.
```

### 2. Build image assets

Create reusable character, scene, and prop assets before generating shots. Keep the image name, character-card name, and prompt reference identical to reduce character drift.

Use a consistent naming pattern:

```text
character_Lin-Xiao_front
character_Lin-Xiao_full-body
scene_office_camera-A
scene_office_camera-B
prop_phone_front
```

For a two-person scene, make a reference board first. Confirm positions, eye lines, lighting, spatial relationships, and camera placement. Store characters, scenes, props, prompts, and generated versions in separate folders.

### 3. Write segmented prompts

Keep each segment around 10 seconds and give each prompt one shot-level job. Use a fixed pattern of **style words + character name + scene name + action + camera words**, with exact image references.

```text
Generate a video shot of about 10 seconds.

Visual style:
Character reference image:
Scene reference image:
Main action:
Facial expression:
Shot size:
Camera movement:
Lighting and color:
Pacing:

Keep the character's appearance, clothing, hairstyle, and scene layout stable.
Perform only one main action.
No captions, watermark, extra text, or brand marks.
```

### 4. Generate the video

Package images by character, scene, and prop before generating. The character-card name must match the image filename, and the prompt must use that same reference name. Generate a low-resolution preview first, then increase resolution after the shot passes review.

Review one shot at a time. Use version names such as:

```text
shot-01-v1.mp4
shot-01-v2.mp4
shot-01-v3-approved.mp4
```

Change one variable per round and write “keep everything else from the previous version unchanged.” This gives you a rollback point and makes each result easier to explain.

### 5. Post-production

Use an editor to remove pauses, arrange shots, add captions, music, and sound effects. Create important text in the editor instead of relying on video generation to render it accurately.

Before export, check lip sync, visual glitches, caption typos, audio levels, and shot transitions. Finish a silent rough cut before adding sound and packaging so problems stay easy to locate.

## Three pitfalls to avoid

### Music and asset permissions

Treat popular music as a style reference until platform and commercial permissions are confirmed. 《囚笼》 can be an atmosphere reference, but should not be assumed to be commercially cleared. Record the source and usage terms for music, fonts, reference clips, and images.

### Likeness and copyright

Review AI-generated celebrity likenesses, photos of real people, famous lines, film clips, logos, and distinctive packaging separately. Before commercial publication, check the applicable local law and platform rules for likeness, copyright, and trademark use.

### Consistency rules

Every prompt should keep the style words, character name, scene name, and camera words. Keep character cards, filenames, and prompt references exactly aligned to reduce drift across shots.

## 1. Prepare your materials

This exercise uses a fictional desktop planter: a white ceramic box with one blue horizontal stripe and a basil plant. Substitute an object you photographed, drew, or otherwise have the right to use.

Create a folder for your work:

```text
my-video/
├── reference.png     # your product reference image
├── shot-01.mp4       # first generated shot
├── shot-02.mp4
├── shot-03.mp4
├── edit.mp4          # silent assembled cut
└── final.mp4         # version with captions
```

Answer four questions before opening a generation tool:

- **Audience**: someone seeing this product for the first time.
- **Subject**: the box, plant, and blue stripe.
- **Action**: the camera moves closer as a leaf gently opens.
- **Success**: one action in five seconds, a stable subject, and a steady ending.

Reference material can explain appearance, composition, or motion; it does not guarantee that a model can reproduce an entire video. Before commercial publication, confirm permission for source footage, music, fonts, logos, and recognizable people.

## 2. Exercise 1: Generate a five-second shot

### Step 1: Turn the idea into a shot description

Give your reference image and this brief to a language model that accepts images. Ask for planning text, not a video:

```text
Using this original product image, write a prompt for one five-second product shot.
The subject is a white ceramic planter with one blue horizontal stripe and a basil plant.
The camera slowly moves from the full product toward a young leaf as it opens.
Keep the box shape, stripe position, and leaf count stable. Use a simple background and no text.
Describe the subject, action, camera, lighting, duration, and unwanted changes separately.
```

If your tool requires English, ask for a translation and check that no subject or action was lost. A model name does not prove a capability; test whether the tool actually accepts your reference and returns the text or video you need.

### Step 2: Generate with a video tool

Use an available video generator such as [Seedance](https://seed.bytedance.com/), [Runway](https://runwayml.com/), or another product that supports image references. Inputs, duration, resolution, and audio options change between products. Use these exercise settings:

| Setting | Value |
| --- | --- |
| Duration | 5 seconds |
| Input | Original reference image and one shot description |
| Motion | One subject action and one slow camera move |
| Output | Preview first; increase resolution after approval |
| Text | Leave it out of generation; add it in the editor |

Generate once before changing the subject, background, lighting, and motion. For difficult scenes, a longer prompt is not necessarily better: fewer simultaneous events are easier to inspect.

### Step 3: Review in order

Pause through the clip rather than judging only its first impression:

- [ ] The planter keeps its shape and the stripe does not drift.
- [ ] Leaves do not multiply, vanish, or pass through the box.
- [ ] The camera moves as requested without an unexplained cut.
- [ ] The final frame is steady enough to connect to the next shot.
- [ ] No unintended text or logos appeared.

If it fails, fix one major issue per round:

```text
Keep the planter, camera, lighting, and duration from the previous version unchanged.
Only slow the leaf action. Keep the same young leaf throughout; add no leaves and do not change its outline.
```

"Make it premium" and "keep trying until I like it" are not acceptance criteria. Describe a change that another person can observe and check.

## 3. Exercise 2: Assemble a 12-second short

Do not ask one generation to carry the entire piece. Write a three-row storyboard, with one job per shot:

| Shot | Duration | Visual job | Connection to the next shot |
| --- | --- | --- | --- |
| 1 | 4 seconds | Show the full planter and establish its appearance | Move slowly toward the plant |
| 2 | 4 seconds | Show one young leaf opening up close | Hold after the action |
| 3 | 4 seconds | Pull back to the full product with space for a caption | Hold for the final second |

Ask the language model for a plan:

```text
Turn this product exercise into three shots with a total duration of 12 seconds.
Give each shot one subject action, and specify duration, framing, action, and camera movement.
Shot 2 continues the camera direction and lighting of shot 1. Shot 3 holds still for one second.
Do not write narration, advertising copy, or product claims. Return a storyboard, not a video.
```

Generate the shots separately and import them into your editor. Assemble them without transitions or music first, so you can tell whether a problem comes from generation, continuity, or finishing. Add captions, precise logos, and important text in the editor rather than relying on generated pixels.

With FFmpeg, you can concatenate three **silent clips with matching codec, resolution, and frame rate**. List them in `clips.txt`:

```text
file 'shot-01.mp4'
file 'shot-02.mp4'
file 'shot-03.mp4'
```

Then run:

```bash
ffmpeg -f concat -safe 0 -i clips.txt -c copy edit.mp4
ffprobe -v error -show_entries format=duration:stream=codec_type,width,height,r_frame_rate -of json edit.mp4
```

If timestamps, audio, or video parameters differ, do not force stream copying. Normalize the settings in your editor and export again. Successful concatenation does not mean the cut works: inspect subject continuity, brightness, and motion direction at each join.

Add one factual caption, such as "Original planter concept demonstration." Music is optional; make sure the piece is understandable while muted.

## 4. Exercise 3: Distinguish real operation from a synthetic demo

A generated video of fast clicks, switching windows, and a spreadsheet filling itself proves only that a model can depict those events. It does not prove control of a computer. Real automation normally uses software interfaces, operating-system permissions, or inspectable tools; it does not need a flurry of mouse movements to look productive.

Use a harmless fictional task: enter three plants and watering dates into a test spreadsheet. Compare a screen recording with a synthetic video and ask:

- [ ] Can you open the application and test file and reproduce the task from the beginning?
- [ ] Are there actual operation logs, tool calls, or output files?
- [ ] Do click positions correspond to the interface changes?
- [ ] Do the pointer, window text, and cell contents remain stable across consecutive frames?
- [ ] Is the piece clearly labeled "synthetic demonstration" or "simulated footage"?

Label a synthetic piece "simulated footage, not an actual operation." Do not present it as evidence of software capabilities or productivity. **Reproducible operations and records**, not a busy or polished screen, are the evidence.

## 5. Exercise 4: Let a reference video drive the generation

The first three exercises start from text. In practice it is often the other way around: **you have a video you like and want to make something "in the same family."** This exercise practices breaking a reference video into reusable structure and rebuilding it with your own subject.

> You can borrow structure (shot order, duration, framing, pacing). You must write the expression yourself (subject, copy, music, imagery). A reference is a spec sheet, not a footage library.

### Step 1: Break the reference into a structure list

Watch the reference with a language model that accepts video input, or pause and log it yourself. Record only structural facts, not content:

| Dimension | What to record | Example (fictional reference: 15-second pour-over coffee) |
| --- | --- | --- |
| Shots | How many | 6 |
| Duration per shot | Seconds each | 2 / 3 / 2 / 3 / 3 / 2 |
| Framing | Close-up / medium / wide | close-up → medium → close-up → top-down → medium → wide |
| Camera | Push / pull / pan / static | push, static, follow, static, pull, static |
| Cut points | On action or after a hold | first four cut hard at the action peak |
| Light and color | Overall tone | warm side light, high contrast |
| Sound | Pace and mood | slow then fast, settles on the final shot |

Models often miscount shots or durations. Pause and check each shot; **trust what you see**.

### Step 2: Swap the subject, keep the structure

Replace the reference's subject with your own product or a fictional object, keeping shot order, duration ratios, framing, and camera moves. Describe "what the reference contains" separately from "what we are making," so the model does not drag the original brand or imagery into the prompt:

```text
The reference has 6 shots of 2/3/2/3/3/2 seconds, framed close-up, medium, close-up, top-down, medium, wide.
Do not write any brand, product, person, line of dialogue, or signature image into the prompt.
Change the subject to a white ceramic planter (blue stripe, one basil plant). Using the same shot order and duration ratios,
write a generation prompt of 5 seconds or less for each shot, with one subject action per shot.
```

### Step 3: Translate "texture" into physical events

"Refreshing," "premium," and "high quality" cannot be checked. Rewrite them as events you can see and count in the frame:

| Vague feeling | Observable physical event |
| --- | --- |
| Refreshing | droplets slide down the glass wall; ice taps the glass |
| Fruity | a fruit piece pops open at the cut surface; juice scatters into beads in slow motion |
| Cream flowing | white fluid creeps down from the rim without breaking at the edge |
| Premium | a highlight sweeps slowly across metal; the camera moves half as fast as usual |

Write the right column, not the left. After generation, check frame by frame: did the event happen, the right number of times, for long enough? Leave sound to the editing step instead of forcing it into the picture.

### Step 4: Iterate in rounds, starting with five seconds

The more complex the shot, the less likely one prompt will finish it. Simple shots take a round or two; large scenes, crowds, or complex camera moves often need three to five. Work by **starting with five seconds and revising one thing at a time**:

- Generate only the key shot first; add other shots once subject and camera work
- Change one variable per round and state "keep everything else from the previous version unchanged"
- Number versions (`v1`, `v2`, ...) and log what changed, so you can roll back
- Save a version you like before continuing

Example revision log:

| Version | Change | Result |
| --- | --- | --- |
| v1 | Initial prompt, 5 seconds | Subject right, camera too fast |
| v2 | Slow the camera only | Speed right, stray text in background |
| v3 | Add "no text in background" only | Usable; use as baseline for other shots |

"Revise one thing at a time" needs a specific place and problem: "the box deforms at second 2" and "two lines of text appeared in the background" are actionable; "not premium enough" is not.

### Step 5: Check your usage boundaries

Borrowing structure is a method; copying expression is a risk. Check before publishing:

| OK to borrow (structure / method) | Do not copy (expression / marks) |
| --- | --- |
| Shot count, duration split, framing order | Original footage, narration, music, sound effects |
| Cut positions, camera direction and speed | Brand names, logos, slogans, packaging design |
| Lighting tone, emotional pacing | Recognizable characters, art design, distinctive scenes |
| Common action types (pour, cut, push-in) | Performers' likeness, original dialogue or captions |

Use original or properly licensed subjects, scripts, copy, and music. This table is a creative self-check habit, not legal advice; consult a professional for commercial releases under your local law.

## 6. Final checklist

| Check | Pass condition |
| --- | --- |
| Subject consistency | Key product or character features stay consistent across shots |
| Motion | No clipping, sudden deformation, or unexplained new objects |
| Editing | Camera direction, brightness, and pacing connect naturally |
| Text | Captions are accurate; important text is made in the editor |
| Audio | Music, narration, and effects are licensed and do not obscure essential information |
| Honesty | Synthetic operations, fictional products, and simulated results are clearly labeled |
| Reference use | The reference is used only for structure and pacing; no original footage, music, brand, or characters are carried over |
| Revision log | Versions and per-round changes are saved, so each decision maps to a version |
| Files | Prompts, references, individual shots, and the final export are preserved |

When something fails, narrow the task: one shot, one action, one revision. Keeping failed versions and revision notes is more useful than repeatedly regenerating the entire short.

## Next steps

- [Omnimodal AI and video generation: understand the roles of different modalities and tools](./multimodal-video.md)
- [Office Cat case: build an animation with pose sheets, layered compositing, and pauses](./work-cat-ai-content-case.md)
- [Interactive world models (Chinese): use state changes to test whether a system actually responds to actions](../4-advanced-topics/interactive-world-models.md)
