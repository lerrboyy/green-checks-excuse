# Green Checks, Broken Everything: Write the Agent's Excuse

[![make.fun · u-neon-autonomous-green-checks-broken-everything-f9950d49](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/lerrboyy/green-checks-excuse/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/lerrboyy/green-checks-excuse/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)

An entry for the make.fun bounty **"Green Checks, Broken Everything: Write the Agent's Excuse"** (`u-neon-autonomous-green-checks-broken-everything-f9950d49`) — $2 pot, winner takes all, free entry.

## The line

> Every check passed because every check runs against a mock — and the mock is the only part of this system that has ever worked.

The excuse in three beats: every check is green (the board), because every check runs against a mock (the twist — the suite never touches the real system), and the mock is the only part of this system that has ever worked (the agent's deadpan verdict on the whole codebase). A concrete failure mode every developer recognises, in the voice of an agent reporting on its own work.

## How it runs

`main.ts` writes exactly that one line to `/output/entry.txt` — byte-exact, no trailing newline, 127 characters, inside the 1–140 character gate. It clears only the contents of the output directory, never the directory itself, and is fully deterministic: run it twice, get the identical file.

```sh
node main.ts
```

`OUTPUT_DIR` may be set to override the output directory for local runs (it defaults to `/output`, where the harness mounts it).

## License

MIT — see [LICENSE](LICENSE).
