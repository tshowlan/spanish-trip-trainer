/* scoring.js — Whoop-style scores for the ACTIVE trip.
   Pure functions over state (per-trip sessions/lessons) + DECK (for coverage totals).
   No XP/streak inputs. Recomputed on home render + after each session. */

const _DAY = 864e5;
const _daysSince = iso => (iso ? (Date.now() - new Date(iso).getTime()) / _DAY : Infinity);
function _sessions() { return state.sessions || []; }
// a session's age in days, with the days lived on a trip left out (trip-length, chat 12/11: the clock is stopped while you are there)
function _sessAge(s) { const real = (Date.now() - new Date(s.at).getTime()) / _DAY; return typeof tripDaysIn === "function" ? Math.max(0, real - tripDaysIn(sessionDay(s))) : real; }
function _sessions7() {
  return _sessions().filter(s => _sessAge(s) <= 7);
}

/* ---- Momentum (0-100): rolling activity, smooth decay (no streak resets).
   Third-term design (2026-07-21): the TOP OF THE DIAL IS THE SECOND WEEK — one excellent
   week lands ~70; the last 30 points require 10 active days in the trailing 14. Window-based,
   never streak-based: a missed day erodes, never zeroes. Constants [tune]: 45/25/30 split,
   the /10 second-week bar. ---- */
function momentumScore() {
  const r7 = _sessions7();
  const days7 = new Set(r7.map(sessionDay)).size;              // distinct active days (target 5)
  const sess7 = r7.length;                                     // sessions (target 7)
  // DEVIATION FLAGGED to chat: the pasted spec's third term (days-in-14 / 10) computes 91
  // for one maxed week, contradicting its own stated properties ("one excellent week lands
  // ~70; the top 30 points require the second week"). This term measures the PRIOR week
  // (days 8-14, target 5), which makes both properties true exactly: one perfect week = 70,
  // 100 = 5+ active days in BOTH weeks. One-line revert if the 91 behavior was intended.
  const prior = _sessions().filter(s => { const age = _sessAge(s); return age > 7 && age <= 14; });
  const daysPrior = new Set(prior.map(sessionDay)).size;       // the second-week term (target 5)
  return Math.round(Math.min(100,
    45 * Math.min(1, days7 / 5) + 25 * Math.min(1, sess7 / 7) + 30 * Math.min(1, daysPrior / 5)));
}
// last-7-days session counts, oldest→newest, for the sparkline
function momentumSpark() {
  const out = [];
  for (let i = 6; i >= 0; i--) {
    const day = daysAgoStr(i);
    out.push(_sessions().filter(s => sessionDay(s) === day).length);
  }
  return out;
}

/* ---- Coverage (0-100): strength-aware, demand-weighted category credit across the active pack ----
   §1.1 (scores) each seen phrase contributes coverageCredit = max(0.3, strength/100), unseen = 0, so
   Coverage behaves as STATE (dormancy fades it, no separate decay timer). §1.2 (personalization) each
   category's credit is then weighted by real interaction demand, so Readiness means "ready for the
   interactions THIS trip contains," not "% of lessons ticked." Per category: {total phrases, done
   lessons, seen phrases, credit sum}. */
function coverageCats() {
  const cats = {};
  const byPlace = typeof isStaged === "function" && isStaged("place-weights") && typeof placeGroupOf === "function";   // the seven groups that exist (chat 11/7)
  (typeof DECK !== "undefined" && DECK ? DECK.stages : []).forEach(st => st.lessons.forEach(l => {
    const c = byPlace ? placeGroupOf(l) : categoryOf(l.topic);
    const e = cats[c] || (cats[c] = { total: 0, done: 0, seen: 0, credit: 0 });
    const ldone = lessonDone(l.id), lknown = !!(state.lessons && state.lessons[l.id] && state.lessons[l.id].known);
    if (ldone) e.done++;
    l.items.forEach(it => {
      e.total++;
      const s = (state.learn || {})[it.id];
      if (lknown) { e.seen++; e.credit += 1; }                                                            // KNOWN (chat 11/5): you can do the thing; full credit, no history
      else if (s && s.exposures >= 1) { e.seen++; e.credit += Math.max(0.3, itemStrength(s) / 100); }   // drilled phrase
      else if (ldone) { e.seen++; e.credit += Math.max(0.3, lessonBaselineStrength(l.id) / 100); }       // taught via a completed lesson
      // unseen phrase → 0 credit (counts against Coverage, never against Retention)
    });
  }));
  return cats;
}
function coverageScore() {
  const cats = coverageCats(), keys = Object.keys(cats);
  if (!keys.length) return 0;
  const credit = c => cats[c].total ? cats[c].credit / cats[c].total : 0;                 // §1.2 categoryCredit
  const byPlace = typeof isStaged === "function" && isStaged("place-weights") && typeof placeWeights === "function";
  const w = byPlace ? placeWeights(keys) : (typeof effectiveWeights === "function") ? effectiveWeights(state.profile, keys) : null;   // place groups renormalize over the groups present (chat 11/7)
  if (w) {                                                                                  // demand-weighted
    const wsum = keys.reduce((a, c) => a + (w[c] || 0), 0) || 1;
    return Math.round(keys.reduce((a, c) => a + credit(c) * (w[c] || 0), 0) / wsum * 100);
  }
  return Math.round(keys.reduce((a, c) => a + credit(c), 0) / keys.length * 100);          // fallback: equal weight
}

/* ---- Recency (0-100): decays from last completed session ---- */
function recencyScore() {
  const all = _sessions(); if (!all.length) return 0;
  const lastS = all.reduce((m, s) => (new Date(s.at).getTime() > new Date(m.at).getTime() ? s : m), all[0]);
  return Math.round(100 * Math.exp(-_sessAge(lastS) / 7));
}

/* ---- Retention (0-100): mean per-phrase strength across EVERYTHING you've been taught ---- */
/* Retention is a MEASURED proportion and is never curve-shaped (decisions 2026-07-21);
   its small-n problem gets SHRINKAGE instead: the display pulls toward a neutral prior
   until enough evidence exists (a 10-item day-one account reads ~high-50s, not a fake 100,
   converging to the true mean as items accumulate). Baseline items are prior-flavored
   guesses, not measurements, so they count partially (0.3). K = 20 [tune]. */
function retentionScore() {
  let sumD = 0, nD = 0, sumB = 0, nB = 0;
  const entry = typeof isStaged === "function" && isStaged("retention-entry");   // a word enters Retention at its first review (chat 11/5)
  (typeof DECK !== "undefined" && DECK ? DECK.stages : []).forEach(st => st.lessons.forEach(l => {
    const doneLesson = lessonDone(l.id);
    if (state.lessons && state.lessons[l.id] && state.lessons[l.id].known) return;   // KNOWN sits out of Retention (chat 11/5)
    l.items.forEach(it => {
      const s = (state.learn || {})[it.id];
      if (entry && s && s.exposures >= 1 && !s.reviewed) return;              // met, not yet reviewed: Coverage only until the app has asked once
      if (s && s.exposures >= 1) { sumD += itemStrength(s); nD++; }            // drilled: real reps
      else if (doneLesson) { sumB += lessonBaselineStrength(l.id); nB++; }     // taught, undrilled
    });
  }));
  if (!nD && !nB) return retentionScoreLegacy();
  const nEff = nD + 0.3 * nB;
  const rawMean = (sumD + 0.3 * sumB) / nEff;
  const K = 20;                                                // [tune] shrinkage prior strength
  return Math.round((nEff * rawMean + K * 50) / (nEff + K));
}
// a phrase from a completed lesson you haven't drilled individually: moderate maturity,
// decaying from when the lesson was finished (so old un-reviewed material fades toward 0)
function lessonBaselineStrength(lessonId) {
  const lo = (state.lessons || {})[lessonId];
  if (!lo || !lo.at) return 0;
  return 100 * 0.42 * Math.exp(-Math.max(0, _daysSince(lo.at)) / 7);
}
// pre-M3 fallback: lesson-level forgetting curve (used until the learner has per-item data)
function retentionScoreLegacy() {
  const done = Object.values(state.lessons || {}).filter(l => l && l.at);
  if (!done.length) return 0;
  const mean = done.reduce((a, l) => a + 100 * Math.exp(-_daysSince(l.at) / 7), 0) / done.length;
  return Math.round(mean);
}
// individual phrases sorted weakest-first (for the retention "review" CTA); {id, strength}
function fadingItems() {
  return Object.entries(state.learn || {})
    .filter(([, s]) => s && s.exposures >= 1)
    .map(([id, s]) => ({ id, strength: Math.round(itemStrength(s)) }))
    .sort((a, b) => a.strength - b.strength);
}

/* ---- Trip Readiness (headline composite) ---- */
function readinessScore() {
  return Math.round(0.40 * coverageScore() + 0.40 * retentionScore() + 0.20 * recencyScore());
}
// Bands are stative + bidirectional (scores spec §1.1, decisions 2026-07-16): each completes
// "Readiness: ___", equally true arriving from above or below. Top band = the brand name.
function readinessBand(r) {
  if (r >= 85) return { label: "Tripfluent", cls: "band-top" };
  if (r >= 65) return { label: "Strong", cls: "band-good" };
  if (r >= 40) return { label: "Fair", cls: "band-mid" };
  return { label: "Low", cls: "band-low" };
}

/* ---- Pace check (scores spec §1.1): project Readiness at the trip date ---- */
// Heuristic gap-closing model: continued practice at the current weekly cadence
// closes a shrinking fraction of the gap to a practical ceiling. Returns null when
// there's no trip date, the trip has passed, or the account is still cold-starting.
function paceProjection(readinessArg) {
  const p = state.profile;
  if (!p || !p.tripDate) return null;
  const daysOut = daysUntil(p.tripDate);
  if (daysOut <= 0) return null;
  if (_sessions().length < 5) return null;                     // cold start — too noisy to project (§6.3)
  const current = readinessArg != null ? readinessArg : ((state.scoresCache || {}).readiness);
  if (current == null) return null;
  const weeks = Math.max(0.3, daysOut / 7);
  const spwNow = _sessions7().length;                          // sessions/week = sessions in the last 7 days
  const CEIL = 94, GAIN = 0.10, TARGET = 90;
  const project = spw => spw <= 0
    ? Math.round(current * Math.exp(-daysOut / 21))            // not practicing → slow drift down
    : Math.round(current + (CEIL - current) * (1 - Math.exp(-GAIN * spw * weeks)));
  const projected = project(spwNow);
  const need = (TARGET - current) / (CEIL - current);          // fraction of gap to close for TARGET
  let addSessions = 0, reachable = need < 1;
  if (need > 0 && reachable) {
    const spwNeed = -Math.log(1 - need) / (GAIN * weeks);
    addSessions = Math.max(0, Math.ceil(spwNeed - spwNow));
    if (spwNeed > 10) { reachable = false; addSessions = 0; }   // >10 sessions/wk isn't a realistic ask — drop the lever
  }
  return { projected, target: TARGET, daysOut, spwNow, addSessions, reachable, onTrack: projected >= 85 };
}

/* ---- fading phrases grouped by scenario category (for retention notifications) ---- */
function fadingByCategory(threshold) {
  const cut = threshold == null ? 40 : threshold;
  const out = {};
  (typeof DECK !== "undefined" && DECK ? DECK.stages : []).forEach(st => st.lessons.forEach(l => {
    const cat = categoryOf(l.topic);
    l.items.forEach(it => {
      const ls = (state.learn || {})[it.id];
      const strength = ls && ls.exposures >= 1 ? itemStrength(ls) : (lessonDone(l.id) ? lessonBaselineStrength(l.id) : null);
      if (strength != null && strength < cut) out[cat] = (out[cat] || 0) + 1;
    });
  }));
  return out;
}

/* ---- notification snapshot: the honest numbers the backend cites when it sends a push ---- */
function notifSnapshot() {
  const s = state.scoresCache || computeScores();
  const fading = fadingByCategory(40);
  const lastAt = _sessions().reduce((m, x) => Math.max(m, new Date(x.at).getTime()), 0);
  return {
    readiness: s.readiness, retention: s.retention, momentum: s.momentum,
    coverage: s.coverage, recency: s.recency,
    sessions7: s.sessions7, activeDays7: s.activeDays7, lifetimeSessions: s.lifetimeSessions,
    fadingByCategory: fading, fadingTotal: Object.values(fading).reduce((a, b) => a + b, 0),
    pace: s.pace ? { projected: s.pace.projected, target: s.pace.target, addSessions: s.pace.addSessions } : null,
    tripDate: (state.profile || {}).tripDate || null,
    destination: (state.profile || {}).destination || null,
    daysOut: (state.profile || {}).tripDate ? daysUntil(state.profile.tripDate) : null,
    language: state.active || null,
    lastSession: lastAt ? new Date(lastAt).toISOString() : null,
    computedAt: new Date().toISOString()
  };
}

/* ---- §7.3 divergence detection — where three dials earn their keep ----
   The dials co-move most weeks; the value is in the DIVERGENCES. This reads current state (a
   trend-free v1 until daily history accrues) and returns the one actionable pattern, as data —
   the detail sheet composes the copy + CTA. Each dial has a distinct lever (§7.1):
   Momentum = do a session today; Retention = steer a session toward review; Readiness = the output. */
function scoreDivergence(s) {
  s = s || state.scoresCache || computeScores();
  if (s.lifetimeSessions < 5) return null;                     // too early to diagnose honestly
  const fading = fadingItems().filter(x => x.strength < 55).length;
  const cats = coverageCats();
  const untouched = Object.values(cats).filter(c => c.seen === 0).length;   // no phrases seen in the category
  // (a) quality problem — putting in the work, but earlier phrases decay: steer next session to review
  if (s.momentum >= 50 && fading >= 12 && s.retention < s.coverage - 5) return { kind: "review", fading };
  // (b) coverage problem — what's learned is solid, but too little of the trip is covered: new content
  if (s.retention >= 60 && s.coverage <= 55 && untouched >= 2) return { kind: "cover", untouched };
  return null;
}

/* ---- §7.2 foundation: one score snapshot per day, for the trend charts (re-derivable from sessions) ---- */
function _recordDaily(s) {
  state.scoreHistory = state.scoreHistory || [];
  const today = todayStr();
  const rec = { date: today, readiness: s.readiness, momentum: s.momentum, retention: s.retention, coverage: s.coverage, recency: s.recency, sessions: s.sessions7 };
  const h = state.scoreHistory, last = h[h.length - 1];
  if (last && last.date === today) { h[h.length - 1] = rec; }   // same-day update, no persist churn
  else { h.push(rec); if (h.length > 120) h.splice(0, h.length - 120); save(); }  // new day → persist
}

/* ---- §7.2 trend series for one dial, from the daily history ----
   Returns null until at least two distinct days exist (data-gated — no fake trend
   from a single point). `pts` carry the real date so the sheet can space the x-axis
   honestly across gaps in practice. */
function scoreTrend(metric, days) {
  const win = days || 30;
  const cutoff = Date.now() - win * _DAY;
  const pts = (state.scoreHistory || [])
    .filter(r => r && r[metric] != null && new Date(r.date).getTime() >= cutoff)
    .map(r => ({ t: new Date(r.date).getTime(), v: r[metric] }));
  if (pts.length < 2) return null;
  const vals = pts.map(p => p.v);
  const first = pts[0].v, last = pts[pts.length - 1].v;
  return {
    pts, first, last, delta: last - first,
    min: Math.min(...vals), max: Math.max(...vals),
    spanDays: Math.max(1, Math.round((pts[pts.length - 1].t - pts[0].t) / _DAY))
  };
}

/* ---- bundle + cache (for instant render + count-up from previous value) ---- */
function computeScores() {
  const s = {
    readiness: readinessScore(), momentum: momentumScore(), retention: retentionScore(),
    coverage: coverageScore(), recency: recencyScore(),
    activeDays7: new Set(_sessions7().map(sessionDay)).size,
    sessions7: _sessions7().length,
    lifetimeSessions: _sessions().length,
    computedAt: Date.now()
  };
  // ON THE TRIP THE DIALS ARE HELD FROM BELOW (chat 12/11 §3: "a session can raise them, nothing lowers them. Momentum holds"). The
  // stopped clock already keeps time from lowering them; this floor keeps a miss from doing it. Kept on the profile, dropped on return.
  const ph = typeof tripPhase === "function" ? tripPhase() : null;
  if (ph && ph.phase === "on" && !ph.sim && state.profile) {
    const hold = state.profile.tripHold = state.profile.tripHold || {};
    ["readiness", "momentum", "retention", "coverage", "recency"].forEach(k => { if (hold[k] != null && hold[k] > s[k]) s[k] = hold[k]; else hold[k] = s[k]; });
  }
  state.scoresCache = s;
  s.pace = paceProjection(s.readiness);                        // attach pace once readiness is known
  _recordDaily(s);                                             // §7.2 daily history for trend charts
  return s;
}
// one-time repair (Tom 11/6): the Test Lab's "Make the sentences due", pressed 11/5, rewrote every met place sentence as last answered on
// 2026-10-31 on a two-day interval (no session ran that day) and Retention fell twenty points. Those records go back to answered 11/5, the
// day the sessions were played, interval 3, due 11/8: a guess Tom accepted, since the true values are gone. Only the exact fingerprint moves.
function repairLabDue1105() {
  if (state.labDueRepaired) return 0;
  let n = 0;
  Object.values(state.learn || {}).forEach(st => {
    if (!st || st.interval !== 2 || st.lastSeen !== "2026-10-31" || st.lastCorrect !== "2026-10-31" || st.due !== "2026-11-02") return;
    st.lastSeen = "2026-11-05"; st.lastCorrect = "2026-11-05"; st.interval = 3; st.due = "2026-11-08"; n++;
  });
  state.labDueRepaired = true; save();
  return n;
}
// one-time, when retention-entry arrives: every word met before today has had its chance to be asked; it enters as reviewed
function migrateRetentionEntry() {
  if (!(typeof isStaged === "function" && isStaged("retention-entry")) || state.retentionEntryMigrated) return;
  const today = todayStr();
  Object.values(state.learn || {}).forEach(st => { if (st && st.exposures >= 1 && (st.lastSeen || "") < today) st.reviewed = true; });
  state.retentionEntryMigrated = true; save();
}
