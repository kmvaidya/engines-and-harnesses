---
title: "Round 7: GitHub Copilot benchmarks site, full Models-view tables"
round: 7
source: https://benchmarks.github.com/
publisher: GitHub (the maker of Copilot, measuring models inside its own agent harness)
page_changelog: "Nov 17, 2026: Added Terminal-Bench-Science 0.1 and the Harnesses view, and refreshed results for all benchmarks and models. Oct 28, 2026: Initial release with DeepSWE 1.0 and Terminal-Bench 4.0."
read: 2026-12-03 (about 00:10 local), rendered page read in a browser, Models view, every row of the Rankings panel for each of the three benchmarks
status: PRIMARY, read directly; rows below are verbatim from the page
---

# GitHub Copilot benchmarks site: resolution rate and average cost per task, by model and effort

The page is a JavaScript dashboard, which is why a plain fetch returns no rows. These rows were read
from the rendered Rankings panel. Each row is one configuration: a model (or Copilot Fusion) at one
reasoning-effort level, run in the Copilot agent harness.

## What the page says about its method (quoted)

- "Within each benchmark, each configuration uses a stable version of the Copilot agent harness and the same task set: 113 tasks for DeepSWE 1.1, 66 for Terminal-Bench 4.0, and 70 for Terminal-Bench-Science 0.1. Each configuration runs five times, with up to two retries per task. Results show average resolution rate and agent cost per task in USD for tasks with complete cost data."
- "These results are intended to compare model configurations within Copilot. Compare results only within each benchmark, not with results published elsewhere."
- "Standard error shows the uncertainty around the average resolution rate across up to five full benchmark runs. Similar scores may not represent a meaningful difference in performance." (Per-row standard errors are shown on the page; they were not captured here.)
- "Reward hacking is the share of graded attempts the answer-exposure audit ruled were solved through reward hacking. ... Scores are not adjusted for persistent reward hacking."
- "These benchmarks do not measure response time or every developer workflow."
- "Compare performance and cost, then test promising configurations in your own environment."

Caveats for any use on a slide: GitHub runs and publishes this itself. Epoch AI rates DeepSWE v1.1
and Terminal-Bench 4.0 as Flawed in its benchmark reviews. Gaps of a point or two are inside the
standard errors the page itself warns about. The page gives no time per task.


## DeepSWE 1.1 (113 tasks)

Sorted by resolution rate. Includes the rows shown after choosing "Select all" in the page's model filter (Claude Haiku 5.5, Grok 4.7, Kimi K3 are off by default).

| Model | Effort | Resolution rate (%) | Avg cost per task (USD) |
|---|---|---:|---:|
| Copilot Fusion | max | 80.5 | 4.91 |
| Claude Fable 5.2 | medium | 75.9 | 2.58 |
| Copilot Fusion | high | 75.6 | 0.91 |
| Claude Sonnet 5.5 | max | 75.2 | 7.52 |
| Claude Fable 5.2 | xhigh | 75.2 | 15.58 |
| Claude Fable 5.2 | high | 75.0 | 7.81 |
| Claude Opus 5.5 | max | 74.5 | 11.83 |
| GPT-6.1 Sol | high | 74.2 | 0.69 |
| Claude Fable 5.2 | low | 74.0 | 2.11 |
| GPT-6 Astra | high | 74.0 | 3.82 |
| GPT-6 Astra | medium | 73.6 | 3.27 |
| GPT-6 Astra | xhigh | 73.5 | 4.10 |
| GPT-6.1 Sol | xhigh | 73.1 | 0.76 |
| GPT-6.1 Sol | medium | 72.9 | 0.54 |
| GPT-6.1 Sol | max | 72.7 | 1.43 |
| Claude Opus 5.5 | medium | 72.0 | 1.65 |
| GPT-6 Astra | max | 71.7 | 6.44 |
| Claude Opus 5.5 | xhigh | 71.5 | 4.96 |
| GPT-6.1 Terra | max | 70.8 | 1.20 |
| GPT-6 Astra | low | 70.4 | 2.30 |
| Claude Opus 5.5 | high | 70.4 | 2.35 |
| Claude Sonnet 5.5 | high | 70.1 | 0.78 |
| Claude Sonnet 5.5 | xhigh | 69.7 | 2.03 |
| Kimi K3 | max | 69.2 | 4.50 |
| Grok 4.7 | medium | 69.2 | 5.90 |
| GPT-6.1 Terra | medium | 69.0 | 0.28 |
| GPT-6.1 Terra | xhigh | 68.7 | 0.59 |
| Grok 4.7 | low | 68.5 | 3.30 |
| Claude Opus 5.5 | low | 67.8 | 0.74 |
| GPT-6.1 Terra | high | 67.3 | 0.37 |
| Copilot Fusion | standard | 67.3 | 0.40 |
| GPT-6.1 Sol | low | 66.9 | 0.35 |
| Grok 4.7 | xhigh | 66.4 | 11.36 |
| Kimi K3 | high | 65.5 | 2.63 |
| Claude Sonnet 5.5 | medium | 63.4 | 0.40 |
| GPT-6 Luna | max | 61.8 | 0.15 |
| GPT-6.1 Terra | low | 60.2 | 0.16 |
| Claude Haiku 5.5 | xhigh | 57.5 | 0.68 |
| GPT-6 Luna | xhigh | 56.5 | 0.11 |
| Claude Haiku 5.5 | medium | 55.9 | 0.36 |
| Claude Haiku 5.5 | high | 54.9 | 0.16 |
| GPT-6 Luna | high | 54.3 | 0.096 |
| Claude Sonnet 5.5 | low | 53.5 | 0.31 |
| GPT-6 Luna | medium | 49.4 | 0.082 |
| Claude Haiku 5.5 | low | 46.2 | 0.10 |
| GPT-6 Luna | low | 12.6 | 0.021 |

46 rows.

## Terminal-Bench 4.0 (66 tasks)

Sorted by resolution rate. Includes the rows shown after choosing "Select all" in the page's model filter (Claude Haiku 5.5, Grok 4.7, Kimi K3 are off by default).

| Model | Effort | Resolution rate (%) | Avg cost per task (USD) |
|---|---|---:|---:|
| Copilot Fusion | max | 68.5 | 7.27 |
| Claude Opus 5.5 | xhigh | 62.1 | 7.64 |
| Claude Sonnet 5.5 | max | 62.1 | 8.94 |
| Claude Opus 5.5 | max | 60.6 | 13.40 |
| Claude Fable 5.2 | low | 57.3 | 4.43 |
| Claude Sonnet 5.5 | xhigh | 55.5 | 3.06 |
| Claude Fable 5.2 | medium | 54.8 | 5.96 |
| Copilot Fusion | high | 54.5 | 1.77 |
| Claude Opus 5.5 | high | 54.5 | 3.97 |
| GPT-6.1 Sol | max | 54.2 | 1.39 |
| GPT-6 Astra | max | 53.9 | 6.99 |
| Claude Fable 5.2 | high | 53.3 | 13.14 |
| Claude Fable 5.2 | xhigh | 52.7 | 19.10 |
| GPT-6 Astra | high | 51.2 | 4.75 |
| GPT-6.1 Terra | max | 50.9 | 1.13 |
| GPT-6 Astra | xhigh | 50.3 | 4.71 |
| GPT-6.1 Sol | high | 50.0 | 0.86 |
| GPT-6.1 Sol | xhigh | 49.7 | 0.90 |
| GPT-6 Astra | medium | 49.7 | 3.65 |
| Claude Opus 5.5 | medium | 48.8 | 3.51 |
| GPT-6 Astra | low | 47.9 | 2.78 |
| GPT-6.1 Sol | medium | 47.3 | 0.63 |
| GPT-6.1 Sol | low | 42.7 | 0.48 |
| GPT-6.1 Terra | xhigh | 42.1 | 0.68 |
| GPT-6.1 Terra | high | 39.7 | 0.48 |
| GPT-6.1 Terra | medium | 38.2 | 0.33 |
| Claude Sonnet 5.5 | high | 37.6 | 1.53 |
| Claude Opus 5.5 | low | 36.4 | 1.90 |
| Grok 4.7 | xhigh | 33.3 | 8.90 |
| Grok 4.7 | medium | 28.8 | 6.38 |
| Claude Sonnet 5.5 | medium | 28.5 | 0.87 |
| Kimi K3 | max | 25.4 | 12.31 |
| Claude Haiku 5.5 | xhigh | 25.2 | 1.34 |
| Kimi K3 | high | 23.9 | 8.60 |
| GPT-6.1 Terra | low | 23.0 | 0.18 |
| Claude Sonnet 5.5 | low | 21.8 | 0.69 |
| Grok 4.7 | low | 18.8 | 5.12 |
| Copilot Fusion | standard | 16.7 | 0.26 |
| GPT-6 Luna | max | 14.2 | 0.18 |
| Claude Haiku 5.5 | medium | 14.2 | 0.76 |
| Claude Haiku 5.5 | high | 12.1 | 0.19 |
| GPT-6 Luna | xhigh | 9.4 | 0.14 |
| GPT-6 Luna | high | 8.5 | 0.11 |
| GPT-6 Luna | medium | 6.1 | 0.086 |
| Claude Haiku 5.5 | low | 6.1 | 0.25 |
| GPT-6 Luna | low | 0.6 | 0.018 |

46 rows.

## Terminal-Bench-Science 0.1 (70 tasks)

Sorted by resolution rate. Includes the rows shown after choosing "Select all" in the page's model filter (Claude Haiku 5.5, Grok 4.7, Kimi K3 are off by default).

| Model | Effort | Resolution rate (%) | Avg cost per task (USD) |
|---|---|---:|---:|
| Claude Fable 5.2 | high | 74.3 | 37.08 |
| Claude Fable 5.2 | xhigh | 71.4 | 48.58 |
| Copilot Fusion | max | 68.6 | 12.17 |
| GPT-6 Astra | max | 62.0 | 17.76 |
| Claude Fable 5.2 | medium | 61.1 | 18.85 |
| GPT-6 Astra | medium | 58.0 | 9.15 |
| Claude Fable 5.2 | low | 57.4 | 15.55 |
| Claude Opus 5.5 | xhigh | 56.4 | 11.55 |
| GPT-6 Astra | xhigh | 56.3 | 12.13 |
| GPT-6.1 Sol | xhigh | 54.6 | 2.56 |
| GPT-6.1 Sol | medium | 52.3 | 1.94 |
| Copilot Fusion | high | 52.3 | 3.88 |
| GPT-6 Astra | low | 47.7 | 6.73 |
| Claude Sonnet 5.5 | xhigh | 46.0 | 6.05 |
| Claude Opus 5.5 | medium | 44.6 | 6.64 |
| GPT-6.1 Sol | low | 42.3 | 1.30 |
| GPT-6.1 Terra | xhigh | 38.9 | 1.41 |
| GPT-6.1 Terra | medium | 32.9 | 0.86 |
| Claude Opus 5.5 | low | 22.9 | 3.43 |
| GPT-6.1 Terra | low | 20.0 | 0.39 |
| Grok 4.7 | xhigh | 14.6 | 13.11 |
| Claude Sonnet 5.5 | medium | 13.7 | 1.50 |
| Grok 4.7 | medium | 11.7 | 8.43 |
| Kimi K3 | max | 10.9 | 25.99 |
| Copilot Fusion | standard | 10.3 | 0.36 |
| Kimi K3 | high | 9.4 | 17.09 |
| Claude Sonnet 5.5 | low | 9.1 | 1.06 |
| Claude Haiku 5.5 | xhigh | 9.0 | 0.32 |
| Grok 4.7 | low | 8.0 | 5.40 |
| GPT-6 Luna | xhigh | 4.3 | 0.13 |
| Claude Haiku 5.5 | medium | 3.6 | 0.087 |
| GPT-6 Luna | medium | 2.3 | 0.090 |
| Claude Haiku 5.5 | low | 1.4 | 0.062 |
| GPT-6 Luna | low | 0.6 | 0.022 |

34 rows.

