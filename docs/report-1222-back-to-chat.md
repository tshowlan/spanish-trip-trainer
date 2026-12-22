# Back to chat: the five things the 12/22 intake rulings asked for (Code, v752)

Answers docs/rulings-1222-intake.md. Everything built from those rulings is staged. Two questions for you are at the end.

## 1. What BY TODAY does today

It does not move at one a day. It spreads the goal evenly over the days from the plan's start to the trip:

`pace = floor(goal sessions / days in the plan x days elapsed)`

- The plan starts at the later of the day the date was set and 42 days out (11/7), so BY TODAY never shows before the last six weeks. That part already matches your ruling.
- Inside a month the goal equals the days, so the pace is one a day. No difference.
- At six weeks: 30 sessions over 42 days is 5 a week. On day 14 BY TODAY sits at session 10; on day 28 at session 20.

**Staged as `pace-daily`:** BY TODAY moves one session a day from the plan's start (a Known session costs no day). On day 14 it sits at session 14, on day 28 at session 28, and it reaches FOR THE TRIP about twelve days before a trip six weeks off, then leaves as it does today.

## 2. Review at two a day, in the second week

Measured with the app's own composer and scheduler on a fresh learner with a gluten-free answer (30 sessions), a trip 21 days out, days 8 to 14. A review set is 8 items, about 15 to 18 exercises.

**The first finding is that pace is not what drives review. Wrong answers are.** A word answered right through its first session is asked about three times, and three right answers space it 3, then 7, then 17 days out. A learner who misses nothing has under one set due per day in week 2 at either pace (0 to 7 items due at two a day; 0 to 4 at one a day).

With misses, items due at the start of a day in week 2, averaged over three runs:

| Share of answers wrong | One a day, one set done daily | Two a day, one set done daily | Two a day, no review at all |
|---|---|---|---|
| 10% | 7 due (about 1 set) | 10 due (1 to 2 sets) | 37 due (5 sets) |
| 20% | 13 due (2 sets) | 31 due (4 sets), and climbing through the week | 61 due (8 sets) |
| 30% | 26 due (3 to 4 sets) | 60 due (8 sets), and climbing | 83 due (11 sets) |

So two a day roughly doubles the pile, as you expected. At 10% wrong, one set a day keeps up. At 20% and above, one set a day does not keep up at two a day: the pile grows every day of the week.

**What this model leaves out, so read the numbers as a guide:** a missed line asked again and answered right inside the same session (that would shrink the piles), and the fact that real misses cluster on hard lines. Tom's own share of right answers is on his phone; the Test Lab now reads it out, and I will redo the row that matches him.

## 3. The measured session length

Not confirmed yet. The session records with times live on Tom's phone, not in the repo. The Test Lab has a new readout (the middle session, the average, and the middle half, for chapter sessions and for reviews). The goal page says "about 6 minutes" as you wrote it until Tom sends the readout; I will then set the measured figure.

## 4. Frames holding more than three lines, in pack order

Today, with the staged three-per-kind change off:

**For every learner, one frame:**
- Help sentences, *necesito* (4): Necesito ayuda, por favor. · Necesito un médico. Urgente. · Necesito la policía. · Necesito un hospital, por favor.

**Only with dietary answers (all dietary lines are core by your ruling):**
- Counter sentences, *tiene* (2 for everyone, up to 5 more dietary): ¿Tiene algo sin gluten? · ¿Tiene algo sin lactosa? · ¿Tiene algo vegetariano? · ¿Tiene leche sin lactosa? · ¿Tiene cerveza sin gluten? · then for everyone ¿Tiene té con leche? · ¿Tiene agua sin gas?
- Your table lines, *lleva* (all dietary, up to 5): ¿Lleva frutos secos? · ¿Lleva marisco? · ¿Lleva huevo? · ¿Lleva gluten? · ¿Lleva carne?
- Your table lines, *hay* (all dietary, up to 4): ¿Hay algo sin gluten en la carta? · ¿Hay algo sin lactosa en la carta? · ¿Hay algo vegetariano en la carta? · ¿Hay contaminación cruzada?

With the staged change on, the retags and the hospital cut leave only *lleva* over three, and it is all dietary.

So under your new rule the only variation in the deck today is the fourth *necesito* line. Its first three in pack order are ayuda, médico, policía; hospital is the variation.

## 5. How review serves a line never met, and what Coverage counts

**Review never serves it.** A review picks only from items with at least one exposure. A line that was not in a play has none, so it cannot appear in review, however long the learner plays.

**How a line gets met today:** only by playing its session again. The composer takes three lines of a kind per play. Which three is a shuffle on a first play, not pack order; on a replay the unmet lines go first, and the row shows "· N new" until they are met.

**Coverage counts it before it is met.** Every line of a session is in Coverage's total. Once the session is done, a line with no record of its own still earns credit, at the session's baseline strength (at least 0.3). So an unmet variation in a finished session reads as covered.

**What your ruling therefore needs built, none of it started:**
1. The composer takes the first three of a frame in pack order on a first play, where it shuffles today.
2. Review gains a way to introduce a line with no exposure, as a build with its hint, once its frame has been played.
3. Coverage's total counts the core; a variation joins when met.
4. "Session done" already means its play was finished, so a session is done when its core is played with no change.
5. "· N new" is today driven by any unmet line in a done session; it would have to skip variations.

## Two questions for you

**A. Is the three-per-kind change still wanted as built?** It reaches your goal the old way: it cuts hospital and retags the dietary lines so every line fits a first play. Under core-first you said the retags "only keep the right three first". With one variation in the whole deck today, shipping it as built means hospital is cut, not moved to review. Ship it as is and add the review path when chapter 3 brings more variations, or hold it until the review path exists?

**B. Three checkmarks.** Tom had settled four. Your honesty rule takes "Be polite, and sound like yourself" off until chapter 3 is built, and I applied it. Chapters 1 and 2 do teach por favor, gracias, perdón and the polite asks. Is "Be polite" really chapter 3's alone, or should a politeness line stay with different words?
