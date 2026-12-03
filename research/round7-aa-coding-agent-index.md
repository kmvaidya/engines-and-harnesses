---
title: "Round 7: Artificial Analysis Coding Agent Index v2.1, every published configuration"
round: 7
source: https://artificialanalysis.ai/agents/coding-agents
publisher: Artificial Analysis (independent tester; runs the benchmarks itself, three attempts per task)
read: 2026-12-03 (about 00:25 local), from the data embedded in the rendered page; the page's data stamp reads 2026-12-03T02:13 UTC
status: PRIMARY, read directly by the reviewer; column totals checked against the page
---

# Artificial Analysis Coding Agent Index v2.1: 68 agent, model and effort configurations

What the page says: "Composite index of 3 benchmarks: FrontierCode-AA 2.0 (software engineering
tasks, 132 tasks, by Cognition, implemented by Artificial Analysis); Terminal-Bench 4.1 (agentic
terminal use, 66 tasks, by Laude Institute); SWE-Atlas-QnA-AA (technical Q&A, 124 tasks, by Scale
AI, grading adjusted by Artificial Analysis). Each benchmark score is the mean score over three
attempts per task. The Index gives equal weight to its 3 benchmark components."

Columns: scores are percentages (mean reward x 100). **Cost per task and time per task are the
page's averages across all three benchmarks for that configuration; the page publishes tokens per
benchmark but not cost per benchmark.** A dash means the page shows no value. Effort "-" means the
page lists no effort label for that row. Agent names are as the page spells them, except that
"Copilot CLI" and "GitHub Copilot CLI" are the same agent (slug copilot-cli, version 1.0.85) and
"Opencode"/"OpenCode" are the same agent.

Notes for use on a slide: only two configurations run inside GitHub Copilot (GLM-5.3-Flash and
GPT-6 Luna, both at max). "Devin Fusion CLI" is Cognition's router product and is not Copilot
Fusion. "Muse Wonder Full" has no public API and no cost. Scores are means over three attempts per
task, so a score is an average, not a count of tasks passed.

| Agent (harness) | Model | Effort | Index | FrontierCode-AA 2.0 | SWE-Atlas-QnA-AA | Terminal-Bench 4.1 | Cost per task (USD) | Time per task (s) |
|---|---|---|---:|---:|---:|---:|---:|---:|
| Antigravity CLI | Gemini 4 Argon | high | 45.5 | 24.8 | 55.1 | 56.6 | 9.46 | 2264 |
| Antigravity CLI | Gemini 4 Carbon | high | 55.5 | 38.0 | 63.7 | 64.6 | 9.75 | 2015 |
| Antigravity CLI | Gemini 4 Hydrogen | xhigh | 52.3 | 36.6 | 60.2 | 60.1 | 4.45 | 1926 |
| Antigravity CLI | Gemini 4 Neon | xhigh | 58.6 | 43.0 | 67.7 | 65.2 | 6.86 | 1829 |
| Claude Code | Claude Fable 5.1 | max | 52.5 | 33.0 | 66.4 | 58.1 | 11.70 | 2181 |
| Claude Code | Claude Fable 5.2 | high | 58.2 | 48.7 | 61.8 | 64.1 | 7.51 | 1879 |
| Claude Code | Claude Fable 5.2 | low | 48.0 | 30.9 | 59.9 | 53.0 | 2.49 | 801 |
| Claude Code | Claude Fable 5.2 | max | 55.7 | 43.6 | 60.5 | 63.1 | 44.22 | 7768 |
| Claude Code | Claude Fable 5.2 | medium | 53.0 | 35.8 | 63.7 | 59.6 | 2.89 | 908 |
| Claude Code | Claude Fable 5.2 | xhigh | 58.5 | 49.2 | 62.1 | 64.1 | 15.47 | 3195 |
| Claude Code | Claude Haiku 5.5 | max | 29.6 | 23.1 | 33.9 | 31.8 | 2.25 | 4646 |
| Claude Code | Claude Opus 5.5 | max | 58.2 | 44.0 | 65.9 | 64.6 | 12.61 | 3919 |
| Claude Code | Claude Sonnet 5.5 | max | 56.3 | 39.1 | 64.2 | 65.7 | 11.40 | 5207 |
| Claude Code | GLM-5.3-Flash | max | 38.9 | 18.8 | 55.6 | 42.4 | 0.58 | 4068 |
| Claude Code | GPT-6 Luna | max | 22.2 | 22.1 | 34.4 | 10.1 | 0.18 | 1381 |
| Claude Code | Qwen3.8 Max | - | 32.7 | 24.8 | 56.2 | 17.2 | 4.03 | 4886 |
| Claude Code | Step 5 Preview | - | 35.8 | 18.5 | 58.6 | 30.3 | 5.99 | 3571 |
| Codex | GLM-5.3-Flash | max | 27.8 | 15.1 | 46.5 | 21.7 | 0.59 | 5505 |
| Codex | GPT-6 Astra | max | 53.1 | 42.6 | 59.1 | 57.6 | 7.63 | 1559 |
| Codex | GPT-6 Luna | max | 25.9 | 24.1 | 38.4 | 15.2 | 0.19 | 1412 |
| Codex | GPT-6.1 Sol | max | 52.2 | 42.5 | 59.9 | 54.0 | 1.51 | 1314 |
| Codex | GPT-6.1 Terra | max | 48.6 | 41.4 | 54.0 | 50.5 | 1.53 | 1686 |
| Codex | GPT-6.2 Astra | high | 52.3 | 42.2 | 54.6 | 60.1 | 2.37 | 947 |
| Codex | GPT-6.2 Astra | low | 35.6 | 26.5 | 36.3 | 43.9 | 0.70 | 469 |
| Codex | GPT-6.2 Astra | max | 53.5 | 41.7 | 55.1 | 63.6 | 5.12 | 1507 |
| Codex | GPT-6.2 Astra | medium | 49.1 | 39.9 | 53.8 | 53.5 | 1.20 | 695 |
| Codex | GPT-6.2 Astra | xhigh | 53.1 | 43.5 | 53.8 | 62.1 | 3.20 | 992 |
| Codex | GPT-6.2 Sol | high | 47.5 | 38.3 | 50.5 | 53.5 | 0.76 | 635 |
| Codex | GPT-6.2 Sol | low | 37.2 | 28.1 | 42.5 | 40.9 | 0.33 | 432 |
| Codex | GPT-6.2 Sol | max | 48.6 | 41.5 | 46.2 | 58.1 | 1.22 | 1051 |
| Codex | GPT-6.2 Sol | medium | 45.4 | 36.3 | 50.3 | 49.5 | 0.57 | 506 |
| Codex | GPT-6.2 Sol | xhigh | 49.8 | 40.4 | 51.3 | 57.6 | 0.90 | 756 |
| GitHub Copilot CLI | GLM-5.3-Flash | max | 35.2 | 15.2 | 54.6 | 35.9 | 0.47 | 4762 |
| DeepSeek Harness | DeepSeek V4.1 Flash 1017 | max | 36.8 | 20.7 | 61.6 | 28.3 | 0.32 | 1887 |
| DeepSeek Harness | GLM-5.3-Flash | max | 37.4 | 18.0 | 57.3 | 36.9 | 0.70 | 3850 |
| DeepSeek Harness | GPT-6 Luna | max | 21.9 | 22.4 | 32.3 | 11.1 | 0.35 | 1502 |
| Devin CLI | GLM-5.3-Flash | - | 36.4 | 18.2 | 54.6 | 36.4 | 0.91 | 2691 |
| Devin CLI | GPT-6 Luna (Max) | - | 18.0 | 20.7 | 20.2 | 13.1 | 0.20 | 1335 |
| Devin Fusion CLI | Claude Opus 5.5 Max + GPT-6 Luna High | - | 58.4 | 44.3 | 68.3 | 62.6 | 8.75 | 3296 |
| GitHub Copilot CLI | GPT-6 Luna | max | 21.1 | 20.8 | 31.5 | 11.1 | 0.16 | 1597 |
| Grok Build | GLM-5.3-Flash | max | 35.4 | 16.5 | 56.5 | 33.3 | 0.59 | 7135 |
| Grok Build | GPT-6 Luna | max | 24.8 | 20.8 | 36.8 | 16.7 | 0.28 | 1589 |
| Grok Build | Grok 4.7 | xhigh | 41.6 | 29.7 | 62.9 | 32.3 | 15.35 | 2198 |
| Kimi Code CLI | GLM-5.3-Flash | max | 37.5 | 18.6 | 55.9 | 37.9 | 0.56 | 4469 |
| Kimi Code CLI | GPT-6 Luna | max | 20.4 | 22.3 | 24.2 | 14.6 | 0.34 | 2674 |
| Kimi Code CLI | Kimi K3.1 Pro | max | 48.6 | 22.0 | 56.7 | 67.2 | 2.94 | 2509 |
| Mirror | Beam 1.0 | - | 15.5 | 4.8 | 37.6 | 4.0 | 0.31 | 2427 |
| Mistral Vibe | GLM-5.3-Flash | max | 36.8 | 18.8 | 57.3 | 34.3 | 0.38 | 6029 |
| Mistral Vibe | GPT-6 Luna | max | 21.4 | 17.8 | 30.6 | 15.7 | 0.23 | 1957 |
| Mistral Vibe | Mistral Large 4 | high | 40.6 | 20.5 | 58.9 | 42.4 | 1.34 | 2942 |
| Mistral Vibe | Mistral Large 4 | medium | 29.6 | 17.9 | 44.6 | 26.3 | 1.02 | 2583 |
| Muse Code | GLM-5.3-Flash | max | 32.4 | 17.5 | 51.1 | 28.8 | 0.80 | 5143 |
| Muse Code | GPT-6 Luna | max | 23.2 | 17.5 | 39.5 | 12.6 | 0.62 | 4238 |
| Muse Code | Muse Ember | max | 39.7 | 20.8 | 54.8 | 43.4 | 0.22 | 1191 |
| Muse Code | Muse Spark 1.3 | max | 36.8 | 21.9 | 58.6 | 29.8 | 4.34 | 1467 |
| Muse Code | Muse Wonder Full | max | 54.5 | 35.0 | 68.8 | 59.6 | - | 2023 |
| Muse Code | Muse Wonder | max | 44.5 | 24.4 | 61.6 | 47.5 | 7.59 | 1632 |
| OpenCode | GPT-6 Luna | max | 22.9 | 22.4 | 33.6 | 12.6 | 0.16 | 1222 |
| OpenCode | GLM-5.3-Flash | max | 38.5 | 19.3 | 55.4 | 40.9 | 0.60 | 4355 |
| OpenCode | GLM-5.3 | max | 40.1 | 21.3 | 58.6 | 40.4 | 5.41 | 3167 |
| Pi | GLM-5.3-Flash | max | 29.8 | 15.5 | 47.3 | 26.8 | 0.41 | 3450 |
| Pi | GPT-6 Luna | max | 21.2 | 19.2 | 36.3 | 8.1 | 0.11 | 1136 |
| Qwen Code | GLM-5.3-Flash | max | 34.7 | 16.9 | 54.6 | 32.8 | 0.54 | 5269 |
| Qwen Code | GPT-6 Luna | max | 17.2 | 17.5 | 22.3 | 11.6 | 0.17 | 1839 |
| ZCode | GLM-5.3-Flash | max | 36.8 | 17.5 | 54.6 | 38.4 | 0.54 | 2734 |
| ZCode | GPT-6 Luna | max | 21.1 | 21.1 | 34.1 | 8.1 | 0.97 | 4540 |
| mini-swe-agent | GLM-5.3-Flash | max | 37.9 | 16.0 | 56.7 | 40.9 | 0.65 | 5734 |
| mini-swe-agent | GPT-6 Luna | max | 25.1 | 23.9 | 37.1 | 14.1 | 0.16 | 1434 |

68 rows.
