/* ============================== TRIPS (per-destination progress) ============================== */
function snapshotActive() {
  if (!state.active) return;
  const snap = {}; DEST_FIELDS.forEach(f => snap[f] = state[f]);
  state.trips[state.active] = snap;
}
function applyTrip(key) {
  const t = state.trips[key] || {};
  const defaults = { profile: null, lessons: {}, topicStats: {}, sessions: [], learn: {}, stats: {} };
  DEST_FIELDS.forEach(f => { state[f] = (t[f] !== undefined ? t[f] : defaults[f]); });
}
/* A TRIP HAS A LENGTH, AND THE CLOCK STOPS WHILE YOU ARE THERE (STAGED "trip-length"; chat's ruling 12/11 §2,
   docs/rulings-1211-trip-phases.md; build piece 1 of 4). Until now a trip was one date: it was archived the day it began, and every
   day away kept counting against every word. Now:
   - a trip has a length in days (profile.tripDays; a week when none was given, which covers every trip made before this). Day 1 is the
     departure day; the days there are departure .. departure + length - 1; the return day is departure + length;
   - the trip is archived on the return day, with its length on the record. Readiness at departure is kept the first time the app is
     opened on or after the departure day (profile.leftAt);
   - the clock is stopped on the days there: they are never counted in a word's fade, a due date, a session's age (Momentum, recency),
     or the flame's run, then or afterwards. tripDaysIn(a, b) is the one place that knows: the days already lived inside a trip window
     of the active destination, after day a and up to day b. Everything that counts days takes them away;
   - while there, the dials are also held from below (profile.tripHold): a session can raise them, a miss cannot lower them.
   Home on the trip (the daily pick) and after it are later pieces; here Home only says which day it is.
   With the switch off nothing here runs: a trip is archived on its departure day, as live. */
const TRIP_DAYS_DEFAULT = 7, TRIP_DAYS_MAX = 60;
function tripLenOn() { return typeof isStaged === "function" && isStaged("trip-length"); }
function tripDaysOf(x) { const n = x ? Number(x.tripDays != null ? x.tripDays : x.days) : NaN; return n >= 1 ? Math.min(TRIP_DAYS_MAX, Math.round(n)) : TRIP_DAYS_DEFAULT; }
const _dayNums = new Map();
function _dayNum(s) {   // a day string as a whole number of days, so two days subtract cleanly
  let n = _dayNums.get(s);
  if (n == null) { const a = String(s).slice(0, 10).split("-").map(Number); n = Math.round(Date.UTC(a[0], a[1] - 1, a[2]) / 864e5); if (_dayNums.size > 5000) _dayNums.clear(); _dayNums.set(s, n); }
  return n;
}
// A TEST LAB VIEW (never saved, staging on only): "day 3 of a 7 day trip", so the on-trip state can be seen without setting a real date.
let _tripSimV = null;   // { day, days }, set by the What changed box's Show me and dropped when it closes; a reload drops it too
function tripSimSet(v) { _tripSimV = v; tripWindowsReset(); }
function tripSim() { return _tripSimV && stagingOn() ? _tripSimV : null; }
function tripLive() {   // the trip being counted to or lived: { tripDate, tripDays, sim } or null
  if (tripLenOn()) { const sim = tripSim(); if (sim) return { tripDate: _dateAdd(todayStr(), 1 - sim.day), tripDays: sim.days, sim: true }; }
  const p = state.profile; return p && p.tripDate ? { tripDate: p.tripDate, tripDays: tripDaysOf(p) } : null;
}
let _tripWin = null, _tripClockOff = false;   // _tripClockOff: the Test Lab reads a number with and without the stopped clock
function tripWindowsReset() { _tripWin = null; }
function tripWindows() {   // [[first day, last day lived]] as day numbers; cached for a moment (this is asked once per word)
  const now = Date.now();
  if (_tripWin && now - _tripWin.at < 1500 && _tripWin.active === state.active) return _tripClockOff ? [] : _tripWin.list;
  const list = [];
  if (tripLenOn()) {
    const today = _dayNum(todayStr());
    const add = (dep, days) => { if (!dep) return; const a = _dayNum(dep), b = Math.min(a + days - 1, today); if (b >= a) list.push([a, b]); };
    (state.archive || []).forEach(r => { if (r.destination === state.active) add(r.tripDate, tripDaysOf(r)); });
    const t = tripLive(); if (t) add(t.tripDate, t.tripDays);
  }
  _tripWin = { at: now, active: state.active, list };
  return _tripClockOff ? [] : list;
}
function tripDaysIn(fromDay, toDay) {   // days already lived on a trip, after fromDay and up to toDay (today when not given)
  const w = tripWindows(); if (!w.length || !fromDay) return 0;
  const a = _dayNum(fromDay) + 1, b = _dayNum(toDay || todayStr()); let n = 0;
  for (let i = 0; i < w.length; i++) { const lo = Math.max(a, w[i][0]), hi = Math.min(b, w[i][1]); if (hi >= lo) n += hi - lo + 1; }
  return n;
}
// where the active trip stands: { phase: "before" | "on" | "after" | "none", daysOut, day, days }
function tripPhase() {
  const t = tripLive();
  if (!t) return { phase: (state.archive || []).some(a => a.destination === state.active) ? "after" : "none" };
  const out = daysUntil(t.tripDate);
  if (out > 0 || !tripLenOn()) return { phase: "before", daysOut: Math.max(0, out), days: t.tripDays };
  return { phase: "on", day: Math.min(t.tripDays, 1 - out), days: t.tripDays, sim: !!t.sim };
}
function onTrip() { return tripLenOn() && tripPhase().phase === "on"; }
// a due date with the clock stopped: pushed on by the trip days lived between the answer and the date, so nothing comes due while away
function dueOf(s) {
  if (!s || !s.due) return s ? s.due : null;
  if (!tripWindows().length) return s.due;
  const base = s.lastSeen || s.due; let due = s.due;
  for (let i = 0; i < 4; i++) { const next = _dateAdd(s.due, tripDaysIn(base, due)); if (next === due) break; due = next; }
  return due;
}
// the length question: one row, minus, the figure, plus. The words are Code's drafts (chat ruled the question, not its label).
const TRIP_LEN_WORDS = { label: "Trip length", days: n => `${n} day${n === 1 ? "" : "s"}` };
function tripDaysStepper(get, set) {
  const btn = "width:44px;height:44px;border-radius:12px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font:700 var(--type-5)/1 var(--font-display);cursor:pointer";
  const row = el(`<div id="trip-days" style="display:flex;align-items:center;gap:var(--space-3)"><button type="button" aria-label="One day fewer" style="${btn}">&minus;</button><b style="min-width:76px;text-align:center;font:700 var(--type-4)/1 var(--font-display);font-variant-numeric:tabular-nums"></b><button type="button" aria-label="One day more" style="${btn}">+</button></div>`);
  const [less, more] = row.querySelectorAll("button"), fig = row.querySelector("b");
  const draw = () => { const n = get(); fig.textContent = TRIP_LEN_WORDS.days(n); less.disabled = n <= 1; more.disabled = n >= TRIP_DAYS_MAX; less.style.opacity = n <= 1 ? .4 : 1; more.style.opacity = n >= TRIP_DAYS_MAX ? .4 : 1; };
  less.addEventListener("click", () => { set(Math.max(1, get() - 1)); draw(); });
  more.addEventListener("click", () => { set(Math.min(TRIP_DAYS_MAX, get() + 1)); draw(); });
  draw();
  return row;
}
/* §5.1 trip completion: when the active trip's date passes, freeze a permanent record into the
   archive, de-anchor home, and run tier evaluation. Returns the frozen record (for the one-time
   summary) or null. Readiness is the value AS OF the trip date (nearest daily snapshot ≤ date),
   never recomputed later from decayed state. */
/* A TRIP RECORD LOST WITH THE PHONE'S STORAGE, REBUILT (STAGED trip-backup, 12/13). Tom's phone: the backup says his Spain trip was
   closed on Nov 11 (profile.completedTripDate, written only when a trip is archived) and his archive is empty. The archive was never in
   the backup, so wiping the app's storage took the record and a restore could not bring it back. What the backup does hold is enough to
   make the record again by the same rule that made it: the last daily readiness on or before the departure day, and the sessions
   logged by then. The count of phrases owned that day cannot be known now and is left empty, not guessed. Nothing is rebuilt
   without a daily readiness to stand on. A rebuilt record is marked, and gives way to the real one if a backup ever holds it. */
function rebuildLostTrip(noSave) {
  if (typeof tripBackupOn !== "function" || !tripBackupOn()) return null;
  const p = state.profile;
  if (!p || p.tripDate || !p.completedTripDate || !state.active) return null;
  const day = p.completedTripDate;
  state.archive = state.archive || [];
  if (state.archive.some(a => a && a.destination === state.active && a.tripDate === day)) return null;
  const h0 = (state.scoreHistory || []).filter(h => h && h.date <= day && h.readiness != null).sort((a, b) => (a.date < b.date ? 1 : -1))[0];
  if (!h0) return null;
  const rec = {
    destination: state.active, tripDate: day,
    language: (activePack().tts || "es").slice(0, 2),
    readinessAtDeparture: h0.readiness, bandLabel: readinessBand(h0.readiness).label,
    sessionsCompleted: (state.sessions || []).filter(s => sessionDay(s) <= day).length,
    phrasesLearned: null, completedAt: null, rebuilt: todayStr()
  };
  if (p.tripDays != null) rec.days = tripDaysOf(p);
  state.archive.push(rec);
  state.archive.sort((a, b) => ((a && a.tripDate) || "") < ((b && b.tripDate) || "") ? -1 : ((a && a.tripDate) || "") > ((b && b.tripDate) || "") ? 1 : 0);
  if (!noSave) save();
  return rec;
}
function checkTripCompletion() {
  const p = state.profile;
  if (!p || !p.tripDate || daysUntil(p.tripDate) > 0) return null;
  const withLen = tripLenOn(), days = tripDaysOf(p);
  if (withLen) {
    // the departure day has come: keep the readiness you left with, once. While there the stopped clock makes today's figure the
    // departure figure; if the app was not opened until after the return, the last daily snapshot up to the departure day stands in.
    if (p.leftAt == null) {
      const there = daysUntil(_dateAdd(p.tripDate, days)) > 0;
      const h0 = (state.scoreHistory || []).filter(h => h.date <= p.tripDate).sort((a, b) => (a.date < b.date ? 1 : -1))[0];
      p.leftAt = there || !h0 ? readinessScore() : h0.readiness;
      save();
    }
    if (daysUntil(_dateAdd(p.tripDate, days)) > 0) return null;   // still there: the trip closes on the return day
  }
  state.archive = state.archive || [];
  if (state.archive.some(a => a.destination === state.active && a.tripDate === p.tripDate)) { p.tripDate = null; return null; }
  const hist = (state.scoreHistory || []).filter(h => h.date <= p.tripDate).sort((a, b) => (a.date < b.date ? 1 : -1));
  const readiness = withLen && p.leftAt != null ? p.leftAt : hist.length ? hist[0].readiness : (state.scoresCache || computeScores()).readiness;
  const rec = {
    destination: state.active, tripDate: p.tripDate,
    language: (activePack().tts || "es").slice(0, 2),
    readinessAtDeparture: readiness, bandLabel: readinessBand(readiness).label,
    sessionsCompleted: (state.sessions || []).length,
    phrasesLearned: Object.keys(state.learn || {}).length,
    completedAt: new Date().toISOString()
  };
  if (withLen) rec.days = days;   // the trip's length, kept with it: its days never count against a word
  state.archive.push(rec);
  delete p.leftAt; delete p.tripHold; delete p.between; tripWindowsReset();   // between: Home's marks from the last return (after-trip.js) start again at this one
  p.completedTripDate = p.tripDate; p.tripDate = null;   // §5.1.3 home reverts to non-anchored mode
  save();
  if (typeof applyTierUpdate === "function") applyTierUpdate();   // §5.1.4 trip completion is a tier trigger
  state.pendingTripSummary = rec;
  return rec;
}
// One-time: give already-completed lessons a timestamp so Retention has data, and ensure
// every trip has a sessions log. (Scores build forward from here for existing users.)
function migrateScoring() {
  const now = new Date().toISOString();
  const fix = t => {
    if (!t) return;
    Object.values(t.lessons || {}).forEach(l => { if (l && !l.at) l.at = now; });
    if (!t.sessions) t.sessions = [];
    if (!t.learn) t.learn = {};
  };
  fix(state);                                   // active trip (mirrored at top level)
  Object.values(state.trips || {}).forEach(fix);
  save();
}
// One-time: item ids became lesson-independent (pack:slug, was pack:lesson:slug). Remap every
// learn map's keys old→new so SRS history survives; merge any collisions by keeping the more-
// progressed record. Also called on incoming cloud data (see cloud.js mergeTrip) so a pull from
// an un-migrated device/server can't strand progress under stale keys.
function _remapLearnKeys(learn) {
  if (!learn) return learn;
  const better = (a, b) => { if (!a || !b) return a || b; const x = a.exposures || 0, y = b.exposures || 0; return x !== y ? (x > y ? a : b) : ((a.lastSeen || "") >= (b.lastSeen || "") ? a : b); };
  const out = {};
  Object.keys(learn).forEach(k => {
    const p = k.split(":");
    const nk = p.length === 3 ? p[0] + ":" + p[2] : k;        // pack:lesson:slug -> pack:slug
    out[nk] = out[nk] ? better(out[nk], learn[k]) : learn[k];
  });
  return out;
}
function migrateItemIds() {
  if (state.idsV2) return;
  state.learn = _remapLearnKeys(state.learn);
  Object.values(state.trips || {}).forEach(t => { if (t && t.learn) t.learn = _remapLearnKeys(t.learn); });
  state.idsV2 = true;
  save();
}
function switchDestination(key) {
  if (key === state.active) { renderHome(); return; }
  snapshotActive();
  state.active = key;
  applyTrip(key);
  save(); rebuildDeck();
  state.profile ? renderHome() : renderOnboarding();   // existing trip → its map; brand-new → onboard
}
// One-time migration: existing flat progress is all Barcelona/Spain content → file it under 'spain'.
function migrateTrips() {
  if (state.active || Object.keys(state.trips).length) return;
  const hasData = Object.keys(state.lessons).length > 0 || state.profile;
  if (!hasData) return;
  const prof = state.profile
    ? Object.assign({}, state.profile, { destination: "spain", dialect: "Castilian Spanish" })
    : null;
  state.trips.spain = { profile: prof, lessons: state.lessons, topicStats: state.topicStats };
  state.active = "spain";
  applyTrip("spain");
  save();
}
function tripSummary(key) {
  const t = key === state.active
    ? { profile: state.profile, lessons: state.lessons }
    : (state.trips[key] || {});
  return { done: Object.keys(t.lessons || {}).length, tripDate: (t.profile || {}).tripDate };
}
function renderTrips() {
  clearFooter();
  hideTabbar();
  const app = $("#app"); app.innerHTML = "";
  const wrap = el(`<div class="settings"></div>`);
  wrap.appendChild(el(`<div class="set-head"><button class="close-btn" id="back">${icon('caret-left',26)}</button><h2>Your trips</h2></div>`));
  wrap.appendChild(el(`<p class="onb-dim" style="margin-top:0">Each destination keeps its own progress. Switch anytime, nothing is lost.</p>`));
  app.appendChild(wrap);
  $("#back").addEventListener("click", renderHome);
  const have = new Set([...Object.keys(state.trips), state.active].filter(Boolean));
  DESTINATIONS.forEach(d => {
    if (!have.has(d.key)) return;
    const s = tripSummary(d.key);
    const active = d.key === state.active;
    const days = s.tripDate ? Math.max(0, daysUntil(s.tripDate)) : null;
    /* THE FLAG ON A TRIP'S ROW, three ways (Tom 12/22, under "flags-drawn"): "I want the flags in the trip profile to be closer in size to the
       intake. can I see an option where they arent in the bar/tile selection and another where they take up the full size of the bar/tile on
       the left". IN: small, beside the name (v751). OUT: a round flag at the intake's size, standing outside the tile. FULL: the flag fills
       the tile's left end, top to bottom. */
    const drawn = typeof isStaged === "function" && isStaged("flags-drawn"), how = drawn ? labPick("tripflag", "out") : "in";
    const tile = el(`<div class="set-row${how === "full" ? " trip-full" : ""}" style="cursor:pointer;${active ? "border-color:var(--green)" : ""}">
      ${how === "full" ? `<span class="trip-pane">${destFlagSvg(d.key, 64).replace('class="flag-art"', 'class="flag-fill" preserveAspectRatio="xMidYMid slice"')}</span>` : ""}
      <div class="trip-words"><div class="set-t">${how === "in" ? flagMark(d.key, 24).replace("flag-in", "flag-in flag-big") + " " : ""}${d.label} ${active ? '<span class="you">active</span>' : ""}</div>
      <div class="set-d">${s.done} lesson${s.done === 1 ? "" : "s"} done${days !== null ? ` · ${days}d to go` : ""}</div></div>
      <span class="chev">${active ? "✓" : icon('caret-right',20)}</span></div>`);
    const row = how === "out" ? el(`<div class="trip-line">${destFlagSvg(d.key, 52)}</div>`) : tile;
    if (how === "out") row.appendChild(tile);
    if (!active) row.addEventListener("click", () => switchDestination(d.key));
    wrap.appendChild(row);
  });
  const add = el(`<button class="btn grey" style="margin-top:16px">＋ Start a new destination</button>`);
  add.addEventListener("click", renderOnboarding);
  wrap.appendChild(add);
}
