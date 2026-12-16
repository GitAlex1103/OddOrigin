# No Dawn · Development report
**14 December 2026 · Prototype 0.1 · Unreal Engine 5.9.0 · Flatline**

## Current state

The first Linux development build runs from the Games drive. Players can survive waves in the ambulance courtyard, collect infected blood and buy access to reception. Two local Unreal processes joined the same match. Windows has a build launcher and project configuration. A Windows build, full six-player playtest and packaged releases are outstanding.

**Next milestone:** verify the same playable loop on Windows and Linux with two people. Resolve the round-transition issue below before building out the rest of the hospital. The owner wants a more realistic look and has deferred the next major art pass.

![In-engine capture of the Flatline ambulance entrance](Flatline.png)

## Where the work lives

| Item | Location |
| --- | --- |
| Primary working project | Linux `/run/media/tweek/Games/NoDawn` · Windows `G:\NoDawn` if mounted as G |
| Unreal project | `NoDawn.uproject` |
| Linux engine | `~/UnrealEngine-5.9` with debug symbols. The original installer ZIP remains in Downloads. |
| Design decisions | [Design.md](Design.md) |
| Controls, testing and asset credits | [README.md](README.md) |
| Local build environment | Ryzen 7 5700G, GTX 1080 8 GB, 16 GB RAM, Linux Vulkan |
| Storage | About 584 MiB including local build files, with about 247 GiB free on Games at handoff |
| Assets | $0 spent. Epic template content, original procedural geometry, and four sets of Poly Haven surface scans. |

**Open the current project from Games.** The earlier prototype in the Codex work folder predates the visual and gameplay fixes. The shared drive holds the project. Each operating system needs a local Unreal installation and its own compiled modules. Close the editor before changing operating systems.

## What was built

| Area | Implemented in 0.1 | Still missing |
| --- | --- | --- |
| Flatline | Editable courtyard, three barricades, one purchased entrance, reception, medical cabinet, fog, rain effect, lights and signs | Branching routes, dynamic weather, basement, upper floors, laboratory, roof |
| Player | First-person movement, sprint, jump, pistol, melee action, reload, healing and HUD | Finished hands and animations, second firearm slot, salvage, rarity and upgrades |
| Survival | One animated infected type, breach behavior, pursuit, increasing wave sizes and speed, intermissions, team defeat | Evolving parasite forms, possession, deception, coordinated behavior and hunt bosses |
| Economy | Proximity blood collection, individual reserves, repair rewards, door purchase, medkit purchase | Transfers, manual harvest, randomized crates, equipment stations, armor and biological upgrades |
| Co-op | Server-controlled state, local host and join launch paths, downing, revive and return at the next round | Complete death and loot lifecycle, early resurrection, matchmaking, disconnect handling and full-scale tests |
| Presentation | Wet asphalt, weathered masonry and metal, simple emergency vehicles, gurneys, basic sound cues and HUD | Realistic civilian and infected art, detailed props, environmental audio, dialogue and cinematics |
| Modes | Endless Survival prototype | Rooftop evacuation, 3v3 Rivalry and permanent personal statistics |

## How to run it

**Linux** — Mount Games, open a terminal in the project folder and run `./Play.sh`. Use `./Play.sh editor` to edit. Run `./Build.sh` after C++ changes. For LAN testing, run `./Play.sh host` and `./Play.sh join HOST_ADDRESS` on the other machine.

**Windows** — Install Unreal 5.9 and a compatible Visual Studio C++ toolchain with Windows SDK. Run `Play-Windows.bat` from the same folder. It builds the editor module before launching. Set `UE_ROOT` if Unreal is installed outside the default directory. The Windows launcher currently supports solo and editor startup.

**First run goal** — Move with WASD, aim with the mouse, use left click for the pistol and right click for melee. Use R to reload, Q to heal and E to interact. Approach five 120 mL drops, then press E at the entrance to spend 600 mL. Head inside and find the red cabinet. Press Enter as host after a team wipe. Escape exits standalone play. Values are prototype tuning choices.

## What was actually tested

| Check | Result and limits |
| --- | --- |
| Linux build | Passed. Unreal Build Tool linked the development editor module on Games. |
| Scripted match | Passed all eight stages. The script checked healing, combat, blood, reload, repair, infected entry, the door purchase, round two, a simulated teammate revive and defeat. It moved enemies and applied scripted damage to accelerate the run. |
| Local multiplayer | Passed the join check. Both Linux processes saw two survivors, round one, six infected remaining and a visible door. The client joined after round one began. It did not test a full co-op match. |
| Rendering | Captured the running game at 1280 × 720 on the GTX 1080. Verified the entrance is visible after fixing hidden runtime geometry. No sustained frame-rate benchmark was completed. |
| Untested | Win64 compilation, packaged builds, mixed-platform play, two physical PCs, six simultaneous players, long matches, complete manual gameplay and balance. |

The final standalone test reported `ND_CHECK PASS stage=8`. Host and client both reported `ND_NET PASS players=2 wave=1 left=6`. The scripted checks live in `Tools/Checks.inc` and `Source/NoDawn/Flatline.cpp`. They run only with explicit test flags in editor builds.

## Prioritized work

### 1. Stabilize the first ten minutes

- [ ] Separate downed and dead states at wave boundaries. Current code resets every survivor at zero health when a new wave starts, even if the 22-second revive timer has time left. Test a downing immediately before the last kill, a successful revive, a bleed-out and a total wipe.
- [ ] Test real keyboard and mouse input, collision, simultaneous door purchases, repair rewards, enemy attacks through obstacles and host restart. Verify the client sees the same health, blood, board count and doorway collision as the host.
- [ ] Start a fresh Windows build, then run a Linux host with a Windows client and swap roles. Verify paths, shader compilation, audio and input. Package both targets and launch each package on a clean machine.
- [ ] Run a six-person match and profile the slowest frame, memory use and network latency. Record hardware and graphics settings. Check late joins and disconnected players.
- [ ] Create a version-control baseline before further editing. The folder has a .gitignore but no Git history. Keep a dated backup separate from the Games drive.

### 2. Complete the survival loop

- [ ] Add two firearm slots and dedicated melee, one-for-one swaps, purchases, crates, scavenging, voluntary blood transfers and manual rare samples.
- [ ] Clear blood on full death. Keep dropped gear and mutations recoverable by anyone within the current round. Delete unclaimed loot at the next round. Add blood-funded early resurrection and test gear recovery.
- [ ] Add two serum slots, two player mutations with benefits and drawbacks, biological armor repaired with blood, and temporary hallucinations relieved by antidotes. Reset gameplay progression each match. Persist only personal statistics.
- [ ] Introduce the shapeshifting parasite and evolving hosts. At 50% mutation capacity, target the most mutated player. Use an audio-guided rescue in co-op and a conventional boss fight in solo.

### 3. Expand Flatline and add Rivalry

- [ ] Build the other hospital routes and replace single-floor steering before adding stairs. Require power, repaired communications and roof access. All living survivors must board within 90 seconds. Retry after three more rounds if they miss evacuation.
- [ ] Add mirrored 3v3 starts, independent entrance purchases, shared interior doors and victory by extraction or survival. Disable direct team-versus-team damage. Give each player one sabotage item slot. Implement the shared boss encounter and contribution rewards described in Design.md.
- [ ] Plan the next realism pass around scale, believable silhouettes and animation. Replace the mannequin hosts, blocky vehicles and simple first-person presentation first. Compare screenshots from the same viewpoint while retaining readable entrances and affordable GPU cost.

## Notes for the next developer

`Content/Flatline.umap` is the editable level. `BP_Flatline` selects `BP_Survivor`. Runtime gates, the cabinet and infected entry points use C++ coordinates. Move them together with the level geometry. **Back up the map before running Tools/Flatline.py** because the generator overwrites the level.

The core gameplay code is in `Source/NoDawn/Flatline.cpp` and `Flatline.h`. Start with AFlatlineState::Tick for wave transitions, ASurvivor::Hit and Fresh for downing and respawn, Nearby for interactions, AHostBody::Tick for pursuit and AFlatlineHUD::DrawHUD for the HUD. Extract these into smaller components before expanding multiplayer inventory and boss systems.
