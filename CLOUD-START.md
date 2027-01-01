# Portable setup

Clone the private repository (or extract its complete archive) into your authorized workspace, including .agents. Start Codex in that directory. Read AGENTS.md, ANIMATION_GUIDE.md, kit/README.md and the original Dig Shorts skill. No additional character generation is needed. This project does not provision a cloud environment or sign you in.

Use an existing modern Node runtime (tested with Node 26 on Windows). No npm packages are needed. Run from the extracted root.

    node kit/build.mjs
    node frame-qa.test.mjs
    node gemini-tts.mjs --self-test
    node kit/build.mjs kit/example.js

Open kit/showcase.html or kit/example.html and select assets/people-8.json. For local browser checks point BROWSER_EXE to an installed Chrome, Edge or Chromium executable and run node kit/check.mjs. The host needs WebGL2, fonts including Devanagari and an allowed browser sandbox. Check the renderer before relying on GPU acceleration. Browser codecs, hardware acceleration and performance differ by host. Real cloud execution is unverified. No previous video or project-specific source is bundled. Work only under outputs/<name>/work/ for each new production. After QA keep only the final MP4 in outputs/<name>/.

jsDelivr supplies engine modules and encoders. Google Fonts and Poly Haven supply optional online resources. No remote voice access is required for previewing. Only for an approved new script, set GEMINI_API_KEY as a protected environment secret or a local ignored .env. Never paste it into chat or source. Put the approved text in outputs/<name>/work/ and run node gemini-tts.mjs outputs/<name>/work/filename.txt once. This sends the text and style to Gemini. Check the free-tier project and limits first. No paid fallback. Alternate keys are disabled by default. Only if the provider permits independently authorized projects with separate legitimate quota, populate GEMINI_API_KEY_2 and GEMINI_API_KEY_3 and set GEMINI_ALLOW_INDEPENDENT_PROJECT_FALLBACK=true. The wrapper will use each distinct key at most once for that request, after a specifically identified daily quota-exhaustion HTTP 429; it stops for other errors. Never use alternate credentials to evade restrictions. The archive contains no credentials, browser caches, MP4s or voice-cloning runtime. The TTS self-test uses an in-memory fixture.

For a local PC, copy .env.example to .env, then paste your API key after GEMINI_API_KEY= and save. Do not commit .env. For cloud use its protected secret instead.

The exact versions Three.js 0.169.0, MediaBunny 1.66.8, @mediabunny/aac-encoder 1.66.8, and h264-mp4-encoder 1.0.12 can be provided locally if cloud network restrictions prevent CDN loads. Keep relative module URLs valid when using local packages; use installed Chromium and the existing browser API. The dedicated Dot Cloud was verified with a two-second H.264/AAC export; setup and performance in a different account or machine must be verified independently.
