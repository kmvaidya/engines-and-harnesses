# Reading the scoreboard

Kay’s talk for engineers who use GitHub Copilot, 3 December 2026. Open [the deck](index.html). The main path moves horizontally from the model picker through the game, the live demo and the Kahoot debrief. Use Right to continue, Down for optional depth, Esc for the map and S for speaker notes. On a guess, advance once to reveal the answer. Stop at **You were just benchmarked**; the next column is reference material.

The deck uses the repo’s Reveal, fonts and shared slide theme. No installation or build. The chart and [phone game](play/index.html) run offline once loaded. The playable ARC task opens from a link card. External boards and Kahoot need internet access. The QR contains [the requested public game URL](https://kmvaidya.github.io/engines-and-harnesses/benchmarks/play/). New local files need to be published by the repository owner before that URL can serve this version.

## Run of show

Minutes are presenter budgets, including responses, phone play and switches. Use the full path with **no more than one** short depth stop inside its section’s budget. On the short path keep every game, the demo, all ten quiz questions and the debrief. Use the linked slide IDs to skip intervening exposition.

| Section | 35 min | 45 min | What happens in the room |
|---|---:|---:|---|
| [Picker and round one](index.html#/picker) | 3 | 4 | Choose named, Auto or Fusion. Join and lock three blind picks. |
| [Effort guess and graders](index.html#/guess-effort) | 2 | 3 | Take a guess, reveal low effort, then show why a patch with passing tests failed review. |
| [Field map and vending guess](index.html#/field) | 2 | 3 | Locate the software suites, then guess the simulated balance. |
| [Who leads](index.html#/leaders) | 1 | 2 | Compare the voters, sessions and tasks behind the headlines. |
| [Reading a row](index.html#/read-row) | 2 | 2 | Compare effort and harness, then ask which interval would support a decision. |
| [The front](index.html#/front) | 3 | 4 | Change the budget and benchmark. The time example is in depth below the chart. |
| [Routing](index.html#/route) | 2 | 2 | Distinguish choosing, escalating and reviewing. |
| [Trust and retrieved-fix guess](index.html#/trust) | 2 | 3 | Separate grader failures from answer retrieval. Take the third guess. |
| [Our benchmark](index.html#/local-why) | 1 | 1 | Name a failure our own grader should detect. |
| [Live demo](index.html#/demo) | 4 | 4 | Switch to Kay’s own running benchmark in the other browser tab, then return to the deck. |
| [Picker checklist](index.html#/habits) | 1 | 2 | Start with AA and Arena Agent, then check GitHub’s own picker results. Set the bar before comparing prices. |
| [Round two and the picker answer](index.html#/unlock) | 5 | 6 | Lock three picks, reveal three invoices, award prizes and return to the failing build. |
| [Kahoot and debrief](index.html#/kahoot) | 7 | 9 | Run all ten questions. Use the podium to discuss what the game measured. |
| **Total** | **35** | **45** | |

## Before the room

- Open the deck at projector size and check speaker view. The [primer](PRIMER.md) is for study and the [local answer sheet](presenter-sheet.local.md) is for the lectern. Keep the latter off the projector.
- From the repo root, `python -B -m http.server 8000` serves all decks. Visit `http://localhost:8000/benchmarks/` on the laptop. If the public QR is unavailable, give phones the same path using the laptop’s LAN address on shared Wi-Fi. Confirm reachability on the venue network. For an offline room, open the game locally on a laptop and take team picks.
- Use a fresh browser profile for rehearsal. Use one browser per player throughout the real game. A locked decision is stored locally and survives reload. Round two requires completion of the first round. On the final screen players can reopen round-one receipts.
- Import [kahoot-benchmarks.xlsx](kahoot-benchmarks.xlsx) with Add → Import spreadsheet in Kahoot’s creator. Select standard timed scoring, host a classic individual quiz and show its PIN. Check that all ten imported. [Host key and offline fallback](kahoot-questions.md) · [Kahoot import guide](https://support.kahoot.com/hc/en-us/articles/115002812547-How-to-import-questions-from-a-spreadsheet-to-your-kahoot)
- Have Kay’s own running benchmark open in a second browser tab. The demo slide cues the switch. Budget four minutes on either path.
- Bring **three chocolates for round one, three for the guesses and three for round two**. Give the rest of the bag to the Kahoot winner. Use lowest clearing spend per scenario, shortest decision time on a tie, then a draw. Give one chocolate to the nearest guess. A missed bar never wins for being cheap.

## Files and freshness

- [Chart and datasets](js/charts.js) and [phone page](play/index.html) use the same 99 playable model-and-effort rows from the [reviewer’s 3 December transcription of GitHub’s Copilot Models view](../research/round7-github-copilot-benchmarks.md). The phone embeds a lightly encoded copy so it works without the deck. When refreshing, change both and rerun the audit.
- [Verification](../research/round7-verification.md) records the primary URL, on-page date, date read, units and verdict. Use it over the survey. Costs have the shortest shelf life. Recheck evidence for the exact model, effort, harness, task window and revision before carrying a result forward.
- Reopen the AA Copilot filter and index methodology, GitHub’s plan/effort docs, the Terminal-Bench table and the dated Arena and Vals summaries. Verify the actual task link, QR destination and Kahoot import before the event.
- The [presenter sheet](presenter-sheet.local.md) is intentionally local and ignored by Git. Do not publish it with a static copy of the folder.

## Decisions made for this edition

- The game uses GitHub’s Copilot harness on DeepSWE 1.1, Terminal-Bench 4.0 and Terminal-Bench-Science 0.1. The bars are 65%, 60% and 50% respectively. Each scenario scales the published dollars per attempted task to 100 tasks. GitHub publishes no elapsed-time column in this view. The separate Datacurve example pairs score with measured run time.
- The [presenter sheet](presenter-sheet.local.md) lists every pick that clears each bar, ordered by bill. Prices and differences refer to the captured rows. Epoch rates the first two editions Flawed. Close point estimates need paired evidence.
- The horizontal path has 22 timed slides plus an untimed appendix. The host can open depth slides within the same time budget. Both paths include two blind game rounds, three guesses and the full Kahoot.
- The populated quiz keeps Kahoot’s official import template, including the instructions, illustration and formatting. All questions meet its stricter 95/60 character limits.

## Repeat the checks

The dependency-free [browser check](check.cjs) uses Node with built-in WebSocket support and a Chromium browser with a local debugging port. Run `node benchmarks/check.cjs <port>` from the repo root. It creates a fresh browser context, opens the local HTML files, checks slide fit, fragments and chart controls and exercises the phone menus, unlock, reloads, comparisons and totals against the Markdown evidence. It leaves the presenter’s browser data alone.

The local browser checks do not verify a published Pages deployment, venue Wi-Fi or a signed-in Kahoot import. The source workbook remains beside the populated copy for comparison.

### Checked on 3 December 2026

At 1280×720, Chromium fitted all 51 slides, including 22 timed horizontal stops. The three guess fragments, benchmark selector and draggable spending limit worked. At 390×844 the phone passed 222 receipt checks across both rounds, covering all 99 playable combinations. Reloads retained locked picks, invalid codes were rejected and the two rounds compared correctly. The workbook matched the host key on all ten questions, forty answers, keys and timers. The longest question was 95 characters and the longest answer 53. Only the populated worksheet differed from the official template. The QR image decoded to the requested public game URL. The presenter tables matched the reviewer’s rows for all 25, four and eight clearing picks respectively.
