---
name: clean-narrative-animation-style
description: >-
  Use when making any animated explainer or 'What If' video (stickman, flat 2D,
  simple illustrated, paper cutout, etc.), Short or long-form, in a clean
  narrative style with calm narration and sparse music, using free local tools,
  draft only.
---
# Clean Narrative Animation Style (any animation type)

A style and production workflow for animated explainer videos in any visual style: stickman, flat 2D, simple illustrated, paper cutout, minimal motion graphics. Output is always a DRAFT. Never publish or upload without the owner's explicit approval, never spend money without asking, and prefer free and local tools.

Read [shared setup and profile rules](../../docs/SETUP.md) first. This is the default calm style; a selected production skill's format and audience requirements take precedence.

## Core idea
Clean, narrative-driven production. Retention comes from clear storytelling and steady progression, not flashy effects.

## 1. Pick the animation type
- Choose one visual style for the whole video and keep it consistent: stickman, flat 2D characters, simple illustrated scenes, cutout, or minimal shapes.
- Whatever the style, use a simple illustrative look: minimal backgrounds, clear readable characters and objects, and a soft, limited palette.
- Free tools: code-drawn frames (Node canvas, Python Pillow or Cairo), SVG, Remotion or Manim when available, and FFmpeg for encoding. No paid video APIs unless the owner approves.

## 2. Script and structure
- Hook in the first 1 to 3 seconds: open on the most dramatic or curious moment with clear stakes, stated calmly in one line. Hold that opening shot about 2 to 2.5 seconds so it lands.
- Steady chronological storytelling through clear stages: setup, then choices or actions, then outcomes.
- Move cleanly from stage to stage, without rushing or dragging.
- Use simple, strong analogies to make numbers and ideas land.
- Plan natural pauses (about 0.5 to 1.0 seconds) at key decisions and reveals.
- End on a clear payoff, ideally tying back to the opening.
- Fact-check every claim and keep sources in NOTES.md.
- Typical lengths: Shorts 30 to 60s vertical 1080x1920; long-form 3 to 10 min at 1920x1080 in chapters.

## 3. Visuals and transitions
- One clear idea per shot. Visuals carry the story.
- Smooth cuts and basic fades or dissolves. Light time-lapses only for progression (growth, aging, days passing).
- No heavy shakes, flashes, punch-zooms or busy particle effects. A slow push-in is fine.
- Space the cuts so each shot can be read: about 1.5s or more apart, never rapid-fire in the intro.
- Minimal on-screen text: a short label or one key number only when it truly helps.
- Layer correctly, so props never cover characters and text never collides with captions.

## 4. Voice
- Voice is always primary. Clear, calm, straightforward explanatory narration at a steady pace that matches the visuals.
- Default to local Kokoro-82M (`am_michael`). Optional online alternatives include edge-tts `en-US-AndrewNeural`; check current availability, terms and limits. Online TTS requires a network connection and is not a local service. Keep the same voice across a series and note it in NOTES.md.
- Use normal speed (1.0x). Don't speed up the final video. Leave natural pauses between sentences.
- Shorts: small, clean captions in the safe area. Long-form: `.srt` and `.vtt` sidecars, with no captions burned in unless asked.

## 5. Music and sound (sparse and restrained)
- No continuous music bed. Use brief instrumental cues (a few seconds each) only at emphasis moments, such as the hook, a key reveal or the payoff.
- Cues are low and supportive only, well under the voice (about 20 to 30 dB lower), ducked under any words, with soft fades in and out. Never overpower the voice.
- Only ambient or minimal textures: soft pads, drones, gentle pulses or light cinematic swells. No strong melodies, lyrics, sudden hits or busy tracks.
- Free sources: YouTube Audio Library, Pixabay ambient packs, CC0 or CC-BY tracks (credited in AUDIO-CREDITS.md), or locally synthesized tones.
- Sound effects, if any, are light and sparse and never cover a word.
- Final mix: about -14 LUFS integrated, true peak at or below -1 dBTP. Measure and print the stats.

## 6. Check and deliver
- Extract frames (especially the first 6 seconds) and check them yourself. Fix overlaps, clipped text and sync problems, then re-render.
- Save in an output folder per video: the MP4, SCRIPT.md, captions, NOTES.md (sources, voice, tools), AUDIO-CREDITS.md, frames/ and source/.
- Keep files under 200 MB for chat delivery (make a -share.mp4 at x264 crf around 24 if needed). Deliver as a chat attachment or path, not a cloud upload, unless the owner asks.
- Report the path, length, size, hook, mix numbers and credits. Say plainly that a listen is recommended, since the mix was judged by measurements.
