---
name: stickman-what-if-video
description: >-
  Use when making a stickman 'What If' video (YouTube Short or long-form) with
  free local tools: clean narrative explainer style, script, render, restrained
  audio, captions, draft only.
---
# Stickman "What If" video (free, local)

This makes a stickman "What If" video as a DRAFT. Never publish or upload anything without the owner's explicit approval. Never spend money without asking.

## Style in one line
Clean, narrative-driven, simple. High retention comes from clear progression and strong analogies, not flashy effects.

## 1. Setup
- Read [shared setup and profile rules](../../docs/SETUP.md) first. Default to the calm profile; use the energetic variant only when requested. Explicit user choices override defaults.
- Optional external renderer: clone https://github.com/kaomei/stickman-video-director into a user-selected tools directory. Inspect its current README, SKILL.md, package scripts and B2 style docs before running commands. Record its commit SHA in NOTES.md; do not automatically pull over a working installation. If unavailable, use a local Pillow or canvas renderer.
- Run `node scripts/doctor.mjs` from this repository root. Install only the renderer dependencies selected for this production. Run `npm ci` in an external renderer only when it supplies a package-lock.json; use its documented setup and doctor command if present.
- No paid APIs. Draw stills with code (Pillow or canvas) or use the repo's assets.
- Keep fonts and dependencies outside folders named `dist`, `build`, `out` or `.cache`.
- Reuse reviewed renderer and mix scripts when available. A fresh checkout has no previous production source; create and save it in `<output-root>/<slug>/source/`.

## 2. Script and pacing
- Pick a curiosity-driven "What If" topic with clear stakes.
- Hook (0-3s): open on the most dramatic moment with the stakes stated clearly in one line of narration. Keep it clean, not loud.
- Structure: steady chronological storytelling, setup, then choices, then outcomes (or clear timeline stages). Move cleanly between stages without rushing or dragging.
- Use strong, simple analogies to make numbers and ideas land.
- Leave natural pauses (about 0.6-1.0s) at key decision points and reveals.
- Long-form: after the hook, hold the title card briefly (~2s) so viewers know the video is starting.
- End on a clear payoff, ideally looping back to the opening.
- Lengths: a Short is 30 to 60s at 1080x1920. Long-form is about 5 min at 1920x1080, in chapters.
- Save `SCRIPT.md` and fact notes.

## 3. Visuals
- Simple 2D stickman style with minimal, uncluttered backgrounds and clear, readable characters. Color is welcome (soft palette, no plain blank white), but keep it simple and illustrative.
- Visuals support the story; each shot shows one clear idea.
- Transitions: smooth cuts and basic fades or dissolves. Use light time-lapses for progression (growth, aging, outcomes). Avoid heavy shakes, flashes, punch-zooms and busy particle effects.
- Minimal on-screen text: only short labels or a key number when it truly helps. Let the visuals carry the narrative.
- Correct layering, so props never cover the stickman.

## 4. Voice and captions
- Voice is always primary. Clear, calm, straightforward explainer narration (classic faceless explainer), at a steady pace that matches the visuals.
- Default: local Kokoro-82M with a calm narrator voice (default `am_michael`). TTSMaker (ttsmaker.com) is an optional online alternative; check current availability and usage limits before using it. Keep the same voice across videos, and note it in NOTES.md.
- Pace: slightly slow and clear (1.0x), with natural pauses between sentences.
- Shorts: small, clean captions in the safe area; keep them unobtrusive and refresh the style a little per video.
- Long-form: no burned-in captions; save `.srt` and `.vtt` sidecars only.

## 5. Audio (voice first, music restrained)
- Music is supportive and restrained: subtle ambient, minimal drones, soft pulses or light cinematic underscore only. No strong melodies, sudden hits, lyrics or busy tracks. Use brief cues at the hook, reveal or payoff; no continuous bed in the calm profile.
- It may swell slightly at emphasis moments but stays low: roughly 20-30 dB under the voice, with ducking while the voice speaks.
- Free sources: YouTube Audio Library, Pixabay ambient or documentary packs, CC-BY tracks (credit in AUDIO-CREDITS.md), or own synthesis.
- Sound effects are light and sparse, never covering a word. CC0, CC-BY or FFmpeg synthesis only.
- Final mix: about -14 LUFS integrated, true peak at or below -1 dBTP. Print the stats.

## 6. Check and deliver
- Extract frames and check them yourself. Fix overlaps, cut-off text and sync problems, then re-render.
- Save everything in `<output-root>/<slug>/`: the MP4, `SCRIPT.md`, captions, `NOTES.md`, `AUDIO-CREDITS.md`, `frames/` and `source/`.
- Check the destination's actual attachment limit; target under 200 MB by default and make a `-share.mp4` copy (x264 crf ~24) when needed.
- Report the path, duration, chapters, hook, audio numbers, credits and limitations. Say plainly that you can't hear the mix and a listen is recommended.

## Energetic variant (proven on "GTA 6 real salary" and "1M subscribers overnight")
- MrBeast-style cold open: first frame is the most dramatic moment (no game footage), cuts every ~0.7-1 s in the first 5 s, punch-ins, counter slams, money/notification rain.
- Voice: Gemini TTS (Google AI Studio free tier, a currently supported TTS model selected through `GEMINI_TTS_MODEL`), prebuilt voice `Puck` (light, not deep), per-line style directions (hype / reveal / suspense / twist / calm), natural pauses, then 1.25x with pitch kept (`atempo=1.25`). Check current model access, pricing and account quotas before sending requests; do not assume a free tier or fixed daily limit. Preserve line IDs and verify alignment if batching lines; silence splitting alone can cut natural pauses. Fallback: local Kokoro-82M.
- SFX synthesized locally in code (whooshes on cuts, pops, cha-ching, boom + riser on reveals, record scratch on twists), big hits ~9-12 dB under voice. Music 22-25 dB under voice. Mix -14 LUFS, TP <= -1 dBTP.
- Never commit API keys; read them from env vars (e.g. `GEMINI_API_KEY`) or untracked files.
