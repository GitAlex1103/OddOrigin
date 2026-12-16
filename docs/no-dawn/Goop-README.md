# No Dawn · Parasite models for Antigravity

These assets are installed in the Games copy of No Dawn. Open NoDawn.uproject in Unreal Engine 5.9 and browse **Content → Goop**. For a quick look, drag **BP_GoopCrawler** onto a floor or place **BP_GoopMantle** at chest height and press Simulate. For the extended climb, place **BP_GoopWallClimb** with its local +X facing a wall about 42 cm away. All three preview actors loop in place. The two mantle previews contain only the parasite, so a zombie is optional. The previews have no collision, navigation, AI, host selection or mutation rules. The hospital level has not been edited.

## Which asset to use

| Form | Skeletal mesh | Sequence | Duration | Rig |
| --- | --- | --- | --- | --- |
| Spider gait · default | SK_GoopCrawler | A_GoopScuttle | 0.6 s | 38 bones |
| Slow crawl · alternate | SK_GoopCrawler | SK_GoopCrawler_Anim | 0.8 s | 38 bones |
| Back and shoulder growth | SK_GoopMantle | SK_GoopMantle_Anim | 2.4 s | 23 bones |
| Wall pull | SK_GoopMantle | A_GoopClimb | 1.2 s | 23 bones |

Use a separate Skeletal Mesh Component for each form. Select **Use Animation Asset**, pick its matching sequence, and enable **Playing** and **Looping**. The Blueprints already have these settings. Each rig has its own skeleton. The clips are in-place loops with no root motion.

## Movement handoff

The owner wants the free form to scuttle like a spider. After attachment, the parasite should give the host a longer reach and let it climb walls using its tendrils. Antigravity owns the movement logic and gameplay choices.

| Loop | Matching travel per cycle | Rate at 1× playback | Contact |
| --- | --- | --- | --- |
| Scuttle | 46 cm forward | 76.7 cm/s | Alternating four-leg groups. Each tip is planted for 57% of the cycle. |
| Climb | 82 cm upward | 68.3 cm/s | Seven tendrils take turns anchoring and recovering. Each contact lasts 63% of the loop. |

These distances are authored values at unit scale. To avoid sliding, match the rate of the clip to actual speed divided by the matching rate. The climb length is greater per stroke. The slower cycle gives the host weight. For a faster climb, increase the playback rate together with travel speed. Account for changes in mesh scale and wall clearance on the different host bodies.

The wall preview uses a plane at local X = 42 cm, with +Z pointing up. The travelling camera, wall, human pose and motion of the ground are Blender staging for the MP4. Only the parasite animations are included as Unreal clips. A host pose, surface alignment, transitions, wall detection and actual actor displacement remain for gameplay integration.

Materials are M_GoopPitch, M_GoopClot and M_GoopPulse. The SM_ versions are static alternatives with three detail levels. The rigged versions use the full mesh. Profile large groups before adding many animated instances. A hard reference from a cooked actor or level, or an explicit packaging rule for /Game/Goop, is needed when integrating into packaged builds. The game project currently makes no gameplay references to this folder.

## Mounting on a host

The source geometry uses centimetres, forward +X, up +Z. The crawler's pivot sits on the ground. Its full spread is 148 × 134 cm and its highest feeler reaches 62 cm. The mantle spans about 172 cm. Its pivot is at the Ward spine joint. Fit these transforms **in the host mesh's reference-pose component space** before converting to socket space.

| Host | Position X, Y, Z in cm | Scale X, Y, Z | Rotation in mesh space |
| --- | --- | --- | --- |
| WardJohn | 0, 0, 103 | 1, 1, 1 | identity |
| WardJane | −9, 0, 103 | 0.94, 0.84, 0.83 | identity |

In the Skeleton Editor, create a mesh socket under **spine** and align the mantle with the preview mesh. The transforms above are measured from the feet in a Blender rest-pose fit check. Do not add another 103 cm on top of the spine socket. In C++, obtain the desired component-space transform relative to the spine's component-space reference transform before attaching. Let the animated mantle keep its own skeleton. Check the final fit during gait, pounce and barricade animations, especially on scaled variants. The existing Worm Host effect is separate.

## Files and checks

* The SK_ and A_ Blender files and FBXs contain skin weights and 30 fps animation. Each SM_ GLB and FBX is static. NoDawn_Goop.blend contains the original labelled vertex groups. All four animated FBX loops were reimported and their endpoints matched vertex for vertex.
* Tools/MakeGoop.py, Tools/RigGoop.py and Tools/GoopTraversal.py rebuild the Blender source and exports with bpy 5.3. They overwrite the generated files. Save custom edits separately before regenerating.
* Tools/GoopArt.py, GoopRigArt.py and GoopTraversalArt.py (which runs GoopDisplays.py) create the Unreal assets in order with the legacy FBX importer. Use the full editor for automatic static mesh reduction. Tools/CheckGoop.py checks the saved references. No rebuild is required for this project.
* The MP4 clips and stills are Blender studio previews. WardJohn and WardJane are the project's existing CC0 host meshes from Mint, shown for scale. See Credits.md. The goop works independently of those meshes.
* Gameplay, replication, runtime fit, Windows and packaged-build testing remain with the integration pass.
