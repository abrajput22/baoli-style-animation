# Baoli Style Animation

For new videos, start with the [project instructions](AGENTS.md) and [animation production guide](ANIMATION_GUIDE.md). They cover narration, scene design, motion checks, approvals and delivery. The original example and build settings below describe the supplied engine. For new explainers use the guide's Gemini Charon default and prefer true 30 FPS.

Open this animation folder in Codex. Start a fresh chat and use `$dig-shorts ideas` or `$dig-shorts <topic>, 45 seconds`. If missing from /skills, paste the following.

> Read .agents/skills/dig-shorts/SKILL.md and follow Pocket Theory's stages for <topic>, <duration>. Use the supplied engine and assets locally. Wait for my character, local voiceover path and shot-plan approval before building. Write an original shot.js here and run node build.mjs.

## Local build

1. For the supplied technical example only, run `node build.mjs --example`. Open example.html in desktop Chrome or Edge.
2. For a legacy example only, use the supplied example build. For production place shot.js in outputs/<name>/work/ and use node kit/build.mjs outputs/<name>/work/shot.js. Follow .agents/skills/dig-shorts/example-shot.txt for LINES, SECONDS, scene, update and SOUNDS. Choose person('builder'), person('woodsman') or person('explorer') in the scene.
3. Open the resulting HTML in the working directory. Use a new shot filename for revisions.
4. Add person selects assets/3d-people.json once per browser storage context. Add voiceover selects local audio each session. Check Storyboard (two frames per sentence), click to close, then Play preview. Download video produces my-short.mp4 at 1080 x 1920, 60 fps. Keep the tab open. Save the final MP4 in outputs/<name>/.
5. For revisions give the sentence number and requested change. Rebuild and check the storyboard again.

Use a current WebGL2 browser with graphics acceleration. Internet needed for jsDelivr (Three.js 0.169.0, Mediabunny 1.66.8 and encoder fallbacks), Poly Haven and Google Fonts. Reload if assets are missing. Export tries H.264 and AAC with fallback encoders. Long renders need RAM and GPU time. No local server, npm install or API key needed.

Keep the original archive in assets and .agents/skills/dig-shorts/LICENSES.txt with the Rocketbox library. The HTML references online assets and does not bundle the voice or people. The workspace is under OneDrive so existing sync settings may apply.

## Updated eight-character workflow

For new shots start with [the cast and component kit](kit/README.md). Run `node kit/build.mjs` and open kit/showcase.html. Choose assets/people-8.json in Add person. Use the original build instructions above for legacy scenes. See [Cloud setup](CLOUD-START.md).


See [prompt template](PROMPT-TEMPLATE.md) for new subjects. The complete eight-person cast is already bundled; no cast rebuild is necessary.
