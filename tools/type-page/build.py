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
 ("schibsted", "Schibsted Grotesk", "Your pick from round one. The widest letters and the thickest strokes of the group, which is where the bulk in the titles comes from."),
 ("hanken", "Hanken Grotesk", "The closest relative. Titles run about 7% narrower with strokes about 15% thinner: the lightest titles here."),
 ("familjen", "Familjen Grotesk", "About 8% narrower, strokes a little thinner. The most unusual letter shapes of the group: look at the a."),
 ("host", "Host Grotesk", "About 4% narrower, strokes about 10% thinner. Plain and even."),
 ("bricolage", "Bricolage Grotesque", "About 4% narrower, but its strokes are as thick as Schibsted’s, so it gives the least relief. The most personality."),
 ("jakarta", "Today", "Plus Jakarta Sans and Inter, for reference, already at the 700 you agreed to. As wide as Schibsted, with thinner strokes."),
]
def panel(c):
    f, name, note = c
    return f'<figure class="combo" data-face="{f}"><figcaption><b>{name}</b><span>{note}</span></figcaption><div class="pair">{card}{home}</div></figure>'
def btn(c, i):
    on = ' class="on"' if i == 0 else ""
    return f'<button type="button" id="face-{c[0]}" data-k="face" data-v="{c[0]}"{on}>{c[1]}</button>'
out = [open("head.html").read()]
out.append(f"""<header class="top"><p class="kicker">Tripfluent · type options · round 2 · 30 November 2026</p>
<h1>Schibsted Grotesk and its relatives</h1>
<p class="lede">You liked Schibsted Grotesk but found its titles bulky. Here it is beside four similar typefaces, and with a switch that makes only the titles lighter.</p></header>
<section id="settled"><h2>Settled in round one</h2>
<ul class="settled"><li><b>Capital labels stay.</b> Every piece below keeps them.</li>
<li><b>Headings and numbers go to 700.</b> Every piece below is already at 700.</li></ul></section>
<section class="lab-sec" id="try"><h2>Try them</h2>
<div class="controls" id="controls">
<div class="ctl"><span class="cl">Typeface</span><div class="seg" role="group" aria-label="Typeface">
{"".join(btn(c, i) for i, c in enumerate(combos))}</div></div>
<div class="ctl"><span class="cl">Titles only</span><div class="seg" role="group" aria-label="Weight of titles">
<button type="button" id="tw-700" data-k="tw" data-v="700" class="on">Bold (700)</button><button type="button" id="tw-600" data-k="tw" data-v="600">Semibold (600)</button><button type="button" id="tw-500" data-k="tw" data-v="500">Medium (500)</button></div></div>
<p class="now">You are looking at: <b id="now">Schibsted Grotesk · titles 700</b>. Tell Code this line when you find one you like.</p>
</div>
<div class="stage" id="stage" data-face="schibsted">{card}{home}{stats}</div>
<p class="note">Titles are the large lines: “¿Me pone ___?”, “Spain”, “The asks · Part 1”, “Stats”. The Titles only switch changes those and nothing else. Numbers and labels stay at their weights.</p></section>
<section id="side"><h2>All six, side by side</h2>
<p class="note">Scroll sideways. The Titles only switch above changes these too.</p>
<div class="strip">{"".join(panel(c) for c in combos)}</div></section>
<section id="notes"><h2>What to look at</h2>
<ul class="look"><li><b>The title on the new-phrase card.</b> “¿Me pone ___?” is the line you found bulky. Try Schibsted with titles at 600 first: it may be the whole fix.</li>
<li><b>The capital labels.</b> “NEW PHRASE”, “GOOD TO KNOW”, “MOMENTUM”. They stay, so they have to look right in the typeface you pick.</li>
<li><b>The small grey lines.</b> “Tap the sentence to hear it in context” and the Good to know note should read easily at their size.</li>
<li><b>The numbers.</b> 20%, 91%, 88, all at 700 now.</li></ul>
<h2>What happens next</h2>
<p class="note">These are rebuilt pieces, close but not the app itself. When you have one or two favourites, I put them into the real app behind a Test Lab switch so you can play whole sessions in them on your phone before anything changes for anyone.</p></section>""")
out.append(open("tail.html").read())
open("index.html", "w").write("\n".join(out))
print("ok", len("".join(out)))
