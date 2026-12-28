# Back to chat: the requirements table, audited against the pack (Code, 2026-12-28)

*Answers the "Back from Code, once" in docs/rulings-1228-places.md §2. Built staged in v765; nothing here is live.*

## TL;DR

- **Your table is right about each place's own word sessions. It is wrong that other places are never requirements.** By your own test, six of the eight sentence sessions say a word that first gets its card at another place.
- **Help row:** Help words, and Street words.
- **No sentence session outside Paying says a price past ten or an hour.** Paying itself only *says* numbers from Numbers Part 1; the prices past ten are heard.
- I built your table plus what the test found, each addition marked AUDIT in the pack so you can strike any of them.

## How I ran it

- A word "gets its card" in a word session (every item there) or as a card item inside a sentence session.
- Sounds you'll say and Words you'll hear are never sources, as you ruled.
- For every sentence line I took each word the learner says and found the first session that cards it. Glue words (un, la, de, para, me and the like) are ignored.
- Words are matched by exact form with accents removed, so a plural of a carded word shows up as "no card". I list those apart.
- Run on a gluten-free profile with the number sessions on.

## (a) The Help row

Help sentences says: ayuda, médico, urgente, policía, emergencia, hospital (Help words), and **farmacia, cerca (Street words)**. No numbers.

## (b) Sessions missed for Street and Shop

| Session | Your row | Also said, and where it is first carded |
|---|---|---|
| Street sentences | Street words | entrada, libre (Signs you'll read); baño (Bathroom words); cuánto (Paying words) |
| Shop sentences | Signs, Days | cuánto, tarjeta (Paying words); para llevar (Counter words · Part 2) |

## (c) A price past ten or an hour, outside Paying

- **Said:** none, in any sentence session.
- **Heard:** Table sentences · Part 1 has the reply "¿Media o entera?" (a half portion, not a time; it matched on the word only).
- **Paying sentences itself:** the learner says dos, cincuenta, cien, all from Numbers · Part 1. The replies "Son doce con cincuenta", "Son cuarenta y seis con ochenta", "Son sesenta y cuatro" are heard.
- **So by the test as written, Paying needs no number session past Numbers 1 and 2.** I kept your row (Numbers past ten and both Prices parts) because the keypad asks the learner to tap in a price they hear, which they cannot do without those numbers. If "heard and must be acted on" is a third kind of word, the test wants one more line. Your call.

## (d) Lines that fail the test under your table

A said word whose first card is in a session your table does not list for that row:

| Session | Word(s) | First carded in |
|---|---|---|
| Counter sentences | gas, mesa, dentro | Table words · Part 1 |
| Counter sentences | tarjeta, efectivo | Paying words |
| Table sentences · Part 1 | copa | Counter words · Part 1 |
| Table sentences · Part 1 | vino, agua | Counter words · Part 2 |
| Table sentences · Part 2 | la cuenta | Paying words |
| Street sentences | entrada, libre / baño / cuánto | Signs / Bathroom words / Paying words |
| Shop sentences | cuánto, tarjeta / para llevar | Paying words / Counter words · Part 2 |
| Help sentences | farmacia, cerca | Street words |
| Paying sentences | café / todo | Counter words · Part 1 / Street words |

**Dietary, not built:** for a gluten-free learner "gluten" is carded in Table words · Part 2 and said in Counter and Shop sentences. A fixed table cannot see the profile. I left it out and am flagging it.

**One word carded later than it is said:** "aquí" is said in Shop sentences and gets its card inside Paying sentences, which comes after it in the pack.

**Said with no card anywhere** (so they ride the hint; tell me if any should not):
- Plurals of carded words: cañas, copas, vinos, taxis.
- The rest: algo, cerveza, croissants, chocolate, pagar, tomate, croquetas, ensalada, pedir, otra, vez, comer, postres, mapa, galletas, caja.

## What this means for the learner

With the audit rows in, someone new who goes further at one place plays most of chapter 1 first:

| Before | Sessions to play first |
|---|---|
| Counter sentences | 10 |
| Table sentences · Part 1 | 11 |
| Street sentences | 10 |
| Shop sentences | 11 |
| Help sentences | 8 |
| Paying sentences | 12 |

That is honest to the pack, but it means "go further at Table" is close to "do chapter 1". If you would sooner keep the place chains short, the other way is to move a card, not to drop a requirement: for example card "copa", "vino" and "agua" where Table first needs them.

## What I built (staged, v765)

- `PACK_REQUIRES` in curriculum.js: your table as ruled, plus the rows above marked AUDIT. The reader follows the chain, so a list does not repeat what its entries require.
- A place offers one session, the first unplayed in the chain. When it is not the place's own, "Needed before Table sentences." sits under it, with the real session's name.
- Tom asked for a guard on Journey too: a session with unplayed requirements opens a sheet that names the first one and plays it. No "play it anyway"; the way past is Known.

## Wanted from you

1. Strike any AUDIT row you do not want.
2. Rule the Paying numbers: does a heard price that must be tapped in create a requirement?
3. The words with no card: all fine to ride the hint?
4. A voice pass on the guard sheet. Code's draft: title "First: Bathroom words"; body "Table sentences · Part 1 uses words that are taught in 3 sessions you have not played. The first is Bathroom words. Already know them? Swipe that session on Learn and mark it Known."; buttons "Play Bathroom words" / "Not now".
5. Other draft lines on the place page: the labels "Go further here" and "Sessions here"; "Every session here is played."; the Review row's line "13 met here, 1 due"; a tile's line "13 of 50 met · 1 to review".
