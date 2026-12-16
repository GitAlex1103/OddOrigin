# No Dawn · Session handoff
**December 16, 2026 · Unreal Engine 5.9.0 · 5-Model Infected Sculpt Roster, Graphics, CoD FPS, Zombie Archetypes, K-9 Companion & Co-Op Networking**

## December 16 · Complete 5-Model Infected Sculpt Roster (Blender 5.3.1)

Upgraded the original two infected sculpts (**Backwash** & **Bulkhead**) and built the remaining three roster characters (**Stitch**, **Replay**, and **Screamer**) listed in `No-Dawn.md`. All five models live in `/home/tweek/Documents/Codex/2026-12-15/act-as-a-senior-3d-character/outputs` and are also staged under `SourceArt/Infected/` in this project:

- **Unified scene file**: [SourceArt/Infected/No-Dawn.blend](SourceArt/Infected/No-Dawn.blend) (6 scenes: `Backwash • Low crawl`, `Backwash • Neutral`, `Bulkhead • Motion test`, `Stitch • Web tension`, `Replay • Arachnid host`, `Screamer • Vocal rupture`) + [SourceArt/Infected/No-Dawn.md](SourceArt/Infected/No-Dawn.md).
- **Backwash (Pass 02 upgraded)** (`Backwash.blend`): Translucent amber dorsal reservoirs with recessed `ReservoirCore` tissue cores, delicate veins & condensation beads, subsurface damp skin, higher messy bun & hairline polish, stitched sleeve cuffs, coiled crawl stance, and sculpted puddle ripples.
- **Bulkhead (Pass 03 upgraded)** (`Bulkhead-v2.blend` & rebuilt `Bulkhead-Motion.blend`): Translucent sepia-umber `BellyMembrane` with recessed `Submerged tissue`, reinforced clawed right impact hand with surface-hugging `Tendons`, brow/jaw anatomy, feathered beard stubble, damp skin SSS, and regenerated 24 fps 3-clip motion rig (`Walk 1–96`, `Charge 97–192`, `Regurgitation 193–288`).
- **Stitch (New)** (`Stitch.blend`): Preserve-Volume rigged gaunt male host in shredded olive shirt, torn combat trousers, utility belt, and laced boots, head thrown back screaming with wild wet hair and twin-chord glossy dark bio-slime cables stretched between overhead and sideways splayed hands.
- **Replay (New)** (`Replay.blend`): Preserve-Volume rigged slender female host in dusty-mauve mechanic's jumpsuit with reflective upper-sleeve arm band, upturned trance pose, wet chin-length bob, translucent dorsal arachnid bulb (`ArachnidBulb` + `ArachnidCore` + graft tendrils), and six articulated curved spider legs with seamless joint bulbs.
- **Screamer (New)** (`Screamer.blend`): Preserve-Volume rigged gaunt male host with elliptical hyper-distended screaming jaw, upper/lower teeth rows, saliva strings, torn open slate jacket, bare clawed hands raised beside his temples, and a multi-lobed translucent crimson-amber vocal resonance pouch (`VocalResonanceSac` + `VocalTissueCore` + veins) erupting from the throat and sternum.
- **Next UE 5.9 integration step**: Retopologize, bake normal/albedo/ORM textures, export rigged FBXs, and slot into the modular `HostRigProfiles` table in `Source/NoDawn/Flatline.cpp`.

## December 15 · Goop model handoff to Antigravity

**Art assets only.** The owner wants Antigravity to design the playstyle. The crawler is intended to find a new host and mutate it. The user wants an eight-legged scuttle when free and a longer tentacle pull that carries infected zombies up walls. Movement, selection, transfer, gameplay effects, collision and replication have deliberately been left open. The existing five variants, Worm Host, K-9, input, LAN code, packaging configuration and hospital map were left in place.

- Open **Content → Goop**. Drag **BP_GoopCrawler**, **BP_GoopMantle** or **BP_GoopWallClimb** into a temporary level and simulate for looping in-place previews. None is spawned by the current game.
- **SK_GoopCrawler** has 38 bones. **A_GoopScuttle** is the default 0.6-second spider gait, authored for 46 cm of forward movement. **SK_GoopCrawler_Anim** is a slower alternative. **SK_GoopMantle** has 23 bones. **SK_GoopMantle_Anim** is the 2.4-second anchored collar idle. **A_GoopClimb** is a 1.2-second pull with 82 cm of matching vertical travel, authored for a wall 42 cm in front of the spine. The four sequences animate in place. Antigravity handles displacement, alignment, surface detection and the host pose. Each model also has a static version with three LODs.
- Read [the model guide](SourceArt/Goop/README.md) for dimensions, placement on WardJohn and WardJane, and rig files. The two Blender fit checks used rest poses. Inspect animation clearance including the Boomer scale before integrating with the game. Art previews are studio renders.
- Original source, rigged FBXs, Blender files and static GLBs live in `SourceArt/Goop`. The Blender generators are `Tools/MakeGoop.py`, `Tools/RigGoop.py` and `Tools/GoopTraversal.py`. The Unreal import and preview scripts are `Tools/GoopArt.py`, `Tools/GoopRigArt.py`, `Tools/GoopTraversalArt.py` and `Tools/GoopDisplays.py`. `Tools/CheckGoop.py` verifies saved references. No reimport is needed.
- Linux UE 5.9 import and asset checks only. All four FBX loops matched at their endpoints on reimport. A fresh Unreal load verified all three Blueprints, materials, skeletons, playback flags and both new sequences’ bone motion and endpoints. No gameplay, packaged-build, multiplayer or Windows test was performed for this art pass. The manual playtest below is still pending.
- Pre-pass snapshot of source, config, tools and handoff at `/run/media/tweek/Games/NoDawn-Backups/pre-goop`. The separate Odd Studios announcement and previews are in `/home/tweek/Documents/Codex/2026-12-14/go/outputs`. The website work is local and unpublished.

## Resume here

Work directly in **/run/media/tweek/Games/NoDawn** on Linux, or **G:\NoDawn** on Windows if the Games drive has letter G. The project file is `NoDawn.uproject`. The editor is installed at `~/UnrealEngine-5.9` on Linux. The old project under `work/initial-linux-prototype` and the 0.1 ZIP predate these passes. Preserve the current Games copy. A pre-graphics-pass backup is saved at `/run/media/tweek/Games/NoDawn-Backups/pre-graphics-pass`.

The owner wants a smooth, modern CoD Zombies-style first-person co-op horror game with realistic anatomy/movement, grounded hospital detail, and convincing lighting while staying fast on a **GTX 1080, 16 GB RAM, and Ryzen 7 5700G**. The art budget is $0 (free Fab library assets). Keep one shared project for Windows and Linux.

**First task next session** — Run a full manual solo and 2-player LAN playtest (`./Play.sh host` + `./Play.sh join`) through Wave 3+ (testing the unlockable K-9 companion station by the Police Cruiser, all 5 zombie classes — Walkers, Runners, Sneakers, Fat Boomers, and Worm Hosts — plus Reception unlock, Blood Infusion, RE-style blood scooping, board-pulling, and `G` blood sharing). Verify all three breach routes reach the player with reception open and check chase pathing around vehicles and hospital furniture before expanding the hospital map or retargeting the newly imported character/boss meshes.

## This session (Graphics, CoD FPS, Asset Library & Co-Op Networking)

### 1. Smooth Modern Graphics Pass (GTX 1080-tuned)
- Updated `Config/DefaultEngine.ini` to switch from TAA (`2`) to **TSR** (`r.AntiAliasingMethod=4`) tuned for GTX 1080 (`r.TSR.History.ScreenPercentage=100`, `r.TSR.History.UpdateQuality=2`, flicker rejection enabled, `r.Tonemapper.Sharpen=0.35`), **8x anisotropic filtering**, **temporally smoothed SSR** (`r.SSR.Quality=3`, `r.SSR.Temporal=1`), **multi-scale SSAO**, smooth bloom (`r.BloomQuality=5`), and bounded shadow maps (`1024` point / `2048` CSM). Lumen, Nanite, Virtual Shadow Maps, and Ray Tracing remain off for performance.
- Added repeatable non-destructive polish script `Tools/PolishLook.py`:
  - Upgraded `/Game/M_Surface` and `Content/Palette/MI_*` with PBR `Metallic`, `Roughness`, and `Specular` parameters.
  - Added procedural world-space rain puddles to `M_asphalt_02` (wet reflections, darkened wet albedo, calmer puddle normals, zero extra textures) and roughness variation to concrete, brick, and rusty metal scans.
  - Removed waxy sheen on `M_WardJohn`/`M_WardJane`, refined `M_Cruiser`/`M_Ambulance` paint and matte `M_Tires`, and lifted `M_Patina` so the sidearm reads cleanly in first person.
  - Added `ND_Polish_SkyLight`, 3 `ND_Polish_Refl_*` SphereReflectionCaptures (yard, bay, reception), and an unbound `ND_Polish_PPV` PostProcessVolume (filmic tone curve, grounded SSAO, soft bloom, clean exposure, zero grain/motion blur). Added bulb `SourceRadius` and contact shadows to existing lights, enabled 1 soft shadow-casting ceiling lamp in reception, and tuned `ExponentialHeightFog` (`StartDistance=260`, `FogDensity=0.022`).
- Replaced jagged opaque 1px `DrawLine` HUD rain streaks in `Source/NoDawn/Flatline.cpp` with soft translucent `DrawRect` drops.

### 2. Playability, Pistol Fix & CoD-Style FPS Overhaul
- Fixed `SM_Pistol` facing backward toward the camera (`-90°` base Yaw alignment with camera-space recoil climb, reload dip, melee slash, and barrel-tip muzzle flash `Spark`).
- Imported **Infima Games Free FPS Template** (CC BY 4.0) via `Tools/ImportCoDPack.py` into `/Game/FPS/`: rigged UE5 first-person arms (`SK_FP_Manny_Simple`), suppressed **AAC Honey Badger** (`SK_AssaultRifle`), and 11 FPS animations (`Idle`, `Idle_Aimed`, `Walk`, `Walk_Aimed`, `Run`, `Fire`, `Fire_Aimed`, `Reload`, `Equip`, plus weapon bolt/magazine fire & reload animations).
- Implemented **two firearm slots + dedicated melee**:
  - Slot `1`: Full-auto **AAC Honey Badger** (30-rd mag, 42 body / 95 headshot) with rigged FPS arms & live animations.
  - Slot `2`: **Sidearm Pistol** (12-rd mag, 50 body / 105 headshot). Switch with `1`, `2`, or Mouse Wheel.
  - **Hold `RMB` to Aim Down Sights (ADS)** (FOV `92° -> 68°`, aimed animations, tighter aim sensitivity, fading hip crosshair).
  - **Quick-Knife Melee** bound to `V` and `F` (100 damage sweep). Added expanding dynamic hip crosshair and white body / red headshot & kill hitmarkers.
- Imported **Quixel Megascans** 2K blood masks into `/Game/Blood/` (`M_BloodDrops`, `M_BloodSpatter`), replaced all 96 old placeholder flat cylinder splatters in `/Game/Flatline` with 11 glossy wet crimson deferred decals, and added dynamic kill blood splatters (ring-buffered to 20 decals).
- Imported the animated German Shepherd into `/Game/Hound/` (`SK_Hound`, `A_Hound_Run/Walk/Idle`) and converted it into an **unlockable personal K-9 Companion (`ACompanionDog`)**:
  - Mounted an illuminated **K-9 UNIT — 250 mL** release station (`ND_K9Station_*` at `(460, 560, 0)`) right beside the Police Cruiser in `/Game/Flatline` with a healthy German Shepherd PBR coat (`/Game/Hound/M_K9Dog`) and tactical teal neck collar.
  - Press `E` at the K-9 station with **250 mL** blood to release your own replicated German Shepherd companion (`HasDog`, `K-9 ACTIVE` HUD badge, floating cyan `P# K-9` world tag).
  - Server-authoritative AI: patrols beside its owner (`A_Hound_Idle` / `A_Hound_Walk`), sprints (`A_Hound_Run`, `435 cm/s`) to intercept any entered zombie within `780 cm`, deals `68` bite damage every `0.82s` (crediting kills & blood pools to its owner), teleports if far behind doors, and respawns beside its owner across rounds.
- Implemented **5 distinct zombie archetypes** on `AHostBody` (`Kind` 0–4, replicated, with custom PBR shaders generated by `Tools/MakeEnemyVariants.py`):
  - **Walker (`Kind=0`)**: Classic shambler (`1.0×` round-scaled HP, `0.78–0.96×` speed, 26 dmg).
  - **Runner (`Kind=1`)**: Blood-drenched lean sprinter (`M_RunnerJohn`/`M_RunnerJane`, `0.72×` HP, `1.36–1.52×` speed, tears barricade boards 35% faster, 20 dmg every `0.92s`).
  - **Sneaker / Hunter (`Kind=2`)**: Dark obsidian stealth stalker (`M_Sneaker`, `0.85×` HP, `1.18–1.32×` speed, weaves laterally while closing in, executes a `620 cm/s` **ambush pounce** from `210–440 cm` with clear LOS for 34 dmg).
  - **Fat Boomer (`Kind=3`)**: Heavy bloated toxic tank (`M_Boomer` with pulsing organic bile veins, `1.56×` width, `2.25×` HP, `0.64–0.76×` speed, knockback-resistant, 40 melee dmg). **Explodes on death** (`MulticastBoomerBurst`): deals 35 splash dmg + toxic green bile vignette to survivors within `260 cm`, chains **90 splash dmg** to nearby zombies within `275 cm`, and leaves a **`+240 mL`** blood pool.
  - **Worm Host (`Kind=4`)**: Human-shaped mass of writhing worms (`M_WormHost` animated vertex-displacement WPO shader + 10 animated physical worm-tendril clusters attached to `spine`, `skull`, `armL/R`, `forearmL`, `hips`, `thighR` bones, `1.65×` HP, extended `138 cm` reach, regenerates `+10 HP/s` after 3s unshot, drops a **`+200 mL`** blood pool).
  - Wave spawn progression: Wave 1 = Walkers + Runners; Wave 2 adds Sneakers + Fat Boomers; Wave 3+ adds Worm Hosts.
- Improved zombie combat, movement, health & animations:
  - Generated 5 native Unreal animations via `Tools/MakeZombieAnims.py`: `WardJohn_PullBoard`, `WardJane_PullBoard`, `WardJohn_Attack`, `WardJane_Attack`, and `/Game/FPS/A_FP_HarvestBlood`.
  - Generated 8 additional action animations via `Tools/MakeActionAnims.py`: `WardJohn_BarricadeGrab`, `WardJane_BarricadeGrab`, `WardJohn_Grapple`, `WardJane_Grapple`, `WardJohn_Stagger`, `WardJane_Stagger`, `/Game/FPS/A_FP_GrappleStruggle`, and `/Game/FPS/A_FP_ShoveBreak`.
  - **Barricade Pull-In (`BarricadeGrab`)**: If a survivor gets too close (`< 168 cm`) to a boarded barricade while an infected host is outside, the host reaches through the slats, pulls the player tight against the planks, deals continuous claw damage (`10 HP/s`), and pins them until they rapidly tap **`F`** to shove free (`A_FP_ShoveBreak`, staggering the grabber and pushing the player safely inward with `2.8s` grab immunity).
  - **Close-Range Zombie Grapple & 1/2/3 Pile-On (`Grapple`)**: Entered zombies closing within grab range latch onto the player (`A_FP_GrappleStruggle`, weapon lowered, camera shake), broadcasting an aggro pull (`950 cm`, `+28%` frenzy speed) that draws nearby zombies to pile on:
    - **1 zombie**: Escapable by tapping `F` (`+0.19`/tap vs `0.26/s` decay, `8 HP/s`).
    - **2 zombies**: Much harder but possible — faster decay (`0.56/s`), smaller tap gain (`+0.115`/tap), heavier damage (`15 HP/s`), requiring rapid `F` mashing.
    - **3 zombies**: **Overwhelmed — no self-escape (`48 HP/s`)**; the player goes down unless a co-op teammate or unlocked K-9 companion kills one of the grapplers first (co-op HUD and floating tags flash `GRAPPLED (X/3)!`).
  - **Model-Swap-Ready Rig Table**: Centralized zombie mesh and animation paths in `HostRigProfiles` (`Source/NoDawn/Flatline.cpp`) with automatic fallback clips so replacing `WardJohn`/`WardJane` with new skeletal meshes later only requires updating one table without touching grapple/barricade gameplay logic.
  - Round-scaled CoD Zombies HP (`225 HP` base Wave 1, `300` Wave 2, `375` Wave 3, `450` Wave 4, scaling exponentially after Wave 4), multiplied per archetype, with smooth acceleration, speed-matched walk play rate, and bullet hit-stagger.
  - Physical one-by-one barricade tearing: zombies walk up to the planks, play `PullBoard` while the top remaining plank rattles & pries outward, and rip boards off sequentially (`#4 -> #1`) with tumbling tear-off physics (`MulticastPlankTear`) and slide-in rebuild animation (`MulticastPlankBuild`).
  - Resident Evil-style blood pool harvesting: killed zombies leave grounded crimson blood pools (`ADrop`, replicated `BloodAmount`: `+120 mL` standard, `+200 mL` Worm Host, `+240 mL` Boomer); pressing `E` triggers `A_FP_HarvestBlood` (rifle cants right, left gloved hand scoops crimson sample up in cupped palm, subtle camera dip).
  - Calibrated dead-center ADS sight alignment for both the Honey Badger (`(6, 0, -165.5)`) and Sidearm (`(42, 0, -12.4)`) with a crisp tritium ADS center dot (gold when Blood Infused).
  - Fixed `AFlatlineState::Tick` so downed teammates keep their 22-second revive window across wave transitions (only fully dead players reset), added host facing while attacking, ignored the target survivor in melee LOS checks, and added wall-safe crowd separation and camera standoff.

### 3. Additional Fab Asset Library Imports & Reception Blood Infusion Station
- Imported all remaining downloaded Fab packs via `Tools/ImportAllLibrary.py` into `/Game/Library/` with GTX 1080 texture caps (`2048`/`1024`):
  - `/Game/Library/GASP/`: `SKM_UEFN_Mannequin` + 32 curated core Rifle & Pistol locomotion loops (`Stand_Idle`, `Crouch_Idle`, `Walk`, `Run`, `Sprint`, `Jump_Fall`). Wired `SKM_UEFN_Mannequin` + GASP rifle run as the 3rd-person co-op survivor mesh.
  - `/Game/Library/Rolls/`: 8 directional `RM_Roll_*` animations on `SKM_UEFN_Mannequin_Skeleton`.
  - `/Game/Library/Weapons/SM_Rifle` and `/Game/Library/Monster/SM_Sword`: mounted on an illuminated **Blood Infusion** weapon rack in Reception (`Tools/AddWallRack.py`, `Armory=(2270,-340,110)`). Spending **350 mL** blood upgrades both firearms (`+65%` damage, 45-rd Honey Badger / 16-rd Sidearm mags, gold `+` HUD badge).
  - `/Game/Library/Scavenger/` (`SK_Scavenger` + full PBR maps unpacked from `.unitypackage`), `/Game/Library/Survival/` (`SK_Survival`), `/Game/Library/NoEdge/` (`SK_NoEdge_Human`), `/Game/Library/Monster/` (`SKM_Monster`), and `/Game/Library/Stalker/` (`Stalker_22` + capped 2K/1K `M_Stalker`) — ready for retargeting/placement.
- Imported the second batch of downloaded packs via `Tools/ImportNewDownloads.py` into `/Game/Library/` (all textures capped at 2048/1024 for GTX 1080):
  - `/Game/Library/Weapons/SM_BaseballBat` (barbed-wire & spiked low-poly baseball bat).
  - `/Game/Library/Shotgun/` (`SM_Shotgun`, `SM_ShotgunCartridge`, `SM_ShotgunClip`, `SM_ShotgunKnife`, converted from `.3DS` to `.obj` and imported).
  - `/Game/Library/ZombieMonster/`: rigged `SK_ZombieMonster`, 6 PBR materials (`M_ZM_Armor`, `M_ZM_Belt_Bolts`, `M_ZM_Body`, `M_ZM_Legs`, `M_ZM_Mask`, `M_ZM_Weapon`), and 10 imported animations (`attack1`, `deth`, `deth2`, `idol`, `idol2`, `idol_breathing`, `muscules`, `scream`, `searching`, `walking`).
  - `/Game/Library/BioHound/`: rigged `SK_BioHound` + 6 PBR materials (`Body`, `Head`, `Mouth`, `Mud`, `Teeth`, `Tongue`).
  - `/Game/Library/SirenHead/`: rigged `SK_SirenHead` (5 material slots).
  - `/Game/Library/CryWolf/`: rigged `SK_CryWolf` + materials/textures (23 assets).
  - `/Game/Library/Monster001/`: rigged `SK_Monster001`.
  - `/Game/Library/ZombieFBX/`: `SK_ZombieFBX` (imported as static mesh + textures).
  - `/Game/Library/BMWE24/`: `SM_BMWE24` vehicle prop + 3 PBR paint materials (`M_BMWE24_Default`, `M_BMWE24_Green`, `M_BMWE24_Red`).
  - `/Game/Library/Body2K/`: 19 imported 2K body, eye, and leaf PBR textures (source `.blend` staged under `SourceArt/Library/Body2K/`, alongside `SourceArt/Library/ZombieSchoolgirl/` `.blend` and `SourceArt/Library/ZBrushHighPoly/zombie_combined_highpoly.ZTL` for future export when Blender/ZBrush is available).
- Updated `Config/DefaultGame.ini` cook directories (`/Game/FPS`, `/Game/Blood`, `/Game/Hound`, `/Game/Library`) and carried CC BY 4.0 notices into [Credits.md](Credits.md).

### 4. Linux Stability Fix & Co-Op Networking
- Fixed a Linux freeze (`AudioMixerPlatformInterface Timeout` / Wayland pointer-lock Vulkan deadlock):
  - `Play.sh` now defaults to `SDL_VIDEODRIVER=x11` (XWayland) and avoids duplicate `-ResX`/`-ResY` flags when custom resolution arguments are passed.
  - Throttled and properly parented `Tone()` (`0.085s` min interval) so full-auto fire cannot flood SDL/PipeWire AudioMixer.
  - Preloaded `WardJohn`, `WardJane`, `SK_Hound`, and blood decals in `AFlatlineState::BeginPlay` to eliminate mid-combat `FlushAsyncLoading` stalls.
- Expanded 2–6 player co-op networking:
  - Added 60 Hz LAN net driver and bandwidth settings (`MaxClientRate=100000`) to `Config/DefaultEngine.ini`.
  - Added replicated `SquadId` (`P1`–`P6` assigned in `AFlatlineMode::PostLogin`), live **HOST / CO-OP** HUD badge, compact **Squad Status Panel** (HP, Blood, Kills, Downed timer, Dead), and floating 3D `P#` HP / `REVIVE [E]` teammate markers.
  - Added **voluntary blood sharing (`G`)** (`100 mL` transfer to a nearby living teammate via `Action(10)`).
  - Added `AFlatlineState::MulticastBloodDecal` and `ASurvivor::MulticastShot` so kill blood splatters and teammate gunfire replicate to all clients.
  - Added in-game **`F5`** shortcut to host a LAN listen server from solo play, LAN IP printout in `Play.sh host`, and matching `host` / `join` modes in `Play-Windows.bat`.

### Previous session baseline (kept intact)
- Replaced box-built vehicles with the Madd Game Art hospital kit, SpatialNeglect police cruiser, and Mint ambulance, plus rigged `WardJohn` and `WardJane` infected hosts with revised finger weights. See [model credits](Credits.md) for full attribution.

![Current ambulance courtyard](Flatline.png)

[Reception capture](Triage.png) · [Staged infected encounter](Hosts.png) · [5 Zombie archetypes lineup](Variants.png) · [Unlockable K-9 Unit](K9Unit.png) · [Barricade grab](BarricadeGrab.png) · [2-Zombie grapple](GrappleTwo.png)

## Project and test commands

Run these from `/run/media/tweek/Games/NoDawn` (close extra Unreal Editor windows first to stay within 16 GB RAM).

| Command | Purpose |
| --- | --- |
| `./Play.sh` | Start solo game (1280×720 default; add `-ResX=1920 -ResY=1080` or `-fullscreen`) |
| `./Play.sh editor` | Open the Unreal editor |
| `./Build.sh` | Rebuild the Linux C++ editor module |
| `./Play.sh host` and `./Play.sh join HOST_IP` | Host or join a LAN listen server (UDP port 7777; or press `F5` in-game to host) |
| `Play-Windows.bat [editor\|host\|join HOST_IP]` | Build and launch solo, editor, or LAN co-op on Windows with UE 5.9 + VS C++ tools. Untested on Windows. |

**Controls:** `WASD` Move · `Shift` Sprint · `Space` Jump · `LMB` Fire (hold for full-auto rifle) · `RMB` Aim Down Sights · `V`/`F` Quick Melee · `R` Reload · `1`/`2`/Scroll Swap Weapon · `E` Interact/Revive/Buy · `G` Share 100 mL Blood · `Q` Medkit · `F5` Host LAN · `Enter` Host Retry · `Esc` Quit.

**Automated checks (all passing on current build):**
- **Standalone 8-stage check**: `./Play.sh -nullrhi -nosound -unattended -NoDawnCheck -UseFixedTimeStep -FPS=30 -stdout` → verified **`ND_CHECK PASS stage=8`** with zero mid-combat `FlushAsyncLoading` hitches.
- **Two-process loopback co-op check**: from `/home/tweek/Documents/Codex/2026-12-14/go`, run `bash work/netcheck.sh` → verified **`ND_NET PASS players=2 wave=1 left=6`** in both `host.log` and `client.log` (`P1` and `P2` joined).
- **In-engine art captures**:
  - `./Play.sh -RenderOffscreen -unattended -NoDawnCapture -WardReview -NoScreenMessages` → `Saved/Flatline.png`, `Saved/Triage.png`, `Saved/Hosts.png` (**104–132 FPS** at 720p on GTX 1080).
  - `./Play.sh -RenderOffscreen -unattended -NoDawnCapture -FeatureReview -NoScreenMessages` → `Saved/RifleADS.png`, `Saved/PistolADS.png`, `Saved/HarvestBlood.png`, `Saved/PullBoard.png`.
  - `./Play.sh -RenderOffscreen -unattended -NoDawnCapture -VariantsReview -NoScreenMessages` → `Saved/Variants.png` (all 5 zombie archetypes) and `Saved/K9Unit.png` (K-9 release station + companion dog).
  - `./Play.sh -RenderOffscreen -unattended -NoDawnCapture -GrappleReview -NoScreenMessages` → `Saved/BarricadeGrab.png` and `Saved/GrappleTwo.png`.

Six-player stress testing, Windows compilation, cross-platform Linux↔Windows play, full manual Wave 2+ hound/reception runs, and packaged releases remain unverified.

## Known issues and next priorities

1. **Manual gameplay & pathing verification**: Playtest Wave 1–3 manually (solo + 2-player LAN) to verify K-9 companion pathing/combat and all 5 zombie archetype behaviors (Sneaker pounces, Boomer chain explosions, Worm Host regen, barricade tearing) around vehicles, beds, wheelchair, and open reception doors, and verify zero audio/input freezes under XWayland.
2. **Character & enemy art upgrades**: Retarget `SK_Survival` / `SK_Scavenger` / `SK_NoEdge_Human` onto the UEFN/GASP skeleton to replace the 3rd-person survivor mannequin and add higher-detail zombie variants; add attack and death animations for infected hosts; retarget `SKM_Monster` (or a decimated/LOD-optimized `TEUTHISAN` from Fab) as the Parasite Hunt Boss.
3. **Environment & prop polish**: Revisit the ambulance's soft front texture and the blocky red aid station box in Reception; expand the hospital beyond Reception (second floor, basement, lab, comms, rooftop extraction).
4. **Windows & 6-player profiling**: Test `Play-Windows.bat` compilation and Linux↔Windows LAN play, then profile frame times with 6 players and full waves.
5. **Remaining design systems**: Dropped gear expiring at round end, medical chamber paid early resurrection, biological armor, two serum + two mutation slots, involuntary infection, boss abduction hunts, rooftop helicopter extraction, and 3v3 Rivalry.

## Files and recovery

- [Design.md](Design.md) records the full game rules. [README.md](README.md) covers baseline controls/overview. [Prototype-0.1.md](Prototype-0.1.md) is the historical baseline. [Credits.md](Credits.md) carries required CC BY 4.0 notices.
- `Source/NoDawn/Flatline.cpp` and `Flatline.h` own gameplay, FPS arms/weapons, blood decals, hounds, and co-op networking/HUD. `Tools/Checks.inc` contains the editor-only capture and 8-stage test sequence. `Content/Flatline.umap` is the current level.
- New repeatable editor utilities (all non-destructive to `/Game/Flatline`):
  - `Tools/PolishLook.py` — PBR material pass, rain puddles, SkyLight, reflection captures, contact shadows, and `ND_Polish_PPV`.
  - `Tools/ImportCoDPack.py` — imports `/Game/FPS`, `/Game/Blood`, `/Game/Hound`, and places level blood decals.
  - `Tools/ImportAllLibrary.py` — batch-imports `/Game/Library/` (`Scavenger`, `Stalker`, `Survival`, `NoEdge`, `Monster`, `Weapons`, `GASP`, `Rolls`) with GTX 1080 texture caps.
  - `Tools/ImportNewDownloads.py` — batch-imports the Dec 15 Downloads packs (`SM_BaseballBat`, `Shotgun`, `ZombieMonster`, `BioHound`, `SirenHead`, `CryWolf`, `Monster001`, `ZombieFBX`, `BMWE24`, `Body2K`) into `/Game/Library/`.
  - `Tools/AddWallRack.py` — mounts the Reception Blood Infusion weapon rack (`ND_Armory_*`).
  - `Tools/MakeZombieAnims.py` — generates native `PullBoard`, `Attack`, and `A_FP_HarvestBlood` Unreal animation sequences.
  - `Tools/MakeActionAnims.py` — generates native `BarricadeGrab`, `Grapple`, `Stagger` (zombie rigs) and `A_FP_GrappleStruggle`, `A_FP_ShoveBreak` (first-person arms) animation sequences.
  - `Tools/MakeEnemyVariants.py` — creates PBR materials for `M_K9Dog`, `M_RunnerJohn`/`M_RunnerJane`, `M_Sneaker`, `M_Boomer`, and animated writhing WPO `M_WormHost`, and mounts the K-9 station (`ND_K9Station_*`) beside the Police Cruiser.
- **Do not rerun `Tools/Flatline.py` without a fresh map backup** because it replaces `/Game/Flatline`. Gate, reception, aid, and armory coordinates are also defined in C++.
- No git repository is configured inside `/run/media/tweek/Games/NoDawn`. Pre-session backup is preserved at `/run/media/tweek/Games/NoDawn-Backups/pre-graphics-pass`; take a fresh snapshot before the next major pass.
