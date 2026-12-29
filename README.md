# Cook Note

A personal offline-first recipe book PWA for Android — styled as a dark-cover notebook with warm paper pages (and a playful nod to *Death Note*) — that keeps your data on your phone and lets an AI model do the typing.

> **Portfolio project.** Built end to end by a QA engineer to show the full product cycle — user research, requirements, design, development and testing — with every requirement traceable from a research finding to an automated test.

<!-- Badges: uncomment once the CI workflow exists -->
<!-- ![CI](https://github.com/iurate-akimenko/interactive-cookbook/actions/workflows/ci.yml/badge.svg) -->

**Live demo:** _coming soon (GitHub Pages)_ · **Test report:** _coming soon (Allure on GitHub Pages)_

## The problem

People save recipes everywhere — screenshots, bookmarks, saved posts, notes, messages to themselves — and then can't find them. In a survey run for this project, 5 of 6 respondents told the same story: they looked for a saved recipe, couldn't find it, and cooked from a new one found online. The collection grows but isn't used.

The project started from a real case: about 1,150 screenshots of recipes, recognised into 826 recipe records that needed a home and a serious clean-up.

## What it does (MVP)

- **Find recipes fast** — by title, or by several ingredients you have at home at once; filter by category, favourites and "needs review".
- **Clean up the collection** — delete in bulk, restore from the trash, review recipes flagged during recognition.
- **Add recipes without typing** — copy a ready-made prompt, give it and a screenshot to any AI model, paste the JSON back. Import validates every recipe and explains errors in plain words.
- **Cook comfortably** — scale ingredients with sensible rounding (no "1.5 eggs"), keep a personal note on each recipe.
- **Never lose data** — works offline; autosaves the whole book to a file on the phone (Chrome); export and import for backups.
- **Russian and English UI.**

## How the project was built

```mermaid
flowchart LR
    R["1. Research<br/>survey, hypotheses,<br/>personas"] --> Q["2. Requirements<br/>user stories, AC,<br/>decision log"]
    Q --> D["3. Design<br/>Penpot prototype,<br/>usability test"]
    D --> B["4. Development<br/>PWA, data conversion"]
    B --> T["5. Testing<br/>test plan, test cases,<br/>autotests, CI"]
    T -. findings .-> Q

    classDef done fill:#d4edda,stroke:#28a745,color:#000
    classDef todo fill:#f1f3f5,stroke:#adb5bd,color:#000
    class R,Q,D done
    class B,T todo
```

The project follows a design thinking process. Ideas formed before the research were treated as hypotheses: the survey confirmed most of them, changed some requirements and led to three ideas being rejected. Rejected ideas and their reasons are kept in the decision log.

## Documentation

| Stage | Document | Status |
| --- | --- | --- |
| Research | [Research plan and hypotheses](docs/01-research/research-plan.md) | Done |
| | [Survey](docs/01-research/survey.md) | Done |
| | [Interview guide](docs/01-research/interview-guide.md) | Done |
| | [Survey results: hypotheses, personas, POV, impact on requirements](docs/01-research/survey-results.md) | Done |
| Requirements | [Requirements: 18 user stories with acceptance criteria, data model, NFRs, traceability](docs/02-requirements/requirements.md) | Done (v1.0) |
| | [Decision log](docs/02-requirements/decision-log.md) | Ongoing (`D-01…D-37`) |
| | [Initial data conversion spec](docs/02-requirements/recipe-conversion-spec.md) | Done |
| Data | [Demo recipe set: 30 cleaned recipes with sources](data/demo/README.md) | Done |
| Design | Penpot prototypes: low-fi wireframes (16 RU + 6 EN) & hi-fi prototype (20 screens + design system) | Done |
| | [Usability test plan](docs/03-design/usability-test-plan.md), [moderator script and task cards](docs/03-design/usability-test-script.md), [notes and report templates](docs/03-design/usability-test-templates.md) | Done |
| | [Usability test report](docs/03-design/usability-test-report.md) | Done |
| Testing | Test strategy, checklists, test cases, traceability matrix, bug reports (GitHub Issues), test summary report | Planned |

## Tech stack

| Area | Choice |
| --- | --- |
| App | Progressive web app, IndexedDB, Service Worker, File System Access API |
| Target | Android — Chrome (primary), Firefox |
| Data | One JSON Schema for the app, import/export, the AI prompt and the conversion pipeline |
| Initial data | Python pipeline: deterministic parsing + AI structuring + independent quality checks |
| Tests | Python: pytest, Playwright (Chromium and Firefox, mobile emulation), Allure |
| CI/CD | GitHub Actions, GitHub Pages |
| Design | Penpot |

## Testing approach

_To be expanded in the test strategy._

- **Traceability:** research finding → user story → acceptance criterion (`AC-xx.x`) → test case → automated test.
- **UI e2e tests** with Playwright in Chromium and Firefox on mobile viewports.
- **Data tests:** schema validation, import edge cases, export → wipe → import round trip, scaling and rounding rules.
- **Things that can't be automated directly** — the system file picker, real Android storage behaviour — are covered by test doubles in CI and manual checks on a real device.
- **Conversion pipeline tests** with a golden set of real recipes.

## How AI was used

AI tools were used openly, as part of the workflow:

- **Claude** helped structure the research, draft documents and the conversion spec.
- **Claude Code** recognised the screenshots and assembled the initial text collection ([OCR scripts](tools/ocr/README.md)): it wrote the scripts, reviewed unclear boundaries between recipes and gave titles to about 400 recipes that had none. It also writes the application code and test scaffolding from these requirements.

Product decisions, the research, verification of AI output and all testing are the author's. Where AI output needed correcting, it was corrected and, where relevant, logged. The limitations of the research (small sample, survey format) are stated in the [results](docs/01-research/survey-results.md#limitations).

## Running locally

_Coming with the first release._

## Author

Iurate Akimenko · [GitHub](https://github.com/iurate-akimenko) · [LinkedIn](https://www.linkedin.com/in/iurate-akimenko)

## License

Code and documentation: [MIT](LICENSE). Recipe texts in the demo set belong to their authors, see [data/demo](data/demo/README.md).

