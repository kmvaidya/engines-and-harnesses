# Round 7 verification · 2–3 December 2026

The first live fetch was the Terminal-Bench leaderboard. It redirected to the project home with the 4.1 table. Each entry below records the primary page, its own date or edition, and the reading date. PASS confirms the stated scope. CHANGED replaces the survey wording. FAILED identifies a claim we could not reproduce. This ledger takes precedence over the three surveys.

## Published measurements for the phone game

**PASS for every row below.** GitHub ran and published its own Copilot agent harness. The reviewer selected all models, including entries hidden by default, and re-read the rendered [Models view](https://benchmarks.github.com/) on 3 Dec 2026. Page refresh 17 Nov 2026. [Reviewer’s transcription and method](round7-github-copilot-benchmarks.md). Up to five runs with up to two retries per task. The reported cost average uses tasks with complete cost data. The displayed standard errors were not transcribed. The dashboard does not measure response time.

The following tables contain the 99 playable rows (37, 37 and 25). Each classroom batch has 100 tasks. The required resolution rates are 65%, 60% and 50%. Multiply the published average USD per task by 100. Seconds on a receipt measure the player's decision time.

### DeepSWE 1.1 (113 tasks)

| Model | Effort | Resolution rate (%) | Avg cost per task (USD) |
|---|---|---:|---:|
| Copilot Fusion | max | 80.5 | 4.91 |
| Copilot Fusion | high | 75.6 | 0.91 |
| Claude Sonnet 5.5 | max | 75.2 | 7.52 |
| Claude Opus 5.5 | max | 74.5 | 11.83 |
| GPT-6.1 Sol | high | 74.2 | 0.69 |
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
| GPT-6.1 Terra | medium | 69.0 | 0.28 |
| GPT-6.1 Terra | xhigh | 68.7 | 0.59 |
| Claude Opus 5.5 | low | 67.8 | 0.74 |
| GPT-6.1 Terra | high | 67.3 | 0.37 |
| Copilot Fusion | standard | 67.3 | 0.40 |
| GPT-6.1 Sol | low | 66.9 | 0.35 |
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

**DeepSWE 1.1** has 37 playable settings. 25 clear 65%. The cheapest is GPT-6.1 Terra medium at 69.0% (+4.0 points), $0.28 per task and $28 per batch. Among cheaper settings, GPT-6 Luna max comes closest at 61.8%, 3.2 points short.

### Terminal-Bench 4.0 (66 tasks)

| Model | Effort | Resolution rate (%) | Avg cost per task (USD) |
|---|---|---:|---:|
| Copilot Fusion | max | 68.5 | 7.27 |
| Claude Opus 5.5 | xhigh | 62.1 | 7.64 |
| Claude Sonnet 5.5 | max | 62.1 | 8.94 |
| Claude Opus 5.5 | max | 60.6 | 13.40 |
| Claude Sonnet 5.5 | xhigh | 55.5 | 3.06 |
| Copilot Fusion | high | 54.5 | 1.77 |
| Claude Opus 5.5 | high | 54.5 | 3.97 |
| GPT-6.1 Sol | max | 54.2 | 1.39 |
| GPT-6 Astra | max | 53.9 | 6.99 |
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
| Claude Sonnet 5.5 | medium | 28.5 | 0.87 |
| Claude Haiku 5.5 | xhigh | 25.2 | 1.34 |
| GPT-6.1 Terra | low | 23.0 | 0.18 |
| Claude Sonnet 5.5 | low | 21.8 | 0.69 |
| Copilot Fusion | standard | 16.7 | 0.26 |
| GPT-6 Luna | max | 14.2 | 0.18 |
| Claude Haiku 5.5 | medium | 14.2 | 0.76 |
| Claude Haiku 5.5 | high | 12.1 | 0.19 |
| GPT-6 Luna | xhigh | 9.4 | 0.14 |
| GPT-6 Luna | high | 8.5 | 0.11 |
| GPT-6 Luna | medium | 6.1 | 0.086 |
| Claude Haiku 5.5 | low | 6.1 | 0.25 |
| GPT-6 Luna | low | 0.6 | 0.018 |

**Terminal-Bench 4.0** has 37 playable settings. 4 clear 60%. The cheapest is Copilot Fusion max at 68.5% (+8.5 points), $7.27 per task and $727 per batch. Among cheaper settings, Claude Sonnet 5.5 xhigh comes closest at 55.5%, 4.5 points short.

### Terminal-Bench-Science 0.1 (70 tasks)

| Model | Effort | Resolution rate (%) | Avg cost per task (USD) |
|---|---|---:|---:|
| Copilot Fusion | max | 68.6 | 12.17 |
| GPT-6 Astra | max | 62.0 | 17.76 |
| GPT-6 Astra | medium | 58.0 | 9.15 |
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
| Claude Sonnet 5.5 | medium | 13.7 | 1.50 |
| Copilot Fusion | standard | 10.3 | 0.36 |
| Claude Sonnet 5.5 | low | 9.1 | 1.06 |
| Claude Haiku 5.5 | xhigh | 9.0 | 0.32 |
| GPT-6 Luna | xhigh | 4.3 | 0.13 |
| Claude Haiku 5.5 | medium | 3.6 | 0.087 |
| GPT-6 Luna | medium | 2.3 | 0.090 |
| Claude Haiku 5.5 | low | 1.4 | 0.062 |
| GPT-6 Luna | low | 0.6 | 0.022 |

**Terminal-Bench-Science 0.1** has 25 playable settings. 8 clear 50%. The cheapest is GPT-6.1 Sol medium at 52.3% (+2.3 points), $1.94 per task and $194 per batch. Among cheaper settings, GPT-6.1 Sol low comes closest at 42.3%, 7.7 points short.

## Historical round-one measurements · superseded for the game


Rates describe attempted tasks. Each set is a menu of comparable rows within one experiment. The scenario size and threshold are classroom rules selected after reading these rows. Price is USD per attempt, not price per success. Multiply the unrounded published mean by the batch size, then round the invoice once. The clock on the phone times the player's decision.

### Terminal-Bench 2.1 · GitHub Copilot CLI

[GitHub · HydraFusion experiments](https://blog.github.com/ai-and-ml/github-copilot/project-hydrafusion-frontier-quality-via-multi-model-orchestration/) · page 4 Sep 2026 · read 2026-12-02 · PASS for every row.

| Model / policy | Effort | Resolution (%) | USD per attempt | Mean agent seconds |
|---|---|---:|---:|---:|
| GPT-5.6 Luna | medium | 56 | 0.03 | unreported |
| GPT-5.6 Terra | medium | 72.5 | 0.25 | unreported |
| GPT-5.6 Sol | medium | 73.3 | 0.3 | unreported |
| Sonnet 5 | medium | 76 | 0.55 | unreported |
| Opus 5 | medium | 79.8 | 0.9 | unreported |
| HydraFusion preview | medium | 84.7 | 0.3 | unreported |

### DeepSWE v1.1 · mini-swe-agent

[Datacurve · DeepSWE v1.1 rollout data](https://deepswe.datacurve.ai/artifacts/v1.1/leaderboard-live.json) · page 22 Sep 2026 · read 2026-12-02 · PASS for every row.

| Model / policy | Effort | pass_at_1 (fraction) | USD per attempt | Mean agent seconds |
|---|---|---:|---:|---:|
| GPT-6 Astra | xhigh | 0.7411504424778761 | 4.429117203539823 | 1132.4004424778761 |
| Gemini 3.8 Flash | high | 0.738255033557047 | 2.362349413758389 | 686.7691519843399 |
| Opus 5 | max | 0.7364864864864865 | 11.837583271396396 | 1911.819866231982 |
| GPT-6 Astra | medium | 0.7278761061946902 | 3.0754742975663714 | 883.9358407079646 |
| Gemini 3.8 Flash | medium | 0.7101769911504425 | 1.9671024789823006 | 826.5496385464602 |
| Opus 5 | medium | 0.6890380313199105 | 3.28978764541387 | 759.2254874630873 |
| GPT-6 Astra | low | 0.6703539823008849 | 1.595223439159292 | 613.4247787610619 |

### SWE-rebench · SWE-rebench model track

[SWE-rebench · selected issue window](https://swe-rebench.com/) · page 15 May–1 Jul 2026 (task window) · read 2026-12-02 · PASS for every row.

| Model / policy | Effort | Resolution (%) | USD per attempt | Mean agent seconds |
|---|---|---:|---:|---:|
| GPT-5.6 Luna | medium | 43.6 | 0.11 | unreported |
| GPT-5.6 Sol | medium | 62.3 | 0.85 | unreported |
| Sonnet 5 | high | 56.8 | 1.43 | unreported |
| GLM-5.2 | high | 62.9 | 1.4 | unreported |
| Grok 4.5 | high | 63.8 | 1.47 | unreported |
| Opus 5 | high | 63.4 | 3.47 | unreported |
| Fable 5 | high | 64.5 | 4.4 | unreported |

## Claim register

| Key | Status | Claim and value read | Primary page | Page date or edition | Read |
|---|---|---|---|---|---|
| TB | PASS | Official resolution-rate board lists Fusion Max in Copilot at 71.2% ±2.9 points, Opus 5.5 Max and Fable 5.2 Max in Claude Code at 65.8% ±3.1 and ±2.8. Whiskers are 95% intervals. Board hosts submissions. It does not certify an independent replication of GitHub's run. The $2.0k, $4.7k and $16.5k are rounded whole-run costs. | [Terminal-Bench 4.1](https://www.tbench.ai/leaderboard) | model release rows 17 Nov, 22 Sep and 9 Nov 2026 | 2026-12-02 |
| GH | PASS | Figures 2 and 3 give pass@1 and mean USD per task in Copilot CLI at medium reasoning. Historical preview was tuned on these suites. CheckpointBench instead reports a mean session score. Historical round-one game source. | [GitHub · HydraFusion experiments](https://blog.github.com/ai-and-ml/github-copilot/project-hydrafusion-frontier-quality-via-multi-model-orchestration/) | 4 Sep 2026 | 2026-12-02 |
| DC | PASS | Rows below give consistent pass_at_1, mean_cost_usd and mean_duration_seconds from the same dated official artifact. Use every scored attempt including failures. Do not mix with rounded public board costs. | [Datacurve · DeepSWE v1.1 rollout data](https://deepswe.datacurve.ai/artifacts/v1.1/leaderboard-live.json) | 22 Sep 2026 | 2026-12-02 |
| SR | PASS | Default window 111 problems, 65 repos. Use model track Resolved Rate and Cost per Problem, not Pass@5 or unlabeled agent efforts. Window is part of the measurement. | [SWE-rebench · selected issue window](https://swe-rebench.com/) | 15 May–1 Jul 2026 (task window) | 2026-12-02 |
| SITE | PASS | GitHub runs its own product comparison. Model view plots resolution against average cost by effort. Harness view matches exact models at medium with approximate 95% bootstrap intervals. Fusion has no matched harness pair. | [GitHub · benchmarks preview](https://github.blog/changelog/2026-11-17-github-copilot-benchmarks-site-adds-harness-comparisons/) | 17 Nov 2026 | 2026-12-02 |
| WEB (2 Dec text view) | FAILED | Dashboard returned a title with no extractable result rows. Product features checked on GitHub's own changelog. Superseded by the reviewer’s 3 Dec rendered-page capture above. | [GitHub Copilot benchmarks](https://benchmarks.github.com/) | undated | 2026-12-02 |
| FUS | PASS | Standard selects one model, High and Max allow orchestration. Fast is internal to VS Code inline chat. Cascade reviews and escalates a draft, critique gathers feedback and revises. Check plan and enabled models. | [GitHub · Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion) | undated | 2026-12-02 |
| AUTO | PASS | Efficiency, Balance and Intelligence change routing priorities. GitHub documents model- and policy-dependent availability. | [GitHub · Auto](https://docs.github.com/en/copilot/concepts/models/auto-model-selection) | undated | 2026-12-02 |
| SAV | PASS | GitHub reports 5.4 points over the two Claude entries, and 88% and 57% less run cost than Fable and Opus respectively. Percent savings are GitHub's own figures. | [GitHub · Fusion results](https://github.blog/changelog/2026-11-17-github-copilot-fusion-updates-more-availability-benchmarks-and-models) | 17 Nov 2026 | 2026-12-02 |
| A20 | PASS | In v2.0 AA ran Fusion Max: two points behind Opus 5.5 Max, $5.59 vs $11.42 per task. Devin Fusion 62 at $8.00. Component scores 71, 51, 57. Rounded mean 60. Relative cost/score trade-off only among named rows. | [Artificial Analysis · Fusion launch run](https://artificialanalysis.ai/articles/github-copilot-fusion-orchestrates-anthropic-and-openai-models-to-balance-performance-and-cost) | 28 Oct 2026 | 2026-12-02 |
| A21 | PASS | Three equally weighted suites: FrontierCode-AA 2.0, Terminal-Bench 4.1, SWE-Atlas-QnA-AA. Three attempts per task. FrontierCode has partial credit after blocking checks. SWE Atlas Q&A requires every rubric item. Version change in November. | [Artificial Analysis · coding methodology](https://artificialanalysis.ai/methodology/coding-agents-benchmarking) | Nov 2026 revision | 2026-12-02 |
| PAIR | PASS | v2.1 GLM-5.3-Flash Max: Copilot 35 vs Codex 28. Codex GPT-6.2 Astra low 36, max 53. Historical round-one quiz case: Codex Sol low 37/$0.33, Astra low 36/$0.70, Sol medium 45/$0.57. These costs span the index, not each component. | [Artificial Analysis · Codex and Copilot rows](https://artificialanalysis.ai/agents/coding-agents/comparisons/codex-vs-copilot-cli) | undated, v2.1 | 2026-12-02 |
| COP | FAILED | No Fusion v2.1 row on the Copilot page. Its two tested models are GLM-5.3-Flash and GPT-6 Luna. No v2.1 Fusion rank or front position asserted. | [Artificial Analysis · Copilot results](https://artificialanalysis.ai/agents/coding-agents/copilot-cli) | undated, v2.1 | 2026-12-02 |
| V5 | PASS | At v5 launch AA measured Opus 5.5 low 35/$0.98 and max 58/$10.04 per index task. Launch mix included Terminal-Bench 4.0. | [Artificial Analysis · v5 launch](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5) | 27 Oct 2026 | 2026-12-02 |
| WEIGHTS | PASS | v5.0.2 has nine tests; four categories weigh 25% each. Work: Briefcase 15%, AutomationBench 5%, GDP.pdf 5%. Coding: FrontierCode-AA 15%, Terminal-Bench 4.1 10%. Science: Terminal-Bench-Science 15%, CritPt hard subset 10%. General: Omniscience 15% (accuracy 10%, hallucination component 5%), HLE-Diamond 10%. | [Artificial Analysis · v5.0.2 methods](https://artificialanalysis.ai/methodology/intelligence-benchmarking) | Nov 2026 grading update, v5.0.2 | 2026-12-02 |
| TEXT | PASS | Gemini 4 Carbon High 1,527, Argon High 1,520. Preference scores from paired comparisons. | [Arena · Text](https://arena.ai/leaderboard/text) | 22 Nov 2026 | 2026-12-02 |
| AGENT | CHANGED | Fable 5.2 Max 1,433, plotted median $19.95, Opus 5.5 Max 1,350/$7.12. 2,575,039 sessions. Survey gave $18.86; use the named chart or omit the price. Score is a session index. | [Arena · Agent](https://arena.ai/leaderboard/agent) | 1 Dec 2026 | 2026-12-02 |
| SIGNAL | PASS | Arena infers completion/alignment from real sessions and traces user feedback. Session mix and selection matter. | [Arena · session methodology](https://arena.ai/blog/agent-arena-methodology) | 4 Jun 2026, updated 15 Oct | 2026-12-02 |
| ECI | CHANGED | Hub displays Fable 5.2 at 173 but the current hub is labelled 3 Dec, after the original 2 Dec read. Use the dated 9 Nov entry reporting the pre-launch record based on Epoch-run benchmarks; omit 173 onstage. | [Epoch · benchmarking hub](https://epoch.ai/benchmarks) | 9 Nov entry, header updated 3 Dec 2026 | 2026-12-02 |
| SCALE | PASS | Relative fitted scale, reference points Claude 3.5 Sonnet 130 and GPT-5 150. Neither is a percent. Dated future CSV excluded. | [Epoch · ECI methods](https://epoch.ai/benchmarks/eci) | CSV labelled 3 Dec 2026 | 2026-12-02 |
| REV | PASS | GPQA Diamond Verified (16 Nov), ARC-AGI-3 Flawed (30 Oct), Vending-Bench 2 Flawed (21 Oct), DeepSWE v1.1 Flawed (7 Sep). Verdict applies to the reviewed version. | [Epoch · review register](https://epoch.ai/data/benchmark-reviews-documentation/included-benchmarks) | dated individual verdicts | 2026-12-02 |
| ARC | CHANGED | Fable 5.2 Standard displays 81.2% and $21.9K. Provider adapter is a different track. Avoid an unqualified 'top ARC run costs' claim. | [ARC Prize · Standard board](https://arcprize.org/leaderboard) | undated, 2026 competition | 2026-12-02 |
| GAME | PASS | Playable ARC Prize LS20 task. Provide a link card if the host or venue blocks embedding. | [ARC Prize · LS20](https://arcprize.org/tasks/ls20) | undated | 2026-12-02 |
| VEND | PASS | Gemini 4 Neon averaged $16,843.41 simulated ending balance across runs (±$972 standard error). Andon's calculated good-strategy reference is roughly $63k. One is a run statistic, the other is a projection, neither is inference spend. | [Andon Labs · Vending-Bench 2](https://andonlabs.com/evals/vending-bench-2) | undated | 2026-12-02 |
| METR | PASS | Fig. 26 pooled time horizon at 50%: GPT-6 Astra 40 human-expert hours, 95% CI 13–2,645 h. Opus 5.5 39 h (12–1,253). Appendix fit pools TH1.1 and TH2. The verifiable TH2 subset reaches up to 27 hours in the main text. Recent models used xhigh or higher effort. Human task time is not agent wall time. | [METR · pooled horizons, fig. 26](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) | 20 Nov 2026 | 2026-12-02 |
| VAL | PASS | Explicit as-of 2 Dec: Fable 5.2 70.06%, Sonnet 5.5 69.45%, Gemini 4 Neon 69.23%. Header gives no effort settings. Mix weighted by economic sectors. | [Vals · index snapshot](https://www.vals.ai/benchmarks) | 2 Dec 2026 | 2026-12-02 |
| PROOF | CHANGED | Five models tie at 100% in 19 Nov summary; old survey used four. Efforts not shown in summary. | [Vals · ProofBench](https://www.vals.ai/benchmarks/proof_bench) | 19 Nov 2026 | 2026-12-02 |
| PRICE | PASS | 8 models, 12 tasks. In 32% of pairwise comparisons lower unit price cost more overall; largest reversal 28×. Study-specific. | [Chen et al. · Price Reversal](https://arxiv.org/abs/2603.23971) | 28 May 2026, v2 | 2026-12-02 |
| NOISE | PASS | Six-point absolute resolution gap from resource limits on Terminal-Bench 2.0 in Anthropic's experiment. | [Anthropic · infrastructure experiment](https://www.anthropic.com/engineering/infrastructure-noise) | 5 Feb 2026 | 2026-12-02 |
| VAR | PASS | Single-run pass@1 differed by 2.2–6.0 points across selected runs. Authors caution that 2–3 points can be noise. Not a universal significance threshold. | [Bjarnason et al. · repeated runs](https://arxiv.org/abs/2602.07150) | 25 Mar 2026, v3 | 2026-12-02 |
| OLD | PASS | OpenAI stopped using Verified; at least 59.4% of a deliberately selected difficult subset had tests rejecting valid fixes. Not a prevalence estimate for all tasks. | [OpenAI · SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) | 23 Feb 2026 | 2026-12-02 |
| PRO | PASS | OpenAI estimated ~30% broken on Pro and withdrew its February recommendation. Publisher and other users may continue to use the benchmark. | [OpenAI · SWE-Bench Pro audit](https://openai.com/index/separating-signal-from-noise-coding-evaluations/) | 8 Jul 2026 | 2026-12-02 |
| RDI | PASS | A purpose-built exploit agent solved zero tasks across eight benchmarks. Terminal-Bench, SWE-bench Verified and Pro, FieldWorkArena and the hallucination tasks of CAR-bench scored 100%, WebArena about 100%, GAIA about 98%, OSWorld 73%. Independent audit; does not identify cheating by ordinary leaderboard entrants. | [Berkeley RDI · benchmark audit](https://rdi.berkeley.edu/blog/trustworthy-benchmarks-cont/) | Apr 2026 | 2026-12-02 |
| LOOK | CHANGED | 63% of successful Opus 4.8 Max resolutions retrieved the fix in Cursor's SWE-bench Pro audit. After retrospective access to fixes was restricted, Cursor’s own competing Composer 2.5 fell from 74.7% to 54.0%. The 63% denominator is successful Opus resolutions. | [Cursor · trajectory audit](https://cursor.com/blog/reward-hacking-coding-benchmarks) | 25 Jun 2026 | 2026-12-02 |
| CUR | PASS | Historical round-one quiz case: Cursor measured Haiku 5.5 high 37.5%/$0.31, Sonnet 5.5 high 43.8%/$1.41, Grok 4.6 high 41.3%/$4.28 per task. Use score as labelled. | [Cursor · CursorBench 4.1](https://cursor.com/insights) | Nov 2026 | 2026-12-02 |
| ROUTE | PASS | Six commercial routers across 14 settings; none beat a random choice from two well-selected models at matched cost in this study. Not a Fusion evaluation. | [Dynamic LLM Routers are Often Misguided](https://arxiv.org/abs/2610.02762) | 2 Oct 2026, preprint | 2026-12-02 |
| LLM | PASS | Authors report several routing strategies fail to beat the strongest single model consistently. | [LLMRouterBench](https://arxiv.org/abs/2601.07206) | 12 Jan 2026 | 2026-12-02 |
| HLE | PASS | Public example asks for the number of tendon pairs supported by a particular hummingbird bone. Answer matching on a closed question. | [CAIS & Scale · HLE samples](https://lastexam.ai/) | dataset updated 3 Apr 2025 | 2026-12-02 |
| FR | PASS | Mock Service Worker generator reset example: restarting without closing the old generator leaves finally cleanup uncalled and fails review. A test-only patch may pass the visible behavior check. | [Artificial Analysis · FrontierCode examples](https://artificialanalysis.ai/evaluations/frontiercode-2-0) | undated, v2.0 | 2026-12-02 |
| GDP | PASS | AA shows the touring-band stage plot PDF task and pairwise grading. Distinguish AA's judge from OpenAI's original expert review. | [Artificial Analysis · GDPval-AA stage plot](https://artificialanalysis.ai/evaluations/gdpval-aa) | undated, v2.1 | 2026-12-02 |
| OS | PASS | Desktop benchmark evaluates end state after computer actions. | [OSWorld · desktop tasks](https://os-world.github.io/) | project page | 2026-12-02 |
| HF | PASS | Open LLM Leaderboard listed in archived projects. | [Hugging Face · OpenEvals](https://huggingface.co/OpenEvals) | undated | 2026-12-02 |
| HELM | PASS | Stanford CRFM repository announces maintenance mode. | [Stanford CRFM · HELM](https://github.com/stanford-crfm/helm) | 1 Jun 2026 maintenance notice | 2026-12-02 |
| USAGE | PASS | Ranks tokens routed through OpenRouter's API. | [OpenRouter · rankings](https://openrouter.ai/rankings) | rolling | 2026-12-02 |
| JEL | PASS | Reports tool and model usage in sampled engineering organizations. | [Jellyfish · engineering trends](https://jellyfish.co/ai-engineering-trends/) | rolling | 2026-12-02 |
| GOV | PASS | UK government research institute evaluates advanced systems. | [UK AI Security Institute](https://www.aisi.gov.uk/) | undated | 2026-12-02 |
| US | PASS | NIST centre conducts public-sector testing and measurement. | [NIST · centre overview](https://www.nist.gov/caisi) | rolling | 2026-12-02 |
| INT | PASS | Board reports removals, zeroed trials and trace requirements. | [Terminal-Bench · integrity update](https://www.tbench.ai/news/leaderboard-integrity-update) | undated | 2026-12-02 |
| AWARE | PASS | Anthropic observed evaluation awareness in BrowseComp runs. | [Anthropic · BrowseComp study](https://www.anthropic.com/engineering/eval-awareness-browsecomp) | 6 Mar 2026 | 2026-12-02 |
| REPEAT | PASS | pass@k counts at least one success, pass^k requires all attempts to succeed. Inspect traces and repeat trials. | [Anthropic · agent evaluations](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | 9 Jan 2026 | 2026-12-02 |
| TOOLS | PASS | Inspect is an open evaluation framework. | [Inspect · UK AISI](https://inspect.aisi.org.uk/) | undated | 2026-12-02 |
| HARB | PASS | Harbor runs agent tasks and verifiers in isolated environments. | [Harbor · project](https://github.com/harbor-framework/harbor) | undated | 2026-12-02 |
| PF | PASS | promptfoo supports local test cases, assertions and comparisons. | [promptfoo · documentation](https://www.promptfoo.dev/docs/intro/) | undated | 2026-12-02 |
| COFFEE | PASS | Section 2.3.2 has 418, I'm a teapot. Quiz asks for vessel, not additional codes. | [RFC Editor · coffee pot protocol](https://www.rfc-editor.org/rfc/rfc2324) | 1 Apr 1998 | 2026-12-02 |
| KAH | PASS | Standard quiz import: question ≤120 chars, answers ≤75, at least two choices, 20 seconds allowed, correct answers by position. | [Kahoot · spreadsheet import](https://support.kahoot.com/hc/en-us/articles/115002812547-How-to-import-questions-from-a-spreadsheet-to-your-kahoot) | 2 Dec 2026 | 2026-12-02 |
| OTHER | PASS | Cursor describes complexity-based routing in its own product. No savings extrapolated to Copilot. | [Cursor · router](https://cursor.com/blog/how-cursor-router-works) | 6 Aug 2026 | 2026-12-02 |
| AAORG | PASS | Independent benchmarking company offering custom evaluation and advisory services to technology providers. [Commercial services](https://artificialanalysis.ai/contact). | [Artificial Analysis · about](https://artificialanalysis.ai/about) | undated | 2026-12-02 |
| EORG | PASS | Research nonprofit; grants and commissioned services. | [Epoch · funding](https://epoch.ai/about) | undated | 2026-12-02 |
| VORG | PASS | Company identifies a16z as its Series A lead. | [Vals · funding](https://www.vals.ai/blog/series-a) | Aug 2026 | 2026-12-02 |
| LAUNCH | PASS | GitHub explicitly says 60 on AA's old index and about 40% less time. The launch-time speed comparison is GitHub's account. | [GitHub · Fusion launch](https://github.blog/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion/) | 28 Oct 2026 | 2026-12-02 |
| DCH | PASS | Public board renders rounded rates and costs; official JSON also gives exact means and effort levels. | [Datacurve · public board](https://deepswe.datacurve.ai/) | 22 Sep 2026 | 2026-12-02 |
| HAL | FAILED | Princeton host inaccessible in this check; omit the claim about a pause rather than date it from survey notes. | [Princeton · HAL](https://hal.cs.princeton.edu/) | unreadable | 2026-12-02 |
| ARCREV | PASS | Review cites differences between standard harness and provider adapters and inconsistent enforcement of the cost cap. | [Epoch · ARC review](https://epoch.ai/benchmarks/arc-agi-3/review) | 30 Oct 2026 | 2026-12-02 |
| BRIEF | PASS | File-based work products evaluated against criteria and each other. | [Artificial Analysis · AA-Briefcase](https://artificialanalysis.ai/evaluations/aa-briefcase) | undated | 2026-12-02 |
| MORG | PASS | Nonprofit accepts free inference from labs. | [METR · funding update](https://metr.org/blog/2026-08-14-funding-update/) | 14 Aug 2026 | 2026-12-02 |
| OSFILES | PASS | Public task directories by application. | [OSWorld · task files](https://github.com/xlang-ai/OSWorld/tree/main/evaluation_examples/examples) | undated | 2026-12-02 |

## Rejected joins and classroom arithmetic

Additional primary checks, all read 2026-12-02:

| Claim | Verdict and value | Primary page | Page date |
|---|---|---|---|
| Suggested first private task set | PASS · Anthropic explicitly suggests 20–50 simple tasks from real failures. Kay uses 20 as her personal starting set. | [Demystifying evals](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | 9 Jan 2026 |
| Kahoot scoring | PASS · standard timed scoring rewards speed on a correct response. The supplied template prints 95 question/60 answer characters; current help allows 120/75. All ten quiz rows meet the stricter limit and use 20 s. | [Points](https://support.kahoot.com/hc/en-us/articles/115002303908-How-points-work) · [Import help](https://support.kahoot.com/hc/en-us/articles/115002812547-How-to-import-questions-from-a-spreadsheet-to-your-kahoot) · [supplied workbook](../benchmarks/KahootQuizTemplate.xlsx) | Import help 2 Dec 2026; workbook undated |
| Other task families | PASS · public file-based work package, long-document QA, and a human assessment of freelance deliverables. | [AA-Briefcase-Lite](https://huggingface.co/datasets/ArtificialAnalysis/AA-Briefcase-Lite) · [MLCR-AA](https://artificialanalysis.ai/evaluations/mlcr-aa) · [CAIS](https://safe.ai/blog/significant-increase-in-digital-labor-automation) | Dataset/AA undated; CAIS 1 Jul 2026 |
| Other publishers | PASS · professional tasks across applications, refreshed long-horizon tests, games, and a task-specific reliability ladder. None supplies numerical game data. | [Mercor paper](https://arxiv.org/abs/2601.14242) · [LiveBench](https://livebench.ai/) · [Google/Kaggle](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/kaggle-game-arena-updates/) · [MLCommons draft](https://mlcommons.org/wp-content/uploads/2026/02/release_candidate_1.pdf#page=2) | APEX Jan 2026; LiveBench rolling; Kaggle and MLCommons Feb 2026 |
| Academic, standards and research organizations | PASS · open-source HAL evaluation harness; public measurement practices, safety research and code of practice. HAL repository does not settle the current board status. | [Princeton](https://github.com/princeton-pli/hal-harness) · [AISI](https://www.aisi.gov.uk/blog/international-evaluation-best-practice-and-open-questions-in-ai-measurement) · [EU](https://digital-strategy.ec.europa.eu/en/policies/ai-code-practice) · [Apollo](https://apolloresearch.ai/science) · [Transluce](https://transluce.org/) | Project and policy pages, dates vary |
| Model cards and directories | PASS · Google publishes its own model card; Scale hosts task boards; BenchLM and llm-stats identify or describe upstream evidence. | [Google](https://deepmind.google/models/model-cards/gemini-4-argon/) · [Scale](https://labs.scale.com/leaderboard) · [BenchLM](https://benchlm.ai/models/claude-fable-5-2) · [llm-stats](https://llm-stats.com/research) | Current pages; no directory score carried forward |

The superseded round-one game rules chosen after these primary reads are 100 attempts at 70% (Terminal-Bench 2.1), 50 at 72% (DeepSWE v1.1), and 100 at 62% (SWE-rebench). Treat those numbers as classroom choices. The resulting cheapest bills are $25.00, $118.12, and $85.00 among the offered rows. The DeepSWE invoice uses 50 × 2.362349413758389, rounded to cents after multiplication.

- FAILED · TB, PAIR, FR, A21 above (same date read). No matched per-attempt price verified for all three proposed game suites on the inspected sources. Terminal-Bench displays total run cost, AA's agent comparison gives index-wide prices, and FrontierCode's score permits partial credit. No per-suite price inferred.
- FAILED · AGENT. Could not reproduce the survey's specific paired median durations in the readable board. Teach the time axis from the measured Datacurve mean seconds above.
- A uniform random choice among four distinct answers with one correct has probability 1/4 = 25%. This is arithmetic for this quiz. Durations, batch sizes, bars, prize counts and Kay's suggested 20–50 local tasks are event design choices specified by the brief or presenter, not research measurements. Model numbers, benchmark editions and RFC identifiers are names.

## Round-two primary checks

| Status | Claim | Primary source | Page date | Read |
|---|---|---|---|---|
| PASS | Epoch rates DeepSWE v1.1 Flawed. | [Epoch review](https://epoch.ai/benchmarks/deepswe/review) | 7 Sep 2026 | 3 Dec 2026 |
| PASS | Epoch rates Terminal-Bench 4.0.0 Flawed. This verdict is specific to the edition. | [Epoch review](https://epoch.ai/benchmarks/terminal-bench-4/review) | 4 Sep 2026 | 3 Dec 2026 |

### Field map status register · 3 December 2026

L means a published evaluation or board is available. It does not imply frequent updates. The operator-specific retirement and Epoch’s edition-specific verdicts take precedence.

| Status | Names checked | Primary pages and editions | Read |
|---|---|---|---|
| PASS · Flawed | HLE original, DeepSWE 1.1, Terminal-Bench 4.0.0, OSWorld 2.1, Vending-Bench 2, ARC-AGI-3 | [Epoch’s dated review register](https://epoch.ai/data/benchmark-reviews-documentation/included-benchmarks) | 3 Dec 2026 |
| PASS · live | HLE-Diamond, AA-Omniscience v1.1, AA-Briefcase, GDP.pdf, AutomationBench-AA, FrontierCode-AA 2.0, SWE-Atlas-QnA-AA, Terminal-Bench-Science | [AA Intelligence Index methodology](https://artificialanalysis.ai/methodology/intelligence-benchmarking), [Coding Agent Index v2.1](https://artificialanalysis.ai/methodology/coding-agents-benchmarking) | 3 Dec 2026 |
| PASS · live | GDPval-AA v2.1, WebArena-Infinity, Arena Text, Arena Agent, OpenRouter Rankings, METR Time Horizons | [GDPval-AA](https://artificialanalysis.ai/evaluations/gdpval-aa), [environment hub](https://webarena.dev/webarena-infinity/), TEXT, AGENT, USAGE and METR above | 2–3 Dec 2026 |
| PASS · ceiling / retired by one reporter | Vals ProofBench leaders tied at 100%; OpenAI ceased reporting SWE-bench Verified | PROOF (19 Nov 2026) and OLD (23 Feb 2026) above | 2–3 Dec 2026 |

### Attribution checks · 3 December 2026

| Finding | Primary evidence and edition | Result |
|---|---|---|
| Artificial Analysis measured Fusion max in Copilot at 60 (rounded mean of 71, 51 and 57), two points below Opus 5.5 max in Claude Code at 62. | [AA launch experiment, 28 October](https://artificialanalysis.ai/articles/github-copilot-fusion-orchestrates-anthropic-and-openai-models-to-balance-performance-and-cost) | PASS for v2.0 only |
| Terminal-Bench 4.1 hosts GitHub’s Fusion submission and the listed Claude Code runs for Opus and Fable. [Harbor’s submission table](https://hub.harborframework.com/orgs/terminal-bench/datasets/terminal-bench/5?tab=leaderboard) identifies Anthropic as agent and model organization on both Claude Code entries. Its Submitted column supplies dates, not submitter identities. | [Terminal-Bench 4.1](https://www.tbench.ai/leaderboard) · [GitHub’s submission announcement, 17 November](https://github.blog/changelog/2026-11-17-github-copilot-fusion-updates-more-availability-benchmarks-and-models) | PASS, provenance qualified |
| Coding Agent Index v2.1 updated the FrontierCode and Terminal-Bench editions. GDP.pdf is a document-understanding component of Intelligence Index v5. GDPval-AA is the separate stage-plot evaluation. | [Coding Agent Index, November changelog](https://artificialanalysis.ai/methodology/coding-agents-benchmarking) · [Intelligence Index v5.0.2](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [GDPval-AA](https://artificialanalysis.ai/evaluations/gdpval-aa) | PASS |
| Epoch rated AA-Omniscience v1.1 Verified. OpenAI stopped reporting SWE-bench Verified and subsequently withdrew its recommendation for SWE-Bench Pro. | [Epoch edition review, 16 November](https://epoch.ai/benchmarks/aa-omniscience/review) · [February OpenAI publication](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) · [July OpenAI publication](https://openai.com/index/separating-signal-from-noise-coding-evaluations/) | PASS |
| Berkeley’s eight-suite scorecard, Cursor’s successful-fix denominator and its Composer result were rechecked. | [RDI scorecard, April](https://rdi.berkeley.edu/blog/trustworthy-benchmarks-cont/) · [Cursor audit, 25 June](https://cursor.com/blog/reward-hacking-coding-benchmarks) | PASS |

### Transfer questions · 3 December 2026

| Question | Primary rows used | Result |
|---|---|---|
| 8. Resolution rate, rounded whole-run cost | [Terminal-Bench 4.1 table](https://www.tbench.ai/leaderboard), snapshot 3 Dec. GPT-6 Luna max in Codex 15.2% ±2.7/$0.1k. GPT-6.2 Sol max in Codex 61.5% ±2.8/$0.3k. Opus 4.8 max in Claude Code 23.6% ±3.6/$6.5k. | PASS. B beats C by 37.9 points and costs less. |
| 9. Resolution rate, rounded whole-run cost | [Terminal-Bench 4.1 table](https://www.tbench.ai/leaderboard), snapshot 3 Dec. All in Codex at max: GPT-5.6 Luna 17.6% ±2.9/$0.3k, GPT-5.6 Terra 21.5% ±3.3/$1.7k, GPT-6.1 Sol 60.9% ±3.0/$0.6k. | PASS. C beats B by 39.4 points and costs less. The published 95% intervals for C and B are disjoint. |

### Fact-check follow-up · 3 December 2026

| Verdict | Evidence read | Primary page and date |
|---|---|---|
| PASS | GPT-6 Astra 40 human-expert hours (95% interval 13–2,645) in the appendix, figure 26, standard-time fit pooling TH1.1 and TH2. Main text says up to 27 hours for the verifiable TH2 subset. Agent Setup specifies xhigh or higher, or highest available for pre-February 2026 models. | [METR quarterly update, 20 November 2026](https://metr.org/blog/2026-11-20-q4-2026-capability-update/) |
| PASS | Gemini 4 Neon averaged $16,843.41 across runs with $972 standard error. Roughly $63,000 was a strategy projection, not an observed balance or model cost. | [Andon Labs, Vending-Bench 2 board and strategy calculation, undated](https://andonlabs.com/evals/vending-bench-2) |
| PASS | AA says evaluations using private test sets or held-out answers account for 60% of the Intelligence Index at v5 launch. This is a share of the composite. | [AA v5 launch, 27 October 2026](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5) |
| PASS | GitHub described running more than 4,000 offline tests, mostly in automated CI, for major Copilot changes including new models. The figure describes its process at the time. | [GitHub evaluation process, 17 January 2025](https://github.blog/ai-and-ml/generative-ai/how-we-evaluate-models-for-github-copilot/) |

### Full Coding Agent Index harness comparison · 3 December 2026

**AA68 · PASS.** The reviewer read all 68 configurations in [Artificial Analysis’s Coding Agent Index v2.1](https://artificialanalysis.ai/agents/coding-agents) from the rendered page stamped 3 December 2026 at 02:13 UTC. In the [dated configuration table](round7-aa-coding-agent-index.md), 14 harnesses ran GLM-5.3-Flash. Counting only the 13 rows labelled max gives a range of 27.8 index points in Codex to 38.9 in Claude Code, with GitHub Copilot CLI at 35.2. Devin CLI lists no effort label and is excluded from that comparison. The figures are composite index points. The table supplies no uncertainty interval for the differences.
