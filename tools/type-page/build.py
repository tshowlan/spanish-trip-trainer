# builds index.html: rebuilt pieces of three real Tripfluent screens, set live in each type option
home = '''<div class="ph home"><div class="wm"><span class="w1">Trip</span><span class="w2">fluent</span></div>
<div class="place ttl">Spain</div><div class="out">30 days out</div>
<div class="dials"><div class="dial s"><b class="num">0</b></div><div class="dial l"><b class="num big">20<i>%</i></b></div><div class="dial s g"><b class="num">29</b></div></div>
<div class="dl"><span class="lab">Momentum</span><span class="pill">Low</span><span class="lab">Retention</span></div>
<div class="dl dd"><span class="delta">−2</span><span class="delta up">+1 today</span><span class="delta up">+1</span></div>
<div class="tile"><span class="lab kick">Next session</span><div class="tt ttl">The asks · Part 1</div><p class="ts">Want, bring, where, how much.<br>The four you will use most.</p></div>
<div class="rowb"><span class="bolt"></span><span class="rb">Review</span></div>
<p class="whisper">Your last week moved Readiness <b>+3</b></p>
<div class="tabs"><span class="on">Home</span><span>Learn</span><span>Stats</span><span>Profile</span></div></div>'''
card = '''<div class="ph card"><div class="lab gold">New phrase</div>
<div class="es ttl">¿Me pone ___?</div><div class="en">Could you get me ___?</div>
<div class="ex"><u>¿Me pone una caña?</u> <span>(Could you get me a beer?)</span></div>
<div class="lab lite">Good to know</div>
<p class="note">An ask built for the bar. The barman asks you ¿Qué le pongo?, and ¿Me pone? is your side of the same verb.</p>
<div class="hear"><span class="spk"></span><span class="hint">Tap the sentence to hear it in context</span></div>
<div class="ask">Tap the meaning</div>
<div class="opts"><div class="opt">Could you get me ___?</div><div class="opt">Do you have ___?</div></div>
<div class="qt lab q">Build the sentence <em>· At the counter</em></div>
<div class="en2">Could you get me a beer, please?</div>
<div class="words"><span>¿Me</span><span>pone</span><span>una</span><span>caña,</span><span>por</span><span>favor?</span></div>
<div class="btnp">Continue</div></div>'''
stats = '''<div class="ph stats"><div class="stt ttl">Stats</div>
<div class="hero"><b class="num huge">91<i>%</i></b><div class="lab cap">Right in the last 14 days</div><p class="sub">458 exercises in 22 sessions. 90% all time.</p></div>
<div class="lab cap sec">Places</div><p class="desc">Your score at each place, out of 100. Tap a place to see what is pulling it down.</p>
<div class="grid"><div class="pl on"><span class="pn">Counter</span><b class="num sc">88</b></div><div class="pl"><span class="pn">Table</span><b class="num sc">85</b></div><div class="pl"><span class="pn">Street</span><b class="num sc">91</b></div></div>
<div class="lab cap sec">Time</div><p class="desc">Minutes you spent in sessions, each day this week.</p>
<div class="lab cap sec">A row on Learn</div>
<div class="rows"><div><span class="lt">Learn row</span></div><div class="lr"><span class="ln">Numbers past ten</span><span class="lm">11 words · <span class="lab tiny gold">Best with sound</span></span></div></div></div>'''
combos = [
 ("jakarta", "caps", "800", "Today", "Plus Jakarta Sans and Inter, capital labels, the heaviest weight. What is live now."),
 ("jakarta", "plain", "700", "Today’s typefaces, calmer", "Same typefaces. Labels in plain case and a little larger. Headings and numbers at 700, as the rulebook says."),
 ("instrument", "plain", "700", "Instrument Sans", "One warmer, slightly narrower typeface for everything. Plain labels."),
 ("schibsted", "plain", "700", "Schibsted Grotesk", "A newspaper-style typeface with more character in its letters. Two of its weights are already in the app’s folder from an earlier trial."),
 ("serif", "plain", "700", "Serif titles", "Titles and the Spanish phrase in Source Serif 4, the typeface the chapter doors already use. Everything else in Instrument Sans."),
]
def panel(c):
    f, l, w, name, note = c
    return f'<figure class="combo" data-face="{f}" data-lab="{l}" data-w="{w}"><figcaption><b>{name}</b><span>{note}</span></figcaption><div class="pair">{home}{card}</div></figure>'
out = [open("head.html").read()]
out.append(f'''<header class="top"><p class="kicker">Tripfluent · type options · 30 November 2026</p>
<h1>Which letters should the app wear?</h1>
<p class="lede">Three pieces of real screens, rebuilt here with the app’s own words, sizes, and colours, so the letters are sharp. Change the typeface, the labels, and the weight, and watch the same screen change in place.</p></header>
<section class="lab-sec" id="try"><h2>Try them</h2>
<div class="controls" id="controls">
<div class="ctl"><span class="cl">Typeface</span><div class="seg" role="group" aria-label="Typeface">
<button type="button" id="face-jakarta" data-k="face" data-v="jakarta" class="on">Today</button><button type="button" id="face-instrument" data-k="face" data-v="instrument">Instrument Sans</button><button type="button" id="face-schibsted" data-k="face" data-v="schibsted">Schibsted Grotesk</button><button type="button" id="face-serif" data-k="face" data-v="serif">Serif titles</button></div></div>
<div class="ctl"><span class="cl">Small labels</span><div class="seg" role="group" aria-label="Small labels">
<button type="button" id="lab-caps" data-k="lab" data-v="caps" class="on">CAPITALS</button><button type="button" id="lab-plain" data-k="lab" data-v="plain">Plain</button></div></div>
<div class="ctl"><span class="cl">Headings and numbers</span><div class="seg" role="group" aria-label="Weight of headings and numbers">
<button type="button" id="w-800" data-k="w" data-v="800" class="on">Heaviest (800)</button><button type="button" id="w-700" data-k="w" data-v="700">Bold (700)</button><button type="button" id="w-600" data-k="w" data-v="600">Semibold (600)</button></div></div>
<p class="now">You are looking at: <b id="now">Today · capital labels · 800</b>. Tell Code this line when you find one you like.</p>
</div>
<div class="stage" id="stage" data-face="jakarta" data-lab="caps" data-w="800">{home}{card}{stats}</div>
<p class="note">The wordmark stays as it is in every option. It is the brand, not the interface.</p></section>
<section id="side"><h2>Five to compare, side by side</h2>
<p class="note">Scroll sideways. The first is today; the other four are the combinations I would look at first.</p>
<div class="strip">{"".join(panel(c) for c in combos)}</div></section>
<section id="notes"><h2>What to look at</h2>
<ul class="look"><li><b>The small labels.</b> “Momentum”, “Next session”, “Good to know”, “Build the sentence”. Capitals against plain is the biggest single change on the page.</li>
<li><b>The Spanish.</b> “¿Me pone ___?” and the word tiles. This is what a learner stares at, so the ¿, the ñ, and the accents must look right.</li>
<li><b>The small grey lines.</b> “Tap the sentence to hear it in context”, the Good to know note. They should read easily at their size.</li>
<li><b>The numbers.</b> 20%, 91%, 88. Heavy numbers are a large part of today’s look.</li></ul>
<h2>What happens next</h2>
<p class="note">These are rebuilt pieces, close but not the app itself. When you have one or two favourites, I put them into the real app behind a Test Lab switch so you can play whole sessions in them on your phone before anything changes for anyone.</p></section>''')
out.append(open("tail.html").read())
open("index.html", "w").write("\n".join(out))
print("ok", len("".join(out)))
