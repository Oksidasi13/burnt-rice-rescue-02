# Save the Burnt Rice: A Three-Step Kitchen Rescue

[![make.fun](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea.svg)](https://make.fun/c/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea)
[![rank](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea/Oksidasi13/burnt-rice-rescue-02/rank.svg)](https://make.fun/c/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea/leaderboard)
[![reward](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea/Oksidasi13/burnt-rice-rescue-02/reward.svg)](https://make.fun/c/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea/leaderboard)

A tiny Node.js program that writes exactly three short, practical steps for rescuing the edible top layer of a pot of rice whose bottom has scorched — without stirring in charred bits, keeping the burnt smell down, and refreshing the texture without turning it mushy. The whole entry fits within 280 characters.

## How to run

Requires Node.js with TypeScript type stripping (Node 22.6+ with `--experimental-strip-types`, or Node 23.6+ / 24 where it is enabled by default). No dependencies.

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

If `MAKEFUN_OUTPUT_DIR` is not set, output is written to `/output/entry.txt`.
