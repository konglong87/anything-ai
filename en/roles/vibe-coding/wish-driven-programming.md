---
title: "Wish-Driven Programming: From Ambition to Verified Change"
description: "Turn five ambitious coding wishes into a Coding Agent workflow with a baseline, evidence, and rollback."
difficulty: intermediate
roles: [vibe-coding, programmer]
type: guide
duration: 15min
tags: [Wish-Driven Programming, AI Coding, Coding Agent, Performance, Refactoring]
---

# Wish-Driven Programming: From Ambition to Verified Change

Want a coding agent to improve an existing project but aren't sure where to start? Ask a bold question to surface options, then use baselines, constraints, and tests to decide which changes are worth making.

**Working on a real project?** [Jump to the copyable prompt](#copy-prompt). Start with one module and one wish. Diagnose first; edit later.

[阅读中文版](../../../roles/vibe-coding/wish-driven-programming.md)

## Five wishes

1. Make this code 100 times faster.
2. Delete half the code without losing any functionality.
3. Find every potential edge case and logic flaw.
4. Assume you have unlimited time and reconsider the entire technical design.
5. Polish this project to the standard of a top engineer.

**A wish starts an inquiry; it isn't an acceptance criterion.** “100×” asks whether an order-of-magnitude gain is possible. “Half” asks where complexity comes from. “Every” asks you to state what the review covers, not to prove nothing was missed. See [AI Is Not a Wishing Well](../../0-start-here/ai-not-wishing-well.en.md) for the distinction between making a request and taking responsibility for the result.

## From wish to evidence

Read the project rules, entry points, critical paths, existing tests, and known failures. Record **what is in scope, what must stay unchanged, and what would count as success**. If you lack a test or baseline, propose how to obtain it rather than guessing. Pick the directions that matter. When combining them, confirm architectural constraints and migration risks before making changes in small batches.

| Wish | What to do | What counts as evidence |
| --- | --- | --- |
| Speed it up | Pick a slow path and a representative workload; measure before diagnosing | Repeat before and after under the same conditions, and report variance, trade-offs, and any missed target |
| Halve the code | Look for duplication, dead code, and unnecessary abstractions; pin down public behavior first | Compare outputs or run regression tests; treat line count as a signal, not a quota |
| Find edge cases | Review inputs, state, concurrency, dependencies, resources, data, and compatibility | Record location, triggering conditions, impact, evidence, and what was not covered |
| Revisit the design | Compare keeping the current design, changing part of it, and replacing it; examine ownership, coupling, and state | Explain expected benefits, migration costs, compatibility, and rollback; prioritize within the real budget |
| Polish the project | Improve boundaries, error handling, logging, configuration, tests, and docs on the critical path | Make small, reviewable changes; run relevant tests and builds, and capture real end-to-end screenshots for UI changes |

## Edge-case checklist

| Area | Where to start |
| --- | --- |
| Inputs and data | Empty values, limits, invalid formats, duplicates, precision, encoding, time zones |
| State and concurrency | First run, repeat submissions, idempotency, out-of-order events, concurrent writes, retry after partial failure |
| Dependencies and resources | Timeouts, rate limits, unavailable services, exhausted quotas, resource cleanup after cancellation |
| Permissions and compatibility | Check access controls with existing authorized tests; check legacy interfaces, historical data, and upgrade behavior |

Distinguish **verified, not yet verified, and not applicable**. “No findings” does not mean “tested.” Record out-of-scope findings without refactoring unrelated code.

## Copyable prompt {#copy-prompt}

Fill in the brackets and give the block to a coding agent with repository access. The first run produces a diagnosis and plan. Approve specific changes in the same conversation after reviewing the scope.

<div class="copyable-prompt">

```text
Goal: [choose performance, simplification, edge cases, architecture, or polish]
Scope: [repository, module, files, or critical path]
Symptoms and environment: [known issue, environment, representative data or load]
Preserve: [public interfaces, data format, behavior, compatibility requirements]
Verification: [existing commands, target metric, key user paths]
Budget and permissions: [time limit, allowed changes, approval requirements]

Start with diagnosis and a plan. Do not edit files yet. Read project rules,
entry points, dependencies, and existing tests; identify reusable code.
Run permitted baseline checks and distinguish observation from inference.
Report missing data, tests, or permissions. Do not invent results.

For each selected direction:
1. Performance: measure first, propose a bottleneck hypothesis, compare like for like.
2. Simplification: find duplication, dead code, and needless abstractions;
   preserve external behavior and do not delete code to hit a line-count target.
3. Edge cases: cover inputs, data, state, concurrency, dependencies, resources,
   permissions, and compatibility. Record impact, evidence, and gaps; use
   existing tests within the authorized scope to verify findings.
4. Architecture: compare keeping, adjusting, and replacing the current design.
   Explain costs, migration, compatibility, and rollback.
5. Polish: prioritize module boundaries, failure handling, logs, tests, and docs.

Rank findings by impact, evidence, cost, and risk. Propose the smallest verifiable
change, acceptance criteria, and a stopping rule. Wait for explicit approval.
Ask again before expanding scope, changing public contracts, deleting data, or
deploying. After each batch, report locations, commands, results, and remaining risk.
Stop when the goal is met, the budget is exhausted, or verification is blocked.
Mark the result achieved, partially achieved, or unverified.
```

</div>

## Example: Diagnose one site build

In Anything-AI, replace “make the website 100 times faster” with “diagnose the VitePress build only. Hold the commit, Node version, dependencies, inputs, and cache conditions constant for baseline runs. Time `npm run docs:build` repeatedly. If indexing or metadata handling turns out to be a hotspot, propose one reversible change, then check that selected pages, navigation, and metadata stay unchanged.”

This is an **example of an acceptance plan**, not a measured speedup. If the slowest step is outside the agreed scope, report it without changing the entire site.

## Further reading

- [Vibe Coding Workflow](./workflow.md): apply this process during review and refactoring.
- [Coding Agent in Practice](../../3-ai-agents/coding-agent-practice.md): choose a collaboration mode and set boundaries.
- [Loop Engineering](../../../4-advanced-topics/loop-engineering.en.md): automate verification and feedback once the manual workflow is stable.
