# Grok Bot Faceless Video Gen

A collection of agent skills for making faceless YouTube videos and Shorts with free, local tools (Python/Pillow rendering, FFmpeg, free TTS). Each skill is a self-contained `SKILL.md` an AI agent can follow end to end: idea, script, storyboard, render, audio mix, captions, and a draft for human review (never auto-publish).

## Demo

**What If You Got 1 Million Subscribers Overnight?**

A vertical Short generated with this repo's free/local stickman workflow (Node canvas + FFmpeg and TTS).

[![Demo preview: What If You Got 1 Million Subscribers Overnight?](assets/demo/what-if-1-million-subscribers.gif)](assets/demo/what-if-1-million-subscribers.mp4)

[Watch the full demo (MP4)](assets/demo/what-if-1-million-subscribers.mp4)

## Skills

| Skill | What it makes |
|---|---|
| [`stickman-what-if-video`](skills/stickman-what-if-video/SKILL.md) | Colorful hand-drawn stickman "What If" videos, long-form 16:9 or vertical Shorts |
| [`clean-narrative-animation-style`](skills/clean-narrative-animation-style/SKILL.md) | Clean Narrative Animation Style, for any animation type (stickman, 2D, illustrated), with calm narration and sparse music cues |
| [`burmese-kids-fairy-tale-cartoon`](skills/burmese-kids-fairy-tale-cartoon/SKILL.md) | Made for Kids Burmese classic fairy-tale / fable 2D cartoons: native Burmese script, Gemini narrator + character voices, code-drawn characters with both arms and hands, full YouTube film plus optional Facebook parts. Helper: [`GEMINI-SCRIPT-PROMPT.md`](skills/burmese-kids-fairy-tale-cartoon/GEMINI-SCRIPT-PROMPT.md) |

More skills will be added under `skills/<skill-name>/SKILL.md`.

## Principles
- Free and local first; no paid APIs without asking.
- Drafts only: a human reviews and uploads.
- Real facts only, with sources in each production's `NOTES.md`.
- No secrets in the repo; keys come from environment variables.

## License
MIT
