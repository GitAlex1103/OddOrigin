# No Dawn · Flatline

Start outside Mercy General, defend three repairable barricades against five infected classes, and scoop crimson blood pools (`E`) left by fallen enemies. Spend **250 mL** at the K-9 station beside the police cruiser to release your own German Shepherd companion, **600 mL** at the emergency entrance to unlock Reception, **350 mL** at the Reception weapon rack for Blood Infusion upgrades, or **100 mL** at the red medical cabinet to refill an empty medkit. Waves continue scaling after you open Reception.

## Launch from the Games drive

Use Unreal Engine 5.9 with the desktop C++ toolchain. This is an editable game project with development launchers. The launchers require Unreal installed on the machine. The engine is separate from this folder.

**Linux** — From the project folder run ./Play.sh for solo or ./Play.sh editor to edit. The default engine location is ~/UnrealEngine-5.9. Run ./Build.sh after changing C++. The launcher also builds automatically if the Linux module is absent. Mount Games first.

**Windows** — Open G:\NoDawn and double-click Play-Windows.bat. It compiles the Win64 editor module using the local Unreal installation. Use Play-Windows.bat editor from a terminal to edit. The default engine folder is C:\Program Files\Epic Games\UE_5.9. A compatible Visual Studio C++ build toolchain and Windows SDK are required. Windows compilation and play have yet to be verified.

Set UE_ROOT to the engine folder containing Engine if installed elsewhere. Close Unreal before switching operating systems. Use the same project files and content on each OS. Build native binaries separately. Keep generated Binaries, Intermediate, Saved and DerivedDataCache out of source transfers.

## Controls

| Input | Action |
| --- | --- |
| WASD / mouse | Move / look |
| Shift / Space | Sprint / jump |
| Left mouse (hold) | Fire (full-auto Honey Badger / semi-auto Sidearm) |
| Right mouse (hold) | Aim Down Sights (ADS) |
| V / F | Quick-knife melee (`F` also rapidly taps to break free when pulled to a barricade or grappled by 1–2 zombies) |
| 1 / 2 / Mouse Wheel | Swap between AAC Honey Badger and Sidearm |
| R | Reload from unlimited prototype reserves |
| E | Scoop blood pools, release K-9 companion (250 mL), repair a board, unlock Reception (600 mL), Blood Infuse weapons (350 mL), buy a medkit (100 mL), or revive a downed teammate |
| G | Share 100 mL blood with a nearby living teammate |
| Q | Use medkit |
| F5 | Host a LAN listen server directly from solo play |
| Enter | Host restarts after team wipe |
| Escape | Leave standalone game |

**LAN co-op testing** — On a trusted network, run `./Play.sh host` (Linux) or `Play-Windows.bat host` (Windows) — or press `F5` in-game — and connect from another machine with `./Play.sh join HOST_ADDRESS` or `Play-Windows.bat join HOST_ADDRESS` (UDP port `7777`). No public matchmaking is configured. Tested with two local Linux processes; the project targets up to six players.

## Scope

Playable now: courtyard and Reception with TSR + PBR wet-asphalt lighting tuned for GTX 1080, first-person rigged arms with AAC Honey Badger + Sidearm + ADS + quick melee, Blood Infusion weapon upgrades, unlockable personal K-9 companion (`ACompanionDog`), five distinct infected archetypes (**Walkers**, **Runners**, **Sneakers/Hunters**, **Fat Boomers**, and **Worm Hosts**), round-scaled zombie health, one-by-one physical barricade tearing and rebuilding, barricade pull-in grabs and 1/2/3-zombie close-range grapples (tap `F` to break free from 1–2; 3 = overwhelmed unless saved by a teammate/K-9), Resident Evil-style floor blood pool scooping, voluntary co-op blood sharing (`G`), 2–6 player LAN listen-server networking with Squad HUD, downing, 22-second revive preserved across wave transitions, next-round respawn, and team wipe.

Still planned: full hospital expansion, retargeting imported `/Game/Library/` character and boss models, loot recovery, mutation system, biological armor, boss abduction hunts, rooftop extraction, 3v3 Rivalry, persistent personal stats, and story content. See [Design.md](Design.md) and [Handoff.md](Handoff.md).

## Project map and validation

- Content/Flatline.umap is editable. BP_Flatline selects BP_Survivor. Tune regeneration delay and door price in the survivor Blueprint defaults. Source/NoDawn/Flatline.cpp owns the game loop, HUD, runtime gates and spawn coordinates. If moving gates in the level, update these coordinates as well.
- Tools contains development utilities. Flatline.py regenerates the map and overwrites manual level edits. Back up before regenerating. The utilities are unnecessary for playing.
- Linux 5.9 editor module compiled on Games. A scripted standalone test exercised combat, healing, repair, blood, reception access, wave transition, simulated revive and defeat. It fast-forwards parts of combat. Repeat with ./Play.sh -nullrhi -nosound -unattended -NoDawnCheck -UseFixedTimeStep -FPS=30 -stdout and look for ND_CHECK PASS.
- Two local Linux processes connected over loopback and both reported two survivors, wave one, six infected and a visible hospital door. This checks replication at join. Six-player balance, mixed-platform networking, manual end-to-end play and packaged releases remain untested.

## Asset sources

The map layout, gameplay code and procedural effects were created for this project. Characters and Weapons use local Epic Unreal 5.9 template resources. Keep those assets within the Unreal project and review applicable Epic terms before distribution.

The diffuse and DirectX normal scans in SourceArt come from Poly Haven under [CC0](https://polyhaven.com/license). They are [Asphalt 02](https://polyhaven.com/a/asphalt_02), [Concrete Wall 004](https://polyhaven.com/a/concrete_wall_004), [Red Brick 03](https://polyhaven.com/a/red_brick_03) and [Rusty Metal 02](https://polyhaven.com/a/rusty_metal_02). No paid assets were used.
