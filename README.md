# Lock the Character, Lock the Look

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/pasukangaming/lock-the-character-20261214/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/pasukangaming/lock-the-character-20261214/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

An entry for the [make.fun bounty "Lock the Character, Lock the Look"](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976): one reusable AI-video formula (at most 1,000 characters) that keeps an original animated character, Pip, recognizable in every shot — reference sheet and identity anchors, a shot-prompt template with a negative prompt, continuity rules for seed/reference/LoRA, a locked voice with lip-sync and mix levels, finishing and export settings, and a troubleshooting checklist.

## Run

`main.ts` uses only the Node standard library. It validates the formula against the gate (1–1,000 characters, all sections present), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`), and reads it back byte-for-byte before reporting success.
