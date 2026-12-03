# builds index.html: every screenshot with numbered dots, each dot matched to a numbered finding beside it
import html
A, R, P, C = "accident", "rule", "purpose", "call"
LABEL = {A: "Accident", R: "Against our own rule", P: "On purpose", C: "Your call"}
screens = [
 ("welcome", "The welcome", "01-welcome.jpg", "The first thing a new person sees.", [
  (83, 3, C, "A streak flame reading 0", "It counts something that has not started yet."),
  (50, 74, C, "The lower half of the screen is empty", "One card and one button, then nothing."),
  (50, 9.3, P, "The italic in the wordmark", "The brand. Kept."),
 ]),
 ("trip", "Onboarding: where and when", "02-onboarding-trip.jpg", "", [
  (88, 12, R, "The question is at the heaviest weight (800)", "The rulebook says 700 for headings and 800 only for labels under 12px."),
  (28, 47, R, "“Trip date” is at 800 too", "Same rule."),
  (60, 52.7, A, "The date field is in no app typeface", "It shows the phone’s default letters, unlike everything around it."),
  (50, 80, C, "The lower half is empty again", ""),
 ]),
 ("triptype", "Onboarding: what kind of trip", "03-onboarding-triptype.jpg", "The second question. The one screen in the app with emoji.", [
  (5.5, 13.2, C, "Emoji on all six options", "Written down as the one allowed exception. It is also the best-known sign on the checklist."),
  (47, 19.3, A, "Only the first option has a second line", "So the first row is taller than the other five."),
  (67, 36.6, R, "Option titles at weight 800", "Rulebook: 700."),
 ]),
 ("home", "Home", "05-home.jpg", "Fifteen different text sizes on this one screen.", [
  (62, 8, P, "The photo and the warm light", "The app’s one rich moment. Ruled over many rounds."),
  (50, 21.5, R, "The dial numbers at weight 800", "Rulebook: 700."),
  (30, 35.3, C, "Small capital labels", "MOMENTUM, RETENTION, NEXT SESSION."),
  (24, 38.3, C, "−2 and +1 with nothing to compare them to", "The checklist asks that a change says what it is measured against."),
  (59, 40.2, C, "“Low” in a pill", "One of five pills on this screen."),
  (93, 47, R, "The gold outline glows and pulses without stopping", "The rulebook says urgency “never loops”. You tuned this pulse on 9/25, so the two disagree."),
  (59, 59, A, "This line is in no app typeface", "Text inside this button falls back to the phone’s default."),
  (15, 75, C, "A sparkle before the line, a green dot before the time", "A sparkle is on the checklist by name."),
  (50, 91, C, "The tab bar is a floating pill", ""),
 ]),
 ("learn", "Learn", "06-learn.jpg", "The calmest screen. Every row is the same height.", [
  (25.5, 19.3, C, "Small capital label", "CHAPTER 1."),
  (62, 58.7, A, "Capital text at 9.5px", "BEST WITH SOUND. The smallest text in the app; the checklist’s floor is 11px."),
  (95, 14, C, "A pill switch", "Journey, Topics, Phrases."),
 ]),
 ("stats", "Stats", "07-stats.jpg", "The screen closest to the dashboards the checklist was written for.", [
  (69, 17.5, R, "91% at weight 800, 64px", "Rulebook: 700."),
  (78, 25.8, C, "Small capital labels", "RIGHT IN THE LAST 14 DAYS, PLACES, TIME."),
  (90, 53.7, C, "Every score is gold", "Fourteen pieces of text in the accent colour. The checklist says the accent should mark the one thing that matters."),
  (50, 57.2, C, "Six cards of the same size and layout", ""),
  (6, 43.6, C, "The selected card glows", ""),
  (93, 85.5, C, "Every bar is gold", "Nothing leads, such as today."),
  (27.5, 68.3, A, "Numbers are not set to line up in columns", "The setting that aligns digits is used once in the whole app."),
 ]),
 ("profile", "Profile", "08-profile.jpg", "", [
  (93.5, 19.2, A, "“the Progress tab”", "The tab is called Stats. It is said again under Group mode. Wording goes to chat."),
  (60, 26.4, R, "Row titles at weight 800", "Every settings row, and “Newcomer” above them. Rulebook: 700."),
  (50, 45.2, A, "Rows of different heights", "79, 67, and 80 points in one list."),
 ]),
 ("card", "A new phrase", "09-session-card.jpg", "Session screens are the most disciplined: three text colours, weights 400 to 600.", [
  (29, 11.2, C, "Small capital labels", "NEW PHRASE, GOOD TO KNOW."),
  (88, 14.5, P, "The triangle field", "The app’s identity inside a session. Kept."),
  (50, 76, C, "The lower half is empty", ""),
 ]),
 ("build", "Building a sentence", "10-session-build.jpg", "", [
  (30, 14.4, C, "Small capital label", "BUILD THE SENTENCE · AT THE COUNTER."),
  (88, 14.2, C, "“HINT” in a pill", ""),
  (93.5, 43.6, R, "Tiles bounce at the end of a press", "Not visible in a still picture. The rulebook bans overshoot; five kinds of control have it."),
  (50, 91, P, "The push-down button", "The app’s own press. Kept."),
 ]),
 ("quit", "The first card and the leave sheet", "04-first-card-quit-sheet.jpg", "Nothing flagged on the sheet itself.", [
  (28, 11.2, C, "Small capital label", "NEW WORD."),
 ]),
 ("end", "The session’s end", "11-session-end.jpg", "A still from the middle of the animation; the preview cannot play it, so the motion was not judged.", [
  (66, 3, P, "The glow", "Ruled over many rounds."),
  (71, 8.4, C, "Small capital label", "THAT’S THE SESSION."),
 ]),
]
calls = [
 ("Typefaces", "Keep Plus Jakarta Sans and Inter, or see mocks of others?", ["home", "stats"]),
 ("Heading weight", "The rulebook says 700; the app uses 800. Which is right?", ["trip", "stats", "profile"]),
 ("Capital labels", "Keep, soften, or drop?", ["home", "stats", "card"]),
 ("The Next session pulse", "Keep the loop, or pulse once as the rulebook says?", ["home"]),
 ("Gold on Stats", "Should gold mark every number, or only the one that matters?", ["stats"]),
 ("Onboarding", "The emoji, the empty lower half, and the 0 flame on the first screen.", ["welcome", "triptype"]),
 ("Home’s small marks", "The sparkle, the pills, the bare −2 and +1.", ["home"]),
 ("Arrows and periods", "Arrows inside button labels (“Continue →”) and periods on short titles: keep or drop?", []),
]
scales = [
 ("Text sizes", "36 different sizes. The app’s own 7-step scale is used 6 times out of 401."),
 ("Spacing", "About half of all values are off the app’s own 4-point scale, which is used 3 times. The usual strays: 7, 14, 6, 15, 10, 9, 3."),
 ("Corners", "23 hand-written radius values beside the 4 named ones."),
 ("Letter spacing", "29 different values."),
 ("Motion", "69 different durations and 14 different easing curves."),
 ("Colours", "67 hex colours and 112 rgb values written straight into rules."),
]
e = html.escape
counts = {k: 0 for k in LABEL}
for s in screens:
    for f in s[4]: counts[f[2]] += 1
names = {s[0]: s[1] for s in screens}
out = []
out.append(open("head.html").read())
out.append(f'''<header class="top">
<p class="kicker">Tripfluent · build v665 · 30 November 2026</p>
<h1>Does it look AI-made?</h1>
<p class="lede">The look is designed. The system under it is loose. Sizes, spacing, and weights are a little different everywhere, and that is what a stranger would read as careless, more than any one screen. The checklist’s own advice for an app in this state is to polish it and keep the brand, and not to redesign.</p>
<div class="how"><h2>How to read this page</h2>
<p>Each screen below is a picture of the app with numbered dots on it. Each dot matches the numbered line beside the picture. The colour of a dot says what kind of finding it is:</p>
<ul class="legend">
<li><span class="chip accident">Accident</span> Nobody decided it. I can fix these without changing the look. <b>{counts[A]}</b></li>
<li><span class="chip rule">Against our own rule</span> The design rulebook already says otherwise. <b>{counts[R]}</b></li>
<li><span class="chip call">Your call</span> The checklist flags it. Whether it stays is yours and chat’s to decide. <b>{counts[C]}</b></li>
<li><span class="chip purpose">On purpose</span> Ruled before. Shown so you know it was looked at. <b>{counts[P]}</b></li>
</ul>
<div class="filters" role="group" aria-label="Show findings of one kind">
<button type="button" class="on" data-f="all" id="f-all">All</button>
<button type="button" data-f="accident" id="f-accident">Accidents</button>
<button type="button" data-f="rule" id="f-rule">Against our own rule</button>
<button type="button" data-f="call" id="f-call">Your calls</button>
<button type="button" data-f="purpose" id="f-purpose">On purpose</button>
</div></div>
<nav class="jump" aria-label="Screens">{"".join(f'<a href="#{s[0]}">{e(s[1])}</a>' for s in screens)}<a href="#calls">The eight calls</a><a href="#why">Why one scale (added 2 Dec)</a></nav>
</header>
<section class="whole" id="whole">
<h2>Across the whole app</h2>
<p class="note">The largest finding, and it is not on any one screen. The app has its own scales for size and spacing and almost never uses them. All of this is <span class="chip accident">Accident</span>.</p>
<dl class="scales">{"".join(f"<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>" for a, b in scales)}</dl>
</section>''')
out.append(open("scale.html").read())   # added 2 December: why one scale, with sources (Tom's question)
for sid, title, img, note, fs in screens:
    pins = "".join(f'<button type="button" class="pin {m}" style="left:{x}%;top:{y}%" data-k="{sid}-{i+1}" data-m="{m}" aria-label="Finding {i+1}: {e(t)}">{i+1}</button>' for i, (x, y, m, t, d) in enumerate(fs))
    items = "".join(f'<li class="f {m}" data-k="{sid}-{i+1}" data-m="{m}" tabindex="0"><span class="n">{i+1}</span><div><p class="t">{e(t)}</p>{f"<p class=d>{e(d)}</p>" if d else ""}<span class="chip {m}">{LABEL[m]}</span></div></li>' for i, (x, y, m, t, d) in enumerate(fs))
    out.append(f'''<section class="screen" id="{sid}">
<div class="shot"><div class="frame"><img src="shots/{img}" alt="The {e(title)} screen of Tripfluent" width="393" height="793">{pins}</div></div>
<div class="side"><h2>{e(title)}</h2>{f"<p class=note>{e(note)}</p>" if note else ""}<ol class="findings">{items}</ol></div>
</section>''')
out.append(f'''<section class="calls" id="calls">
<h2>The eight calls</h2>
<p class="note">For you and chat. Nothing changes until these are answered; anything that changes the look gets a mock first.</p>
<ol>{"".join(f"<li><b>{e(a)}.</b> {e(b)} " + " ".join(f'<a href="#{k}">{e(names[k])}</a>' for k in ks) + "</li>" for a, b, ks in calls)}</ol>
<h2>What already passes</h2>
<ul class="pass"><li>No gradient text and no purple or blue gradients.</li><li>No emoji in the interface, apart from flags and the one onboarding screen.</li><li>No hype words, exclamation marks, or greeting headlines on these screens.</li><li>No fake data, unverified claims, or “New” badges.</li><li>One icon set throughout.</li><li>Home, Stats, and the sessions could only be this app.</li></ul>
<h2>Not covered</h2>
<p class="note">The light theme, anything in motion, the Phrases and Topics views, the account screens, and a real phone.</p>
<p class="credit">The checklist is from unslop by Damir Sokolovsky (@heydamir), <a href="https://github.com/heydamir/unslop">github.com/heydamir/unslop</a>, CC BY 4.0. This page applies his list of signs to Tripfluent.</p>
</section>''')
out.append(open("tail.html").read())
open("index.html", "w").write("\n".join(out))
print("ok", sum(len(s[4]) for s in screens), "findings", counts)
