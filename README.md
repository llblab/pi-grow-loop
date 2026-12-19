# Grow Loop

![Grow Loop](https://raw.githubusercontent.com/llblab/pi-grow-loop/main/banner.jpg)

**Give a coding agent a goal, a way to check progress, and permission to question the plan.** Grow Loop is a set of four portable Agent Skills. Use one for a single task or combine them for longer work that you can interrupt and redirect.

Suppose your backlog says “rewrite three slow importers.” A trace shows all three spend most of their time waiting on the same lookup. Would you still start with three rewrites?

`grow` looks for the change that helps users. `drying` asks which work the new evidence makes unnecessary. `while-true` organizes one verified pass. `loop` decides whether another pass is worth requesting.

[Quick start](#quick-start) · [Worked example](#worked-example) · [Prompt guide](#prompt-guide) · [Continuation](#when-does-the-agent-continue) · [Upgrading from 0.10.0](#upgrading-from-0100)

## Quick start

For **Pi ≥1.0.0** with **Node ≥22.19.0**, install the package:

```sh
pi install npm:@llblab/pi-grow-loop
```

Run `/reload` in an existing session. Check that `grow`, `drying`, `while-true` and `loop` each appear once. Start with a read-only prompt in your project:

> drying: If we started today with what we now know, would we still follow this plan? Point to one assumption worth checking, the cheapest way to check it, and what you would do differently. Do not edit files.

No backlog is needed for a self-contained request. For planned work, name the source of truth if there is more than one plausible plan.

Try `/looper` to discover a worthwhile outcome, `/looper BACKLOG.md` to prepare the next justified candidate in a release-oriented project, or `/looper Improve importer latency` to keep a narrower goal. The [template](dist/prompts/looper.md) expands to `while-true(loop(grow + drying))`. It can take several verified passes to finish that outcome. It does not drain the backlog or authorize publication.

The package declares the native template in `pi.prompts`. Set `"prompts": []` on its package entry to keep the Skills without the prompt. When moving to Pi Kit, use its installer or disable this prompt before enabling the kit template. Pi keeps the first template on a name collision. Neither package needs to overwrite a personal template.

**Before leaving a task unattended:** the Pi extension only registers resources. It provides no scheduler, tools or background process. [Automatic continuation needs host support](#when-does-the-agent-continue). Coming from 0.10.0? [Read the migration notes first](#upgrading-from-0100).

## Worked example

Here is how the importer example could play out. The prompts are ordinary language, not a command grammar.

**1. Test the premise before spending the budget.**

> grow + drying: Compare the three importers in BACKLOG.md. Trace one representative input through each. Which change could improve all three? Report your evidence and one way to disprove it. Analysis only.

If the lookup is slow in only one importer, keep the others out of scope. If it dominates all three, check whether repeated lookups are actually equivalent before proposing reuse.

**2. Authorize a bounded change.**

> while true grow + drying: Reduce repeated lookups within one import. Keep tenant isolation, output order and error behavior unchanged. Compare lookup counts on the same fixtures, run the existing tests and update BACKLOG.md. Stop after one pass. No deployment.

A useful result might show fewer lookups for duplicate rows, unchanged behavior for unique rows and a passing cross-tenant test. Fewer lookups alone do not prove a faster import. If the evidence rules out reuse, a verified correction to the plan can be the right result without a code change.

**3. Repeat only if there is useful work left.**

> while true grow + drying loop: Continue the import work in BACKLOG.md. Keep the same constraints. Stop when the acceptance checks pass, progress stalls or a data-policy decision is needed. Leave a checkpoint after each pass.

### What repeats?

Use the same import goal and checks above. Parentheses clarify intent; they aren't a command language.

- `loop(while true(grow + drying))` — reconsider the backlog after each pass.
- `loop(while true(grow + drying) then re-review)` — if that review method is available, validate one integrated change set, then review that exact result separately, read-only. Findings go back for assessment, not automatic repair. Only the outer loop decides whether to continue.
- `while true((grow drying) loop)` — stay on the selected lookup problem across passes, then stop even if other items remain.
- `loop(while true(loop(grow + drying)))` — stay on that problem until verified, then consider another backlog item. If the lookup count stalls without fresh evidence, stop rather than skipping to another item.

All levels share one checkpoint and at most one follow-up. You can also describe the scope in plain language.

To redirect: “Pause the performance work. Explain the cross-tenant case before editing anything else.”

## Prompt guide

| What you need | Try this |
| --- | --- |
| [Grow](dist/skills/grow/SKILL.md) — improve a useful outcome | `grow: help users recover a failed upload without starting over` |
| [Drying](dist/skills/drying/SKILL.md) — simplify the system or reconsider the route | `drying: which planned migrations can we avoid while preserving compatibility? Read only.` |
| [While True](dist/skills/while-true/SKILL.md) — execute one bounded pass | `while true: complete the next independent fixes in BACKLOG.md and validate them together` |
| [Loop](dist/skills/loop/SKILL.md) — repeat a method with a stop condition | `drying loop: simplify the parser until no further change pays for itself; preserve the API` |

- **`A + B`** applies two perspectives to one result. It does not run the task twice.
- **`A then B`** (or `A, B` between methods) orders stages. The second stage needs verified inputs and permission of its own. A proposal is not approval.
- **`while true` alone is one pass**, even if it includes several tasks. Add `loop` to request repetition. To select a Skill explicitly in Pi, try `/skill:while-true advance BACKLOG.md`.

### When should the plan change?

A failed premise, several tasks with one cause, or an investigation that no longer changes a decision are reasons to pause. Drying also considers the agent’s own repeated checks, handoffs and reporting. Routine steps need no extra ceremony.

A useful course correction says **what changed, which work still matters, and what evidence would reverse the decision**. Keep the current route if it still wins. The agent can revise the plan within its authority; it cannot silently change your goal, waive required checks or turn a review into implementation.

## When does the agent continue?

After a useful pass, `loop` can request **one visible follow-up**. The host must support deferred delivery to the same session after work settles, with user input able to cancel or supersede it. A request being accepted is not proof of delivery. Test interruption before relying on automation.

Without that capability, all four Skills still work. The agent leaves a checkpoint instead of promising a wake-up. For example:

> **Verified:** duplicate rows now share a lookup within one tenant. **Open:** retries after a timeout. **Next:** replay the timeout fixture before changing retry behavior. **Stop if:** the fix requires storing data across imports.

Resume manually with “Continue from the import checkpoint under the same constraints.” A checkpoint can suggest how to avoid a recurring mistake and when to reconsider that advice. It never grants new permissions. The Skills guide the agent; the bridge does not enforce these decisions.

## Installation modes

- **Pi package:** For Git instead of npm, use `pi install git:github.com/llblab/pi-grow-loop`. Pi loads `dist/skills` from the manifest, even with `extensions: []`. Package filters apply, including `skills: []`. Use `pi install /absolute/path/to/pi-grow-loop` to try a local package.
- **Bare Pi extension:** place or symlink a checkout directly under `~/.pi/agent/extensions/` or a trusted project's `.pi/extensions/`. Pi discovers the extension there but does not automatically register its Skills. On startup and reload the bridge contributes Skills only, from source or from the unpacked distribution. Use a package install for the native template. Project installs are project-scoped.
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
