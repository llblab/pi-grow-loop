---
name: while-true
meta: true
description: >
  Meta-skill for “while true”: reconcile a plan, advance a backlog or decompose a request and integrate perspectives in one validated cohort. No scheduling.
---

# While True

Make as much useful, verified progress as fits one attributable pass. Do not stop at the first small success when more independent work safely fits. Do not start a second cohort. The caller owns continuation beyond the pass.

For a comma sequence, load and apply one Skill at a time, left to right. Read the enclosing operator first. In `while-true(A, loop(B, C))`, finish A before loading the inner operator, then validate B's result before loading C. Do not prefetch later Skills or batch their reads. Stop at an unmet prerequisite. On resumption reuse current instructions and continue at the saved stage, not the beginning.

## Establish the work

Bind scope, outcome, permissions, constraints and acceptance evidence. Reality outranks stale plans. Read only the relevant project instructions, current changes, materials and checks. Separate observations, assumptions, follow-ups and research needs. Do not invent tasks or harvest unrelated work.

- **Planned execution:** Use one canonical source. A trusted `Canonical open work: <path or external reference>` in applicable delivery instructions takes precedence. Resolve relative paths from the declaring file. For declarations, competing sources, stale pointers or feature-local ownership, apply [work-source rules](references/work-source.md). Otherwise use the nearest actively maintained backlog, plan, roadmap, TODO or release checklist governing this scope. Bootstrap a plan from an explicit delegated outcome, concrete failed check or verified requirement only when conventions permit. If no trustworthy basis exists, stop with the smallest missing input.
- **Direct composition:** For a self-contained request with no plan obligations, use the requested result and acceptance conditions directly. Do not create a backlog just to combine methods. Do not use this path to bypass an existing work owner.

Reconcile the plan before selecting planned work. If evidence challenges the route, apply justified revisions within your authority before choosing the next task. Close what is satisfied, narrow, split or retarget what changed, defer lower priorities, and identify gates. Preserve the same owner across passes unless user direction or verified ownership changes. An empty plan is not permission to expand scope.

## Choose the outcome, not the first checkbox

A work source tells you where to look, not when to stop. With no target, inspect the active project's priorities and concrete failures for a worthwhile outcome. With a specific request, keep that scope. A version identifies a milestone, not permission to publish. Never infer a mandate from an empty or conflicting plan.

For sustained work from a project backlog, target the best justified next release candidate when the project has a release boundary, otherwise one coherent user outcome. Compare value, dependencies, risk and cost against doing less. Include the changes needed to make the result useful together; exclude unrelated wins. Define completion before dividing it into passes. For example, an importer fix is not release-ready if compatibility, documentation or required version and history updates remain unchecked. Reconcile open work and validate the integrated candidate. Stop before external delivery unless separately authorized.

## Decompose and compose

1. Identify the smallest independently useful outcomes, ordering constraints and the check that could falsify each. Keep a coherent change intact. Do not equate tasks with files, tools, agents or skills.
2. Select only methods needed for the result, from their advertised purpose. Load the selected instructions from their declared locations, not the whole catalogue. A named missing method requires clarification, not silent substitution. A missing optional aid need not block an independently valid approach.
3. For `A + B`, apply complementary criteria to one result without prescribing order; do not execute the task twice. For `A, B` (between methods, not punctuation in task text), use A's verified output only when it satisfies B's inputs and preconditions. Never treat a proposal as approval. Keep one execution owner, preserve all applicable restrictions and stop at conflicting requirements that affect the next action. Review-only stays read-only.
4. Reuse evidence only for the same question and unchanged relevant inputs. Integrate findings, reconcile contradictions and label unresolved differences. Example: for a dependency review plus a cost analysis, trace the same dependency once, assess both ownership and change cost, then return one recommendation. No delegation is implied.

### When repetition is scoped inside the task

For `while true(loop(A + B))`, select one outcome before applying the repeated methods. A preceding inquiry may inform selection; resolve only uncertainties that could change it. A cohort is a validation boundary, not the entire outcome. Carry dependent work into later passes of that outcome. Hand off its identity, acceptance checks and remaining evidence gap with the parent scope. On a resumed inner pass, revalidate that same outcome instead of selecting other work. If it is stale or no longer authorized, stop and report why. Each pass still validates one cohort; only an explicit outer repetition can reopen task selection.

## Assemble one validation cohort

Choose in order: explicit user direction, safety or correctness exposed by reality, project priority, plan order, then risk reduction. Prefer a quick unblocker at equal priority. Execute local actionable work or safe preparation that still reduces a gated risk. Name the exact missing human decision, environment, upstream change or approval for other work. Proceed without preference checks when the safe next step is clear.

Batch independent low-coupling tasks by default when they share scope, source, risk and validation, have disjoint or predictable effects and cheap individual checks, and combined failures remain attributable. Use one task for coupled, ordered, large, high-risk or ambiguous work. A prerequisite and its dependent are not independent; leave the dependent for a later cohort. Do not postpone a higher risk merely to batch.

**Anti-Bullshit Gate:** For each candidate, establish value, priority, evidence, independence, authority and a practical falsifier. Could narrowing, removing or documenting the cause solve it better? Drop unjustified work. Stop when only speculative, unsafe, low-value or blocked work remains.

## Execute and hand off

- Execute retained tasks one at a time. Run the cheapest focused check after each, before the next task. If it fails or coupling appears, stop adding work, isolate and correct or narrow the affected task. Reconcile plan changes as they arise.
- For a recurring failure, trace the drift, fix its owner, add a narrow guard and record the boundary. Keep setup and public guidance aligned. Preserve unrelated work and established obligations.
- Run proportional shared validation for the retained result. Attribute failures using focused evidence before adding work. Distinguish local checks from unrun live proof. Do not claim completion at an unverified boundary.
- When review is combined with execution, validate first even inside a `+` group. If a review follows this cohort, hand off the exact verified result, checks and limits. Keep that review separate and read-only; return findings to authorized execution for assessment, never auto-fix them. On failed validation or interruption, report the incomplete handoff instead of advancing.
- Return the scope and work source, cohort and batching rationale, changes or findings, focused and shared evidence, plan transitions, highest-value feasible remainder or exact blocker. For open-ended work preserve a concrete stop condition. Stop on repeated unchanged evidence. A standalone invocation never schedules a successor.
