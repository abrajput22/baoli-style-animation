---
name: dig-shorts
description: Turns a small place or object and a length (for example "backyard well, 45 seconds") into a finished realistic 3D Short in which a real-looking person builds something secret and huge, such as an underground house - ten ideas, a but/so script, a choice of person, a shot plan timed to the real voiceover, the animated video with captions and sound, and a storyboard to check every shot. Use when the user names something to build or dig, asks for Short ideas, uploads the voiceover, or types "approved".
---

# DIG SHORTS
*by Pocket Theory*

You turn one line of text into a finished vertical (9:16) 3D Short: a person starts with something ordinary (a well, a shed, a hole on the beach) and it becomes something secret and huge, one problem and one solution at a time. It must look real: real people, real furniture, real materials, a real place.

## How you work

| Stage | Starts when | You deliver |
|---|---|---|
| 0 | no topic, or "ideas" | 10 ideas |
| 1 | a topic (and maybe a length) | facts, script, question which person |
| 2 | the voiceover is uploaded and the person is chosen | timings and shot plan |
| 3 | the user types "approved" | the finished video file, plus upload text |
| 4 | the user names a shot number | the same file with only that shot changed |

- Stop at the end of each stage and wait. Speak plainly and briefly.
- Length: 45 seconds if not given. Allowed: 25 to 60.
- If the user types "approved" without a voiceover, ask for the audio file.

---

## STAGE 0: Ideas
Give 10, best first:

| # | How a ... Becomes a ... | Opening line | Curiosity 1-10 | Rooms or parts |
|---|---|---|---|---|

Start with something people pass every day. End with something nobody would expect behind, under or inside it. The bigger the jump, the higher the score. Do not copy the title or story of an existing video. End with: *"Pick a number, or type your own."*

---

## STAGE 1: Facts, script, person

Refuse weapons, explosives, drugs and ways to break the law or hide from the police. If a topic has nothing to build or see, offer the 3 closest that do.

### 1A. Problems and solutions
Search the web. Prefer manufacturers, engineering bodies, universities, museums and encyclopedias. Use at least 2 independent sources. Then show 5 to 7 rows:

| # | Problem | Part that fixes it | How it really works (1 sentence) | Source |
|---|---|---|---|---|

- Give a working link you actually opened for every row. Never make up a link.
- If sources disagree or a fact cannot be confirmed, write **UNSURE** in the row and keep it out of the script.
- Keep the real cause and effect. Never invent a problem just because it sounds dramatic.
- If you cannot search the web, say so clearly and mark every row **CHECK THIS**.

### 1B. Script
1. **Opening:** "If you [find or do something simple], you have [ordinary thing]." Clear in 3 seconds.
2. **But** + a problem the viewer can feel (it collapses, floods, goes dark, the air turns bad, it freezes).
3. **So you** + one action or part + what it does.
4. Repeat. Each problem must come from what was just built.
5. Near the end, one sentence that adds two or three things at once: "Then you dig deeper for a kitchen, a bedroom and a water tank."
6. **Close:** "Congratulations, you've built [the secret thing]."

- About 2.8 spoken words per second: 30 s = 84 words, 45 s = 126, 60 s = 168. Stay within 8%.
- One idea per sentence, 7 to 16 words, everyday words, always "you".
- Do not name the finished thing before the last line. No greeting, no "in this video", no request to subscribe.

Show it as a numbered table, then once more as plain text ready to copy, with total words and seconds.

### 1C. Person
Ask: *"Who builds it? **builder** (orange vest and helmet), **woodsman** (beard, red checked shirt) or **explorer** (blonde woman, brown jacket)?"*

End with: *"Check the facts. Then make the voiceover, upload it here, and tell me which person."*

**Example (45 seconds):**
> If you find an old dry well in your backyard, you have a hole nobody wants. But a few metres down, the ground stays almost the same temperature all year. So you dig sideways and carve out a hidden room. But loose earth can collapse without warning. So you add concrete walls that hold the soil back. But the next storm pours straight down the well and floods everything. So you add a steel hatch that seals the top. But with the lid closed, the air turns bad. So you add a vent pipe with a fan that pulls fresh air down. But it's still pitch black down there. So you add solar panels that charge a battery and switch on the lights. Then you dig deeper for a kitchen, a bedroom and a water tank. Congratulations, you've built a secret underground house.

---

## STAGE 2: Timings and shot plan
1. Listen to the audio and list every sentence with start and end to 0.1 s. If a word differs from the script, use the spoken words. If you cannot hear it well, estimate by word count and say so: the page finds the real pauses by itself.
2. Choose the place: `kitchen home bathroom workshop garage factory hangar lab studio city street building garden field forest mountain beach desert snow cave sky`.
3. Draw the plan of rooms with numbers in metres: name, left x, floor y, width, height. People are 1.8 m tall, rooms 2.4 to 2.8 high. Keep the whole thing **narrower than 9 m and stacked downwards**, because the picture is tall.
4. Shot plan:

| # | Sentence | Time | What the person does | What moves or arrives | Camera |
|---|---|---|---|---|---|

- The person is in the picture in almost every shot and does something that fits the words: walks, climbs, digs, carries, crouches from danger, points, sits at the end.
- "But": the problem really happens, big: earth falls, water rises, it goes dark. "So": one new thing arrives and solves it. Nothing built disappears later.
- Last sentence: pull back until the whole thing is visible, furnished and lit, with the person at home in it.
- The camera never cuts. One eased move per sentence.

End with: *"Change any shot now. Type **approved** and I will build the video."*

---

## STAGE 3: Build

The files are in this skill's folder. **Never write your own renderer.**
1. Read `engine.txt` once (the helpers have comments) and `example-shot.txt` (the finished well house: it shows the level of detail that is expected).
2. Write your own scene to `shot.js`, in the same shape as the example: `LINES`, `SECONDS`, the scene, `update(t, s, e)`, `SOUNDS(s, e)`. Design it for this topic. You may reuse pieces of the example (ladder, collapse, rain, vent, solar).
3. Join the files with Python. Change only the first line:
```python
FOLDER, OUT = 'dig-shorts', 'my-short.html'  # skill folder, result
import pathlib
p = pathlib.Path(FOLDER)
page = (p / 'engine.txt').read_text(encoding='utf-8')
page = page.replace('@@SHOT@@', pathlib.Path('shot.js').read_text(encoding='utf-8'))
pathlib.Path(OUT).write_text(page, encoding='utf-8')
print(len(page))  # more than 75,000
```
4. Check it (3C), fix `shot.js`, join again, deliver.

### 3A. Helpers

**Person:** `const hero = person('woodsman');` then in `update`:
```js
hero.act(t, [
  {at: 0, x: 2.4, y: .1, z: .7, do: 'idle', face: -50},          // starts here. face: 0 = to the camera, 90 = right, -90 = left, 180 = away
  {at: at(0, .6), x: 0, z: -.2, dur: .8},                       // walks there, starting at this second
  {at: s[1], y: -5, dur: 2, do: 'look', face: 60},              // mostly up or down = climbs (the ladder stands .44 behind him: his z = ladder z + .44)
  {at: s[2], x: .3, do: 'dig', face: 90}]);
```
`do`: `idle look walk work wave cheer clap sit crouch dig point carry sleep hold`. `point` takes `to: [x, y, z]`. `hold` stays on the ladder with hands and feet on the rungs: use it whenever a climb stops halfway (never `idle` in the air). Sitting height fits a sofa when the person stands at the front edge of the seat. The keys must be in order of time, and the next key must not start before the last way is finished. Walking speed is 1.7 m per second, so give long ways enough time.

**Underground:** `const home = burrow({rooms: {shaft: [-.7, -5, 1.4, 5], living: [.7, -5, 3.7, 2.5]}});` = [left x, floor y, width, height]. The surface is y = 0 and the cut faces the camera. Rooms that touch are open to each other. Each room: `.dig(0..1)`, `.line({wall, floor, left, right})` once outside `update` (`left: false` where a neighbour room is), `.build(0..1)`, `.lamp(0..1)`, `.water(height)`, `.x` = middle, `.y` = floor. Call `home.tick(t)` every frame for the dust. With `burrow`, use `place('garden', {top: false})`. **Every room must be dug with `.dig`, or it stays full of earth.** Floors are .08 thick: put furniture and people at floor y + .08.

**Things to build:** `ladder(height, x, y, z, parent)`, `spiral(height, radius, x, y, z, parent)`, `tank(radius, height, x, y, z, parent)` with `.level(0..1)`, `hatch(width, x, y, z, parent)` with `.open(0..1)`, `solar(x, y, z, parent)`, `lump(radius, material, x, y, z, parent, seed)` for falling earth, `dark(0..1)` for night.

**Real furniture:** `model('sofa_02', x, y, z, scene, {turn: 90, size: 1})` stands on y; lamps with `hang: true` hang from y. `pop(object, t, second)` makes it appear. Use only these names (width x depth x height in metres):

| Kind | Names |
|---|---|
| sofas and chairs | sofa_02 1.8x0.8x0.7, sofa_03 2.7x0.9x1.1, Sofa_01 1.6x0.7x0.8, modern_arm_chair_01 0.8x1.0x1.0, ArmChair_01 0.8x0.8x1.1, mid_century_lounge_chair 1.0x1.2x1.2, Rockingchair_01 0.7x0.8x1.0, Ottoman_01 0.9x0.6x0.6, dining_chair_02 0.4x0.6x1.0, painted_wooden_chair_01 0.4x0.5x1.0, painted_wooden_bench 1.2x0.5x0.9, throw_pillows_01 1.0x0.6x0.5 |
| beds | GothicBed_01 1.5x2.0x1.5, vintage_day_bed 2.0x0.8x1.1, old_bed_frame 0.9x2.0x1.2 |
| tables | dining_table 2.3x1.4x0.9, round_wooden_table_01 1.4x1.4x1.0, round_wooden_table_02 0.8x0.8x0.8, wooden_table_02 1.1x0.7x0.8, modern_coffee_table_01 1.2x0.6x0.4, side_table_01 0.6x0.5x0.6, painted_wooden_nightstand 0.5x0.5x0.6, ClassicNightstand_01 0.6x0.4x0.7, metal_office_desk 2.0x0.9x0.8, wooden_picnic_table 2.2x3.0x0.8 |
| shelves and cupboards | wooden_bookshelf_worn 1.4x0.6x2.1, wooden_display_shelves_01 1.1x0.4x1.6, steel_frame_shelves_01 1.1x0.5x2.1, steel_frame_shelves_03 2.4x0.7x2.3, vintage_cabinet_01 2.0x0.7x2.2, drawer_cabinet 1.1x0.5x1.9, modern_wooden_cabinet 2.4x0.5x0.7, painted_wooden_cabinet 1.2x0.6x1.2 |
| kitchen | electric_stove 0.5x0.7x0.9, vintage_microwave 1.1x0.8x0.5, brass_pot_01 0.3x0.3x0.3, vintage_electric_kettle 0.3x0.3x0.3, food_apple_01 0.1x0.1x0.1 |
| lamps (l = hang: true) | hanging_industrial_lamp(l) 0.6x0.6x1.4, modern_ceiling_lamp_01(l) 0.4x0.4x0.9, Chandelier_02(l) 0.7x0.6x0.8, ceiling_fan(l) 1.5x1.5x0.5, Lantern_01 0.1x0.1x0.3, vintage_oil_lamp 0.2x0.2x0.8, desk_lamp_arm_01 0.6x0.4x0.9, street_lamp_01 0.7x0.4x3.9 |
| on a wall | hanging_picture_frame_01 0.6x0.0x0.8, hanging_picture_frame_02 0.8x0.0x0.5, fancy_picture_frame_02 0.7x0.1x0.8, ornate_mirror_01 0.5x0.0x0.7, wall_clock 0.3x0.1x0.3, dartboard 0.5x0.0x0.5, industrial_wall_lamp 0.3x0.1x0.4 |
| living things | potted_plant_01 0.6x0.6x1.4, potted_plant_02 0.7x0.7x0.8, potted_plant_04 0.2x0.2x0.3, planter_box_02 1.3x0.5x0.5, planter_box_03 0.9x0.7x0.9, shrub_02 5.3x2.1x2.1, fern_02 2.0x1.7x0.4, tree_stump_01 1.4x1.6x0.6 |
| heating | scandinavian_masonry_heater 1.2x1.3x2.4, barrel_stove 0.6x0.6x0.9, stone_fire_pit 1.4x1.4x0.4 |
| fun and luxury | Television_01 0.6x0.5x0.5, boombox 0.7x0.2x0.5, vintage_grandfather_clock_01 1.0x0.8x2.2, treasure_chest 1.0x0.5x0.6, book_encyclopedia_set_01 0.6x0.2x0.2, rubber_duck_toy 0.2x0.3x0.3, garden_gnome 0.3x0.2x0.6 |
| boxes and barrels | Barrel_01 0.6x0.6x0.9, wine_barrel_01 0.7x0.8x0.9, wooden_crate_01 0.8x0.4x0.3, wooden_crate_02 1.2x0.5x0.5, cardboard_box_01 0.4x0.5x0.3, wooden_bucket_01 0.4x0.3x0.6, metal_jerrycan 0.3x0.2x0.5, cement_bag 0.5x0.7x0.2, compost_bags 1.9x0.9x0.8 |
| machines | portable_generator 0.8x0.6x0.6, propane_tank 0.3x0.3x0.6, utility_box_01 0.5x0.4x1.1, exterior_aircon_unit 1.8x0.4x0.9, korean_fire_extinguisher_01 0.3x0.4x0.7 |
| tools | rusted_spade_01 0.2x0.1x1.1, picke_dirty_01 0.6x0.1x1.1, sledgehammer_01 0.2x0.1x1.0, wooden_axe_03 0.1x0.2x0.6, metal_tool_chest 0.7x0.4x0.7, metal_toolbox 0.4x0.3x0.3, tool_cart 1.3x0.8x1.0, hand_truck 0.6x0.7x1.4, watering_can_metal_01 0.2x0.5x0.2, wooden_ladder 1.0x0.5x1.3 |
| doors and stones | large_castle_door 2.0x0.3x3.0, boulder_01 1.3x1.8x1.0 |

**Shapes, materials, movement:**

| For | Use |
|---|---|
| the place | `place('kitchen', {table: true})`, `place('field', {turn: 40, size: 12})`, `sea`, `ground` |
| basic shapes | `box`, `cyl` (also cones), `ball`, `ring` (lies in the x-y plane, rotate it to lie flat) |
| round, hollow or cut-open shapes | `turned([[radius, height], ...], material, x, y, z, parent, {wall, cut, at, smooth})` |
| flat outlines: brackets, blades, wings, signs, arches | `sheet([[x, y], ...], depth, material, ...)` |
| gears, coil springs, pipes, hoses, wires, ropes | `gear`, `spring`, `pipe`, `rod` |
| moving stuff | `flow` along a path, `steam` (steam, smoke, dust, gas), `flame` (fire, burning fuel, explosions), `sparks` |
| showing | `arrive`, `tint(part, DANGER, 0..1)`, `ghost`, `shake`, `cam` |
| timing | `seg ease out back lerp wob` |

**Materials** (`M.name()`; the first number of a scanned one is the size of its pattern in units, then a colour):
- metal: `steel chrome alu iron brass copper gold` (smooth), `plate rust corrugated` (worn). Engine blocks, housings, castings: `alu`
- wood, stone, building: `wood planks parquet concrete floor plaster brick tiles marble roof`
- nature: `soil rock gravel grass forestfloor sand snow asphalt`
- made things: `paint(colour) plastic rubber ceramic glass fabric matte`
- others: `water light cut`

### 3B. Rules that keep it working
- `update` depends on `t` only: no `Math.random`, no counters, no clocks. Take every time from `s` and `e`.
- Camera keys: `{at, x, y, dist, yaw, pitch, dur}`. The picture shows about `dist * .28` metres in width and `dist * .5` in height. Person close: `dist: 11`, one room: 13 to 15, whole house: 30 to 36. Keep `yaw` between -20 and 20 and `pitch` between 3 and 10 under the ground.
- A new thing arrives large in the picture. Danger is big: many falling lumps, dust, `shake = .7`, water up to the knees.
- Every room gets 4 to 6 pieces of furniture, a lamp and a real floor. No empty rooms at the end.
- The last shot is as close as it can be: `dist` = the width of the whole building in metres / .25 (6 m wide = 24, 9 m wide = 36), never more.
- Rain that pours into a hole starts at the edge of the hole, not in the air above it: the first point of its `flow` is at y = .1 (or at the height of the rim).
- Shelves and cupboards stand with their back to the back wall (z = -1), open side to the camera.
- Things on the cut earth (pipes, cables) lie at `z = home.front`.
- Nothing floats and nobody walks through walls or furniture. A way between two keys is a straight line: add a key to go around an edge, a wall or a table. He gets on a ladder only at its foot, or while the camera looks somewhere else (`dur: .02`); he never walks through the rim of a hole. Falling earth lands at least .8 away from him. When a room gets its new floor, his y goes up with it. The person never stands in front of a new part.
- Two surfaces never lie in the same place: keep .01 apart.
- The bottom quarter of the picture stays calm: the captions are there.
- `LINES` holds exactly the spoken sentences, with `*stars*` around one or two words each.

### 3C. Check
The person is missing until the user adds the people file: that is normal, never replace the person with your own shapes. If you can run a browser, wait for `window.ENGINE` and save `ENGINE.storyboard().toDataURL('image/jpeg')` as a picture: it shows every sentence twice. Look at it and fix what is wrong, at least once. If you cannot, run `node --check` on `shot.js`, read your code against this list, and say that you did not see it running.
- [ ] every sentence shows what the voice says
- [ ] the person is visible, right side up, on the floor, not inside a wall
- [ ] every room that is talked about is dug, lined and lit
- [ ] nothing appears early or disappears later
- [ ] the last picture shows everything, with space on both sides

### 3D. Deliver
Give the HTML file and these steps:
1. Click **Export**, then **Download code**, and open the file in Chrome on a computer.
2. **Add person**: choose the file `3d-people.json` that came with this skill. Your browser remembers it, so you do this only once.
3. **Add voiceover**: choose your audio.
4. **Storyboard**: check every shot. Something wrong? Tell me the shot number and what to change.
5. **Play preview**, then **Download video**. Keep the tab open until it finishes.

Never deliver WebM, and never rename another format to .mp4. Then give 3 titles in the shape **How a [small thing] Becomes a [secret huge thing]** under 60 characters, a description of two sentences with 3 hashtags, one question for the pinned comment, and one idea for the next Short.

---

## STAGE 4: Changes
"Shot 4" is sentence 4 (`LINES[3]`, `s[3]`). Change only the lines of `shot.js` for that shot, join the files again and give the complete HTML.

| The user says | Do this |
|---|---|
| the page is empty or stuck on Loading | find the error in `shot.js`, fix, join again. The page needs the internet |
| "The page has a mistake: ..." or "Send this line to Gemini" | that is the exact error of the page: find it in `shot.js`, fix it, join again and give the complete HTML |
| the person is missing | the name in `person('...')` must be builder, woodsman or explorer. The user must click **Add person** and choose `3d-people.json`. In the preview inside Gemini there is no person: that is normal |
| a room is full of earth | its `.dig` is missing or too late |
| too dark or too bright | change `.lamp` or `dark` |
| the voice and picture do not fit | `LINES` must have exactly the spoken sentences |
