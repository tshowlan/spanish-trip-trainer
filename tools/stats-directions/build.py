import json
PH=json.load(open('ph-icons.json'))
def ic(name,size=20):
    v=PH[name]; inner=v if v.startswith('<') else f'<path d="{v}"/>'
    return f'<svg viewBox="0 0 256 256" width="{size}" height="{size}" fill="currentColor" aria-hidden="true">{inner}</svg>'
chev=ic('caret-right',14)
places=[("Counter","coffee",88,82,2,"solid"),("Table","fork-knife",85,86,1,""),("Street","signpost",91,84,0,""),("Shop","shopping-bag",79,71,3,""),("Help","first-aid-kit",None,None,0,"ny"),("Paying","credit-card",83,83,1,"")]
kinds=[("Listening",96,95,"steady"),("Picking",93,89,"up 4"),("Building",85,88,"down 3"),("Typing",88,87,"steady")]
week=[("S",14),("M",22),("T",0),("W",31),("T",9),("F",18),("S",27)]

def rng(now,was=None,lo=0,hi=100,label=None):
    seg=''.join(f'<i class="{ "f" if k<4 else "m" if k<7 else "s" }"></i>' for k in range(10))
    def pos(v): return (v-lo)/(hi-lo)*100
    out=f'<div class="rg"><div class="rg-t">{seg}</div>'
    if now is not None: out+=f'<span class="rg-now" style="left:{pos(now):.1f}%"><b>{label or now}</b></span>'
    if was is not None: out+=f'<span class="rg-was" style="left:{pos(was):.1f}%"></span>'
    return out+'</div>'

def ring(pct):
    c=2*3.14159*38; off=c*(1-pct/100)
    return f'<svg class="ring" viewBox="0 0 96 96" width="112" height="112" role="img" aria-label="{pct} percent"><circle cx="48" cy="48" r="38" fill="none" stroke="var(--a-track)" stroke-width="9"/><circle cx="48" cy="48" r="38" fill="none" stroke="var(--a-gold)" stroke-width="9" stroke-linecap="round" stroke-dasharray="{c:.1f}" stroke-dashoffset="{off:.1f}" transform="rotate(-90 48 48)"/><text x="48" y="55" text-anchor="middle" class="ring-n">{pct}<tspan class="ring-p" dx="1" dy="-7">%</tspan></text></svg>'

def bars(cls=""):
    mx=max(m for _,m in week)
    return '<div class="bars '+cls+'">'+''.join(f'<span><i style="height:{max(3,round(40*m/mx))}px" class="{"on" if m else ""}"></i><em>{d}</em></span>' for d,m in week)+'</div>'

def trend(name,rate,change):
    k='up' if change.startswith('up') else 'down' if change.startswith('down') else 'flat'
    arrow={'up':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15l7-7 7 7"/></svg>','down':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg>','flat':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 12h12"/></svg>'}[k]
    return f'<div class="tr {k}"><span class="tr-a">{arrow}</span><span class="tr-t"><span>{name}</span><b>{rate}%</b></span></div>'

# ---------- direction A: ranges ----------
A_rows=''
pts={"Counter":(22,25),"Table":(17,20),"Street":(18,20),"Shop":(9,12),"Help":(0,8),"Paying":(12,15)}
for n,i,now,was,fade,st in places:
    got,of=pts[n]
    right=f'<span class="pt {"zero" if not got else ""}"><b>{got}</b><em>of {of} points</em></span>'
    A_rows+=f'<div class="row"><div class="row-h"><span class="cap">{n}</span>{chev}</div><div class="row-b">{rng(now,was) if now is not None else rng(None)}{right}</div>'+('<p class="say"><b>Not started.</b> Help is worth 8 points of your trip. Its first session opens it.</p>' if st=="ny" else '')+'</div>'
A_ex=''
for n,now,was,ch in kinds:
    d=now-was; cls='up' if d>2 else 'down' if d<-2 else 'flat'
    A_ex+=f'<div class="row"><div class="row-h"><span class="cap">{n}</span></div><div class="row-b">{rng(now,was,60,100,str(now)+"%")}<span class="pt d {cls}"><b>{("+" if d>0 else "")+str(d) if abs(d)>2 else "0"}</b><em>{"against usual" if abs(d)>2 else "steady"}</em></span></div></div>'
A=f'''<div class="phone"><div class="scr">
<h3 class="a-title">Stats</h3>
<div class="trio"><div><b class="up">+5</b><span class="cap dim">this week</span></div><div class="mid"><b>78<i>%</i></b><span class="cap">Trip readiness</span></div><div><b>86<i>%</i></b><span class="cap dim">on pace for</span></div></div>
<div class="sec"><h4>Places</h4><span class="lg"><i class="k-now"></i>now<i class="k-was"></i>2 weeks ago</span></div>
<div class="card list">{A_rows}</div>
<div class="sec"><h4>Exercises</h4><span class="lg"><i class="k-now"></i>14 days<i class="k-was"></i>your usual</span></div>
<div class="card list">{A_ex}</div>
</div></div>'''

# ---------- direction B: tiles ----------
B_places=''.join(f'<div class="pc {st}"><span class="pc-i">{ic(i,22)}</span><span class="pc-n">{n}</span><b>{now if now is not None else "Not yet"}</b></div>' for n,i,now,was,fade,st in places)
B=f'''<div class="phone"><div class="scr">
<h3 class="a-title">Stats</h3>
<div class="tile wide"><div class="t-h"><span>Last 14 days</span></div><div class="t-split">{ring(91)}<dl class="qs"><div><dt>Right</dt><dd class="gold">417<i>/458</i></dd></div><div><dt>Sessions</dt><dd class="blue">22</dd></div><div><dt>All time</dt><dd>90<i>%</i></dd></div></dl></div></div>
<div class="pair"><div class="tile"><div class="t-h"><span>Time</span>{chev}</div><p class="t-k">This week</p><p class="t-n blue">2<i>h</i> 1<i>min</i></p>{bars("blue")}</div>
<div class="tile"><div class="t-h"><span>Quickest</span>{chev}</div><p class="t-k">Help · Oct 30</p><p class="t-n green">2:41</p><p class="t-s">23 of 23 right, 35 seconds under your usual.</p></div></div>
<div class="tile wide"><div class="t-h"><span>Places</span>{chev}</div><div class="pgrid">{B_places}</div></div>
<div class="tile wide"><div class="t-h"><span>Trends</span>{chev}</div><div class="trs">{''.join(trend(n,now,ch) for n,now,was,ch in kinds)}</div><p class="t-s">The last 14 days against your own average.</p></div>
<div class="tile wide"><div class="t-h"><span>Since July</span></div><dl class="tot"><div><dd>48</dd><dt>sessions</dt></div><div><dd>458</dd><dt>exercises</dt></div><div><dd>417</dd><dt>right</dt></div></dl></div>
</div></div>'''

# ---------- direction C: both ----------
C_rows=''
for n,i,now,was,fade,st in places:
    sub = "Not started" if st=="ny" else ("All strong" if fade==0 else f'{fade} fading')
    C_rows+=f'<div class="prow {st}"><span class="pr-i">{ic(i,20)}</span><span class="pr-t"><span>{n}</span><em class="{"fade" if fade else ""}">{sub}</em></span>{rng(now) if now is not None else rng(None)}<b class="pr-n">{now if now is not None else ""}</b></div>'
C=f'''<div class="phone"><div class="scr">
<h3 class="a-title">Stats</h3>
<div class="tile wide"><div class="t-h"><span>Last 14 days</span></div><div class="t-split">{ring(91)}<dl class="qs"><div><dt>Right</dt><dd class="gold">417<i>/458</i></dd></div><div><dt>Sessions</dt><dd class="blue">22</dd></div><div><dt>All time</dt><dd>90<i>%</i></dd></div></dl></div></div>
<div class="tile wide"><div class="t-h"><span>Places</span><span class="lg in"><i class="k-now"></i>your score, out of 100</span></div><div class="plist">{C_rows}</div></div>
<div class="tile wide"><div class="t-h"><span>Trends</span>{chev}</div><div class="trs">{''.join(trend(n,now,ch) for n,now,was,ch in kinds)}</div><p class="t-s">The last 14 days against your own average.</p></div>
<div class="pair"><div class="tile"><div class="t-h"><span>Time</span>{chev}</div><p class="t-k">This week</p><p class="t-n blue">2<i>h</i> 1<i>min</i></p>{bars("blue")}</div>
<div class="tile"><div class="t-h"><span>Quickest</span>{chev}</div><p class="t-k">Help · Oct 30</p><p class="t-n green">2:41</p><p class="t-s">23 of 23 right, 35 seconds under your usual.</p></div></div>
</div></div>'''

page=open('head.html',encoding='utf-8').read()+f'''
<main>
<header>
<p class="kicker">Tripfluent · Stats · 5 December 2026 · pictures only, nothing is built</p>
<h1>Three directions for Stats</h1>
<p class="lede">Drawn from the Whoop and Apple Fitness screens you sent. The numbers are sample numbers. The words are my drafts. Each direction says what the app can already work out and what it would need.</p>
<div class="took">
<div><h2>From Whoop</h2><ul><li>A bar that shows the whole range, with a mark for where you are now and a mark for where you usually are.</li><li>One figure at the right that says what this row is worth to the number at the top.</li><li>The section name and the key to the marks on one line.</li><li>A sentence only where something needs doing.</li></ul></div>
<div><h2>From Apple Fitness</h2><ul><li>Tiles of different sizes. The title sits inside the tile, so there is no small capital label above each box.</li><li>The picture on one side, two or three quick figures beside it.</li><li>A colour per kind of number, so gold is no longer on everything.</li><li>Trends as an arrow, a name, and a figure.</li></ul></div>
<div><h2>Kept from Tripfluent</h2><ul><li>The dark ground, both typefaces, the seven sizes.</li><li>Three colours with the meanings Home's dials already give them: gold for readiness and scores, blue for activity, green for strength.</li><li>Down is grey, never red.</li></ul></div>
</div>
<nav class="jump"><a href="#a">A. Ranges</a><a href="#b">B. Tiles</a><a href="#c">C. Both</a><a href="#pick">My pick</a></nav>
</header>

<section class="dir" id="a">{A}
<div class="notes"><p class="tag">A · led by Whoop</p><h2>Ranges: Stats explains your readiness</h2>
<p>The number at the top is Trip Readiness, the same one as Home. Each place is a bar from 0 to 100 with your mark on it, and at the right the points it gives toward that number. Exercises get the same bar against your own average.</p>
<h3>Already in the app</h3><ul><li>Readiness, its change this week, and the pace figure.</li><li>Each place's score.</li><li>Each exercise's rate for 14 days and your average before that.</li><li>How much each place weighs in the trip.</li></ul>
<h3>It would need</h3><ul><li><b>A ruling from chat.</b> The points must add up to the number at the top. Today readiness mixes three things (how much you have met, how strong it is, how recently you practised), so the sum needs defining.</li><li><b>Recording from now on.</b> The app does not keep each place's score from two weeks ago. The lower mark could only appear after two weeks of recording.</li><li><b>A decision about Home.</b> Home's readiness sheet already lists what drives the score. One of the two would give way.</li></ul>
<p class="risk">The biggest change of the three. It gives Stats one job, which is what makes the Whoop screen feel designed.</p></div></section>

<section class="dir" id="b">{B}
<div class="notes"><p class="tag">B · led by Apple Fitness</p><h2>Tiles: the same facts, better boxes</h2>
<p>Everything Stats shows today, in tiles that differ by what they hold. A wide tile with a ring and three quick figures. Two half tiles. Places as one tile with six cells. Trends in place of the By exercise list. Totals as three figures, which ends the sentence that wraps.</p>
<h3>Already in the app</h3><ul><li>All of it. Nothing new is measured.</li></ul>
<h3>It would need</h3><ul><li>Wording for the tile titles and the small lines (chat).</li><li>A call on the Quickest tile: it shows your best session, with the list of five behind the arrow.</li></ul>
<p class="risk">The smallest change. It fixes the matching boxes and the gold. It does not add the range or the "what is it worth" that you liked in Whoop.</p></div></section>

<section class="dir" id="c">{C}
<div class="notes"><p class="tag">C · both</p><h2>Tiles, with ranges where a range says something</h2>
<p>Apple's tiles for the page. Whoop's bar inside the Places tile: each place shows where its score sits from 0 to 100, with a line under its name saying how many of its words are fading. Trends as in B. Tap a place for its words, as today.</p>
<h3>Already in the app</h3><ul><li>All of it, including the count of fading words per place.</li></ul>
<h3>It would need</h3><ul><li>Wording (chat).</li><li>Nothing recorded. A second mark for "two weeks ago" could be added later, once the app has kept two weeks of place scores.</li></ul>
<p class="risk">Middle of the road in size. No ruling on the scores is needed to build it.</p></div></section>

<section class="pick" id="pick"><h2>My pick: C now, with A's question sent to chat</h2>
<p>C can be built from what the app already knows, and it uses both things you pointed at: the range, and tiles that earn their shape. A is the stronger idea, because it gives Stats a single purpose. It also changes what the scores mean on the page, so it should not be built before chat rules on how the points add up. If chat says yes, C's Places tile grows into A's without starting over.</p>
<p>Three things to judge on your phone, in any of them: whether the ranges read at a glance, whether three colours feel right after all gold, and whether the tiles still look like a stack of boxes.</p>
<p class="credit">Reference screens: Whoop (the Whoop Age page) and Apple Fitness (Summary), from Tom's screenshots. Only the ideas listed above are borrowed. Icons are the app's own.</p></section>
</main>'''
open('index.html','w',encoding='utf-8').write(page)
print('ok',len(page))
