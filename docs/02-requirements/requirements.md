# Requirements: Cook Note (Interactive Cookbook)

**Version:** 1.0 · December 2026 · **Status:** finalised after the prototype usability test ([usability-test-report.md](../03-design/usability-test-report.md))

## Product overview

Interactive Cookbook is a progressive web app (PWA) for Android that stores recipes on the phone and works offline. Its main job is to make your own saved recipe faster to find than a new one in a search engine. The requirements are based on research: a survey of 6 respondents, December 2026 ([../01-research/survey-results.md](../01-research/survey-results.md)).

**Target user — the Collector.** Cooks often (almost every day or several times a week) and has been saving recipes in 3–6 places for years; there are 50 to hundreds of them, and a minority has been cooked. Needs to find a recipe quickly by name or ingredients, clear the backlog and separate proven recipes.

**Problem statement.** Saved recipes get lost, and finding a new recipe online is easier than finding your own: the collection grows but isn't used.

**Key principles:**

- **Data stays with the user.** No accounts and no server; the book lives in the phone's browser and is mirrored to a file on the phone.
- **Offline.** After the first load every feature works without a network, except adding recipes through an AI model.
- **Lose nothing.** Deletion goes through a trash; the original text of a recognised recipe is kept next to its structured version.
- **The AI model is an external helper.** The app does not call an AI model itself: the user copies a ready-made prompt, gets JSON in a chat with the model and pastes it into the book.

**Technical decisions:**

| Area | Decision |
| --- | --- |
| Platform | PWA, installable to the home screen |
| Devices | Android; primary browser Chrome, Firefox supported (without file autosave) |
| Storage | IndexedDB in the browser + autosave to a file via the File System Access API (Chrome) |
| UI language | Russian and English |
| Initial data | 826 recipe records converted from text per [recipe-conversion-spec.md](recipe-conversion-spec.md) |
| Automated tests | Python: pytest + Playwright (UI in Chromium and Firefox with mobile emulation), schema and conversion pipeline checks |
| CI | GitHub Actions, deployment to GitHub Pages |

Requirement IDs (US — user stories, AC — acceptance criteria, NFR — non-functional requirements) are referenced from test cases for traceability.

## MVP scope

The MVP covers search, cleaning up the collection, moving recipes in via an AI model, and data safety. Anything that needs a server or noticeably increases the amount of data on the phone is out of scope.

**In the MVP:**

- recipe list; search by title and by several ingredients at once; filters by category, favourites and the "Needs review" flag;
- recipe view; scaling ingredients by multiplier (blocked until reviewed);
- favourites;
- deletion to trash (one by one and in bulk), restore, emptying the trash;
- the "Needs review" flag with reasons, "Reviewed" action and review session flow;
- adding and editing recipes manually; a personal note on a recipe;
- adding recipes via an AI model (copy/view prompt, paste JSON) and database backup/restore (save/load `.json` database) with preview and clear errors;
- help with instructions and a ready-made prompt for an AI model;
- autosave to a file and restore from it (Chrome); backup reminder (Firefox);
- UI in Russian and English.

**Nice to have, if time allows:**

- a warning about a possible duplicate when adding a recipe;
- cooking mode: tick off added ingredients, keep the screen on.

**Out of MVP and rejected:**

| Idea | Decision | Reason |
| --- | --- | --- |
| Cloud sync between devices | Out of MVP | Needs a server and accounts |
| Save a recipe by link | Out of MVP | Without a server the browser can't fetch another site; workaround — give the link to an AI model with the prompt from the help |
| Dish photos, storing screenshot images | Out of MVP | Greatly increases the data stored in the browser |
| Ratings on a scale | Out of MVP | Favourites are enough for the first version |
| Editing the category list | Out of MVP | A fixed list is enough |
| A "Cooked" mark | Rejected | Liked → favourites, disliked → trash, the rest is found by search |
| "Link" and "Author" fields | Rejected | In every research story people remembered the dish or its main ingredient |
| Filter by cooking time | Rejected | Real cooking time depends heavily on skill; time is shown for reference only |
| Search in personal notes | Rejected | Notes hold cooking tweaks (e.g. "add an extra egg when doubling"), not search keywords; searching them adds noise to title results |
| Servings stepper (`− N +`) and separate yield field | Rejected | Portion size is subjective; universal multipliers (`×½…×3`) work consistently for all recipes, and any yield from an original recipe goes into the personal note |

## List, search and filters

### US-01. Recipe list

As a user, I want to see a list of my recipes so that I can choose what to cook.

- **AC-01.1** The list shows all recipes except those in the trash. A recipe card shows the title, categories, a favourite icon and a "Needs review" icon. The "Add recipe" (`+`) action sits in the top-right app bar rather than as a bottom FAB (D-32).
- **AC-01.2** By default the list is sorted alphabetically A–Z by title. Z–A and "Newest first" (by date added) sorts are also available.
- **AC-01.3** The number of recipes in the current results is shown above the list.
- **AC-01.4** If there are no recipes, a hint is shown with "Load recipe database" and "Add recipe" buttons. If nothing matches the query, "Nothing found" is shown along with clearly visible active filter chips: when filters are active, "Reset filters" clears categories/marks while keeping the search query, and "Reset all" clears both search and filters.

### US-02. Search by title

As a user, I want to find a recipe by part of its title so that I don't have to scroll the whole list.

- **AC-02.1** Search matches a substring in the title only (not in the personal note), case-insensitively. The Russian letters "ё" and "е" are treated as equal.
- **AC-02.2** Results update as the user types, without a "Search" button.
- **AC-02.3** Leading and trailing spaces are ignored. An empty query shows the whole list.

### US-03. Search by ingredients

As a user, I want to enter several ingredients I have at home and see recipes that contain all of them.

- **AC-03.1** Ingredients are added as separate chips. Any chip can be removed. During active ingredient search, the screen provides a visible exit back to the full list (`←` back arrow in the app bar and a "Clear" control, D-33).
- **AC-03.2** A recipe matches if, for every added chip, it has an ingredient whose name matches the chip by substring or Russian stem/root normalisation (so e.g. "курица" also matches "куриное филе", D-33). Comparison is case-insensitive, "ё" = "е". Uncommitted text currently being typed filters only the suggestion list, not the recipe list.
- **AC-03.3** While typing a chip, suggestions come from ingredient names present in the book, including root/stem matches (e.g. typing "куриц" suggests "куриное филе", "куриные бёдра").
- **AC-03.4** Ingredient search combines with title search and filters using AND.

### US-04. Filters

As a user, I want to narrow the list by categories and marks so that I find what I need faster.

- **AC-04.1** The category filter allows several categories. Results are ranked by relevance: recipes matching **all** selected categories appear first, followed by recipes matching fewer (at least one) of the selected categories. There is a separate "No category" option.
- **AC-04.2** There are "Favourites" and "Needs review" filters.
- **AC-04.3** Different filters combine using AND.
- **AC-04.4** Active filters are shown above the list and can be reset with one button.
- **AC-04.5** Search, filters and scroll position are kept when the user opens a recipe and returns to the list.

## Recipe view and scaling

### US-05. Recipe view

As a user, I want to see the whole recipe on one screen so that I can cook from it.

- **AC-05.1** The recipe screen shows: title, categories, description, cooking time (if present, shown as reference labelled "according to the recipe"; hidden when absent), ingredient groups, steps, personal note. There is no separate yield field; if an original recipe stated a yield, it is placed in the personal note.
- **AC-05.2** An ingredient is shown as quantity, unit in the UI language, name and note: "400–450 g flour". For `to_taste` — "salt — to taste". An ingredient without a quantity shows the name only.
- **AC-05.3** If there are no steps, "No steps given" is shown instead. If there are no ingredients — "No ingredients given".
- **AC-05.4** The "Original text" block (source text and screenshot file names) is collapsed behind a button/spoiler by default on reviewed recipes. On a recipe flagged "Needs review", it can also be opened directly from the review banner, and collapses automatically once the recipe is marked reviewed.
- **AC-05.5** Header actions are shown directly without an overflow menu (`⋮`), ordered left-to-right as "Delete", "Add to favourites", "Edit". For a flagged recipe, "Reviewed", "Edit" and "Original text" are also shown in the review banner (US-09).

### US-06. Scaling ingredients

As a user, I want to scale ingredient quantities so that I don't have to calculate in my head.

- **AC-06.1** Every reviewed recipe provides a "Scale ingredients" multiplier bar: ×½, ×1, ×1½, ×2, ×3. There is no separate servings stepper.
- **AC-06.2** Scaling is disabled on recipes flagged "Needs review" (US-09) with a note "Review the recipe first", so OCR errors are not multiplied.
- **AC-06.3** Quantities are scaled and rounded by the rules in "Data model".
- **AC-06.4** When a multiplier other than ×1 is active, a label "Scaled ×2" and a "Reset" button are shown above the ingredients. Tapping either "Reset" or "×1" returns to the original quantities.
- **AC-06.5** Scaling does not change the stored recipe. When reopened, the recipe shows the original quantities.

## Favourites, trash and review

### US-07. Favourites

As a user, I want to mark recipes I liked so that I can quickly find proven ones.

- **AC-07.1** A recipe is added to or removed from favourites with one tap — on its card in the list and on the recipe screen.
- **AC-07.2** The mark persists after a page reload and an app restart.
- **AC-07.3** The "Favourites" filter shows only marked recipes (US-04).

### US-08. Deletion and trash

As a user, I want to delete unnecessary recipes, including in bulk, and be able to bring back something deleted by mistake.

- **AC-08.1** "Delete" on the recipe screen immediately moves the recipe to the trash. A notification "Recipe moved to trash" with an "Undo" button is shown for 5 seconds. Tapping "Undo" restores the recipe and shows a brief confirmation "Recipe restored" for 2–3 seconds.
- **AC-08.2** A long press on a card enters selection mode with "Select all" (all recipes in the current results) and "Delete (N)", where N is the number selected.
- **AC-08.3** A recipe in the trash does not appear in the list, search, favourites or ingredient suggestions.
- **AC-08.4** The "Trash" screen shows deleted recipes with the deletion date, most recently deleted first, and their total number.
- **AC-08.5** "Restore" brings the recipe back with all its data, including the favourite mark and personal note, and shows a brief confirmation toast "Recipe restored" (D-34).
- **AC-08.6** "Empty trash" asks for confirmation showing the number of recipes and stating that the autosave file will be updated (overwritten without those recipes, never deleted). After confirmation the recipes are deleted permanently, the autosave file is rewritten and a brief confirmation "Trash emptied" is shown.
- **AC-08.7** The trash is never emptied automatically.

### US-09. Reviewing recognised recipes

As a user, I want to see which recognised recipes are worth checking and why, so that I can clean up the collection.

- **AC-09.1** A recipe flagged "Needs review" has an icon on its card, and its screen shows a review banner with the reasons in plain words (e.g. "No cooking steps", "Some ingredients have no quantity", "Suspicious number — compare with the original text") and actions: "Reviewed", "Edit" and "Original text".
- **AC-09.2** The "Needs review" filter chip (with its `!` icon serving as the indicator, without a number) and the "Needs review" toggle in the Filters sheet are shown only while at least one recipe needs review; when 0 recipes need review, both are hidden. While the filter is active, the exact count of unreviewed recipes is displayed above the recipe list.
- **AC-09.3** Tapping "Reviewed" removes the flag, clears the reasons, collapses the original text behind a button/spoiler and **keeps the user on the current recipe screen**. When the recipe was opened from an active "Needs review" filter session and more unreviewed recipes remain, a prompt asks "Review next? Yes / No" so the user can move straight to the next flagged recipe or stay on the current one.
- **AC-09.4** Editing alone does not remove the flag. The edit form has a "Recipe reviewed" checkbox, unchecked by default.
- **AC-09.5** While `needs_review` is true, ingredient scaling is disabled (AC-06.2).

## Adding and editing manually

### US-10. Adding a recipe manually

As a user, I want to type a recipe myself so that I can save something that isn't worth recognising.

- **AC-10.1** The form has fields: title (required, 1–200 characters), description, categories (several), time in minutes, ingredient groups, steps, personal note.
- **AC-10.2** An ingredient has: name (required), quantity "from" and "to" (optional; one number means "from" = "to"), unit from the dictionary, a "to taste" mark, a note. The "to taste" mark clears and disables the quantity.
- **AC-10.3** Ingredient groups, ingredients and steps can be added, removed and moved with "up" and "down" buttons.
- **AC-10.4** Quantity accepts integers and fractions: "2", "0,5", "0.5", "1/2". Errors are checked on save: empty title, quantity not greater than zero, "from" greater than "to", non-numeric value. The message is shown next to the field and saving is blocked.
- **AC-10.5** A new recipe is saved with the source "manual" and without the review flag.
- **AC-10.6** *Nice to have.* If a recipe with the same title already exists (case-insensitive, "ё" = "е"), a warning with a link to it is shown, with "Save anyway" and "Back to form".

### US-11. Editing a recipe

As a user, I want to fix recipes, especially after recognition, and add my own notes.

- **AC-11.1** "Edit" opens the same form filled with the current data. Saving updates the recipe and its modification date.
- **AC-11.2** Leaving the form with unsaved changes asks "Discard changes?".
- **AC-11.3** The original text and screenshot names are shown as a read-only reference panel on the edit form (so the user can compare while fixing ingredients or steps), and are not editable.
- **AC-11.4** The review flag is removed only via the "Recipe reviewed" checkbox (AC-09.4).

## Import, export, AI model and help

### US-12. Loading and importing recipes

As a user, I want to load recipes from JSON so that I can restore a recipe database backup or add recipes recognised by an AI model.

- **AC-12.1** Two separate entry points: "Load recipe database" in the menu (choosing a `.json` database file) and "Paste result" inside "Add recipe → Recognise from a screenshot" (pasting JSON text from an AI chat only — no file picker on the AI-paste screen, D-35).
- **AC-12.2** Accepted: the `cookbook-export` format (see "Data model"), a single recipe or an array of recipes without the wrapper. Common AI-chat formatting noise — Markdown code fences (` ```json … ``` `), surrounding prose, trailing commas and smart quotes — is stripped automatically before parsing.
- **AC-12.3** Each recipe is checked before saving. The preview shows how many recipes are new, how many are possible duplicates (or match by `id`), and how many **won't import** ("не загрузится", due to broken structure), along with a consistent list of recipe cards and right-aligned status icons. After tapping "Import", a brief confirmation toast summarises the result (e.g. "Added 2 recipes (1 to check)" or "Added 2 recipes", D-34).
- **AC-12.4** Import errors are handled in three tiers:
  - **Missing title in otherwise valid JSON:** does not discard the recipe — the user is prompted to enter a title (or it loads as "Untitled" with `needs_review`).
  - **Numeric or unit anomalies** (inverted range "from" > "to", unrecognised unit): do NOT block import — the affected amount/unit is set to `null` (preserving `raw`) and the recipe imports with `needs_review: true` and the reason code.
  - **Broken JSON structure** (truncated model reply, invalid syntax, empty/non-object entry): cannot be imported; shown with a plain-language reason ("Broken JSON structure — model reply was cut off or copied incompletely") and a way back to paste; "Import valid (N)" saves the rest.
- **AC-12.5** Two duplicate cases are handled distinctly:
  - **Same `id`** (e.g. loading a backup or re-running conversion, including recipes in the trash): left unchanged by default; a "Replace existing" option is off by default.
  - **Possible duplicate without matching `id`** (same normalised title or ≥80% matching ingredients): shown in a card with an inline toggle directly underneath ("Similar to «Брауни» · will be skipped"). Turning the toggle on switches the status line to "Will be saved as «Брауни 2»", choosing the next free sequential number (`max + 1` across active recipes and trash, e.g. `Брауни 4` if `Брауни 2` and `Брауни 3` already exist) and notifying the user of the numbered title.
- **AC-12.6** A recipe without `id` gets a new one; without a source — source "import". Favourite mark, personal note and review flag are taken from the file.

### US-13. Saving the recipe database (backup)

As a user, I want to save the whole recipe database to a file so that I can make a backup or move it to another device.

- **AC-13.1** "Save recipe database" in the menu saves all recipes, including the trash, in the `cookbook-export` format to `cookbook-YYYY-MM-DD.json`.
- **AC-13.2** The chain "save database → clear browser data → load database" restores the book without loss: every field of every recipe matches the original.
- **AC-13.3** The date of the last backup is stored and shown in settings.

### US-14. Adding a recipe via an AI model

As a user, I want to move a recipe from a screenshot without typing: give the screenshot to an AI model and paste the result into the book.

- **AC-14.1** The "+" ("Add recipe") screen offers only "Recognise from a screenshot" (three-step instructions, noting to prepare a screenshot) and "Add manually" — file-based database backups live in the menu (US-12, US-13). Step 1 provides both "Copy prompt" (showing a brief "Prompt copied" toast) and "View prompt" (which displays the full prompt text with a "Copy prompt" button inside). Step 3 directs the user to tap "Paste result" below to open the text-only paste screen.
- **AC-14.2** The prompt is built from the same schema version that validates import. It contains the rules (invent nothing, don't correct numbers, flag anything doubtful, split several recipes on one screenshot, put any yield mentioned in the original text into `personal_note`, keep split-usage quantities in `steps` rather than `ingredient.note`), the unit and category lists and an example result.
- **AC-14.3** The prompt is in the UI language; recipes are saved in their original language.
- **AC-14.4** After copying the prompt, a "Paste result" button opens the paste-JSON screen (US-12).
- **AC-14.5** Automated test: the example result from the prompt passes import validation without errors.

### US-15. Help

As a user, I want to read how the book works so that I can use it without outside help.

- **AC-15.1** Help sections: about the book and where data is stored; what each feature does; adding via an AI model (with the copy-prompt button); screenshot tips; backup and moving the book to another phone or browser.
- **AC-15.2** Help is available offline, in Russian and English.

## Storage, autosave and settings

### US-16. Autosave to a file (Chrome)

As a user, I want the book to save itself to a file on the phone so that I don't lose my work if the browser data is wiped.

- **AC-16.1** On first launch the book requests persistent storage from the browser. The result is shown in settings.
- **AC-16.2** In Chrome, settings and the first-launch welcome screen offer "Enable autosave to a file". The user chooses the location and file name, `cookbook.json` by default.
- **AC-16.3** After any data change (add, edit, delete, restore, favourite, empty trash, import) the whole book is written to the file in the `cookbook-export` format no later than 3 seconds after the last change.
- **AC-16.4** Settings show "Saved to file at HH:MM". On a write error a visible warning appears with "Retry" and "Choose file again"; the data in the browser is not lost.
- **AC-16.5** If the browser requires write permission again at the start of a session, the book shows a banner "Allow writing to the file". Until permission is granted, the book works without autosave.
- **AC-16.6** If the book is empty at launch and the book file is known, "Restore from file" is offered. If browser data was cleared and the file reference is lost, the empty screen has an "Open book file" button.
- **AC-16.7** Restoring from a file goes through the same validation as import. A corrupted file does not replace the data in the browser; an error is shown.
- **AC-16.8** In browsers without the File System Access API (Firefox) the autosave option is not shown.

### US-17. Backup reminder

As a user without autosave (for example in Firefox), I want the book to remind me about a backup so that I don't lose changes.

- **AC-17.1** If autosave is off, there have been changes since the last export and 14 or more days have passed, a reminder with "Make a backup" and "Later" is shown at launch. After "Later" it is shown again in 3 days.
- **AC-17.2** If there has never been an export, the 14 days are counted from the first change.

### US-18. Settings and language

As a user, I want to choose the UI language and see the state of my data.

- **AC-18.1** The UI language is Russian or English. Default: Russian if the browser language is Russian, otherwise English. The choice is saved.
- **AC-18.2** Switching language without a reload changes all labels: buttons, categories, units, review reasons, help, prompt (in English, the review filter/status uses "To check", D-36). Recipe text itself is not translated; next to the `RU | EN` language switcher a short bilingual notice explains this in both languages (*"Будет переведён только интерфейс, рецепты останутся без изменений / Only the interface will be translated; recipes stay as written"*). In Russian UI strings, the letter "ё" is always preserved properly ("ё" = "е" equivalence applies strictly to search matching).
- **AC-18.3** Settings show: autosave status and file name, last export date, persistent storage status, number of recipes in the book and in the trash, app and schema versions.

## Data model

Recipe schema v1.0 is shared by the app, import, export, the autosave file, the prompt and the conversion of the initial collection. Changes from the v0.1 draft: `tags` replaced by `categories`; `personal_note` and `deleted_at` added; `yield` removed (any yield mentioned in an original recipe is written into `personal_note`).

```jsonc
{
  "id": "uuid",
  "schema_version": "1.0",
  "title": "string",                     // 1..200 characters
  "description": "string | null",
  "categories": ["baking", "desserts"],  // codes from the list below; [] = "No category"
  "time": { "min_minutes": 240, "max_minutes": 240 } | null,  // reference only
  "ingredient_groups": [
    { "title": "string | null",
      "ingredients": [
        { "name": "string",
          "amount": { "min": 400, "max": 450 } | null,
          "unit": "g | kg | ml | l | tsp | tbsp | cup | pcs | pinch | clove | bunch | pack | can | null",
          "to_taste": false,
          "note": "string | null",
          "raw": "string | null" } ] } ],
  "steps": [ { "order": 1, "text": "string" } ],
  "personal_note": "string | null",
  "is_favorite": false,
  "needs_review": false,
  "review_reasons": [],                  // codes from the conversion spec
  "source": {
    "type": "screenshot | manual | import",
    "original_index": 1, "part": 1, "parts_total": 1,  // screenshot only
    "screenshots": ["string"],
    "raw_text": "string | null"
  },
  "created_at": "ISO 8601",
  "updated_at": "ISO 8601",
  "deleted_at": "ISO 8601 | null"        // not null = recipe is in the trash
}
```

Exchange file (export, import, autosave): `{ "format": "cookbook-export", "schema_version": "1.0", "exported_at": "ISO 8601", "recipes": [ … ] }`. Invariants as in the conversion spec: `min <= max`, numbers greater than zero, steps numbered consecutively, `to_taste: true` implies `amount: null`.

**Categories:**

| Code | Russian | English |
| --- | --- | --- |
| `breakfast` | Завтраки | Breakfast |
| `soups` | Супы | Soups |
| `salads` | Салаты | Salads |
| `mains` | Основные блюда | Mains |
| `sides` | Гарниры | Sides |
| `baking` | Выпечка | Baking |
| `dough` | Тесто | Dough |
| `desserts` | Десерты | Desserts |
| `preserves` | Заготовки | Preserves |
| `sauces` | Соусы | Sauces |
| `drinks` | Напитки | Drinks |
| `snacks` | Закуски | Snacks |

**Scaling rules.** Factor = the selected multiplier (×½, ×1, ×1½, ×2, ×3). Scaling is unavailable while `needs_review` is true. Both ends of a range are scaled; if they are equal after rounding, a single number is shown.

| Units | Rounding | Example |
| --- | --- | --- |
| pcs, clove, pinch, bunch, pack, can | To a whole number, at least 1 | 3 eggs × ½ = 2 (1.5 → 2); 1 egg × ½ = 1 |
| g, ml | To a whole number, at least 1 | 400 g × ⅔ = 267 g |
| kg, l | To hundredths | 1 kg × 1½ = 1.5 kg |
| tsp, tbsp, cup | To ¼, at least ¼; shown as a fraction | ½ tsp × 3 = 1½ tsp |
| No unit | To tenths | — |
| "To taste", no quantity | Unchanged | salt — to taste |

Halves round up. The decimal separator depends on the language: comma in Russian, point in English.

## Non-functional requirements

Performance is measured on a 900-recipe book and a mid-range phone (equivalent: Chrome DevTools emulation with 4× CPU slowdown).

| ID | Requirement |
| --- | --- |
| NFR-01 | **Offline.** After the first load all screens and features work without a network; the app is cached by a Service Worker |
| NFR-02 | **Installation.** The app can be installed to the home screen in Chrome for Android: manifest and icons are present |
| NFR-03 | **Speed.** Repeat launch to list — at most 2 s; search results update within 300 ms of typing; a recipe opens within 500 ms; importing 900 recipes takes at most 10 s; list scrolling without noticeable jank |
| NFR-04 | **Browsers and screens.** Chrome for Android (two latest stable versions) — full support; Firefox for Android — everything except file autosave. Screen width 360–430 px, portrait as primary; landscape layout does not break |
| NFR-05 | **Storage.** IndexedDB with transactional writes; a failed file write does not affect the data in the browser |
| NFR-06 | **Localisation.** All UI strings live in translation files; a missing key in any language fails an automated test; English and Russian strings fit without truncation |
| NFR-07 | **Accessibility.** Tap targets at least 44×44 px; text contrast per WCAG 2.1 AA; icon buttons have labels for screen readers; system font size is respected |
| NFR-08 | **Privacy.** The app sends no data over the network; no analytics or third-party trackers |
| NFR-09 | **Testability.** Key elements have stable `data-testid` attributes; the File System Access API and current date can be replaced in tests; the recipe JSON Schema is the single source for the app, validator, prompt and tests |
| NFR-10 | **CI.** On every push — linter, unit tests, schema check, Playwright e2e tests in Chromium and Firefox with mobile emulation; deployment to GitHub Pages from `main` after green tests |

## Stage 2 (optional): demo "inbox" server

Not decided yet. The server exists only for the portfolio: to show a REST API and API tests. No permanent hosting is planned: it runs with `docker compose up` on a laptop and in GitHub Actions during tests. An external AI model or script puts recipes into the inbox, and the book pulls them into its local database.

| Method and path | Purpose | Responses |
| --- | --- | --- |
| `POST /inbox/recipes` | Put one recipe or a `cookbook-export` | 201 — accepted, list of ids; 400 — schema error with field path; 401 — missing or invalid token; 413 — request too large |
| `GET /inbox/recipes?status=new` | Get new recipes | 200 — array of recipes; 401 |
| `POST /inbox/recipes/{id}/ack` | Confirm receipt | 204; 404 — unknown id; 409 — already acknowledged |
| `GET /health` | Health check | 200 |

- **Stack:** Python, FastAPI, SQLite, Docker; OpenAPI documentation in Swagger UI. Validation uses the same JSON Schema as the app.
- **In the book:** server address and token in settings; without an address the "Inbox" screen is hidden. Recipes from the inbox go through the same preview as import (US-12).
- **Tests:** API tests with pytest + requests: status codes, validation, authorisation, repeated acknowledgement, boundary sizes.
- **Limitation:** a book served over https (GitHub Pages) cannot call a server over http — the browser blocks mixed content. The demo runs on a laptop with both the book and the server local.

## Traceability

Every MVP story is grounded in a hypothesis or a research finding. The next link in the chain is test cases referencing AC IDs.

| Source | Observation | Requirements |
| --- | --- | --- |
| H1 | Saved recipes are hard to find: 4 of 6 couldn't find their recipe in a month, 6 of 6 sometimes search again | US-01, US-02, US-03, US-04 |
| H2 | Many recipes, most unused; 4 of 6 wanted to sort out extras | US-08, US-09 |
| H3 | Recipes scattered across 4+ places | US-10, US-12, US-14 |
| H4 | All 6 searched for a recipe by ingredients at home | US-03 |
| H5 | All 6 scaled servings | US-06 |
| H6 | 4 of 6 couldn't remember whether they had tried a recipe | US-07, US-08, US-11 (personal note) |
| H7 | 4 of 6 have already recognised text from an image with an AI model | US-12, US-14, US-15 |
| H8 | Nobody chose "only on the phone" | US-13, US-16, US-17 |
| Finding | Recipes get adapted (R0, R1, R4) | US-11 (personal note) |
| Finding | Saved recipes can be incomplete (R4) | US-05 (original text), US-09 |
| Finding | Duplicate recipes (R0, R3) | AC-10.6, `duplicate_candidate` flag in conversion |
| Finding | Switching between apps while cooking (R4) | Cooking mode (nice to have) |

## Open questions

- [x] **Morphology in ingredient search.** Closed by usability testing (P0 and P1 both expected "курица" to match "куриное филе" via autocomplete). Russian stem/root normalisation is included in the MVP (`AC-03.2`, `AC-03.3`, `D-33`).
- [ ] **File write permission between sessions.** Check on a real phone with Chrome before building US-16, using a minimal prototype: does permission need to be confirmed at every launch?
- [ ] **Demo server (stage 2).** Build it or not — decide after the MVP.
- [x] **Conversion spec.** Updated to schema v1.0: `categories` instead of `tags`, categories assigned from the list, new fields `personal_note: null` and `deleted_at: null`.
- [x] **App name.** Chosen: **Cook Note** (dark notebook cover + warm paper pages, subtle *Death Note* / L motif; see `D-37`).
- [x] **Prototype usability test.** Completed (P0 pilot + P1 external verification); findings documented in [usability-test-report.md](../03-design/usability-test-report.md) and incorporated into v1.0 requirements (`D-22…D-36`).
