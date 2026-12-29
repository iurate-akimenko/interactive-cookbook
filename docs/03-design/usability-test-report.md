# Usability test report: low-fi prototype

**Date:** 2026-12-24 – 2026-12-29 · **Participants:** 1 external participant (`P1`), following 1 author pilot (`P0`, 2026-12-21) · **Format:** moderated think-aloud via chat on laptop browser · **Prototype:** Penpot (`01 Low-fi RU`, 16 RU + 6 EN wireframes, 39 RU + 10 EN click transitions, revised after `P0`)

**Related:** [usability test plan](usability-test-plan.md) · [moderator script](usability-test-script.md) · [requirements](../02-requirements/requirements.md) · [decision log](../02-requirements/decision-log.md)

## Summary

The revised low-fi prototype was tested with one fresh external participant (`P1`) across all 10 scripted tasks (T1–T10, including optional tasks T3, T7 and T10). **All 10 tasks succeeded without hints (`10/10 S`, 0 wrong taps, SEQ 6–7 across all tasks)**, confirming the major structural revisions introduced after the author's pilot (`P0`, decisions `D-22…D-31`). The session uncovered one major navigation gap — no visible back/clear control to exit ingredient search (`S02`) — plus several moderate feedback and wording issues (missing confirmation toasts after Undo and Import, an unclear «Choose file» button on `S15`, ambiguous «1 error» wording on `S16`, subtle active filters on `S04`, and a missing bilingual notice for the `RU | EN` switcher). Both `P0` and `P1` independently confirmed expecting Russian morphology matching in ingredient search (`RQ1`) and raised accidental-tap concerns about the bottom-corner FAB `+`, leading to decisions `D-32…D-36` and direct updates to requirements and the hi-fi prototype.

## Participants

| Code | Cooks | Saved recipes | Places | AI chats | Device |
| --- | --- | --- | --- | --- | --- |
| P1 | Almost every day | Multiple (exact count not stated) | Handwritten notes, screenshots, Instagram saved, Telegram saved, self-chat with a second account | Yes (info search, study discussions, image generation) | Laptop browser |

*Note: Author pilot `P0` (2026-12-21, Firefox desktop) was kept strictly separate from `P1` results per the test plan. `P0` caught major early flow issues (separation of `+` vs database backup, review-session flow, disabling scaling on unreviewed recipes, removing `⋮` overflow menu, search scope, and three-tier import resilience), which were resolved in `D-22…D-31` prior to testing with `P1`.*

## Results by task

| Task | P1 (Result / SEQ) | Key observation |
| --- | --- | --- |
| T1 Ingredients | S / 7 | Immediately tapped ingredient field; understood AND logic & autocomplete; **got stuck exiting S02** afterwards (no back/clear button) |
| T2 Filters | S / 6 | Understood selected categories & toggles; spontaneously described relevance-ranked order (both categories first, then either) |
| T3 Nothing found (opt.) | S / 6 | Initially drawn to larger «Сбросить фильтры» before noticing subtle active-filter bar and picking «Сбросить всё» |
| T4 Scaling | S / 7 | Tapped `×2` (1000 g), reset via `×1`, knew scaling resets on reopen; noticed unscaled split-usage numbers in flour `note` |
| T5 Needs review | S / 6 | Understood `!`, missing quantities & locked scaling; tried valid unlinked `Править`/`Оригинал`, then `✓ Проверено` → understood S08b prompt |
| T6 Delete + undo | S / 7 | Found top-right trash immediately; tapped `ОТМЕНИТЬ` but noted missing confirmation that the recipe returned; knew Trash in `☰` |
| T7 Bulk delete (opt.) | S / 7 | Immediately described long press to enter selection mode; understood `S11` counter, checkboxes & `Удалить (3)` |
| T8 Trash | S / 7 | Found `☰ → Корзина`; understood permanent deletion and that the autosave file is **overwritten** (not deleted) |
| T9 Add via AI | S / 6 | Retold all 3 AI steps; questioned `Выбрать файл` on `S15`; understood all 4 cards on `S16` but flagged «1 error» mismatch, card style inconsistency & missing post-import confirmation |
| T10 English UI (opt.) | S / 7 | Switched `☰ → EN` cleanly; suggested `To check` instead of `Review` and a bilingual note explaining that recipe text is not translated |

- **T1 (Ingredients):** `P1` tapped the ingredient bar on the first try and understood chips and autocomplete. When asked to return to the home list for T2, `P1` could not exit `S02` because there was no visible back arrow or clear button and needed mentor help. `P1` also noted that dark vs light stars on greyscale cards were ambiguous.
- **T2 (Filters):** `P1` opened `Категории` immediately, understood both toggles and pre-selected categories, and accurately expected recipes with both categories first followed by partial matches (`D-29`). SEQ 6 reflected the prototype returning to an unfiltered home list.
- **T3 (Nothing found):** `P1` saw the search query and active `Категории` chip, but did not notice which categories were active until spotting the small grey summary row; only then did `P1` choose `Сбросить всё` over the more prominent `Сбросить фильтры`.
- **T4 (Scaling):** Smooth completion (`×2` → 1000 g → `×1` reset; post-`P0` fix verified). `P1` flagged a data-modelling nuance: numbers inside an ingredient's `note` («2 в тесто, 2 для панировки») stayed unscaled while the main flour quantity doubled to 8 tbsp.
- **T5 (Needs review):** `P1` guessed `!` correctly before opening, spontaneously noticed that scaling was locked until review (`D-25`), and naturally tried `Оригинал` and `Править` (valid unlinked actions) before tapping `✓ Проверено`. On `S08b`, `P1` understood the unlocked scaling, filled quantities and «Review next?» prompt (SEQ 6 was explicitly attributed to the unlinked prototype buttons).
- **T6 (Delete + undo):** `P1` tapped the top-right trash icon immediately (validating removal of `⋮` in `D-26`) and tapped `ОТМЕНИТЬ`, but noted there was no visible confirmation that the recipe had been restored (independently confirming `P0`'s finding `D-28`).
- **T7 (Bulk delete):** `P1` immediately suggested long-pressing a recipe card (`AC-08.2`) and understood every control on `S11`.
- **T8 (Trash):** `P1` found Trash inside `☰`, tried `Восстановить` (valid unlinked), and read the Empty Trash dialog accurately — confirming the revised wording about overwriting the autosave file (`D-28`) worked as intended.
- **T9 (Add via AI):** `P1` navigated via `+` and retold all 3 AI steps accurately (minor suggestion: remind users to have a screenshot ready). On `S15`, `P1` questioned why `Выбрать файл` was present on the AI-paste screen. On `S16`, `P1` understood all four recipes (including the inline «Брауни 2» toggle from `D-31`), but pointed out that «1 error» in the top summary conflicted with Mannik's warning below, noted visual inconsistency between card styles, and felt unsure whether `Импортировать (2)` had succeeded due to a silent return to `S01`.
- **T10 (English UI):** `P1` switched language cleanly via `☰ → EN`, understood the UI labels, suggested `To check` instead of `Review`, and proposed an explicit bilingual message explaining that only the UI translates while recipes stay in their original language.

## Answers to the research questions

| # | Question | Answer | Evidence | Confidence |
| --- | --- | --- | --- | --- |
| RQ1 | Ingredient search, AND logic, and morphology ("курица" → "куриное филе") | **Yes** — AND logic is clear; morphology/stem matching via autocomplete is expected | `P1` (and `P0`): 2 of 2 confirmed AND and expected "куриное филе" to appear when searching "курица" | Medium (consistent across P0 & P1, small sample) |
| RQ2 | Filters and "Nothing found → Reset" path | **Mostly yes** — filters and relevance ranking are clear; active filters on `S04` need stronger visibility | `P1` passed T2 (SEQ 6) & T3 (SEQ 6), but hesitated on `S04` until noticing subtle active-filter bar | Medium |
| RQ3 | Scaling (×½…×3, scaled quantities, reset) | **Yes** — easiest and most liked feature | `P1` T4: S / SEQ 7; cited scaling as favourite feature | High |
| RQ4 | "Needs review" mark, reasons and "Reviewed" flow | **Yes** — mark, locked scaling and S08b stay-on-recipe prompt were all clear | `P1` T5: S / SEQ 6 (deduction only for unlinked buttons) | Medium-high |
| RQ5 | Deletion safety (Undo, Trash, permanent empty) | **Yes, with feedback fix** — Trash & permanent overwrite are clear, but Undo needs confirmation toast | `P1` T6/T7/T8: S / SEQ 7 across all three; flagged silent Undo | High |
| RQ6 | AI screenshot flow and import check | **Mostly yes** — 3 steps and inline duplicate toggle understood; S15 file button, S16 summary label & post-import toast need fixing | `P1` T9: S / SEQ 6; all 4 cards interpreted accurately | Medium |
| RQ7 | Attitude: move recipes here & phone-only storage | **Yes (for single-device cooks)** — would migrate recipes; multi-device users (phone + tablet) would miss sync | `P1` final Q4 («Да, перенесла бы») & Q5 (fine on one phone, would miss sync with a tablet) | Low (attitude, 1 participant) |

## Problems

Sorted by severity (scale 1–4 per [test plan](usability-test-plan.md#from-observations-to-decisions)).

| ID | Problem | Screens | Stories / AC | Participants | Severity | Recommendation | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UT-01 | **No visible exit / back control from ingredient search** — participant got stuck returning to `S01` (*"Неудобным было отсутствие способов покинуть поиск по ингредиентам"*) | S02 / H02 | US-03 | P1 | 3 | Replace `☰` with `←` during active ingredient search and add an explicit «Очистить» control | **Fix in hi-fi & requirements** (`D-33`) |
| UT-02 | **Missing confirmation toasts after key actions** — silent return to `S01` after `ОТМЕНИТЬ` and `Импортировать (2)` left user unsure (*"Нужно больше уведомлений об итогах действий пользователя"*) | S10→S01, S16→S01 | US-08, US-12, US-14 | P1 (Undo also P0) | 2 | Add brief confirmation toasts across actions: «Рецепт восстановлен», «Добавлено 2 рецепта (1 на проверку)», save/restore/copy confirmations | **Fix in requirements & hi-fi** (`D-34`) |
| UT-03 | **Import summary label «1 ошибка» clashes with Mannik warning** — both Mannik and Recipe 4 look like errors (*"нужно последний пункт назвать 'не загрузится'"*) | S16 / H16 | US-12, AC-12.3 | P1 | 2 | Rename summary tile from «с ошибкой» to «не загрузится» («won't import») and unify card styling | **Fix in hi-fi & requirements** (`D-35`) |
| UT-04 | **Unclear «Выбрать файл» button on AI-paste screen** — purpose unclear now that database load/save lives in `☰` | S15 / H15 | US-14, AC-12.1 | P1 | 2 | Remove «Choose file» from the AI-paste screen; keep text paste only (database `.json` load stays in `☰`) | **Fix in requirements; already removed in hi-fi** (`D-35`) |
| UT-05 | **Low visibility of active filters on «Nothing found»** — participant missed which categories were active and almost tapped «Сбросить фильтры» instead of «Сбросить всё» | S04 / H04 | US-01, US-04, AC-01.4 | P1 | 2 | Display removable active-filter chips (`Выпечка ×`, `Десерты ×`) clearly on `H04` | **Fix in hi-fi** (`D-35`) |
| UT-06 | **Language switch lacks bilingual scope note; «Review» wording feels soft** — user wanted an explicit notice in both languages that recipes stay untranslated, and suggested «To check» | S05, H05, H18, EN-S01 | US-18, AC-18.2 | P1 | 2 | Add bilingual notice under `RU \| EN` («Будет переведён только интерфейс, рецепты останутся без изменений / Only the interface will be translated; recipes stay as written»); rename `Review` → `To check` | **Fix in requirements & hi-fi** (`D-36`) |
| UT-07 | **Bottom-corner FAB `+` raises accidental-tap concern** (*"странное положение, боюсь, что буду задевать её часто"*) | S01 / H01 | US-01, US-14 | P1 | 2 | Move `+` to top-right app bar icon (adding is rarer than searching/cooking) | **Fixed in hi-fi & logged** (`D-32`) |
| UT-08 | **Numbers inside ingredient `note` do not scale at ×2** («2 в тесто, 2 для панировки» conflicts with scaled 8 tbsp) | S07 | US-06, conversion spec | P1 | 1 | Instruct conversion pipeline & AI prompt to keep split-usage amounts in `steps` rather than `ingredient.note` | **Update conversion spec & prompt** (`D-36`) |
| UT-09 | **Ambiguous greyscale favourite stars & small `★` in chip** (*"что отвечает за 'избранность' не совсем понятно"*) | S01, S02 | US-07 | P1 (also P0) | 1 | Resolved in hi-fi via amber fill (`#E59F1A`) vs muted outline (`#C2B6AB`); enlarge star icon in `Избранное` chip | **Fix in hi-fi** |
| UT-10 | **Minor copy cue on `S14`** — briefly mention having a screenshot ready | S14 / H14 | US-14 | P1 | 1 | Mention preparing a screenshot in the AI card subtitle/step 1 on `H14` | **Fix in hi-fi** |

## Open question: morphology in ingredient search

**Question (RQ1):** Should searching "курица" (chicken) also find "куриное филе" (chicken fillet)?

- **Evidence:** Both `P0` and `P1` answered **yes**. `P1` also clarified the expected interaction: *"так же как на этом экране с грибами — среди предлагаемых вариантов должен всплыть при вводе, дальше я уже выберу, что именно у меня есть."*
- **Decision (`D-33`):** Closed — **include in MVP**. Ingredient autocomplete and matching in `US-03` will support Russian stem/root normalisation (and a compact culinary synonym/root map, e.g. `куриц-`/`курин-`, `говяд-`, `свин-`, `яйц-`/`яич-`) so related cuts surface in suggestions and match when a base ingredient chip is added.

## Changes

- **Design (Hi-Fi prototype in Penpot, file `Hi-Fi`):**
  - `H01`: `+` moved from bottom-right FAB to top-right app bar (`D-32`); enlarged vector star in `Избранное` chip (`UT-09`).
  - `H02`: replaced `☰` with `←` back arrow and added `Очистить` action (`UT-01`, `D-33`).
  - `H04`: added prominent active-filter chips (`Выпечка ×`, `Десерты ×`) above the empty state (`UT-05`, `D-35`).
  - `H05` & `H18`: added bilingual scope notice below `RU | EN` (`UT-06`, `D-36`).
  - `H14` & `H14b`: added screenshot-ready cue (`UT-10`) and rule against split-usage numbers in `ingredient.note` (`UT-08`).
  - `H15`: text paste only (no «Choose file» button, `UT-04`).
  - `H16`: renamed `1 с ошибкой` → `1 не загрузится` (`UT-03`, `D-35`); unified card anatomy.
- **Requirements & specs:**
  - [requirements.md](../02-requirements/requirements.md): finalised to **v1.0**; updated `AC-03.2`–`AC-03.3` (stem matching + explicit back/clear exit), `AC-08.1` / `AC-08.5` / `AC-08.6` / `AC-12.3` / `AC-12.6` / `AC-14.1` (action-confirmation toasts, «won't import» wording, text-only AI paste), `AC-18.2` (bilingual language-scope notice & «To check» label); closed open questions on morphology and usability testing.
  - [decision-log.md](../02-requirements/decision-log.md): added `D-32` through `D-36`.
  - [recipe-conversion-spec.md](../02-requirements/recipe-conversion-spec.md): added guideline to place split-usage quantities in `steps` instead of `ingredient.note`.

## What worked well

Keep these intact in hi-fi and implementation:
- **Ingredient scaling (`×½…×3`, `H06`/`H07`):** clearest and most appreciated feature (SEQ 7).
- **Direct recipe header `[Delete] [★] [✎]` without `⋮`:** discovered immediately with zero hesitation.
- **Review workflow (`H08` → `H08b`):** locked scaling before verification, inline reasons, staying on the recipe after `✓ Проверено`, and «Review next?» session prompt all made immediate sense.
- **Relevance-ranked multi-category filtering (`D-29`):** matched the user's natural mental model verbatim.
- **Trash safety & inline duplicate toggle (`H12`/`H13`/`H16`):** long-press bulk selection, clear overwrite wording on Empty Trash, and per-card «Брауни 2» toggle all worked on the first try.

## Limitations

- **Sample size (1 external participant):** Originally 3–5 external sessions were planned. Because the app is a personal tool and the author's pilot (`P0`) already drove a major redesign (`D-22…D-31`), follow-up testing was intentionally scoped to one fresh external participant (`P1`). Findings are qualitative and cannot rule out rarer edge-case misunderstandings.
- **Device & format:** `P1` tested in a laptop browser via text-moderated chat rather than on an Android phone with screen/audio recording; real mobile touch ergonomics (especially thumb reach and scrolling) must still be verified on a physical phone during implementation.
- **Prototype constraints:** Fixed search/filter states, no real typing or long press, unlinked valid buttons (`Править`, `Оригинал`, `Восстановить`), and a minor EN flow mapping artefact (`Абрикосовый пирог` → `Сырники` on `EN-S06`).
- **Moderator & assistance:** Conducted with an AI assistant as text moderator while the author assisted with Penpot flow switching and exiting `S02` after `P1` got stuck.
