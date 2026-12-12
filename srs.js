/* srs.js — per-item learning state + the exposure ladder (Learning Engine M1).
   Pure logic, no rendering. lesson.js consumes chooseType()/rungDownType() and
   records outcomes through recordExposure()/recordAnswer(). Interval/ease/SRS
   scheduling (SM-2-lite) land in M3; M1 only tracks exposures/streak/lapses. */

function itemId(item) { return item && item.id; }

function learnState(id) {
  if (!id) return null;
  state.learn = state.learn || {};
  return state.learn[id] || (state.learn[id] = { exposures: 0, streak: 0, lapses: 0 });
}
function learnPeek(item) {
  const id = itemId(item);
  return (id && state.learn) ? state.learn[id] : null;      // null = never seen
}
function exposuresOf(item) {
  const s = learnPeek(item);
  return s ? s.exposures : 0;
}
// presentation card / passive view: counts as exposure, no grading effect
const _labRun = () => typeof run !== "undefined" && !!run && !!run.lab;   // a Test Lab preview records nothing (Tom 11/17: the batch preview)
function recordExposure(id) {
  if (_labRun()) return;
  const s = learnState(id); if (!s) return;
  s.exposures++; s.lastSeen = todayStr();
}
/* ---------- SM-2-lite scheduler (M3) ---------- */
function seedInterval(difficulty) { return ({ 1: 4, 2: 3, 3: 2, 4: 1, 5: 1 })[difficulty || 2] || 3; }
function _dateAdd(dateStr, days) {
  const dt = new Date((dateStr || todayStr()) + "T00:00:00");
  dt.setDate(dt.getDate() + Math.min(3650, Math.round(days)));
  return dayStr(dt);
}
// graded answer: advance exposure + streak/lapse + SM-2-lite interval/ease/due + mastery axes.
// opts.mode is the exercise type, used to set the production/cold/native axes.
function recordAnswer(id, ok, opts) {
  if (_labRun()) return;
  const s = learnState(id); if (!s) return;
  if (s.ease == null) s.ease = 2.3;
  if (s.interval == null) s.interval = 0;
  s.axes = s.axes || { production: 0, cold: 0, native: 0, chained: 0 };
  s.exposures++; s.lastSeen = todayStr();
  const daysLeft = (state.profile && state.profile.tripDate && !(typeof onTrip === "function" && onTrip())) ? Math.max(1, daysUntil(state.profile.tripDate)) : 3650;   // on the trip there is no date left to stay inside (trip-length)
  if (ok) {
    s.streak++; s.lastCorrect = todayStr(); s.missRun = 0;
    s.interval = s.interval === 0 ? seedInterval(s.difficulty) : Math.round(s.interval * s.ease);
    const m = opts && opts.mode;                                  // mastery axes (as modes exist)
    if (m === "type_translation") { s.axes.production = 1; s.axes.cold = 1; }
    else if (m === "speak_it") { s.axes.production = 1; s.axes.cold = 1; }   // speaking = cold production
    else if (m === "listen_type") { s.axes.production = 1; if (!(opts && opts.scaffolded)) s.axes.native = 1; }  // native only at full speed (§5.4)
    else if (m === "chained") { s.axes.chained = 1; }                        // produced a turn inside a dialogue (§5.4)
    else if (m === "audio_cloze" || m === "ear_build") { if (!(opts && opts.scaffolded)) s.axes.native = 1; }  // parsed full-speed native audio (§7.1)
    else if (m === "close" || m === "close_swap") { s.axes.production = 1; s.axes.cold = 1; }  // the close: cold typed reps (§7.1)
    else if (m === "reply") { s.axes.chained = 1; }                          // responded to a local's line (§7.1, lite)
    if (s.axes.production && s.axes.cold && s.axes.native && s.axes.chained) s.interval *= 2;  // graduated
    // THE TRIP CAPS THE DATE, NOT THE STRENGTH (Tom 11/6, STAGED "due-cap"): the interval is also the word's stability (itemStrength reads
    // it), so capping it at the days left made every word's strength sink with the calendar in the last week (five days out, a perfect
    // answer maxed at 50; the day before, 17). Now the interval grows freely and only the DUE date stays inside the trip.
    if (!isStaged("due-cap")) s.interval = Math.min(s.interval, daysLeft);   // the old cap: never schedule past the trip
    s.ease = Math.min(2.8, s.ease + 0.05);
  } else {
    s.streak = 0; s.lapses++; s.lastMiss = todayStr(); s.missRun = (s.missRun || 0) + 1;   // misses in a row (chat 11/2: three running puts a sentence first in review)
    // THE LAPSE RULE (Tom 11/7, chat confirmed, STAGED "lapse-rungs"): a miss divides the spacing by about five, two rungs of the ladder (85 to
    // 16, 37 to 7, 16 to 3, 7 or less to 1), so a slip on a word you own reads as check it again, not start over; strength then reads off the
    // new spacing from the day of the miss (lapseRef). The guard: two misses in a row go to one day. Before: every miss went to one day.
    const twoRungs = isStaged("lapse-rungs") && s.missRun < 2 && s.interval > 7;
    s.interval = twoRungs ? Math.max(1, Math.round(s.interval / 5)) : 1;
    if (twoRungs) s.lapseRef = todayStr(); else delete s.lapseRef;
    s.ease = Math.max(1.3, s.ease - 0.2);
  }
  s.due = _dateAdd(todayStr(), isStaged("due-cap") ? Math.min(s.interval, daysLeft) : s.interval);   // never schedule past the trip
}
// per-phrase strength (0-100) = maturity × recency.
//   recency  : retrievability decaying from the LAST CORRECT recall over the item's stability
//   maturity : how cemented the memory is (a phrase seen right once is fragile, not 100%)
//   production mastery lifts the ceiling — cold recall counts for more than recognition.
function itemStrength(s, asOf) {   // asOf (a day string) reads the strength as it stood that day; only the Test Lab's Stats view passes it
  if (!s || s.exposures < 1) return 0;
  const iv = Math.max(1, s.interval || 1);
  const ref = (s.lapseRef && s.lapseRef > (s.lastCorrect || "")) ? s.lapseRef : (s.lastCorrect || s.lastSeen);   // a two-rung lapse: the fade counts from the day of the miss (chat 11/7)
  const days = Math.max(0, _daysAgo(ref, asOf) - (typeof tripDaysIn === "function" ? tripDaysIn(ref, asOf) : 0));   // days lived on a trip never count (trip-length, chat 12/11)
  const recency = Math.exp(-days / iv);
  let maturity = iv / (iv + 5);                                   // 0 reps→low, grows as interval builds
  if (s.axes && s.axes.production) maturity += (1 - maturity) * 0.3;
  return 100 * maturity * recency;
}

/* ---------- review selection (M2 — pre-SRS recency heuristic; SM-2 arrives in M3) ---------- */
function _daysAgo(dateStr, asOf) {
  if (!dateStr) return Infinity;
  const now = asOf ? new Date(asOf + "T23:59:59").getTime() : Date.now();
  return Math.floor((now - new Date(dateStr + "T00:00:00").getTime()) / 864e5);
}
// trip-wide review pool: items whose SRS due date has arrived (most overdue first).
// minDays=0 forces "everything seen" (pure-review fallback). Pre-SRS entries use recency.
function dueForReview(minDays) {
  const today = todayStr();
  return (ALL_ITEMS || [])
    .filter(it => {
      const s = learnPeek(it); if (!s || s.exposures < 1) return false;
      if (minDays === 0) return true;
      if (s.due) return dueOf(s) <= today;
      return _daysAgo(s.lastSeen) >= (minDays == null ? 3 : minDays);
    })
    .sort((a, b) => {
      const da = dueOf(learnPeek(a)) || "9999-99-99", db = dueOf(learnPeek(b)) || "9999-99-99";
      return da < db ? -1 : da > db ? 1 : 0;                     // most overdue first
    });
}
// persistent mistakes: phrases you've missed and not yet re-mastered (2 correct in a row clears it).
// Stays across days until fixed — this is the standing "practice your mistakes" collection.
function mistakesPool() {
  return (ALL_ITEMS || []).filter(it => {
    const s = learnPeek(it); return s && s.lapses > 0 && s.streak < 2;
  });
}
// items missed in the last ~48h — these open the next session as warm-up
function recentMisses(withinDays) {
  const w = withinDays == null ? 2 : withinDays;
  return (ALL_ITEMS || [])
    .filter(it => { const s = learnPeek(it); return s && s.lastMiss && _daysAgo(s.lastMiss) <= w && s.streak === 0; })
    .sort((a, b) => _daysAgo(learnPeek(a).lastMiss) - _daysAgo(learnPeek(b).lastMiss));
}
// trip date proximity → cram mode raises the review share and pushes production
function cramActive() {
  const d = state.profile && state.profile.tripDate ? daysUntil(state.profile.tripDate) : null;
  return d != null && d >= 0 && d < 14 && !(typeof onTrip === "function" && onTrip());
}

/* ---------- exposure ladder ----------
   Rungs, easiest → hardest. 'match' is a warm-up composed separately, so it is
   not a single-item mode here. An item's rung is chosen from its exposure count. */
const LADDER = [
  ["present"],                                                  // 0    first sight — teach, never test
  ["mc_es2en", "listen_choice", "sound_choice"],                // 1-2  recognition (incl. hear-and-pick)
  ["word_fill", "build", "fill_blank", "audio_cloze", "phrase_fill", "ear_build", "reply"], // 3-4 scaffolded production (letter rungs 2026-07-22)
  ["type_translation", "listen_type", "speak_it", "ear_build"]  // 5+   cold production (ear_build: more distractors)
];

function _speechSupported() { return typeof window !== "undefined" && !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
function _wordCount(item) { return item.es.trim().split(/\s+/).length; }
/* the words a letter fill may target: 4+ letters and NOT a cognate of a word in the English
   ("taxi", "hotel", "wifi" ride sentences and recognition, never the tray - Tom 8/10-4, 9/7-3) */
function _fillWords(item) {
  const clean = w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "");
  const enWords = norm(item.en || "").split(/[^a-z]+/).filter(Boolean);
  return item.es.split(/\s+/).filter(w => {
    const a = norm(clean(w)).replace(/[^a-z]/g, "");
    if (a.length < 4) return false;
    return !enWords.some(b => b === a || (b.length >= 4 && (b.includes(a) || a.includes(b))) || (a.length >= 4 && levenshtein(a, b) <= 1));
  });
}
function _isCognate(item) {
  if (_wordCount(item) > 1) return false;
  const a = norm(item.es).replace(/[^a-z]/g, ""), b = norm(item.en || "").replace(/[^a-z]/g, "");
  if (!a || !b) return false;
  if (a === b || b.includes(a) || a.includes(b)) return true;
  return a.length >= 4 && levenshtein(a, b) <= 1;
}
function _modeFeasible(mode, item) {
  const n = _wordCount(item);
  if (mode === "mc_es2en") return n <= 2;          // Sprint 2 ruling 4: MC is WORD-SCALE only (phrase MC retired; scan-reading is not recognition)
  if (mode === "build") return n >= 4 && n <= 8;   // §1b.3: no tap-to-build under 4 tokens
  if (mode === "fill_blank") return n >= 3;        // §1b.3: no fill-in-the-blank under 3 tokens
  if (mode === "speak_it") return _speechSupported();  // M4: only where Web Speech exists (else the rung uses type/listen)
  if (mode === "audio_cloze") return n >= 3;       // hear the phrase, type one missing word — needs a sentence
  if (mode === "sound_choice") return n >= 2;      // needs a frame around the blanked word (renderer verifies a distractor exists)
  if (mode === "ear_build") return n >= 4 && n <= 8;   // same tile constraints as build
  if (mode === "reply") return !!item.replyTo;     // §7.1: dormant until replyTo is authored (Phase-3)
  // COGNATES ARE EXPOSED, NEVER DRILLED (Tom, 8/10-4 + 9/7-3): "t_axi" teaches nothing when the
  // word is the English word - letter rungs skip single-word near-cognates; they still ride
  // sentences and recognition
  if ((mode === "word_fill" || mode === "phrase_fill") && _isCognate(item)) return false;
  if (mode === "word_fill") return _fillWords(item).length > 0;
  if (mode === "phrase_fill") return n >= 2 && item.es.replace(/[^a-záéíóúüñA-ZÁÉÍÓÚÜÑ]/g, "").length >= 6;
  return true;
}
function _tierOfType(type) {
  for (let i = 0; i < LADDER.length; i++) if (LADDER[i].includes(type)) return i;
  return 1;
}
/* §6 variety rule (2026-07-20): an item's consecutive sessions never repeat the same
   exercise type at the same rung. The learn record remembers the last graded mode
   served (lm), its tier (lmt) and the session counter it was served in (lms); a LATER
   session excludes that mode at that tier whenever an alternative exists. Within one
   session the requeue rules govern instead. state.sessionSeq ticks once per composed
   session (lesson.js). */
function _varietyDrop(list, s, tier) {
  if (!s || s.lm == null || s.lmt !== tier) return list;
  if (s.lms != null && s.lms === (state.sessionSeq || 0)) return list;
  const trimmed = list.filter(m => m !== s.lm);
  return trimmed.length ? trimmed : list;
}
function _pickModeForTier(tier, item, s) {
  for (let t = Math.max(0, Math.min(tier, LADDER.length - 1)); t >= 1; t--) {
    const feasible = _varietyDrop(LADDER[t].filter(m => _modeFeasible(m, item)), s, t);
    if (feasible.length) return pick(feasible);
  }
  // last resort honors ruling 4: word-scale falls to MC, phrase-scale to the ear
  return _wordCount(item) <= 2 ? "mc_es2en" : "listen_choice";
}
// §4.1: rung thresholds scale with the item's own difficulty (1-5, default 2),
// so short easy phrases graduate quickly and elaborate ones get more runway.
function _baseTier(exposures, difficulty) {
  const d = difficulty || 2;
  if (exposures >= 5 + d) return 3;   // cold production
  if (exposures >= 2 + d) return 2;   // scaffolded production
  return 1;                           // recognition
}

// §8.5 exercise-type families, for shaping session rhythm (recognition → production → audio).
// A preference only ever picks among modes the item's own tier already allows — never over-tests.
const MODE_FAMILY = {
  recognition: ["mc_es2en", "listen_choice", "sound_choice", "reply"],
  production:  ["word_fill", "build", "fill_blank", "audio_cloze", "phrase_fill", "type_translation", "speak_it"],
  audio:       ["listen_choice", "listen_type", "sound_choice", "audio_cloze", "ear_build"]
};
// §sound-off rule (2026-07-22): every rung has an audio-free member; the composer swaps
// ear members for their visual siblings when the learner can't listen. The letter rungs
// complete the production band's audio-free coverage.
const EAR_SIBLINGS = { listen_choice: "mc_es2en", sound_choice: "fill_blank", audio_cloze: "phrase_fill", ear_build: "build", listen_type: "type_translation" };
function _audioOff() {
  // no TTS · user sound setting off · OR the session-scoped sound-off escape fired
  // (listening family 2026-07-25: the composer swaps remaining ear members for the session)
  if (typeof run !== "undefined" && run && run.soundOff) return true;
  return !(typeof window !== "undefined" && "speechSynthesis" in window) || state.sound === false;
}
function _pickPreferred(tier, item, prefer, s) {
  const want = MODE_FAMILY[prefer]; if (!want) return null;
  let cand = [];
  for (let t = 1; t <= Math.max(1, Math.min(tier, LADDER.length - 1)); t++)
    LADDER[t].forEach(m => { if (want.includes(m) && _modeFeasible(m, item)) cand.push(m); });
  if (s && s.lm != null && s.lms !== (state.sessionSeq || 0) && cand.filter(m => m !== s.lm).length)
    cand = cand.filter(m => m !== s.lm);    // variety rule, soft form for family steers
  return cand.length ? pick(cand) : null;   // null → caller falls back to the normal tier pick
}

// pick the graded mode for an item this session. opts.cap limits the max rung
// (first-pass cap, §4.1 — a lesson introducing new material never goes cold).
// opts.prefer (§8.5) softly steers toward a mode family when the tier allows one.
function chooseType(item, opts) {
  const s = learnPeek(item);
  const exp = s ? s.exposures : 0;
  let tier = _baseTier(exp, item.difficulty);
  if (s && s.streak === 0 && s.lapses > 0) tier = Math.max(1, tier - 1);  // rung-down after a recent miss
  const cap = opts && opts.cap;
  if (cap) tier = Math.min(tier, cap);
  let mode = null;
  if (opts && opts.prefer) mode = _pickPreferred(tier, item, opts.prefer, s);
  if (!mode) mode = _pickModeForTier(tier, item, s);
  if (_audioOff() && EAR_SIBLINGS[mode]) {
    // sound-off swap honors feasibility: phrase items can't fall to MC (ruling 4) — they
    // step to the letter rungs instead, the production band's audio-free members
    const sib = [EAR_SIBLINGS[mode], "word_fill", "phrase_fill"].find(m => _modeFeasible(m, item));
    if (sib) mode = sib;
  }
  if (s) { s.lm = mode; s.lmt = _tierOfType(mode); s.lms = state.sessionSeq || 0; }  // variety-rule memory
  return mode;
}
// RUNG-DOWN RE-ASK LAW (2026-07-22): re-asks step DOWN into the letter rungs and climb
// back on success — the scaffold returns with failure (expertise reversal, both directions).
// Missed a cold/typed rep → phrase fill; missed a scaffolded assembly → word fill.
function rungDownType(failedType, item) {
  const stepDown = {
    type_translation: "phrase_fill", listen_type: "phrase_fill", speak_it: "phrase_fill",
    close: "phrase_fill", close_swap: "phrase_fill",
    ear_build: "phrase_fill", audio_cloze: "word_fill", build: "word_fill",
    fill_blank: "word_fill", phrase_fill: "word_fill"
  };
  const sd = stepDown[failedType];
  if (sd && _modeFeasible(sd, item)) return sd;
  // the Present card NEVER re-serves (Sprint 2 miss ruling: re-teaching reads as punishment);
  // the floor is recognition
  const tier = Math.max(1, _tierOfType(failedType) - 1);
  return _pickModeForTier(tier, item);
}

/* ---------- typed-answer judging: accept accent slips + single-char typos ---------- */
function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j), cur = new Array(n + 1);
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}
/* WORD BY WORD (Tom 10/27): a typed sentence is judged a word at a time. A word may SLIP (an accent missed, one letter off, two letters swapped)
   and still count; a wrong word, an extra word, or a missing word fails. Returns { ok, words } where words is the target's words in order,
   each { right, typed, kind } with kind ok | accent | typo | missing, plus any extra typed words as { typed, kind: "extra" }, so the
   correction can mark the one word that was off instead of striking the whole line. */
function _slipKind(a, b) {
  const x = norm(a), y = norm(b);
  if (x === y) return a.toLowerCase() === b.toLowerCase() ? "ok" : "accent";
  if (y.length < 3) return null;                                          // short words (un, la, de) must be exact
  if (levenshtein(x, y) <= 1) return "typo";
  if (x.length === y.length) { for (let i = 0; i + 1 < x.length; i++) if (x[i] !== y[i]) return (x[i] === y[i + 1] && x[i + 1] === y[i] && x.slice(i + 2) === y.slice(i + 2)) ? "typo" : null; }
  return null;
}
function judgeWords(raw, target) {
  const tok = t => String(t || "").replace(/[\u00bf\u00a1?!.,;:"\u00ab\u00bb()]/g, " ").trim().split(/\s+/).filter(Boolean);
  const A = tok(raw), B = tok(target);
  // the longest run of matches (exact or slipped), so one missing or extra word does not throw the rest off
  const L = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = _slipKind(A[i], B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const words = []; let i = 0, j = 0;
  while (i < A.length && j < B.length) {
    const k = _slipKind(A[i], B[j]);
    if (k && L[i][j] === L[i + 1][j + 1] + 1) { words.push({ right: B[j], typed: A[i], kind: k }); i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) { words.push({ typed: A[i], kind: "extra" }); i++; }
    else { words.push({ right: B[j], kind: "missing" }); j++; }
  }
  while (i < A.length) words.push({ typed: A[i++], kind: "extra" });
  while (j < B.length) words.push({ right: B[j++], kind: "missing" });
  const ok = words.every(w => w.kind === "ok" || w.kind === "accent" || w.kind === "typo");
  return { ok, words, accent: ok && words.some(w => w.kind === "accent"), typo: ok && words.some(w => w.kind === "typo") };
}
// returns { ok, accent?, typo? }. accent = right letters, wrong/missing accents.
function judgeTyped(raw, target) {
  const a = norm(raw), b = norm(target);
  if (a === b) return { ok: true, accent: raw.trim().toLowerCase() !== target.toLowerCase() };
  if (levenshtein(a, b) <= 1) return { ok: true, typo: true };
  return { ok: false };
}
