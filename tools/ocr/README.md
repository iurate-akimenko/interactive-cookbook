# Screenshots → text collection (OCR)

The first step of the initial data: about 1,150 recipe screenshots (Instagram, websites, YouTube, Telegram) are recognised and assembled into one text file with 826 numbered recipe records. That file is the input of the [conversion pipeline](../../docs/02-requirements/recipe-conversion-spec.md).

The scripts were written by Claude Code. Screenshots and the full text collection are private and not in this repository; the [demo set](../../data/demo/README.md) shows the output format.

## Requirements

- Windows 10 or 11 with the Russian OCR language installed (Windows OCR, `Windows.Media.Ocr`)
- Windows PowerShell 5.1
- Node.js 18+

## Running

```powershell
.\run.ps1 -SrcDir "C:\path\to\screenshots" -OutFile "C:\path\to\Рецепты.txt"
```

About a minute for 1,150 screenshots. `-SkipOcr` reuses the recognised text from `work/` and only rebuilds the file. Re-running on the same screenshots produces a byte-identical file.

## How it works

| Step | Script | What it does |
| --- | --- | --- |
| 1. OCR | `ocr.ps1` | Recognises each screenshot with the Russian OCR engine built into Windows and keeps every line with its position. Runs in 4 parallel processes |
| 2. Merge | `merge.js` | Joins the parts into `work/all.json`, ordered by the time the screenshot was taken |
| 3. Cleaning and segments | `process.js` | Removes interface text by position and by pattern: status bar, likes, comments, buttons, music lines, ads, URL bar. Splits a screenshot where a new post starts, because one feed screenshot can hold the end of one post and the start of the next. Fixes typical OCR errors in numbers ("З" → 3, "1 ООГ" → 100 г). Classifies each boundary: continuation, new recipe or unclear |
| 4. Assembly | `build.js` | Joins screenshots of one recipe, removing lines repeated by scrolling and repeated carousel captions. Merges duplicate posts, drops promo paragraphs, picks titles, writes the file |

**Manual decisions** are in `overrides.txt`, keyed by segment (`<screenshot index>.<segment>`):

- `J` / `N` / `X` — continue the previous recipe, start a new one, drop the segment. About 250 unclear boundaries were reviewed by hand;
- `XG` — drop a record that is not a recipe (an e-mail, book lists, medical advice);
- `T` — a title written by hand when the text had no usable one (about 400 records).

Review helpers: `node process.js pairs <from> <to> "?,J?"` shows unclear boundaries; `node build.js suspicious` lists weak automatic titles.

## Output format

```
======================================================================
<N>. <Title>
======================================================================
<recognised text>

[Скриншоты: <file name>, ...]
```

The file starts with a short preamble and a UTF-8 BOM, which the conversion pipeline skips.

## Known limitations

- OCR errors remain, especially in numbers ("74-16 штук" instead of 14–16). They are flagged later, during conversion, not fixed here.
- Text inside images (photos with overlaid text) is recognised worse than captions.
- Boundary detection relies on Instagram's interface as it looked in 2020–2026; other layouts may need new patterns in `process.js`.
- After the first import into the app, the file must not be rebuilt with different numbering: recipe IDs are derived from record numbers.
