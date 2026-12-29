# Converting the initial recipe collection to JSON

A task for Claude Code. Goal: turn the text collection (826 records recognised from about 1,150 screenshots) into a JSON file in the cookbook's import format. The book loads its initial data through the same import.

**Status:** v1.0, aligned with recipe schema v1.0 in [requirements.md](requirements.md#data-model). The conversion must use exactly the same schema as the app. Changes from v0.1: `tags` replaced by `categories` assigned during conversion; `personal_note` and `deleted_at` added; `yield` removed (any original yield line is recorded in `personal_note`).

The recipes are in Russian, so the input formats, unit spellings and golden-set examples below are in Russian.

## 1. Principles

1. **Invent nothing.** If a quantity, step or ingredient is not in the text, the field stays empty (`null` or `[]`). Quantities are never taken from steps: "whisk three eggs" in a step does not set a quantity on the "egg" ingredient.
2. **Lose nothing.** Each recipe keeps its source fragment (`source.raw_text`). If a record can't be structured, a recipe is still created with a title and the original text, and a flag marks the failure.
3. **Don't correct numbers.** Obvious OCR errors ("74-16 штук") are not fixed by guessing. The value is flagged and the user fixes it in the app.
4. **Flag anything doubtful.** Whatever needs human attention gets `needs_review: true` and a reason code in `review_reasons`. The user cleans up flagged recipes in the app.
5. **Repeatable.** Re-running the conversion produces the same recipe IDs, so re-importing does not create duplicates.
6. **The source is never modified.** All results go to separate files.

## 2. Input

One UTF-8 text file. Records are separated by lines of `=` characters. The file may start with a byte order mark (BOM) and a short preamble before the first separator; both are skipped.

The same format is used for the public demo set (`data/demo/recipes-demo.txt`, 30 records): the pipeline converts it the same way.

```
======================================================================
<N>. <Title>
======================================================================
<record body: free text>

[Скриншоты: <file_name>[, <file_name>...]]
```

- `N` is the record number in the source (`original_index`).
- The `[Скриншоты: ...]` ("Screenshots") line lists the screenshot file names. It may be missing.
- The body has no uniform structure. Typical deviations are listed in section 5.

## 3. Output schema (recipe schema v1.0)

```jsonc
{
  "id": "uuid",                       // UUID v5, see section 6
  "schema_version": "1.0",
  "title": "string",                  // required, 1..200 characters
  "description": "string | null",     // intro text, serving tips
  "categories": ["baking"],           // codes from the category list; [] = no category
  "time": { "min_minutes": 240, "max_minutes": 240 } | null,  // total cooking time
  "ingredient_groups": [
    {
      "title": "string | null",       // "тесто", "начинка"; null if no groups
      "ingredients": [
        {
          "name": "string",           // nominative case, lower-case first letter
          "amount": { "min": 400, "max": 450 } | null,
          "unit": "dictionary code | null",
          "to_taste": false,          // "по вкусу" and seasonings without quantity
          "note": "string | null",    // "комнатной температуры", "мелко нарезать"
          "raw": "string"             // original line (after joining line breaks)
        }
      ]
    }
  ],
  "steps": [ { "order": 1, "text": "string" } ],
  "personal_note": "string | null",   // original yield line if present, else null
  "is_favorite": false,
  "needs_review": true,
  "review_reasons": ["no_steps"],
  "source": {
    "type": "screenshot",
    "original_index": 1,
    "part": 1,                        // recipe number within the record (for split records)
    "parts_total": 1,
    "screenshots": ["Screenshot_20200905-095259_Chrome.jpg"],
    "raw_text": "string"              // source fragment for THIS recipe
  },
  "created_at": "ISO 8601",
  "updated_at": "ISO 8601",
  "deleted_at": null
}
```

**Invariants (checked by the validator):**

- `amount.min <= amount.max`, both > 0.
- A single value has `min == max`.
- Fractions are converted to decimals: `1/2` → 0.5, `3/4` → 0.75, `½` → 0.5, `0,5` → 0.5.
- `steps[].order` runs consecutively from 1.
- `unit` is either `null` or a dictionary code.
- `to_taste: true` implies `amount: null`.
- `categories` contains only codes from the category list in the requirements.

### Unit dictionary

| Code | Spellings in the text (case-insensitive) |
| --- | --- |
| `g` | г, гр, гр., грамм, граммов |
| `kg` | кг, килограмм |
| `ml` | мл, миллилитров |
| `l` | л, литр, литра |
| `tsp` | ч.л., ч. л., чайная ложка, чайной ложки, чайных ложек |
| `tbsp` | ст.л., ст. л., столовая ложка, столовой ложки, столовых ложек |
| `cup` | стакан, стакана, стаканов |
| `pcs` | шт, шт., штука, штуки, штук; also count words without a unit ("1 яйцо", "3 яйца") |
| `pinch` | щепотка, щепотки |
| `clove` | зубчик, зубчика, зубчиков |
| `bunch` | пучок, пучка |
| `pack` | упаковка, пачка, пакетик |
| `can` | банка, банки |

If a unit is not recognised: `unit: null`, the line stays in `raw`, and the recipe gets the `unknown_unit` flag.

## 4. Pipeline

Each stage is a separate Python script in `tools/convert/`. Intermediate results go to `tools/convert/out/`. Any stage can be re-run without starting over.

### Stage 1. Segmentation (deterministic, no AI)

1. Split the file on the `=` separator lines.
2. Extract `original_index` and `header_title` (without the `N. ` prefix) from the header.
3. Extract the file list from the `[Скриншоты: ...]` line and remove that line from the body.
4. Write `out/raw_entries.jsonl`, one line per record: `{original_index, header_title, body, screenshots}`.
5. Self-check, printed to the report:
    - number of records;
    - numbers are consecutive, without gaps or duplicates;
    - no empty bodies;
    - every record has a header.

### Stage 2. Structuring (AI, in batches)

Process batches of ~20 records. Each batch is saved to `out/batches/NNN.json`. If a batch file already exists, the batch is skipped, so the run can resume where it stopped.

Execution options (choose one):

- **A (default):** Claude Code processes the batches itself, with sub-agents if needed. No API key required.
- **B:** a script sends batches to an AI model API with a prompt built from the rules below. Requires an API key but can be re-run unattended.

Input: one record from `raw_entries.jsonl`. Output: an array of 1..N recipes per the schema. Parsing rules:

**Title**

- Taken from `header_title`.
- If the body starts with the same line (ignoring case and spaces), that line is removed from the body.

**Splitting a record into several recipes**

- Signs of a second recipe inside a record:
    - a line like `<number>. <Title>` followed by an ingredient list or an "Ингредиенты" heading;
    - a repeated "Ингредиенты" heading after the first recipe's steps.
- Each recipe found becomes a separate object:
    - `source.part` = 1..N, `source.parts_total` = N;
    - `source.raw_text` holds only its fragment;
    - screenshots are shared by all parts.
- The first part's title comes from `header_title`; the others come from the line found, without the number (`5. Тесто на кефире с яйцом` → `Тесто на кефире с яйцом`).
- All parts get the `split_from_multi` flag.
- Numbered cooking steps (`1. Взбиваем три яйца.`) are NOT a sign of a new recipe: a step is followed by an action, not an ingredient list.

**Description**

- Free text before the ingredient block.
- Yield and time lines do not go into the description.

**Cleaning: promo and stories**

Text that says nothing about the dish is dropped from `description` and `steps`:

- calls to like, save, subscribe, comment, share or "leave an emoji";
- contests, giveaways, ads, promo codes, links to channels, profiles and shops;
- author, translation and repost credits ("Автор: @…", "Repost @…"), hashtags;
- greetings and personal stories that are not about the dish ("Доброе утро, друзья", "показала в эфире", "многие просили выложить рецепт заново").

What stays: what the dish is like, serving and storage tips, substitutions, warnings and practical notes ("тесто липнет к рукам — это нормально"). If it is unclear whether a sentence is useful, it stays. Dropped text is not lost: it remains in `source.raw_text`. Cleaning removes whole sentences only; the remaining text is not rewritten.

**Categories**

- Assign 0..N codes from the fixed category list (breakfast, soups, salads, mains, sides, baking, dough, desserts, preserves, sauces, drinks, snacks) based on the title and ingredients.
- If no category clearly fits, use `[]`. Categories are not flagged: the user can change them in the app.

**Yield and time**

- Yield: there is no separate `yield` field (see D-24). If the source text states a yield ("Кол-во порций: 20", "Ингредиенты 6 порций", "получается 14-16 штук"), write that line into `personal_note` verbatim. If the yield line contains an invalid range (`min > max`, e.g. "74-16 штук"), still flag `suspicious_number`.
- Time: "Время приготовления: 4 ч" → 240 minutes.
- Time inside steps ("оставляем на 30—40 минут") does not go into `time`.
- A range with `min > max` in ingredients or time is invalid: `amount: null`, the original line stays in `raw`, flag `suspicious_number`.

**Ingredients**

- Remove list markers (`•`, `-`, `*`) and trailing `;` and `.`.
- Join lines broken by a line wrap: `50 мл растительного` + `масла` → `50 мл растительного масла`. Sign of a break: the next line starts with a lower-case letter and is not an ingredient on its own.
- A quantity on its own line before a name (`1/2 чайной ложки` + `сода`) is attached to the next line.
- A line ending with a colon and containing no quantity (`тесто:`, `начинка:`) starts a new group. Without such lines all ingredients go into one group with `title: null`.
- Supported formats:
    - `200 г муки`
    - `Мука — 200 г`
    - `Яблоки: 1 кг`
    - `Апельсины: 1 шт.`
    - `1 яйцо`
    - `соль по вкусу`
    - `соль` (name only, no quantity)
- Ranges: `400-450`, `400–450`, `400—450` → `{min: 400, max: 450}`.
- `name` is in the nominative case: "муки" → "мука", "растительного масла" → "растительное масло". Qualifiers go to `note`: "вода комнатной температуры" → name "вода", note "комнатной температуры". Percentages stay in the name: "уксус 9%". **Do not put split-usage quantities in `note`** (e.g. "2 ст. л. в тесто, 2 для панировки"): `note` text does not scale when the user multiplies a recipe, so split-usage directions belong in `steps` (D-36).
- **Seasonings without a quantity** (salt, pepper, spices, herbs, sugar and vanilla "по вкусу") and any ingredient marked "по вкусу": `to_taste: true`, `amount: null`, no flag.
- **Other ingredients without a quantity** (e.g. "Манная крупа"): `amount: null`, flag `missing_amounts`.

**Steps**

- A numbered list → steps in order; numbers from the text are dropped and `order` is recomputed.
- Join a step broken by a line wrap (`на 30—` + `40 минут`).
- Without numbering, each paragraph after a "Приготовление" / "Инструкция приготовления" heading becomes a step.
- No steps: `steps: []`, flag `no_steps`.

**Other**

- Don't fix typos, spelling or numbers. The only exception is joining line breaks.
- If the model is unsure about a record, it sets the `low_confidence` flag.

### Stage 3. Validation (deterministic)

1. Validate each recipe against the JSON Schema and the invariants from section 3.
2. If validation fails, re-run structuring for that record once, with the error text.
3. If it fails again, create a minimal recipe: `title` = `header_title`, empty groups and steps, `source.raw_text` = the whole body, flag `parse_failed`.

### Stage 4. Quality checks and flags (deterministic, independent of the AI)

These checks do not trust the model and re-check its output.

| Code | Condition |
| --- | --- |
| `no_ingredients` | 0 ingredients across all groups |
| `no_steps` | `steps` is empty |
| `missing_amounts` | an ingredient has `amount: null` and `to_taste: false` |
| `suspicious_number` | an invalid range or numbers that couldn't be parsed |
| `unknown_unit` | a unit not in the dictionary |
| `split_from_multi` | the recipe was extracted from a record with several recipes |
| `lost_numbers` | a number from `raw_text` appears in no field of the recipe (allowing for fraction and hours-to-minutes conversion) |
| `invented_numbers` | a number in the recipe is missing from `raw_text` (same allowances). A sign of invention |
| `duplicate_candidate` | normalised titles match, or ≥80% of ingredients match another recipe. Recipes are not merged; each lists the other's ID in `review_reasons` |
| `low_confidence` | set in stage 2 |
| `parse_failed` | set in stage 3 |

`needs_review = true` if `review_reasons` is not empty.

### Stage 5. Output

1. `out/recipes.json` in the app's export format:

   ```json
   {
     "format": "cookbook-export",
     "schema_version": "1.0",
     "exported_at": "ISO 8601",
     "recipes": [ ... ]
   }
   ```

2. `out/conversion-report.md`:
    - records in and recipes out;
    - how many records were split, and into how many parts;
    - flag counts by code;
    - `parse_failed` and `invented_numbers` lists with record numbers;
    - duplicate-candidate groups.

### Stage 6. Sample-based acceptance (done by a human)

- A script picks 30 random recipes with a fixed seed and builds `out/sample-review.md`: original text and parsed recipe side by side.
- Acceptance criterion: at most 2 of 30 recipes with errors that are NOT flagged. Promo or story text left in `description` or `steps` counts as an error, and so does useful text that was dropped.
- If the criterion fails, the stage 2 rules are adjusted and the conversion is re-run.

## 5. Golden set

The first four source records are used as reference tests for the pipeline (pytest). Expected results:

**1. Чебуреки** (full example):

```json
{
  "title": "Чебуреки",
  "description": "Тонкое хрустящее тесто, сочная начинка. Это очень вкусно! К чебурекам можно подать сметанный соус (сметана+зелень+чеснок).",
  "categories": ["mains"],
  "time": null,
  "ingredient_groups": [
    { "title": "тесто", "ingredients": [
      { "name": "вода", "amount": { "min": 200, "max": 200 }, "unit": "ml", "to_taste": false, "note": null, "raw": "200 мл воды" },
      { "name": "растительное масло", "amount": { "min": 50, "max": 50 }, "unit": "ml", "to_taste": false, "note": null, "raw": "50 мл растительного масла" },
      { "name": "соль", "amount": { "min": 1, "max": 1 }, "unit": "tsp", "to_taste": false, "note": null, "raw": "1 ч.л. соли" },
      { "name": "сахар", "amount": { "min": 0.5, "max": 0.5 }, "unit": "tsp", "to_taste": false, "note": null, "raw": "0.5 ч.л. сахара" },
      { "name": "мука", "amount": { "min": 400, "max": 450 }, "unit": "g", "to_taste": false, "note": null, "raw": "400-450 г муки" }
    ]},
    { "title": "начинка", "ingredients": [
      { "name": "филе свинины", "amount": { "min": 200, "max": 200 }, "unit": "g", "to_taste": false, "note": null, "raw": "200 г филе свинины" },
      { "name": "филе говядины", "amount": { "min": 200, "max": 200 }, "unit": "g", "to_taste": false, "note": null, "raw": "200 г филе говядины" },
      { "name": "лук", "amount": { "min": 200, "max": 200 }, "unit": "g", "to_taste": false, "note": null, "raw": "200 г лука" },
      { "name": "вода", "amount": { "min": 100, "max": 150 }, "unit": "ml", "to_taste": false, "note": null, "raw": "100-150 мл воды" },
      { "name": "соль", "amount": null, "unit": null, "to_taste": true, "note": null, "raw": "соль" },
      { "name": "перец", "amount": null, "unit": null, "to_taste": true, "note": null, "raw": "перец" },
      { "name": "зелень", "amount": null, "unit": null, "to_taste": true, "note": null, "raw": "зелень по вкусу" }
    ]}
  ],
  "steps": [],
  "personal_note": "Из указанного количества ингредиентов получается 74-16 штук.",
  "needs_review": true,
  "review_reasons": ["no_steps", "suspicious_number"],
  "deleted_at": null
}
```

**2. Тесто для чебуреков (с уксусом)** → two recipes:

- Part 1/2 "Тесто для чебуреков (с уксусом)":
    - мука 500 g;
    - вода 250 ml, note "комнатной температуры";
    - растительное масло 0.5 tbsp;
    - уксус 9% 0.75 tsp;
    - соль 0.25 tbsp;
    - 1 step.
    - Categories: `dough`. Flags: `split_from_multi`.
- Part 2/2 "Тесто на кефире с яйцом":
    - кефир 250 ml;
    - соль 0.5 tsp;
    - яйцо 1 pcs;
    - мука 450–500 g.
    - Categories: `dough`. Flags: `split_from_multi`, `no_steps`.

**3. Варенье из яблок с апельсинами:**

- `personal_note`: `"Кол-во порций: 20"`;
- time 240;
- яблоки 1 kg, апельсины 1 pcs, сахар 1 kg;
- categories: `preserves`;
- flags: `no_steps`.

**4. Манник:**

- `personal_note`: `"Ингредиенты 6 порций"`;
- манная крупа, сметана, сахар, куриное яйцо — all `amount: null`;
- сода 0.5 tsp;
- 6 steps, the third joined from two lines;
- categories: `baking`, `desserts`;
- flags: `missing_amounts`. The number of eggs from step 1 is NOT carried over to the ingredients.

Categories in the golden set are compared as sets; a different but reasonable choice is not a test failure if the category list is respected.

## 6. Identifiers

`id` = UUID v5 with a fixed project namespace over the string `"<original_index>-<part>"`. Re-running the conversion keeps the IDs, so a repeated import updates recipes instead of duplicating them.

## 7. Pipeline tests (pytest)

- Segmentation: number of records, header parsing, screenshot extraction, missing screenshots block.
- Unit normalisation: a parametrised test over the dictionary in section 3.
- Quantity parsing: `1/2`, `½`, `0,5`, `400-450`, `400–450`, invalid range.
- Quality checks: each flag code fires on its minimal example and does not fire on a clean recipe.
- Golden set: output for the four reference records matches section 5. For the AI stage, key fields are compared: titles, quantities, units, number of steps, flags, categories as sets. The description is compared ignoring whitespace.
- Cleaning: on a set of short examples, promo lines, credits and hashtags are dropped from `description` and `steps`, a serving tip is kept, and the dropped text is still present in `source.raw_text`.
