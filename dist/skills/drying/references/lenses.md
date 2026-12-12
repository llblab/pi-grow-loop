# Find the Cause, Not Just the Repetition

Use relevant lenses as search heuristics within scope, not a mandatory repository-wide checklist. Surface material opportunities, reasons to keep complexity and validation gaps. “Not inspected” is not “clean”; exhaustive coverage is not the deliverable.

- **Paths and duplication:** can one supported path replace competing implementations, half-retired paths or unnecessary stages without losing a distinct promise? Consolidate shared meaning at its owner, not matching syntax. Local repetition can cost less than coupling independent policies.
- **Representation:** can a better model remove branches, flags, sentinels, conversion ladders or invalid states? Close the gap between representable and permitted states at the owner instead of repairing it at every consumer. Keep genuinely different concepts distinct.

```ts
// Consumers must reconstruct the relationship between status and payloads.
type LooseJob<R, E> = { status: 'pending' | 'done' | 'failed'; result?: R; error?: E };
// The relationship is explicit; external inputs still require validation.
type Job<R, E> =
  | { kind: 'pending' }
  | { kind: 'done'; result: R }
  | { kind: 'failed'; error: E };
```

- **State and lifecycle:** can derivation remove synchronization and invalidation work? Preserve caches, persistence, historical snapshots and redundancy that serve demonstrated latency, recovery, audit or correctness needs. Derived current state is not automatically a substitute for historical truth.
- **Boundaries and contracts:** do boundaries follow independent reasons to change? Would merging expose one cohesive responsibility, or extraction isolate a real policy, invariant, dependency or lifecycle? Do flags, callbacks and exports express supported variation, or hide an unnecessarily generic mechanism? Preserve compatibility and operational escape hatches that still have a job.
- **Machinery and dependencies:** which wrappers, adapters, registries or libraries remove more complexity than they introduce? Prefer existing capabilities; do not replace mature dependencies with home-grown equivalents to lower a count.
- **Idiomatic expression:** use established constructs and standard APIs for the project's supported versions, including conventional data flow, resource management and error handling. Respect justified local conventions; avoid fashion, cosmetic uniformity and brevity for its own sake.
- **Idempotent effects:** distinguish retrying the same logical request from intentionally starting a new operation. Prefer existing set/upsert/reconcile or idempotency mechanisms at the owning boundary over bespoke deduplication. Preserve explicitly non-idempotent behavior. For affected retryable paths, verify repeats, partial failure and relevant concurrent retries; an upsert alone does not prove end-to-end idempotency. Do not invent global caches, deduplication stores or exactly-once guarantees without a demonstrated requirement and supporting mechanism.
- **Work and flow:** can an algorithm, query, representation or pipeline remove repeated work, allocation, I/O, conversion or coordination? Account for costs across callers, startup, memory, build time and services, not just the edited function.
- **Failure and operations:** place validation, retries, fallbacks, logging and recovery at the correct boundary. Prove redundancy before removing checks; trust-boundary validation, useful context and diagnosability are muscle.
- **Tests and evidence:** express current invariants, meaningful input classes and supported regressions rather than obsolete implementation structure. Consolidate fixtures only with equivalent protection. Never delete failing checks or lower the bar to manufacture a gain.
- **Tooling and documentation:** replace hand-synchronized scripts, settings and contradictory instructions with a canonical source where it pays. Retire stale paths only with consumers accounted for. Follow existing documentation and packaging conventions.
- **User and operator surfaces:** check task order, concepts, states, setup, delivery and recovery. Do not shift implementation complexity onto people, hide errors, remove access or gratuitously replace established interaction patterns.

Inspect interactions: deduplication can worsen ownership; caching trades runtime work for state; a smaller API can spread branching across callers. A trade-off may pay, but relocation alone is not a saving. Optimize the whole affected path while preserving its constraints.
