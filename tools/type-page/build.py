# builds index.html: rebuilt pieces of three real Tripfluent screens, set live in each type option (round 3)
home = """<div class="ph home"><div class="wm"><span class="w1">Trip</span><span class="w2">fluent</span></div>
<div class="place ttl">Spain</div><div class="out">30 days out</div>
<div class="dials"><div class="dial s"><b class="num">0</b></div><div class="dial l"><b class="num big">20<i>%</i></b></div><div class="dial s g"><b class="num">29</b></div></div>
<div class="dl"><span class="lab">Momentum</span><span class="pill">Low</span><span class="lab">Retention</span></div>
<div class="dl dd"><span class="delta">−2</span><span class="delta up">+1 today</span><span class="delta up">+1</span></div>
<div class="tile"><span class="lab kick">Next session</span><div class="tt ttl">The asks · Part 1</div><p class="ts">Want, bring, where, how much.<br>The four you will use most.</p></div>
<div class="rowb"><span class="bolt"></span><span class="rb">Review</span></div>
<p class="whisper">Your last week moved Readiness <b>+3</b></p>
<div class="tabs"><span class="on">Home</span><span>Learn</span><span>Stats</span><span>Profile</span></div></div>"""
card = """<div class="ph card"><div class="lab gold">New phrase</div>
<div class="es ttl">¿Me pone ___?</div><div class="en">Could you get me ___?</div>
<div class="ex"><u>¿Me pone una caña?</u> <span>(Could you get me a beer?)</span></div>
<div class="lab labt lite">Good to know</div>
<p class="gk">An ask built for the bar. The barman asks you ¿Qué le pongo?, and ¿Me pone? is your side of the same verb.</p>
<div class="hear"><span class="spk"></span><span class="hint">Tap the sentence to hear it in context</span></div>
<div class="ask">Tap the meaning</div>
<div class="opts"><div class="opt">Could you get me ___?</div><div class="opt">Do you have ___?</div></div>
<div class="lab q">Build the sentence <em>· At the counter</em></div>
<div class="en2">Could you get me a beer, please?</div>
<div class="words"><span>¿Me</span><span>pone</span><span>una</span><span>caña,</span><span>por</span><span>favor?</span></div>
<div class="btnp">Continue</div></div>"""
stats = """<div class="ph stats"><div class="stt ttl">Stats</div>
<div class="hero"><b class="num huge">91<i>%</i></b><div class="lab labt cap">Right in the last 14 days</div><p class="sub">458 exercises in 22 sessions. 90% all time.</p></div>
<div class="lab labt sec">Places</div><p class="desc">Your score at each place, out of 100. Tap a place to see what is pulling it down.</p>
<div class="grid"><div class="pl on"><span class="pn">Counter</span><b class="num sc">88</b></div><div class="pl"><span class="pn">Table</span><b class="num sc">85</b></div><div class="pl"><span class="pn">Street</span><b class="num sc">91</b></div></div>
<div class="lab labt sec">Time</div><p class="desc">Minutes you spent in sessions, each day this week.</p>
<div class="rows"><div class="lr"><span class="ln">Numbers past ten</span><span class="lm">11 words · <span class="lab tiny gold">Best with sound</span></span></div></div></div>"""
combos = [
 ("today", "Today", "Plus Jakarta Sans for everything large or pressable, Inter for the small grey lines. Drawn at the 700 you agreed to."),
 ("mix", "Big stays, small changes", "Your idea. Plus Jakarta Sans stays where it is. Only Inter is replaced, by Schibsted Grotesk."),
 ("schibsted", "Schibsted Grotesk", "Schibsted for everything, now with the app’s real title weights."),
 ("tracker", "Tracker", "Tall narrow letters for titles, numbers, and labels, the way Whoop sets its own. Barlow Condensed with Barlow, a family drawn from road signs and number plates."),
 ("guide", "Guidebook", "Titles in Bitter, a sturdy slab serif, like a printed travel guide. Everything else in Schibsted."),
 ("pass", "Boarding pass", "Labels and numbers in a ticket-printer typeface (IBM Plex Mono). Everything else in Schibsted."),
 ("warm", "Hand-drawn", "Alegreya Sans, made by a type studio in Argentina. Its letters keep the feel of a pen, which no default typeface has."),
]
def panel(c):
    f, name, note = c
    return f'<figure class="combo" data-face="{f}"><figcaption><b>{name}</b><span>{note}</span></figcaption><div class="pair">{card}{home}</div></figure>'
def btn(c, i):
    on = ' class="on"' if i == 0 else ""
    return f'<button type="button" id="face-{c[0]}" data-v="{c[0]}"{on}>{c[1]}</button>'
out = [open("head.html").read()]
out.append(f"""<header class="top"><p class="kicker">Tripfluent · type options · round 3 · 30 November 2026</p>
<h1>What is Inter, what is Jakarta, and four that are far from both</h1>
<p class="lede">First, which typeface does which job today. Then your idea of changing only the small text. Then four directions that are a long way from the usual look and still fit a trip app.</p></header>
<section id="fix"><h2>A correction to rounds one and two</h2>
<p class="fix">I drew the Spanish title on the new-phrase card at weight 700. The app draws it at 600. That made every option look heavier than it would be, and Schibsted most of all, since it has the thickest strokes. The pieces below now copy the app line by line: the size, the weight, and which typeface each line uses.</p></section>
<section class="lab-sec" id="try"><h2>Try them</h2>
<div class="controls" id="controls">
<div class="ctl"><span class="cl">Typeface</span><div class="seg" role="group" aria-label="Typeface">
{"".join(btn(c, i) for i, c in enumerate(combos))}</div></div>
<div class="ctl"><span class="cl">Which is which</span><button type="button" class="tog" id="which" aria-pressed="false">Colour each typeface</button><div class="key" id="key" hidden></div></div>
<p class="now">You are looking at: <b id="now">Today</b>. Tell Code this line when you find one you like.</p>
</div>
<div class="stage" id="stage" data-face="today">{card}{home}{stats}</div>
<p class="note">Press Colour each typeface on Today to see the split: every line takes the colour of the typeface it is set in. It works on the other options too.</p></section>
<section id="side"><h2>All seven, side by side</h2>
<p class="note">Scroll sideways.</p>
<div class="strip">{"".join(panel(c) for c in combos)}</div></section>
<section id="notes"><h2>What happens next</h2>
<p class="note">These are rebuilt pieces, close but not the app itself. When you have one or two favourites, I put them into the real app behind a Test Lab switch so you can play whole sessions in them on your phone before anything changes for anyone.</p></section>""")
out.append(open("tail.html").read())
open("index.html", "w").write("\n".join(out))
print("ok", len("".join(out)))
