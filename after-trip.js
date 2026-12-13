/* ============================== AFTER THE TRIP (STAGED "after-trip") ==============================
   chat's ruling 12/13, settled with Tom in session (docs/rulings-1213-after-the-trip.md). It replaces the After column of §3 and all of §5
   in the 12/11 ruling. Six pieces, all behind the one switch:
   1. THE HEAD START: the Trip Readiness Home would show the moment that trip is set. The existing readiness function, run for a trip that
      does not exist yet; no new formula. Shown on Where next? only, never on Home.
   2. THE MEDAL: one struck object per trip, kept for good. Its face is the lighthouse, the place, the year. Its finish is the readiness
      band at departure. Its rim is lit to the departure number. Three drawings for Tom to pick from (MEDAL_KINDS).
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
let _betweenSimV = null;   // { mode: "rest" | "finishing" | "finished", rec, done, total }
function betweenSimSet(v) { _betweenSimV = v; }
function betweenSim() { return _betweenSimV && stagingOn() ? _betweenSimV : null; }
const MEDAL_SAMPLE = { destination: "spain", tripDate: "2026-11-11", days: 6, readinessAtDeparture: 84, sessionsCompleted: 26, phrasesLearned: 212, sample: true };
function tripRecords(dest) { return (state.archive || []).filter(r => !dest || r.destination === dest).slice().sort((a, b) => (a.tripDate < b.tripDate ? -1 : 1)); }
function lastTripRecord() { const a = tripRecords(state.active); return a[a.length - 1] || null; }
// the trip just finished, when no next trip is set: the record Home stands on between trips (null before a first trip, and once a new one is set)
function betweenTrips() {
  if (!afterTripOn()) return null;
  const sim = betweenSim(); if (sim) return sim.rec;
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
const MEDAL_RIBBON = { spain: ["#aa151b", "#f1bf00", "#aa151b"], mexico: ["#006847", "#f1eee2", "#ce1126"] };
const MEDAL_KINDS = [["coin", "Coin"], ["ribbon", "Ribbon"], ["enamel", "Enamel"]];
function medalKind() { try { const k = localStorage.getItem("sts_medal"); if (stagingOn() && MEDAL_KINDS.some(m => m[0] === k)) return k; } catch (_) {} return "coin"; }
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
function medalSVG(rec, size, kind) {
  kind = kind || medalKind();
  const id = "md" + (++_mdId), n = Math.max(0, Math.min(100, Math.round(rec.readinessAtDeparture || 0)));
  const f = MEDAL_FINISH[medalBand(rec).cls] || MEDAL_FINISH["band-low"];
  const place = destInfo(rec.destination).label.toUpperCase(), year = String(rec.tripDate || "").slice(0, 4);
  const label = `${destInfo(rec.destination).label} ${year} medal, ${medalBand(rec).label}`;
  const grads = `<linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f.hi}"/><stop offset=".46" stop-color="${f.mid}"/><stop offset="1" stop-color="${f.lo}"/></linearGradient>
    <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f.lo}"/><stop offset=".62" stop-color="${f.mid}"/><stop offset="1" stop-color="${f.hi}" stop-opacity=".92"/></linearGradient>`;
  const font = `font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-weight="800"`;
  // THE COIN: all metal. A reeded edge (the lit teeth polished, the rest dark), a raised border, a sunk field with the light's rays, the
  // lighthouse in relief, the place and the year cut into the arcs.
  const coin = beads => {
    const edge = beads
      ? `<circle cx="100" cy="100" r="94.5" fill="none" stroke="${f.ink}" stroke-opacity=".7" stroke-width="5.6"/>
         <circle cx="100" cy="100" r="94.5" fill="none" stroke="${f.hi}" stroke-width="3.8" stroke-linecap="round" pathLength="100" stroke-dasharray="${_medalLit(n, "0", "1")}" stroke-dashoffset="-.5" transform="rotate(-90 100 100)"/>`
      : `<circle cx="100" cy="100" r="94.6" fill="none" stroke="${f.ink}" stroke-opacity=".5" stroke-width="7.6" pathLength="100" stroke-dasharray=".46 .54" stroke-dashoffset="-.27" transform="rotate(-90 100 100)"/>
         <circle cx="100" cy="100" r="94.6" fill="none" stroke="${f.hi}" stroke-width="7.6" pathLength="100" stroke-dasharray="${_medalLit(n, ".46", ".54")}" stroke-dashoffset="-.27" transform="rotate(-90 100 100)"/>`;
    let rays = ""; for (let i = 0; i < 30; i++) { const a = i / 30 * 2 * Math.PI; rays += `M100 73L${(100 + 120 * Math.cos(a)).toFixed(1)} ${(73 + 120 * Math.sin(a)).toFixed(1)}`; }
    const cut = (pid, t, ls, size) => `<text ${font} font-size="${size}" letter-spacing="${ls}" text-anchor="middle" fill="${f.hi}" fill-opacity=".7" transform="translate(.7 .8)"><textPath href="#${pid}" startOffset="50%">${t}</textPath></text>
      <text ${font} font-size="${size}" letter-spacing="${ls}" text-anchor="middle" fill="${f.ink}" fill-opacity=".86"><textPath href="#${pid}" startOffset="50%">${t}</textPath></text>`;
    return `<circle cx="100" cy="100" r="99" fill="${f.deep}"/>${edge}
      <circle cx="100" cy="100" r="90" fill="url(#${id}f)"/><circle cx="100" cy="100" r="89.4" fill="none" stroke="${f.hi}" stroke-opacity=".7" stroke-width="1"/>
      <circle cx="100" cy="100" r="81" fill="url(#${id}r)"/><circle cx="100" cy="100" r="81" fill="none" stroke="${f.ink}" stroke-opacity=".5" stroke-width="1.4"/>
      <g clip-path="url(#${id}c)"><path d="${rays}" stroke="${f.hi}" stroke-opacity=".2" stroke-width=".9" fill="none"/>
        <path d="M52 139q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0M60 147q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0" stroke="${f.ink}" stroke-opacity=".5" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>
      <g transform="translate(66 46) scale(.68)">${_medalLighthouse({ beam: f.hi, body: `url(#${id}f)`, band: f.lo, glass: f.hi, shade: f.ink }, id)}</g>
      <path id="${id}a" d="M36 100A64 64 0 0 1 164 100" fill="none"/><path id="${id}b" d="M27 100A73 73 0 0 0 173 100" fill="none"/>
      ${cut(id + "a", place, 4.5, 13)}${cut(id + "b", year, 5, 12)}`;
  };
  let body, vb = "0 0 200 200", ratio = 1;
  const defs = `<defs>${grads}<clipPath id="${id}c"><circle cx="100" cy="100" r="80"/></clipPath>`;
  if (kind === "ribbon") {
    // THE RIBBON: the coin hung from a ribbon in the place's colours, with a beaded rim in place of the reeding
    const rb = MEDAL_RIBBON[rec.destination] || ["#1c275e", "#4a7fc1", "#1c275e"];
    vb = "0 0 200 262"; ratio = 262 / 200;
    body = `<g><polygon points="70,0 130,0 130,50 100,66 70,50" fill="${rb[1]}"/><polygon points="70,0 85,0 85,58 70,50" fill="${rb[0]}"/><polygon points="115,0 130,0 130,50 115,58" fill="${rb[2]}"/>
        <polygon points="70,0 130,0 130,50 100,66 70,50" fill="url(#${id}s)"/></g>
      <circle cx="100" cy="72" r="7.5" fill="none" stroke="${f.deep}" stroke-width="4.6"/><circle cx="100" cy="72" r="7.5" fill="none" stroke="${f.mid}" stroke-width="2.6"/>
      <g transform="translate(9 80) scale(.91)">${coin(true)}</g>`;
  } else if (kind === "enamel") {
    // THE ENAMEL: eight sides, a metal frame in the band's finish, the app's own colours fired into the field, the rim's marks lit in the
    // lantern's light along a dark channel
    const oct = r => { let d = `M100 ${(100 - r * Math.cos(Math.PI / 8)).toFixed(2)}`; for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; d += `L${(100 + r * Math.sin(a)).toFixed(2)} ${(100 - r * Math.cos(a)).toFixed(2)}`; } return d + "Z"; };
    body = `<path d="${oct(99)}" fill="${f.deep}"/><path d="${oct(97)}" fill="url(#${id}f)"/>
      <path d="${oct(90.5)}" fill="none" stroke="${f.ink}" stroke-width="6.4" stroke-linejoin="round"/>
      <path d="${oct(90.5)}" fill="none" stroke="#ffe27a" stroke-width="4" pathLength="100" stroke-dasharray="${_medalLit(n, ".5", ".5")}" stroke-dashoffset="-.25"/>
      <path d="${oct(84)}" fill="url(#${id}e)"/><path d="${oct(84)}" fill="none" stroke="${f.hi}" stroke-opacity=".75" stroke-width="1.2"/>
      <g clip-path="url(#${id}o)"><ellipse cx="100" cy="6" rx="96" ry="62" fill="#ffffff" fill-opacity=".07"/></g>
      <g transform="translate(70 26) scale(.6)">${_medalLighthouse({ beam: "#e6c62a", body: "#4a7fc1", band: "#141b47", glass: "#e6c62a" }, id)}</g>
      <text x="102.5" y="131" ${font} font-size="17" letter-spacing="5" text-anchor="middle" fill="${f.hi}">${place}</text>
      <text x="102" y="152" ${font} font-size="12" letter-spacing="4" text-anchor="middle" fill="${f.hi}" fill-opacity=".78">${year}</text>`;
    return `<svg class="medal medal-enamel" viewBox="${vb}" width="${size}" height="${size}" role="img" aria-label="${label}" style="display:block">${defs}
      <linearGradient id="${id}e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2560"/><stop offset="1" stop-color="#0a0e2a"/></linearGradient>
      <clipPath id="${id}o"><path d="${oct(84)}"/></clipPath></defs>${body}</svg>`;
  } else body = coin(false);
  return `<svg class="medal medal-${kind}" viewBox="${vb}" width="${size}" height="${Math.round(size * ratio)}" role="img" aria-label="${label}" style="display:block">${defs}
    <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient></defs>${body}</svg>`;
}
// the empty setting beside the last medal: the same outline, sunk and unlabelled
function medalSetting(size, kind) {
  kind = kind || medalKind();
  const ring = kind === "enamel"
    ? (() => { let d = ""; for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; d += `${k ? "L" : "M"}${(100 + 96 * Math.sin(a)).toFixed(2)} ${(100 - 96 * Math.cos(a)).toFixed(2)}`; } return `<path d="${d}Z" fill="rgba(255,255,255,.03)" stroke="currentColor" stroke-opacity=".5" stroke-width="2.5" stroke-dasharray="5 7"/>`; })()
    : `<circle cx="100" cy="100" r="96" fill="rgba(255,255,255,.03)" stroke="currentColor" stroke-opacity=".5" stroke-width="2.5" stroke-dasharray="5 7"/>`;
  const vb = kind === "ribbon" ? "0 -62 200 262" : "0 0 200 200", h = kind === "ribbon" ? Math.round(size * 1.31) : size;
  return `<svg class="medal-setting" viewBox="${vb}" width="${size}" height="${h}" aria-hidden="true" style="display:block">${kind === "ribbon" ? `<g transform="translate(9 18) scale(.91)">${ring}</g>` : ring}</svg>`;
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
  ask: "What did you want to say and couldn't?", askUnder: "It goes to the person who writes the lessons.", send: "Send", skip: "Skip",
  next: "Where next?", nextUnder: "What you learned comes with you.", again: n => `${n} again`, startsAt: n => `starts at ${n}`, plan: "Plan a trip", notYet: "Not yet",
  tileNextSub: "You won't start from zero.",
  keep: "Keep going", keepSub: n => `${n} session${n === 1 ? "" : "s"} you haven't played`,
  review: "Review", reviewSub: "Hold it for next time.",
  ringOf: (a, b) => `${a} of ${b}`, ringWord: "finished", ringAll: n => `All ${n}`,
  left: n => `You left at ${n}.`, prepared: n => `You prepared on ${n} day${n === 1 ? "" : "s"}.`,
  carried: (s, p) => `${s} session${s === 1 ? "" : "s"} and ${p} phrase${p === 1 ? "" : "s"}.`,
  played: (a, b) => `You played on ${a} of the ${b} day${b === 1 ? "" : "s"} there.`,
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
// carry it, so the line under the field is not true until a server inbox exists. That is the one piece owed before this ships.
function saidKeep(rec, text) {
  state.said = state.said || [];
  state.said.push({ at: new Date().toISOString(), destination: rec.destination, tripDate: rec.tripDate, text: String(text).slice(0, 600) });
  save();
}
// Where next? Also Home's tile and row between trips, and the empty setting on Stats.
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
  const lines = [AT_WORDS.left(Math.round(rec.readinessAtDeparture || 0)), c.prepared ? AT_WORDS.prepared(c.prepared) : "", AT_WORDS.carried(rec.sessionsCompleted || 0, rec.phrasesLearned || 0), c.played ? AT_WORDS.played(c.played, c.days) : ""].filter(Boolean);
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
// the header between trips: the place alone; while finishing and after, the medal sits small beside it
function betweenHeader(rec, mode) {
  const d = destInfo(rec.destination);
  const t = el(`<div class="trip at-trip"><div class="dest">${d.label}</div>${mode === "rest" ? "" : `<button class="at-mini" aria-label="${d.label} ${tripMonthYear(rec)}, the trip's record">${medalSVG(rec, 44)}</button>`}</div>`);
  const m = t.querySelector(".at-mini"); if (m) m.addEventListener("click", () => tripRecordSheet(rec));
  return t;
}
// the centre: the medal at rest, one ring of sessions finished once the learner steps in
function betweenHero(rec, mode) {
  const hero = el(`<div class="hero at-hero"></div>`);
  if (mode === "rest") {
    const b = el(`<button class="at-centre" aria-label="${destInfo(rec.destination).label} ${tripMonthYear(rec)}, the trip's record">${medalSVG(rec, 172)}<span class="at-band">${medalBand(rec).label}</span></button>`);
    b.addEventListener("click", () => tripRecordSheet(rec));
    hero.appendChild(b);
    return hero;
  }
  const c = deckSessions(), full = mode === "finished", C = 2 * Math.PI * 52, k = c.total ? c.done / c.total : 0;
  hero.appendChild(el(`<div class="at-ring${full ? " full" : ""}" role="img" aria-label="${full ? AT_WORDS.ringAll(c.total) : AT_WORDS.ringOf(c.done, c.total)} ${AT_WORDS.ringWord}">
    <svg viewBox="0 0 120 120" width="188" height="188"><circle class="at-ring-bg" cx="60" cy="60" r="52" fill="none" stroke-width="7"/>
      <circle class="at-ring-fg" cx="60" cy="60" r="52" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${(C * (1 - k)).toFixed(2)}" transform="rotate(-90 60 60)"/></svg>
    <div class="at-ring-c"><b>${full ? AT_WORDS.ringAll(c.total) : AT_WORDS.ringOf(c.done, c.total)}</b><i>${AT_WORDS.ringWord}</i></div></div>`));
  return hero;
}
// the tile and the rows under it (chat 12/13 §4, the table)
function betweenActions(home, rec, mode) {
  const c = deckSessions(), next = typeof firstOpenLesson === "function" ? firstOpenLesson() : null, sim = betweenSim();
  const where = () => whereNextScreen({ preview: !!sim });
  const hasMet = Object.keys(state.learn || {}).length > 0 || !!sim;
  if (mode === "rest") {
    home.appendChild(heroTile({ kind: "where", kicker: "", title: AT_WORDS.next, sub: AT_WORDS.tileNextSub, run: where }));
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
