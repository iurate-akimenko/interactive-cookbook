# Demo recipe set

30 recipes from the author's own collection, used for the public demo of the app and as test data. The full collection (826 records) stays private; see decision D-21 in the [decision log](../../docs/02-requirements/decision-log.md).

## Format

[`recipes-demo.txt`](recipes-demo.txt) uses the same text format as the full collection, so the conversion pipeline from the [conversion spec](../../docs/02-requirements/recipe-conversion-spec.md) handles it the same way. The text was recognised from screenshots with OCR, so it contains recognition errors.

## What was changed

- **Records 1–4** are kept exactly as recognised: they are the golden set of the conversion pipeline.
- **Records 5–30** are cleaned by hand: calls to like and subscribe, author and repost credits, hashtags, greetings and personal stories were removed (decision D-20), along with interface remnants and emoji recognised as letters. Practical tips are kept.
- **Recognition errors are not corrected** ("74-16 штук", "2000" instead of 200 °C, "О.5" instead of 0.5): the app is expected to flag them for review.

## Selection

The set covers all twelve categories of the app and deliberately includes hard cases: two recipes in one record (2), missing quantities (4), no steps (1, 3, 12), an incomplete recipe cut off by the screenshot (6), and numbers broken by recognition (1, 7, 21, 27, 28).

## Sources

Recipe texts belong to their authors. They were published openly and are used here for non-commercial demonstration only; credits were moved out of the recipe text to this table. If you are an author and want your recipe removed, please open an issue.

| # | Recipe | Source |
| --- | --- | --- |
| 1 | Чебуреки | Recipe website, not identified |
| 2 | Тесто для чебуреков (с уксусом) | Recipe website, not identified |
| 3 | Варенье из яблок с апельсинами | 1000.menu |
| 4 | Манник | eda.ru |
| 5 | Сырники | cookpad.com |
| 6 | Японский хлеб Хоккайдо | Instagram, @ponomaryovaa89 |
| 7 | Мясо, запечённое с картофелем и чесноком | Instagram, author not identified |
| 8 | Фунчоза с курицей по-тайски | Instagram, @dorogoi_akhmed |
| 9 | Суп с морепродуктами | Recipe website, not identified |
| 10 | Хинкали | Instagram, @food_by_lana |
| 11 | Винегрет из печёных овощей | Instagram, author not identified |
| 12 | Соус тар-тар | Instagram, @roman_chef_cook |
| 13 | Трубочки с рыбой и авокадо | Instagram, @koster_chef |
| 14 | Салат с сёмгой и брюссельской капустой | Instagram, @sochetaizer |
| 15 | Торт без духовки | Instagram, @leila_recepty |
| 16 | Ганаш | Instagram, recipe credited to @liza_cake26 |
| 17 | Творожная запеканка | Instagram, author not identified |
| 18 | Тефтели из куриного фарша с грибами в сметанном соусе | Instagram, @ne_kuxarka |
| 19 | Брауни | Instagram, @oblomoffrecipe |
| 20 | Оладьи с рикоттой и слабосолёной рыбой | Instagram, @oblomoffrecipe |
| 21 | Картофельный гратен | Instagram, author not identified |
| 22 | Абрикосовый пирог | Instagram, author not identified |
| 23 | Скумбрия на овощной подушке | Instagram, @a_volshebnik |
| 24 | Тесто для пирожков | Instagram, author not identified |
| 25 | Хрустящие огурчики за 30 минут (заготовка) | Instagram, @recepti_natali |
| 26 | Куриный суп с сырными шариками | Instagram, author not identified |
| 27 | ПП-панкейки на кефире | Instagram, @ilinka_mandarinka |
| 28 | Домашний хлеб на дрожжах | YouTube, author not identified |
| 29 | Лимонный сироп | Instagram, @prostie_resepty |
| 30 | Салат с картофелем, яйцами и огурцом | Instagram, author not identified |
