# No Dawn / Infected Roster Review

Open [No-Dawn.blend](No-Dawn.blend) in Blender 5.3.1. Use the scene selector at the top right to switch between all five infected characters. The file opens in `Backwash • Low crawl`. Press `Numpad 0` to leave camera view and use the middle mouse button to orbit any model.

| Scene | Standalone Blend | Contents |
| --- | --- | --- |
| `Backwash • Low crawl` | [Backwash.blend](Backwash.blend) | Upgraded Pass 02 crawl study, three translucent amber reservoirs with submerged tissue cores, runoff, and sculpted floor slick |
| `Backwash • Neutral` | [Backwash.blend](Backwash.blend) | Editable upright female host, workwear, and separate reservoir geometry |
| `Bulkhead • Motion test` | [Bulkhead-Motion.blend](Bulkhead-Motion.blend) | Upgraded Pass 03 sculpt/shaders on 24 fps 3-clip motion rig with translucent abdominal membrane, leg wraps, and clawed impact arm |
| `Stitch • Web tension` | [Stitch.blend](Stitch.blend) | Preserve-Volume rigged gaunt male host stretching twin-chord dark bio-slime cables between raised and sideways hands |
| `Replay • Arachnid host` | [Replay.blend](Replay.blend) | Preserve-Volume rigged female host in mauve utility jumpsuit with upturned trance pose, dorsal arachnid bulb, and 6 articulated spider legs |
| `Screamer • Vocal rupture` | [Screamer.blend](Screamer.blend) | Preserve-Volume rigged gaunt male host with distended screaming jaw, teeth, saliva strings, and multi-lobed crimson-amber throat vocal sac |

---

## 1. Backwash (Upgraded Pass 02)

Review the [crawl](Backwash.png), [three-quarter reach](Backwash-Reach.png), [neutral turnaround](Backwash-Views.png), [close-ups](Backwash-Details.png), and [equal-height comparison](Backwash-Comparison.png).

Upgrades in Pass 02:
- Replaced opaque dark sacs with translucent amber bio-membrane reservoirs containing recessed `ReservoirCore` organic inner tissue, delicate surface veins, and translucent condensation beads.
- Upgraded skin shading with subsurface scattering and damp clearcoat, refined higher messy bun and hairline transition, stitched sleeve cuffs, and sculpted puddle ripples.

---

## 2. Bulkhead (Upgraded Pass 03)

Review the [comparison](Review-v2.png), [surface close-ups](Detail-v2.png), [turnaround](Turnaround-v2.png), [charge study](Charge-v2.png), [leg coverage](Bulkhead-Legs.png), and [full motion test](Bulkhead-Motion.mp4).

| Frames at 24 fps | Action |
| --- | --- |
| 1–96 | [Walk](Bulkhead-Walk.mp4) |
| 97–192 | [Charge](Bulkhead-Charge.mp4) |
| 193–288 | [Regurgitation](Bulkhead-Goo.mp4) |

Upgrades in Pass 03 (carried into [Bulkhead-v2.blend](Bulkhead-v2.blend) and rebuilt into [Bulkhead-Motion.blend](Bulkhead-Motion.blend)):
- Translucent sepia-umber `BellyMembrane` with recessed `Submerged tissue` depth (eliminating poke-through).
- Reinforced muscular right wrist, curled clawed impact hand, and surface-hugging `Tendons`.
- Stronger brow/jaw anatomy, corrected eyebrow placement, organically feathered beard stubble, finer damp curls, and subsurface damp skin.

---

## 3. Stitch (Web Tension)

Review the [hero render](Stitch.png), [equal-height comparison & silhouette overlay](Stitch-Comparison.png), and [surface close-ups](Stitch-Details.png).

- Built on the realistic male base mesh with gaunt emaciated ribcage/cheek sculpt, elliptical open screaming mouth, wild wet hair with parted bangs, shredded olive workshirt exposing biomass-webbed ribs, torn combat trousers with utility belt, and fitted laced boots.
- Rigged with a 17-bone Preserve-Volume armature (`Stitch_Rig`) into Panel 1's iconic X-frame web-tension stance, stretching twin-chord glossy bio-slime cables and vertical mucus drips directly between his raised right hand and horizontally extended left hand.

---

## 4. Replay (Arachnid Host)

Review the [hero render](Replay.png), [equal-height comparison & silhouette overlay](Replay-Comparison.png), and [surface close-ups](Replay-Details.png).

- Built on the realistic female base mesh with pale veins, darkened orbital hollows, parted lips, and a messy wet chin-length bob framing her upturned trance face.
- Tailored dusty-mauve mechanic's jumpsuit with reflective upper-sleeve arm band, waist belt, and grounded laced combat boots.
- Translucent dorsal arachnid bulb (`ArachnidBulb` + recessed `ArachnidCore`, organic `BackGraft` tendrils, and blister beads) anchoring six curved articulated chitinous spider legs with seamless joint bulbs arcing fore and aft.

---

## 5. Screamer (Vocal Rupture)

Review the [hero render](Screamer.png), [turnaround](Screamer-Views.png), and [surface close-ups](Screamer-Details.png).

- Built on the realistic male base mesh with gaunt hollowed frame, elliptical hyper-distended screaming jaw, upper/lower teeth rows, stretching saliva strands, wild wet hair, torn open slate jacket, utility belt, dark trousers, and combat boots.
- Signature multi-lobed translucent crimson-amber vocal resonance pouch (`VocalResonanceSac` + recessed `VocalTissueCore` + surface veins) erupting from the ruptured throat and sternum, posed in an arched back-thrown shriek with bare clawed hands raised beside the temples.

---

## Production Status

All five hosts use the realistic body meshes from [Blender’s Human Base Meshes bundle 1.4.1](https://download.blender.org/demo/asset-bundles/human-base-meshes/). Each `.blend` file and the combined `No-Dawn.blend` pack their own geometry and procedural materials. Production retopology, UVs, texture baking, Unreal Engine 5.9 skeletal retargeting (`HostRigProfiles` swap), and gameplay integration are the next pipeline stage.
