# Refinement and high-risk changes

## 1. Establish Obligations, Cost and Evidence

Read project instructions, current work and the implementation before diagnosing. Trace affected behavior through callers, contracts, configuration, tests and operational paths. For project-wide requests, map responsibility areas before choosing a slice; deeper inspection follows actual dependencies.

Establish a compact baseline:

- **Capability and invariants:** what users, callers and operators rely on; which safety, error, compatibility, lifecycle and performance guarantees must survive.
- **Ownership:** where state, policy and contracts are defined; which copies are authoritative, derived, cached or historical.
- **Carrying cost:** concepts a reader must load, coordinated edit sites per supported change, state copies kept in sync, runtime work, validation and operational burden.
- **Pressure evidence:** recurring fixes, conversion ladders, synchronized fields, measured work and, when available, churn and co-change history. Distinguish observed cost from inferred risk; co-change is evidence, not proof of one responsibility.
- **Evidence boundary:** what can be inspected and validated now, and what remains unknown.

**Investigation must earn its cost too.** Start with cheap discriminating checks. Deepen analysis only when plausible surplus, impact radius or the cost of being wrong justifies it. Prefer evidenced recurring costs, disputed ownership and risky synchronization, or measured bottlenecks over cosmetic opportunities; let the project's actual constraints decide priority. Reuse valid evidence instead of repeatedly surveying the repository.

History is useful, not mandatory. A traced change path, ownership argument or type invariant can demonstrate cost without telemetry. Appearance alone cannot. Do not force speculative savings into a numerical score or spend more proving a minor gain than it can plausibly repay.

Do not infer dead code from one search with no hits. Check exports, dynamic registration, configuration, serialization, generated consumers, platform/feature variants and supported external use. One visible caller does not make a public contract private. Unknown usage calls for investigation or deferral, not deletion.

## 2. Find the Cause, Not Just the Repetition

Trace the source of a recurring cost through the affected path. Prefer fixing its cause to moving complexity to another owner. For a broad audit, a contested boundary, or when the cause is unclear, consult [diagnostic lenses](lenses.md). Do not apply every lens by default.

## 3. Admit Only Reforms That Pay

For each material candidate, establish:

- **Pressure and location:** the demonstrated cost or risk, and where it originates.
- **Move:** delete, derive, narrow, merge, re-represent, extract or reuse. Prefer one change at the owning model or boundary over many symptom edits. Compare with leaving the code alone.
- **Preservation:** required behavior, guarantees and consumers of the old shape.
- **Ledger:** carrying cost before → after, new costs and risks, one-time investigation, implementation, migration and validation effort, and plausible payback over the project's actual change horizon. Account for expected failure costs and uncertainty where evidence supports them; never trade mandatory guarantees for estimated savings. Keep unlike costs visible; avoid false precision. Uncertain speculative payback defers the candidate.
- **Falsification:** the check, traced path, representative change or measurement that could show the proposal wrong or not cheaper. Challenge the preferred design with the strongest plausible keep-as-is case.

Keep this implicit for obvious local changes; use a short note for material trade-offs, not a scoring sheet. A reform may add lines and still pay, or delete lines and still cost. Structural reasoning can justify a maintenance gain; performance claims require measurement.

**Counterfeit savings do not count:** compressed syntax, hidden conventions, weakened guarantees, deleted checks, unaccounted cost relocation or hypothetical future flexibility. Elegance is a hypothesis, not evidence. A candidate blocked by evidence, compatibility, data or safety questions blocks itself, not unrelated safe reforms.

### Decomposition Test

Before adding or removing a boundary:

1. **Owner:** can the responsibility be named precisely, with explicit exclusions?
2. **Locality:** does a real supported change or invariant require fewer coordinated edits or less cross-boundary knowledge?
3. **Interface:** is it narrower and more stable than the internals it hides? Passing most of the host's state and callbacks is relocation, not separation.
4. **Direction:** does dependency flow remain clear and acyclic, without reach-through or a new shared bucket?
5. **Payback:** does isolation, reuse, testing or clarity repay navigation, wiring, indirection and transition costs on the relevant horizon?

A second consumer is one justification, not the only one: an existing safety rule, volatile dependency or independent lifecycle can earn a boundary. A long file alone cannot. Merge units that change together only when the split protects nothing; do not force domain and orchestration together to cut file count.

## 4. Cut in Verifiable Slices

Choose a coherent slice with a clear preservation boundary and decisive validation. Batch low-coupling reforms that share it; sequence dependent ones. Exclude speculative redesign, formatting churn and unrelated repairs.

- **Pin before cutting:** use existing checks first. Where protection is missing, establish the smallest permitted baseline through characterization tests, snapshots, replay, recorded effects or another native evidence method. Do not impose a new test framework. Distinguish required behavior from observed defects; do not silently canonize or repair a defect outside scope.
- **Bound the oracle:** replay or output hashes establish agreement only for the exercised inputs and observed effects. Determinism does not make sampled input coverage exhaustive. Include contract-relevant outputs, state, errors, events, side effects and lifecycle; equal final state alone proves none of the omitted guarantees. Claim a total oracle only for an explicitly bounded domain and observation surface with justified coverage.
- Prefer incremental transformations that keep the project runnable. A broader refactor is justified only when smaller cuts cannot remove the cause. If preservation cannot be established and risk is material, defer the candidate.
- Update affected callers, tests, configuration and docs. Retire superseded scaffolding when authorized; leave no accidental competing sources of truth. Required compatibility adapters may remain with clear ownership.
- Reuse valid analysis and validation; refresh what the change invalidates. If verification rejects a transformation, revise or undo only that task's change. A cleaner diff never excuses changed semantics.

No deletion percentages, line budgets, abstraction quotas or fixed pass counts. No minification, code golf, opaque metaprogramming, universal helpers or architecture for its own sake.

## 5. Prove Preservation and Surplus

Green checks do not establish architectural improvement; structural arguments do not establish behavioral preservation. Show both with the applicable required checks:

- **Preservation:** exercise relevant accepted/rejected inputs, edge states, errors, compatibility, side effects and lifecycle. Follow contracts through call sites. Disclose pre-existing failures and remaining uncertainty.
- **Surplus:** show concrete before → after: several policy decisions become one owner, synchronized fields become a derivation, a supported change touches fewer boundaries, or a stage disappears. Account for new costs and verify nothing was merely hidden or relocated.
- **Measurement:** any speed, memory, I/O, startup, build or bundle claim needs a representative workload and comparable baseline. Fewer lines or a plausible complexity estimate is not a measured speedup. Separate measured results from structural expectations.
- **Comprehension:** walk one real use case and one relevant change through the retained design. A reader should locate policy, state transitions and failures without chasing aliases or hidden conventions.

Update existing context surfaces where reality changed, without documentation ceremony.
