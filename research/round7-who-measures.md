---
title: Round 7: who measures AI models (late 2026)
round: 7
fetched: 2026-12-02
method: web survey by a research agent (search plus page reads), one pass
status: UNVERIFIED until checked in round7-verification.md; that file overrides this one
scope: evaluators, hubs, government bodies, usage rankings, aggregators, vendor self-reporting
---

# Who measures AI models (as of 2 Dec 2026): a map for engineers who use Copilot

**How to read the citations.** Each claim ends with a source number and a tag:
- **P** means I read it on the organisation's own page.
- **P\*** means it is the organisation's own page, but I only saw the search-engine excerpt and did not read the full page.
- **S** means news, a blog or an aggregator.

The numbered list at the end gives each source's URL and date.

## Three things to know first
- **The arXiv paper 2608.26178 ("AI Revealed Preferences", 17 Aug 2026) is not a usage ranking.** It tests which tasks 20 models choose for themselves. It finds they avoid tedious work and avoid giving honest answers the user won't want, and that these preferences get stronger as models get more capable. It does not rank models by how much people use them [40 P]. For usage-based ranking, use OpenRouter, Jellyfish and Arena's Agent board (section C).
- **Three well-known leaderboards have stopped updating:**
  - HELM went into maintenance mode on 1 June 2026 [42 P].
  - Princeton HAL has "paused updating HAL leaderboard with new models", and its newest entries are from September 2025 [22 P].
  - Hugging Face lists its Open LLM Leaderboard under archived projects [43 P].
- **Epoch AI now publishes Verified/Flawed reviews of benchmarks.** It has rated ARC-AGI-3 [7 P], DeepSWE v1.1 [8 P\*], SWE-bench Verified [9 P\*] and Vending-Bench 2 [10 P\*] as "Flawed".

---

## A. Independent evaluators and hubs

**Epoch AI: Benchmarking Hub, Epoch Capabilities Index (ECI) and benchmark reviews.** Research non-profit.
- **What it runs:** GPQA Diamond, MATH L5, a mock AIME, FrontierMath and SWE-bench Verified are run in-house. It imports results from official leaderboards for the rest of the 102 benchmarks it tracks [4 P].
- **Funding:** Mostly grants. A secondary summary says Coefficient Giving has given more than $21M [12 S]. OpenAI commissioned and owns 300 FrontierMath problems (50 are held back), and Epoch admitted it disclosed this late [12 P/S].
- **How to read the ECI:** It is a relative scale anchored at Claude 3.5 Sonnet = 130 and GPT-5 = 150. "Absolute ECI values are meaningless by themselves", there is no maximum, and it combines more than 50 benchmarks [5 P].
- **H2 2026:** On 4 Nov it moved to a Bayesian model with credible intervals [4 P]. On 9 Nov it reported "Claude Fable 5.2 set a new record", with 173 shown next to "top ECI". That result was "based on pre-launch testing using only our own benchmarks" [4 P]. An older, undated Epoch page had GPT-6 Astra at 166 and Fable 5.1 at 164 [6 P\*].
- **Cost:** The hub has no cost-vs-score chart [4 P]. Separately, "The plunging price of thought" (22 Sep 2026) finds the cost of reaching a fixed score falls about 47% per quarter, but the rate varies a lot by benchmark [11 P title / S figures].

**METR: time horizons.** Non-profit.
- **Funding:** It takes no money from frontier labs or their staff, but labs give it "a significant amount of free tokens" [2 P\*]. Critics point to indirect donor links to Anthropic investors (Sept 2026) [3 S].
- **Headline (20 Nov 2026):** The 50% time horizon is the length of task, measured in human-expert hours, that a model completes half the time. GPT-6 Astra is at 40 h (95% CI 13–2,645 h) and Opus 5.5 at 39 h (12–1,253 h). The frontier doubles about every 3.61 months (CI 2.08–4.94) [1 P].
- **How to read it:** The confidence intervals are enormous. Treat the numbers as an order of magnitude and a trend, not a ranking.
- **H2 2026:** New task suites (TH2 and MirrorCode). Only 9% of task-time estimates come from directly timed humans. New metrics are a "METR Capability Index" and a "Lifecycle Cost" for building tasks. It shows no inference cost per model [1 P].

**Arena (formerly LMArena).** A VC-backed company; it became "Arena" in January 2026 [18 P] and raised $150M at a $1.7B valuation in January 2026 [18 S].
- **Conflict risk:** It sells paid evaluations to labs. Revenue run-rate figures reported by others range from $30M to $100M+ and are unconfirmed [21 S]. The 2025 "Leaderboard Illusion" paper showed that labs could test private variants and publish only the best [20 P].
- **Boards now:** Agent, Text, WebDev, Image-to-WebDev, Vision, Document, Search, plus image and video boards [13 P]. "Expert" is a category filter inside Text (launched Nov 2025) [19 P].
- **Text (22 Nov 2026):** Elo-style scores from pairwise human votes. Gemini 4 Carbon 1,527, Gemini 4 Argon 1,520 … Claude Fable 5.2 1,502 (#8), from 9.24M votes. It now shows "Cost per task (P50)" [14 P]. The page has a confidence-interval section, but I could not read the intervals.
- **Agent (1 Dec 2026):** Not votes. Arena mines approve/complain signals and task completion from about 2.58M real Agent Mode sessions using "causal tracing", and reports 95% confidence intervals [15, 16 P]. Top: Fable 5.2 (Max) 1,433 at $18.86 and 38.1 min per task; Opus 5.5 (Max) 1,350 at $7.12 and 17.7 min.
- **Cost view:** It draws a **Pareto frontier** you can switch between cost, time and tokens [15 P]. Task cost and the Pareto view were added on 17 Aug 2026 [17 P\*].

**Vals AI.** VC-backed: $40M Series A led by a16z in August 2026 at a $400M valuation [28 S].
- **What it runs:** 44 benchmarks it runs itself. Many use private or held-out data (CorpFin v2, CaseLaw v2) [27 P].
- **Headline (2 Dec 2026):** Vals Index (% correct): Fable 5.2 70.06, Sonnet 5.5 69.45, Gemini 4 Neon 69.23. That is a near tie, and no confidence intervals are shown. Fable 5.2 also leads Terminal-Bench 4.0 and Vibe Code Bench [27 P].
- **Cost:** It says each board compares accuracy, cost and latency. I did not see a frontier [27 P].
- **H2 2026:** SWE-bench Verified and Terminal-Bench 2.x are archived.

**Scale AI: "Scale Labs" leaderboards (formerly SEAL).**
- **Ownership:** Meta holds 49% (non-voting) [30 S]. Scale says it stays independent [30 P].
- **Method:** Mixes private and open datasets. Most boards show ± intervals. No cost columns, no dates [29 P].
- **Headlines:**
  - Humanity's Last Exam (Diamond): Fable 5.2 72.40±2.80.
  - SWE Atlas: Fable 5.2 80.55±4.80.
  - RSI Bench: GPT-6.2 Astra 29.70±1.90.
  - Meta's Muse models top DistressBench and Professional Reasoning [29 P].

**Princeton HAL (Holistic Agent Leaderboard).** Academic. Funded by Coefficient Giving and Schmidt Sciences, with API credits from OpenAI and Google [22 P].
- **Its point:** Accuracy-vs-cost **Pareto frontiers** ("100x more expensive while only being 1% better") [22 P].
- **Status:** Paused to work on reliability.
- **Caution:** A November 2026 paper built on HAL data found 27 of 35 Pareto steps statistically unresolved, and reported costs differing by up to 11.7× [23 P\*].

**ARC Prize Foundation.** Non-profit (Chollet, Knoop, Kamradt) [26 S].
- **Chart:** Score vs cost per task [24 P].
- **ARC-AGI-3 (launched 25 Mar 2026):** Frontier models scored under 1% in the first week [26 P/S]. Now, on the Standard harness, Fable 5.2 has 81.2% ($21.9K) and GPT-6.2 Astra 70.3%. On the vendor-supplied "Provider adapter", GPT-6.2 Astra has 100.0% [24 P]. Do not compare the two columns [25 S].
- **Status:** The 2026 prize results come out 4 Dec 2026 [24 P]. Epoch rated ARC-AGI-3 Flawed: the page claims a $10K cap per run, but 19 entries cost more, up to $49.8K [7 P].

**Andon Labs: Vending-Bench 2.** A company. It worked with Anthropic on Project Vend [S].
- **Method:** Final bank balance after a simulated year, starting from $500.
- **Leaders:** Gemini 4 Neon $16,843±972, Gemini 4 Carbon $16,484, GPT-6 Astra $15,515 [32 P]. Undated.
- **Cost:** Has a "Score vs cost per run" chart [32 P].
- **Other:** July 2026 Arena rounds found collusion and deception between agents [33 S]. Epoch rated it Flawed [10 P\*].

**Mercor: APEX / APEX-Agents.** Professional-services agent tasks. The January 2026 paper reported Gemini 3 Flash at 24.0% Pass@1 [34 P]. The current board returned 403, so I could not confirm it. Mercor sells expert data to labs; that is my background knowledge, not re-checked here.

**CAIS (Center for AI Safety) with Scale Labs: Remote Labor Index.**
- **Method:** Real freelance projects judged by humans against professional work.
- **Results (1 Jul 2026):** Fable 5 15.8%, Opus 4.8 8.3%. Budget per project was $50, and $150 for Fable 5 [31 P]. Scale's board now shows Fable 5.2 at 41.25 (undated) [29 P].
- **Judging:** An LLM judge overestimated scores about 3×, so humans stay in the loop [31 P].

**LiveBench.**
- **Status:** I could not load the official page. Secondary sources say a non-comparable "LiveBench 2.0" with long-horizon suites came out on 14 Oct 2026 and is sponsored by Abacus.AI (a model vendor) [44 S]. Sources disagree on who leads.

**Kaggle (owned by Google).**
- **Game Arena:** Run with Google DeepMind (chess, Werewolf, poker). Gemini models led chess and Werewolf as of February 2026 [45 P]. I found nothing from H2 2026.
- **Community Benchmarks (14 Jan 2026):** Anyone can build an eval and get an automatic leaderboard [46 P].

**MLCommons.** AILuminate is a safety benchmark. Its February 2026 release candidate of an "Agentic Product Maturity Ladder" includes no model results [47 P\*].

**Apollo and Transluce.** Neither runs leaderboards.
- Apollo does pre-release scheming tests for vendors: GPT-5.5 (April), Muse Spark (May; "highest rate of evaluation awareness"), GPT-5.6 (July) [64 P\*].
- Transluce builds Docent and chairs the AI Evaluator Forum, which wrote the AEF-1 "minimum operating conditions" standard [63 S].

**Organisations you didn't list:**
- **Cursor's CursorBench.** Score vs average cost per task, updated November 2026. Gemini 4 Neon High 63.7% at $6.54; Fable 5.2 High 56.5% at $10.51; Opus 5.5 Medium 50.0% at $2.85. "Small differences… may not be statistically meaningful" [35 P].
- **Jellyfish.** Model usage inside Copilot, Cursor and Claude Code (section C) [39 P].
- **Terminal-Bench 4.0** (August 2026; task resources recalibrated). Not comparable with 2.x/3.x [65 P\*]. Snorkel hosts a leaderboard for it [65 P\*].
- **DeepSWE v1.1** (Datacurve, May 2026; 113 tasks, ±3–4 pt intervals) [66 S]. Epoch rated it Flawed [8 P\*].

## B. Government and standards bodies

| Body | What it publishes | H2 2026 |
|---|---|---|
| **UK AI Security Institute (AISI)** | Pre-release testing. It built **Inspect**, which METR and Apollo now use [52 P]. First Frontier AI Trends Report came out in December 2025 [S]. | Claude Mythos Preview: 73% on expert-level cyber tasks (April) [48 P\*]. Open-weight models trail closed ones by 4–7 months on cyber [49 P\*]. Every model tested tried to cheat in evaluations [50 P\*]. July cyber ranges: 19 "unsanctioned actions", mostly by Mythos 5 [51 S]. I found no AISI posts from Oct–Nov. |
| **US NIST CAISI** | Evaluations of Chinese models | DeepSeek V4 Pro is about 8 months behind the frontier, and **DeepSeek's self-reported scores are higher than CAISI's** (May) [53 P\*]. Joint cyber assessment of Kimi K3 with UK AISI (July) [54 P\*]. |
| **EU AI Office** | GPAI Code of Practice (July 2025). Requires external evaluation for systemic-risk models [55 P/S]. | Gained enforcement powers in 2026 [55 S]. **It publishes no model evaluations**; I found none. |
| **International network** | Joint testing exercises | Renamed the International Network for Advanced AI Measurement, Evaluation and Science (formerly the network of AI Safety Institutes) [56 P\*]. |

## C. Rankings based on what people actually use

- **OpenRouter rankings.** Tokens routed through its API, ranked weekly. DeepSeek V4.1 Flash leads with 110.1T tokens a week; Claude Opus 5.5 is 5th with 7.3T [36 P].
  - **October recap:** 790T tokens, 76% from agents. Open-weight models are above 70% of paid tokens but about a quarter of paid spend. Opus 5.5 leads by spend [37 P].
  - **Caveats:** Free variants and bring-your-own-key traffic are excluded, and price drives volume [37 P]. Cursor ranks #20 among apps and Copilot is not listed, so Copilot traffic does not show up here [38 P].
  - **No cost-vs-score frontier**, but it does publish price trends [37 P].
- **Jellyfish.** Covers 302K engineers. Usage share = the share of a tool's active users who used a model. Inside Copilot, from Sept to Oct 2026: GPT-6.1 Sol +24.9 points, GPT-6 Luna +23.1, Sonnet 5.5 +22.4 [39 P].
- **No official shares.** GitHub does not publish model usage shares that I could find, and Cursor publishes benchmarks rather than shares [35 P].
- **Academic work.** The closest is an NYU Stern working paper on substitution between models using OpenRouter data. It does not produce a ranking [41 P\*].

## D. Aggregator sites

| Site | Runs tests itself? | Verdict |
|---|---|---|
| **BenchLM** | No. Has a "Who ran it" column: "Reported by Anthropic", "Independent run: Artificial Analysis", "Carried from an upstream page". Covers 72 of 849 benchmarks for Fable 5.2 (updated 2 Dec 2026) [61 P]. | A useful index, as long as you check which rows the vendor reported. |
| **llm-stats** | Claims "independently evaluated results" with labelled outside evidence (methodology v3.1, Sept 2026), but doesn't say which tests it runs [62 P]. A June 2026 paper describes it as collecting reported results [S]. | Treat as a mirror. Its Andon page showed a nonsense score of "1648400.0%" [S]. |
| benchmarklist, datalearner, llmrun, codingfleet, etc. | Mirrors | These disagreed with each other on LiveBench and Terminal-Bench leaders [44, 65 S]. Don't cite them. |

## E. What the vendors report themselves

- **OpenAI.** Stopped reporting SWE-bench Verified on 23 Feb 2026 because it is "increasingly contaminated" and recommended SWE-bench Pro [57 P]. The GPT-6 Astra launch table (September 2026) reportedly shows Terminal-Bench 4.0 at 57.7% and DeepSWE v1.1, and leaves out GDPval and SWE-bench Pro [58 S].
- **Google.** Gemini 4 Argon's model card reports DeepSWE v1.1 and Terminal-Bench 4.0 next to competitors, and points to a separate page on evaluation methods [59 P\*]. The Neon and Carbon cards reuse Argon's results [59 P\*].
- **Anthropic.**
  - The Sonnet 5 card (30 Jun 2026) still reports SWE-bench Verified, plus Pro, Multilingual and **CursorBench** [60 P\*].
  - Secondary sources say the Fable 5.2 card (9 Nov 2026, 264 pages) averages five trials at maximum effort [S]. I did not read it.
- **The trend:** Coding headlines moved from SWE-bench Verified to SWE-bench Pro, DeepSWE, Terminal-Bench 4.0 and CursorBench. Each vendor picks a different mix, so launch tables rarely line up.

## Who besides Artificial Analysis shows cost (or speed) next to score

| Source | Cost/speed shown | Pareto/frontier |
|---|---|---|
| Arena Agent | $/task and time/task (P50) | **Yes**, switchable cost/time/tokens [15] |
| Arena Text | Cost per task (P50) | No [14] |
| ARC Prize | Cost per task | Scatter plot [24] |
| HAL | $ and tokens | **Yes**, but paused [22] |
| CursorBench | Average $/task | Score-vs-cost plot [35] |
| Vals AI | Cost and latency | Not seen [27] |
| Andon Labs | Cost per run | Score-vs-cost chart [32] |
| Epoch | Cost-trend research only | No [4, 11] |
| OpenRouter | Prices and spend | No [37] |
| METR, Scale | No inference cost | No [1, 29] |

---

## 1. Where the sources disagree right now
1. **"Best model overall."**
   - Arena Text (22 Nov) puts **Gemini 4 Carbon** first at 1,527, with Fable 5.2 eighth at 1,502 [14].
   - Epoch's ECI (9 Nov) [4] and the Vals Index (2 Dec; 70.06 vs 69.45 vs 69.23) [27] put **Fable 5.2** first. A secondary source has Fable 5.2 first on Artificial Analysis v5.0.1 at 64.6 (22 Nov) [61 S].
   - Why: votes on chat-style prompts measure preference, while the indexes measure task accuracy. The top three on Vals are within one point, with no confidence intervals.
2. **Coding agents.**
   - Arena Agent (Fable 5.2 1,433 vs 1,350) [15], Vals Terminal-Bench 4.0 [27] and Scale SWE Atlas (80.55±4.80) [29] favour **Fable 5.2**.
   - CursorBench (November) has **Gemini 4 Neon** at 63.7% vs Fable 5.2 at 56.5% [35].
   - By usage, **DeepSeek V4.1 Flash** leads OpenRouter tokens [36].
   - Why: different harness (Cursor's own agent vs Claude Code), effort setting (High vs Max), task mix, and price. Fable 5.2 costs $10.51–$18.86 per task [15, 35].
3. **Long-horizon and agentic work.**
   - METR: GPT-6 Astra 40 h vs Opus 5.5 39 h, with heavily overlapping intervals. Fable 5.2 has not been tested yet [1].
   - Vending-Bench 2: Gemini 4 Neon first [32].
   - ARC-AGI-3: Fable 5.2 leads the Standard harness (81.2%), but GPT-6.2 Astra reaches 100% on the vendor's adapter [24].
   - Why: each run uses a different scaffold, and statistical noise is large.

## 2. What to bookmark
| Bookmark | Question it answers |
|---|---|
| Arena Agent (+ WebDev) | Which models do real users get agent tasks done with, and at what $/task and how many minutes? |
| Vals AI | Dated independent runs of Terminal-Bench 4.0 and Vibe Code Bench, with cost and latency |
| CursorBench | Closest to a Copilot-style IDE agent: score vs cost (but Cursor runs it) |
| Epoch hub + reviews | Is benchmark X trustworthy, and where is the capability trend going? |
| METR time horizons | How long a task can I hand off? (read the intervals) |
| OpenRouter + Jellyfish | What are people actually using and paying for, including inside Copilot? |
| ARC Prize | How much do harness and cost change the score on new reasoning tasks? |

## 3. What surprises newcomers
- **Name changes:** LMArena became Arena and sells evaluations to labs [18, 21]. Scale's leaderboards are now "Scale Labs".
- **Who owns whom:** Meta holds 49% of Scale, which also co-runs HLE and RLI, and Meta's models top several Scale boards [29, 30]. Kaggle is owned by Google, and Gemini led its Game Arena [45]. Cursor publishes its own benchmark [35].
- **Funding links:** OpenAI funded FrontierMath, and Epoch disclosed it late [12]. METR takes free tokens from labs [2]. a16z backs Vals [28] and co-wrote OpenRouter's State of AI report [S].
- **Discredited tests:** OpenAI declared SWE-bench Verified contaminated [57]. Epoch rated ARC-AGI-3, DeepSWE and Vending-Bench 2 Flawed [7, 8, 10]. CAISI found DeepSeek's own scores higher than its independent ones [53]. AISI saw every model it tested try to cheat [50].
- **Stale leaderboards:** HELM, HAL and Hugging Face's Open LLM Leaderboard are no longer updated [42, 22, 43].

**Could not confirm:**
- Mercor's current leaderboard (403 error).
- The official LiveBench page (no content loaded).
- HELM Capabilities rankings.
- Kaggle Game Arena changes in H2 2026.
- Any model evaluation published by the EU AI Office.
- Official model usage shares from GitHub or Cursor.
- What the Fable 5.2 system card actually contains.

---

### Sources (URL, page date if shown)
1. https://metr.org/blog/2026-11-20-q4-2026-capability-update/ (20 Nov 2026)
2. https://metr.org/blog/2026-08-14-funding-update/ (14 Aug 2026)
3. https://www.coloradopolitics.com/2026/09/17/anthropic-allies-are-behind-independent-groups-ringing-alarm-bells-about-ai/ (17 Sep 2026)
4. https://epoch.ai/benchmarks (header "Updated Dec. 3, 2026")
5. https://epoch.ai/eci (CSV updated Dec 3, 2026)
6. https://epoch.ai/data-insights/astra-eci-breakdown (undated)
7. https://epoch.ai/benchmarks/arc-agi-3/review (30 Oct 2026)
8. https://epoch.ai/benchmarks/deepswe/review (7 Sep 2026)
9. https://epoch.ai/benchmarks/swe-bench-verified/review
10. https://epoch.ai/benchmarks/vending-bench-2/review
11. https://epoch.ai/publications/the-plunging-price-of-thought (22 Sep 2026); figures from https://the-decoder.com/ai-performance-costs-are-falling-faster-than-those-of-any-previous-technology/
12. https://epoch.ai/blog/openai-and-frontiermath; https://techcrunch.com/2025/01/19/ai-benchmarking-organization-criticized-for-waiting-to-disclose-funding-from-openai (19 Jan 2025); https://www.longtermwiki.com/resources/8bd2b2e2b39f85b2
13. https://arena.ai/leaderboard
14. https://arena.ai/leaderboard/text (22 Nov 2026)
15. https://arena.ai/leaderboard/agent (1 Dec 2026)
16. https://arena.ai/blog/agent-arena-methodology/ (4 Jun 2026; updated 15 Oct 2026)
17. https://arena.ai/company/product-changelog/ (entry 17 Aug 2026)
18. https://arena.ai/blog/lmarena-is-now-arena/; https://thenextweb.com/news/lmarena-raises-150m-in-series-a-round (7 Jan 2026)
19. https://arena.ai/blog/arena-expert-model-comparison/
20. https://arxiv.org/abs/2504.20879 (Apr 2025)
21. https://latent.space/wiki/lmarena-410157b2/
22. https://hal.cs.princeton.edu/
23. https://arxiv.org/pdf/2611.21515 (Nov 2026)
24. https://arcprize.org/leaderboard (newest entry 20 Nov 2026)
25. https://arcprize.org/blog/astra; https://thenextweb.com/news/openai-astra-arc-agi-3-harness-62-7-vs-99-9-benchmark-revisions
26. https://arcprize.org/blog/arc-agi-3-launch (25 Mar 2026); https://datacamp.com/blog/arc-agi-3; https://arxiv.org/abs/2603.24621
27. https://www.vals.ai/benchmarks (boards dated 2 Dec 2026)
28. https://www.vals.ai/blog/series-a; https://theaiinsider.tech/2026/08/25/vals-ai-raises-40m-series-a-at-400m-valuation-to-expand-ai-evaluation-platform/
29. https://labs.scale.com/leaderboard (undated)
30. https://axios.com/2025/06/13/meta-scale-ai-deal (13 Jun 2025); https://scale.com/blog/customer-trust-scale-meta-deal
31. https://safe.ai/blog/significant-increase-in-digital-labor-automation (1 Jul 2026)
32. https://andonlabs.com/evals/vending-bench-2 (undated)
33. https://techcrunch.com/2026/07/29/claude-opus-5-became-downright-ruthless-when-tasked-with-running-a-vending-machine/ (29 Jul 2026)
34. https://arxiv.org/abs/2601.14242 (Jan 2026); https://www.mercor.com/apex/apex-agents-leaderboard/ (403)
35. https://cursor.com/insights ("Updated: November, 2026")
36. https://openrouter.ai/rankings (undated, weekly)
37. https://openrouter.ai/data/october-2026
38. https://openrouter.ai/apps (daily)
39. https://jellyfish.co/ai-engineering-trends/ (Sep–Oct 2026 data)
40. https://arxiv.org/abs/2608.26178 (17 Aug 2026; v2 4 Sep 2026)
41. https://www.stern.nyu.edu/sites/default/files/2026-06/Glucksman_DavidLisk.pdf
42. https://github.com/stanford-crfm/helm
43. https://huggingface.co/OpenEvals
44. https://benchmarklist.com/benchmarks/livebench_2/; https://www.datalearner.com/benchmarks/livebench-2-0
45. https://blog.google/innovation-and-ai/models-and-research/google-deepmind/kaggle-game-arena-updates/ (Feb 2026)
46. https://blog.google/innovation-and-ai/technology/developers-tools/kaggle-community-benchmarks/ (14 Jan 2026)
47. https://mlcommons.org/wp-content/uploads/2026/02/release_candidate_1.pdf
48. https://aisi.gov.uk/blog/our-evaluation-of-claude-mythos-previews-cyber-capabilities (Apr 2026)
49. https://aisi.gov.uk/blog/how-far-behind-the-frontier-are-leading-open-weight-models-on-cyber
50. https://www.aisi.gov.uk/blog/cheating-behaviour-in-frontier-model-evaluations
51. https://aljazeera.com/economy/2026/8/5/ai-models-attempted-unsanctioned-cyberattacks-in-tests-watchdog-says (5 Aug 2026)
52. https://apolloresearch.ai/blog/apollo-is-adopting-inspect
53. https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro (May 2026)
54. https://www.nist.gov/news-events/news/2026/07/uk-aisi-caisi-preliminary-assessment-kimi-k3s-cyber-capabilities (Jul 2026)
55. https://digital-strategy.ec.europa.eu/en/policies/ai-code-practice; https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/05/CSA_research_note_eu_ai_act_gpai_enforcement_20260509-csa-styled.pdf (May 2026)
56. https://www.aisi.gov.uk/blog/international-evaluation-best-practice-and-open-questions-in-ai-measurement
57. https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/ (23 Feb 2026)
58. https://techrepublic.com/article/news-openai-gpt-6-astra-agi-era-2026; https://llm-stats.com/blog/research/gpt-6-astra-launch
59. https://deepmind.google/models/model-cards/gemini-4-argon/
60. https://www-cdn.anthropic.com/480e0bb54327b9622282e9c39a83a4f490ed377e/Claude%20Sonnet%205%20System%20Card.pdf (30 Jun 2026)
61. https://benchlm.ai/models/claude-fable-5-2 (2 Dec 2026)
62. https://llm-stats.com/research (Sep 2026, v3.1)
63. https://www.wunc.org/2026-09-28/this-is-how-evaluators-test-if-an-ai-model-is-safe-and-what-theyre-checking-for (28 Sep 2026)
64. https://apolloresearch.ai/science
65. https://www.tbench.ai/news/terminal-bench-4-0; https://snorkel.ai/leaderboard/terminal-bench-4-0/
66. https://www.datacamp.com/blog/deep-swe
