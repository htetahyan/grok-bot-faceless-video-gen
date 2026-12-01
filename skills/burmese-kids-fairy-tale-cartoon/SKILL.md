---
name: burmese-kids-fairy-tale-cartoon
description: >-
  Use when making a Made for Kids Burmese classic fairy-tale or fable cartoon
  (full YouTube film plus optional Facebook parts) with higher-effort 2D
  characters drawn in code, Gemini narrator and character voices, and free local
  rendering. Draft only.
---
# Burmese kids' fairy-tale cartoon (Made for Kids)

Makes one complete classic fairy tale or fable in Burmese as a DRAFT. Never publish or upload without the owner's explicit approval. Never spend money without asking. Prefer free and local tools.

This is not stickman and not a What If explainer. It is a higher-effort 2D storybook cartoon for children about 3 to 8.

Read [shared setup and profile rules](../../docs/SETUP.md) first. This children's format intentionally uses a continuous gentle music bed and overrides the generic calm style's sparse-cue rule.

## What this kind of video is for
- Well-known classic tales and fables that parents already search for, told closely to the familiar plot, with a clear, simple moral. Animal fables and clear moral contrasts (lazy vs hardworking, kind vs greedy, brave vs sneaky) travel well.
- Do not copy general-audience Myanmar animated drama, village serials, or mild-horror cartoon tone. That is a different, not-for-kids genre.
- Original holiday or one-off stories are allowed when the owner asks, but they have less existing search demand than a famous classic title.
- Typical full length is about 8 to 16 minutes. A short classic of about 5 to 7 minutes can still work. Avoid films under about 3 minutes.
- YouTube Shorts are optional and are not the engine of this format. Do not plan the story around Shorts.
- Cadence, when the owner wants a series: about one complete story a week, or every 1 to 2 weeks. Steady catalog plus searchable titles matter more than one epic thumbnail, especially on a new Made for Kids channel (comments off, discovery mostly search, YouTube Kids, and browse).

## 1. Script
If the owner supplies a script, use their Burmese spoken lines verbatim. Do not rewrite them.

Format, one file `SCRIPT-my.md`:

```
# {Burmese title} — script
Target: full video ~N min. (English in parentheses is translation only; not voiced or captioned.)

Scene 1: {Burmese scene title} ({English scene title})
[Visual] {what is on screen, in Burmese}. ({English})
[Narrator] {Burmese line}. ({English})
[{CharacterName}] {Burmese spoken line}. ({English})
```

Rules:
- `[Visual]` lines are animated on screen and never voiced.
- Write Burmese first, natively, never drafted in English and translated. Warm spoken folk-tale narrator (opening with တစ်ခါတုန်းက where it fits; ဟာ; clauses joined with ရင်းနဲ့, တော့, ပြီး, ဒါပေမဲ့, ဒီလိုနဲ့, နောက်ဆုံးမှာတော့). Simple everyday words, correct classifiers and kinship pronouns, natural particles. Unicode, not Zawgyi. No English mixed into the Burmese except names.
- Then run a native-naturalness critic pass. Reject anything that reads as AI-translated.
- Kid-safe: no gore, no real injury on screen, no horror faces, no insults a child would copy. A villain can be sneaky or cartoon-scary. Danger is solved by courage, kindness, or cleverness. End warm, last line is the narrator, with the moral in one or two sentences.
- Hook in the first about 5 to 10 seconds: open on the most dramatic situation (wolf at the door, giant, crocodile grin) and name the problem. Steady pace, neither rushed nor slow. Hold the opening shot about 2 to 2.5s.
- 3 to 5 scenes. Each scene except the last ends on a small turning point. Change the picture every 2 to 4s. One main action per shot.
- Spoken lines short enough for one breath (about 8 to 20 Burmese words). Flag the same object called two different names in the script.
- Ignore stray stock or credit lines in a pasted script. Never use iStock or other copyrighted images.

A reusable Gemini script prompt for this format is in `GEMINI-SCRIPT-PROMPT.md` beside this skill. Keep the owner's approval of the Burmese script before any voice is recorded.

## 2. Plan, then approval gate
- Character bible: look, colours, outfit, personality. Voice cast from Gemini TTS (examples: Narrator Aoede, boy Puck, girl Leda, mother Sulafat, old man Enceladus, giant Charon pitched down slightly, witch Gacrux).
- Cold-open hook built from existing lines or visuals, not new dialogue. Title card. Scene cards from the script's scene titles. End card.
- Shot list with camera, actions, and gestures. Time budget fitted to the target.
- Any invented on-screen wording (subtitle, thumbnail badge) is marked needs-approval. Show the Burmese script, captions, and invented text to the owner before recording.

## 3. Voice
- Gemini TTS is an online dependency. Select a currently supported model with `GEMINI_TTS_MODEL` and verify model access, Burmese support, pricing and quota before recording; do not assume free access. Request must include `contents[].role="user"`. Read `GEMINI_API_KEY` from the environment; never print, echo, log or commit it.
- One take per line, style direction per line, speed 1.0x.
- PCM s16le 24kHz to WAV, trim silence, measure duration. Characters per second: normal about 12 to 15 for Burmese. Re-take outside about 10 to 16, up to a few times, and still flag anything off. Nobody has listened until the owner does; say so.
- Lay a timeline JSON: lines end to end, gaps about 0.35s within a scene and 0.8s between scenes. Visuals sync to the voice.

## 4. Animation (code-drawn 2D, not stickman)
- Canvas 1620x1080 (3:2), 30 fps. Pure functions of time `t`. Same `t` always gives the same picture.
- Flat 2D storybook: thick ink outlines, soft cel shading, warm bright palette, big expressive eyes, blinks, lip-sync from the voice envelope. Real clothes, hair, hands. Prefer daylight or warm light unless the story needs night.
- Use one fixed, reusable character-rig library. This repository does not yet bundle a Burmese cartoon rig. On a fresh setup, implement or obtain the rig first, then review stills and a short movement test before rendering a full story. A coding agent may implement the shared rig; do not generate separate character-drawing code for each scene. Scene files should be shot data (positions, actions, camera, poses) that call the rig.
- Every character always has TWO arms with visible hands, including from the side and during walks, climbs, and holds. Jointed shoulder, elbow, wrist. Hand poses: open, fist, grip, point, cup, wave, pinch. Two-bone IK when a hand must reach a prop.
- Walk and run: opposite arm and leg swing, body bob, feet planted during contact (no sliding). Climb hand over hand. Idle breathing and sway. Head nod on speech. Ease pose blends (easeInOutCubic, at least about 0.25s).
- Layered parallax backgrounds. Myanmar text is not drawn inside the SVG art. Captions and titles are overlaid (Padauk for burned-in captions, a colour per speaker, at most two lines, dark rounded box).
- Never use Grok Build or similar for character animation. Before delivery, check both arms and hands and natural movement on a contact sheet plus hand close-ups.

Reference pattern that has worked: a `web/` folder with `util.js`, `fx.js`, `chars`/`people.js`, `bg.js`, `bgdefs.js`, `scenes_*.js`, `index.html`; `snap.mjs` for stills; `render.mjs` / `render_all.sh` via puppeteer-core and headless Chrome to `frames/%06d.jpg`.

## 5. Audio mix
- Free music only (Mixkit, Pixabay, or similar). Record source and licence in `AUDIO-CREDITS.md`. Gentle continuous bed, ducked under the voice (sidechain), plus soft cues. No lyrics. Nothing scary or harsh for small children. Listen, or clearly say the tracks were chosen from descriptions only.
- Two-pass loudnorm to -14 LUFS integrated, true peak at or below -1 dBTP. Verify with ebur128.

## 6. Outputs
- One continuous full film for YouTube, no part cards inside it. 1620x1080 H.264 + AAC.
- Facebook: if the owner wants parts, cut separate parts (each under 100MB) with their own captions. Also keep a full Facebook encode under 100MB when the same film should work on both. 3:2 so one picture works on YouTube and Facebook.
- Thumbnails:
  - Render a dedicated 16:9 1280x720 shot (laid out wide, not cropped) and a 3:2 1620x1080 cover.
  - Solid top banner with a large Burmese title (2 to 5 words), plus a မြန်မာ / Burmese chip.
  - Bright, high-contrast scene, usually daylight. Show the conflict: hero plus threat, or the magical object with the characters' reaction. Big emotional faces. Keep the centre uncluttered. Kid-safe, no horror faces.
  - Overlay all Burmese text in code with Noto Sans Myanmar and raqm (Pillow raqm is fine). Never let an image model draw the Burmese.
- `COPY.md`: YouTube title, description, chapters with timestamps, tags; Facebook caption per part or full film.
  - Title formula: `[Burmese story name] | [English name] in Myanmar | မြန်မာ ကာတွန်းပုံပြင်`
  - Prefer `ကလေးပုံပြင်` / `မြန်မာ ကာတွန်းပုံပြင်` over `အိပ်ရာဝင်ပုံပြင်` (that search is mostly lullabies).
- Also `NOTES.md` (honest limits, retakes, what still needs an ear check) and `AUDIO-CREDITS.md`.
- Deliver as a chat attachment or file path. Do not upload to Google Drive. Do not post. Uploading, if the owner asks, is a separate step.

## 7. QA before calling it done
- Contact sheet of 24+ frames across every scene, plus a hands close-up sheet. Confirm two arms and hands on every character in every sampled frame, no clipping, captions readable, characters on-model.
- Per-line timing and chars/s report, duration vs target, loudness numbers.
- YouTube settings when someone else later uploads: Made for Kids, Burmese, Film & Animation.

## Suggested classic order (from public peer research, not a promise of views)
Jack and the Beanstalk; Three Little Pigs; Monkey and Crocodile or another animal fable; Little Red Hen or another lazy-vs-hardworking tale; then another classic such as Red Riding Hood, Ugly Duckling, or Cinderella. Recurring gentle characters and Myanmar festival stories are later options once a small catalog of classics exists.
