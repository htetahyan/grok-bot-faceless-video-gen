# Grok Bot Faceless Video Gen

A collection of agent skills for making faceless YouTube videos and Shorts with free, local tools (Python/Pillow rendering, FFmpeg, free TTS). Each skill is a `SKILL.md` an AI agent can follow end to end: idea, script, storyboard, render, audio mix, captions, and a draft for human review (never auto-publish).

## Getting started

This repository contains agent workflows, not a standalone Grok bot or a complete video renderer. No Grok account or API is required by the included workflows. See [setup and profile rules](docs/SETUP.md) for prerequisites, portable paths and fresh-checkout instructions.

With Node.js 18 or newer installed, check your environment:

```sh
node scripts/doctor.mjs
```

No npm install is needed for this check. It reports missing tools; it does not install packages, generate videos or call paid services.

## Demo

**What If You Got 1 Million Subscribers Overnight?**

A vertical Short generated with this repo's free/local stickman workflow (Node canvas + FFmpeg and TTS). The original renderer, script, timeline and voice settings were not committed, so this historical demo cannot be reproduced exactly from this checkout. New productions must include their source and build instructions.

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

## Development checks

Run `node --test tests/doctor.test.mjs` to test the dependency checker. A successful doctor report means tools are available, not that a complete video pipeline has been validated.
