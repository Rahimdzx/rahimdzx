# Multi-agent task allocation: do task reservations save moves?

Three simulated agents collect 12 jobs on an 11 × 11 grid. The experiment compares independent nearest-goal selection with a shared reservation table under the same starting conditions.

![Side-by-side replay of both policies, using seed 1](replay.svg)

## Run it

From this directory, with Node.js:

```sh
node benchmark.mjs
node benchmark.mjs --write-artifacts
```

The first command runs invariant checks and prints the benchmark results. The second also regenerates [results.json](results.json) and the [seed-1 replay](replay.svg). No dependencies or network access are required.

## What changes between policies?

- **Independent:** Each agent sees outstanding jobs and independently picks the nearest one when idle. Agents do not see each other's assignments.
- **Coordinated:** Idle agents share a reservation table. The dispatcher sorts candidate agent–job pairs by Manhattan distance and reserves each job for at most one agent. This is a greedy heuristic; it does not solve a global optimization problem.
- **Held constant:** The policies share the same 100 layouts (seeds 1–100), step rules, observations of remaining jobs and 35-tick budget. Agents retain a goal until the job is completed, including by another agent. A tick updates all agents; a move is one agent changing cells.

## Measured results

| Metric | Independent | Coordinated |
| --- | ---: | ---: |
| Runs with all 12 jobs completed | 100 / 100 | 100 / 100 |
| Mean ticks to finish | 21.41 | 18.67 |
| Mean total agent moves | 64.23 | 47.39 |
| Mean ticks with two or more agents targeting the same job | 19.26 | 0.00 |

Reservations reduced mean movement by **26.2%** on these layouts. Across the 100 matched pairs, coordination used fewer moves in **92**, tied in **1**, and used more in **7**. The baseline already finished every layout, so the improvement was in efficiency, not completion rate.

**Scope:** A controlled portfolio demo, not a robotics performance claim. The grid has no obstacles or physical collision model; agents may share cells and observe all outstanding jobs. The experiment does not model communication delays or losses, learned policies, or real-world transfer. The animation shows seed 1, not a typical or best-case claim.
