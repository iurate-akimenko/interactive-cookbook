# Usability test plan: low-fi prototype

**Status:** completed (P0 pilot + P1 external verification) · December 2026
**Related:** [usability test report](usability-test-report.md) · [moderator script and task cards](usability-test-script.md) · [notes and report templates](usability-test-templates.md) · [requirements](../02-requirements/requirements.md) · [survey results](../01-research/survey-results.md)

## Why this test

The requirements are a draft until real people try the product: the requirements document says they are finalised after this test. The survey showed *what* people need. This test checks whether the planned screens *let them do it* without help, before any code is written and while changes are still cheap.

## Research questions

| # | Question | Stories | Source |
| --- | --- | --- | --- |
| RQ1 | Can people find recipes by the ingredients they have at home? Do they understand that a recipe must contain *all* the ingredients entered? Do they expect "курица" (chicken) to also find "куриное филе" (chicken fillet)? | US-03 | H4, open question "Morphology in ingredient search" |
| RQ2 | Are the filters and the "Nothing found → Reset" path found and understood? | US-01, US-04 | H1 |
| RQ3 | Is scaling clear: the ×½…×3 multiplier, the scaled quantities, returning to the original? | US-06 | H5 |
| RQ4 | Do people understand the "Needs review" mark, its reasons and the "Reviewed" button? | US-09 | H2, finding "incomplete recipes" |
| RQ5 | Do people feel safe deleting: do they notice "Undo", find the trash, understand that emptying it is permanent? | US-08 | H2 |
| RQ6 | Can people follow "Recognise from a screenshot" without help, and do they understand the import check (new / already in the book / error)? | US-14, US-12 | H3, H7 |
| RQ7 | Would they move their own recipes into such a book? What is missing? | — | H3, H8 (attitude only, weak evidence) |

## What is tested

- **Prototype:** Penpot, page "01 Low-fi RU": 16 grey wireframes of an Android phone screen (360×800) linked by 39 click transitions (including `☰ → EN` to English UI), starting at S01 "Recipe list" (`RU · Старт (S01 Список)`), plus moderator jump flows for T3 (`RU · T3 (S04 Ничего не найдено)`) and T4/T6 (`RU · T4/T6 (S06 Рецепт)`). The 6 English screens (section 5) are tested via optional task T10.
- **Language:** Russian, the participants' language.
- **Data:** recipes from the [demo set](../../data/demo/README.md), so the content looks real.

### Prototype limitations and how the script handles them

| Limitation | Effect | Handling |
| --- | --- | --- |
| Text can't be typed | Search fields can't be filled in | S02 already shows chips "курица" and "сметана" and the typed letters "гри". The participant taps the field, and the moderator says: "Imagine you have typed these" |
| No long press | Bulk selection mode can't be discovered by gesture | T7 first asks *where* the participant would do it (the answer is the data), then the moderator taps the "Брауни" card to open selection mode |
| Only scripted paths are linked | Tapping elsewhere does nothing. Penpot then flashes the clickable areas, which acts as a hint | Before starting, say that not everything is clickable. Note where people tapped first. Hotspot hints count as "with a hint", except when the participant taps a valid unlinked action (`Править` / `Оригинал` on S08, `Восстановить` on S12, `Копировать` / `Посмотреть` on S14) |
| Some screens are fixed states | S03 already has "Выпечка" and "Десерты" pre-selected, and "Показать 64" returns to the unfiltered S01; S04 already contains the query "пахлава" with 2 categories selected; S10 says «Сырники» in trash after any deletion; S15/S16 show 4 imported recipes | On S03 the moderator says to imagine the two categories were just chosen, and ends T2 on "Показать 64"; T3 and T6 start from fixed states; T7's mismatch is noted as a prototype artefact; in T9 the moderator frames the pasted reply as several screenshots |
| Wireframe look | People comment on looks ("it's grey") | Say upfront that it is a sketch and design comes later; ignore remarks about colour |

## Participants

**Number:** 1 external participant (**P1**), following the author's pilot (**P0**).

Originally 3–5 participants were planned (classic small-sample qualitative testing). Because this app is primarily a personal tool for the author and the pilot (`P0`) already uncovered the major structural issues (leading to decisions `D-22…D-31` and a full prototype revision), the follow-up test is intentionally scoped to **1 fresh external participant** to verify the revised flows with an unbiased pair of eyes without stalling the project. This scope trade-off is stated openly as a limitation in the test report, matching the approach taken in [survey-results.md](../01-research/survey-results.md#limitations).

**Who (screener):**

| Criterion | Required |
| --- | --- |
| Cooks at least several times a week | Yes — close to the target Collector persona |
| Keeps saved recipes in at least 2 places (screenshots, saved posts, notes, bookmarks, chats) | Preferably |
| Has an Android phone | No (the prototype opens in any browser); record it |
| Has used an AI chat model (ChatGPT, Claude, Gemini…) | No; record it — it matters for T9 |
| Has seen the prototype or discussed the app's design | Excludes |

The participant is coded **P1** (the pilot is **P0**). Codes are not linked to survey codes in published documents.

## Format

- **Moderated, one participant at a time,** 35–45 minutes: introduction 5, tasks 25–30, final questions 5–10.
- **Think-aloud:** the participant comments on what they see, expect and do.
- **In person or by video call.** Best: the participant opens the prototype link on their own phone (Penpot view mode) and shares the screen, or the moderator watches over their shoulder. Fallback: a laptop with screen sharing, the participant clicks.
- **Recording:** screen and audio, only with consent. Without consent — notes only.
- **Roles:** the moderator leads the session. A note-taker is optional; if there is none, the moderator takes short notes and fills in the template from the recording right after the session.

## Tasks

The full wording to read to participants is in the [script](usability-test-script.md). Expected paths use screen IDs from the prototype.

| # | Task (short) | Start | Expected path | Success criterion | RQ |
| --- | --- | --- | --- | --- | --- |
| T1 | Find what you can cook from chicken and sour cream | S01 | Ingredient field → S02 | Taps the ingredient field (not the title search) and explains that the results contain both ingredients | RQ1 |
| T2 | Show only baking and desserts | S01 | "Категории" → S03 (pre-selected) → "Показать 64" | Opens the filter, understands the two selected categories, taps "Показать 64" (note whether they expect full matches first / AND / OR) | RQ2 |
| T3 | Nothing found — get back to all recipes | S04 | "Сбросить фильтры" or "Сбросить всё" → S01 | Resets without going through the filter sheet again | RQ2 |
| T4 | Twice as many guests: how much cottage cheese? | S06 | "×2" → S07, reads 1000 g; then "Сбросить" or "×1" → S06 | Names 1000 g and returns to the original amounts | RQ3 |
| T5 | What does the "!" mark mean? Deal with the "Манник" recipe | S01 | "Манник" card → S08 → reads the reason → "✓ Проверено" → S08b | Explains the mark and the reason in their own words, marks it reviewed, understands staying on the recipe and the "Review next?" prompt | RQ4 |
| T6 | Delete this recipe… now get it back | S06 | Trash icon → S10 → "ОТМЕНИТЬ" → S01 | Deletes and uses "Undo" within the snackbar | RQ5 |
| T7 | Delete several recipes at once | S01 | (says where) → moderator opens S11 → "Удалить (3)" → S10 | Understands the selection screen and the count on the button | RQ5 |
| T8 | A recipe deleted days ago — find it; then empty the trash | S01 | "☰" → S05 → "Корзина" → S12 → "Восстановить"; "Очистить корзину" → S13 | Finds the trash and the restore action; explains what the dialog warns about | RQ5 |
| T9 | Add a recipe from a screenshot with an AI model | S01 | "+" → S14 → explains 3 steps → "Вставить результат" → S15 → "Проверить" → S16 → "Импортировать (2)" | Retells the 3 steps; explains which recipes will be added (Хинкали, Манник for review), how the inline duplicate toggle for Брауни works, and why Recipe 4 won't | RQ6 |
| T10 | Switch UI to English *(optional)* | S01 | "☰" → S05 → "EN" → EN-S01 → "Абрикосовый пирог" → EN-S06 | Switches UI language cleanly; understands English UI labels while recipe text stays Russian (AC-18.2) | — |

If time runs short, skip T3, T7 and T10 (marked optional in the script). Task order is fixed: early tasks are simpler, and T5 and T6 rely on screens seen earlier.

## What is measured

| Measure | How | Scale |
| --- | --- | --- |
| Task success | Observed | **S** — success without help · **H** — with a hint (moderator hint or Penpot hotspot flash) · **F** — failed or gave up |
| Path deviations | Number of wrong taps and returns; first tap recorded separately | Count |
| Ease | After each task: "Насколько легко или трудно было это сделать?" | SEQ, 1 (very difficult) – 7 (very easy) |
| Comprehension | Follow-up question in T1, T4, T5, T8, T9 | Correct / partly / wrong |
| Quotes | Verbatim, especially surprise, doubt, "I expected…" | — |
| Time on task | From the recording, for reference only | Seconds; not compared between participants (think-aloud slows people down) |

With a single external participant (`P1`), results are reported qualitatively (observations, quotes and per-task outcomes), not as statistics.

## From observations to decisions

Each problem gets an ID (UT-01…), the screens and stories it affects, the participants who hit it, and a severity:

| Severity | Meaning |
| --- | --- |
| 4 — critical | Task failed; the participant could not continue or lost data in their own understanding |
| 3 — major | Task completed only with a hint, or with a wrong belief (e.g. thinks deletion is permanent) |
| 2 — minor | Hesitation, a wrong tap with quick recovery |
| 1 — cosmetic | Wording or layout remark without effect on the task |

**Decision rules:**

- Severity 3–4 in `P1` → fix in the design before hi-fi.
- Severity 1–2 → weigh against the personal/MVP scope and fix if cheap.
- A problem that changes a story or an acceptance criterion → update [requirements.md](../02-requirements/requirements.md) and log the reason in the [decision log](../02-requirements/decision-log.md).
- RQ1 also closes the open question on morphology in ingredient search: `P0` already strongly expected "курица" to find "куриное филе"; if `P1` agrees (or both confirm), stem matching or synonyms move into the MVP.
- Wishes for new features are recorded but don't enter the MVP automatically; they are weighed against the MVP scope like the survey wishes were.

## Ethics and data

- Verbal consent before the session: what is recorded, why, that the prototype is being tested and not the person, and that they can stop at any time.
- Recordings and raw notes stay with the author and are not published, like the raw survey answers. Published: the test report with findings, problems and short translated quotes signed `P1` (plus a transparent summary of what `P0` caught beforehand).
- Recordings are deleted after the report is finished.

## Preparation checklist

- [ ] Rename the Penpot file (currently "New File 2") and make a view-only share link to the prototype.
- [ ] Open the link on a phone, test switching between the RU flows, and check every transition used in T1–T9 (including that browser chrome doesn't cut off the bottom "Манник" card on S01).
- [x] Pilot session with P0 (author dry-run, December 2026): caught flow-switching snag, unlinked `×1`, T4 follow-up wording, T2 wording, and product issues D-22…D-28; prototype and docs updated; P0 kept separate from P1.
- [ ] Re-create or refresh the Penpot view-only share link after updating flows, and verify jumping to `S04` and `S06` works smoothly on a phone.
- [x] Prepare the task cards from the script (ready to copy-paste in chat or read aloud).
- [x] Prepare the `P1` notes sheet from the templates.
- [x] Run 1 external verification session (`P1`) on the updated prototype (completed 2026-12-29; see [usability-test-report.md](usability-test-report.md)).

## Deliverables

- `usability-test-report.md`: results, problems, decisions (structure in the [templates](usability-test-templates.md)).
- Updated requirements and decision log.
- Updated low-fi screens, then hi-fi.
