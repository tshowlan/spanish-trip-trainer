/* ============================== AFTER THE TRIP (SHIPPED v705, Tom 12/13; the switch "after-trip" reads on) ==============================
   chat's ruling 12/13, settled with Tom in session (docs/rulings-1213-after-the-trip.md). It replaces the After column of §3 and all of §5
   in the 12/11 ruling. Six pieces, all behind the one switch:
   1. THE HEAD START: the Trip Readiness Home would show the moment that trip is set. The existing readiness function, run for a trip that
      does not exist yet; no new formula. Shown on Where next? only, never on Home.
   2. THE MEDAL: one struck object per trip, kept for good. Its face is the lighthouse, the place, the year. Its finish is the readiness
      band at departure. Its rim is lit to the departure number. Tom picked the coin (12/13) from three drawings; the ribbon and the
      enamel are gone.
   3. THE RETURN, once, in order: the medal, the question, Where next?. A screen counts as passed the moment it is drawn, so a learner who
      closes the app on one meets the next at the next open.
   4. HOME BETWEEN TRIPS, three states: at rest (the medal, asking nothing), finishing (one ring of sessions finished, stepped into by
      choice), all finished (the ring full, the tile is Review). Nothing on Home between trips fades.
   5. STATS: the Trips row becomes the medals, with one empty setting after the last.
   6. THE TRIP'S RECORD: the sheet behind a medal.
   With the switch off nothing here runs. The words are chat's unless marked a draft. */
function afterTripOn() { return typeof isStaged === "function" && isStaged("after-trip"); }

/* ---------- between trips: which record, which state ---------- */
// A TEST LAB VIEW (never saved, staging on only): Home in one of its three between-trip states with sample counts, so each can be seen
// without a finished trip or a played deck. Set by the What changed box's Show me, dropped when it closes; a reload drops it too.
// (No row sets it since the ship, v705; kept for the next look at these screens.)
let _betweenSimV = null;   // { mode: "rest" | "finishing" | "finished" | "off", rec, done, total }
function betweenSimSet(v) { _betweenSimV = v; }
function betweenSim() { return _betweenSimV && stagingOn() ? _betweenSimV : null; }
const MEDAL_SAMPLE = { destination: "spain", tripDate: "2026-11-11", days: 6, readinessAtDeparture: 84, sessionsCompleted: 26, phrasesLearned: 212, sample: true };
function tripRecords(dest) { return (state.archive || []).filter(r => !dest || r.destination === dest).slice().sort((a, b) => (a.tripDate < b.tripDate ? -1 : 1)); }
function lastTripRecord() { const a = tripRecords(state.active); return a[a.length - 1] || null; }
// the trip just finished, when no next trip is set: the record Home stands on between trips (null before a first trip, and once a new one is set)
function betweenTrips() {
  if (!afterTripOn()) return null;
  if (typeof tripSim === "function" && tripSim()) return null;   // the Test Lab is showing a day on a trip (trips.js): that Home, not this one
  const sim = betweenSim(); if (sim) return sim.mode === "off" ? null : sim.rec;   // "off": the Test Lab asks for the everyday Home (the pill's Show me)
  if (state.profile && state.profile.tripDate) return null;
  return lastTripRecord();
}
// every session on the learner's deck, and how many are played (a session marked Known counts as played, as it does on Learn)
function deckSessions() {
  const sim = betweenSim(); if (sim && sim.total) return { total: sim.total, done: sim.done, left: sim.total - sim.done };
  const all = []; (typeof DECK !== "undefined" && DECK ? DECK.stages : []).forEach(st => st.lessons.forEach(l => { if (!l.bonus) all.push(l); }));
  const done = all.filter(l => lessonDone(l.id)).length;
  return { total: all.length, done, left: all.length - done };
}
// at rest until the learner steps in: Keep going, or playing any session not yet played. With nothing left to play, the first review after
// the return moves Home to all finished. The marks at the return (sessions finished, sessions logged) are kept on the profile, once.
function betweenState() {
  const sim = betweenSim(); if (sim) return sim.mode;
  const p = state.profile; if (!p) return "rest";
  const c = deckSessions(), logged = (state.sessions || []).length;
  if (!p.between) { p.between = { done0: c.done, log0: logged, at: todayStr() }; save(); }
  const b = p.between;
  const stepped = !!b.going || c.done > b.done0 || (c.left === 0 && logged > b.log0);
  return !stepped ? "rest" : c.left === 0 ? "finished" : "finishing";
}
function betweenKeepGoing() { const p = state.profile; if (!p) return; betweenState(); p.between.going = true; save(); renderHome(); }

/* ---------- 1. the head start ---------- */
// a destination shows a figure only when its deck is in the current shape (chat 12/13 §1): Mexico is offered without one until its catch-up
const DECK_CURRENT = { spain: true };
function _headStartRead() { const n = readinessScore(); return n > 0 ? n : null; }
function headStart(key) {
  if (!DECK_CURRENT[key]) return null;
  if (key === state.active) return state.profile ? _headStartRead() : null;
  const t = (state.trips || {})[key];
  if (!t || !t.profile || !t.learn || !Object.keys(t.learn).length) return null;   // nothing owned there: no number to start from
  // another destination's number: its own fields and its own deck stand in for a moment. Nothing is saved, and everything is put back.
  const keep = {}, act = state.active, realSave = window.save;
  try {
    window.save = function () {};
    DEST_FIELDS.forEach(f => { keep[f] = state[f]; });
    state.active = key; applyTrip(key); tripWindowsReset(); rebuildDeck();
    const p = state.profile; let had;
    if (p) { had = p.tripDate; p.tripDate = null; }   // a trip not yet set: an old date left on that profile is not this trip
    const n = _headStartRead();
    if (p) p.tripDate = had;
    return n;
  } finally {
    state.active = act; DEST_FIELDS.forEach(f => { state[f] = keep[f]; }); tripWindowsReset(); rebuildDeck(); window.save = realSave;
  }
}

/* ---------- 2. the medal ---------- */
// the finish by band. Four bands exist today (Low, Fair, Strong, Tripfluent); the ruling says five: on the ledger for chat.
const MEDAL_FINISH = {
  "band-low":  { hi: "#bcc3cd", mid: "#7b8491", lo: "#474e59", deep: "#272c34", ink: "#111419" },   // iron
  "band-mid":  { hi: "#f1c9a0", mid: "#bd7c45", lo: "#7d4c23", deep: "#4b2c13", ink: "#241406" },   // bronze
  "band-good": { hi: "#fcfdfe", mid: "#c9d0d8", lo: "#8b949f", deep: "#565e69", ink: "#20252b" },   // silver
  "band-top":  { hi: "#fff3b8", mid: "#e6c62a", lo: "#a9870c", deep: "#6b5505", ink: "#332802" },   // gold
};
function medalBand(rec) { return readinessBand(Math.round(rec.readinessAtDeparture || 0)); }
let _mdId = 0;
// the lighthouse in a 100 x 130 box. c: { beam, body, band, glass, shade } (shade: an ink colour for the cast shadow, or none)
function _medalLighthouse(c, id) {
  const shapes = (body, band, beam, glass) => `
    <polygon points="43,23 43,33 6,26 11,10" fill="${beam}"/><polygon points="57,23 57,33 94,26 89,10" fill="${beam}"/>
    <rect x="18" y="110" width="64" height="6" fill="${body}"/><rect x="28" y="102" width="44" height="9" fill="${body}"/>
    <polygon points="35,102 65,102 60,44 40,44" fill="${body}"/>
    <rect x="0" y="60" width="100" height="9" fill="${band}" clip-path="url(#${id}t)"/><rect x="0" y="79" width="100" height="9" fill="${band}" clip-path="url(#${id}t)"/>
    <rect x="37" y="39" width="26" height="6" fill="${body}"/><rect x="37" y="44" width="26" height="2" fill="${band}"/>
    <rect x="43" y="22" width="14" height="18" fill="${body}"/><rect x="44.5" y="23.5" width="11" height="15" fill="${glass}"/>
    <polygon points="41,22 59,22 50,13" fill="${body}"/>`;
  return `<defs><clipPath id="${id}t"><polygon points="35,102 65,102 60,44 40,44"/></clipPath></defs>
    ${c.shade ? `<g transform="translate(1.8 2.2)" opacity=".5">${shapes(c.shade, c.shade, c.shade, c.shade)}</g>` : ""}${shapes(c.body, c.band, c.beam, c.glass)}`;
}
// n marks out of a hundred along a path whose pathLength is 100: the lit ones, then nothing
const _medalLit = (n, on, off) => n <= 0 ? "0 100" : Array(n).fill(on + " " + off).join(" ") + " 0 100";
function medalSVG(rec, size) {
  const id = "md" + (++_mdId), n = Math.max(0, Math.min(100, Math.round(rec.readinessAtDeparture || 0)));
  const f = MEDAL_FINISH[medalBand(rec).cls] || MEDAL_FINISH["band-low"];
  const place = destInfo(rec.destination).label.toUpperCase(), year = String(rec.tripDate || "").slice(0, 4);
  const label = `${destInfo(rec.destination).label} ${year} medal, ${medalBand(rec).label}`;
  const grads = `<linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f.hi}"/><stop offset=".46" stop-color="${f.mid}"/><stop offset="1" stop-color="${f.lo}"/></linearGradient>
    <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f.lo}"/><stop offset=".62" stop-color="${f.mid}"/><stop offset="1" stop-color="${f.hi}" stop-opacity=".92"/></linearGradient>`;
  const font = `font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800"`;
  // THE COIN (Tom's pick 12/13, from three): all metal. A reeded edge (the lit teeth polished, the rest dark), a raised border, a sunk
  // field with the light's rays, the lighthouse in relief, the place and the year cut into the arcs.
  let rays = ""; for (let i = 0; i < 30; i++) { const a = i / 30 * 2 * Math.PI; rays += `M100 73L${(100 + 120 * Math.cos(a)).toFixed(1)} ${(73 + 120 * Math.sin(a)).toFixed(1)}`; }
  const cutIn = (pid, t, ls, fs) => `<text ${font} font-size="${fs}" letter-spacing="${ls}" text-anchor="middle" fill="${f.hi}" fill-opacity=".7" transform="translate(.7 .8)"><textPath href="#${pid}" startOffset="50%">${t}</textPath></text>
    <text ${font} font-size="${fs}" letter-spacing="${ls}" text-anchor="middle" fill="${f.ink}" fill-opacity=".86"><textPath href="#${pid}" startOffset="50%">${t}</textPath></text>`;
  return `<svg class="medal" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="${label}" style="display:block"><defs>${grads}<clipPath id="${id}c"><circle cx="100" cy="100" r="80"/></clipPath></defs>
    <circle cx="100" cy="100" r="99" fill="${f.deep}"/>
    <circle cx="100" cy="100" r="94.6" fill="none" stroke="${f.ink}" stroke-opacity=".5" stroke-width="7.6" pathLength="100" stroke-dasharray=".46 .54" stroke-dashoffset="-.27" transform="rotate(-90 100 100)"/>
    <circle cx="100" cy="100" r="94.6" fill="none" stroke="${f.hi}" stroke-width="7.6" pathLength="100" stroke-dasharray="${_medalLit(n, ".46", ".54")}" stroke-dashoffset="-.27" transform="rotate(-90 100 100)"/>
    <circle cx="100" cy="100" r="90" fill="url(#${id}f)"/><circle cx="100" cy="100" r="89.4" fill="none" stroke="${f.hi}" stroke-opacity=".7" stroke-width="1"/>
    <circle cx="100" cy="100" r="81" fill="url(#${id}r)"/><circle cx="100" cy="100" r="81" fill="none" stroke="${f.ink}" stroke-opacity=".5" stroke-width="1.4"/>
    <g clip-path="url(#${id}c)"><path d="${rays}" stroke="${f.hi}" stroke-opacity=".2" stroke-width=".9" fill="none"/>
      <path d="M52 139q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0M60 147q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0" stroke="${f.ink}" stroke-opacity=".5" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(66 46) scale(.68)">${_medalLighthouse({ beam: f.hi, body: `url(#${id}f)`, band: f.lo, glass: f.hi, shade: f.ink }, id)}</g>
    <path id="${id}a" d="M36 100A64 64 0 0 1 164 100" fill="none"/><path id="${id}b" d="M27 100A73 73 0 0 0 173 100" fill="none"/>
    ${cutIn(id + "a", place, 4.5, 13)}${cutIn(id + "b", year, 5, 12)}</svg>`;
}
// the empty setting beside the last medal: the same outline, sunk and unlabelled
function medalSetting(size) {
  return `<svg class="medal-setting" viewBox="0 0 200 200" width="${size}" height="${size}" aria-hidden="true" style="display:block"><circle cx="100" cy="100" r="96" fill="rgba(255,255,255,.03)" stroke="currentColor" stroke-opacity=".5" stroke-width="2.5" stroke-dasharray="5 7"/></svg>`;
}

/* ---------- the words ---------- */
const _MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const _mon = i => _MONTHS[i].slice(0, 3);
const _ymd = s => String(s).slice(0, 10).split("-").map(Number);
function tripMonthYear(rec, short) { const [y, m] = _ymd(rec.tripDate); return `${short ? _mon(m - 1) : _MONTHS[m - 1]} ${y}`; }
function tripRange(rec) {   // "Nov 11 to 16, 2026"; across a month "Nov 28 to Dec 4, 2026"
  const [y, m, d] = _ymd(rec.tripDate), last = _ymd(_dateAdd(rec.tripDate, tripDaysOf(rec) - 1));
  if (tripDaysOf(rec) === 1) return `${_mon(m - 1)} ${d}, ${y}`;
  return `${_mon(m - 1)} ${d} to ${last[1] !== m ? _mon(last[1] - 1) + " " : ""}${last[2]}, ${last[0]}`;
}
// what the record sheet counts from the session log: the days prepared before the departure (since any earlier trip there) and the days played there
function tripRecordCounts(rec) {
  const log = rec.destination === state.active ? (state.sessions || []) : (((state.trips || {})[rec.destination] || {}).sessions || []);
  const days = tripDaysOf(rec), lastDay = _dateAdd(rec.tripDate, days - 1);
  const prev = tripRecords(rec.destination).filter(r => r.tripDate < rec.tripDate).pop(), from = prev ? _dateAdd(prev.tripDate, tripDaysOf(prev) - 1) : "";
  const prep = new Set(), there = new Set();
  log.forEach(s => { const d = sessionDay(s); if (d > from && d < rec.tripDate) prep.add(d); else if (d >= rec.tripDate && d <= lastDay) there.add(d); });
  return { prepared: prep.size, played: there.size, days };
}
const AT_WORDS = {
  cont: "Continue",
  ask: "What did you want to say and couldn't?", askUnder: "Help us improve the Tripfluent experience.", send: "Send", skip: "Skip",
  next: "Where to next?", nextUnder: "What you learned comes with you.", again: n => `${n} again`, startsAt: n => `starts at ${n}`, plan: "Plan a trip", notYet: "Not yet",
  tileNextSub: place => `${place} again, or somewhere new.`,   // Code's line, kept by Tom 12/13 ("Spain again, or somewhere new works"). chat's line was "You won't start from zero."; Tom: that will not hold once a place speaks another language. The number on each row of Where to next? carries the promise, where it is true
  keep: "Keep going", keepSub: n => `${n} session${n === 1 ? "" : "s"} you haven't played`,
  review: "Review", reviewSub: "Hold it for next time.",
  ringWord: "finished", ringAll: n => `All ${n}`,
  left: n => `${n} Trip Readiness`, prepared: n => `${n} day${n === 1 ? "" : "s"} practiced`,   // Tom 12/13, in place of "You left at 84." and "You prepared on 31 days."
  pill: "Sessions finished", of: n => `of ${n}`,   // DRAFTS (Code): the pill under the dial, and the line under its number
  // Tom 12/13 ("we should just say 1 day played in Spain not you played..."), SHIPPED v712: the days-there line in his short form, and
  // the sessions line without a full stop, so the four lines read as one list (chat's were sentences)
  carried: (s, p) => p == null ? `${s} session${s === 1 ? "" : "s"}` : `${s} session${s === 1 ? "" : "s"} and ${p} phrase${p === 1 ? "" : "s"}`,   // p null: a rebuilt record (trips.js), the phrase count of that day is not known
  played: (a, place) => `${a} day${a === 1 ? "" : "s"} played in ${place}`,
};

/* ---------- 3. the return: the medal, the question, where next ---------- */
function returnPending() {   // the record whose return screens are not all passed, when Home is between trips
  const r = betweenTrips(); if (!r || betweenSim()) return null;
  return (r.shown || 0) < 3 ? r : null;
}
function _atClose() { document.querySelectorAll(".at-wrap").forEach(n => n.remove()); document.body.classList.remove("at-open"); }
function _atScreen(cls, html) {
  _atClose();
  const w = el(`<div class="at-wrap ${cls}"><div class="at-light" aria-hidden="true"></div><div class="at-in">${html}</div></div>`);
  document.body.appendChild(w); document.body.classList.add("at-open");
  requestAnimationFrame(() => w.classList.add("show"));
  setTimeout(() => w.classList.add("show"), 60);   // a hidden tab draws no frames
  return w;
}
// o.preview: a Test Lab look. Nothing is marked as passed and nothing is saved.
function returnFlow(rec, o) {
  o = o || {};
  const from = o.from != null ? o.from : (rec.shown || 0);
  const pass = k => { if (!o.preview && (rec.shown || 0) < k) { rec.shown = k; save(); } };
  const done = () => { _atClose(); if (o.done) o.done(); else renderHome(); };
  const s3 = () => { pass(3); whereNextScreen({ onClose: done, preview: o.preview }); };
  const s2 = () => {
    pass(2);
    const w = _atScreen("at-ask", `<h2 class="at-h">${AT_WORDS.ask}</h2>
      <textarea class="text-input at-field" rows="4" maxlength="600" aria-label="${AT_WORDS.ask}"></textarea>
      <div class="at-under">${AT_WORDS.askUnder}</div>
      <div class="at-btns"><button class="btn" id="at-send">${AT_WORDS.send}</button><button class="at-quiet" id="at-skip">${AT_WORDS.skip}</button></div>`);
    const field = w.querySelector(".at-field"), send = w.querySelector("#at-send");
    const sync = () => { send.disabled = !field.value.trim(); send.style.opacity = send.disabled ? .45 : 1; };
    field.addEventListener("input", sync); sync();
    send.addEventListener("click", () => { const t = field.value.trim(); if (!t) return; if (!o.preview) saidKeep(rec, t); s3(); });
    w.querySelector("#at-skip").addEventListener("click", s3);
  };
  const s1 = () => {
    pass(1);
    const w = _atScreen("at-medal", `<div class="at-obj">${medalSVG(rec, 216)}</div>
      <div class="at-place">${destInfo(rec.destination).label}</div><div class="at-when">${tripMonthYear(rec)}</div><div class="at-band">${medalBand(rec).label}</div>
      <button class="btn at-cont">${AT_WORDS.cont}</button>`);
    w.querySelector(".at-cont").addEventListener("click", s2);
  };
  [s1, s2, s3][Math.min(2, from)]();
}
// what the learner wanted to say and couldn't. NOT YET SENT ANYWHERE: it is kept on the phone (state.said). The synced record does not
// carry it, so it helps nobody until a server inbox exists. That is the one piece owed before this ships.
function saidKeep(rec, text) {
  state.said = state.said || [];
  state.said.push({ at: new Date().toISOString(), destination: rec.destination, tripDate: rec.tripDate, text: String(text).slice(0, 600) });
  save();
}
// Where to next? Also Home's tile and row between trips, and the empty setting on Stats.
function whereNextScreen(o) {
  o = o || {};
  const rows = DESTINATIONS.slice().sort((a, b) => (a.key === state.active ? -1 : b.key === state.active ? 1 : 0)).map(d => {
    const been = tripRecords(d.key).length > 0, hs = headStart(d.key);
    return { key: d.key, label: been ? AT_WORDS.again(d.label) : d.label, hs };
  });
  let pick = rows[0].key;
  const w = _atScreen("at-next", `<h2 class="at-h">${AT_WORDS.next}</h2><div class="at-sub">${AT_WORDS.nextUnder}</div>
    <div class="at-dests" role="radiogroup">${rows.map(r => `<button class="at-dest" role="radio" data-k="${r.key}"><span class="at-dn">${r.label}</span>${r.hs != null ? `<span class="at-hs">${AT_WORDS.startsAt(r.hs)}</span>` : ""}</button>`).join("")}</div>
    <div class="at-btns"><button class="btn" id="at-plan">${AT_WORDS.plan}</button><button class="at-quiet" id="at-not">${AT_WORDS.notYet}</button></div>`);
  const mark = () => w.querySelectorAll(".at-dest").forEach(b => { const on = b.dataset.k === pick; b.classList.toggle("on", on); b.setAttribute("aria-checked", on ? "true" : "false"); });
  w.querySelectorAll(".at-dest").forEach(b => b.addEventListener("click", () => { pick = b.dataset.k; mark(); }));
  mark();
  const close = () => { _atClose(); if (o.onClose) o.onClose(); };
  w.querySelector("#at-not").addEventListener("click", close);
  w.querySelector("#at-plan").addEventListener("click", () => {
    if (o.preview) { toast("A look only: nothing is planned from the Test Lab"); return; }
    _atClose();
    if (pick !== state.active) { switchDestination(pick); if (!state.profile) return; }   // a place never set up goes through its setup
    renderProfileEdit();   // the date and the length, with everything already answered kept
  });
  return w;
}

/* ---------- 6. the trip's record ---------- */
function tripRecordSheet(rec) {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const c = tripRecordCounts(rec), di = destInfo(rec.destination);
  const lines = [AT_WORDS.left(Math.round(rec.readinessAtDeparture || 0)), c.prepared ? AT_WORDS.prepared(c.prepared) : "", AT_WORDS.carried(rec.sessionsCompleted || 0, rec.phrasesLearned == null ? null : rec.phrasesLearned), c.played ? AT_WORDS.played(c.played, di.label) : ""].filter(Boolean);
  const wrap = el(`<div class="sheet-wrap at-rec"><div class="sheet-backdrop"></div><div class="sheet"><div class="sheet-grab"></div>
    <div class="at-rec-top"><div class="at-rec-medal">${medalSVG(rec, 112)}</div><div class="sheet-title">${di.label} · ${tripRange(rec)}</div><div class="at-band">${medalBand(rec).label}</div></div>
    <div class="at-rec-lines">${lines.map(l => `<p>${l}</p>`).join("")}</div></div></div>`);
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show")); setTimeout(() => wrap.classList.add("show"), 60);
  const close = () => wrap.remove();
  wrap.querySelector(".sheet-backdrop").addEventListener("click", close);
  if (typeof sheetDrag === "function") { try { sheetDrag(wrap.querySelector(".sheet"), close); } catch (_) {} }
  return wrap;
}

/* ---------- 4. Home between trips ---------- */
function _atRow(title, sub, run, cls) {
  const b = el(`<button class="at-row ${cls || ""}"><span class="at-row-t"><b>${title}</b>${sub ? `<i>${sub}</i>` : ""}</span><span class="chev"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></span></button>`);
  b.addEventListener("click", run);
  return b;
}
// THE RING (Tom's pick 12/13, from four looks). While sessions are left it is a dial: the number inside and a pill under it, the
// readiness dial's own build. With every session finished the trip's medal takes the number's place, the ring is green and the pill
// wears the Tripfluent crown ("very screenshottable"). The last session's end closes it in place: the ring fills, turns green, grows to
// the full ring's size, the number gives way to the medal, and the pill is crowned with its one-time shine.
const _RING_CIRC = 2 * Math.PI * 52, RING_DIAL = 172, RING_FULL = 196;
function _ringPill(done, total, crossed) {
  return total > 0 && done >= total ? `<span class="band-chip band-top crown${crossed ? " just-crossed" : ""}">${AT_WORDS.ringAll(total)} ${AT_WORDS.ringWord}</span>` : `<span class="band-chip at-pill">${AT_WORDS.pill}</span>`;
}
// move a drawn ring to a count, in place (the session's end ticks it). late: the pill changes after the ring has closed, not before
function ringSet(ring, rec, done, total, crossed, late) {
  const full = total > 0 && done >= total;
  const fg = ring.querySelector(".at-ring-fg"); if (fg) fg.style.strokeDashoffset = (_RING_CIRC * (1 - (total ? Math.min(1, done / total) : 0))).toFixed(2);
  ring.classList.toggle("full", full);
  const n = ring.querySelector(".at-ring-n"), u = ring.querySelector(".at-ring-u");
  if (n && !(full && late)) n.innerHTML = `<b class="at-num">${done}</b><i>${AT_WORDS.of(total)}</i>`;   // closing: the number that fades out is the one that stood there
  const pill = () => { if (u) u.innerHTML = _ringPill(done, total, crossed); };
  if (late) setTimeout(pill, 1500); else pill();
  ring.setAttribute("aria-label", full ? `${AT_WORDS.ringAll(total)} ${AT_WORDS.ringWord}` : `${done} ${AT_WORDS.of(total)}, ${AT_WORDS.pill}`);
}
// closes: this ring is about to be closed in place (the last session's end). It holds the medal from the start, unseen, and stands in the
// full ring's box so nothing under it moves when it grows.
function ringEl(rec, done, total, closes) {
  const full = total > 0 && done >= total, big = full || !!closes, size = big ? RING_FULL : RING_DIAL;
  const ring = el(`<div class="at-ring${big ? " big" : ""}${closes && !full ? " closing" : ""}" role="img"><div class="at-ring-w" style="width:${size}px;height:${size}px"><svg viewBox="0 0 120 120" width="${size}" height="${size}">
      <circle class="at-ring-bg" cx="60" cy="60" r="52" fill="none" stroke-width="7"/>
      <circle class="at-ring-fg" cx="60" cy="60" r="52" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="${_RING_CIRC.toFixed(2)}" stroke-dashoffset="${_RING_CIRC.toFixed(2)}" transform="rotate(-90 60 60)"/></svg>
    <div class="at-ring-c at-ring-n"></div>
    ${big ? `<button class="at-ring-c at-ring-m" aria-label="${destInfo(rec.destination).label} ${tripMonthYear(rec)}, the trip's record">${medalSVG(rec, 132)}</button>` : ""}</div>
    <div class="at-ring-u"></div></div>`);
  const m = ring.querySelector(".at-ring-m"); if (m) m.addEventListener("click", () => tripRecordSheet(rec));
  ringSet(ring, rec, done, total, false);
  return ring;
}
// the header between trips: the place alone; while finishing, the medal sits small beside it (at rest and all finished it is the centre)
function betweenHeader(rec, mode) {
  const d = destInfo(rec.destination), mini = mode === "finishing";
  const t = el(`<div class="trip at-trip"><div class="dest">${d.label}</div>${mini ? `<button class="at-mini" aria-label="${d.label} ${tripMonthYear(rec)}, the trip's record">${medalSVG(rec, 44)}</button>` : ""}</div>`);
  const m = t.querySelector(".at-mini"); if (m) m.addEventListener("click", () => tripRecordSheet(rec));
  return t;
}
// the centre: the medal at rest, the ring once the learner steps in.
// o.ceremony (a session just ended): the ring is drawn at the count Home last showed, then moves to today's; the last session closes it.
// hero.dataset.settle: how long the ring's move takes, so the session's list waits for it.
function betweenHero(rec, mode, o) {
  const hero = el(`<div class="hero at-hero"></div>`);
  hero.dataset.settle = 350;
  if (mode === "rest") {
    const b = el(`<button class="at-centre" aria-label="${destInfo(rec.destination).label} ${tripMonthYear(rec)}, the trip's record">${medalSVG(rec, 172)}<span class="at-band">${medalBand(rec).label}</span></button>`);
    b.addEventListener("click", () => tripRecordSheet(rec));
    hero.appendChild(b);
    return hero;
  }
  const c = deckSessions(), sim = betweenSim(), b = !sim && state.profile ? state.profile.between : null;
  let from = c.done;
  if (o && o.ceremony) from = sim ? Math.max(0, c.done - 1) : (b && b.seen != null && b.seen < c.done ? b.seen : c.done);
  if (b && b.seen !== c.done) { b.seen = c.done; save(); }
  const closes = c.total > 0 && from < c.total && c.done >= c.total;
  const ring = ringEl(rec, from, c.total, closes);
  hero.appendChild(ring);
  if (from !== c.done) {
    const go = () => { if (ring.isConnected) ringSet(ring, rec, c.done, c.total, closes, closes && !o.reduced); };
    if (o.reduced) go(); else { setTimeout(go, 700); hero.dataset.settle = closes ? 3000 : 1700; }
  }
  return hero;
}
/* THE PILL ON THE WHERE TO NEXT? TILE (STAGED where-pill; Tom 12/13: "the where to next tile is kinda bare. Should we add a yellow pill
   saying something in the top left corner"). Every other Home tile carries one; this tile was built without. It is a label only: the
   other tiles' pill opens the words behind the tile, and here there are none, so a tap on it opens Where to next? like the rest of the
   tile. Two wordings in the Test Lab (kept on this phone only); the first is the one he named. Off: no pill, as live. */
const WHERE_PILLS = ["New trip", "Next trip"];   // Tom 12/13: "we are already on the home page so saying go back home is odd. And the tile is literally for the next trip so that actually makes the most sense to me". Back home and Trip finished are gone
function wherePill() {
  if (!isStaged("where-pill")) return "";
  let i = 0; try { i = +localStorage.getItem("sts_where_pill2") || 0; } catch (_) {}
  return WHERE_PILLS[i] || WHERE_PILLS[0];
}
// the tile and the rows under it (chat 12/13 §4, the table)
function betweenActions(home, rec, mode) {
  const c = deckSessions(), next = typeof firstOpenLesson === "function" ? firstOpenLesson() : null, sim = betweenSim();
  const where = () => whereNextScreen({ preview: !!sim });
  const hasMet = Object.keys(state.learn || {}).length > 0 || !!sim;
  if (mode === "rest") {
    home.appendChild(heroTile({ kind: "where", kicker: wherePill(), plainPill: true, title: AT_WORDS.next, sub: AT_WORDS.tileNextSub(destInfo(rec.destination).label), run: where }));
    if (c.left > 0) home.appendChild(_atRow(AT_WORDS.keep, AT_WORDS.keepSub(c.left), () => { if (sim) { toast("A look only: the sample stays at rest"); return; } betweenKeepGoing(); }, "at-keep"));
    if (hasMet) home.appendChild(practiceButton({ count: false }));
  } else if (mode === "finishing") {
    if (next) home.appendChild(heroTile({ kind: "lesson", lesson: next, title: `Start: ${next.title}`, sub: next.topic, run: () => startLesson(next) }));
    else home.appendChild(heroTile({ kind: "where", kicker: "", title: AT_WORDS.review, sub: AT_WORDS.reviewSub, run: practiceChooser }));   // the sample deck has no next session to name
    home.appendChild(_atRow(AT_WORDS.next, "", where, "at-where"));
    if (hasMet) home.appendChild(practiceButton());
  } else {
    home.appendChild(heroTile({ kind: "where", kicker: "", title: AT_WORDS.review, sub: AT_WORDS.reviewSub, run: practiceChooser }));
    home.appendChild(_atRow(AT_WORDS.next, "", where, "at-where"));
  }
}

/* ---------- 5. Stats: the medals ---------- */
function statsMedalsRow(sample) {   // sample: the Test Lab's labelled row, when the phone has no finished trip
  const recs = sample || tripRecords();
  const row = el(`<div class="at-medals"></div>`);
  recs.forEach(r => {
    const di = destInfo(r.destination);
    const b = el(`<button class="at-m">${medalSVG(r, 84)}<span>${di.label} · ${tripMonthYear(r, true)}</span></button>`);
    b.addEventListener("click", () => tripRecordSheet(r));
    row.appendChild(b);
  });
  const e = el(`<button class="at-m at-empty" aria-label="${AT_WORDS.next}">${medalSetting(84)}</button>`);
  e.addEventListener("click", () => whereNextScreen({}));
  row.appendChild(e);
  return row;
}
