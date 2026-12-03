# Reading the scoreboard · host answer key

Ten single-answer questions, 20 seconds each. Use standard points with the timer. Questions 1–7 draw directly on the talk. Before questions 8–9, tell players each pair gives score first and US dollars second. Higher scores and lower costs win. The case data are new to the quiz. Ask question 10 without a hint, then return to the debrief.

## 1. The patch restarts a generator but skips its cleanup. What does FrontierCode do?

1. Passes any patch that restarts it
2. Fails it on a blocking review criterion **✓**
3. Charges for another attempt
4. Asks the author to vote

**Host note.** The old generator must close so its cleanup runs. [Source slide](index.html#/graders) · [Artificial Analysis · FrontierCode examples](https://artificialanalysis.ai/evaluations/frontiercode-2-0)

## 2. Who ran the Copilot picker tests used for both rounds of the cost game?

1. Arena voters
2. Berkeley RDI auditors
3. GitHub, the maker of Copilot **✓**
4. The application team

**Host note.** A maker can run a controlled comparison. Record the conflict of interest. [Source slide](index.html#/scorekeepers) · [GitHub · benchmarks preview](https://github.blog/changelog/2026-11-17-github-copilot-benchmarks-site-adds-harness-comparisons/)

## 3. You keep the model and change the terminal's memory limit. What else might change?

1. The percentage of tasks resolved **✓**
2. Only the benchmark name
3. The model's release date
4. Only the price per token

**Host note.** Anthropic found resource allocation could change which tasks passed. [Source slide](index.html#/read-row) · [Anthropic · infrastructure experiment](https://www.anthropic.com/engineering/infrastructure-noise)

## 4. The rate per token falls. What do you measure before promising cheaper fixes?

1. The advertised input token rate
2. The price of the first request
3. The size of the first response
4. Mean spend per task across attempts **✓**

**Host note.** A long or repeated attempt can outweigh a lower unit price. [Source slide](index.html#/invoice) · [Chen et al. · Price Reversal](https://arxiv.org/abs/2603.23971)

## 5. A cheaper model drafts a patch. A judge can accept it or escalate. What did you build?

1. A preference poll
2. A cascade **✓**
3. A private holdout
4. A confidence interval

**Host note.** A cascade can finish early or spend more on a second attempt. [Source slide](index.html#/route) · [GitHub · Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion)

## 6. A run passes using a patch already in repo history. Which change tests independent repair?

1. Increase the timeout
2. Shorten the prompt
3. Hide the fix and review the trace **✓**
4. Run the same grader twice

**Host note.** Remove answer access and inspect how successful runs got there. [Source slide](index.html#/trust) · [Cursor · trajectory audit](https://cursor.com/blog/reward-hacking-coding-benchmarks)

## 7. Two Copilot settings look tied. Which task set should decide your team default?

1. Private past work with pass conditions set in advance **✓**
2. The launch post's best example
3. Only tickets used to tune the prompt
4. The longest prompts you can find

**Host note.** Write checks that reflect your team's review decisions and keep a holdout. [Source slide](index.html#/recipe) · [Anthropic · agent evaluations](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

## 8. Score/$: A 15.2/$100, B 61.5/$300, C 23.6/$6500. Which option is beaten on both score and cost?

1. A
2. B
3. C **✓**
4. None of the three

**Host note.** B beats C by 37.9 percentage points and costs less. A trades a lower score for a lower cost. A is GPT-6 Luna max in Codex, B is GPT-6.2 Sol max in Codex, C is Opus 4.8 max in Claude Code. These are Terminal-Bench 4.1 resolution percentages and rounded whole-run dollars. [Source slide](index.html#/front) · [Terminal-Bench board](https://www.tbench.ai/leaderboard)

## 9. Score/$: A 17.6/$300, B 21.5/$1700, C 60.9/$600. Which option is beaten on both score and cost?

1. A
2. B **✓**
3. C
4. None of the three

**Host note.** C beats B by 39.4 percentage points and costs less. A is cheapest. This time all three ran in Codex at max effort: A GPT-5.6 Luna, B GPT-5.6 Terra, C GPT-6.1 Sol. Prices are rounded whole-run USD on Terminal-Bench 4.1. The published score intervals for B and C are far apart. [Source slide](index.html#/front) · [Terminal-Bench board](https://www.tbench.ai/leaderboard)

## 10. In the April Fools' coffee-pot protocol, which vessel refuses to brew coffee?

1. A kettle
2. A thermos
3. A percolator
4. A teapot **✓**

**Host note.** Deliberately untaught. The protocol defines the teapot response. A correct answer can reward outside knowledge. [Debrief only](index.html#/debrief) · [RFC Editor · coffee pot protocol](https://www.rfc-editor.org/rfc/rfc2324)
