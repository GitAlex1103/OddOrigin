# NO DAWN  /  Design record

**Flatline** is the first map. Six ordinary civilians are trapped outside Mercy General Hospital in a modern city under military quarantine. A living parasite inhabits bodies, produces black-red biomass and can abandon its host to take other forms. The survivors initially know nothing about the military resurrection experiments or their connection to supernatural energy.

This document records the intended game. README.md describes the smaller playable 0.1 build.

## Survival

One to six players start in the rain in a barricaded ambulance courtyard. Fight increasingly evolved infected in classic endless rounds. Collect blood, repair barricades and progressively buy access to the hospital. Changing weather affects visibility outside. Keep the layout readable in poor conditions and telegraph attacks through sound and movement.

The expandable map starts with the courtyard and reception. The target layout adds a second floor, basement, laboratory, communications room and roof. Offer alternate routes that reconnect. Optional extraction requires restoring power, repairing communications and reaching the roof. **Every living teammate must board**, including those who first need rescue. The helicopter departs empty after 90 seconds if anyone is missing. Retry after three additional rounds. Players can ignore extraction and keep surviving.

## Inventory and economy

- Start with a pistol and combat knife. Two firearm slots plus a dedicated melee slot. Picking up a third firearm requires a swap. Teammates can salvage another player's drops under the same limit.
- Blood belongs to the individual. Voluntary transfers are allowed. Nearby blood flows into the player's canister. Harvest special hosts manually for rare samples.
- Acquire gear from fixed purchases, randomized supply crates and scavenging. Use color-coded rarity, blood upgrades and selectable supernatural equipment mutations unlocked by harvested samples. Rarity and mutations travel with the item.
- Downing removes both serums. Revival preserves player mutations, equipment and blood. Full death clears blood and player mutations and drops equipment. A blood-funded medical chamber allows early resurrection. Unclaimed gear expires as the next round begins, when dead players return with a fresh starting loadout.
- Automatic healing plus immediate medical supplies. Grow biological armor from biomass and repair it by spending blood.
- Two serum slots and two player mutation slots. Every mutation has a benefit, drawback and visible change. Temporary involuntary infection causes hallucinations and physical symptoms while retaining player control. It fades naturally or clears immediately with an antidote.
- Only personal statistics persist between matches. No lasting currency, sample access, ability advantages or unlock progression.

## Parasite and hunts

An adaptive hive mind coordinates hosts, mimics shapes and sounds, and evolves more dangerous behaviors over time. Escalate by introducing new forms. The target art direction is cinematic survival horror with realistic surfaces, injury effects, dismemberment and supernatural corruption.

At half of the team's available mutation slots filled, the boss targets the player carrying the most mutations. Solo gets a conventional fight. In co-op the boss grabs a survivor, who can struggle, damage it from within, break out of a cocoon and fight alongside rescuers. Find the victim by screams, heartbeat and creature sounds alone. The boss consumes mutations progressively before killing a captive. A successful rescue can prevent death.

## Rivalry

Test with 3v3 teams. Win by outlasting the opposition or extracting the entire surviving squad first. No direct player damage. Start in mirrored areas with equivalent resources, independent entrance purchases and shared interior doors.

One dedicated sabotage item per player, dropped by infected. Choices are redirecting a horde, temporary electrical blackouts, temporary door lockdowns and hallucinations. No blood contamination. One shared hunt threshold across both teams. During a hunt both teams can help defeat the boss. The team dealing the most damage earns the rewards. Disable sabotage during the rescue for initial playtests.

## Narrative and production

Six predefined civilian survivors have distinct personalities. Balance fear, dark humor, banter and emotional reactions. Optional skippable sequences, environmental clues, recordings, documents, radio transmissions and hidden quests reveal the truth. Names and voice casting remain open.

Use free assets with documented licenses. Keep the Windows and Linux versions in one Unreal 5.9 project. First validate the round loop, input feel, enemy pathfinding and network behavior. Then add the blood economy and respawn rules, parasite forms, abilities and hunts, the hospital expansion, extraction, Rivalry and story. Preserve the current blockout until replacement assets have been playtested for collision and readability.
