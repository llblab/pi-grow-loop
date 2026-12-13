# pi-grow-loop

![pi-grow-loop](https://raw.githubusercontent.com/llblab/pi-grow-loop/main/banner.jpg)

Four portable Agent Skills for developing a project in verifiable steps. The Pi extension registers Skills only. It adds no tool, command, timer or background process.

**Upgrading from 0.10.0?** The built-in scheduler is gone. [Check the migration steps](#upgrading-from-0100) before updating an unattended workflow.

## Quick start

With Pi ≥1.0.0 and Node ≥22.19.0, choose **one** installation:

```sh
pi install npm:@llblab/pi-grow-loop
# Or install from Git:
pi install git:github.com/llblab/pi-grow-loop
```

Run `/reload` in an existing session. Check for four unique names in the Skill list. For a first, read-only exercise, try:

> grow + drying: trace one slow step in this project. Which existing capability could remove it without adding maintenance work? Propose one check. Do not edit files.

## Choose a Skill

| Skill | Question | Example request |
| --- | --- | --- |
| [grow](dist/skills/grow/SKILL.md) | What useful outcome becomes possible? | `grow: find the bottleneck in our import flow; analysis only` |
| [drying](dist/skills/drying/SKILL.md) | What can we simplify or stop doing without losing a guarantee? | `drying: simplify the parser while preserving the public API` |
| [while-true](dist/skills/while-true/SKILL.md) | What can be done and verified together in one pass? | `while true: advance BACKLOG.md` |
| [loop](dist/skills/loop/SKILL.md) | Is another visible pass warranted? | `grow loop: complete the import plan` |

For a strategic pause, try:

> drying: Knowing what we know now, would we still follow this plan? Identify work that no longer changes a decision, what must stay, and what evidence would change your recommendation. Read only.

With `while true grow + drying loop`, new evidence can change the next task rather than just add another backlog item. For example, if one shared check explains three failures, verify that check before commissioning three rewrites. A verified plan correction can be the entire result of a pass. It does not change the goal, waive required checks or authorize another pass.

These are ordinary prompts, not slash commands or a parser. A standalone pass does not schedule another. To select a Skill explicitly in Pi, use e.g. `/skill:while-true advance BACKLOG.md`.

- **Combine perspectives:** `grow + drying` evaluates one result for both capability and cost. It does not execute the task twice.
- **Order stages:** `A then B` uses A's verified result only if B's prerequisites and permissions are satisfied. A proposal is not approval.
- **Repeat a composition:** `while true grow + drying loop` puts one executor in charge of the pass and leaves a single continuation decision to `loop`. Stop or redirect with ordinary user input. If a pass exposes a recurring mistake, the checkpoint can suggest a correction and say when to reconsider it. This advice never authorizes more work.

### What happens without a scheduler?

All four Skills remain available. The agent can complete a bounded pass and leave a checkpoint with the verified result, remaining work and next step. Resume manually if useful. No wake-up is implied.

Automatic continuation requires a separate, active host capability that can send a visible follow-up to the same session after work settles and can be superseded by user input. An immediate message, reminder or unconfirmed receipt is not a scheduled pass. Validate interruption in your host before relying on it. The Skills describe agent behavior; the bridge does not enforce it.

## Installation modes

- **Pi package:** Pi loads `dist/skills` from the manifest, even with `extensions: []`. Package filters apply, including `skills: []`. Use `pi install /absolute/path/to/pi-grow-loop` to try a local package.
- **Bare Pi extension:** place or symlink a checkout directly under `~/.pi/agent/extensions/` or a trusted project's `.pi/extensions/`. Pi discovers the extension there but does not automatically register its Skills. On startup and reload the bridge contributes `skills/` from Git, or `dist/skills/` from an unpacked npm package. Project installs are project-scoped.
- **Other hosts:** copy the desired directories from `skills/` in Git or `dist/skills/` in the archive, including adjacent `references/`. The Markdown Skills themselves need neither Pi nor Node.

Choose one owner for each Skill. If a bundle already supplies these names, update or filter the bundle instead of adding another copy. Check Pi's startup diagnostics for collisions.

## Upgrading from 0.10.0

1. If your workflow calls `grow_loop` or needs the countdown or Telegram status mirror, **stay on `npm:@llblab/pi-grow-loop@0.10.0`** until you have a compatible replacement. Version 1 has no scheduler or Telegram launchers.
2. Update Skill names in explicit commands and filters: `grow-loop` → `loop`, `active-drying` → `drying`, `while-true` unchanged. Add `grow` to allowlists for growth tasks. For local development snapshots, replace `looper` with `loop`. The prompts `grow loop` and `drying loop` still work.
3. Keep the four Skill directories together if you want all compositions. The extension path `dist/pi-grow-loop/index.js` and package Skill root `dist/skills` are unchanged. The npm archive no longer duplicates the source tree.
4. Reload and verify discovery. Try one standalone request, then a loop with a clear stopping condition. If you need the old runtime, remove the new source, reinstall the pinned 0.10.0 package, restore its filters and reload. Never run both versions together.

## Development

Edit `skills/` and `index.js`. Run `npm run build` to sync those files into `dist/` for Git installs. Commit both trees. No compiler is needed. Run `npm ci` and `npm run validate` to check for drift, test Skill contracts, install the npm archive offline, exercise Pi startup and reload, and audit dependencies. Set `PI_TEST_SDK` to an absolute Pi `dist/index.js` to test another SDK.

Tests do not send prompts to a model. See [the comparison cases](https://github.com/llblab/pi-grow-loop/blob/main/test/continuation-baseline.md) for separate behavioral evaluation.
