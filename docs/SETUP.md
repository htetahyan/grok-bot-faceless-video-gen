# Setup and production profiles

## Fresh checkout
1. Choose one production skill: stickman What If or Burmese kids cartoon. Use clean narrative animation as the default style for other explainers.
2. Run `node scripts/doctor.mjs` (Node.js 18+). FFmpeg and ffprobe are required for video encoding and inspection. Python 3 with Pillow is needed only for a Pillow renderer; Node canvas or browser renderers have their own dependencies.
3. Install the selected renderer using its own instructions. This repository has no bundled renderer or TTS client and no npm dependency installation step. A skill guides an agent to implement or obtain these tools.
4. Select an output directory, default `output/` relative to the repository root. Use `<output-root>/<slug>/` consistently on Windows, macOS and Linux; do not assume a `/workspace` directory.
5. Save the script, shot timeline and reusable renderer source before the full render. For the Burmese workflow, build or obtain the character rig and validate a short movement test first.
6. Render a short sample, inspect captions and characters, and listen to the voice before spending time on the full video.

The doctor checks command availability, not codecs, font shaping, voice quality, API access or complete production readiness. It makes no network requests.

## Resolve overlapping instructions
Explicit user choices take priority. Next use the selected production format, then its selected style variant, then generic style defaults. Choose one row below and record it in NOTES.md; do not mix incompatible defaults.

| Profile | Voice speed | Music | Editing |
|---|---|---|---|
| Calm explainer (default, including stickman) | 1.0x | Brief sparse cues | Readable shots and gentle transitions |
| Energetic stickman (only when requested) | Up to 1.25x, review intelligibility | Low supportive music and stronger cues | Faster cuts and emphasis effects |
| Burmese kids cartoon | 1.0x | Gentle continuous ducked bed | Storybook pacing and audience-specific rules |

Use local Kokoro as the default English voice option. Online services such as TTSMaker, edge-tts and Gemini need internet access and may impose limits. Check current provider documentation and account access before use. Select Gemini's model with `GEMINI_TTS_MODEL`; keep credentials in `GEMINI_API_KEY`. Never include credentials in source, logs or output metadata.

## Reproducible productions
Every new production should include:
- `SCRIPT.md` (or `SCRIPT-my.md`), a shot/timing JSON and captions.
- `source/` with the renderer, rig and mix code, dependency manifests and lockfiles where applicable.
- `NOTES.md` with exact build commands, tool versions, external repository commit SHAs, selected profile, voice/model, dimensions, FPS, measured duration and loudness, and known limitations.
- `AUDIO-CREDITS.md` with source URLs and licences for music and effects.
- Final MP4 and representative QA frames.

Keep generated productions out of Git by default. Commit a small, reviewed example's source explicitly if it is intended to be reproducible by others. Do not describe historical demo media as reproducible until its original inputs are recovered.
