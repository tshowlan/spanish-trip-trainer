# Tripfluent: the "does it look AI-made" audit (Code, 2026-11-30, build v665)

*The checklist is from unslop by Damir Sokolovsky (@heydamir), https://github.com/heydamir/unslop, CC BY 4.0. This page applies his list of signs to Tripfluent. Nothing in the app was changed.*

## The verdict

**The look is designed. The system under it is loose.** In the checklist's own terms this is "light slop": a screen that is mostly designed with some signs left. Its instruction for that case is to polish, keep the brand, and not redesign.

- **What a stranger would read as designed:** the Barcelona photo with the three dials, the lantern and the night, gold on navy, the countdown, plain specific copy ("Not a fluency app").
- **What a stranger could read as AI-made:** very heavy headings, small shouting capital labels, gold on nearly every number, pills, a glowing pulsing tile, emoji on the second screen, and spacing and sizes that are slightly different everywhere.

## How it was done

- Eleven screens at phone size (393 by 793), dark theme, in the preview: the welcome, two onboarding questions, Home, Learn, Stats, Profile, a new-phrase card, building a sentence, the quit sheet, the session's end. Screenshots are in `docs/unslop-audit/`.
- On each screen a script read every visible piece of text and every box: typeface, size, weight, capitals, colour, corner, shadow, gradient, animation, spacing.
- The whole stylesheet was counted too.
- Each finding is marked: **Accident** (nobody decided it), **Our own rule** (the design rulebook already says otherwise), **On purpose** (ruled by Tom or chat), or **Your call**.

**Not covered:** the light theme, anything in motion (the preview cannot play animation), the Phrases and Topics views, the account screens, a real phone.

## What already passes

| Sign on the checklist | Tripfluent |
|---|---|
| Purple or blue gradients, gradient text | none |
| Emoji in the interface | none, except flags and one onboarding screen |
| Hype words, exclamation marks, greeting headlines | none found on these screens |
| Fake data, unverified claims, "New" badges | none |
| Mixed icon sets | one icon set throughout |
| A product that could be any product | Home, Stats, and sessions could only be this app |

## Findings

### 1. The scales exist and are almost never used (Accident)

This is the largest finding and the one most likely to make screens feel uneven.

| What | Measured |
|---|---|
| Text sizes | 36 different sizes in the stylesheet. The app's own scale has 7 steps and is used 6 times out of 401 |
| Sizes on one screen | Home shows 15. Learn has text at 9.5px |
| Spacing | the app's own 4-point scale is used 3 times. About half of all spacing values are off it (7, 14, 6, 15, 10, 9, and 3 are the common ones) |
| Corners | 23 different hand-written radius values beside the 4 named ones |
| Letter spacing | 29 different values |
| Motion | 69 different durations and 14 different easing curves |
| Colours | 67 hex colours and 112 rgb values written straight into rules |

### 2. Type

| Finding | Where | Mark |
|---|---|---|
| Headings and numbers at weight 800 | onboarding questions (22px) and their options (17px), "Trip date", Home's dials, Stats' 91% (64px) and place scores, Profile's title, tier name, and every settings row title | **Our own rule**: the rulebook says 700 for headings and 800 only for labels under 12px |
| Small capital labels with wide spacing | MOMENTUM, RETENTION, NEXT SESSION, CHAPTER 1, BEST WITH SOUND, PLACES, TIME, NEW PHRASE, GOOD TO KNOW, HINT, YOU SAID, BUILD THE SENTENCE (30 rules) | **Your call**: the checklist's first type sign, and it is on every screen |
| Four typefaces | Plus Jakarta Sans (headings), Inter (small text), Playfair italic (the wordmark, door names), Source Serif 4 (chapter doors) | **Your call**: the first two are the most common defaults there are |
| Text inside some buttons is in no app typeface | Home's Next session tile, second line: it falls back to the phone's default | **Accident** |
| The trip date field | onboarding: the browser's default typeface, unlike everything around it | **Accident** |
| Numbers do not line up in columns | Stats (the setting that aligns digits is used once in the app) | **Accident** |
| Italic | the wordmark, narrative lines | **On purpose** (rulebook: narrative is italic) |

### 3. Colour, glow, and light

| Finding | Where | Mark |
|---|---|---|
| Gold on almost every number | Stats: 14 pieces of text in the accent colour, all six place scores, every bar of the chart | **Your call**: the checklist says the accent should mark one thing per screen |
| Six cards of the same size and layout | Stats, Places | **Your call** |
| A gold outline that glows and pulses forever | Home, the Next session tile | **Our own rule** says urgency "never loops". Tom tuned this pulse on 9/25, so it was wanted: the two disagree |
| The warm light on Home and under the tabs, the glow at the session's end, the gold launch | Home, tab bar, ceremony | **On purpose** (many rounds, ruled) |
| The triangle field behind sessions | every session screen | **On purpose** (the field is the identity) |
| The gold glowing selected card | Stats, Places | **Your call** |
| A sparkle before a line of text, a green dot before the time | Home | **Your call**: a sparkle is on the checklist by name |

### 4. Shape and spacing

| Finding | Where | Mark |
|---|---|---|
| Pills | the tab bar, "Low", "ES · ES", NEXT SESSION, HINT, the Journey / Topics / Phrases switch | **Your call** |
| Rows in one list with different heights | onboarding trip type (only the first option has a second line); Profile's rows | **Accident** |
| The lower half of the screen is empty | the welcome, onboarding questions, the new-phrase card | **Your call** |
| A streak flame reading 0 | top corner of the welcome, before anything has happened | **Your call** |

### 5. Copy

| Finding | Where | Mark |
|---|---|---|
| "the Progress tab" | Profile, twice. The tab is called Stats | **Accident** (wording to chat) |
| "handle taxis and hotel check-in" | the onboarding plan screen. The hotel desk was ruled out on 11/21 | **Accident** (wording to chat) |
| Emoji on six options | onboarding, "What kind of trip is it?", the second screen a new person sees | **On purpose** (the one written exception) and still the checklist's best-known sign: **Your call** |
| Arrows inside button labels | "Start my first lesson →", "Continue →", "I'm in →" | **Your call** |
| A change with nothing to compare it to | Home: "−2" under Momentum, "+1" under Retention | **Your call** |
| Titles and lines that end in a period | most titles ("How a price is built.") | Chat's writing style, not a written rule. The checklist says short titles take no period: **Your call** |

### 6. Motion

| Finding | Where | Mark |
|---|---|---|
| A bounce at the end of a press | answer choices, matching tiles, word tiles, number chips, keypad keys (5 rules) | **Our own rule**: overshoot is "banned from the calm vocabulary" |
| Catch-all transitions | the toast, the toggle | **Accident** |
| The push-down press itself | every raised control | **On purpose** |
| The flame under the tabs moving all the time | every tab | **On purpose** (the pilot light), though the rulebook also says "zero ambient animation" |

## What I would do, in order

1. **Fix the plain accidents, staged, no look decision needed:** the button typeface, the date field, numbers that line up, the two catch-all transitions, the bounce (same travel, no overshoot), and the two stale lines once chat words them.
2. **Mock the type questions for you:** three or four typeface pairings, heading weight 800 against 700 and 600, and the capital labels against plain ones. On the real Home, a real session, and Stats, side by side.
3. **Put sizes, spacing, and corners onto the app's own scales, one screen at a time,** with a before and after picture each, staged. This is the step that removes the "slightly off everywhere" feeling.
4. **Take the screen-level calls with chat:** onboarding (emoji, the empty half, the 0 flame), Stats (gold everywhere, six equal cards), Home (the pulse, the sparkle, the pills).

## The calls, for Tom and chat

1. **Typefaces:** keep Plus Jakarta Sans and Inter, or see mocks of others?
2. **Heading weight:** the rulebook says 700; the app uses 800. Which is right?
3. **Capital labels:** keep, soften, or drop?
4. **The Next session pulse:** keep the loop or pulse once, as the rulebook says?
5. **Stats:** should gold mark everything, or only the one number that matters?
6. **Onboarding:** the emoji, the empty lower half, and the 0 flame on the first screen.
7. **Home's small marks:** the sparkle, the pills, the bare "−2" and "+1".
8. **Arrows in button labels, and periods on short titles:** keep or drop?

## Added 2026-12-01: an outside read of the new-word card

Tom showed the new-word card to his partner and to a chat with no project context. Checked against the app:

| Their point | Checked | Mark |
|---|---|---|
| The triangle background hurts the grey lines | Measured (dark theme, phone size, the field redrawn pixel by pixel behind each line): the worst spot behind any grey line is 6.7 to 1, most are 7.5 to 1. The usual minimum for small text is 4.5 to 1. The numbers pass with room. A busy texture can still feel heavier than the numbers say | **On purpose** (the field), contrast passes |
| The capital gold label is a common AI default | Same as finding 2 above. Tom ruled 11/30: capitals stay | **Ruled** |
| Everything sits in the top half | Same as finding 4 above (the empty lower half) | **Your call**, still open |
| Seven lines in about five styles | Same as finding 1: the card uses eight text sizes | **Accident**, the scales step |
| The answer is on screen, so the question tests nothing | By design: an introduction is never a test (Tom 10/4); the tap is not graded | **On purpose** |
| The sound button and its hint disagree | New. The round button plays the word; the hint beside it ("Tap the sentence to hear it in context") is about the underlined sentence above. A stranger read the hint as the button's caption | **Your call** (layout and wording to chat) |

## Added 2026-12-01: the blurbs under Stats' section titles (Tom, from his phone)

Tom: the grey sentence under each section title reads as vibe coded; apps normally put a small icon beside the title that opens the definition.

- **The pattern:** capital label, grey two-line sentence, card, four times in a row (Places, Time, By exercise, Best sessions). The repetition is what reads as a template. Not in the first audit. **Your call**, Code agrees.
- **The four lines hold three different things:** a definition ("What you got right in the last 14 days..."), an instruction ("Tap a place to see what is pulling it down", "Tap to see the month"), and meaning the figures do not carry themselves ("down 26" and "37 s over" only make sense after reading the line above).
- **Proposed:** an info mark beside each title that opens the definition in a sheet (the app already has both pieces); the tap instructions move into the controls (Time already shows "The month" on its card); the figures say what they compare with. Mock first; wording is chat's.
- **Seen in the same screenshot, for the list:** (1) Time's blurb scrolls under the clear top bar and shows through the wordmark. (2) Best sessions lists three rows that all end in "over" (slower than usual): correct by the ranking, odd under the word Best.

## Added 2026-12-01: onboarding

Tom: onboarding needs a full redesign (very old; many things have changed since it was designed). Its audit items (call 6, the uneven rows, the stale plan-screen line) move to that redesign and are not fixed one at a time. The scales pass skips onboarding.

## Added 2026-12-02: why a short list of sizes, and the proof (Tom's question)

Tom picked a type scale of seven sizes (11, 13, 15, 18, 22, 28, 38) and then asked for the proof: why not many sizes, sources, and whether major apps work this way. The full answer, with drawn examples, is the "Why a short list of sizes" section of the audit page. In short:

**What the evidence is and is not.** No study shows seven sizes beat twelve. The case is three pieces of reasoning plus what the phone makers do.

1. **Size is a signal, so equal things should be equal.** NN/g: "size can be used as a marker for importance." The four tabs' titles are 28, 24, 26, 26: three sizes for one rank, none chosen. In Apple's own apps a main screen's title is one size (34 before scrolling). A fair second reading: "Spain" is a headline, not a title, so it stays 28 and Learn, Stats, Profile all take 22. Staged: 28 for all, because 26 is nearer 28.
2. **A difference too small to read as meant reads as a slip.** The small labels came in 10, 10.5, 11, 11.5. On the scale each step is about 1.2 times the last, so every step can be seen. unslop: "A few sizes from a scale"; "equal things have equal sizes".
3. **There is a floor.** Apple's minimum for iOS is 11 points. The app had 9.5 and 10.

**The phone makers.** Apple's iOS text styles: 34, 28, 22, 20, 17, 17, 16, 15, 13, 12, 11 (eleven styles, ten sizes, for every app). Five of Tripfluent's seven are on that list (11, 13, 15, 22, 28). Google's Material 3 names fifteen styles in five groups (its size table would not load, so no numbers). NN/g is stricter: "Use no more than 3 sizes" on one screen. Duolingo's, Spotify's, and Airbnb's own published scales were not found; third-party write-ups disagree with each other and are not quoted.

**Apple's App Store, measured (Tom's two screenshots of the Today tab, 12/2).** From letter heights, give or take a point: 34 (the title Today), 28 (both card headlines), 22 (a section heading), about 16 to 17 (app names, body, Get), 15 and 13 (capital labels), 13 (every grey second line), 10 ("In-App Purchases" and the tab labels). About seven sizes over two full screens, all from Apple's list; one rank, one size. It goes under 11 in two places, the fine print and the tab labels: the floor is guidance Apple relaxes for the least important text. Tripfluent's 9.5 capital tag and 10 tab labels are the same kind of exception.

**Tom's two catches, the gold tag inside a row.** Raising the tag from 9.5 to 11 beside an 11 grey line made the tag read bigger (capitals at 11 stand 8.2px, the line's digits 7.7). Growing the line to 13 restored the balance but made tiles 3.5px taller and wrapped "7 words · BEST WITH SOUND · 7 to review" on his phone. The measurement settles it: capitals at 9.5 stand 7.1px, level with the 11 line's tall letters, so the tag was never harder to read than its neighbours. A floor on size is a floor on letter height. The row stays as live; 9.5 is the one named size off the scale (`--type-1-caps`), only for a capital tag inside an 11px line. Standalone marks (NEXT, BY TODAY, FOR THE TRIP) go to 11. Code's two misses: applying the number without measuring the letters, and checking wrap on a made-up learner ("7 new") instead of the longest real line ("7 to review").

**Where it matters.** Visible: the titles agreeing, standalone labels no smaller than 11. Not visible one at a time: 10.5 to 11, a gap from 7 to 8. Those are housekeeping whose value is that later screens are built from seven sizes. A smaller version (floor and titles only) is a fair call.

Sources, read 12/2: Apple HIG Typography (developer.apple.com/design/human-interface-guidelines/typography); NN/g, Visual Hierarchy in UX (nngroup.com/articles/visual-hierarchy-ux-definition); Erik Kennedy, iOS Font Size Guidelines (learnui.design/blog/ios-font-size-guidelines.html); Android Compose Material 3 Typography reference; unslop SKILL.md (github.com/heydamir/unslop).

