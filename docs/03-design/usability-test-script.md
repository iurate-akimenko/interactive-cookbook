# Usability test: moderator script and task cards

The test is run in Russian. Text to say to the participant is given in Russian, followed by an English translation in italics. Moderator notes are in English. Screen IDs (S01…) refer to the Penpot prototype; the tasks and success criteria are explained in the [test plan](usability-test-plan.md).

## Moderator rules

- **Don't help, don't explain.** If asked "what do I press?", answer with a question: «А как вы думаете?» *(What do you think?)*. Give a hint only if the participant is stuck for about a minute or asks to give up; mark the task **H**.
- **Keep them talking.** If they go quiet: «Что вы сейчас видите? Что ожидаете?» *(What are you looking at? What do you expect?)*.
- **Don't defend the design.** Criticism is data. «Спасибо, это очень полезно» *(Thank you, that's very useful)* — and move on.
- **Neutral words.** Don't say the labels on the screen ("filter", "trash", "review") before the participant does; the task cards avoid them too.
- **Note the first tap.** Where someone taps first shows what they expect, even if they correct themselves.
- **Ask the SEQ question after every task,** before discussing it.

## Before the session (5 min)

> Спасибо, что согласились помочь. Я делаю приложение для хранения рецептов на телефоне, и сегодня мы проверяем его черновой макет. Проверяем макет, а не вас: если что-то непонятно, это проблема макета, и именно это мне важно найти. Правильных и неправильных ответов нет.
>
> *Thank you for agreeing to help. I'm making an app for keeping recipes on your phone, and today we're testing a rough mock-up of it. We're testing the mock-up, not you: if something is unclear, it's the mock-up's problem, and that's exactly what I want to find. There are no right or wrong answers.*

> Это набросок: он серый, и нажимаются не все места. Если ничего не происходит, это нормально, скажите, чего вы ожидали. Печатать текст в макете нельзя, в таких местах я подскажу, что представить.
>
> *It's a sketch: it's grey, and not everything is clickable. If nothing happens, that's fine — tell me what you expected. You can't type in the mock-up; in those places I'll tell you what to imagine.*

> Пожалуйста, думайте вслух: говорите, что видите, что ищете, что собираетесь нажать и чего ждёте. Это самое ценное для меня.
>
> *Please think aloud: say what you see, what you're looking for, what you're about to tap and what you expect. That's the most valuable part for me.*

> Можно я запишу экран и звук? Запись нужна только мне для заметок, никуда не попадёт и будет удалена после отчёта. Можно остановиться в любой момент.
>
> *May I record the screen and audio? The recording is only for my notes, won't go anywhere and will be deleted after the report. You can stop at any time.*

**Warm-up questions** (record the answers in the notes; they help interpret the results):

1. Как часто вы готовите? *(How often do you cook?)*
2. Где у вас хранятся сохранённые рецепты и примерно сколько их? *(Where do you keep saved recipes, and roughly how many are there?)*
3. Пользуетесь ли вы чат-ботами вроде ChatGPT? Для чего? *(Do you use chatbots like ChatGPT? What for?)*

Then give the phone with S01 open.

> Представьте, что вы уже перенесли в это приложение все свои рецепты, их тут больше восьмисот. Сначала просто посмотрите на экран и скажите, что здесь можно делать.
>
> *Imagine you've already moved all your recipes into this app — there are over eight hundred. First just look at the screen and tell me what you can do here.*

Don't let them tap yet. 1–2 minutes of first impressions; note what they notice and what they don't.

## Tasks

After each task ask the SEQ question:

> Насколько легко или трудно было это сделать, от 1 — очень трудно до 7 — очень легко?
>
> *How easy or difficult was that, from 1 — very difficult to 7 — very easy?*

### T1. Cooking from what's at home · start S01

> Дома есть курица и сметана. Найдите, что из ваших рецептов можно из этого приготовить.
>
> *You have chicken and sour cream at home. Find what you can cook from them among your recipes.*

- When they tap the ingredient field (→ S02): «Представьте, что вы ввели курицу и сметану и начали печатать „гри“» *(Imagine you've entered chicken and sour cream and started typing "gri")*.
- If they tap the title search (no transition), note it as the first tap and wait.
- **Follow-up (comprehension):** «Что показывает этот список? В этих рецептах есть оба продукта или хотя бы один?» *(What does this list show? Do these recipes have both products or at least one?)*
- **Follow-up (RQ1, morphology):** «Если в рецепте написано „куриное филе“, должен ли он найтись по слову „курица“?» *(If a recipe says "chicken fillet", should it be found by the word "chicken"?)* Record the answer verbatim.

### T2. Narrowing the list · start S01

> Хочется чего-нибудь к чаю. Сделайте так, чтобы в списке остались только выпечка и десерты.
>
> *You'd like something sweet with tea. Make the list show only baking and desserts.*

- When S03 opens: «Представьте, что вы уже выбрали „Выпечка“ и „Десерты“» *(Imagine you've already selected "Baking" and "Desserts")* — the two categories are pre-selected in the mock-up and not clickable.
- Success: S03 opened, both categories understood as selected, "Показать 64" tapped (returns to the unfiltered S01; the task ends there).
- On S03 ask: «Если выбраны две категории, что попадёт в список и в каком порядке?» *(If two categories are selected, what will be in the list and in what order?)* — record whether they expect both (AND), either (OR), or full matches first (relevance).

### T3. Nothing found · start S04 · *optional*

The moderator opens S04 (flow `RU · T3 (S04 Ничего не найдено)`).

> Вы искали пахлаву среди выпечки и десертов, и ничего не нашлось. Вернитесь ко всем рецептам.
>
> *You were looking for baklava among baking and desserts, and nothing was found. Get back to all recipes.*

- Success: "Сбросить фильтры" or "Сбросить всё". Note if they try the search field "×" first — it clears only the text.

### T4. More guests · start S06

The moderator opens S06 (flow `RU · T4/T6 (S06 Рецепт)`).

> Вы собираетесь готовить сырники, но гостей будет вдвое больше, чем обычно. Сколько понадобится творога?
>
> *You're going to make syrniki, but there will be twice as many guests as usual. How much cottage cheese will you need?*

- Success: "×2" (→ S07), answers "1000 g / a kilo".
- Then: «А теперь вернитесь к исходному рецепту» *(Now go back to the original recipe)* — "Сбросить" or "×1" (→ S06).
- **Follow-up (verbal only):** «Ничего сейчас не нажимайте — как вы думаете, если закрыть этот рецепт и открыть его завтра, какие будут количества?» *(Don't tap anything now — if you close this recipe and open it tomorrow, what amounts do you think it will show?)* — expected: the original ones.

### T5. A strange mark · start S01

> У некоторых рецептов в списке есть значок с восклицательным знаком. Как вы думаете, что он значит? Разберитесь с рецептом манника.
>
> *Some recipes in the list have a mark with an exclamation point. What do you think it means? Deal with the "Mannik" recipe.*

- Ask about the mark *before* they open the recipe; record the guess.
- Success: opens "Манник" (→ S08), explains the reason in their own words, taps "✓ Проверено" (→ S08b).
- **Follow-up on S08b:** «Что изменилось на экране? И что будет, если нажать „Да, следующий“ или „Нет, остаться“?» *(What changed on the screen? And what happens if you tap "Yes, next" or "No, stay"?)* — expected: the warning is gone, original text collapsed, scaling unlocked; stays on the recipe or moves to the next unreviewed one.
- Note whether they notice that scaling is locked before review and whether they want to edit the recipe first. "Править" and "Оригинал" inside the banner aren't linked: if they tap "Оригинал", let them know they can scroll down to see the original text, and don't count the hotspot flash as a wrong tap or a hint.

### T6. Deleting by mistake · start S06

The moderator opens S06 (flow `RU · T4/T6 (S06 Рецепт)`).

> Этот рецепт вам больше не нужен — удалите его.
>
> *You no longer need this recipe — delete it.*

After S10 appears, right away:

> Ой, вы передумали. Верните его.
>
> *Oops, you've changed your mind. Bring it back.*

- Success: Trash icon in the top bar (→ S10) → "ОТМЕНИТЬ" (→ S01).
- **Follow-up:** «А если бы вы заметили это только через час?» *(What if you noticed it only an hour later?)* — do they know about the trash?

### T7. A big clean-up · start S01 · *optional*

> В списке много лишнего. Как бы вы удалили сразу несколько рецептов? Покажите, где бы вы это сделали.
>
> *There's a lot of clutter in the list. How would you delete several recipes at once? Show me where you'd do it.*

- Record the answer and the gestures they try: long press, a menu, swipe, a "select" button. **This answer is the main data:** the prototype can't do a long press.
- Then the moderator taps the "Брауни" card to open S11: «Допустим, вы попали сюда» *(Let's say you got here)*. Ask what the screen shows, then: «Удалите выбранные» *(Delete the selected ones)* — "Удалить (3)".
- S10 then says «Сырники» — a prototype artefact; don't discuss it.

### T8. Deleted a few days ago · start S01

> Несколько дней назад вы удалили рецепт сырников, а теперь он снова нужен. Найдите его.
>
> *A few days ago you deleted the syrniki recipe, and now you need it again. Find it.*

- Success: "☰" (→ S05) → "Корзина" (→ S12), points at or taps "Восстановить". "Восстановить" isn't linked: if they tap it, say «Отлично, рецепт вернулся в книгу» *(Great, the recipe is back in the book)* and don't count the hotspot flash as a wrong tap or a hint.
- Then: «Теперь удалите всё, что там лежит, насовсем» *(Now delete everything in there for good)* — "Очистить корзину" (→ S13).
- **Follow-up on S13:** «Что произойдёт, если нажать „Удалить“? Можно ли будет вернуть?» *(What will happen if you tap "Delete"? Can it be undone?)* Then "Отмена".

### T9. A recipe from a screenshot · start S01

> У вас в галерее есть скриншот рецепта хинкали из Инстаграма. Добавьте этот рецепт в книгу. Можно пользоваться чат-ботом, например ChatGPT.
>
> *You have a screenshot of a khinkali recipe from Instagram in your gallery. Add this recipe to the book. You can use a chatbot such as ChatGPT.*

- Success: "+" (→ S14). Ask them to retell the 3 steps in their own words before tapping anything. "Копировать" and "Посмотреть" aren't linked: if they tap them, don't count the hotspot flash as a wrong tap or a hint.
- «Представьте, что вы распознали в чат-боте сразу несколько скриншотов и скопировали ответ» *(Imagine you've recognised several screenshots in the chatbot and copied the answer)* — "Вставить результат" (→ S15) → "Проверить" (→ S16).
- **Follow-up on S16:** «Что сейчас произойдёт с каждым рецептом? Чем отличаются „Манник“, „Брауни“ и рецепт 4? И что изменится, если включить переключатель под „Брауни“?» *(What will happen to each recipe now? What is the difference between "Mannik", "Brownie" and Recipe 4? And what changes if you turn on the toggle under "Brownie"?)* Then "Импортировать (2)".
- Note: do they understand what a "промпт" (prompt) is; would they actually do this with a chatbot.

### T10. English interface · start S01 · *optional*

> Представьте, что вы хотите переключить интерфейс книги на английский язык. Сделайте это и откройте любой рецепт.
>
> *Imagine you want to switch the book's interface to English. Do that and open any recipe.*

- Success: "☰" (→ S05) → "EN" (→ EN-S01) → taps "Абрикосовый пирог" (→ EN-S06) or "Манник" (→ EN-S08).
- **Follow-up:** «Всё ли понятно в английском интерфейсе? Нормально ли, что текст самого рецепта остался на русском?» *(Is everything clear in the English UI? Is it OK that the recipe text itself stayed in Russian?)* — checks AC-18.2.

## Final questions (5–10 min)

1. Что было самым непонятным или неудобным? *(What was the most confusing or inconvenient?)*
2. Что понравилось? *(What did you like?)*
3. Чего вам здесь не хватило? *(What was missing for you?)*
4. Стали бы вы переносить сюда свои рецепты? Что для этого должно быть? *(Would you move your recipes here? What would it take?)*
5. Если бы приложение хранило рецепты только на телефоне и в файле на нём же, вас бы это устроило? *(If the app kept recipes only on the phone and in a file on it, would that be OK for you?)*

> Спасибо большое, это очень помогло.
>
> *Thank you very much, this helped a lot.*

Questions 4 and 5 are about attitudes, not behaviour; record them separately from the task observations, as in the interview guide.

## Task cards

To read aloud and leave in front of the participant (printed, or in a chat message during a video call). One card per task. The cards describe goals and don't name buttons or screens; category names are the only screen words they use.

---

**Задание 1.** Дома есть курица и сметана. Найдите, что из ваших рецептов можно из этого приготовить.

---

**Задание 2.** Хочется чего-нибудь к чаю. Сделайте так, чтобы в списке остались только выпечка и десерты.

---

**Задание 3.** Вы искали пахлаву среди выпечки и десертов, и ничего не нашлось. Вернитесь ко всем рецептам.

---

**Задание 4.** Вы собираетесь готовить сырники, но гостей будет вдвое больше, чем обычно. Сколько понадобится творога?

---

**Задание 5.** У некоторых рецептов в списке есть значок с восклицательным знаком. Как вы думаете, что он значит? Разберитесь с рецептом манника.

---

**Задание 6.** Этот рецепт вам больше не нужен — удалите его.

---

**Задание 7.** В списке много лишнего. Как бы вы удалили сразу несколько рецептов? Покажите, где бы вы это сделали.

---

**Задание 8.** Несколько дней назад вы удалили рецепт сырников, а теперь он снова нужен. Найдите его.

---

**Задание 9.** У вас в галерее есть скриншот рецепта хинкали из Инстаграма. Добавьте этот рецепт в книгу. Можно пользоваться чат-ботом, например ChatGPT.

---

**Задание 10 *(дополнительно)*.** Переключите интерфейс книги на английский язык и откройте любой рецепт.

---
