# Usability test: notes and report templates

Templates for the [usability test](usability-test-plan.md). Session notes are working material and stay private, like raw survey answers. Only the report is published.

## Session notes (one per participant)

Fill in during the session; finish from the recording on the same day.

```markdown
# P1 · usability session

Date · in person / video · device: own phone (Android / iOS) / laptop · recorded: yes / no
Moderator · note-taker

## Profile (warm-up)
Cooks: … · Saved recipes: where …, how many … · AI chats: yes / no, for what …

## First impression of S01
What they noticed · what they missed · quotes

## Tasks

| Task | Result S / H / F | First tap | Wrong taps | SEQ 1–7 | Time, s | Comprehension: correct / partly / wrong |
| --- | --- | --- | --- | --- | --- | --- |
| T1 Ingredients |  |  |  |  |  | AND: … · "курица" → "куриное филе": … |
| T2 Filters |  |  |  |  |  | OR within categories: … |
| T3 Nothing found (opt.) |  |  |  |  |  | — |
| T4 Scaling |  |  |  |  |  | Amounts after reopening: … |
| T5 Needs review |  |  |  |  |  | Guess before opening: … · after "Reviewed": … |
| T6 Delete + undo |  |  |  |  |  | "An hour later": … |
| T7 Bulk delete (opt.) |  |  |  |  |  | Where they'd look: … |
| T8 Trash |  |  |  |  |  | Emptying is permanent: … |
| T9 Add via AI |  |  |  |  |  | 3 steps retold: … · import check (Mannik / Brownie / Recipe 4): … |
| T10 English UI (opt.) |  |  |  |  |  | Labels clear / Russian recipe text OK: … |

## Observations per task
### T1
What they did · where they hesitated · hints given · quotes (verbatim)
### T2 … T9

## Final questions
1. Most confusing: …
2. Liked: …
3. Missing: …
4. Would move recipes here: … (attitude)
5. Phone + file only: … (attitude)

## Problems noticed (draft)
- [screen] what happened → why it matters
```

### Pilot (P0) check

After the pilot session, note separately before running P1–P5:
- Total duration (target 35–45 min) and which tasks ran long.
- Any task wording or moderator prompt that confused the participant or gave away a button label.
- Technical snags on the phone: flow switching (`RU · T3`, `RU · T4/T6`), hotspot flashes, or browser chrome covering bottom items (e.g. "Манник" on S01).
- Decision: if the script or prototype changes after P0, keep P0 notes for reference only and report P0 changes separately from the P1 verification session.

## Results sheet

Fill in after the session; it feeds the report (for a single external participant `P1`, use one result column; add columns if more sessions are run later).

```markdown
| Task | P1 (Result / SEQ) | Key observation |
| --- | --- | --- |
| T1 | S / 6 | … |
| … |  |  |
```

Cell format: result / SEQ, for example `H / 4`.

## Problem log

One row per distinct problem. Merge the same problem seen in different sessions into one row.

```markdown
| ID | Problem | Screens | Stories / AC | Participants | Severity 1–4 | Recommendation | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UT-01 | e.g. people tap the title search for ingredients | S01 | US-03, AC-03.1 | P1, P3 | 3 | Merge the two fields or label the ingredient field more clearly | Fix before hi-fi |
```

Severity and decision rules are in the [plan](usability-test-plan.md#from-observations-to-decisions). The row above is an example of the format, not a result.

## Report structure (`usability-test-report.md`)

```markdown
# Usability test report: low-fi prototype

**Date · participants · format · prototype version**

## Summary
3–5 sentences: what was tested, the main problems, what changes.

## Participants
| Code | Cooks | Saved recipes | Places | AI chats | Device |
(no names; codes are not linked to survey codes)

## Results by task
Results sheet + one paragraph per task: what worked, where people stumbled.

## Answers to the research questions
RQ1 … RQ7 — answer, evidence (counts like "3 of 5"), confidence.

## Problems
The problem log, sorted by severity, with short translated quotes.

## Open question: morphology in ingredient search
What participants expected, and the decision.

## Changes
- Design: what changes in the low-fi before hi-fi
- Requirements: changed stories and AC, with links to decision log entries

## What worked well
Keep these when moving to hi-fi.

## Limitations
Single external participant (P1) following author pilot (P0), prototype limitations (no typing, no long press, hotspot hints), moderator is the author.
```
