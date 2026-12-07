# Survey results

Responses collected in December 2026 from 6 respondents, including the project author (R0; the others are R1–R5). Only aggregated results and short translated quotes are published here; raw answers are not.

**Main finding:** saved recipes are hardly used because they are hard to find. In 5 of 6 stories the person never found the saved recipe and cooked from a new one found online. All 6 respondents, in the last month, wanted to find a recipe by the ingredients they had at home and scaled ingredients to a different number of servings.

## Hypotheses

Seven of eight hypotheses were confirmed; H8 was confirmed partially.

| # | Hypothesis (short) | Outcome | Evidence |
| --- | --- | --- | --- |
| H1 | Screenshots, then hard to find | Confirmed | 5 of 6 keep screenshots. 4 of 6 couldn't find a saved recipe in the last month. All 6 sometimes search for a recipe again online. Saved social posts are just as common (6 of 6) |
| H2 | Many recipes, most unused, want to clean up | Confirmed for heavy collectors | 3 of 6 have 50+ recipes, plus R0 with 826 (answered "no idea"). 4 of 6 cooked a minority; 4 of 6 wanted to sort out extras. R4 and R5 (10–50 recipes) don't have this problem |
| H3 | Recipes scattered across places | Confirmed | 5 of 6 use 4 or more places. 4 of 6 named this as the main irritation |
| H4 | Search by ingredients at home | Confirmed | 6 of 6 in the last month; two stories (R3, R5) started from what was in the fridge |
| H5 | Scaling servings | Confirmed | 6 of 6 in the last month |
| H6 | Separate tried recipes | Confirmed | 4 of 6 couldn't remember whether they had tried a recipe. R1 and R2 asked for a "cooked" mark and ratings themselves |
| H7 | Transfer recipes via AI | Confirmed | 6 of 6 use AI models; 4 of 6 have asked one to recognise text from an image |
| H8 | Phone-only storage is OK with a backup | Partially | Nobody chose "only on the phone". Phone + backup file — 3, cloud — 2, doesn't matter — 1. R1: "it's important not to lose my collection, even if I change phones" |

## What happened in the last month (Q6)

| Event | Respondents | |
| --- | --- | --- |
| Wanted to find a recipe by ingredients at home (H4) | 6 of 6 | `██████` |
| Scaled ingredients to a different number of servings (H5) | 6 of 6 | `██████` |
| Couldn't find a recipe they were sure they had saved (H1) | 4 of 6 | `████░░` |
| Couldn't remember whether they had tried a recipe (H6) | 4 of 6 | `████░░` |
| Wanted to sort out or delete extra recipes (H2) | 4 of 6 | `████░░` |
| A recipe disappeared: post deleted, site closed, new phone (H8) | 0 of 6 | `░░░░░░` |

Nobody reported losing a recipe in the last month, but R3 wrote that saved links stop working: the problem exists, it just happens less often than once a month.

## New findings

Free-text answers produced observations that were not among the hypotheses.

- **People remember the source, not the name.** They search by memory of where they saw it — "which blogger", "which account", "on YouTube" (R1, R2, R3). Yet every story also named the dish or its main ingredient.
- **Recipes get adapted.** R0 cooked "her own version" by combining several recipes found online. R4 wants to keep his own changes, R1 wants notes like "add less sugar".
- **Saved recipes can be incomplete.** R4 found his pizza recipe in notes, but without some ingredients, and had to reconstruct the proportions from other recipes.
- **Duplicates.** R0 saved a screenshot of her favourite pancakes three times; R3: "recipes get duplicated".
- **Links and videos are unreliable.** Links stop working, and in videos it takes long to find the moment with the ingredients (R3). Storing the recipe text is more reliable than a link to it.
- **Cooking from a recipe is awkward.** R4 switches between the browser, notes and video, and would like to tick off ingredients already added.
- **A collection "for later".** "A ton of recipes, nothing to cook" (R0). R1 wants an app that helps to actually use recipes rather than hoard them. R0 also notes an upside: browsing many recipes gives ideas for experiments.
- **A light user won't install a separate app.** R5 cooks rarely, has few recipes and isn't ready to deal with a complex system.
- **Wishes:** save a recipe by link (R1), a photo of the finished dish (R1), a filter by cooking time (R1).

## Personas and problem statement

The answers fall into three groups. The target one is the **Collector**: 4 of 6 answers.

| Persona | Who | Needs | For MVP |
| --- | --- | --- | --- |
| Collector (R0, R1, R2, R3) | Cooks often: almost every day or several times a week. 50 to hundreds of saved recipes spread across 3–6 places. Has cooked a minority of them | Find saved recipes fast, clear the backlog, separate proven recipes | Primary |
| Practitioner (R4) | Cooks almost every day. 10–50 recipes, almost all tried | Complete recipes, own notes, scaling, convenience while cooking | Secondary |
| Occasional cook (R5) | Cooks less than once a week, few recipes | Save and find a recipe easily, without a complex system | Not a target |

R0's storage places were clarified in a follow-up: screenshots, saved Instagram posts and Telegram Saved Messages; she used a paper notebook until she moved. In the survey she ticked only the first two.

**Problem statement (POV).** A person who cooks often and has been saving recipes in different places for years needs to quickly find a proven recipe by name or by the ingredients at hand. Today saved recipes get lost, and finding a new recipe online is easier than finding your own: the collection grows but isn't used.

**How might we…**

1. …make your own recipe faster to find than a new one in Google?
2. …help turn "a ton of recipes" into a short list of proven ones?
3. …make moving recipes from different places almost effortless?
4. …help choose a recipe for the ingredients at home?
5. …keep personal experience with a recipe: did I cook it, did I like it, what to change next time?

## Impact on requirements

Decisions made before the research were confirmed and stay: trash and bulk delete (H2), scaling servings (H5), import via an AI model (H7), categories. Changes proposed from the findings and the author's final decisions:

| Change | Evidence | Decision |
| --- | --- | --- |
| Search by several ingredients at once (all must be present) | H4: 6 of 6 | MVP |
| Personal note on a recipe ("less sugar next time") | R0, R1, R4 | MVP |
| Autosave of the whole book to a file on the phone (Chrome) and restore from it; manual export with a reminder in Firefox; help section on moving the book to another phone or browser | H8: nobody chose "only on the phone" | MVP |
| Warning about a possible duplicate when adding a recipe | R0, R3 | Nice to have |
| Cooking mode: tick off added ingredients, keep the screen on | R4 | Nice to have |
| A "Cooked" mark separate from favourites | H6: 4 of 6; R1, R2 | Rejected: liked → favourites, disliked → trash, the rest is found by search. H6 is covered by favourites and the personal note |
| Source fields: link and author/account | R1, R2, R3 | Rejected: in all six stories people remembered the dish or its main ingredient, so ingredient search is enough |
| Filter by cooking time | R1 | Rejected: real time depends heavily on skill. Time from the original recipe is shown for reference only |
| Cloud sync between devices | R1, R2 | Out of MVP: needs a server |
| Save a recipe by link | R1 | Out of MVP: a browser can't fetch another site without a server. Workaround: give the link to an AI model together with the prompt from the in-app help |
| Dish photos, ratings | R1 | Out of MVP |

The resulting requirements are in [../02-requirements/requirements.md](../02-requirements/requirements.md); decisions and their reasons are logged in [../02-requirements/decision-log.md](../02-requirements/decision-log.md).

## Limitations

These are qualitative signals, not statistics. They will be checked again in the usability test of the prototype.

- **Small sample of acquaintances.** 6 people including the project author. That is why results are given as "4 of 6", not percentages.
- **Checklist questions inflate numbers.** Ticking a plausible option is easy, so the unanimous 6 of 6 in Q6 may partly be an effect of the format. Stories from Q9 are more reliable, and for H1 and H4 they say the same.
- **Answers from R1–R5 are very similar in structure and wording.** R1 and R2 start their answer to Q10 with the same phrase, and the stories follow the same pattern. The author did not notice this while collecting the answers and found it only during analysis, so it can't be ruled out that some respondents used an AI model or paraphrased their answers. Conclusions that rest on the wording of these free-text answers are therefore weaker than those based on closed answers or on R0's own answers.
- **Q8 is about preference, not experience.** People predict their own behaviour poorly, so the H8 conclusion is the weakest.
