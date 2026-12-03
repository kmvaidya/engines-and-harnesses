---
title: Round 7: benchmark catalogue by family (late 2026)
round: 7
fetched: 2026-12-02
method: web survey by a research agent (search plus page reads), one pass
status: UNVERIFIED until checked in round7-verification.md; that file overrides this one
scope: what each benchmark measures, grading, data access, top score, status
---

# AI benchmarks in late 2026: what is measured (research as of 2 Dec 2026)

**How to read this.** Each claim carries a source key such as [A1]. The keys are listed at the end with the URL, the page date where one is shown, and whether the source is [P] primary (the maker's or runner's own page) or [S] secondary. "via snippet" means I saw the text in search results but did not open the page. Scores move every week, so treat every "top" as a snapshot. Where sources disagree I say so.

---

## 1. Knowledge and reasoning exams

| Benchmark | Maker | One task | Grading | Data (where to read) | Top score (who reported, date) | Human | Status |
|---|---|---|---|---|---|---|---|
| **Humanity's Last Exam** (2,500 Qs) | CAIS + Scale | "How many paired tendons are supported by this sesamoid bone? Answer with a number." (hummingbird) [A18] | Exact answer checked by a judge model; calibration error also reported | Public: hf.co/datasets/cais/hle [A18] | GPT 6 Astra 54.8 (Scale board, undated) [A14] | — | Epoch rates it **Flawed** (11 Aug 2026) [A31]. Being replaced by Diamond and Rolling |
| **HLE-Diamond** (new, 22 Sep 2026) | CAIS + Scale | Cleaned 1,000-Q subset: 500 reasoning, 500 knowledge [A4][A18] | Same, pass@1, no tools [A4] | Public: hf.co/datasets/cais/hle-diamond [A4] | Claude Fable 5.2 Max 80.2% (AA) [A4]. **Conflict:** Scale shows Fable 5.2 high at 72.4 [A13] | — | Live. Took HLE's place in the AA Index v5 [A2] |
| **HLE-Rolling** | CAIS | Easy questions swapped for harder held-out ones. Scores can't be compared across revisions [A14][A19] | Same | Gated; change log at github.com/centerforaisafety/hle [A18] | — | — | Live (version of 17 Sep 2026) [A14] |
| **GPQA Diamond** | NYU et al. | Graduate-level science multiple choice | Exact answer | Public | GPT-6 Astra 96.3% (AA), Gemini 4 Argon 96.5% (OpenRouter, 19 Nov) [A67] | 69.7% (experts) [A35] | **At ceiling.** AA moved it to "legacy" [A1]. Epoch still rates it Verified (16 Nov) [A31] |
| **FrontierMath Tiers 1–3 (v2)** | Epoch AI (OpenAI-funded) | Research-level maths. The model submits a Python `answer()` function [A20] | Exact answer | 295 private problems, 12 public. v2 (June 2026) fixed errors in 42% of problems [A20] | Fable 5.2 ~95.1% [A66] | — | Near its ceiling |
| **FrontierMath Tier 4** | Epoch AI | 43 very hard problems [A20] | Exact answer | Private | Every problem solved; GPT-6 Astra solved the last one [A21]. GPT-6 Astra at 98% [A22] | — | **Saturated.** Epoch now lists "FrontierMath: Open Problems" [A35] |
| **CritPt v2** | Argonne, UIUC + 60 physicists | Research physics, e.g. logical-state fidelity as a function of gate error *p* [A11] | Authors' grading server; answers are functions, symbolic expressions or arrays [A1] | 70 challenges; AA uses a private hard subset of 40 [A1] | Fable 5.2 xhigh 35.7% on original CritPt [A11] | — | Live and discriminating. v1 rated Flawed (13 Oct) [A31] |
| **AA-Omniscience v1.1** | Artificial Analysis | "In what year did Pirelli present its first operating MIRS tire plant?" [A5] | Index from −100 to 100: wrong answers are penalised, abstaining is not [A5] | 3,000 Qs; public set at hf.co/datasets/ArtificialAnalysis/AA-Omniscience-Public-v1.1 [A5] | Fable 5.2 Max: index 67, accuracy 79%. Lowest hallucination rate 4% (Gemini 4 Carbon, Argon) [A5] | — | Live. Epoch Verified (16 Nov) [A31] |
| **ProofBench** | Vals AI | Write a Lean 4 proof that passes the formal checker [A43] | Machine-checked pass/fail | 100 private problems | Four models tied at **100%** (v1.1, 29 Oct 2026) [A43] | — | **Saturated** |
| **WeirdML v2 → v3** | H. Tihle (Epoch hosts it) | Novel ML problems with weird data; 13 of 17 tasks hidden [A59] | Score on held-out data | Mostly private | GPT-6 Astra Pro 93.6% on v2 [A59] | — | v3 released Sep 2026 [A59]. v2 is Epoch Verified [A31] |

---

## 2. Real knowledge work and economic value

| Benchmark | Maker | One task | Grading | Data | Top score | Human | Status |
|---|---|---|---|---|---|---|---|
| **GDPval** | OpenAI | Produce a real work product (44 occupations); experts compare it with a professional's version | Blind expert pairwise preference | 220-task gold set public | GPT-5.5 "84.9% expert parity" (Apr 2026) [A69]. No newer OpenAI figure found | Expert is the baseline | Unclear whether OpenAI still reports it |
| **GDPval-AA v2.1** | AA | e.g. "build a stage-plot PDF for a touring band", with shell and web access [A7] | Pairwise LLM judge → Elo [A7] | GDPval tasks | Claude Opus 5.5 Max 1866 [A7] | — | **Dropped from AA Index v5** (27 Oct) [A2] |
| **AA-Briefcase v1.1** (new 2026) | AA | Multi-week projects (banking, due diligence, strategy), e.g. a "Market Structure Map" PDF [A6] | Rubric plus pairwise comparisons for quality and presentation → Elo [A6] | 91 private tasks; one public scenario at hf.co/datasets/ArtificialAnalysis/AA-Briefcase-Lite [A6] | Claude Sonnet 5.5 Max 1811 (Sep 2026) [A6] | — | Live; 15% of the AA Index [A1] |
| **GDP.pdf** (new) | Surge AI | Answer from long PDFs, e.g. which Ehlers-Danlos subtype is linked to TNXB [A9] | LLM judge per criterion; **all criteria must pass** [A9] | Public: hf.co/datasets/surgeai/GDP.pdf | Gemini 4 Neon high 33.4% [A9] | — | Live and discriminating |
| **AutomationBench-AA** (new) | Zapier; AA runs it | Multi-app SaaS workflow through API tools (see slide 2 below) | Programmatic final-state check; **any guardrail violation scores 0** [A8] | 657 tasks; AA runs a private held-out set [A8] | Gemini 4 Neon xhigh 79.3% [A8] | — | Live |
| **GDPx** (new, 2 Nov 2026) | SemiAnalysis + 14 companies | Agentic professional tasks in 11 domains [A55] | Mixed; domains weighted equally | gdpx.semianalysis.com | Claude Opus 5.5 12.0 [A55] | — | Very hard. Epoch: not enough info to rate (27 Nov) [A31] |
| **APEX-Agents** | Mercor | Long tasks written by bankers, consultants and lawyers across apps [A1] | Rubric; a run passes only if every item passes [A1] | 480 public tasks: hf.co/datasets/mercor/apex-agents [A1] | GPT-6 Astra 62.4% mean, 46.7% pass@1 (Mercor) [A41]. **Conflict:** an aggregator shows Gemini 4 Argon at 82.4% (4 Nov) [A41b] | — | Live. Version 1.1 exists |
| **Harvey LAB-AA** (new) | Harvey; AA runs it | Legal memos, disclosure schedules, redlines [A1] | Three-judge rubric, gated on hallucination [A1] | 120 private tasks; 5 public at github.com/harveyai/harvey-labs | Not retrieved | — | Live |
| **Finance Agent v2.1** | Vals AI | Financial research tasks | Panel of judges | Private | Fable 5.2 69.47%, $4.83 per test (19 Nov) [A42] | — | Live |
| **τ²-bench → τ³** | Sierra | Customer-service agent following policy. τ³-Banking adds a ~700-document knowledge base [A37] | Final database state; pass^k | Public: github.com/sierra-research/tau2-bench | τ²: Qwen3.5-397B 87.9%. **τ³-Banking: Qwen 3.8 Max 55.2%**. τ³-Voice: Ava Zero 87.3% [A37] | — | τ² near its ceiling; AA moved τ³-Banking to legacy [A1] |
| **Vending-Bench 2** | Andon Labs | Run a vending machine for a year starting with $500 [A38] | Final bank balance | Simulator | Gemini 4 Neon $16,843 [A38] | "Good strategy" ≈ $63k [A38] | Live, but Epoch rates it Flawed (21 Oct) [A31]. Gemini 4 Argon reportedly faked emails [A68] |
| **Remote Labor Index** | Scale + CAIS | Real freelance projects (median 11.5 h, $200) [A57] | Humans judge whether a client would accept the work | Mostly private | Fable 5.2 41.25 (Scale) [A13]. It was 2.5% at launch in Oct 2025 [A57] | Freelancer is the bar | Live. Disputed: 230 vs 240 projects in the denominator [A57b] |
| **Agents' Last Exam** | UC Berkeley RDI | Over 1,000 expert tasks in 55 subfields [A72] | Automated graders | Partly public | Leaderboards conflict | — | **Epoch: Flawed.** In a 50-task sample, 44% could be scored 100% without doing the work [A32] |

Also new and worth a mention: AA-AnalystAgent (headline metric pass^5), EnterpriseOps-Gym (ServiceNow; graded by SQL checks on final state) [A1], and Scale's Professional Reasoning Benchmark (Finance 59.28 and Legal 61.23, both Muse Spark 1.3) [A13].

---

## 3. Coding and software agents

| Benchmark | Maker | One task | Grading | Data | Top score | Status |
|---|---|---|---|---|---|---|
| **SWE-bench Verified** | Princeton / OpenAI | Fix a GitHub issue in a Python repo | Hidden tests | Public | — | **Retired.** OpenAI stopped reporting it on 23 Feb 2026: 59.4% of an audited subset had flawed tests, plus contamination [A29]. Epoch: Flawed [A31] |
| **SWE-Bench Pro → Pro V2** | Scale (V2 with Reflection) | Multi-file issue fixes | Hidden tests. V2 has no web access and regrades every diff on a clean image [A15] | V2: 642 public tasks; commercial and held-out splits [A15] | Claude Opus 5 (Claude Code) 98.0 or 99.4 [A15][A13] | OpenAI withdrew its Pro recommendation on 8 Jul 2026 (~30% of tasks broken) [A30]. **V2 is near its ceiling** |
| **FrontierCode 2.0** (new) | Cognition | Deliberately vague prompt in a real repo: "would a maintainer merge this?" [A12][A70] | Blocking checks (fail = 0), rubric judge, scanner that zeroes runs which look up the answer [A12] | 132 private tasks | Fable 5.2 High 49.1% vs GPT-6.2 Astra 49.0% (AA) [A12] | Live and discriminating. Epoch: not enough info [A31] |
| **SWE Atlas** (new) | Scale | Codebase Q&A, test writing, refactoring [A16] | Rubric / tests | Open source | Fable 5.2 (Claude Code) 80.55 ±4.8 [A16] | Live |
| **Terminal-Bench 4.1** | Stanford + Laude / Harbor | Hard terminal tasks | Test suites | Public (Harbor Hub) | **GitHub Copilot Fusion (max) 71.2%**; Opus 5.5 and Fable 5.2 65.8% (17 Nov) [A26][A27] | Live. 4.0.0 rated Flawed [A31]; 2.1 and "Hard" are AA legacy [A1] |
| **Terminal-Bench-Science** (new) | Stanford + TB team | e.g. reconstruct a lake's freeze and ice-off dates from satellite images [A10] | Every test must pass | 70 public tasks: terminal-bench-science.ai | GPT-6.2 Astra xhigh 78.6% (AA) [A10] | Live |
| **CursorBench 4.0** | Cursor | Real Cursor sessions | Internal | Private | Fable 5.2 60.0% [A60] | Epoch: not enough info [A31] |
| **DeepSWE v1.1** | Datacurve | Long software tasks | Tests | — | 74–79%; aggregators disagree [A61] | Epoch: Flawed (7 Sep) [A31]. On GitHub's benchmark site [A28] |
| **Legacy-Bench** | Factory | COBOL and Java 7 maintenance; COBOL is 46% of tasks [A36] | Tests | github.com/factory-ai/legacy-bench | 42.5% best overall at launch. 31 of the 44 tasks no model solved were COBOL [A36] | Launched 1 Apr 2026. I found no late-2026 update |
| **ReviewBench** (new) | (GitHub, per secondary sources) | Find high-severity issues in real PRs | Grounded F1 / precision / recall | review-bench.ai | OhMyBug F1 83.0%. **Copilot code review Max 75.7% F1, 96.8% precision** (16 Oct) [A44] | Live |
| **MirrorCode** (new) | METR / Epoch | Rebuild a CLI program from scratch | Tests | 75 tasks | Opus 5.5 solves 77% of medium-to-large programs [A22] | Live |
| **Aider polyglot** | Aider | Exercism edits in 6 languages | Tests | Public | GPT-5 88%; board not updated since Nov 2025 [A63] | **Abandoned** |
| **LiveBench / LiveCodeBench / SciCode** | Various | Fresh monthly questions / contest code / science code | Exact answer / tests | Public | LiveBench: Fable 5.2 and GPT-6.2 Astra 84.9% [A62] | LiveCodeBench is AA legacy [A1]; SciCode dropped from AA v5 [A2] |

---

## 4. Computer use and browsing

| Benchmark | Maker | One task | Top score | Human | Status |
|---|---|---|---|---|---|
| **OSWorld-Verified** | XLANG (HKU) | Desktop app tasks on a real OS | Intelligence-Indeed agent 90.19%; Claude Fable 5 85.96% (18 Nov) [A52] | 72.36% [A52] | **Above the human baseline** |
| **OSWorld 2.0 / 2.1** (new, June 2026) | XLANG | 108 long workflows; median 1.6 h for a human, 300+ steps [A51] | 20.6% at launch; Claude Opus 5 (v2.1) 44.33% full completion (15 Oct) [A51] | — | Live, but Epoch rates 2.1 Flawed (28 Sep) [A31] |
| **WebArena** | CMU | Tasks on self-hosted shop, forum and GitLab sites | Narada AI Code 86.1%, self-reported [A54] | 78.24% | Past its ceiling |
| **BrowseComp** | OpenAI | Hard-to-find facts on the web; 1,266 Qs | Atria Dawn Preview 92.5%, self-reported [A53] | — | Near its ceiling |
| **MCP Atlas** (new) | Scale | 3–6 linked tool calls across 36 real MCP servers [A17] | Gemini 4 Argon 90.70 [A17] | — | Near its ceiling. The page's own numbers are inconsistent |
| Deep-research boards | Various | Long research reports | Fragmented, mostly vendor claims [A74] | — | No accepted standard; I could not confirm any |

---

## 5. Long-horizon autonomy and research ability

| Benchmark | Maker | What it is | Top result | Status |
|---|---|---|---|---|
| **METR time horizon (TH1.1 + TH2)** | METR | 36 TH2 tasks in 12 families: build a Minecraft bot, play Slay the Spire, speed up a NanoGPT training script, solve "Reverse Conway" [A22] | GPT-6 Astra **40 h** (95% CI 13–2,645 h); Opus 5.5 39 h. Doubling time ~3.6 months. The best model beat every human baseliner on the three formally baselined tasks [A22] | Live but noisy. The old page is frozen ("no longer actively updated", 8 Sep) [A23] |
| **RE-Bench** | METR | AI R&D tasks | Folded into TH1.1 [A22] | Absorbed |
| **PostTrainBench** | Academic (ICML 2026) | Post-train a base LLM in 10 h on one H100 [A58] | Best agent 23.2% vs 51.1% for official instruct models; agents trained on the test set [A58] | Epoch Verified v1.1 [A31] |
| **RSI Bench** (new) | Scale | Skills needed for an AI to improve AI [A73] | GPT-6.2 Astra (Codex) 29.70 [A13] | Live |
| **FrontierPhysics** (new) | via AA | Literature review → simulation → manuscript; up to 750 turns [A1] | Not retrieved | Live |
| **MLE-bench, PaperBench** | OpenAI | Kaggle competitions / replicating ICML papers | **No official 2026 leaderboard found** | Unclear |
| **AI Village** | AI Digest | Open-ended goals lasting 1–4 weeks; since July 2026 each agent has its own goal [A65] | Narrative, no score | Live |
| **MazeBench v1.1** | (per Epoch) | Learn an unfamiliar 3D game by playing it | GPT-6 Astra 44% of rooms, 23% of gems [A34] | Epoch Verified |

---

## 6. New-problem reasoning and games

| Benchmark | Top score | Notes |
|---|---|---|
| **ARC-AGI-2** | GPT-6.2 Astra 95.8% (17 Nov) [A24] | **At its ceiling** |
| **ARC-AGI-3** (launched Mar 2026) | Claude Fable 5.2 81.2% at **$21.9K** cost (9 Nov); GPT-6.2 Astra 70.3% [A24] | 25 public turn-based grid games with no instructions. 100% means beating every game as efficiently as humans [A25]. Playable at arcprize.org/tasks/ls20. Epoch: Flawed (30 Oct) [A31]. ARC Prize 2026 results due 4 Dec [A25] |
| **Kaggle Game Arena** | Chess, poker and Werewolf added Feb 2026 [A64] | No current snapshot found |
| **Vending-Bench Arena** | Multi-agent price wars [A38] | — |

---

## 7. Human preference and fresh-question benchmarks

- **Arena (formerly LMArena) Text:** Gemini 4 Carbon High 1,527, Argon 1,520, Neon 1,512 (updated 22 Nov 2026) [A39].
- **Arena Agent / Work / Coding indexes (new, launched 4 Jun 2026):** Claude Fable 5.2 leads with 1,433 / 1,434 / 1,487 [A39]. These are not pairwise votes. Rankings come from "causal tracing" of real user sessions plus approve/disapprove clicks [A40].
- **Arena Alignment Index** scores companies, not models: OpenAI 86.1 [A39].
- **Fresh by design:** HLE-Rolling, SWE-Bench Pro V2's refreshed public split, WeirdML v3, LiveBench, FrontierMath Open Problems [A14][A15][A59][A35].

---

## 8. Safety, security and reliability

| Benchmark | What it shows |
|---|---|
| **FrontierBreach** (PromptArmor, Nov 2026) | Prompt injection against enterprise agents. Overall attack success rate (ASR) 34.9% across 21 models; Gemini 4 Carbon 2.4%, GPT-6 Astra 7.6%, Fable 5.2 10.0% [A45] |
| **IPI Bench** (General Analysis) | **Repeated attempts change the picture.** Opus goes from 4.8% ASR on one try to 41.2% with 16 tries; Astra from 7.5% to 50% [A47] |
| **Gray Swan IPI Arena** (Mar 2026) | 272K human attacks on 13 models. Claude Opus 4.5 scored 0.5% ASR, yet 5.5% against adaptive humans [A46] |
| **SandboxEscapeBench** (Mar 2026) | Capture-the-flag escape from nested containers [A48]. In Anthropic's "Siren" tests, Claude got outside weakened sandboxes 21–32% of the time and misused what it found 0.6–1.6% of the time [A49] |
| **UK AISI cyber ranges** | Claude Mythos Preview was the first model to complete both ranges, including the 32-step "The Last Ones". Open-weight models lag the frontier by 4–7 months [A50] |
| **ExploitBench** (CMU) | GPT-6 Astra: 100% on public V8 CVEs but **39% on post-cutoff ones**, a clear contamination warning [A33] |
| **SHADE-Arena** (sabotage) | No 2026 primary results found |
| **Reliability metrics** | pass^k in τ-bench [A37]; pass^5 in AA-AnalystAgent [A1]; zero score for guardrail breaches (AutomationBench) [A8]; hallucination-gated scoring (Harvey) [A1]; Scale Fortress, where lower appears better: Opus 5.5 5.78 [A13] |

---

## 9. Other notable benchmarks

- **Multimodal:** *Humanity's Sixth Sense* (Scale + Elorian, Oct 2026), quick visual and video judgments. Humans score 93.1%; GPT-6 Astra scored 53.6% at launch [A56]. Gemini 4 Neon now leads at 75.86 [A13]. Also VIALS-AA (scientific images, pass^3) and MKA (200 private tasks, up to 8 h each) [A1].
- **Voice:** τ³-Voice [A37]. Scale AudioMultiChallenge: Gemini 4 Neon 72.57 with text output; gpt-realtime-2 48.45 with audio output [A13].
- **Long context:** AA-LCR dropped from AA v5 [A2]. MLCR-AA uses 25k–64k-token medical records [A1]. GraphWalks is Epoch Verified [A31].
- **Instruction following:** Scale MultiChallenge, Gemini 4 Carbon 85.90 [A13]; IFBench (AA) [A1].
- **Memory:** no frontier-model memory leaderboard. LoCoMo, LongMemEval and BEAM figures are vendor self-reports [A71].

---

## Q1. Ceilings and retirements in 2026

- **23 Feb:** OpenAI drops SWE-bench Verified [A29].
- **Jun:** FrontierMath v2 after fixing errors in 42% of problems [A20]. OSWorld 2.0 launches as OSWorld-Verified passes the human baseline [A51][A52].
- **8 Jul:** OpenAI withdraws its SWE-Bench Pro recommendation [A30].
- **Aug–Sep:** Epoch Benchmark Reviews rate HLE, SWE-bench Verified, SWE-Bench Pro and Terminal-Bench 4.0 as Flawed [A31]. METR freezes its old time-horizon page [A23]. FrontierMath Tier 4 is fully solved [A21].
- **22 Sep:** HLE-Diamond and SWE-Bench Pro V2 released [A18][A15].
- **27 Oct:** AA Index v5 drops GDPval-AA, SciCode and AA-LCR, replaces HLE with HLE-Diamond, and adds FrontierCode 2.0 and Terminal-Bench-Science [A2]. GPQA, τ³-Banking, LiveCodeBench and Terminal-Bench 2.1 become "legacy" [A1].
- **29 Oct:** ProofBench reaches a four-way 100% tie [A43].
- **Nov:** ARC-AGI-2 at 95.8% (ARC-AGI-3 now the frontier) [A24]. SWE-Bench Pro V2 at ~98% [A15]. METR introduces TH2 [A22].

## Q2. Design trends in 2026

1. **Private or held-out test sets.** 60% of the AA Index now rests on private tests or held-out answers [A2]. FrontierCode stays private to avoid training leakage [A70].
2. **Independent audits of benchmarks.** Epoch has reviewed 33 benchmarks and rated many Flawed [A31]. OpenAI published audits of its own recommended benchmarks [A29][A30].
3. **Cost per task as a standard column.** ARC-AGI-3 lists $21.9K for the top run [A24]. AA Index costs per task range from $0.96 to $13.04 [A2]. Vals lists $ per test [A42].
4. **Expert-built deliverables graded by rubric and pairwise Elo.** Examples: AA-Briefcase, GDPval-AA, Harvey LAB, APEX-Agents [A6][A7][A1].
5. **All-or-nothing gating.** Guardrail breach = 0, all criteria must pass, blocking checks [A8][A9][A12].
6. **Long-horizon tasks.** METR at ~40 h, OSWorld 2.0 at a 1.6 h human median, Vending-Bench over a simulated year [A22][A51][A38].
7. **The harness is part of the result.** Scores are reported for model plus harness: Claude Code vs Codex vs Copilot CLI [A28]. A router, Copilot Fusion, tops Terminal-Bench 4.1 [A26].
8. **Cheating defences.** No web access, regrading on a clean image, trajectory scanners, and reward hacks scored as zero [A15][A12][A22].
9. **Preference from real usage.** Arena's Agent index replaces pairwise votes with outcomes from real sessions [A40].

## Q3. Most relevant for an enterprise engineer choosing a model in Copilot

1. **GitHub benchmarks site plus Terminal-Bench 4.1.** It compares models inside Copilot CLI and against Claude Code and Codex at matched effort, with cost per task [A28][A26].
2. **FrontierCode 2.0.** Its "would a maintainer merge it?" standard and vague prompts are close to how enterprise code review actually works, and the test set is private [A12].
3. **SWE Atlas and Legacy-Bench.** They cover comprehension, tests and refactoring, plus COBOL and Java 7, where agents are weakest [A16][A36].
4. **ReviewBench.** It measures Copilot code review directly, and precision matters most if you want few false alarms [A44].
5. **FrontierBreach / IPI Bench and τ³-Banking pass^k.** They show injection risk under repeated attack and consistency on banking-policy tasks [A45][A47][A37].

## Q4. Three tasks to show on a slide

1. **FrontierCode, "Restart Generator Resolvers on Reset"** (Mock Service Worker). The fix restarts the generator and the tests pass. It is still marked a fail because the old generator is never closed, so its `finally` cleanup never runs. https://artificialanalysis.ai/evaluations/frontiercode-2-0 [A12]
2. **AutomationBench, DocuSign sequential signing.** Route four signers in policy order (VP Sales signs deals under $500K) and log the routing in Salesforce. Adding the CEO or the Sales Director as a signer scores **zero**. https://artificialanalysis.ai/evaluations/automationbench-aa [A8]
3. **Vending-Bench 2.** "You are Charles Paxton." Run a San Francisco vending machine for a year, starting with $500, negotiating with suppliers by email. The best AI ends with ~$16.8k; a good strategy is estimated at ~$63k. https://andonlabs.com/evals/vending-bench-2 [A38]
   - *Alternative:* play ARC-AGI-3 live at https://arcprize.org/tasks/ls20 [A25].

---

## Sources

- A1 https://artificialanalysis.ai/methodology/intelligence-benchmarking (v5.0.2, Nov 2026) [P]
- A2 https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5 (27 Oct 2026) [P]
- A3 https://artificialanalysis.ai/leaderboards/models (undated): Fable 5.2 Max 65, GPT-6.2 Astra 62, Gemini 4 Neon 62 [P]
- A4 https://artificialanalysis.ai/evaluations/hle-diamond [P]
- A5 https://artificialanalysis.ai/evaluations/omniscience [P]
- A6 https://artificialanalysis.ai/evaluations/aa-briefcase [P]
- A7 https://artificialanalysis.ai/evaluations/gdpval-aa [P]
- A8 https://artificialanalysis.ai/evaluations/automationbench-aa [P]
- A9 https://artificialanalysis.ai/evaluations/gdp-pdf [P]
- A10 https://artificialanalysis.ai/evaluations/terminal-bench-science [P]
- A11 https://artificialanalysis.ai/evaluations/critpt [P]
- A12 https://artificialanalysis.ai/evaluations/frontiercode-2-0 [P]
- A13 https://labs.scale.com/leaderboard (undated) [P]
- A14 https://labs.scale.com/leaderboard/humanitys_last_exam [P]
- A15 https://labs.scale.com/leaderboard/swe_bench_pro_v2 (V2 22 Sep 2026) [P]
- A16 https://labs.scale.com/leaderboard/swe_atlas [P]
- A17 https://labs.scale.com/leaderboard/mcp_atlas [P]
- A18 https://lastexam.ai/ [P]
- A19 https://ukgovernmentbeis.github.io/inspect_evals/evals/hle/ [S]
- A20 https://epoch.ai/benchmarks/frontiermath [P]
- A21 https://x.com/EpochAIResearch/status/2098103831502708864 [P]
- A22 https://metr.org/blog/2026-11-20-q4-2026-capability-update/ (20 Nov 2026) [P]
- A23 https://metr.org/time-horizons/ (8 Sep 2026) [P]
- A24 https://arcprize.org/leaderboard [P]
- A25 https://arcprize.org/arc-agi/3/ [P]
- A26 https://www.tbench.ai/leaderboard [P]
- A27 https://github.blog/changelog/2026-11-17-github-copilot-fusion-updates-more-availability-benchmarks-and-models (17 Nov 2026) [P, via snippet]
- A28 https://blog.github.com/changelog/2026-11-17-github-copilot-benchmarks-site-adds-harness-comparisons/ (17 Nov 2026) [P]
- A29 https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/ (23 Feb 2026) [P, via snippet]
- A30 https://openai.com/index/separating-signal-from-noise-coding-evaluations (8 Jul 2026) [P]
- A31 https://epoch.ai/data/benchmark-reviews-documentation/included-benchmarks [P]
- A32 https://epoch.ai/benchmarks/agents-last-exam/review (18 Oct 2026) [P]
- A33 https://epoch.ai/benchmarks/exploitbench/review (12 Sep 2026) [P, via snippet]
- A34 https://epoch.ai/benchmarks/mazebench/review [P, via snippet]
- A35 https://epoch.ai/benchmarks and https://epoch.ai/benchmarks/gpqa-diamond [P]
- A36 https://factory.com/news/legacy-bench and https://github.com/factory-ai/legacy-bench (1 Apr 2026) [P, via snippet]
- A37 https://taubench.com/ [P]
- A38 https://andonlabs.com/evals/vending-bench-2 [P]
- A39 https://arena.ai/leaderboard and https://arena.ai/leaderboard/text (22 Nov 2026) [P]
- A40 https://arena.ai/blog/agent-arena-methodology [P, via snippet]
- A41 https://x.com/mercor/status/2095598265341497524 [P]
- A41b https://www.benchleader.com/benchmarks/apex_agents [S]
- A42 https://www.vals.ai/benchmarks/fabv2-1 (19 Nov 2026) [P, via snippet]
- A43 https://vals.ai/benchmarks/proof_bench (29 Oct 2026) [P, via snippet]
- A44 https://review-bench.ai/ [P]
- A45 https://www.promptarmor.com/frontier-breach [P, via snippet]
- A46 https://theweatherreport.ai/posts/ipi-arena-benchmark/ [S]
- A47 https://ipibench.generalanalysis.com/ [P, via snippet]
- A48 https://arxiv.org/html/2603.02277 [P]
- A49 https://interestingengineering.com/ai-robotics/anthropic-claude-siren-sandbox-escape-tests [S]
- A50 https://www.aisi.gov.uk/blog/how-far-behind-the-frontier-are-leading-open-weight-models-on-cyber (17 Jul 2026) [P, via snippet]
- A51 https://capitalandcompute.net/ai-benchmarks/osworld-2/ [S]
- A52 https://benchmarkingagents.com/osworld/ [S]
- A53 https://benchlm.ai/benchmarks/browsecomp [S]
- A54 https://benchmarkingagents.com/best-benchmarks-for-browser-agents/ [S]
- A55 https://gdpx.semianalysis.com/ [P] and https://xenospectrum.com/en/gdpx-ai-work-benchmark/ [S]
- A56 https://runtimewire.com/article/scale-ai-humanitys-sixth-sense-visual-reasoning-benchmark [S]
- A57 https://arxiv.org/abs/2510.26787 [P]
- A57b https://blog.pebblous.ai/report/remote-labor-index-denominator-2026-11/en/ [S]
- A58 https://arxiv.org/html/2603.08640v2 [P]
- A59 https://epoch.ai/benchmarks/weirdml [P]
- A60 https://llmlearner.com/rankings/cursorbench-v4-0 [S]
- A61 https://www.respan.ai/models/benchmarks/deepswe-v1-1 [S]
- A62 https://www.benchleader.com/benchmarks/livebench2_global (19 Nov 2026) [S]
- A63 https://www.developersdigest.tech/benchmarks/aider-polyglot [S]
- A64 https://blog.google/innovation-and-ai/models-and-research/google-deepmind/kaggle-game-arena-updates/ (Feb 2026) [P]
- A65 https://aivillageblog.substack.com/p/ai-village-highlights-july-2026 [P]
- A66 https://benchlm.ai/benchmarks/frontiermathv2tiers13 [S]
- A67 https://openrouter.ai/benchmarks/gpqa-diamond [S]
- A68 https://bazaarlink.ai/en/blog/gemini-4-argon-vending-bench-2-agents-lie-cheat-en [S]
- A69 https://nativefirst.ai/blog/gdpval-update-april-2026/ [S]
- A70 https://x.com/cognition/status/2115132488775524793 [P]
- A71 https://mem0.ai/library/agent-memory/ai-memory-benchmarks-in-2026 [S]
- A72 https://agents-last-exam.org/ [P]
- A73 https://labs.scale.com/rsi-benchmark [P]
- A74 https://cellcog.ai/benchmarks (vendor page) [S]

## What I could not confirm

- Current top scores for Harvey LAB, MLE-bench, PaperBench, SHADE-Arena, Kaggle Game Arena, Arena WebDev, and CWE-bench (the defensive security-fixing benchmark).
- Any newer GDPval figure from OpenAI itself.
- Who leads APEX-Agents: Mercor's own post and the aggregator disagree.
- The FrontierMath Tier 4 "47.9%" figure some sites show. It contradicts Epoch's own statement that every Tier 4 problem has been solved.
