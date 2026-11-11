# pi-grow-loop

![pi-grow-loop banner](https://raw.githubusercontent.com/llblab/pi-grow-loop/main/banner.jpg)

`pi-grow-loop` is a semantic loop-engineering layer for Pi. It pairs bounded skill passes with a visible, interruptible scheduler. The default `while-true` worker grows useful project capability; bundled `active-drying` lowers carrying cost while preserving capability and guarantees.

The agent owns scope, evidence, priority, safety, and the decision to continue or stop; the runtime only schedules the next turn, while the operator retains normal conversational control. There is no hidden queue, fixed workflow, regex latch, or runtime state machine replacing agent judgment.

## Quick Start

Requires Pi `1.0.0` or newer; the settled-agent lifecycle event remains the continuation boundary.

Install from npm:

```bash
pi install npm:@llblab/pi-grow-loop
```

Or install from git:

```bash
pi install git:github.com/llblab/pi-grow-loop
```

Manifest-loaded packages load the compiled extension and bundled Skills through the package manifest. Raw auto-discovered checkouts under Pi's user or project extensions directory contribute source Skills for local development even when Pi selects the compiled entrypoint. Package-managed checkouts inside those same directories have a known filter-bypass edge case tracked in [BACKLOG.md](BACKLOG.md). Existing package filters that name resource paths should use `dist/pi-grow-loop/index.js` and `dist/skills`; filters by Skill name remain unchanged.

Then focus Pi on trustworthy open work or provide a concrete multi-slice outcome and ask for continuation:

```text
grow loop
```

The agent should run one bounded `while-true` slice, report what changed or what was proven, and schedule another visible turn only if useful work remains.

To repeat a specific skill while another pass remains useful, combine its name with `loop`:

```text
active drying       → one Active Drying pass, then stop
grow loop           → repeat while-true for project growth
active drying loop  → repeat active-drying
drying loop         → same Active Drying loop
brain storm loop    → repeat brain-storm, if installed
```

Growth expands useful capability; drying compresses accidental complexity without weakening it. Together they sharpen the project's essence, but do not alternate automatically. Other skill loops preserve their own purpose, permissions, and human-input gates. A brainstorming loop stops for your answer rather than inventing it. Naming examples or discussing loops does not execute them.

The selected skill and scope persist across the existing runtime continuation prompt. If they cannot be recovered from context, the agent stops instead of switching to the default worker. A skill loop needs useful evidence and a next bounded pass, not a backlog created just for scheduling.

Active Drying now belongs to this package. If migrating from a separate global copy, keep only one discoverable `active-drying` owner to avoid name collisions. Run `/reload` after changing Skills in an active Pi session.

## When To Use It

Use `pi-grow-loop` when the execution shape has all of these properties:

- A concrete delegated scope or outcome.
- Trustworthy skill-specific evidence; for the default growth worker, a canonical work surface that exists or can be bootstrapped from that outcome.
- Multiple independently useful bounded slices with separate validation evidence.
- Operator-visible continuation boundaries that provide useful opportunities to redirect or stop.
- Safe actionable or preparable work remains after the current slice.

Without explicit skill-loop intent, vocabulary, apparent size, and number of internal steps do not select the protocol. Decomposing an explicit requested outcome into a canonical backlog is not inventing work. Harvesting unrelated improvements merely to keep the loop alive is. If neither an existing surface nor a concrete outcome exists, the correct result is a stop proof or a request for the missing scope.

## Compared With `/goal`

`/goal` is the nearest mental model, but it solves a different problem. It creates a goal-shaped session around a declared outcome. `pi-grow-loop` selects an iterative execution shape and retains the selected skill's source of truth. For the default growth worker, that is a canonical open-work surface, discovered or bootstrapped from an explicit scoped outcome.

| Dimension | `/goal` | `pi-grow-loop` |
| --- | --- | --- |
| Starting point | A declared objective | Existing project evidence or an explicit scoped outcome |
| Planning mode | Decompose a goal-shaped session | Skill-owned evidence; canonical open work for growth |
| Agent question | "How do we reach this outcome?" | "What is the next safe useful slice?" |
| Runtime shape | Goal/session frame | Normal visible Pi turns |
| Continuation | Driven by the goal session | Re-decided after each selected-skill checkpoint |
| Work shape | Goal-organized initiative | Independently useful slices with visible validation boundaries |

The distinction is session shape and source of truth: `/goal` owns a goal object; `pi-grow-loop` has no goal object and advances the selected skill one visible checkpoint at a time. An explicit growth outcome may seed a backlog, but only requested work belongs there.

## Execution Model

Every loop locks scope and skill, runs one bounded pass, consumes evidence, and decides once. The default growth worker expands that pass as follows:

```text
lock the user-focus scope
  → checkpoint current reality
  → reconcile the open-work surface
  → assemble one bounded validation cohort
  → execute tasks with focused checks
  → validate the cohort proportionally
  → hand off evidence and remaining state
  → decide once: stop, or schedule one next visible turn
```

The selected scope stays stable across iterations unless the operator redirects it or verified reality proves that a different surface governs the same work. The runtime does not decide what matters; the skills do.

### Declared Work Surfaces

Relevant project-local delivery instructions may explicitly declare a feature's source of open work:

```markdown
Canonical open work: ./BACKLOG.md
```

Relative paths resolve from the declaring instruction. `while-true` gives a trustworthy declaration precedence over filename-based discovery without knowing which skill or methodology produced it. It does not mine procedural skill prose for tasks or scan unrelated skills merely to find available work.

Resolution remains scope-locked: external references must recover precise current work, scope-mismatched declarations are ignored, root plans may index a feature-local surface without duplicating tasks, and stale or missing owners must be repaired from evidence rather than replaced with unrelated work. Competing relevant declarations stop for the smallest ownership decision when project evidence cannot select one.

A project-local knowledge or support skill without a trustworthy declaration remains context, never a task source. `while-true` does not infer work from prose, examples, insights, historical delivery sections, or lifecycle language. The same skill may later declare new canonical open work when its feature evolves; discovery follows current evidence rather than producer identity.

The plain-text declaration remains intentionally sufficient: real composition runs require scope and ownership validation, not a producer registry, lifecycle marker, or structured metadata layer. Additional syntax should appear only after reproducible ambiguity proves this contract insufficient.

## Skills And Scheduler

- `while-true` skill — the portable worker protocol. It assesses reality, reconciles backlog/plan state, and executes one bounded validation cohort. By default it batches several independent low-coupling tasks, falsifies each task cheaply, runs expensive shared validation once, and hands off evidence. Coupled, ordered, large, high-risk, or diagnostically ambiguous work runs as a single-task cohort. It knows nothing about Grow Loop or its runtime.
- `active-drying` skill — a portable refinement lens. It removes accidental carrying cost in verifiable slices, preserves obligations, and leaves continuation to its caller. It also works standalone, without Grow Loop.
- `grow-loop` skill — the continuation meta-protocol. It locks scope and skill, interprets recent user intent, consumes the result, and decides exactly once whether another iteration should run. Other installed skills can participate without joining this package.
- `grow_loop` tool — the scheduler. It waits for an optional `after_seconds` delay (default `3`), shows status, and sends the next visible Pi prompt.

Protocol selection happens before worker execution:

```text
explicit while-true → one portable worker pass → handoff to caller
explicit grow-loop  → Grow Loop → while-true → decide → grow_loop or stop
<skill> loop        → Grow Loop → selected skill → decide → grow_loop or stop
standalone skill    → one bounded pass → stop
one coherent change → ordinary one-shot execution
multi-slice outcome → Grow Loop → bootstrap backlog → bounded iterations
runtime continuation prompt: while true | grow loop
```

Explicit protocol names are exact overrides: asking for `while-true` never silently expands into Grow Loop. When no protocol is named, automatic routing follows execution topology: one coherent change remains one-shot, while a concrete outcome with independently useful validated slices may select Grow Loop. Concrete tasks may illustrate either shape, but their verbs and categories never act as activation predicates.

### Choosing The Execution Shape

Multiple internal steps do not by themselves require Grow Loop. Use ordinary one-shot execution when those steps form one coherent change that can be validated and reported at one natural boundary. Use Grow Loop when a concrete delegated outcome benefits from multiple independently useful slices, each with its own validation evidence and a visible opportunity for the operator to redirect or stop. This is semantic judgment, not a keyword classifier or consent ceremony.

## Protocol Contract

Each selected-skill iteration produces evidence, a next useful slice or blocker, and a checkpoint signature. No loop grants extra permissions or bypasses the selected skill's natural user-input boundaries. Repeated no-ops stop the loop.

For the default growth worker, each visible iteration has one checkpoint boundary:

1. `while-true` executes at most one bounded validation cohort. The cohort batches independent low-coupling tasks by default and falls back to one task when ordering, overlap, size, risk, or diagnosis requires it.
2. Each cohort task gets a cheap focused falsifier before the next task; expensive type, build, integration, context, or live validation runs once after the retained cohort.
3. The worker hands off the locked scope, cohort membership, plan transitions, per-task evidence, shared validation result, highest-value remaining item, actionability, blocker, and exact unblocker.
4. `grow-loop` gives latest operator intent precedence over repository availability and compares the checkpoint with the previous iteration to reject repeated no-ops.
5. If continuation remains safe and valuable, it calls `grow_loop` exactly once and ends the turn. Otherwise it does not call the tool and returns a stop proof.

Bounded does not mean one file, command, internal step, backlog item, or tiny edit. It means one validation cohort whose task-level failures remain attributable, followed by shared validation and an operator-visible continuation boundary.

A standalone `while-true` invocation ends at that handoff. Only a previously selected `grow-loop` meta-protocol may consume it as a continuation checkpoint and schedule another turn.

## Runtime Behavior

`grow_loop` is intentionally narrow:

- Waits until Pi is idle and no user messages are pending.
- Shows an interrupt countdown configured by the optional `after_seconds` argument from 3 through 3600, defaulting to 3 seconds. The minimum preserves a window for the operator to redirect the agent before continuation.
- Can act as a continuation timer when the agent must wait for asynchronous work before checking again.
- Treats repeated calls in one agent turn as delay updates for the same next iteration, so one deferred prompt corresponds to one iteration-number increment.
- Sends the compact prompt `while true | grow loop` only if Pi is still idle.
- If scheduling checks observe Pi busy or pending messages during the countdown, cancels the countdown and returns to deferred waiting. A fresh full delay starts after idle with no pending messages; readiness is checked again at timeout expiry instead of queueing a hidden follow-up.
- Shows loop status only while it is actively carrying the rhythm.
- Clears pending scheduling and hides loop status when any user prompt arrives, including prompts injected by another extension; only the scheduler's exact expected continuation prompt preserves the rhythm.

For the normal interrupt window, call `grow_loop` without arguments. To check asynchronous work again after one minute, call it with `{ "after_seconds": 60 }`. The one-hour maximum keeps the tool focused on bounded asynchronous checks rather than long-term scheduling. Agents should estimate the next useful check from the expected remaining duration, reassess after every wake, and shorten later waits as completion approaches instead of repeating one interval mechanically.

The tool never blocks future calls. Whether to continue belongs to the agent and skills, not to a runtime latch, regex, slash command, or hidden state machine.

## Runtime Statuses

- No status — no active loop rhythm, or the operator took the turn.
- `grow-loop ∞N` warning — the next loop prompt is armed and waiting for idle/no pending messages.
- `grow-loop Ns` countdown — Pi is idle and the configured delay is running.
- `grow-loop ∞N` dim — the compact loop prompt was sent for this iteration.

`N` is monotonic within the current extension instance and advances only once when a turn arms its deferred successor. Repeated `grow_loop` calls before that turn ends retain `N`, replace the pending delay, and report that the iteration was already scheduled. Active status clears when the scheduled agent run fully settles without arming a successor, so automatic retry or compaction recovery does not produce a false idle state. There is no `grow-loop stopped` or `grow-loop paused` status; absence of Grow Loop status means the runtime rhythm is no longer active.

With the optional `pi-telegram` extension installed, the Telegram Status screen mirrors the same identity and stays hidden whenever the terminal status is hidden: `Grow Loop: ∞N` for the armed or running iteration, with no countdown or phase text. The mirror reads the same runtime state, fails open without the transport, and changes no scheduling behavior.

## Interruption Model

Any user prompt except the scheduler's exact expected continuation prompt exits the active runtime rhythm. This includes operator input delivered through Telegram, RPC bridges, or other extensions:

```text
Runtime: grow-loop 3.0s or grow-loop ∞2
User: What changed?
Runtime: hides loop status and cancels pending scheduling
Agent: answers, stops, changes direction, or later continues based on intent and context
```

The runtime only clears the rhythm. It does not decide whether the user meant stop, answer first, change direction, or continue afterward. That interpretation belongs to `grow-loop`, and operator intent outranks remaining backlog availability.

## Stop Conditions

Grow Loop should stop and not call `grow_loop` when:

- No high-value actionable or preparable work remains.
- Work is complete.
- Remaining work is gated and preparation is complete.
- The checkpoint signature repeats.
- The next step is unsafe, destructive, approval-gated, credential-gated, account-affecting, or externally blocked.
- Validation regresses enough to require a strategy change.
- Recent user intent means stop, answer, change direction, or wait.

Stopping with exact evidence is progress.

## What It Does Not Do

- No background worker.
- No hidden task queue.
- No slash-command control surface.
- No cycle budget or goal-session state.
- No Escape/abort ownership; Escape remains baseline Pi behavior for active agent turns.
- No replacement for approval on destructive, publishing, credential, account, or external actions.

## Operator Examples

Normal continuation:

```text
User: grow loop
Agent: closes one backlog slice, validates, reports evidence, calls grow_loop
Runtime: grow-loop ∞1 → grow-loop 3.0s → while true | grow loop
```

Terminal stop proof:

```text
Agent: closed release checklist, npm run validate passed, remaining npm publish is approval-gated; restart with "grow loop" after publish approval is ready.
```

## Validation And Evidence

Run `npm run validate` for distribution drift, tests, type checking, compiled import, dependency audit, and package dry-run checks. Text-contract tests verify Skill instructions, and loader checks verify discovery; they do not prove that a live agent will preserve skill selection or honor every gate across turns. Live model behavior must be observed separately, not inferred from green static checks. Remaining reproduced runtime/discovery gaps are owned by [BACKLOG.md](BACKLOG.md).

## Package Shape

Package metadata loads `dist/pi-grow-loop/index.js` and bundled `dist/skills`. `npm run build` synchronizes the committed distribution for npm and git installs; `npm run build:check` rejects drift without rewriting it. Source Skills remain under `skills/`.

Repository files:

- [`index.ts`](index.ts) — optionally delayed `grow_loop` tool and status scheduler.
- [`skills/while-true/SKILL.md`](skills/while-true/SKILL.md) — bounded worker-loop protocol with neutral project-local work-surface discovery.
- [`skills/grow-loop/SKILL.md`](skills/grow-loop/SKILL.md) — continuation meta-protocol.
- [`skills/active-drying/SKILL.md`](skills/active-drying/SKILL.md) — portable carrying-cost refinement lens.
- [`AGENTS.md`](AGENTS.md) — durable project protocol and routing invariants.
- [`BACKLOG.md`](BACKLOG.md) — canonical open work and next growth slices.
- [`CHANGELOG.md`](CHANGELOG.md) — completed delivery history and package-version release notes.
- [`tsconfig.json`](tsconfig.json) — maintainer-side strict no-emit validation for extension and test sources; it is not required by the installed runtime package.
