---
name: drying
description: >
  Drying: guard a change or refine architecture to lower change cost without losing guarantees. Use for distillation or strategic reflection when evidence challenges the plan. Audits stay read-only; one pass, no scheduling.
---

# Drying

Reduce carrying cost per unit of useful capability, not line count. Remove the cause of complexity before rearranging it. Count the concepts, edit sites, verification, runtime and operations a change requires. Hidden conventions and relocated work are not savings.

Use the active task's scope, permissions, constraints and native checks. Leave planning, sequencing and continuation to any enclosing workflow. Standalone, complete one bounded pass and stop.

Preserve required behavior, public contracts, data, compatibility, accessibility, security, failure handling and operational guarantees unless explicitly authorized otherwise. These are constraints, not costs that savings can offset. Distinguish refinement from product removal, migration and defect repair. Preserve unrelated work and user-owned changes; authorization to refactor does not permit destructive working-tree cleanup, history rewrites or data deletion.

Review-only work stays read-only. A direct request to dry authorizes scoped implementation only within the active contract, not capability removal. Do not replace removed code with a larger process, framework or reporting system.

## Modes

Select from intent; state the mode only when it prevents ambiguity. Mode selects the lens, not permissions.

- **Guard — during growth:** compare proposed abstractions, state owners, dependencies, extension points and configuration knobs with a simpler adequate form. Each addition must name the present requirement it satisfies. Stay within the feature's affected closure; do not derail delivery or reopen settled decisions without new evidence.
- **Refinement — after growth:** find and implement the strongest justified improvements in the requested project or subsystem when authorized. Work in coherent, independently verifiable slices, not a repository-wide rewrite. Without an explicit target, use the active project's current work as the boundary and say so.

After review, distinguish defects from avoidable complexity. In authorized execution, test the finding against the current result. A missing shared invariant or check may be cheaper than several local fixes. Revalidate affected guarantees after any change; the old verdict covers only the reviewed state.

An audit applies either mode without mutations. Neither mode requires changes when the existing design wins.

## Strategic reflection

When evidence overturns a premise, several tasks point to one cause, or repeated effort stops changing decisions, pause before doing more. **Starting today with what we now know, would we choose the same route to the same goal?** Follow the impact from the current step back through the plan to the strategy only as far as the evidence reaches. A routine step needs no ceremony.

- Name the changed fact, the assumption it affects and the decision that another measurement or change could alter. Ignore sunk effort. Consider the agent’s own repeated reads, checks, handoffs and reporting as work too.
- Compare staying the course with the cheapest credible alternative: remove the need, address a common cause, combine work or redirect effort to a stronger constraint. Include transition costs and the best argument for continuing. Keep the route if it still wins; a blocked or expensive obligation is not obsolete.
- Preserve the goal, mandatory gates and scope. Changes to them require owner approval. Within existing authority, revise the canonical plan or return the proposed change to its owner; in review-only work, recommend only. Keep valid evidence, dependencies and unresolved obligations visible. A plan-only change counts as progress when verified against affected consumers and acceptance criteria, not when it merely reorders prose.

For a material pivot, give the owner the evidence, what to keep or change, and what would reverse the decision. For example, if several failing comparisons used a biased instrument, check that instrument against a control before tuning each component. Repeat only affected comparisons, retaining any required independent qualification.

## Check the trade-off

For routine guard work, trace a real use or change through the affected owners and consumers. Compare the proposal with leaving things alone and with the simplest adequate design. What gets cheaper, what new coordination or failure modes appear, and what check could disprove the gain? Include transition costs. **No-op is a valid winner.**

For refinement, or before changing ownership boundaries, deleting suspected dead code or accepting material preservation risk, read the [refinement procedure](references/refinement.md). For a broad audit, disputed boundary or unclear cause, consult [diagnostic lenses](references/lenses.md).

Pin required behavior before edits. Verify both the intended outcome and retained guarantees, including relevant errors and side effects. Reuse applicable checks on the integrated result; measure performance claims against a comparable baseline. Defer unsafe changes. For consequential changes consider independent review when available and worthwhile.

## Stop and Handoff

Stop when no further justified, safely verifiable improvement fits the slice or a limit intervenes. Do not retry rejected ideas without new evidence or a different mechanism. Return scope, before/after cost for a real change, preserved guarantees, checks and limits. Separate measured gains from structural ones. Say what still earns its cost or why nothing pays; do not spend savings on new features or claim global optimality.
