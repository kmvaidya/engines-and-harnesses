# Reading the scoreboard

Kay’s talk for engineers who use GitHub Copilot, 3 December 2026. Open [the deck](index.html). It follows seven questions, in order: what a benchmark is, how many there are, where to look up scores, how to read one, whether to trust it, why we built our own, and what to do. A cost game is played at the start and again near the end, and a Kahoot closes the session.

Use Right to continue, Down for optional depth, Esc for the map and S for speaker notes. Each benchmark slide and each scoreboard slide builds one line per key press and ends on **What to watch for**. On a guess, the next key press reveals the number. Stop at **You were just benchmarked**; the column after it is reference material.

The deck uses the repo’s Reveal, fonts and shared slide theme. No installation or build. The chart and [phone game](play/index.html) run offline once loaded. The playable ARC task opens from a link card. External boards and Kahoot need internet access. The QR contains [the requested public game URL](https://kmvaidya.github.io/engines-and-harnesses/benchmarks/play/). New local files need to be published by the repository owner before that URL can serve this version.

## Run of show

Minutes are presenter budgets for a 45-minute slot, including phone play, clicking through to live sites and the demo.

| Part | Min | Slides | What happens in the room |
|---|---:|---|---|
| [Open and game round 1](index.html#/picker) | 5 | Title, the picker question, QR, three job slides | Ask which they would pick. Everyone joins on a phone. Read each job from its slide; phones show a green CLEARED THE BAR or a red FAILED, the cost and the pick. One chocolate per job. |
| [1 · What is a benchmark?](index.html#/part-1) | 8 | Seven benchmarks, one slide each, then “the same three parts” | About a minute each: who made it, one real task, how it is graded, the link, what to watch for. Vending-Bench carries guess 1. Play the ARC game for thirty seconds. |
| [2 · How many are there?](index.html#/part-2) | 1 | The map of 22 | Point at the coding row and the Flawed tags. |
| [3 · Where do I look up scores?](index.html#/part-3) | 7 | Five sites, one slide each, then “who is first?” | Click the screenshot to open each site, show it, come back and reveal who runs it, what it is good for and what to watch for. |
| [4 · How do I read a score?](index.html#/part-4) | 5 | Guess 2, four things that change a score, the cost chart, Auto and Fusion | The chart is the lesson that wins round 2. |
| [5 · Can I trust it?](index.html#/part-5) | 2 | Five ways a score can mislead, guess 3 | A summary of concerns already shown, then the last guess. |
| [6 · Why did we build our own?](index.html#/part-6) | 6 | Why, the demo cue, start with 20 tasks | Four minutes in the other browser tab. |
| [7 · So what do I do?](index.html#/part-7) | 6 | Five steps, round 2 code, three job slides, three answers, the opening question answered | One chocolate per job again. |
| [Kahoot and debrief](index.html#/kahoot) | 6–8 | Kahoot, “You were just benchmarked” | Ten questions take about eight minutes. Play eight if the clock is tight. |
| **Total** | **46–48** | 48 main-path slides | |

That is slightly over 45 minutes. Cut in this order: play eight Kahoot questions; skip GDPval and ARC-AGI-3 in Part 1; show three sites in Part 3 (Artificial Analysis, Arena, GitHub) and name the other two; skip the Auto and Fusion slide.

## Before the room

- Open the deck at projector size and check speaker view. The [primer](PRIMER.md) is for study and the [local answer sheet](presenter-sheet.local.md) is for the lectern. Keep the latter off the projector.
- From the repo root, `python -B -m http.server 8000` serves all decks. Visit `http://localhost:8000/benchmarks/` on the laptop. If the public QR is unavailable, give phones the same path using the laptop’s LAN address on shared Wi-Fi. Confirm reachability on the venue network. For an offline room, open the game locally on a laptop and take team picks.
- Use a fresh browser profile for rehearsal. Use one browser per player throughout the real game. A locked decision is stored locally and survives reload. Round two requires completion of the first round. On the final screen players can reopen round-one receipts.
- Import [kahoot-benchmarks.xlsx](kahoot-benchmarks.xlsx) with Add → Import spreadsheet in Kahoot’s creator. Select standard timed scoring, host a classic individual quiz and show its PIN. Check that all ten imported. [Host key and offline fallback](kahoot-questions.md) · [Kahoot import guide](https://support.kahoot.com/hc/en-us/articles/115002812547-How-to-import-questions-from-a-spreadsheet-to-your-kahoot)
- Have Kay’s own running benchmark open in a second browser tab. The demo slide cues the switch. Budget four minutes on either path.
- Bring **three chocolates for round one, three for the guesses and three for round two**. The guesses are on the Vending-Bench slide, at the start of Part 4 and at the end of Part 5. Give the rest of the bag to the Kahoot winner. Use lowest clearing spend per scenario, shortest decision time on a tie, then a draw. Give one chocolate to the nearest guess. A missed bar never wins for being cheap.

## Files and freshness

- [Chart and datasets](js/charts.js) and [phone page](play/index.html) use the same 99 playable model-and-effort rows from the [reviewer’s 3 December transcription of GitHub’s Copilot Models view](../research/round7-github-copilot-benchmarks.md). The phone embeds a lightly encoded copy so it works without the deck. When refreshing, change both and rerun the audit.
- [Verification](../research/round7-verification.md) records the primary URL, on-page date, date read, units and verdict. Use it over the survey. Costs have the shortest shelf life. Recheck evidence for the exact model, effort, harness, task window and revision before carrying a result forward.
- Reopen the AA Copilot filter and index methodology, GitHub’s plan/effort docs, the Terminal-Bench table and the dated Arena and Vals summaries. Verify the actual task link, QR destination and Kahoot import before the event.
- The [presenter sheet](presenter-sheet.local.md) is intentionally local and ignored by Git. Do not publish it with a static copy of the folder.

## Decisions made for this edition

- The game uses GitHub’s Copilot harness on DeepSWE 1.1, Terminal-Bench 4.0 and Terminal-Bench-Science 0.1. The bars are 65%, 60% and 50% respectively. Each scenario scales the published dollars per attempted task to 100 tasks. GitHub publishes no elapsed-time column in this view. The separate Datacurve example pairs score with measured run time.
- The [presenter sheet](presenter-sheet.local.md) lists every pick that clears each bar, ordered by bill. Prices and differences refer to the captured rows. Epoch rates the first two editions Flawed. Close point estimates need paired evidence.
- The horizontal path has 48 slides plus an untimed appendix, organised as seven questions. Concerns about each benchmark and each scoreboard site sit on that item’s own slide under “What to watch for”. Depth slides sit below the main path.
- Scoreboard screenshots in [img/](img/) were taken on 3 December 2026 and link to the live pages.
- The populated quiz keeps Kahoot’s official import template, including the instructions, illustration and formatting. All questions meet its stricter 95/60 character limits.

## Repeat the checks

The dependency-free [browser check](check.cjs) uses Node with built-in WebSocket support and a Chromium browser with a local debugging port. Run `node benchmarks/check.cjs <port>` from the repo root. It creates a fresh browser context, opens the local HTML files, checks slide fit, fragments and chart controls and exercises the phone menus, unlock, reloads, comparisons and totals against the Markdown evidence. It leaves the presenter’s browser data alone.

The local browser checks do not verify a published Pages deployment, venue Wi-Fi or a signed-in Kahoot import. The source workbook remains beside the populated copy for comparison.

### Checked on 3 December 2026

At 1280×720, Chromium fitted all 73 slides, including 48 on the main path. Every benchmark and scoreboard slide built one line per key press and ended on “What to watch for”. The three guess reveals, benchmark selector and draggable spending limit worked. At 390×844 the phone passed 222 receipt checks across both rounds, covering all 99 playable combinations. Receipts showed CLEARED THE BAR or FAILED and the player’s pick. Reloads retained locked picks, invalid codes were rejected and the two rounds compared correctly. The workbook matched the host key on all ten questions, forty answers, keys and timers. The longest question was 95 characters and the longest answer 53. Only the populated worksheet differed from the official template. The QR image decoded to the requested public game URL. The presenter tables matched the reviewer’s rows for all 25, four and eight clearing picks respectively.
