/* ============================== STATS (the tab that was Progress; chat's 11/2 rulings, Tom's calls) ==============================
   Data you cannot see on Learn or Home. Order: the hero (the rate over the last 14 days, in a card) · PLACES (six squares, a
   score each: the mean strength of every item the place carries; Not yet / Known / the Solid light) · TIME (minutes per day,
   seven bars, the month behind) · BY EXERCISE (rate plus the change in points against your average) · BEST SESSIONS (perfect
   sessions ranked by time under your usual) · TOTALS · TRIPS. No doors, no flags, no strip. STAGED "stats". */
const STATS_PLACES = [
  { key: "counter", name: "Counter", icon: "coffee", lessons: ["w-counter", "sent-counter"] },
  { key: "table", name: "Table", icon: "fork-knife", lessons: ["w-table", "w-bathroom", "sent-table"] },
  { key: "street", name: "Street", icon: "signpost", lessons: ["w-street", "w-signs", "sent-street"] },
  { key: "shop", name: "Shop", icon: "shopping-bag", lessons: ["sent-shop"] },
  { key: "help", name: "Help", icon: "first-aid-kit", lessons: ["w-help", "sent-help"] },
  { key: "paying", name: "Paying", icon: "credit-card", lessons: ["w-paying", "sent-paying"] },
];
const STATS_LINES = {
  places: "Your score at each place, out of 100. Tap a place to see what is pulling it down.",
  time: "Minutes you spent in sessions, each day this week. Tap to see the month, back to your first day.",
  ex: "What you got right in the last 14 days, and how that compares with your average.",
  best: "Every one of these you got all right. The quickest against your average comes first.",
  counting: d => `Counting from ${d}. Give it a week.`,
  zero: "This page fills in as you play.",
};
// the hero card is solid, like the squares (Tom 11/2; the Test Lab's ground options retired 11/5)
const STAT_KIND_ORDER = ["listen", "pick", "match", "build", "type"];
function _stFoldKind(k) { return k === "match" && !statKindsSplit() ? "pick" : k; }   // trends-kinds off: a board is a pick, as before

/* ---- helpers ---- */
function _stDay(iso) { const d = new Date(iso); return isNaN(d) ? "" : dayStr(d); }   // the LOCAL day a session was played (its stamp is UTC: a 7pm session is not tomorrow's)
function _stShortDate(iso) { const d = new Date(iso); return isNaN(d) ? "" : d.toLocaleDateString("en-US", { month: "short", day: "numeric" }); }
// STAGED "quickest-line" (Tom 12/12: "37 s over your usual but s is the line below 37. 37 and s should be together on the same line right?
// Like 37s"): the unit sits against its number and a duration never breaks across two lines.
function _stDurTight(ms) { const s = Math.round(ms / 1000); if (s < 60) return `${s}s`; const m = Math.floor(s / 60), r = s % 60; return r ? `${m}\u00a0min\u00a0${r}s` : `${m}\u00a0min`; }
function _stDur(ms) { if (isStaged("quickest-line")) return _stDurTight(ms); const s = Math.round(ms / 1000); if (s < 60) return `${s} s`; const m = Math.floor(s / 60), r = s % 60; return r ? `${m} min ${r} s` : `${m} min`; }
function _stHours(ms) { const m = Math.round(ms / 60000); if (m < 60) return `${m} min`; const h = Math.floor(m / 60), r = m % 60; return r ? `${h} h ${r} min` : `${h} h`; }
function _stLessons(base) {   // the deck's lessons for a base id: the id itself or its parts (w-counter-1, w-counter-2)
  const out = [];
  (DECK ? DECK.stages : []).forEach(st => st.lessons.forEach(l => { if (l.id === base || l.id.startsWith(base + "-")) out.push(l); }));
  return out;
}
function _stPlaceItems(p) {
  const lessons = p.lessons.flatMap(_stLessons), items = [], seen = new Set();
  lessons.forEach(l => { if (l.sounds) return; if (state.lessons[l.id] && state.lessons[l.id].known) return; (l.items || []).forEach(it => { if (it.card || !it.id || seen.has(it.id)) return; seen.add(it.id); items.push(it); }); });   // a Known session's items are not in the score (chat 11/5)
  return { lessons, items };
}
/* STATS AS OF THE DAY THE TRIP BEGAN (a Test Lab view, Tom 12/9: "in the test lab have a toggle to make my numbers back to when my trip
   began"). His numbers faded toward zero after the trip, which makes Stats hard to judge. With the Test Lab switch on, Stats is drawn as
   it stood on the trip's first day: strengths are read with the clock stopped there, and sessions and answers after that day are left
   out. Only what Stats draws changes; nothing is saved or recomputed anywhere else. Not exact for a word practised after that day: its
   record has moved on, so it shows as fresh. */
function statsTripStart() {   // the first day of the last finished trip to this destination, or null
  const a = (state.archive || []).filter(x => x.destination === state.active), last = a[a.length - 1];
  return (last && last.tripDate) || (state.profile && state.profile.completedTripDate) || null;
}
function statsAsOf() { try { if (localStorage.getItem("sts_stats_asof") !== "1") return null; } catch (_) { return null; } return statsTripStart(); }
/* PLACES AS A RECORD (STAGED "places-record"; chat's ruling 12/11, docs/rulings-1211-trip-phases.md §1). Stats never fades, so a place
   shows the right rate there (all time) and how much of it has been met, in place of the fading score.
   The rate is counted back from the session records (every finished session keeps its id, its answers, and how many were right): a
   session of the place's own counts whole. A session with no place of its own (a review) counts through the per-place tally it has
   carried since this build (stats.js recordStat); older reviews cannot be split and are left out. Under twenty answers there is no rate. */
const PLACE_RATE_MIN = 20;
let _stPlaceMap = null, _stPlaceMapDeck = null;
function statsPlaceOf(item) {   // the place an item belongs to (its key), or null
  if (!item || !item.id) return null;
  if (!_stPlaceMap || _stPlaceMapDeck !== DECK) {
    _stPlaceMap = new Map(); _stPlaceMapDeck = DECK;
    STATS_PLACES.forEach(p => p.lessons.flatMap(_stLessons).forEach(l => (l.items || []).forEach(it => { if (it.id && !_stPlaceMap.has(it.id)) _stPlaceMap.set(it.id, p.key); })));
  }
  return _stPlaceMap.get(item.id) || null;
}
function _stSessionPlace(lessonId) {   // the place a session id belongs to, or null (a review, a scene, the shop)
  if (!lessonId) return null;
  const p = STATS_PLACES.find(pl => pl.lessons.some(b => lessonId === b || lessonId.startsWith(b + "-")));
  return p ? p.key : null;
}
function statsPlaceRate(p, asOf) {
  let n = 0, ok = 0;
  (state.sessions || []).forEach(s => {
    if (asOf && _stDay(s.at) > asOf) return;
    const own = _stSessionPlace(s.lessonId);
    if (own) { if (own === p.key) { n += s.phrases || 0; ok += s.correct || 0; } return; }
    const e = s.places && s.places[p.key]; if (e) { n += e[0] || 0; ok += e[1] || 0; }
  });
  return { n, ok, rate: n >= PLACE_RATE_MIN ? Math.round(100 * ok / n) : null };
}
// THE BAR'S SCALE (Tom 12/11: the met bar is "just a progress bar that doesnt mean much"; the rate on 0 to 100 would sit high for everyone;
// "Should it be like from 75% to 100%? i think we should try to aim for the average be in the middle of the bar"). The bar runs from 75
// to 100, so its middle is 87.5; a rate under 75 sits at the left end. One learner's numbers are all we have to place the middle by (his
// all-time rate is about 90); revisit the scale when there are more.
const PLACE_BAR_LO = 75, PLACE_BAR_HI = 100;
// a place's state: { score, known, solid, items, lessons, met, rate, answers, metN, total } or { notYet: true }
function statsPlace(p, asOf) {
  const { lessons, items } = _stPlaceItems(p);
  const met = items.map(it => { const st = learnPeek(it); return st && st.exposures >= 1 ? { it, st, strength: Math.round(itemStrength(st, asOf)) } : null; }).filter(Boolean);
  const known = lessons.length > 0 && lessons.every(l => state.lessons[l.id] && state.lessons[l.id].known);
  if (!met.length && !known) return { notYet: true, items, lessons, met, metN: 0, total: items.length };
  const score = met.length ? Math.round(met.reduce((a, m) => a + m.strength, 0) / met.length) : 100;
  const solid = lessons.length > 0 && lessons.every(l => state.lessons[l.id] && state.lessons[l.id].solid);   // the earned state, when it exists
  const r = statsPlaceRate(p, asOf);
  return { score, known, solid, items, lessons, met, rate: r.rate, answers: { n: r.n, ok: r.ok }, metN: met.length, total: items.length };
}

/* ---- the data bundle (everything the page draws; the Test Lab fabricates one per state) ---- */
function statsData() {
  const asOf = statsAsOf(), daysAgoStr = n => asOf ? _dateAdd(asOf, -n) : dayStr(new Date(Date.now() - n * 864e5));   // every window on this page counts back from the as-of day when the Test Lab view is on
  const sessions = (state.sessions || []).filter(x => !asOf || _stDay(x.at) <= asOf).sort((a, b) => (a.at || "") < (b.at || "") ? -1 : 1);
  const since14 = daysAgoStr(13), since56 = daysAgoStr(13 + 56);
  const sum = arr => arr.reduce((a, s) => ({ n: a.n + 1, ph: a.ph + (s.phrases || 0), ok: a.ok + (s.correct || 0) }), { n: 0, ph: 0, ok: 0 });
  const recent = sessions.filter(s => _stDay(s.at) >= since14);
  const all = sum(sessions), win = sum(recent);
  const rate = a => a.ph ? Math.round(100 * a.ok / a.ph) : null;
  // places
  const places = STATS_PLACES.map(p => Object.assign({ key: p.key, name: p.name, icon: p.icon }, statsPlace(p, asOf)));
  // time: minutes per day from the sessions' durations
  const byDay = {}; let firstTimed = null;
  sessions.forEach(s => { if (!s.ms) return; const d = _stDay(s.at); byDay[d] = (byDay[d] || 0) + s.ms; if (!firstTimed || d < firstTimed) firstTimed = d; });
  const week = []; for (let i = 6; i >= 0; i--) { const d = daysAgoStr(i); week.push({ day: d, ms: byDay[d] || 0, label: new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short" }) }); }
  // by exercise: the window against the eight weeks before it
  const S0 = state.stats || {}, S = asOf ? Object.fromEntries(Object.entries(S0).filter(([dd]) => dd <= asOf)) : S0; const kinds = {};
  Object.keys(S).forEach(d => Object.entries(S[d] || {}).forEach(([k, e]) => {
    k = _stFoldKind(k); const t = kinds[k] = kinds[k] || { win: { n: 0, ok: 0 }, usual: { n: 0, ok: 0 } };
    const slot = d >= since14 ? t.win : d >= since56 ? t.usual : null; if (!slot) return;
    slot.n += e.n || 0; slot.ok += e.ok || 0;
  }));
  const recordDays = Object.keys(S).sort(), firstRecord = recordDays[0] || null;
  const rows = STAT_KIND_ORDER.filter(k => kinds[k] && kinds[k].win.n > 0).map(k => {
    const w = kinds[k].win, u = kinds[k].usual, r = Math.round(100 * w.ok / w.n);
    let change = null;
    if (w.n >= 20 && u.n >= 50) { const d = r - Math.round(100 * u.ok / u.n); change = Math.abs(d) <= 2 ? "steady" : d > 0 ? `up ${d}` : `down ${-d}`; }
    return { kind: k, name: statKindName(k), rate: r, change };
  });
  // best sessions: perfect, timed, with an expected time; ranked by time under the usual
  const best = sessions.filter(s => s.ms && s.exp && s.phrases > 0 && s.correct >= s.phrases)
    .map(s => ({ name: _stSessionName(s.lessonId), delta: s.exp - s.ms, ms: s.ms, right: `${s.correct} of ${s.phrases}`, date: _stShortDate(s.at) }))
    .sort((a, b) => b.delta - a.delta).slice(0, 5);
  const firstAt = sessions.length ? sessions[0].at : null;
  // the hero and TOTALS count ANSWERS from the stats record, never the word cards (chat 11/5 §18); sessions still come from the session records
  const sumK = pred => { let n = 0, ok = 0; Object.keys(S).forEach(d => { if (!pred(d)) return; Object.values(S[d] || {}).forEach(e => { n += e.n || 0; ok += e.ok || 0; }); }); return { n, ok }; };
  const rWin = sumK(d => d >= since14), rAll = sumK(() => true);
  const heroRate = rWin.n ? Math.round(100 * rWin.ok / rWin.n) : null, allRate = rAll.n ? Math.round(100 * rAll.ok / rAll.n) : null;
  const firstSessionDay = firstAt ? _stDay(firstAt) : null;
  let totalsLine = null;
  if (sessions.length) {
    const sinceMonth = new Date(firstAt).toLocaleDateString("en-US", { month: "long" });
    if (!firstRecord) totalsLine = `${all.n} session${all.n === 1 ? "" : "s"} since ${sinceMonth}.`;
    else if (firstRecord === firstSessionDay) totalsLine = `Since ${_stShortDate(firstRecord + "T12:00:00")}: ${all.n} session${all.n === 1 ? "" : "s"}, ${rAll.n} exercises, ${rAll.ok} right.`;
    else totalsLine = `${all.n} session${all.n === 1 ? "" : "s"} since ${sinceMonth}. ${rAll.n} exercises since ${_stShortDate(firstRecord + "T12:00:00")}, ${rAll.ok} right.`;
  }
  // stats-tiles: the fortnight day by day, the fortnight before it, and the totals as figures
  const days14 = []; for (let i = 13; i >= 0; i--) { const dd = daysAgoStr(i); let n = 0, ok = 0; Object.values(S[dd] || {}).forEach(e => { n += e.n || 0; ok += e.ok || 0; }); days14.push({ day: dd, n, ok }); }
  const since28 = daysAgoStr(27), rPrev = sumK(dd => dd >= since28 && dd < since14);
  const prevRate = rPrev.n >= 20 ? Math.round(100 * rPrev.ok / rPrev.n) : null;   // too few answers say nothing
  const tot = sessions.length ? { sessions: all.n, exercises: rAll.n, right: rAll.ok,
    sinceSessions: new Date(firstAt).toLocaleDateString("en-US", { month: "long" }), sinceRecord: firstRecord ? _stShortDate(firstRecord + "T12:00:00") : null, same: firstRecord === firstSessionDay } : null;
  return {
    asOf, days14, prevRate, tot,
    hero: { rate: heroRate, all: allRate, n: win.n, ph: rWin.n, ok: rWin.ok },
    places, week, byDay, firstTimed, rows, best,
    counting: firstRecord ? _stShortDate(firstRecord + "T12:00:00") : _stShortDate(todayStr() + "T12:00:00"),
    recordEmpty: !recordDays.length,
    totals: totalsLine ? { line: totalsLine } : null,
    trips: (typeof completedTrips === "function") ? completedTrips() : [],
    zero: !sessions.length,
  };
}
function _stSessionName(id) {
  if (!id || id === "__review__") return "Review";
  for (const st of (DECK ? DECK.stages : [])) for (const l of st.lessons) if (l.id === id) return l.title || id;
  return id === "__shop__" ? "Machine shop" : id === "__lap__" ? "The lap" : id === "__scene__" ? "Scene" : id;
}

/* ---- the page ---- */
function renderStats(opts) {
  showTabbar("progress");
  clearFooter();
  if (typeof setHomeAtmo === "function") setHomeAtmo();   // Spain's photo behind the top of the page, as on Home (Tom 11/2, colour B); nav.js tears it down off-tab
  const preview = opts && opts.preview;
  const d = preview ? statsPreviewData(preview) : statsData();
  const app = $("#app"); app.innerHTML = "";
  const wrap = el(`<div class="screen tab-screen stats-screen"></div>`);
  wrap.appendChild(el(`<div class="screen-head"><h2>Stats</h2></div>`));
  if (d.asOf) {
    const ban = el(`<div class="st-asof"><span>A Test Lab view: Stats as it stood on ${_stShortDate(d.asOf + "T12:00:00")}, the day your trip began.</span><button>Show today</button></div>`);
    ban.querySelector("button").addEventListener("click", () => { try { localStorage.setItem("sts_stats_asof", "0"); } catch (_) {} renderStats(); });
    wrap.appendChild(ban);
  }
  // the page is the tiles (stats-tiles, Tom's ship word 12/9, v692). The squares layout it replaced, and the info marks tried on it
  // (stats-look), are gone with it.
  wrap.classList.add("stats-tiles"); _statsTiles(wrap, d, preview); app.appendChild(wrap);
}
function _stHead(t, sub) {
  return el(`<div class="st-headwrap"><div class="st-head">${t}</div>${sub ? `<div class="st-subline">${sub}</div>` : ""}</div>`);
}

/* ---- closing a Stats sheet: the scrim closes on a tap or a touch; the drag down is every sheet's now (ui.js sheetDrag, Tom 11/2) ---- */
function _stSheetClose(wrap) {
  const scrim = wrap.querySelector(".sheet-backdrop");
  let closing = false;
  const close = () => { if (closing) return; closing = true; wrap.classList.remove("show"); setTimeout(() => wrap.remove(), 260); };
  scrim.addEventListener("click", close);
  scrim.addEventListener("touchend", e => { e.preventDefault(); close(); }, { passive: false });
  return close;
}

/* ---- the place sheet: sentences low first, words low first, What you hear ---- */
function statsPlaceSheet(p, o) {
  if (isStaged("places-page") && !(o && o.full)) return statsPlaceBySession(p);   // 12/28: by session first; the list of every line is one tap further (Full list)
  if (isStaged("places-record")) return statsPlaceRecordSheet(p, o);
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const rows = (list, kind) => list.map(m => `<div class="st-shrow${m.strength < RETENTION_FADE ? " low" : ""}"><span>${m.it.es}</span><b>${m.strength}</b></div>`).join("");
  const sentences = p.met.filter(m => m.it.sentence).sort((a, b) => a.strength - b.strength);
  const words = p.met.filter(m => !m.it.sentence).sort((a, b) => a.strength - b.strength);
  const sItems = p.items.filter(it => it.sentence), heard = (typeof _placeHeard === "function") ? _placeHeard(sItems) : new Set();
  const replies = []; const seenR = new Set();
  sItems.forEach(it => (it.replies || []).forEach(r => { const k = (typeof _replyKey === "function") ? _replyKey(r[0]) : r[0]; if (seenR.has(k)) return; seenR.add(k); replies.push({ es: r[0], en: r[1], heard: heard.has(k) }); }));
  replies.sort((a, b) => (a.heard === b.heard ? 0 : a.heard ? 1 : -1));
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div><div class="sheet st-sheet"><div class="sheet-grab"></div>
    <div class="sheet-title st-shtitle"><span class="st-ic">${icon(p.icon, 22)}</span>${p.name}${p.solid ? `<span class="st-solid-tag">Solid</span>` : ""}</div>
    ${p.solid ? `<div class="st-subline">Solid: every word here reached the top band and was still there at its next review.</div>` : ""}
    ${p.notYet && !p.known ? `<div class="st-shempty">Not yet. Its first session opens it.</div>` : ""}
    ${p.known ? `<div class="st-shempty">Marked Known. It is not taught or reviewed.</div>` : ""}
    ${sentences.length ? `<div class="st-shhead">Sentences</div>${rows(sentences)}` : ""}
    ${words.length ? `<div class="st-shhead">Words</div>${rows(words)}` : ""}
    ${replies.length ? `<div class="st-shhead">What you hear</div>${replies.map(r => `<div class="st-shrow${r.heard ? "" : " dim"}"><span>${r.es}<small>${r.en}</small></span><b>${r.heard ? "Heard" : "Not yet"}</b></div>`).join("")}` : ""}
  </div></div>`);
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  _stSheetClose(wrap);
}

/* A PLACE ON STATS, BY SESSION (inside "places-page", v766). Tom, of v765 where this tile opened Learn's place page: "i dont think
   clicking a place on the stats tab should take you to a learning journey ... shouldnt it first show something like success rate by
   session and show whats been met that way?"; and of the list of every line, "It almost reads like a raw excel ... have someone click
   multiple times to read this if they want". So: the place's own line, then one row per session (its rate, how much of it is met),
   then one button to the list of everything. He asked that the button not be named for one side ("What you hear"): it is the full list.
   A session's rate is counted from its own plays (reviews cannot be given to one session), and shows from SESSION_RATE_MIN answers. */
const SESSION_RATE_MIN = 10;
function statsPlaceBySession(p) {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const by = {}; (state.sessions || []).forEach(x => { if (!x.lessonId) return; const e = by[x.lessonId] = by[x.lessonId] || { n: 0, ok: 0 }; e.n += x.phrases || 0; e.ok += x.correct || 0; });
  const all = DECK ? DECK.stages.flatMap(st => st.lessons) : [];
  const lessons = (p.lessons || []).slice().sort((x, y) => all.indexOf(x) - all.indexOf(y));
  const a = p.answers || { n: 0, ok: 0 }, total = p.total || 0, metN = p.metN || 0;
  const line = p.known ? "Marked Known. It is not taught or reviewed." : p.notYet ? "Not started"
    : p.rate != null ? `${p.rate}% success rate, all time: ${a.ok} of ${a.n} answers right. ${metN} of ${total} met.`
    : `${metN} of ${total} met.${a.n ? ` ${a.n} answer${a.n === 1 ? "" : "s"} so far; the rate shows at ${PLACE_RATE_MIN}.` : ""}`;
  const rows = lessons.map(l => {
    const rec = state.lessons[l.id], items = l.items || [], met = items.filter(it => { const s = learnPeek(it); return s && s.exposures >= 1; }).length;
    const e = by[l.id] || { n: 0, ok: 0 }, rate = e.n >= SESSION_RATE_MIN ? Math.round(100 * e.ok / e.n) + "%" : null;
    const state_ = rec && rec.known ? "Known" : !rec && !met ? "Not played" : null;
    return `<div class="st-shrow${state_ === "Not played" ? " dim" : ""}"><span>${l.title}<small>${met} of ${items.length} met</small></span><b>${state_ || rate || "\u2013"}</b></div>`;
  }).join("");
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div><div class="sheet st-sheet"><div class="sheet-grab"></div>
    <div class="sheet-title st-shtitle"><span class="st-ic">${icon(p.icon, 22)}</span>${p.name}</div>
    <div class="st-subline">${line}</div>
    ${rows ? `<div class="st-shhead">By session</div>${rows}` : ""}
    <button class="st-full" role="button"><span>Full list<small>Every word and phrase here</small></span>${icon("caret-right", 18)}</button>
  </div></div>`);
  wrap.querySelector(".st-full").addEventListener("click", () => statsPlaceSheet(p, { full: true }));
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show")); setTimeout(() => wrap.classList.add("show"), 60);
  _stSheetClose(wrap);
}

/* ---- the place sheet as a record (places-record, chat 12/11 §1): the rate, then every line with met or not yet. No strength numbers. ---- */
function statsPlaceRecordSheet(p, o) {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const metIds = new Set((p.met || []).map(m => m.it.id));
  const list = arr => arr.slice().sort((a, b) => (metIds.has(a.id) === metIds.has(b.id) ? 0 : metIds.has(a.id) ? -1 : 1))
    .map(it => `<div class="st-shrow${metIds.has(it.id) ? "" : " dim"}"><span>${it.es}</span><b>${metIds.has(it.id) ? "Met" : "Not yet"}</b></div>`).join("");
  const sentences = (p.items || []).filter(it => it.sentence), words = (p.items || []).filter(it => !it.sentence);
  const heard = (typeof _placeHeard === "function") ? _placeHeard(sentences) : new Set();
  const replies = []; const seenR = new Set();
  sentences.forEach(it => (it.replies || []).forEach(r => { const k = (typeof _replyKey === "function") ? _replyKey(r[0]) : r[0]; if (seenR.has(k)) return; seenR.add(k); replies.push({ es: r[0], en: r[1], heard: heard.has(k) }); }));
  replies.sort((a, b) => (a.heard === b.heard ? 0 : a.heard ? 1 : -1));
  const a = p.answers || { n: 0, ok: 0 }, total = p.total || 0, metN = p.metN || 0;
  const line = p.known ? "Marked Known. It is not taught or reviewed." : p.notYet ? (isStaged("places-page") ? "Not started" : "Not started. Its first session opens it.")
    : (o && o.noRate) ? `${metN} of ${total} met.`   // opened from Learn, which carries no rates
    : p.rate != null ? `${p.rate}% success rate, all time: ${a.ok} of ${a.n} answers right. ${metN} of ${total} met.`
    : `${metN} of ${total} met.${a.n ? ` ${a.n} answer${a.n === 1 ? "" : "s"} so far; the rate shows at ${PLACE_RATE_MIN}.` : ""}`;
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div><div class="sheet st-sheet"><div class="sheet-grab"></div>
    <div class="sheet-title st-shtitle"><span class="st-ic">${icon(p.icon, 22)}</span>${p.name}</div>
    <div class="st-subline">${line}</div>
    ${sentences.length ? `<div class="st-shhead">Sentences</div>${list(sentences)}` : ""}
    ${words.length ? `<div class="st-shhead">Words</div>${list(words)}` : ""}
    ${replies.length ? `<div class="st-shhead">What you hear</div>${replies.map(r => `<div class="st-shrow${r.heard ? "" : " dim"}"><span>${r.es}<small>${r.en}</small></span><b>${r.heard ? "Heard" : "Not yet"}</b></div>`).join("")}` : ""}
  </div></div>`);
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  _stSheetClose(wrap);
}

/* ---- the month sheet: a grid, a cell per day with its minutes, paged back to the first day ---- */
/* THE TIME SHEET, RE-CUT (STAGED "time-sheet"; Tom 12/13). His notes, in order:
   - 'the sub headline reads "minutes you spent in sessions, back to your first day" I feel like back to your first day is obvious ...
     It should jut be "minutes in sessions"': the line is "Minutes in sessions."
   - "there's some days highlighted without any minutes listed": a day with under 30 seconds in sessions was lit, and its minutes
     rounded to 0, which was not drawn. A day played now reads at least 1.
   - "Is there also a way to show weight for the minutes across the month? ... like 30 is better than 1 min": a played day is shaded in
     four steps on a fixed scale (1 to 4 min, 5 to 14, 15 to 29, 30 and up), so thirty minutes looks the same in any month. The shade is
     the Time tile's blue (blue is activity on this page); the gold squares are gone.
   - "the current smaller min number under the date number isn't an ideal style, lets think of other options": four ways were tried in
     the What changed box (v699: date over minutes, shade only, minutes big, a bar). His pick 12/13: "I like minutes big". A played day
     shows its minutes as the figure, with the date small in the corner. A tap on a played day reads it out beside the month's total.
   Off: the sheet as live.
   NOV 1'S UNDERLINE (his screenshot 12/13), found and fixed live in v700: a day before the first timed day carried the class "blank", and
   styles.css has an older ".blank" rule for the empty slot in a fill-in exercise (a gold line under it, a minimum width, gold text).
   The day picked all three up. The class is "pre" now. His first timed day is Nov 2, so Nov 1 was the only such day in view. */
function statsMonthSheet(d, opts) {   // opts.ym "2026-11": the month to open on (the What changed box opens on a month that has minutes)
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const today = todayStr(), first = d.firstTimed || today;
  const start = opts && opts.ym ? opts.ym + "-01" : today;
  let y = +start.slice(0, 4), m = +start.slice(5, 7) - 1;
  const firstY = +first.slice(0, 4), firstM = +first.slice(5, 7) - 1;
  const cut = isStaged("time-sheet");
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div><div class="sheet st-sheet"><div class="sheet-grab"></div><div class="sheet-title">Time</div><div class="st-subline">${cut ? "Minutes in sessions." : "Minutes you spent in sessions, back to your first day."}</div><div class="st-month${cut ? " tm" : ""}"></div></div></div>`);
  const draw = () => {
    const box = wrap.querySelector(".st-month"), label = new Date(y, m, 1).toLocaleDateString("en-US", { month: "long", year: y === +today.slice(0, 4) ? undefined : "numeric" });
    const days = new Date(y, m + 1, 0).getDate(), lead = (new Date(y, m, 1).getDay() + 6) % 7;   // Monday first
    let total = 0, cells = "";
    for (let i = 1; i <= days; i++) {
      const iso = `${y}-${String(m + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`, ms = d.byDay[iso] || 0, mins = cut && ms ? Math.max(1, Math.round(ms / 60000)) : Math.round(ms / 60000);
      total += ms;
      const lv = !cut || !ms ? "" : ` lv${mins >= 30 ? 4 : mins >= 15 ? 3 : mins >= 5 ? 2 : 1}`;
      const inner = !cut || !ms ? `${i}<small>${mins || ""}</small>` : `<em>${i}</em><b>${mins}</b>`;
      cells += `<span class="st-day${ms ? " on" : ""}${lv}${iso < first ? " pre" : ""}${iso === today ? " today" : ""}${iso > today ? " future" : ""}"${cut && ms ? ` data-iso="${iso}" data-ms="${ms}" role="button" tabindex="0"` : ""}>${inner}</span>`;
    }
    const atStart = y === firstY && m === firstM, atEnd = y === +today.slice(0, 4) && m === +today.slice(5, 7) - 1;
    const sinceLine = atStart && first !== today && first.slice(0, 7) === `${y}-${String(m + 1).padStart(2, "0")}` ? `, since the ${+first.slice(8, 10)}${["th", "st", "nd", "rd"][(+first.slice(8, 10) % 10 > 3 || [11, 12, 13].includes(+first.slice(8, 10) % 100)) ? 0 : +first.slice(8, 10) % 10]}` : "";
    box.innerHTML = `<div class="st-mhead"><button class="st-nav${atStart ? " off" : ""}" aria-label="Earlier">${icon("caret-left", 16)}</button><span class="st-mtitle">${label}</span><button class="st-nav${atEnd ? " off" : ""}" aria-label="Later">${icon("caret-right", 16)}</button></div>
      <div class="st-mgrid">${["M", "T", "W", "T", "F", "S", "S"].map(x => `<span class="st-md">${x}</span>`).join("")}${"<span></span>".repeat(lead)}${cells}</div>
      <div class="st-line"><span>${total ? `${_stHours(total)} in ${label}${sinceLine}.` : `Nothing in ${label}.`}</span><span class="st-picked"></span></div>`;
    box.querySelectorAll(".st-nav").forEach((b, i) => b.addEventListener("click", () => { if (b.classList.contains("off")) return; m += i ? 1 : -1; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } draw(); }));
    if (cut) box.querySelectorAll(".st-day[data-iso]").forEach(c => c.addEventListener("click", () => {   // a tap on a played day reads it out
      const was = c.classList.contains("sel"); box.querySelectorAll(".st-day.sel").forEach(x => x.classList.remove("sel"));
      const out = box.querySelector(".st-picked"); if (was) { out.textContent = ""; return; }
      c.classList.add("sel"); const ms = +c.dataset.ms;
      out.textContent = `${_stShortDate(c.dataset.iso + "T12:00:00")}: ${ms < 60000 ? "under 1 min" : _stHours(ms)}`;
    }));
  };
  draw();
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  _stSheetClose(wrap);
}

/* ---- the Test Lab's three states (chat's script; nothing touches state) ---- */
function statsPreviewData(which) {
  const base = statsData();
  const P = (over) => STATS_PLACES.map(p => Object.assign({ key: p.key, name: p.name, icon: p.icon, items: [], lessons: [], met: [] }, over[p.key] || { notYet: true }));
  const week = (mins) => base.week.map((w, i) => Object.assign({}, w, { ms: (mins[i] || 0) * 60000 }));
  const fortnight = (ns, oks) => base.days14.map((x, i) => ({ day: x.day, n: ns[i] || 0, ok: oks[i] || 0 }));
  if (which === "zero") return { days14: fortnight([], []), prevRate: null, tot: null, hero: { rate: null }, places: P({}), week: week([]), byDay: {}, firstTimed: null, rows: [], best: [], counting: base.counting, recordEmpty: true, totals: null, trips: [], zero: true };
  if (which === "week1") return { days14: fortnight([0,0,0,0,0,0,0,0,14,0,19,12,0,16], [0,0,0,0,0,0,0,0,12,0,17,10,0,15]), prevRate: null, tot: { sessions: 4, exercises: 61, right: 54, sinceSessions: "November", sinceRecord: "Nov 10", same: true },
    hero: { rate: 88, all: 88, n: 4, ph: 61, ok: 54 }, places: P({ counter: { score: 54, fading: 4, rate: 89, metN: 9, total: 22 }, table: { score: 41, fading: 6, metN: 6, total: 34 } }), week: week([0, 12, 0, 18, 9, 0, 22]), byDay: {}, firstTimed: daysAgoStr(5),
    rows: [{ name: "Listening", rate: 94, change: null }, { name: statKindName("pick"), rate: 91, change: null }, { name: "Building", rate: 82, change: null }], best: [], counting: base.counting, recordEmpty: false,
    totals: { line: "Since Nov 10: 4 sessions, 61 exercises, 54 right." }, trips: [], zero: false };
  return { days14: fortnight([38,0,41,22,0,35,52,30,0,44,28,61,40,67], [34,0,38,20,0,31,48,27,0,41,25,56,36,61]), prevRate: 88, tot: { sessions: 48, exercises: 458, right: 417, sinceSessions: "July", sinceRecord: "Oct 6", same: false },
    hero: { rate: 91, all: 90, n: 22, ph: 458, ok: 417 }, places: P({ counter: { score: 88, solid: true, fading: 2, rate: 93, metN: 22, total: 22 }, table: { score: 85, fading: 1, rate: 91, metN: 31, total: 34 }, street: { score: 91, fading: 0, rate: 94, metN: 24, total: 26 }, shop: { score: 79, fading: 3, rate: 88, metN: 9, total: 14 }, paying: { score: 83, fading: 1, rate: 90, metN: 12, total: 19 } }), week: week([14, 22, 0, 31, 9, 18, 27]), byDay: {}, firstTimed: daysAgoStr(27),
    rows: [{ name: "Listening", rate: 96, change: "steady" }, { name: statKindName("pick"), rate: 93, change: "up 4" }].concat(statKindsSplit() ? [{ name: "Matching", rate: 97, change: null }] : [], [{ name: "Building", rate: 85, change: "down 3" }, { name: "Typing", rate: 88, change: "steady" }]),
    best: [{ name: "Help", delta: 35000, ms: 161000, right: "23 of 23", date: "Oct 30" }, { name: "Counter", delta: 29000, ms: 252000, right: "30 of 30", date: "Oct 25" }, { name: "Street", delta: 20000, ms: 185000, right: "23 of 23", date: "Oct 28" }, { name: "Review", delta: 12000, ms: 80000, right: "12 of 12", date: "Oct 29" }, { name: "Counter words · Part 2", delta: -8000, ms: 122000, right: "14 of 14", date: "Oct 22" }],
    counting: base.counting, recordEmpty: false, totals: { line: "48 sessions since July. 458 exercises since Oct 6, 417 right." }, trips: [], zero: false };
}

/* ============================== STATS IN TILES (STAGED "stats-tiles"; Tom 12/5, direction C of the three drawn) ==============================
   His references: Apple Fitness for the tiles (different sizes, the title inside the tile, quick figures beside the picture, Trends as
   an arrow, a name, and a figure) and Whoop for the range (a bar from 0 to 100 with a mark where you are). Nothing new is measured:
   every figure comes from statsData(). Colours carry Home's meanings: gold a score, blue activity, green strength; down is grey.
   The top tile ("we just need to hero up the top section"): three shapes were tried (v679); Tom picked the second on 12/8, the big number
   beside the fortnight day by day with one line against the fortnight before. Tapping it opens the fortnight day by day (his question 12/8).
   The words in the tiles are Code's drafts for chat. */
const STATS_TILE_WORDS = {
  heroTitle: "Last 14 days",
  right: "Right", sessions: "Sessions", exercises: "Exercises", allTime: "All time",
  up: n => `Up ${n}% from the two weeks prior.`, down: n => `Down ${n}% from the two weeks prior.`, level: "Level with the two weeks prior.",   // Tom 12/8: "on the two weeks before" read oddly; then "it should say down 20% not down 20"
  dayLine: (ok, n) => `${ok} of ${n} right`, noDays: "Nothing in the last 14 days.",
  placesKey: "your score, out of 100",
  fading: n => `${n} fading`, strong: "All strong", notYet: "Not started", known: "Known",
  placesKeyRec: "success rate, all time",   // Tom 12/11 ("success rate", not just "right, all time"); chat ruled "right, all time"
  metOf: (a, b) => `${a} of ${b} met`,   // places-record: the key is chat's (12/11); "N of M met" is Code's draft
  trendsLine: "Last 14 days vs. the 8 weeks before.",   // shipped v697 (Tom 12/11: "The last 14 days against your own average" "sounds AI. It needs to be more matter of a fact"); it says exactly what is compared
  week: "This week", quickest: "Quickest", under: t => isStaged("quickest-line") ? `${t} under average.` : `${t} under your usual.`, over: t => isStaged("quickest-line") ? `${t} over average.` : `${t} over your usual.`,   // "usual" becomes "average" (Tom 12/12: "We also say usual here. Should it just be average?"); the sheet behind already says average
  totals: "All time", tSessions: "sessions", tExercises: "exercises", tRight: "right",
};
function _stClock(ms) { const sec = Math.round(ms / 1000); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`; }
function _stStrip(days, tall) {   // the fortnight as fourteen bars: answers per day, today at the right
  const maxN = Math.max(1, ...(days || []).map(x => x.n));
  return `<div class="sx-strip" aria-hidden="true" style="height:${tall + 4}px">${(days || []).map(x => `<i class="${x.n ? "on" : ""}" style="height:${x.n ? Math.max(4, Math.round(tall * x.n / maxN)) : 3}px"></i>`).join("")}</div>`;
}
function _stRange(score, lo, hi) {   // ten steps: four low, three in the middle, three high; a mark where the score sits. lo and hi: the bar's ends (0 and 100 unless given)
  const steps = Array.from({ length: 10 }, (_, k) => `<i class="${k < 4 ? "f" : k < 7 ? "m" : "s"}"></i>`).join("");
  const a = lo == null ? 0 : lo, b = hi == null ? 100 : hi, at = score == null ? null : 100 * (score - a) / (b - a);
  return `<span class="sx-rg"><span class="sx-rg-t">${steps}</span>${at == null ? "" : `<span class="sx-rg-now" style="left:${Math.max(2, Math.min(98, at))}%"></span>`}</span>`;
}
function _statsTiles(wrap, d, preview) {
  const W = STATS_TILE_WORDS, h = d.hero, chev = icon("caret-right", 14);
  // ---- the top tile: the number, its fortnight, one line against the fortnight before, three quick figures
  const has = h.rate != null;
  const emptyLine = d.zero ? "Your first session sets this." : d.recordEmpty ? STATS_LINES.counting(d.counting) : `No sessions in the last 14 days.${h.all != null ? ` ${h.all}% all time.` : ""}`;
  const quick = has ? `<dl class="sx-qs"><div><dt>${W.right}</dt><dd class="gold">${h.ok}<i>/${h.ph}</i></dd></div><div><dt>${W.sessions}</dt><dd class="blue">${h.n}</dd></div><div><dt>${W.allTime}</dt><dd>${h.all}<i>%</i></dd></div></dl>` : "";
  const diff = has && d.prevRate != null ? h.rate - d.prevRate : null;
  const say = diff == null ? "" : `<p class="sx-say">${Math.abs(diff) <= 2 ? W.level : diff > 0 ? W.up(diff) : W.down(-diff)}</p>`;
  const top = !has ? `<div class="sx-tile sx-hero"><div class="sx-h"><span>${W.heroTitle}</span></div><div class="sx-big dim">&ndash;</div><p class="sx-sub">${emptyLine}</p></div>`
    : `<div class="sx-tile sx-hero tap" role="button" tabindex="0" aria-label="See the last 14 days, day by day"><div class="sx-h"><span>${W.heroTitle}</span>${chev}</div><div class="sx-row"><div class="sx-big">${h.rate}<i>%</i></div>${_stStrip(d.days14, 36)}</div>${say}${quick}</div>`;
  const topEl = el(top);
  if (has) { const open = () => preview ? toast("A preview: the real tile opens your fortnight") : statsFortnightSheet(d); topEl.addEventListener("click", open); topEl.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } }); }
  wrap.appendChild(topEl);
  // ---- places: one tile, a row and a range each
  const pl = el(`<div class="sx-tile"><div class="sx-h"><span>Places</span><span class="sx-key"><i></i>${W.placesKey}</span></div><div class="sx-plist"></div></div>`);
  const rec = isStaged("places-record");
  if (rec) {   // a record: the rate is the figure and the mark; under the name, how much of the place is met
    pl.querySelector(".sx-plist").classList.add("rec");
    pl.querySelector(".sx-key").innerHTML = `<i></i>${W.placesKeyRec}`;
    d.places.forEach(p => {
      const sub = p.known ? W.known : p.notYet ? W.notYet : W.metOf(p.metN || 0, p.total || 0);
      const row = el(`<button class="sx-prow${p.notYet ? " ny" : ""}" aria-label="${p.name}"><span class="sx-pi">${icon(p.icon, 20)}</span><span class="sx-pt"><span>${p.name}</span><em>${sub}</em></span>${_stRange(p.rate == null ? null : p.rate, PLACE_BAR_LO, PLACE_BAR_HI)}<b class="sx-pn">${p.rate == null ? "" : `${p.rate}<i>%</i>`}</b></button>`);
      row.addEventListener("click", () => preview ? toast("A preview: the real rows open the place") : statsPlaceSheet(p));
      pl.querySelector(".sx-plist").appendChild(row);
    });
    // the bar's two ends, said once under the list in the bars' own column (Tom 12/11: a sentence about the bars "sounds AI"; no numbers on every row)
    pl.appendChild(el(`<div class="sx-axis" aria-hidden="true"><span></span><span></span><span class="sx-ax"><i>${PLACE_BAR_LO}%</i><i>${PLACE_BAR_HI}%</i></span><span></span></div>`));
  }
  else d.places.forEach(p => {
    const fading = (p.met || []).filter(m => m.strength < RETENTION_FADE).length;
    const sub = p.known ? W.known : p.notYet ? W.notYet : p.fading != null ? (p.fading ? W.fading(p.fading) : W.strong) : fading ? W.fading(fading) : W.strong;
    const isFade = !p.known && !p.notYet && (p.fading != null ? p.fading > 0 : fading > 0);
    const row = el(`<button class="sx-prow${p.notYet ? " ny" : ""}${p.solid ? " solid" : ""}" aria-label="${p.name}"><span class="sx-pi">${icon(p.icon, 20)}</span><span class="sx-pt"><span>${p.name}</span><em class="${isFade ? "fade" : ""}">${sub}</em></span>${_stRange(p.notYet || p.known ? null : p.score)}<b class="sx-pn">${p.notYet || p.known ? "" : p.score}</b></button>`);
    row.addEventListener("click", () => preview ? toast("A preview: the real rows open the place") : statsPlaceSheet(p));
    pl.querySelector(".sx-plist").appendChild(row);
  });
  wrap.appendChild(pl);
  // ---- trends: an arrow, a name, a figure
  const arrow = k => k === "up" ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15l7-7 7 7"/></svg>` : k === "down" ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg>` : `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 12h12"/></svg>`;
  const tr = el(`<div class="sx-tile"><div class="sx-h"><span>Trends</span></div></div>`);
  if (d.rows.length) {
    const tap = isStaged("trends-sheet"), tag = tap ? "button" : "div";   // STAGED: a row opens that kind (Tom 12/12: "trends should be clickable")
    const trs = el(`<div class="sx-trs">${d.rows.map(r => { const k = r.change && r.change.startsWith("up") ? "up" : r.change && r.change.startsWith("down") ? "down" : "flat"; return `<${tag} class="sx-tr ${k}"${tap ? ` aria-label="${r.name}"` : ""}><span class="sx-ta">${arrow(k)}</span><span class="sx-tt"><span>${r.name}</span><b>${r.rate}%</b></span></${tag}>`; }).join("")}</div>`);
    if (tap) [...trs.children].forEach((b, i) => b.addEventListener("click", () => preview || !d.rows[i].kind ? toast("A preview: the real rows open the exercise") : statsKindSheet(d.rows[i])));
    tr.appendChild(trs);
    tr.appendChild(el(`<p class="sx-sub sx-trline">${W.trendsLine}</p>`));
  } else tr.appendChild(el(`<p class="sx-sub">${d.recordEmpty ? STATS_LINES.counting(d.counting) : "Nothing in the last 14 days."}</p>`));
  wrap.appendChild(tr);
  // ---- time and the quickest session, side by side
  const weekMs = d.week.reduce((a, w) => a + w.ms, 0), any = d.week.some(w => w.ms > 0), max = Math.max(1, ...d.week.map(w => w.ms));
  const wm = Math.round(weekMs / 60000), wh = Math.floor(wm / 60), wr = wm % 60;
  const weekFig = !any ? "&ndash;" : wh ? `${wh}<i>h</i>${wr ? ` ${wr}<i>min</i>` : ""}` : `${wm}<i>min</i>`;
  const pair = el(`<div class="sx-pair"></div>`);
  const tw = el(`<button class="sx-tile" aria-label="See the month"><div class="sx-h"><span>Time</span>${chev}</div><p class="sx-k">${W.week}</p><p class="sx-n blue${any ? "" : " dim"}">${weekFig}</p>
    <div class="sx-bars">${d.week.map((w, i) => `<span><i class="${w.ms ? "on" : ""}" style="height:${w.ms ? Math.max(4, Math.round(40 * w.ms / max)) : 3}px"></i><em class="${i === 6 ? "today" : ""}">${w.label.slice(0, 1)}</em></span>`).join("")}</div></button>`);
  tw.addEventListener("click", () => preview ? toast("A preview: the real tile opens the month") : statsMonthSheet(d));
  pair.appendChild(tw);
  const b = d.best[0];
  const bt = el(b ? `<button class="sx-tile" aria-label="See your best sessions"><div class="sx-h"><span>${W.quickest}</span>${chev}</div><p class="sx-k two">${b.name}</p><p class="sx-n green">${_stClock(b.ms)}</p><p class="sx-sub">${b.date}. ${b.right} right, ${b.delta < 0 ? W.over(_stDur(-b.delta)) : W.under(_stDur(b.delta))}</p></button>`
    : `<div class="sx-tile"><div class="sx-h"><span>${W.quickest}</span></div><p class="sx-n dim">&ndash;</p><p class="sx-sub">${STATS_LINES.counting(d.counting)}</p></div>`);
  if (b) bt.addEventListener("click", () => statsBestSheet(d));
  pair.appendChild(bt);
  wrap.appendChild(pair);
  // ---- totals as figures (the sentence broke in two)
  if (d.tot) {
    const t = d.tot, note = t.sinceRecord == null ? `Since ${t.sinceSessions}.` : t.same ? `Since ${t.sinceRecord}.` : `Sessions since ${t.sinceSessions}. Exercises counted since ${t.sinceRecord}.`;
    wrap.appendChild(el(`<div class="sx-tile"><div class="sx-h"><span>${W.totals}</span></div><dl class="sx-tot"><div><dd>${t.sessions}</dd><dt>${W.tSessions}</dt></div>${t.sinceRecord == null ? "" : `<div><dd>${t.exercises}</dd><dt>${W.tExercises}</dt></div><div><dd>${t.right}</dd><dt>${W.tRight}</dt></div>`}</dl><p class="sx-sub">${note}</p></div>`));
  }
  // ---- trips, as before
  if (d.trips.length && typeof afterTripOn === "function" && afterTripOn()) {   // the medals, oldest first, and one empty setting (chat 12/13 §5)
    wrap.appendChild(_stHead("Trips"));
    wrap.appendChild(statsMedalsRow());
  } else if (d.trips.length) {
    wrap.appendChild(_stHead("Trips"));
    d.trips.slice().reverse().forEach(t => {
      const di = destInfo(t.destination), band = readinessBand(t.readinessAtDeparture);
      wrap.appendChild(el(`<div class="archive-row"><div class="arch-dest">${flagMark(di.key)} ${di.label}</div><div class="arch-meta">${t.tripDate}</div><div class="arch-score ${band.cls}">${t.readinessAtDeparture}%</div></div>`));
    });
  }
  if (d.zero) wrap.appendChild(el(`<div class="st-fills">${STATS_LINES.zero}</div>`));
}
/* ONE KIND OF EXERCISE, behind a Trends row (STAGED "trends-sheet"; Tom 12/12: "trends should be clickable so let's think through what
   it would show"). Only what the record already holds, per day and kind: answers, right, and time. First the two windows the arrow
   compares, side by side (right, answers, time per answer; for Listening also right with no replay); then the ten weeks, newest first.
   What the record does not hold is which words were missed in a kind, so the sheet cannot name them. The words are Code's drafts. */
function statsKindDetail(kind) {
  const asOf = statsAsOf(), back = n => asOf ? _dateAdd(asOf, -n) : dayStr(new Date(Date.now() - n * 864e5));
  const S = state.stats || {}, since14 = back(13), since56 = back(13 + 56), end = back(0);
  const z = () => ({ n: 0, ok: 0, ms: 0, fh: 0 }), win = z(), usual = z(), weeks = Array.from({ length: 10 }, (_, i) => Object.assign(z(), { from: back(i * 7 + 6), to: back(i * 7) }));
  Object.keys(S).forEach(d => { if (d > end || d < since56) return; Object.entries(S[d] || {}).forEach(([k, e]) => {
    if (_stFoldKind(k) !== kind) return;
    const add = t => { t.n += e.n || 0; t.ok += e.ok || 0; t.ms += e.ms || 0; t.fh += e.fh || 0; };
    add(d >= since14 ? win : usual);
    const w = weeks.find(x => d >= x.from && d <= x.to); if (w) add(w);
  }); });
  return { win, usual, weeks };
}
function statsKindSheet(row) {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const k = statsKindDetail(row.kind), w = k.win, u = k.usual;
  const pct = (a, b) => b ? `${Math.round(100 * a / b)}%` : "&ndash;", sec = t => t.n && t.ms ? `${(t.ms / t.n / 1000).toFixed(1)}s` : "&ndash;";
  const line = (name, a, b) => `<div><span>${name}</span><b>${a}</b><b>${b}</b></div>`;
  const span = x => { const a = new Date(x.from + "T12:00:00"), b = new Date(x.to + "T12:00:00"), m = d => d.toLocaleDateString("en-US", { month: "short" }); return m(a) === m(b) ? `${m(a)} ${a.getDate()} to ${b.getDate()}` : `${m(a)} ${a.getDate()} to ${m(b)} ${b.getDate()}`; };
  const played = k.weeks.filter(x => x.n > 0);
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div><div class="sheet st-sheet"><div class="sheet-grab"></div><div class="sheet-title">${row.name}</div>
    <div class="sx-cmp"><div class="h"><span></span><b>Last 14 days</b><b>8 weeks before</b></div>
      ${line("Right", pct(w.ok, w.n), pct(u.ok, u.n))}${line("Answers", w.n, u.n || "&ndash;")}${line("Time per answer", sec(w), sec(u))}
      ${row.kind === "listen" ? line("Right with no replay", pct(w.fh, w.n), pct(u.fh, u.n)) : ""}</div>
    <div class="st-shhead">By week</div>
    ${played.length ? played.map(x => `<div class="st-shrow"><span>${span(x)}<small>${STATS_TILE_WORDS.dayLine(x.ok, x.n)}</small></span><b>${Math.round(100 * x.ok / x.n)}%</b></div>`).join("") : `<div class="st-shempty">Nothing in the last ten weeks.</div>`}
  </div></div>`);
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  _stSheetClose(wrap);
}
/* the five best sessions, behind the Quickest tile (the list Stats shows on the page today) */
function statsBestSheet(d) {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div><div class="sheet st-sheet"><div class="sheet-grab"></div><div class="sheet-title">Best sessions</div><div class="st-subline">${STATS_LINES.best}</div>
    <div class="st-list best" style="margin-top:12px">${d.best.map((b, i) => `<div class="st-row"><span class="st-rk">${i + 1}</span><span class="st-rnm"><span>${b.name}</span><small><b>${b.right}</b><span>${_stDur(b.ms)}</span><span>${b.date}</span></small></span><span class="st-rt${b.delta < 0 ? " over" : ""}">${_stDur(Math.abs(b.delta))} ${b.delta < 0 ? "over" : "under"}</span></div>`).join("")}</div></div></div>`);
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  _stSheetClose(wrap);
}
/* the fortnight day by day, behind the top tile: the bars again, larger, then each day you played, newest first */
function statsFortnightSheet(d) {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const W = STATS_TILE_WORDS, days = d.days14 || [], played = days.filter(x => x.n > 0).reverse();
  const label = iso => new Date(iso + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const ends = days.length ? `<div class="sx-ends"><span>${_stShortDate(days[0].day + "T12:00:00")}</span><span>Today</span></div>` : "";
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div><div class="sheet st-sheet"><div class="sheet-grab"></div><div class="sheet-title">${W.heroTitle}</div>
    <div class="sx-sheetstrip">${_stStrip(days, 64)}${ends}</div>
    ${played.length ? played.map(x => `<div class="st-shrow"><span>${label(x.day)}<small>${W.dayLine(x.ok, x.n)}</small></span><b>${Math.round(100 * x.ok / x.n)}%</b></div>`).join("") : `<div class="st-shempty">${W.noDays}</div>`}
  </div></div>`);
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  _stSheetClose(wrap);
}

