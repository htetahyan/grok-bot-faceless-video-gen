# Grok Bot Faceless Video Gen

A collection of agent skills for making faceless YouTube videos and Shorts with free, local tools (Python/Pillow rendering, FFmpeg, free TTS). Each skill is a self-contained `SKILL.md` an AI agent can follow end to end: idea, script, storyboard, render, audio mix, captions, and a draft for human review (never auto-publish).

## Skills

| Skill | What it makes |
|---|---|
| [`stickman-what-if-video`](skills/stickman-what-if-video/SKILL.md) | Colorful hand-drawn stickman "What If" videos, long-form 16:9 or vertical Shorts |
| [`clean-narrative-animation-style`](skills/clean-narrative-animation-style/SKILL.md) | Clean Narrative Animation Style, for any animation type (stickman, 2D, illustrated), with calm narration and sparse music cues |

More skills will be added under `skills/<skill-name>/SKILL.md`.

## Principles
- Free and local first; no paid APIs without asking.
- Drafts only: a human reviews and uploads.
- Real facts only, with sources in each production's `NOTES.md`.
- No secrets in the repo; keys come from environment variables.

## License
MIT
