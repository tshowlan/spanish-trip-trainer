# Tripfluent — Accounts, passes, and the paywall: what is decided (chat with Tom, 2026-12-29)

*Amended 2026-12-31 on Tom's word (docs/rulings-1231-review-and-passes.md): "keep what you played" is replaced by the phrasebook, and the pass is time, not a trip. This file is edited to match and is the current statement.*

*A strategy session, not a build order. Nothing here is built and the paywall is not being implemented yet. It records Tom's decisions so the next session does not rediscover them. Supersedes §8 of docs/rulings-1229-review-shapes.md (the account step). Not legal advice: Code reads Apple's current guidelines in full before building, and a privacy lawyer reviews once before the App Store launch.*

## 1. DECIDED

### Accounts
- **Optional.** The ask sits last in the intake, after the goal page, with "Not now". Tom's earlier "required" (12/28) is withdrawn.
- It is asked again where there is more to lose: at the end of chapter 1, and at purchase.
- At purchase an account is required on the web and offered, not forced, on iPhone.
- **With the account step:** a marketing-consent box, unchecked by default. It cannot be added to old accounts later.

### Free and paid
- **Free, for good:** all of chapter 1, including the dietary words, and review of it. Known. The dials and Stats.
- **Free as a taste:** The asks · Part 1.
- **Paid:** the rest of chapter 2 (dietary sentences included), chapter 3, and what comes after.
- The goal page keeps promising chapters 1 and 2. Free chapter 1 is the trial (Tom). Chapter 2's rows show on Learn from the first day, locked, so the wall is no surprise.

### What a pass does
One switch: **a pass is live or it is not.** While it is live, paid lines are active. An active line:
- can be met in new sessions;
- is served by review (Recommended, by place, by ask, the daily pick);
- counts toward the dials and the medal.

**The sentence a buyer can repeat (Tom, 12/31):** Chapter 1 is free for good. A pass opens everything else. When a pass ends, you keep your phrasebook, and the practice stops.

When the pass ends:
- **No paid session plays, finished or not.** There is no replay right.
- **The phrasebook stays.** A line or card shows in Phrases and in Read the cards if it is free, or met, or the pass is live. A met paid line keeps its sound. "Met" is the app's existing meaning: shown at least once in play. Marking a session Known does not meet its lines.
- A locked session shows its name, count, one-line summary, and six example words. No cards, no line list.
- Review runs on chapter 1. Paid lines keep fading on the clock and their records stay true. They are not served, not counted as due, and not counted in the dials.
- The dials read on free lines alone, the same ceiling as a free user, with a plain mark saying so. Tripfluent and a gold medal need a live pass at departure (Tom).
- Stats, medals, and the trip record are kept.

### The pass is time, not a trip (Tom, 12/31)
- While a pass is live, any trip the person sets is covered, a second one included. There is no lock on a second trip.
- A pass is checked against the server's clock when online.

### Compliance, built with the account step
1. A privacy policy: what is collected, why, who holds it, how to delete it.
2. A consent line and tap on the dietary screen. Celiac and allergy answers may be health data under GDPR.
3. In-app account deletion that removes the server copy, feedback text included. Apple requires it.
4. A copy of a person's data on request, by email.
5. Marketing consent as above, and an unsubscribe link in every email.
6. Data agreements accepted with Supabase and the email sender; the storage region chosen.
7. No ad or tracking tools.
8. A statement that the app is not for children.
- Sign-up email moves off Supabase's built-in sender before any public launch.

## 2. THE PASSES (confirmed by Tom, 12/29 evening)

| Pass | Price | Length | Kind |
|---|---|---|---|
| Week | $10 | 7 days | one-time, no renewal |
| Trip | $25 | 90 days | one-time, no renewal |
| Year | $65 | 365 days | to be settled at build: one-time or renewing |

- **Review by place with no live pass** runs on that place's chapter 1 words only.
- **Free trip days (Tom).** If the trip on file runs past a pass's end, the pass is extended: the week by up to 3 days, the trip pass by up to 7. Three guards, chat's:
  1. It is worked out once, at purchase, from the trip dates on file then. Changing the trip later does not move it.
  2. It is added to the end of the pass, with no gap and no restart. The extension is the days needed to reach the return date, capped at 3 or 7.
  3. The purchase screen shows the end date, free days included, and says plainly when a pass does not reach the return date and which pass would.
- The week still does not cover a full week's trip bought late. That is intended: the trip pass is the product for a trip.

## 3. THE SECOND TRIP

- A new trip with no live pass starts as the free tier, plus the phrasebook of paid lines already met.
- What brings a return buyer back, in Tom's order: chapter 3 and later content with the app's review holding it; the refresher plan that serves only what faded; the score. A second medal is the weakest pull.
- "Where to next?" is the selling moment: the head start shows what faded.

## 4. BUILD ORDER

1. **With the intake:** the account step, the consent box, the dietary consent line, deletion, the policy, production sign-up email.
2. **Before any payment:** the pass switch and everything in §1 that hangs from it, with passes granted by hand to an account. This makes the free and lapsed states playable and is how beta testers get in.
3. **Last, with the App Store submission:** the purchase itself, and the end-of-chapter-1 screen.

- **Why grants by account and not a code box:** Apple's guideline 3.1.1 bars an app's own unlock mechanisms, license keys among them. A code field is fine in the web beta and has to be out of the App Store build. A grant on the server needs no screen and breaks no rule.

## 5. NOTES, REASONS, AND WHAT IS STILL OPEN

**Reasons worth keeping**
- **No monthly price.** Chapter 2 is about fifteen sessions, so a $10 month would finish it and undercut the $25 pass. $15 for two weeks fails the same way. $10 for one week does not: the pass costs two and a half weeks and lasts thirteen.
- **The week is sold as the pass for cramming.** Its description says so.
- **Rushing earns nothing.** With no replay right, there is no reason to race through sessions before a pass ends.
- **Why review follows the pass.** Once the sessions are played, the app holding them is what the pass sells. It cannot stop for free users, because review of chapter 1 is the free product.
- **A free user cannot reach Tripfluent.** Readiness is 40% coverage, 40% retention, 20% recency, and Tripfluent starts at 85, so it takes coverage of 62.5% or more even with the other two perfect.
- **Purchases.** On iPhone, Apple's in-app purchase is the route for unlocking content. Whether a web checkout link may stand alone on the US storefront was not clear from chat's reading.
- **California.** The CCPA's thresholds (about $26.6 million in revenue, or the data of 100,000 California consumers traded, or half of revenue from selling data) are far off. The compliance list covers what it would ask anyway. GDPR is treated as applying if the app is offered in EU storefronts.
- **Email.** Sign-up email needs a real sending service before launch. Marketing and reminder email waits until there are users; no tool is chosen.

**The end of chapter 1 (outline only, not written)**
What chapter 1 gave them; what chapters 2 and 3 add, in the intake's checkmarks; the dial as the honest tease, since it tops out; the passes; "Not now". The account is asked here again.

**Open**
1. Whether the year pass renews.
2. Closed 12/31: with no replay right, beta testers keep the phrasebook of what they met, like anyone else.
3. Back from Code when this is built: chapter 1's share of coverage, to confirm the ceiling above.
4. The words: the lock on chapter 2's rows, the mark on a dial that reads on chapter 1 alone, the purchase screen, the end of chapter 1.

## → decisions.md

- 2026-12-29 — Accounts are optional: asked last in the intake with "Not now", again at the end of chapter 1 and at purchase. Marketing consent is collected at sign-up.
- 2026-12-29 — Free: chapter 1 and its review, Known, the dials, Stats, and The asks · Part 1 as a taste. Paid: the rest of chapter 2 (dietary sentences included) and later chapters.
- 2026-12-29 — A paid line is active only while a pass is live: met, reviewed, and counted in the dials and the medal. After a pass ends, no paid session plays; the person keeps the phrasebook of what they met (amended 12/31).
- 2026-12-29 — Passes: week $10 (7 days), trip $25 (90 days), year $65. Week and trip are one-time. A pass is extended for a trip that runs past it, by up to 3 days (week) or 7 (trip), fixed at purchase.
- 2026-12-29 — With no live pass, review by place runs on chapter 1 words only.
- 2026-12-29 — Build order: account and privacy pieces with the intake; the pass switch with hand grants before any payment; purchase last.

## → STATUS.md (prepend)

2026-12-29 — Chat with Tom: accounts, passes, and the paywall decided in outline (docs/rulings-1229b-accounts-and-passes.md). Nothing built; the paywall is not being implemented yet. Passes confirmed (week, trip, year; free trip days). Open: whether the year renews. Next when called: the pass switch with grants by account, so the free and lapsed states can be played.
