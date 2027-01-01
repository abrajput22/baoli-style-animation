# Animation production guide for Pavilion

Use this guide for future videos in this project only. Follow the latest explicit user directions and the [Pocket Theory creator skill](.agents/skills/dig-shorts/SKILL.md) before these defaults. Keep global instructions unchanged. Change these preferences only when Abhishek asks to record new feedback.

## 1. Agree on the story and scope

- Record the brief, audience, language, requested duration, approval stage and deliverables. When a demo is requested, deliver the demo first. Wait for explicit approval before producing any longer version. Do not add unrequested scenes or variants.
- Verify factual claims with authoritative sources and keep links in the brief. Write an original story. Label historical reconstructions as illustrative and avoid unsupported details about specific sites.
- Use the supplied Pocket Theory Dig Shorts engine, scene helpers and 3D People for this style. Preserve the original engine, archive, character assets and license notices. Avoid substitute renderers, image slideshows and unrelated effects.
- Plan the narration and environment first. After recording, map each spoken phrase to its real start and end, visible action, actor position, material changes, camera move, lighting, caption and sound cue. Complete the shot plan and required approvals before scene code.

## 2. Build a believable setting

Compose a foreground, working area and distant background. Give the scene a natural horizon and sky, terrain contours, native vegetation, relevant structures, weathered surfaces and familiar scale cues. Keep useful surroundings visible through the camera move. Avoid empty uniform backgrounds, floating decoration and unrelated props.

For historical Indian scenes, choose local village or town forms, period hand tools and clothing, stone, brick, soil, sunlight and regionally appropriate grass and trees. Keep modern machinery and generic Western scenery out. Every shot must visibly demonstrate its spoken idea, even with captions hidden.

## 3. Light the scene

Keep a consistent world-space sun direction. Balance warm exterior daylight with cooler shade, soft ambient fill, subtle contact shadows and highlights on water. Use material texture and depth to separate the surface, cut earth and interior. Check for clipped highlights, crushed shadows, yellow casts, false darkness and flat uniform light. Reduce shadow cost, post-processing and excess detail before compromising motion.

## 4. Show the work

Make each step follow visibly from the last. Remove soil locally as excavation advances. Build masonry on supported courses, keep completed materials in place and contain water at the correct level. Show how each tool is held and where it contacts the work. Check hands, feet, loads, walls, props and body clearance. Avoid instant unrelated replacements. Give each shot a clear subject and action at phone size.

## 5. Keep characters continuous

Previous walking glitches included stops, backward jumps and sudden forward corrections. Check source motion even at a steady frame rate.

- Prefer 30 unique frames per second. Use true 24 FPS only when appropriate. Never duplicate frames to simulate smoothness.
- Use ordered, non-overlapping keys and a continuous world trajectory across shots. Carry distance, heading and pose phase through boundaries. Avoid local clock resets, discontinuous modulo or seek changes, shifted origins, unintended reversals, teleporting and overshoot. Ease starts and stops deliberately.
- Match stride to distance. Plant the supporting foot in world coordinates, clear each tread with the swinging foot and balance the pelvis and arms. If walking cannot be made convincing, stage the person doing useful work in place.
- Evaluate poses deterministically. Restore the unmodified skeleton before applying each frame's procedural controls. Check for accumulated bone offsets, especially when an animation mixer skips unchanged tracks. Compare a direct seek with sequential playback at the same timestamp.
- For every transition at time t, inspect at least the two frames before, the boundary and two frames after at the export frame rate. Include tool changes, contact moments and first and last steps. Use a fixed-camera walking pass to separate camera motion from actor motion. Check for pauses, sliding, jumps, clipping, disappearing characters and unwanted reversals in the encoded file.

## 6. Direct the camera

Open on an immediately readable action. Keep the pace brisk with motivated angles and smooth eased moves. Frame for vertical viewing, including room for legible Hindi captions. Avoid long empty holds, random shake, snap zooms, clipping and abrupt changes of perspective. Never spin the background to conceal static acting. Keep important actions visible throughout transitions.

## 7. Record and sync narration

- Default to Gemini 3.8 Flash TTS with the Charon preset through the project's gemini-tts.mjs. Use a soft, warm adult Indian male voice, natural conversational Hindi, precise Indian pronunciation, brisk storytelling and short breaths. Include the style in the request. Avoid robotic pitch and long pauses.
- Use the user's free-tier project only. The dashboard previously showed 3 requests per minute, 10,000 input tokens per minute and 10 requests per day. Treat these as observed limits, not guaranteed availability. No paid fallback or heavy local TTS.
- Send only the approved actual script and style in one authorized request. No greeting tests or automatic retries. Ask before any repeat. Keep .env and .env.* out of Git except a secret-free .env.example. Never reveal or log a key, include it in a URL, or copy it into outputs.
- Keep the untouched generated WAV in work/ until QA passes. Listen through the last syllable, measure duration and mark speech boundaries before animating. Match visuals, captions and effects to the recording. Adapt the visuals or ask if timing conflicts. Avoid chopped words, forced delivery and repeated generation.
- Use restrained original or licensed ambience and effects. Align impacts, footsteps and water sounds to visible events. Keep speech clear above the mix and check the compressed track for clarity, gaps and clipping. Do not fetch copyrighted music.

## 8. Verify before delivery

1. Reuse existing local tools. Pavilion's Edge previously reported Intel Iris Xe via ANGLE and D3D11. Check the actual WebGL backend for this run. Avoid duplicate installations, heavy dependencies and changes outside the project.
2. Inspect inexpensive rendered samples and a storyboard covering every sentence before export. Review background depth, light variation, costume, scale, subject visibility, object contacts, water, soil and caption contrast. Correct visible issues within the approved scope.
3. Run the motion checks in section 5. Preserve frame cadence by simplifying detail, shadows, depth effects or preview resolution first.
4. Export a separate vertical 9:16 H.264/AAC MP4. Verify playback, dimensions, duration, frame count, frame timestamps and real motion. Inspect decoded frames and listen to decoded audio for pronunciation, sync, effect timing and pauses. Metadata alone cannot verify visuals.
5. Report the measured resolution and frame rate, preview or final status, and any unchecked items or known defects. Never describe a reduced preview as 1080p. On cancellation, stop pending rendering and requests immediately. Do not repeat or revise without authorization.

### 8A. Mandatory geometry and visibility checks for every video

Before export, implement and run a validator for the actual scene. Record the actor roster, intended framing, support surfaces and permitted occlusions in the shot plan. Include explicit regression cases for a worker sinking into a wall and a descending actor disappearing until only feet remain.

1. Evaluate every frame from zero through the last at the exact export FPS. Advance in sequence with the production clock, camera, rig and construction state. Update world matrices, skeletons and camera projection before sampling. Compare deterministic world paths and poses with repeat evaluations. Detect missing actors, nonfinite coordinates, abrupt offsets and unintended reversal.
2. Derive collision shapes from active solid meshes at their actual transforms. Test body capsules or bone volumes against walls, blocks, stairs and floors. Sweep volumes between samples, accounting for moving obstacles and curved paths, to catch tunneling. Refine broad bounding-box hits against oriented bounds or meshes. Allow legitimate surface contact within documented tolerances. For each planted foot, raycast to the intended tread and compare sole height and support footprint. Check swing clearance, torso and pelvis throughout descent.
3. For planned full-body shots check head, shoulders, chest, pelvis, knees and feet against the camera frustum and near/far planes. Test depth and occlusion with rays or rendered actor masks, including hidden or detached meshes. A visible foot cannot establish torso visibility. For intentional framing or occlusion record actor, body region, specific occluder, time interval and reason. Review ambiguous hits before exempting them. Never suppress a whole actor to clear a warning.
4. Save frame count, FPS, actor coverage, tolerances, exceptions and violations in temporary video QA notes. Each violation needs frame index, seconds, actor, object or camera, body region and reason. Fix failures and rerun the entire gate before export. Missing checks or unresolved failures block sign-off. Then visually inspect transition sequences and the entire decoded clip. Report limitations honestly. Passing sampled tests cannot guarantee zero glitches.

[frame-qa.mjs](frame-qa.mjs) provides a reusable frame loop and swept box helper. Supply an independent planned actor list and a scene adapter returning detached snapshots with named body points, current solid bounds, foot support and actual visibility results. Use the helper for static axis-aligned boxes only. Extend the adapter for other geometry, dynamic sweeps, path checks and planned exceptions. Run `node frame-qa.test.mjs` for synthetic regression tests. These tests validate the helper alone.

### 8B. Mandatory upload-friendly delivery for every video

The approved reference is 6.71 MB for 15 seconds at 504×896 and 30 FPS. Default to H.264 video at about 3–4 Mbps and AAC audio at 128–192 kbps. Aim for 5–8 MB per 15 seconds or 10–16 MB per 30 seconds at this resolution. Preserve 30 FPS and distinct frames. Never lower frame rate to save space.

Choose bitrate for resolution, motion and texture complexity. Increase it for larger frames as needed and check actual file size. Avoid automatic 24 Mbps delivery. If the engine produces a large master, retain it only through QA and make a separately named upload copy using existing Edge, WebCodecs and Mediabunny. Use a separate delivery filename and never overwrite the approved master. Copy compatible AAC when possible. No new installs or paid APIs.

Compare the decoded copy with the master at phone size and full resolution. Check fine construction details, captions, motion, duration, timestamps, frame count, speech clarity and effect sync. Adjust bitrate if quality suffers. Report the selected final file size. Recycle the intermediate master after verification.

## 9. Preserve and hand off

Keep the brief, scene, voice and review artifacts only during production and verification. Report actual checks and limitations in chat. Leave existing projects and global settings untouched. No external file uploads. The authorized Gemini text request is separate from local media processing. Remember that the project is under OneDrive and existing sync settings may apply.

## 10. Reuse the approved cast and assets

Start at [the eight-person kit](kit/README.md) and [component catalog](kit/CATALOG.md). Use the approved skeleton, skin weights, nine embedded clips, animation blending and procedural IK for all people. Never replace them with rigless figures or move rigid body parts to imitate a person. Verify retargeting on the actual new skeleton before use. Preserve original assets, creator credits and license notices. Use modeled Indian outfits when appropriate, including the long garment silhouette and shoulder drape. Recoloring a Western outfit alone is insufficient.

Require the per-frame checks in 8A on the final scene. Check foot and tool placement against actual surfaces, sleeve and hem intersections through bends, sightlines to actors and swept character volumes. Test child reach and steps at the character's scale. Floor correction in the kit assumes a flat plane and cannot validate stair contact or cloth against furniture. Adapt the rig or shot before using unsupported poses. A passed cast smoke test does not clear a scene.

Use instanced repeats, cached local geometry and only relevant high-detail models. Default to 30 FPS. Limit shadow casters to nearby characters and objects whose shadows visibly ground the action. Keep soft ambient fill, depth cues and contact shading. Avoid rendering dynamic shadows from static distant scenery. Asset reuse reduces authoring time. Only timed exports establish actual GPU render speed.

## 11. Delivery folders and dialogue

Create outputs/<name>/work/ for all video-specific work, including source code, assets generated for this clip, temporary audio, previews, QA logs and browser profiles. On failed export or QA preserve diagnostics until the problem is fixed. After successful QA retain ONLY the clearly named final MP4 directly in outputs/<name>/. Verify playback, filename, hash and destination first. Recycle the known temporary files inside that project only after checking resolved paths, links and ownership. Do not retain images or sources unless explicitly asked. Never discard user originals, shared tools, libraries, keys, licenses or unrelated files. Verify that the MP4 hash did not change after cleanup. No new video-specific folders or files at the project root.

For future dialogue projects plan named speakers and distinct voices appropriate to each role. Where supported, use one consolidated Gemini TTS request and one continuous clip with the speaker mapping. Check actual model speaker limits and available quota, never split into extra requests without explicit approval. For single-narrator explainers retain the soft warm Charon default.
