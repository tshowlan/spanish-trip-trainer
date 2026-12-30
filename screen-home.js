/* ============================== HOME (scores + map) ============================== */
function ringSVG(val, cls, tick) {
  const r = 52, C = 2 * Math.PI * r, off = C * (1 - Math.max(0, Math.min(100, val)) / 100);
  // viewBox stays ring-sized; the pace index protrudes past it and shows via overflow:visible on
  // .ring.readiness — so the tick never widens the dial's LAYOUT box (keeps the 3 dials centered).
  const vb = "0 0 120 120";
  let tickEl = "";
  if (tick != null) {   // §3.2.1 pace tick — Submariner-style gold triangle index outside the track (readiness only)
    const t = Math.max(0, Math.min(100, tick));
    const a = (t / 100) * 2 * Math.PI - Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a);
    const tipR = 57.5, baseR = 66, hw = 4;   // apex just outside the track pointing inward; base further out
    const tx = 60 + tipR * ca, ty = 60 + tipR * sa;
    const b1x = 60 + baseR * ca - hw * sa, b1y = 60 + baseR * sa + hw * ca;
    const b2x = 60 + baseR * ca + hw * sa, b2y = 60 + baseR * sa - hw * ca;
    // the tick alone is the pace signal (decisions 2026-07-17): fill position relative to the tick
    // carries ahead/behind, words live in the detail sheet. No arc painting in either direction.
    tickEl = `<polygon class="ring-tick" points="${tx.toFixed(1)},${ty.toFixed(1)} ${b1x.toFixed(1)},${b1y.toFixed(1)} ${b2x.toFixed(1)},${b2y.toFixed(1)}"/>`;
  }
  return `<svg class="ring ${cls}" viewBox="${vb}">
    <circle class="ring-bg" cx="60" cy="60" r="${r}"/>
    <circle class="ring-fg" cx="60" cy="60" r="${r}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-fill="${off.toFixed(1)}" transform="rotate(-90 60 60)"/>
    ${tickEl}
  </svg>`;
}
// §3.2.2 glide-path target for today (0-100), or null when there's no trip / too little data to be honest
function _glideToday() {
  const p = state.profile || {};
  const s = state.scoresCache || {};
  if (!p.tripDate || typeof daysUntil !== "function" || daysUntil(p.tripDate) <= 0) return null;
  if ((s.lifetimeSessions || 0) < 5) return null;                 // pace too noisy to draw (§4 cold start)
  const h = state.scoreHistory || []; if (!h.length) return null;
  const gap = (a, b) => Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 864e5);
  const total = gap(h[0].date, p.tripDate); if (total <= 0) return null;
  const frac = Math.max(0, Math.min(1, gap(h[0].date, todayStr()) / total));
  return Math.max(0, Math.min(100, Math.round((h[0].readiness || 0) + (90 - (h[0].readiness || 0)) * frac)));
}
// TODAY's movement for a dial (dial law 2026-07-21): nonzero-only, daily reset — the
// baseline is the last recorded day BEFORE today (7-day cumulative deltas retired as
// mis-scoped). Home = now + latest movement; longer windows live in Progress.
function _todayDelta(metric) {
  const s = state.scoresCache || {};
  if (s[metric] == null) return 0;
  const h = state.scoreHistory || [], today = todayStr();
  for (let i = h.length - 1; i >= 0; i--) if (h[i].date < today) return Math.round(s[metric] - (h[i][metric] || 0));
  return 0;                                            // no earlier day on record: nothing honest to show
}
function _dialDelta(metric) {
  const d = _todayDelta(metric);
  // the line is ALWAYS reserved: a dial with no delta must not sit higher than its
  // sibling (Tom x2: "the momentum dial lowered from its spot")
  if (!d) return `<div class="dial-delta empty">&nbsp;</div>`;
  return `<div class="dial-delta ${d > 0 ? "up" : "down"}"><span class="sg">${d > 0 ? "+" : "−"}</span>${Math.abs(d)}</div>`;   // the sign in its own span: styles.css hangs it outside so the digits centre under the dial (Tom 12/9, v689)
}
function sparkBars(arr) {
  const max = Math.max(1, ...arr);
  return arr.map(v => `<i style="height:${v ? Math.max(16, Math.round(v / max * 100)) : 6}%" class="${v ? "on" : ""}"></i>`).join("");
}
// §7.2 inline trend sparkline for a dial's detail sheet (area + line, x spaced by real date)
function trendSvg(tr, accent) {
  const W = 300, H = 60, pad = 6;
  const t0 = tr.pts[0].t, span = Math.max(1, tr.pts[tr.pts.length - 1].t - t0);
  const dmin = Math.max(0, tr.min - 8), dmax = Math.min(100, tr.max + 8), rng = Math.max(1, dmax - dmin);
  const X = t => (pad + (W - 2 * pad) * (t - t0) / span);
  const Y = v => (pad + (H - 2 * pad) * (1 - (v - dmin) / rng));
  const line = tr.pts.map((p, i) => `${i ? "L" : "M"}${X(p.t).toFixed(1)} ${Y(p.v).toFixed(1)}`).join(" ");
  const last = tr.pts[tr.pts.length - 1];
  const area = `${line} L${X(last.t).toFixed(1)} ${(H - pad).toFixed(1)} L${X(t0).toFixed(1)} ${(H - pad).toFixed(1)} Z`;
  return `<svg class="trend-svg" viewBox="0 0 ${W} ${H}" style="--tc:${accent}">
    <path class="trend-area" d="${area}"/>
    <path class="trend-line" d="${line}"/>
    <circle class="trend-dot" cx="${X(last.t).toFixed(1)}" cy="${Y(last.v).toFixed(1)}" r="3.4"/>
  </svg>`;
}
// the whole trend block for a sheet — empty string until history accrues (data-gated)
function trendBlock(which) {
  const tr = scoreTrend(which, 30);
  if (!tr) return "";
  const accent = which === "momentum" ? "var(--secondary)" : which === "retention" ? "var(--green)" : "var(--accent-2)";
  const d = tr.delta, cls = d > 0 ? "up" : d < 0 ? "down" : "flat", arrow = d > 0 ? "↑" : d < 0 ? "↓" : "→";
  return `<div class="sheet-trend">
    <div class="trend-head">
      <span class="trend-title">Last ${tr.spanDays} day${tr.spanDays === 1 ? "" : "s"}</span>
      <span class="trend-delta ${cls}">${arrow} ${Math.abs(d)}</span>
    </div>
    ${trendSvg(tr, accent)}
  </div>`;
}
function _lastSessionDays() {
  const last = (state.sessions || []).reduce((m, s) => Math.max(m, new Date(s.at).getTime()), 0);
  return last ? Math.floor((Date.now() - last) / 864e5) : null;
}
function _recencyText() {
  const d = _lastSessionDays();
  return d === null ? "not yet" : d === 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`;
}
function findLesson(id) {
  for (const st of (DECK ? DECK.stages : [])) for (const l of st.lessons) if (l.id === id) return l;
  return null;
}

// §3.2 home atmosphere: a destination photo crowns the top and masks into the ground; a warm
// destination ground-glow sweeps beneath it (mask-don't-paint, decisions 2026-07-16). Fixed layer
// behind the content, torn down when leaving home (nav.js). The wide destination hero photo.
function destHero() { return (state.active === "spain") ? "./img/es/hero.jpg" : "./img/mx/sights.jpg"; }
function setHomeAtmo() {
  clearHomeAtmo();
  const a = el(`<div class="home-atmo" aria-hidden="true"><div class="atmo-photo"><img src="${destHero()}" alt=""></div></div>`);   // the photo only: the light is the app's one candle (Tom 10/2)
  document.body.classList.add("photo-chips");   // the frosted chip, the streak readout and the light track, LIVE v483 (the class is the hook the rules hang on)
  document.documentElement.style.removeProperty("--atmo-bright");   // the Test Lab's percent buttons retired 10/23: 100% is the shipped brightness; the outline is in the base rule
  const candle = document.querySelector(".tab-candle");
  document.body.insertBefore(a, candle ? candle.nextSibling : document.body.firstChild);   // the atmosphere sits just ABOVE the app's one candle, so the light shows through the photo's fade as Home's own ground did (Tom 9/29)
  document.body.classList.add("home-lit");                 // photo-on: transparent topbar, wordmark halo, white header text
}
function clearHomeAtmo() {
  document.querySelectorAll(".home-atmo").forEach(n => n.remove());
  document.body.classList.remove("home-lit");
}

function renderHome(opts) {
  window._lessonFrom = null;                            // a lesson started from Home exits to Home (learn-peek, staged)
  const cer = opts && opts.ceremony;                    // §6b: ceremony overlays this render
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (cer) document.body.classList.add("in-ceremony");  // before anything paints: no first-frame flash
  renderTopbar();
  clearFooter();
  showTabbar("home");
  const app = $("#app");
  app.innerHTML = "";
  const home = el(`<div class="home"></div>`);
  const p = state.profile || {};
  const d = destInfo(p.destination);
  const s = computeScores();
  // during the ceremony the dials render at their BEFORE values and the ceremony ticks
  // them (reduced motion: render complete at the after values)
  const disp = (cer && !reduced) ? {
    ...s,
    readiness: cer.before.readiness != null ? cer.before.readiness : s.readiness,
    momentum: cer.before.momentum != null ? cer.before.momentum : s.momentum,
    retention: cer.before.retention != null ? cer.before.retention : s.retention
  } : s;
  const started = s.lifetimeSessions > 0 || Object.keys(state.lessons).length > 0;
  const days = p.tripDate ? Math.max(0, daysUntil(p.tripDate)) : null;
  const band = readinessBand(disp.readiness);
  const _ph = typeof tripPhase === "function" ? tripPhase() : null, there = _ph && _ph.phase === "on" ? _ph : null;
  // BETWEEN TRIPS (after-trip, SHIPPED v705, chat 12/13 §4): the trip is over and no next one is set. Home stands on the medal, then on one ring
  // of sessions finished once the learner steps in. No countdown, no dials, nothing that fades.
  const btw = typeof betweenTrips === "function" ? betweenTrips() : null, btwMode = btw ? betweenState() : null;
  setHomeAtmo();
  // §3.2 trip header: the destination name is the anchor over the photo; subline is pure countdown
  const tripEl = el(`<div class="trip"><div class="dest">${d.label}</div><div class="sub${days === null && !there ? " set-date" : ""}">${there ? `Day ${there.day} of ${there.days}` : days !== null ? days + " days out" : "Set your trip date"}</div></div>`);   // on the trip the countdown gives way to the day (chat 12/11 §3, trip-length)
  if (days === null && !there) tripEl.querySelector(".set-date").addEventListener("click", renderOnboarding);
  home.appendChild(btw ? betweenHeader(btw, btwMode) : tripEl);

  const hero = btw ? betweenHero(btw, btwMode, cer ? { ceremony: true, reduced } : null) : el(`<div class="hero"></div>`);

  if (btw) {
    home.classList.add("at-home", "at-" + btwMode);
  } else if (!started) {
    hero.appendChild(el(`<div class="empty-hero">Complete your first lesson to start your Trip Readiness score.</div>`));
  } else {
    // THE PILL'S CUT EDGE (pill-whole, SHIPPED v705, Tom's recording 12/13 15-37): on his iPhone the bottom 3 device pixels of the pill under the
    // big dial are cut off flat, at 8 from the tile and at 24 alike; under the Test Lab's gold outline the pill is whole. The dials are drawn
    // on a layer of their own (v398) and the pill is the last thing on it; an outline makes the phone draw a larger layer. After: the pill
    // carries an outline nobody can see (styles.css). (pill-room, v703, moved the tile away: the wrong reading of "clipping"; deleted.)
    if (isStaged("pill-whole")) home.classList.add("pill-whole");
    const glide = _glideToday();
    // §3.2 crown: the Tripfluent chip's one-time sheen fires only when the user just CROSSED into
    // the top band (not on every render). Track the last top-band state; a genuine re-crossing re-fires.
    // Ceremony renders skip this bookkeeping — the mid-ceremony band morph owns the crossing (§6b).
    const isTop = disp.readiness >= 85;
    const crossed = !cer && isTop && !state.lastBandTop;
    if (!cer && (state.lastBandTop || false) !== isTop) { state.lastBandTop = isTop; save(); }
    const dwToday = _todayDelta("readiness");
    const scores = el(`<div class="scores">
      <button class="ring-card m-momentum${cer && !reduced ? " dial-pop" : ""}" id="sc-momentum">
        <div class="ring-wrap">${ringSVG(disp.momentum, "m-momentum")}
          <div class="ring-center"><div class="ring-num" data-to="${disp.momentum}">0</div></div>
        </div>
        <div class="ring-label">Momentum</div>
        ${_dialDelta("momentum")}
      </button>
      <button class="ring-card readiness ${band.cls}" id="sc-readiness">
        <div class="ring-wrap">${ringSVG(disp.readiness, "readiness", glide)}
          <div class="ring-center"><div class="ring-num" data-to="${disp.readiness}">0<span class="pct">%</span></div></div>
        </div>
        <div class="band-chip ${band.cls}${isTop ? " crown" : ""}${crossed ? " just-crossed" : ""}">${band.label}</div>
        ${dwToday > 0 ? `<div class="delta-whisper" id="dw-today">+${dwToday} today</div>` : ""}
      </button>
      <button class="ring-card m-retention${cer && !reduced ? " dial-pop" : ""}" id="sc-retention">
        <div class="ring-wrap">${ringSVG(disp.retention, "m-retention")}
          <div class="ring-center"><div class="ring-num" data-to="${disp.retention}">0</div></div>
        </div>
        <div class="ring-label">Retention</div>
        ${_dialDelta("retention")}
      </button>
    </div>`);
    hero.appendChild(scores);
  }
  home.appendChild(hero);

  if (started && cer && !btw) {
    // dial law (§6b): post-session arrival renders the dials settled and motionless — the
    // ceremony consumes the animation budget. Arcs + numbers land instantly, then tick.
    setTimeout(() => {
      home.querySelectorAll(".ring-fg").forEach(c => { if (c.dataset.fill != null) { c.style.transition = "none"; c.style.strokeDashoffset = c.dataset.fill; } });
      home.querySelectorAll(".ring-num").forEach(n => { n.firstChild.textContent = String(Math.round(+n.dataset.to) || 0); });
    }, 0);
  } else if (started && !btw) {
    // cold open keeps the load-in fill: arcs sweep + numbers count up
    setTimeout(() => {
      home.querySelectorAll(".ring-fg").forEach(c => { if (c.dataset.fill != null) c.style.strokeDashoffset = c.dataset.fill; });
      home.querySelectorAll(".ring-num").forEach(n => {
        const to = Math.round(+n.dataset.to) || 0; const t0 = performance.now();   // NaN-proof: a broken score reads 0, never a blank dial
        const step = now => {
          const k = Math.min(1, (now - t0) / 650), e = 1 - Math.pow(1 - k, 3);
          n.firstChild.textContent = Math.round(to * e);
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, 40);
  }
  if (started && !btw) {
    hero.querySelector("#sc-readiness").addEventListener("click", () => scoreSheet("readiness"));
    hero.querySelector("#sc-momentum").addEventListener("click", () => scoreSheet("momentum"));
    hero.querySelector("#sc-retention").addEventListener("click", () => scoreSheet("retention"));
  }

  // §3.2 Home = state + action only: the smart action tile, a quiet Practice chooser, and
  // (optionally) one line of divergence narration. The content library lives in the Learn tab.
  if (btw) {
    betweenActions(home, btw, btwMode);
    const pr = presenceLine(); if (pr) home.appendChild(pr);
  } else if (started) {
    // A PAUSED SESSION OUTRANKS THE PICK (STAGED pick-paused; Tom 12/13: "if i pause a daily pick session it should show me the paused
    // session on home action tile"). Off the trip a session paused today already takes the tile first (heroState); on the trip the pick
    // tile stood in front of it. Finishing the resumed session spends the pick, as before. Off: the pick tile, with its places marked.
    const pausedNow = isStaged("pick-paused") && isStaged("resume") && state.paused && state.paused.day === dayKey() && state.paused.n > 0;
    home.appendChild(dailyPickOn() && !pausedNow ? dailyPickTile() : heroTile());   // on the trip the tile is the day's pick, once a day (daily-pick, shipped v715)
    if (Object.keys(state.learn || {}).length) home.appendChild(practiceButton());   // nothing met yet = nothing to practice: the row stays away so the tile is the only door (Tom 9/25)
    // the divergence line (§7.3) is PARKED (Tom 9/28): its coverage message nags every chapter-1 learner (the categories are chapter 3's places) and its review message is not the right nudge yet; revisit with chapter 3. divergenceLine() stays for then.
    const ins = insightLine(); if (ins) home.appendChild(ins);   // §3.2 gold-spark insight, in rhythm under Practice
    const pr = presenceLine(); if (pr) home.appendChild(pr);     // §3.2 destination presence (local time; temp later)
  }

  if (!state.account) {
    const banner = el(`<div class="backup-banner"><span>${icon('lock', 16)} Back up your progress. An account means a reinstall never wipes it.</span><button class="btn" style="margin-top:10px">Create account</button></div>`);
    banner.querySelector("button").addEventListener("click", () => renderAuth("signup"));
    home.appendChild(banner);
  }

  app.appendChild(home);
  if (cer) sessionEndCeremony(home, btw ? { before: {}, after: {}, facts: cer.facts, quick: true, factsAt: +hero.dataset.settle || 350 } : cer, reduced);      // §6b: ceremony layer on top; status moments wait. Between trips there are no dials: the ring moves itself (after-trip.js), then the ledger writes
  else maybeStatusMoment();
}

/* ===== §6b session-end ceremony (design/session-end.html, Option D) =====
   Home is the base; this layer overlays its regions (kicker over the photo zone, facts
   over the tile zone, Continue above the nav zone) and animates HOME'S OWN dials — no
   duplicate rendering. Continue triggers the slow dissolve: the world empties, the dials
   hold alone, home refills around them piece by piece. The dials never re-render. */
function _sfactRows(facts) {
  const glyphs = {
    plus: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    restore: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2v6h-6"/><path d="M21 13a9 9 0 1 1-3-7.7L21 8"/></svg>`,
    star: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/></svg>`
  };
  // four past-tense events, nonzero-only; gold = what arrived, green = what you did
  const rows = [];
  if (facts.newN > 0) rows.push(`<div class="sfact"><span class="sf-glyph gold">${glyphs.plus}</span><span><span class="sf-n">${facts.newN}</span> new</span></div>`);
  if (facts.stronger > 0) rows.push(`<div class="sfact"><span class="sf-glyph">${glyphs.check}</span><span><span class="sf-n">${facts.stronger}</span> stronger</span></div>`);
  if (facts.restored > 0) rows.push(`<div class="sfact"><span class="sf-glyph">${glyphs.restore}</span><span><span class="sf-n">${facts.restored}</span> restored</span></div>`);
  if (facts.soloed > 0) rows.push(`<div class="sfact"><span class="sf-glyph">${glyphs.star}</span><span><span class="sf-n">${facts.soloed}</span> soloed</span></div>`);
  // the sounds session (Tom 10/8, option A): the sounds arrived (gold), you said them or found the odd ones (green)
  if (facts.sounds > 0) rows.push(`<div class="sfact"><span class="sf-glyph gold">${glyphs.plus}</span><span><span class="sf-n">${facts.sounds}</span> sounds met</span></div>`);
  if (facts.said > 0) rows.push(`<div class="sfact"><span class="sf-glyph">${glyphs.check}</span><span><span class="sf-n">${facts.said}</span> said out loud</span></div>`);
  if (facts.odd > 0) rows.push(`<div class="sfact"><span class="sf-glyph">${glyphs.check}</span><span><span class="sf-n">${facts.odd}</span> odd ones found</span></div>`);
  return rows.join("");
}
const _RING_C = 2 * Math.PI * 52;
// tick one of home's own dials in place: drives the existing ring-fg + ring-num, nothing re-renders
function _tickHomeDial(card, from, to, dur, done) {
  const fg = card.querySelector(".ring-fg"), num = card.querySelector(".ring-num");
  if (fg) fg.style.transition = "none";
  const t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    const v = from + (to - from) * e;
    if (fg) fg.style.strokeDashoffset = (_RING_C * (1 - Math.max(0, Math.min(100, v)) / 100)).toFixed(1);
    if (num) num.firstChild.textContent = Math.round(v);
    if (k < 1) requestAnimationFrame(step);
    else done && done();
  };
  requestAnimationFrame(step);
}
function sessionEndCeremony(home, data, reduced) {
  document.querySelectorAll(".cer-layer").forEach(n => n.remove());   // never stack ceremonies
  // the top bar, the atmo, and the tab bar persist between renders, and the last ceremony's return left `cer-back` on them; under
  // `in-ceremony` that class means "visible", so the logo, the flame, and the language chip showed over the dials (Tom 10/29)
  document.querySelectorAll(".cer-back").forEach(n => n.classList.remove("cer-back"));
  document.body.classList.add("in-ceremony");
  // the ground under the dials holds the flat navy for the whole ceremony (Tom 11/6: the v609 warming options A/B/C were played and
  // retired; Current won). The top glow is the light source; the corner candle waits for Continue.
  // hide the bar WITHOUT hideTabbar(): that helper also tears down the home atmo, which
  // must stay mounted (opacity-hidden) so the dissolve can refill it in place
  const bar = document.getElementById("tabbar"); if (bar) bar.classList.remove("show");
  const before = data.before, after = data.after, facts = data.facts || {};
  const moved = m => before[m] != null && after[m] != null && Math.round(before[m]) !== Math.round(after[m]);
  const anyMoved = ["readiness", "momentum", "retention"].some(moved);
  // the still ceremony (STAGED ceremony-still, Tom 11/5): the dials perform the same entrance whether or not a number moved; only the
  // ticks and deltas wait for a change. Before: a session that moved nothing skipped the performance (§6b), and the end felt broken.
  const emptyish = reduced || !!data.quick || (!anyMoved && !isStaged("ceremony-still"));   // no isolated-performance beat (§6b cases); quick: no dials to perform (between trips)
  const hero = home.querySelector(".hero");
  const cardR = home.querySelector("#sc-readiness"), cardM = home.querySelector("#sc-momentum"), cardT = home.querySelector("#sc-retention");
  const timers = [];
  const layer = el(`<div class="cer-layer${isStaged("ceremony-glow") ? " glow-c" : ""}">
    <div class="cer-tint"></div>
    <div class="cer-kicker">THAT'S THE SESSION</div>
    <div class="cer-panel">
      <div class="sfacts">${_sfactRows(facts)}</div>
      <button class="btn cer-cont quiet">Continue</button>
    </div>
  </div>`);
  // r17: Act 2 — the ledger writes itself after the dials finish; Continue promotes last.
  // r18/r19: Continue is LIVE from t=0 (secondary, outlined); early tap snaps to final.
  const factEls = [...layer.querySelectorAll(".sfact")];
  const contBtn = layer.querySelector(".cer-cont");
  if (!reduced) factEls.forEach(f => f.classList.add("pending"));
  // the ceremony reads its regions from home, never defines them: kicker fills the space
  // above the dials, the panel takes the space below them (the hidden tile/nav zone)
  const place = () => {
    const hr = hero ? hero.getBoundingClientRect() : { top: 180, bottom: 420 };
    layer.querySelector(".cer-kicker").style.height = Math.max(64, hr.top) + "px";
    layer.querySelector(".cer-panel").style.top = (hr.bottom + 6) + "px";
  };
  // THE STILL CEREMONY says it on the dial (Tom 11/5, option C): the band chip reads Holding while nothing moved, and returns to its band on Continue
  const stillChip = (!anyMoved && isStaged("ceremony-still") && cardR) ? cardR.querySelector(".band-chip") : null;
  if (stillChip) { stillChip.dataset.band = stillChip.textContent; stillChip.classList.add("holding"); stillChip.textContent = "Holding"; }
  const unholding = () => { if (stillChip && stillChip.classList.contains("holding")) { stillChip.textContent = stillChip.dataset.band; stillChip.classList.remove("holding"); } };
  document.body.appendChild(layer);
  place();
  requestAnimationFrame(place);                         // re-measure once layout has settled
  timers.push(setTimeout(place, 350));                  // and again after fonts/atmo finish
  // band-crossing: the chip morphs mid-ceremony (also applied by snap-to-final)
  const applyBandFinal = () => {
    if (after.readiness == null) return;
    const b2 = readinessBand(after.readiness);
    const chip = cardR && cardR.querySelector(".band-chip");
    if (chip && chip.textContent !== b2.label) {
      const top = after.readiness >= 85;
      chip.className = `band-chip ${b2.cls}${top ? " crown just-crossed" : ""}`;
      chip.textContent = b2.label;
    }
    state.lastBandTop = after.readiness >= 85; save();
  };
  // Act 2: the ledger writes itself (quiet pop, 100ms steps), Continue's promotion last
  const act2 = start => {
    factEls.forEach((f, i) => timers.push(setTimeout(() => f.classList.add("in"), start + i * 100)));
    timers.push(setTimeout(() => contBtn.classList.add("in"), start + factEls.length * 100 + 150));
  };
  if (reduced) {                                        // ledger complete, Continue promoted, no stagger
    contBtn.classList.add("in");
  } else if (emptyish) {
    // no isolated-performance beat: dials settled, sides visible; deltas stay quiet (a
    // delta on a still dial reads as a contradiction — they arrive with home instead).
    // The ledger still writes itself, just without Act 1 to wait for.
    [cardM, cardT].forEach(c => { if (c) c.classList.remove("dial-pop"); });
    act2(data.factsAt || 350);
  } else {
    // Act 1, the performance: Readiness isolated ticking its delta, then the sides pop
    // into home's exact geometry and tick in turn (sequential composes)
    if (moved("readiness")) timers.push(setTimeout(() => _tickHomeDial(cardR, before.readiness, after.readiness, 900, applyBandFinal), 600));
    timers.push(setTimeout(() => cardM && cardM.classList.add("in"), 1700));
    timers.push(setTimeout(() => cardT && cardT.classList.add("in"), 1900));
    const sideTick = (card, metric, at, dur) => {
      if (!card) return;
      // a delta only appears under a dial that just performed; an unmoved dial keeps its
      // today-delta until home returns
      if (moved(metric)) timers.push(setTimeout(() => _tickHomeDial(card, before[metric], after[metric], dur, () => {
        const dd = card.querySelector(".dial-delta"); if (dd) dd.classList.add("show");
      }), at));
    };
    sideTick(cardM, "momentum", 2100, 700);
    sideTick(cardT, "retention", 2350, 500);
    act2(2950);
  }
  // r18: snap-to-final, idempotent — an early Continue skips the waiting, never the
  // information: dials render true final values, pop-ins/deltas complete, ledger shown
  let snapped = false;
  const setFinalDial = (card, metric) => {
    if (!card || after[metric] == null) return;
    const fg = card.querySelector(".ring-fg"), num = card.querySelector(".ring-num");
    if (fg) { fg.style.transition = "none"; fg.style.strokeDashoffset = (_RING_C * (1 - Math.max(0, Math.min(100, after[metric])) / 100)).toFixed(1); }
    if (num) num.firstChild.textContent = Math.round(after[metric]);
  };
  const snapFinal = () => {
    if (snapped) return; snapped = true;
    timers.forEach(clearTimeout);
    setFinalDial(cardR, "readiness"); setFinalDial(cardM, "momentum"); setFinalDial(cardT, "retention");
    [cardM, cardT].forEach(c => { if (c) c.classList.add("in"); });
    if (!emptyish) ["momentum", "retention"].forEach((m, i) => {
      const card = i === 0 ? cardM : cardT;
      if (moved(m) && card) { const dd = card.querySelector(".dial-delta"); if (dd) dd.classList.add("show"); }
    });
    applyBandFinal();
    factEls.forEach(f => f.classList.add("in"));
    contBtn.classList.add("in");
  };
  // Continue → Option D: snap to truth, then the world empties, the dials hold alone,
  // and home refills piece by piece
  layer.querySelector(".cer-cont").addEventListener("click", () => {
    if (layer.classList.contains("dissolving")) return;
    snapFinal(); unholding();
    layer.classList.add("dissolving");                  // ceremony copy 600ms; tint drains 1200ms
    const speed = emptyish ? 0.5 : 1;                   // empty-ish sessions get the brisker dissolve
    const at = ms => Math.round(ms * speed);
    const back = sel => document.querySelectorAll(sel).forEach(n => n.classList.add("cer-back"));
    if (reduced) {                                      // single quick crossfade, no staged refill
      back(".home-atmo, .topbar, .home > :not(.hero)");
      showTabbar("home");
      const dw = document.getElementById("dw-today"); if (dw) dw.classList.add("show");
      setTimeout(() => { layer.remove(); document.body.classList.remove("in-ceremony"); maybeStatusMoment(); }, 250);
      return;
    }
    // THE RETURN IS THE ARRIVAL (Tom 10/29): Home comes back through the launch's own formation, twilight breathing, the dials the
    // still point (they never dim), the corner glow breathing in from the bottom left last. The ceremony's own hiding hands over to
    // the formation's (body.arriving hides the same pieces until arr-in), so nothing flashes between the two.
    const t0 = at(1000);
    timers.push(setTimeout(() => {
      document.querySelectorAll(".arr-in").forEach(n => n.classList.remove("arr-in"));   // the launch's marks, cleared, so the pieces start hidden again
      document.body.classList.add("arriving", "cer-return");
      document.body.classList.remove("in-ceremony");
      showTabbar("home");
      const dw = document.getElementById("dw-today"); if (dw) dw.classList.add("show");
      if (typeof runHomeFormation === "function") runHomeFormation(() => maybeStatusMoment());
      else { document.body.classList.remove("arriving", "cer-return"); maybeStatusMoment(); }
    }, t0));
    timers.push(setTimeout(() => layer.remove(), t0 + 1300));   // the tint has drained (1200ms); the formation carries on beneath
  });
}

/* XP→Status §4.4 migration card (one-time) + §2.3 tier-up moment. Both are quiet, typographic
   full-screen overlays — same restraint as the completion screens; no confetti, no badges. */
function maybeStatusMoment() {
  // THE RETURN (after-trip, SHIPPED v705, chat 12/13 §3): the medal, the question, Where to next?, once, in place of the old one-card summary
  if (typeof returnPending === "function" && afterTripOn()) {
    if (document.querySelector(".at-wrap")) return;   // one of the three is on screen: a redraw of Home under it never moves it on
    const r = returnPending();
    if (r) { if (state.pendingTripSummary) { state.pendingTripSummary = null; save(); } return returnFlow(r); }
    if (state.pendingTripSummary && betweenTrips()) { state.pendingTripSummary = null; save(); }
  }
  if (state.pendingTripSummary) {   // §5.1.2 one-time finish-line summary — the app's closest thing to a finish line
    const r = state.pendingTripSummary; state.pendingTripSummary = null; save();
    const di = destInfo(r.destination), band = readinessBand(r.readinessAtDeparture);
    return statusOverlay({
      kicker: `${flagMark(di.key)} ${di.label} · trip complete`,
      title: `${r.readinessAtDeparture}%`, titleClass: band.cls,
      body: `${band.label}: ${r.sessionsCompleted} session${r.sessionsCompleted === 1 ? "" : "s"}, ${r.phrasesLearned} phrases carried into the trip. Logged on your profile.`,
      cta: "Continue"
    });
  }
  if (state.needsMigrationCard) { state.needsMigrationCard = false; save(); return statusOverlay({
    kicker: "A new way to track your trip",
    title: (typeof currentTier === "function" ? currentTier() : "Culturist"),
    body: "Tripfluent now tracks three live scores and five permanent status tiers instead of points. Your history carries over, and this is where it places you.",
    cta: "See my scores"
  }); }
  if (state.pendingTierUp) { const t = state.pendingTierUp; state.pendingTierUp = null; save(); return statusOverlay({
    kicker: "New status earned",
    title: t,
    body: (typeof nextTierCondition === "function" ? nextTierCondition() : ""),
    cta: "Continue"
  }); }
}
function statusOverlay({ kicker, title, body, cta, titleClass }) {
  document.querySelectorAll(".tierup-wrap").forEach(n => n.remove());
  const w = el(`<div class="tierup-wrap">
    <div class="tierup">
      <div class="tierup-kicker">${kicker}</div>
      <div class="tierup-name ${titleClass || ""}">${title}</div>
      <div class="tierup-body">${body}</div>
      <button class="btn" id="tuok" style="margin-top:22px">${cta}</button>
    </div>
  </div>`);
  document.body.appendChild(w);
  requestAnimationFrame(() => w.classList.add("show"));
  w.querySelector("#tuok").addEventListener("click", () => w.remove());
}

/* ---- score detail sheet (every score explains itself in one tap) ---- */
/* §education moment 1 — first score reveal (built to design/score-reveal.html). Fires ONCE, at session
   end before home, when Readiness first exists. Sequence: 600ms count-up + ring fill → band chip →
   forward-only journey preview (teaches the band colors wordlessly, never sweeps down through Low) →
   education copy → active dismissal: locating the pace mark IS the proof the model landed. */
const _revealBand = v => v >= 85 ? { c: "var(--green)", label: "Tripfluent", top: true }
  : v >= 65 ? { c: "var(--secondary)", label: "Strong", top: false }
  : v >= 40 ? { c: "var(--accent-2)", label: "Fair", top: false }
  : { c: "var(--text-dim)", label: "Low", top: false };
function _revealRing(fillVal, tickVal, showTick) {
  const C = 2 * Math.PI * 70, off = C * (1 - Math.max(0, Math.min(100, fillVal)) / 100);
  const a = (tickVal / 100) * 2 * Math.PI - Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a);
  const tx = 84 + 77.5 * ca, ty = 84 + 77.5 * sa;
  const b1x = 84 + 89 * ca - 5.5 * sa, b1y = 84 + 89 * sa + 5.5 * ca;
  const b2x = 84 + 89 * ca + 5.5 * sa, b2y = 84 + 89 * sa - 5.5 * ca;
  const hx = (84 + 84 * ca).toFixed(1), hy = (84 + 84 * sa).toFixed(1), n = Math.round(fillVal);
  return `<svg width="184" height="184" viewBox="-8 -8 184 184" id="rv-svg">
    <circle cx="84" cy="84" r="70" fill="none" stroke="var(--ring-track)" stroke-width="11"/>
    <circle cx="84" cy="84" r="70" fill="none" stroke="${_revealBand(fillVal).c}" stroke-width="11" stroke-linecap="round"
      stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 84 84)"/>
    ${showTick ? `<g id="rv-tick" style="cursor:pointer">
      <circle class="hintpulse" cx="${hx}" cy="${hy}" r="15" fill="none" stroke-width="2.5" style="transform-origin:${hx}px ${hy}px"/>
      <circle cx="${hx}" cy="${hy}" r="16" fill="transparent"/>
      <polygon points="${tx.toFixed(1)},${ty.toFixed(1)} ${b1x.toFixed(1)},${b1y.toFixed(1)} ${b2x.toFixed(1)},${b2y.toFixed(1)}" fill="var(--accent-2)" stroke-linejoin="round"/>
    </g>` : ""}
    <text x="84" y="84" text-anchor="middle" dominant-baseline="central" class="rv-num">${n}</text>
    <text x="${84 + String(n).length * 11.5}" y="72" text-anchor="start" class="rv-pct">%</text>
  </svg>`;
}
function scoreRevealCard() {
  const s = state.scoresCache || computeScores();
  const VAL = Math.max(0, Math.min(100, Math.round(s.readiness || 0)));
  const g = _glideToday();
  // at first reveal the glide path has only just begun, so its target sits at/below a fresh score;
  // fall back to a modest offset so the mark reads as a separate thing to find.
  const TICK = g != null ? g : Math.max(0, VAL - 9);
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  clearHomeAtmo(); hideTabbar(); if (typeof clearFooter === "function") clearFooter();
  const app = $("#app"); app.innerHTML = "";
  const card = el(`<div class="reveal">
    <div class="reveal-kicker">YOUR TRIP READINESS</div>
    <div class="reveal-ring" id="rv-ring"></div>
    <span class="band-chip" id="rv-band"></span>
    <div class="reveal-edu" id="rv-edu">
      <p>Readiness is how prepared you are for this trip right now. It climbs with practice and fades if you stop.</p>
      <p>The <span class="rv-gold">gold mark</span> is your pace. Stay ahead of it and you'll land <b>Tripfluent</b>.</p>
    </div>
    <div class="reveal-rep" id="rv-rep">
      <div class="reveal-prompt">Tap your pace mark to continue</div>
      <div class="reveal-done" id="rv-done"></div>
    </div>
    <div class="hintring" id="rv-hint"></div>
  </div>`);
  app.appendChild(card);
  const ring = card.querySelector("#rv-ring");
  let answered = false;
  const setChip = v => {
    const b = _revealBand(v), chip = card.querySelector("#rv-band");
    chip.textContent = b.label; chip.style.color = b.c; chip.classList.toggle("crown", b.top);
  };
  const finishReveal = () => {
    ring.innerHTML = _revealRing(VAL, TICK, true); setChip(VAL); wireTick();
    card.querySelector("#rv-edu").classList.add("show");
    setTimeout(() => { card.querySelector("#rv-rep").classList.add("show"); card.classList.add("await"); }, 400);
  };
  const done = () => {
    state.scoreRevealSeen = true; save();
    renderHome();
  };
  function wireTick() {
    const svg = card.querySelector("#rv-svg"), target = card.querySelector("#rv-tick");
    if (!target) return;
    target.addEventListener("click", e => {
      e.stopPropagation(); if (answered) return; answered = true;
      card.classList.remove("await");                       // the pulse stops once its action is answered
      card.querySelector("#rv-hint").classList.remove("show");
      card.querySelector("#rv-done").textContent = "That's your pace.";
      haptic("correct");
      setTimeout(done, 900);
    });
    svg.addEventListener("click", () => {                   // wrong-area tap: halo the mark, never fail
      if (answered) return;
      const a = (TICK / 100) * 2 * Math.PI - Math.PI / 2;
      const rw = ring.getBoundingClientRect(), sc = card.getBoundingClientRect();
      const h = card.querySelector("#rv-hint");
      h.style.left = (rw.left - sc.left + (rw.width - 184) / 2 + 92 + 84 * Math.cos(a) - 17) + "px";
      h.style.top = (rw.top - sc.top + 92 + 84 * Math.sin(a) - 17) + "px";
      h.classList.add("show");
    });
  }
  if (reduce) {                                             // instant render, static halo, no journey
    ring.innerHTML = _revealRing(VAL, TICK, true); setChip(VAL); wireTick();
    ["#rv-edu", "#rv-rep"].forEach(sel => card.querySelector(sel).classList.add("show"));
    card.querySelector("#rv-band").classList.add("show");
    card.classList.add("await");
    return;
  }
  const tween = (from, to, dur, cb) => {
    const t0 = performance.now();
    const f = t => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3), v = from + (to - from) * e;
      ring.innerHTML = _revealRing(v, TICK, true); setChip(v);
      if (p < 1) requestAnimationFrame(f); else cb && cb();
    };
    requestAnimationFrame(f);
  };
  // journey preview: forward-only through the bands ahead, then settle home
  const journey = () => tween(VAL, 72, 380, () => setTimeout(() =>
    tween(72, 91, 380, () => setTimeout(() =>
      tween(91, VAL, 420, finishReveal), 750)), 550));
  const t0 = performance.now(), DUR = 600;                  // count-up + fill together
  const frame = t => {
    const p = Math.min(1, (t - t0) / DUR), e = 1 - Math.pow(1 - p, 3);
    ring.innerHTML = _revealRing(VAL * e, TICK, p === 1);
    if (p < 1) requestAnimationFrame(frame);
    else {
      setChip(VAL);
      setTimeout(() => card.querySelector("#rv-band").classList.add("show"), 150);
      setTimeout(journey, 850);
    }
  };
  requestAnimationFrame(frame);
}
// session end → home, unless the first-reveal card is still owed (fires once).
// A completed session carries its ceremony data (§6b); the reveal card outranks it once.
function goHomeAfterSession() {
  const s = state.scoresCache || computeScores();
  if (!state.scoreRevealSeen && s && (s.lifetimeSessions || 0) >= 1 && (s.readiness || 0) > 0) return scoreRevealCard();
  const se = (typeof run !== "undefined" && run && run.sessionEnd) ? run.sessionEnd : null;
  if (se) { run.sessionEnd = null; return renderHome({ ceremony: se }); }
  renderHome();
}
// §detail-view: the Readiness ring opens the rich instrument sheet (design/readiness-detail.html);
// Momentum/Retention keep the simpler generic sheet below until they get their own artifacts.
const _paceTriSVG = `<svg width="14" height="16" viewBox="0 0 14 16"><polygon points="13,8 1,1 1,15" fill="var(--accent-2)"/></svg>`;
const _sparkSVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg>`;
function readinessSheet() {
  const s = state.scoresCache || computeScores();
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const band = readinessBand(s.readiness);
  const held = s.readiness >= 85;
  const glide = _glideToday();
  // pace row: held (>=85) > ahead/behind vs the glide target > nothing (no honest pace yet)
  let pace = "";
  if (held) {
    pace = `<div class="rd-pace ahead"><span class="rd-tri">${_paceTriSVG}</span><span class="rd-ptxt"><b>Holding Tripfluent</b><span class="rd-psub">Light upkeep keeps you there through landing day.</span></span></div>`;
  } else if (glide != null) {
    const pts = Math.round(s.readiness - glide);
    pace = pts >= 0
      ? `<div class="rd-pace ahead"><span class="rd-tri">${_paceTriSVG}</span><span class="rd-ptxt"><b>${pts} pts ahead of pace</b><span class="rd-psub">The gold mark is where the glide path says you'd be today.</span></span></div>`
      : `<div class="rd-pace behind"><span class="rd-tri">${_paceTriSVG}</span><span class="rd-ptxt"><b>${Math.abs(pts)} pts behind pace. A session today closes most of it.</b></span></div>`;
  }
  const drivers = [
    { name: "Coverage", val: s.coverage, key: "coverage", color: "var(--secondary)", desc: "How much of your trip's moments you've learned." },
    { name: "Retention", val: s.retention, key: "retention", color: "var(--secondary)", desc: "How well it's sticking when we check." },
    { name: "Recency", val: s.recency, key: "recency", color: "var(--accent)", desc: "How fresh it all is right now. Fades fastest, recovers fastest." }
  ];
  const driverHtml = drivers.map(d => {
    const tr = scoreTrend(d.key, 7), delta = tr ? Math.round(tr.delta) : null;
    const dHtml = (delta != null && delta !== 0) ? ` <span class="rd-d ${delta > 0 ? "up" : "down"}">${delta > 0 ? "+" : ""}${delta}</span>` : "";
    const w = Math.max(0, Math.min(100, Math.round(d.val)));
    return `<div class="rd-driver">
      <div class="rd-drow"><span class="rd-dname">${d.name}</span><span class="rd-dval">${Math.round(d.val)}${dHtml}</span></div>
      <div class="rd-bar"><div style="background:${d.color}" data-w="${w}"></div></div>
      <div class="rd-desc">${d.desc}</div>
    </div>`;
  }).join("");
  const moves = held ? "Reviews alone hold this. New material is a bonus now." : `One session moves <b>Recency</b> most.`;
  const wrap = el(`<div class="sheet-wrap">
    <div class="sheet-backdrop"></div>
    <div class="sheet rd-sheet">
      <div class="sheet-grab"></div>
      <div class="rd-head"><span class="rd-title">TRIP READINESS</span><span class="rd-asof">today</span></div>
      <div class="rd-scorerow"><span class="rd-num">${s.readiness}<span class="rd-pct">%</span></span><span class="band-chip ${band.cls}${held ? " crown" : ""}">${band.label}</span></div>
      ${pace}
      <div class="rd-dlabel">WHAT'S DRIVING IT</div>
      ${driverHtml}
      <div class="rd-moves"><span class="rd-spark">${_sparkSVG}</span><span>${moves}</span></div>
      ${isStaged("readiness-arc") ? trendBlock("readiness") : ""}
    </div>
  </div>`);   // the readiness arc lives under its own dial (Tom 11/1, STAGED readiness-arc), so Progress never repeats Home's number
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  requestAnimationFrame(() => requestAnimationFrame(() => wrap.querySelectorAll(".rd-bar > div").forEach(b => b.style.width = b.dataset.w + "%")));
  wrap.querySelector(".sheet-backdrop").addEventListener("click", closeSheet);
}
function scoreSheet(which) {
  if (which === "readiness") return readinessSheet();
  const s = state.scoresCache || computeScores();
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const destL = (typeof destInfo === "function" ? destInfo((state.profile || {}).destination).label : "your trip");
  let title, drivers, cta = null, sub = null, role = "", diverge = null;
  if (which === "readiness") {
    const band = readinessBand(s.readiness);
    title = "Trip Readiness";
    sub = `${band.label}${s.lifetimeSessions < 5 ? " · establishing baseline" : ""}`;
    // §7.1: Readiness is the OUTPUT — never steered directly
    role = "Will you be ready? This score is the output: you move it through Momentum and Retention, never directly.";
    drivers = [`Coverage ${s.coverage}`, `Retention ${s.retention}`, `Last practiced ${_recencyText()}`];
    if (s.pace && !s.pace.onTrack && s.pace.reachable && s.pace.addSessions > 0)
      diverge = { line: `At this pace you'll be ~${s.pace.projected}% ready. About ${s.pace.addSessions} more session${s.pace.addSessions === 1 ? "" : "s"}/week gets you to 90%.` };
    const dv = scoreDivergence(s);   // §7.3 — a divergence overrides the generic pace line
    if (dv && dv.kind === "cover") diverge = { line: `What you've learned is solid, but ${destL} needs more. ${dv.untouched} scenario categories still untouched.`, cta: { label: "Start the next lesson", fn: () => { closeSheet(); const n = firstOpenLesson(); n ? startLesson(n) : startReview(seenItems()); } } };
    else if (dv && dv.kind === "review") diverge = { line: `You're putting in the work, but ${dv.fading} earlier phrases are fading. Point the next session at review.`, cta: { label: "Review fading phrases", fn: () => { closeSheet(); startReview(fadingItems().filter(x => x.strength < 55).slice(0, 12).map(x => ITEM_INDEX[x.id]).filter(Boolean)); } } };
  } else if (which === "momentum") {
    title = "Momentum";
    role = "Are you doing the work? This is your only same-day lever: one session and it moves today.";
    drivers = [s.activeDays7 >= 5 ? `5 of 5 active days` : `${s.activeDays7} of 5 active days`, `${s.sessions7} sessions this week`];   /* over-target reads as met, never "6 of 5" (Tom) */
  } else {
    title = "Retention";
    role = "Is it sticking? Your lever: steer a session toward review instead of new content.";
    const fade = fadingItems().filter(x => x.strength < 60);
    drivers = fade.length ? [`${fade.length} phrase${fade.length === 1 ? "" : "s"} fading`] : ["Everything's holding strong"];
    if (fade.length) {
      const weak = fade.slice(0, 12).map(x => ITEM_INDEX[x.id]).filter(Boolean);
      cta = { label: `Review ${weak.length} fading phrase${weak.length === 1 ? "" : "s"}`, fn: () => { closeSheet(); startReview(weak); } };
    }
  }
  const wrap = el(`<div class="sheet-wrap">
    <div class="sheet-backdrop"></div>
    <div class="sheet">
      <div class="sheet-grab"></div>
      <div class="sheet-title">${title}</div>
      ${sub ? `<div class="sheet-sub">${sub}</div>` : ``}
      <div class="sheet-role">${role}</div>
      <div class="drivers">${drivers.map(x => `<div class="driver">${x}</div>`).join("")}</div>
      ${trendBlock(which)}
      ${diverge ? `<div class="sheet-diverge">${diverge.line}</div>` : ``}
    </div>
  </div>`);
  const theCta = (diverge && diverge.cta) || cta;
  if (theCta) {
    const b = el(`<button class="btn" style="margin-top:14px">${theCta.label}</button>`);
    b.addEventListener("click", theCta.fn);
    wrap.querySelector(".sheet").appendChild(b);
  }
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  wrap.querySelector(".sheet-backdrop").addEventListener("click", closeSheet);
}
function closeSheet() {
  const w = document.querySelector(".sheet-wrap");
  if (!w) return; w.classList.remove("show"); setTimeout(() => w.remove(), 260);
}

/* ============================== HOME ACTION REGION (§8b) ============================== */
function seenItems() { return (ALL_ITEMS || []).filter(it => exposuresOf(it) > 0); }
function firstOpenLesson() {
  const parkedToday = (typeof earOn === "function" && earOn() && state.parkedEar && state.parkedEar.day === dayKey()) ? state.parkedEar.id : null;   // a session saved for sound today: the tile moves on (Tom 9/26)
  let skipped = null;
  for (const st of (DECK ? DECK.stages : [])) for (const l of st.lessons)
    if (!l.bonus && !lessonDone(l.id)) { if (l.id === parkedToday) { skipped = l; continue; } return l; }
  return skipped;   // nothing else open: the saved one is the only door
}
// how many of a lesson's phrases are due/fading — powers the review-due badge on completed tiles
function lessonFadingCount(l) {
  const today = todayStr();
  return l.items.filter(it => {
    const s = state.learn && state.learn[it.id];
    if (!s || !s.exposures) return false;
    return s.due ? dueOf(s) <= today : itemStrength(s) < 55;
  }).length;
}
function itemsInCategory(cat) {
  const out = [];
  (DECK ? DECK.stages : []).forEach(st => st.lessons.forEach(l => {
    if (categoryOf(l.topic) === cat) l.items.forEach(it => { if (exposuresOf(it) > 0) out.push(it); });
  }));
  return out;
}

/* 8b.2 — hero action tile: evaluate the priority function, render the first matching state.
   Copy guardrail (§8b.1): recommends, never threatens; the only real deadline is the trip date. */
function heroState() {
  const p = state.profile || {};
  const days = p.tripDate ? Math.max(0, daysUntil(p.tripDate)) : null;
  const mistakes = mistakesPool(), due = dueForReview();
  const backlog = [...new Set([...mistakes, ...due])];
  const lastDays = _lastSessionDays();
  const next = (typeof parkedEarLesson === "function" && parkedEarLesson()) || firstOpenLesson();   // a session saved for sound comes back first, next new day (Tom 9/26)
  const dv = scoreDivergence();                        // §7.3: the divergence steers the recommendation, not just copy
  // THE REVIEW ROOM'S DOOR (staged "review-door"): a ready scene takes the tile when the tilt
  // says rehearsal outranks new material (it outranks the cram line too: the final weeks ARE
  // rehearsal); earlier in the countdown it waits in the Practice sheet
  // A PAUSED SESSION comes first, today only (STAGED resume, Tom 11/4)
  if (isStaged("resume") && state.paused) {
    if (state.paused.day === dayKey() && state.paused.n > 0) return { kind: "continue", title: `Continue: ${state.paused.title}`, sub: `${state.paused.idx} of ${state.paused.n} done. It picks up where you left off.`, run: () => resumeSession() };
    delete state.paused; save();                        // yesterday's pause is gone; a replay is always there
  }
  const scene = isStaged("review-door") ? sceneReady() : null;
  if (scene && (tiltShare() >= 0.5 || !next))
    return { kind: "review", scene, title: `Scene: ${scene.title} is ready`, sub: `${scene.beats.length} asks. Your phrases, in the room where you'll use them.`, run: () => startScene(scene) };
  // THE COUNTDOWN RETIRES AS A MODE (Tom 11/3, STAGED replay): inside 14 days the tile reads the learner as on any other day; the trip header
  // above it already counts the days. The old mode turned one due word into "Drill your essentials" for two weeks, over everything seen.
  if (!isStaged("replay") && days !== null && days <= 14)
    return { kind: "cram", title: `${days} day${days === 1 ? "" : "s"} out. Drill your essentials.`, pool: backlog.length ? backlog : seenItems(), run: () => startReview(backlog.length ? backlog : seenItems()) };
  // §7.3 quality problem: doing the work but earlier phrases decaying → steer today to review
  if (dv && dv.kind === "review") {
    const fad = fadingItems().filter(x => x.strength < 55).slice(0, 12).map(x => ITEM_INDEX[x.id]).filter(Boolean);
    if (fad.length) return { kind: "review", title: `${dv.fading} phrases are fading. Bring them back.`, sub: "Point today at review, not new content", pool: fad, run: () => startReview(fad) };
  }
  // ONE SET A DAY (Tom 11/4, STAGED replay): once today's set is done the tile moves on; Practice still serves another; a queue of thirty earns a second set
  const setDone = isStaged("replay") && state.reviewSetDay === todayStr() && backlog.length < 30;
  if (backlog.length >= 15 && !setDone) {
    const portion = Math.min(8, backlog.length);   // mirrors the depth composer's set size
    return { kind: "review", title: `Bring back today's ${portion}`, sub: `${backlog.length} in the queue. A set a day works it down.`, pool: backlog, run: () => startReview(backlog) };
  }
  if (lastDays !== null && lastDays >= 2 && backlog.length)
    return { kind: "momentum", title: "Momentum is dipping. Three minutes brings it back.", pool: backlog.slice(0, 8), run: () => startReview(backlog.slice(0, 8)) };
  if (next)   // §7.3 coverage problem: retention solid but too little covered → new content, said plainly
    return { kind: "lesson", lesson: next, title: `Start: ${next.title}`, sub: dv && dv.kind === "cover" ? `${destInfo(p.destination).label} needs more, ${dv.untouched} categories untouched` : next.topic, run: () => startLesson(next) };
  return { kind: "caught", title: "You're ahead. Up for a speed round?", run: () => startSpeedRound() };   // §7.6 pure fun, advances nothing
}
function heroTile(over) {   // over: a state handed in (Home between trips, after-trip.js); else the day's own
  const h = over || heroState();
  // §3.2 fade tile: a navy block with the session photo bleeding in from the right (the lesson's primer
  // photo double-duty; other actions get a warm destination default). Kicker replaces the old color-coding.
  const kicker = h.kicker != null ? h.kicker : ({ cram: "Countdown", review: "Review", momentum: "Keep it going", lesson: "Next session", caught: "You're ahead", continue: "Paused" }[h.kind] || "Next up");   // "" = no kicker (the between-trips tiles name themselves)
  const photo = (typeof introPhoto === "function") ? introPhoto(h.lesson || {}) : "";
  // THE TILE IS THE BUTTON (Tom 9/24, option A of four; STAGED "hero-start", replacing the pill): a pressed edge along the bottom
  // gives the card the depth of a key, a gold arrow circle sits bottom-right over the photo's fade, the verb stays in the title,
  // and the sub carries the session's line. The whole card sinks on press.
  const button = isStaged("hero-start");
  const sub = button && h.kind === "lesson" && h.lesson ? (h.lesson.line || `${h.lesson.topic}${h.lesson.items ? ` \u00b7 ${h.lesson.items.length} ${h.lesson.wordsSession ? "words" : "phrases"}` : ""}`) : h.sub;
  // "Best with sound" (Tom 9/26, mock T1): an ear session says so under its line; a parked one says it came back
  const ear = earOn() && h.kind === "lesson" && h.lesson && isEarLesson(h.lesson);
  const spk = h.kind === "lesson" && h.lesson && isSpeakLesson(h.lesson);
  const earPill = ear ? `<div class="ear-pill">${state.parkedEar && state.parkedEar.id === h.lesson.id ? "Saved for sound" : "Best with sound"}</div>` : spk ? `<div class="ear-pill">${state.parkedEar && state.parkedEar.id === h.lesson.id ? "Saved for speaking" : "Best said out loud"}</div>` : "";
  const t = el(`<button class="hero-tile hero-${h.kind}${button ? " as-button" : ""}">
    ${photo ? `<div class="hero-img" style="background-image:url('${photo}')" aria-hidden="true"></div>` : ""}
    <div class="hero-inner">
      ${!kicker ? "" : isStaged("tile-words") ? (h.plainPill ? `<div class="hero-k krow"><span class="hint-btn tile-pill">${kicker}</span></div>` : `<div class="hero-k krow"><span class="hint-btn tile-pill" role="button" tabindex="0" aria-expanded="false">${kicker}</span></div>`) : `<div class="hero-k">${kicker}</div>`}
      <div class="hero-title">${button ? h.title.replace(/^Start: /, "").replace(/ ([\u00b7·]) (Part) (\d)/, "\u00a0$1 $2\u00a0$3") : h.title}</div>
      ${sub ? `<div class="hero-sub">${button ? tidyBreaks(sub) : sub}</div>` : ""}
      ${earPill}
    </div>
    ${button ? `<div class="hero-strip" aria-hidden="true">${icon("caret-right", 22)}</div>` : ""}
  </button>`);
  t.addEventListener("click", () => enterWith(t, h.run));   // the bloom (staged): the tile lights up and the light carries you in
  // THE WORDS BEHIND THE TILE (Tom 10/21, STAGED "tile-words", mock F): the kicker is a gold pill, the Hint button's part; a tap opens the
  // hint's bubble with the words this tile would open on: the due set a review would pick, or the session's words. The bubble lives in
  // .home (the tile clips to its corners), placed under the pill; a tap anywhere else closes it. The card itself still starts.
  const pill = h.plainPill ? null : t.querySelector(".tile-pill");   // plainPill: a label only (the Where to next? tile); a tap on it is a tap on the tile
  if (pill) pill.addEventListener("click", e => {
    e.stopPropagation(); e.preventDefault();
    const home = t.closest(".home"); if (!home) return;
    const open = home.querySelector(".tile-pop");
    if (open) { open.remove(); pill.classList.remove("on"); pill.setAttribute("aria-expanded", "false"); return; }
    const items = h.kind === "lesson" && h.lesson ? (h.lesson.items || []) : (h.pool && typeof _practicePick === "function" ? _practicePick(h.pool).map(p => p.it) : []);
    if (!items.length && !(h.lesson && h.lesson.sentences)) return;
    const row = it => h.lesson && h.lesson.sounds ? `<span class="pl-row"><b>${typeof goldHtml === "function" ? goldHtml(it.es, it.gold) : it.es}</b><i>${it.say || ""}</i></span>` : `<span class="pl-row"><b>${it.es}</b><i>${it.en}</i></span>`;
    const pop = (h.kind === "lesson" && h.lesson && h.lesson.sentences)   // a sentence session: the gist, not the list (Tom 10/25)
      ? el(`<div class="hint-pop pop-list tile-pop">${button ? "" : `<div class="pl-about">${h.lesson.line || ""}</div>`}${(h.lesson.examples || []).length ? `<div class="peek-ex"><span class="ex-label">Examples</span>${h.lesson.examples.join(" \u00b7 ")}</div>` : ""}</div>`)
      : el(`<div class="hint-pop pop-list tile-pop">${items.map(row).join("")}</div>`);
    home.appendChild(pop);
    const hr = home.getBoundingClientRect(), pr = pill.getBoundingClientRect();
    pop.style.top = (pr.bottom - hr.top + 14) + "px"; pop.style.left = (pr.left - hr.left) + "px";
    // the bubble never runs under the tab bar: it stops 12px above it and scrolls inside (Tom 11/4; a long list of sentences)
    const tb = document.getElementById("tabbar"), tbTop = tb ? tb.getBoundingClientRect().top : innerHeight, popTop = pop.getBoundingClientRect().top;
    let maxH = Math.max(140, Math.floor(tbTop - popTop - 12));
    // THE SCROLL HINT (Tom 11/4, option D): when the list overflows, the bubble's bottom fades and its height is set so a row is cut mid-way
    const r0 = pop.querySelector(".pl-row");
    if (r0 && pop.scrollHeight > maxH) {
      const rh = r0.getBoundingClientRect().height || 28, padTop = parseFloat(getComputedStyle(pop).paddingTop) || 0;
      let cut = padTop + Math.floor((maxH - padTop) / rh) * rh - rh / 2;   // the last visible row ends half-way
      if (cut < 140) cut = padTop + rh * 2.5;
      maxH = Math.min(maxH, Math.round(cut));
      pop.classList.add("overflowing");
      const atEnd = () => pop.classList.toggle("at-end", pop.scrollTop + pop.clientHeight >= pop.scrollHeight - 2);   // the fade lifts at the end of the scroll (Tom 11/5)
      pop.addEventListener("scroll", atEnd, { passive: true }); pop._atEnd = atEnd;
    }
    pop.style.maxHeight = maxH + "px"; pop.style.overflowY = "auto"; pop.style.webkitOverflowScrolling = "touch";
    if (pop._atEnd) pop._atEnd();   // judged once the height is capped, not before
    pill.classList.add("on"); pill.setAttribute("aria-expanded", "true");
    const close = ev => { if (pop.contains(ev.target) || pill.contains(ev.target)) return; pop.remove(); pill.classList.remove("on"); pill.setAttribute("aria-expanded", "false"); document.removeEventListener("pointerdown", close, true); };
    setTimeout(() => document.addEventListener("pointerdown", close, true), 0);
  });
  return t;
}

/* HOME ON THE TRIP: THE DAILY PICK (SHIPPED v715, switch "daily-pick"; chat's ruling 12/11 §4, Tom's idea, piece 3 of 4). On the trip the action tile
   asks one question: which places do you want sharp today. One to three of the six places, then a short review built from them, weakest
   lines first (the depth drill's own set, the same one By place serves). A place not started is not offered. One pick a day: the pick is
   spent once a session has been finished after it was started, and the tile goes back to the plan's own; a pick that was left keeps the
   tile, with its places still marked. Learn and Review are untouched.
   The places sit on the tile itself (Tom's pick 12/13, "i like the on the tile", over a sheet behind the tile; the sheet is deleted).
   The words are chat's. */
const PICK_WORDS = { title: "Pick what you want sharp today", sub: "One to three places. About four minutes.", start: "Start" };
const PICK_MAX = 3;
function pickPlaces() { return (typeof STATS_PLACES !== "undefined" ? STATS_PLACES : []).map(pl => ({ pl, met: statsPlace(pl).met.map(m => m.it) })).filter(x => x.met.length); }
function pickState() {
  const p = state.profile, k = p && p.pick && p.pick.day === todayStr() ? p.pick : null;
  if (!k) return { done: false, keys: [] };
  return { done: (state.sessions || []).some(s => (s.at || "") > k.at), keys: k.keys || [] };
}
function dailyPickOn() { return isStaged("daily-pick") && typeof onTrip === "function" && onTrip() && !pickState().done && pickPlaces().length > 0; }
function pickStart(keys) {
  const ps = pickPlaces().filter(x => keys.includes(x.pl.key)); if (!ps.length) return;
  const seen = new Set(), items = [];
  ps.forEach(x => x.met.forEach(it => { if (!seen.has(it.id)) { seen.add(it.id); items.push(it); } }));
  if (state.profile && !(typeof tripSim === "function" && tripSim())) { state.profile.pick = { day: todayStr(), at: new Date().toISOString(), keys: ps.map(x => x.pl.key) }; save(); }   // a Test Lab look marks nothing
  const inOrder = keys.map(k => ps.find(x => x.pl.key === k)).filter(Boolean);   // the visit takes the places in the order picked (chat 12/29)
  startReview(items, { label: ps.map(x => x.pl.name).join(", "), shape: "place", groups: inOrder.map(x => x.met) });
}
// the places as toggles: up to three; with three on, the rest wait. onChange gets the keys picked.
function _pickToggles(cls, onChange) {
  const picked = new Set(pickState().keys), box = el(`<div class="${cls}" role="group" aria-label="${PICK_WORDS.title}"></div>`);
  const sync = () => {
    box.querySelectorAll("button").forEach(b => { const on = picked.has(b.dataset.k); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); b.classList.toggle("wait", !on && picked.size >= PICK_MAX); });
    onChange([...picked]);
  };
  pickPlaces().forEach(x => {
    const b = el(`<button type="button" data-k="${x.pl.key}">${x.pl.name}</button>`);
    b.addEventListener("click", e => { e.stopPropagation(); if (picked.has(x.pl.key)) picked.delete(x.pl.key); else if (picked.size < PICK_MAX) picked.add(x.pl.key); sync(); });
    box.appendChild(b);
  });
  setTimeout(sync, 0);
  return box;
}
/* THE TILE'S SIZE (Tom 12/13: "the tile may be too big"; of three he picked "the middle"): both lines of words, places 34 tall, and
   Start is the arrow strip the normal tile carries, dim until a place is picked. 165 tall beside the normal tile's 135. The first build
   (233, a gold Start button under the places) and the one at the normal tile's height (no second line) are deleted. */
function dailyPickTile() {
  const photo = (typeof introPhoto === "function") ? introPhoto({}) : "";
  const t = el(`<div class="hero-tile as-button hero-pick">
    ${photo ? `<div class="hero-img" style="background-image:url('${photo}')" aria-hidden="true"></div>` : ""}
    <div class="hero-inner"><div class="hero-title">${PICK_WORDS.title}</div><div class="hero-sub">${PICK_WORDS.sub}</div></div></div>`);
  const go = el(`<button type="button" class="hero-strip pick-go-strip" aria-label="${PICK_WORDS.start}" disabled>${icon("caret-right", 22)}</button>`);
  let keys = [];
  t.querySelector(".hero-inner").appendChild(_pickToggles("pick-chips", k => { keys = k; go.disabled = !k.length; }));
  t.appendChild(go);
  go.addEventListener("click", () => { if (keys.length) enterWith(t, () => pickStart(keys)); });
  return t;
}

/* §3.2.4 — quiet Practice chooser (replaces the Due/Mistakes tiles §3.3 kills). One secondary
   button → a sheet with Recommended / By scenario / Weakest phrases. */
// action-stack escalation thresholds (design/home-action-stack.html; all [tune])
const PRACTICE_BADGE_DUE = 3;    // [tune] due count where the quiet row gains its gold badge
const PRACTICE_URGENT_DUE = 12;  // [tune] due count where the row wears urgency outright
const PRACTICE_URGENT_SAG = 6;   // [tune] lower urgency bar when Retention sagged today
function practiceButton(o) {   // o.count === false: the row with no count (Home at rest between trips asks for nothing)
  // §3.2 bordered-row pattern (design/home-action-stack.html): the row is a MENU and never
  // swaps contents with the tile (grammar rule); prominence escalates IN PLACE with the
  // due queue — quiet → count badge → urgent field (+ one-time arrival breath).
  const due = dueForReview().length;
  const fading = (typeof fadingItems === "function") ? fadingItems().filter(f => f.strength < RETENTION_FADE).length : 0;
  const sag = _todayDelta("retention") < 0;
  // ONE VOICE (Tom 10/3): the tile is the app's recommendation, this button is the learner's own door. The tile already turns to review
  // when the queue is big, so the button never wears the urgent dress (outline, breath, "fading"); it keeps the count as information.
  // The thresholds stay for the record; the artifact's urgent state is on the ledger for chat.
  const urgent = false && (due >= PRACTICE_URGENT_DUE || (sag && due >= PRACTICE_URGENT_SAG));
  const badge = !(o && o.count === false) && (urgent || due >= PRACTICE_BADGE_DUE);
  // artifact copy: the due badge counts the queue ("8 due"); the urgent badge names the
  // urgency ("12 fading") — falls back to the due count if nothing is technically fading
  // THE COUNT STOPS AT 20+ (STAGED due-plus, Tom 12/15: "i dont think showing 100 words due is an ideal experience ... im leaning to 20+ ...
  // we dont have to adjust the learning engine for just a comms issue"). Past twenty the badge reads "20+ due"; the queue itself, what a
  // review picks and every date are untouched.
  const dueText = due > 20 && isStaged("due-plus") ? "20+ due" : due + " due";
  const badgeText = urgent && fading > 0 ? fading + " fading" : dueText;
  const b = el(`<button class="practice${urgent ? " urgent" : ""}${isStaged("hero-start") ? " as-button" : ""}" role="button">
    <span class="ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg></span>
    <span class="lbl">Review</span>
    ${badge ? `<span class="pbadge">${badgeText}</span>` : ""}
    <span class="chev"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></span>
  </button>`);
  // arrival breath: fires only when the threshold is NEWLY crossed (urgency announces
  // itself once, never loops); the crossing is persisted so re-renders stay still
  const prom = urgent ? "urgent" : badge ? "badge" : "quiet";
  if (urgent && state.practiceProm !== "urgent") b.classList.add("arrive");
  if (state.practiceProm !== prom) { state.practiceProm = prom; save(); }
  b.addEventListener("click", practiceChooser);
  return b;
}
/* DEPTH RULING 3 (2026-08-05): Recommended and Weakest phrases MERGE. The lesson-slice vs
   item-slice of nearly the same content was the confusion (Tom's catch); the smart default
   IS the engine's pick, with one line saying what it picked and why. Three doors:
   Practice (smart default) / By scenario / The machine shop. */
/* HOME'S REVIEW SHEET, RE-CUT (Tom 12/28, STAGED "review-sheet"): "we should look at the design of the review button on homepage after its
   clicked. It still shows machine shop which is outdated. If we click by place it should be similar to the places tab visuals now. i think
   we need a back button ... Instead of machine shop do we want to make a way to review just the asks in different forms? under recommended
   should it be one option or multiple kinds recommended. Lets think through that".
   WHAT IT IS: one sheet, three views drawn inside it (so going in and back never slides the sheet away): the doors; By place; By ask.
   - RECOMMENDED STAYS ONE. The tile is the app's voice and this button is the learner's own door (Tom 10/3); a recommendation that is a
     list is a menu. Its one line says what today's pick is (lines that are fading, or a scene when one is ready).
   - BY PLACE wears Learn's place tiles (icon, name, "N of M met, K to review") and the dietary row. A tap reviews what is met there.
   - BY ASK is new: the eight asks of The asks sessions, each reviewing the sentences met on it, at any place (every sentence carries its
     ask as `frame`). Met lines only, so it stays inside the 12/28 rule. This is "the asks in different forms" with nothing new to build.
   - THE MACHINE SHOP ROW IS GONE: the pack holds no machine (machineShopLessons() is empty for every learner), so the row was dead.
   The words are Code's drafts (ledger). */
function reviewAsks() {
  const key = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
  const asks = (DECK ? DECK.stages : []).flatMap(st => st.lessons).filter(l => l.asks).flatMap(l => l.items || []);
  return asks.map(a => { const k = key(a.es), sents = (ALL_ITEMS || []).filter(it => it.sentence && key(it.frame) === k);
    return { es: a.es, en: a.en, total: sents.length, met: sents.filter(it => { const st = learnPeek(it); return st && st.exposures >= 1; }) }; });
}
function reviewSheet(view) {
  let wrap = document.querySelector(".sheet-wrap.rv-wrap");
  if (!wrap) {
    document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
    wrap = el(`<div class="sheet-wrap rv-wrap"><div class="sheet-backdrop"></div><div class="sheet rv-sheet"></div></div>`);
    document.body.appendChild(wrap);
    wrap.querySelector(".sheet-backdrop").addEventListener("click", closeSheet);
    requestAnimationFrame(() => wrap.classList.add("show")); setTimeout(() => wrap.classList.add("show"), 60);
  }
  const sheet = wrap.querySelector(".sheet"); sheet.innerHTML = `<div class="sheet-grab"></div>`; sheet.scrollTop = 0;
  const start = (b, run) => { if (isStaged("enter-bloom")) enterWith(b, () => { closeSheet(); run(); }); else { closeSheet(); run(); } };
  const head = title => { const h = el(`<div class="sheet-title rv-head"><button class="rv-back" aria-label="Back to Review">${icon("caret-left", 22)}</button><span></span></div>`); h.lastElementChild.textContent = title; h.firstElementChild.addEventListener("click", () => reviewSheet()); sheet.appendChild(h); };
  const dueIds = new Set((typeof dueForReview === "function" ? dueForReview() : []).map(i => i.id));
  const tile = (mark, name, line, met, label, cls, shape) => {
    const t = el(`<div class="topic place-tile${cls ? " " + cls : ""}" role="button"${met.length ? "" : ` aria-disabled="true"`}>${mark ? `<span class="place-ic">${icon(mark, 24)}</span>` : ""}<div class="tmain"><div class="tname"></div><div class="tsub"></div></div><span class="chev">${icon("caret-right", 15)}</span></div>`);
    t.querySelector(".tname").textContent = name; t.querySelector(".tsub").textContent = line;
    if (met.length) t.addEventListener("click", () => start(t, () => startReview(met, { label, shape })));
    sheet.appendChild(t);
  };
  if (view === "place") {
    head("By place");
    (typeof STATS_PLACES !== "undefined" ? STATS_PLACES : []).forEach(pl => {
      const st = statsPlace(pl), met = (st.met || []).map(m => m.it), dueN = met.filter(it => dueIds.has(it.id)).length;
      tile(pl.icon, pl.name, st.known ? "Marked Known" : !met.length ? "Not started" : `${st.metN} of ${st.total} met${dueN ? ` \u00b7 ${dueN} to review` : ""}`, st.known ? [] : met, pl.name, null, "place");
    });
    const diet = (ALL_ITEMS || []).filter(it => it.diet && !it.card);
    if (diet.length) { const met = diet.filter(it => { const s = learnPeek(it); return s && s.exposures >= 1; }); tile("loaf", "Your dietary lines", met.length ? `${met.length} of ${diet.length} met` : "None met yet", met, "Your dietary lines"); }
    return;
  }
  if (view === "ask") {
    head("By ask");
    const min = isStaged("review-shapes") && typeof ASK_MIN !== "undefined" ? ASK_MIN : 1;   // a drill runs from three met lines; under that the tile shows its count and does not start (chat 12/29)
    reviewAsks().forEach(a => tile(null, a.es, a.met.length ? `${a.en} \u00b7 ${a.met.length} of ${a.total} met` : `${a.en} \u00b7 not met yet`, a.met.length >= min ? a.met : [], a.es, "ask-tile", "ask"));
    return;
  }
  // the doors
  sheet.appendChild(el(`<div class="sheet-title">Review</div>`));
  const opts = el(`<div class="practice-opts learn-rows"></div>`); sheet.appendChild(opts);
  const row = (title, sub, words) => { const b = el(`<div class="lesson sheet-row${words ? " has-peek" : ""}" role="button"><span class="caret-new">${icon("caret-right", 13)}</span><div class="lmain"><div class="lname-row"><span class="lname"></span></div><div class="lmeta"></div></div>${words ? `<span class="pk-zone" aria-label="See the words due">${icon("caret-right", 15)}</span>` : ""}</div>`); b.querySelector(".lname").textContent = title; b.querySelector(".lmeta").textContent = sub; return b; };
  const picked = (typeof _practicePick === "function") ? _practicePick(null) : [], line = (typeof practicePickLine === "function") ? practicePickLine(picked) : null;
  const sc = isStaged("review-door") ? sceneReady() : null, can = picked.length || sc, words = (picked.length && !sc) ? picked.map(p => p.it) : null;
  const rec = row("Recommended", sc ? `Scene: ${sc.title} \u00b7 ${sc.beats.length} asks` : (line || "Finish a lesson first"), words);
  if (!can) rec.classList.add("locked"); else rec.addEventListener("click", () => start(rec, () => startReview()));
  const zone = rec.querySelector(".pk-zone");
  if (zone) zone.addEventListener("click", e => {
    e.stopPropagation();
    const open = rec.nextElementSibling && rec.nextElementSibling.classList.contains("lesson-peek") ? rec.nextElementSibling : null;
    if (open) { open.remove(); rec.classList.remove("open"); return; }
    rec.classList.add("open");
    rec.after(el(`<div class="lesson-peek show"><div class="cue-label peek-label">The words due</div><div class="peek-list">${words.map(it => `<div class="peek-item"><span class="es">${it.es}</span><span class="en">${it.en}</span></div>`).join("")}</div></div>`));
  });
  opts.appendChild(rec);
  { const k = el(`<div class="pl-k pf-k"></div>`); k.textContent = "Or choose"; opts.appendChild(k); }
  const asks = reviewAsks();
  const byPlace = row("By place", "Counter, Table, Street, Shop, Help, Paying"); byPlace.addEventListener("click", () => reviewSheet("place")); opts.appendChild(byPlace);
  const byAsk = row("By ask", asks.length ? `${asks.slice(0, 2).map(a => a.es).join(", ")} and ${asks.length - 2} more` : "The asks come in chapter 2"); if (asks.length) byAsk.addEventListener("click", () => reviewSheet("ask")); else byAsk.classList.add("locked"); opts.appendChild(byAsk);
}
function practiceChooser() {
  if (isStaged("review-sheet")) return reviewSheet();
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div>
    <div class="sheet"><div class="sheet-grab"></div><div class="sheet-title">Review</div>
      <div class="practice-opts"></div></div></div>`);
  const opts = wrap.querySelector(".practice-opts");
  const rows = isStaged("sheet-rows");   // Tom 10/22: the sheet's doors in the Learn tab's row form; Recommended wears the down caret when a review is picked, opening the words due
  if (rows) opts.classList.add("learn-rows");
  const add = (title, sub, run, disabled, starts, words) => {
    const b = rows
      ? el(`<div class="lesson sheet-row${disabled ? " locked" : ""}${words ? " has-peek" : ""}" role="button"><span class="caret-new">${icon("caret-right", 13)}</span><div class="lmain"><div class="lname-row"><span class="lname">${title}</span></div><div class="lmeta">${sub}</div></div>${words ? `<span class="pk-zone" aria-label="See the words due">${icon("caret-right", 15)}</span>` : ""}</div>`)
      : el(`<button class="practice-opt" ${disabled ? "disabled" : ""}><div class="po-t">${title}</div><div class="po-s">${sub}</div></button>`);
    const zone = b.querySelector(".pk-zone");
    if (zone) zone.addEventListener("click", e => {
      e.stopPropagation();
      const open = b.nextElementSibling && b.nextElementSibling.classList.contains("lesson-peek") ? b.nextElementSibling : null;
      if (open) { open.remove(); b.classList.remove("open"); return; }
      b.classList.add("open");
      b.after(el(`<div class="lesson-peek show"><div class="cue-label peek-label">The words due</div><div class="peek-list">${words.map(it => `<div class="peek-item"><span class="es">${it.es}</span><span class="en">${it.en}</span></div>`).join("")}</div></div>`));
    });
    // the light only on the tap that takes you INTO a session; a tap that opens another chooser is just a tap (Tom 9/22)
    if (!disabled) b.addEventListener("click", () => { if (starts && isStaged("enter-bloom")) { enterWith(b, () => { closeSheet(); run(); }); } else { closeSheet(); run(); } });
    opts.appendChild(b);
  };
  const picked = (typeof _practicePick === "function") ? _practicePick(null) : [];
  const line = (typeof practicePickLine === "function") ? practicePickLine(picked) : null;
  const sc = isStaged("review-door") ? sceneReady() : null;   // staged: the door names the scene it will serve
  add("Recommended", sc ? `Scene: ${sc.title} \u00b7 ${sc.beats.length} asks` : (line || "Finish a lesson first"), () => startReview(), !picked.length && !sc, true, (picked.length && !sc) ? picked.map(p => p.it) : null);
  if (isStaged("review-places")) add("By place", "Counter, Table, Street, Shop, Help, Paying", placeChooser);   // Tom 11/4: the six places as review doors
  if (!isStaged("review-places")) add("By scenario", "Pick a category and drill it hard", scenarioChooser);   // retires with By place (chat 11/5): the rooms' last trace
  const shops = machineShopLessons();
  add("The machine shop", shops.length ? "Drill one machine start to finish" : "Meet a machine first", machineShopChooser, !shops.length);
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  wrap.querySelector(".sheet-backdrop").addEventListener("click", closeSheet);
}
/* THE MACHINE SHOP door: machine lessons you have met, one per row; picking one runs the
   full drill (conveyor lap + all welds + 3 exchanges) via startMachineShop. */
function machineShopLessons() {
  const out = [];
  (DECK ? DECK.stages : []).forEach(st => st.lessons.forEach(l => {
    (l.machines || (l.frame ? [l] : [])).forEach(ml => {                 // rooms hold their machines
      if ((ml.items || []).some(it => exposuresOf(it) >= 1)) out.push(ml);
    });
  }));
  return out;
}
function machineShopChooser() {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const shops = machineShopLessons();
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div>
    <div class="sheet"><div class="sheet-grab"></div><div class="sheet-title">The machine shop</div>
      <div class="practice-opts"></div></div></div>`);
  const opts = wrap.querySelector(".practice-opts");
  shops.forEach(l => {
    const learned = (l.items || []).filter(it => exposuresOf(it) >= 1);
    const avg = learned.length ? Math.round(learned.reduce((a, it) => a + itemStrength(state.learn[it.id] || {}), 0) / learned.length) : 0;
    const b = el(`<button class="practice-opt"><div class="po-t">${l.frame}</div><div class="po-s">${l.title} · ${avg}% strong</div></button>`);
    b.addEventListener("click", () => enterWith(b, () => { closeSheet(); startMachineShop(l); }));
    opts.appendChild(b);
  });
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  wrap.querySelector(".sheet-backdrop").addEventListener("click", closeSheet);
}
/* THE PLACES as review doors (STAGED review-places, Tom 11/4): one row per place you have met, its Stats score beside it; a tap reviews
   the place's words and sentences, weakest first (the depth drill's own set size). A place not met yet waits, dim. */
function placeChooser() {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div>
    <div class="sheet"><div class="sheet-grab"></div><div class="sheet-title">By place</div>
      <div class="practice-opts"></div></div></div>`);
  const opts = wrap.querySelector(".practice-opts");
  (typeof STATS_PLACES !== "undefined" ? STATS_PLACES : []).forEach(pl => {
    const st = statsPlace(pl), met = st.met.map(m => m.it);
    const sub = st.notYet ? "Not yet" : st.known ? "Known" : `${st.score} out of 100 \u00b7 ${met.length} words and sentences`;
    const b = el(`<button class="practice-opt" ${st.notYet || !met.length ? "disabled" : ""}><div class="po-t">${pl.name}</div><div class="po-s">${sub}</div></button>`);
    if (!st.notYet && met.length) b.addEventListener("click", () => enterWith(b, () => { closeSheet(); startReview(met, { label: pl.name }); }));
    opts.appendChild(b);
  });
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  wrap.querySelector(".sheet-backdrop").addEventListener("click", closeSheet);
}
function scenarioChooser() {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const cats = (typeof coverageCats === "function") ? coverageCats() : {};
  const keys = Object.keys(cats).filter(c => cats[c].seen > 0);
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div>
    <div class="sheet"><div class="sheet-grab"></div><div class="sheet-title">By scenario</div>
      <div class="practice-opts"></div></div></div>`);
  const opts = wrap.querySelector(".practice-opts");
  keys.forEach(c => {
    const strong = Math.round((cats[c].credit / cats[c].total) * 100);
    const b = el(`<button class="practice-opt"><div class="po-t">${c}</div><div class="po-s">${strong}% strong</div></button>`);
    b.addEventListener("click", () => { const its = itemsInCategory(c); if (!its.length) return closeSheet(); enterWith(b, () => { closeSheet(); startReview(its); }); });
    opts.appendChild(b);
  });
  if (!keys.length) opts.appendChild(el(`<p class="onb-dim">Finish a lesson first.</p>`));
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  wrap.querySelector(".sheet-backdrop").addEventListener("click", closeSheet);
}
/* §3.2.5 — one line of divergence narration, only when §7.3 has something to say (else null) */
function divergenceLine() {
  const dv = (typeof scoreDivergence === "function") ? scoreDivergence() : null;
  if (!dv) return null;
  const destL = destInfo((state.profile || {}).destination).label;
  const txt = dv.kind === "review"
    ? `You're putting in the work, but ${dv.fading} earlier phrases are fading. Point today at review.`
    : `What you've learned is solid. ${destL} needs more, ${dv.untouched} categories still untouched.`;
  return el(`<div class="home-diverge">${txt}</div>`);
}

/* §3.2 insight line: a gold spark + one short "how far you've come" delta (green num). Only the
   encouraging case — a positive 2-week Readiness move; silence otherwise (never a negative nudge). */
function insightLine() {
  const tr = (typeof scoreTrend === "function") ? scoreTrend("readiness", 7) : null;   /* [tune] one week (backlog 7/26-7) */
  // no trend yet: the promise line is for genuinely NEW users only (Tom's pick 2026-07-29, chat's #2).
  // A veteran with a sparse week (no 2 points in-window) stays silent - telling them insights
  // "arrive after a week" read as a broken dial (Tom, 2026-08-02).
  if (!tr) {
    const newUser = (state.scoreHistory || []).length < 2 && ((state.scoresCache || {}).lifetimeSessions || 0) < 8;
    return newUser ? el(`<div class="whisper"><span>Insights arrive after a week of practice.</span></div>`) : null;
  }
  if (tr.delta <= 0) return null;          // flat or falling week for an established user: silent, never scolding
  return el(`<div class="whisper"><span class="spark"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg></span><span>Your last week moved Readiness <span class="num">+${tr.delta}</span></span></div>`);
}

/* §3.2 destination presence: a quiet line with the destination's LOCAL time (tz math, free).
   Temperature is optional until the cached weather fetch lands (§3.2) — omitted for now, not faked. */
function presenceLine() {
  const di = destInfo((state.profile || {}).destination);
  if (!di || !di.tz) return null;
  let t;
  try { t = new Intl.DateTimeFormat("en-US", { timeZone: di.tz, hour: "numeric", minute: "2-digit" }).format(new Date()).replace(" ", "").toLowerCase(); }
  catch (e) { return null; }
  return el(`<div class="presence on"><span class="dot"></span><span>${t} in ${di.label}</span></div>`);
}
