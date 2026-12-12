# Project context

## Ownership

- Keep exactly four portable Skills. `loop` and `while-true` are meta-skills: mark them with top-level YAML `meta: true` and state their operator role in the description. `grow` and `drying` are standalone domain Skills.
- `loop` owns the decision to continue or stop. `while-true` owns decomposition, work-source resolution and one validated cohort. Growth and refinement are complementary criteria, not mandatory phases. Do not duplicate their instructions here.
- A Skill must work independently. Select optional host capabilities by advertised effects, not by vendor or tool name. Preserve operator interruption, uncertainty about delivery and a useful no-provider handoff. Never add a scheduler, tool, command, status UI, provider installation or framework dependency to the bridge.
- Pi ≥1.0.0: package-managed Skills belong to the manifest. The microextension contributes a directory through `resources_discover` for a bare user or trusted project extension checkout only. Preserve package filtering even for local packages inside an extensions directory.

## Delivery

- Edit `skills/` and `index.js`, then sync and commit `dist/`. Git installs cannot rely on npm prepack. Keep the native ESM entry `dist/pi-grow-loop/index.js` and Skill root `dist/skills` compatible with consuming bundles. Do not author a second copy.
- Validate with `npm run validate`. Test startup and reload, raw and managed installs, filtered Skills and the extracted archive. Loader tests prove discovery; instruction checks prove text contracts. Neither establishes real model routing or provider delivery.
- Keep operator guidance in `README.md`, unresolved work only in `BACKLOG.md` and completed delivery history in `CHANGELOG.md` under `## MAJOR.MINOR.PATCH: Release Summary`. Keep historical measurements tied to their tested commits.
