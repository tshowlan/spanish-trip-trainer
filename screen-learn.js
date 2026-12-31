/* ============================== LEARN (content library) ==============================
   Scores spec §3.1: the content library, relocated off Home. Scenario-category coverage
   at the top, then the lesson map (Survival/Comfort/Fluent). Per-lesson three-star ratings
   are replaced by a strength ring that decays and restores like everything else (§3.3). */

// mean current strength across a lesson's seen phrases; null = not started yet
function lessonStrength(l) {
  const ss = (l.items || []).filter(it => !it.card).map(it => { const s = state.learn && state.learn[it.id]; return (s && s.exposures >= 1) ? itemStrength(s) : null; }).filter(x => x != null);
  return ss.length ? Math.round(ss.reduce((a, b) => a + b, 0) / ss.length) : null;
}
// compact strength ring (native vocabulary for "how solid is this", replaces arcade stars)
function strengthRing(pct) {
  const r = 15, C = 2 * Math.PI * r, off = C * (1 - Math.max(0, Math.min(100, pct)) / 100);
  const band = pct >= 80 ? "band-top" : pct >= 55 ? "band-good" : pct >= 30 ? "band-mid" : "band-low";
  return `<svg class="ls-ring ${band}" viewBox="0 0 36 36" width="30" height="30" aria-hidden="true">
    <circle class="ls-bg" cx="18" cy="18" r="${r}"/>
    <circle class="ls-fg" cx="18" cy="18" r="${r}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 18 18)"/>
  </svg>`;
}


/* §3.1 Learn = three views (design/learn-tab.html, decisions 2026-07-18):
   Journey (chaptered spine) | Topics (coverage AS the drill entry) | Phrases (reference). */
let _learnView = "journey";

// one-line narrative beat for a lesson row, sourced from primer data (first sentence of the scene)
function _lessonBeat(l) {
  if (l.line) return l.line;                                        // the session's one line (chat 9/24): row and door, every time
  if (l.beat) return l.beat;
  const sc = l.primer && l.primer.scene;
  if (!sc) return "";
  const first = (sc.split(". ")[0] || sc).trim();
  const s = /[.!?]$/.test(first) ? first : first + ".";
  return s.length > 74 ? s.slice(0, 71).trim() + "…" : s;
}
// pattern machines read by their NAME (frame-shaped title) — no glyph (decisions 2026-07-18)
function _isMachine(l) { return !!l.machine; }

/* THE PEEK (Tom 9/21, STAGED "learn-peek"): tapping a lesson opens a drawer with what it holds, so a title never has to say
   everything. One drawer open at a time; the drawer's button starts the lesson (a finished one goes through its return door). */
const _capFrame = f => (f || "").replace(/[a-zñáéíóú]/i, c => c.toUpperCase());   // the first LETTER, past any ¿
function _togglePeek(row, l) {
  const open = row.classList.contains("open");
  document.querySelectorAll(".lesson-peek").forEach(n => n.remove());
  document.querySelectorAll(".lesson.open").forEach(n => n.classList.remove("open"));
  if (open) return;
  row.classList.add("open");
  const line = it => l.sounds ? `<div class="peek-item"><span class="es">${goldHtml(it.es, it.gold)}</span><span class="en">${it.say}</span></div>`   // a sounds session previews the sound, not the meaning (Tom 10/6)
    : `<div class="peek-item"><span class="es">${it.es}</span><span class="en">${it.en}</span></div>`;
  const groups = l.machines
    ? l.machines.map(m => `<div class="peek-frame">${_capFrame(m.frame)}</div>${(m.items || []).map(line).join("")}`).join("")
    : (l.machine && l.frame ? `<div class="peek-frame">${_capFrame(l.frame)}</div>` : "") + (l.items || []).map(line).join("");
  // drawer option 1 (Tom 9/24): two labels in the whisper face, ABOUT THIS SESSION over the line (plain, not italic), THE WORDS over the list
  // a sentence session's drawer is the gist, not the list (Tom 10/25, mock C1): the summary line and four example words
  const peek = l.sentences
    ? el(`<div class="lesson-peek"><div class="cue-label peek-label">About this session</div><div class="peek-line">${tidyBreaks(l.line || "")}</div>${(l.examples || []).length ? `<div class="peek-ex"><span class="ex-label">Examples</span>${l.examples.join(" \u00b7 ")}</div>` : ""}</div>`)
    : el(`<div class="lesson-peek">${l.line ? `<div class="cue-label peek-label">About this session</div><div class="peek-line">${tidyBreaks(l.line)}</div>` : ""}<div class="cue-label peek-label">${l.sounds ? "The sounds" : "The words"}</div><div class="peek-list">${groups}</div></div>`);   // no button: the row itself starts the lesson (option A, Tom 9/21)
  // THE CARDS' HOME (chat 11/6, Tom's pick C of the mocks, STAGED "cards-sheet"): the drawer ends in one row, Read the cards, which opens
  // a read-only sheet of the session's cards. The cards are a thing you read; the session is for doing. A Known row's drawer has it too.
  if (isStaged("cards-sheet") && _sessionCards(l).length) {
    const foot = el(`<button class="peek-foot">Read the cards ${icon("caret-right", 13)}</button>`);
    foot.addEventListener("click", e => { e.stopPropagation(); openCardsSheet(l); });
    peek.appendChild(foot);
  }
  row.after(peek);
  requestAnimationFrame(() => {
    peek.classList.add("show");
    // keep the ROW in sight under the top bar, and bring as much of the drawer above the tab bar as fits
    const rb = row.getBoundingClientRect(), pb = peek.getBoundingClientRect(), TOP = 72, BOTTOM = window.innerHeight - 110;
    let dy = 0;
    if (rb.top < TOP) dy = rb.top - TOP;
    else if (pb.bottom > BOTTOM) dy = Math.min(pb.bottom - BOTTOM, rb.top - TOP);
    if (dy) try { window.scrollBy({ top: dy, behavior: "smooth" }); } catch (_) { window.scrollBy(0, dy); }
  });
}
// the session's cards: a word session's cards are its words; a sentence session's are its frame cards (sentences are not cards, chat 11/6);
// a sounds session has none here (its sounds are not read this way)
function _sessionCards(l) {
  if (l.sounds) return isStaged("sounds-cards") ? (l.items || []) : [];   // 12/29: the nine sounds are cards too (chat §7); until then the session had no sheet
  const items = (l.items || []).concat((l.machines || []).flatMap(m => m.items || []));
  return l.sentences ? items.filter(it => it.card) : items;
}
// the sheet: title the session's name, one line, then each card in the present card's own dress, smaller: the Spanish headword, its gloss,
// the context line with its English under it, the Good to know note where the card had one. A tap on the Spanish says it. No strength, no buttons.
function openCardsSheet(l) {
  const known = !!(state.lessons[l.id] && state.lessons[l.id].known);
  const esc = s => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  // the intro card's own colour (Tom 11/6): its gold label on top (Word, Phrase, Sign: the present card's reading, without NEW) and the
  // headword in the gold box the new piece wears; the Good to know label in full text colour, as on the card
  const kind = it => cardKind(it, l);   // the intro card's reading (lesson.js), the Spanish side deciding (Tom 11/6)
  const card = it => `<div class="cs-card">
      <div class="cs-es" data-es="${esc(it.es)}">${esc(it.es)}</div>
      <div class="cs-en">${esc(it.en)}</div>
      ${it.contextEs ? `<div class="cs-ctx"><span class="es" data-es="${esc(it.contextEs)}">${esc(it.contextEs)}</span>${it.contextEn ? `<span class="en">${esc(it.contextEn)}</span>` : ""}</div>` : ""}
      ${it.note ? `<div class="cue-label note-label cs-label">Good to know</div><div class="cs-note">${esc(it.note)}</div>` : ""}
    </div>`;
  // the label once per kind (Tom 11/6, pick E of the mocks): the words together, then the phrases, then the signs; the pack's order inside each
  const groups = () => {
    const all = _sessionCards(l), order = ["Word", "Phrase", "Sign"], plural = { Word: "Words", Phrase: "Phrases", Sign: "Signs" };
    return order.map(k => { const list = all.filter(it => kind(it) === k); return list.length ? `<div class="present-label cs-sec">${plural[k]}</div>${list.map(card).join("")}` : ""; }).join("");
  };
  /* THE SOUNDS' CARDS (chat 12/29 §7, STAGED "sounds-cards"; Tom 12/28, when the nine left the Phrases list: "Should that live somewhere
     else? or should we have a more elaborate pronunciation section too"). Chat: no new section, the reference is this session's own
     sheet, "nine sounds, each with its example word and a speaker". The session had no sheet (_sessionCards returned nothing for it), so
     this is it: the sound's letters, the example word with its letter in gold beside a speaker, how it is said, its meaning, the rule,
     and the two more words the session uses, each tappable. Everything is the pack's own; no word is written here. */
  const sound = it => `<div class="cs-card cs-sound">
      <div class="cue-label cs-label cs-key">${esc(it.key)}</div>
      <div class="cs-snd-row"><span class="cs-spk" data-say="${esc(it.es)}"></span><div class="cs-es" data-es="${esc(it.es)}">${typeof goldHtml === "function" ? goldHtml(it.es, it.gold) : esc(it.es)}</div><span class="cs-say">${esc(it.say)}</span></div>
      <div class="cs-en">${esc(it.en)}</div>
      ${it.rule ? `<div class="cs-note">${esc(it.rule)}</div>` : ""}
      ${(it.more || []).length ? `<div class="cs-ctx">${it.more.map(m => `<span class="es" data-es="${esc(m[0])}">${typeof goldHtml === "function" ? goldHtml(m[0], m[1]) : esc(m[0])}</span> <span class="cs-more-en">${esc(m[2])}</span>`).join(" \u00b7 ")}</div>` : ""}
    </div>`;
  const wrap = el(`<div class="sheet-wrap">
    <div class="sheet-backdrop"></div>
    <div class="sheet cards-sheet">
      <div class="sheet-grab"></div>
      <div class="sheet-title">${esc(l.title)}</div>
      ${known ? `<div class="sheet-role">The cards. Marked Known, so they are not taught or reviewed.</div>` : ""}
      <div class="cs-list">${l.sounds ? _sessionCards(l).map(sound).join("") : groups()}</div>
    </div>
  </div>`);
  wrap.querySelectorAll(".cs-spk").forEach(n => n.replaceWith(audioControl(() => speak(n.dataset.say))));
  wrap.querySelectorAll("[data-es]").forEach(n => n.addEventListener("click", () => {
    speak(n.dataset.es);
    n.classList.add("playing"); clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove("playing"), 1200);
  }));
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  wrap.querySelector(".sheet-backdrop").addEventListener("click", closeSheet);
}
function _lessonRow(l, isNext) {
  const str = lessonStrength(l);   // the ring from the first play (Tom 10/20: the done-only rule of v470 was withdrawn minutes later)
  const fading = lessonDone(l.id) ? lessonFadingCount(l) : 0;
  const beat = _lessonBeat(l);
  const newN = (typeof lessonNewCount === "function") ? lessonNewCount(l) : 0;   // a done row with an unmet line says so (chat 11/20e A3)
  const meta = _isMachine(l) ? `Pattern · ${(l.items || []).length} fillers`
    : l.chain ? "Conversation" : `${(l.items || []).filter(it => !it.card).length} ${l.sounds ? "sounds" : l.wordsSession ? "words" : "phrases"}`;
  const earTag = (typeof earOn === "function" && earOn() && isEarLesson(l)) ? ` \u00b7 <span class="ear-tag">${state.parkedEar && state.parkedEar.id === l.id ? "Saved for sound" : "Best with sound"}</span>` : isSpeakLesson(l) ? ` \u00b7 <span class="ear-tag">${state.parkedEar && state.parkedEar.id === l.id ? "Saved for speaking" : "Best said out loud"}</span>` : "";   // R2 (Tom 9/26)
  const isKnownRow = !!(state.lessons[l.id] && state.lessons[l.id].known);   // KNOWN (Tom 10/30, mock F2): the card tinted gold, a check for the ring, a small K by the title
  const row = el(`<div class="lesson${isNext ? " next" : ""}${isKnownRow ? " known" : ""}">
    ${isKnownRow ? `<span class="known-disc">${icon("check", 16)}</span>` : (l.sounds && state.lessons[l.id]) ? `<span class="known-disc">${icon("check", 16)}</span>` : str != null ? strengthRing(str) : `<span class="caret-new">${icon("caret-right", 13)}</span>`}
    <div class="lmain">
      <div class="lname-row"><span class="lname">${l.title}</span>${isNext ? `<span class="next-tag">NEXT</span>` : ""}${l.bonus ? `<span class="bonus-tag">BONUS</span>` : ""}${isKnownRow ? `<span class="k-tag" aria-label="Known">K</span>` : ""}</div>
      ${beat && !l.line ? `<div class="lbeat">${beat}</div>` : ""}
      <div class="lmeta">${meta}${earTag}${fading ? ` · <span class="fading">${fading} to review</span>` : ""}${newN ? ` · <span class="newn">${newN} new</span>` : ""}</div>
    </div>
    ${isStaged("learn-peek") ? `<button class="pk-zone" aria-label="See what's inside">${icon("caret-right", 15)}</button>` : `<span class="chev">${icon("caret-right", 15)}</span>`}
  </div>`);
  // OPTION A (Tom 9/21, staged): ONE tap anywhere on the row starts the lesson; the arrow on the right, in its own zone behind a
  // hairline, opens what's inside. A miss lands on "start", the commoner intent.
  if (isKnownRow) row.addEventListener("click", () => { if (typeof toast === "function") toast("Marked known. Swipe left to remove it."); });   // a known row never starts (Tom 10/31): the learner said not to teach it
  else row.addEventListener("click", () => { window._lessonFrom = "learn"; window._learnScroll = window.scrollY || 0; if (isStaged("requires-guard")) { const need = unmetRequires(l); if (need.length) return requiresSheet(l, need); } if (typeof pausedDue === "function" && pausedDue(l)) return pausedSheet(l); enterWith(row, () => startLesson(l)); });   // remember where the list was, so the row is back in its place on return
  const pk = row.querySelector(".pk-zone");
  if (pk) { row.classList.add("has-peek"); pk.addEventListener("click", e => { e.stopPropagation(); _togglePeek(row, l); }); }
  if (isStaged("learn-known") || isStaged("learn-reset-swipe")) _swipeReset(row, l);   // the swipe: Known (staged learn-known) and Reset (lab)
  return row;
}
/* SWIPE TO RESET (Tom 10/19, STAGED "learn-reset-swipe"): drag a row to the left and a Reset action appears behind it; tap it and the
   session is as if never seen (the lesson mark gone, every one of its words back to zero exposures). A quick way to replay a session
   from the top. The swipe swallows the row's own tap; any tap elsewhere closes an open row. */
// the fabricated history the first Known wrote (four seens, a streak of three, a year's interval, pinned) is cleaned once at boot:
// a record that is nothing but that fabrication goes; a real record that was pinned loses the pin and comes due
function cleanKnownHistory() {
  let n = 0;
  Object.entries(state.learn || {}).forEach(([id, st]) => {
    if (!st || !st.pinned) return;
    if (st.exposures === 4 && st.streak === 3 && st.interval === 365 && !st.lapses) delete state.learn[id];
    else { delete st.pinned; st.interval = Math.min(st.interval || 7, 7); st.due = todayStr(); }
    n++;
  });
  if (n) save();
  return n;
}
/* KNOWN (Tom 10/29, STAGED "learn-known"): the swipe's first action. A session marked known counts as done, its words are pinned at
   full strength and never picked for review, and the row says KNOWN. Swipe again and the action reads Forget: the pin comes off and
   the words return to the review queue with their history. The finer entry point: a learner who already orders coffee marks Counter
   words known and the app stops quizzing café; nobody needs a quiz to start deeper. Per session, never per word. */
function _markKnown(l, on) {
  const now = new Date().toISOString(), today = todayStr();
  const items = (l.items || []).concat((l.machines || []).flatMap(m => m.items || [])).filter(it => !it.card);
  state.learn = state.learn || {}; state.lessons = state.lessons || {};
  // KNOWN IS A FLAG, NOT A HISTORY (chat 11/5): the session carries the flag; scoring and review read it (Coverage credit 1.0, out of
  // Retention, never reviewed). The words' own records stay whatever they were. Remove Known clears the flag and nothing else.
  if (on) {
    if (!state.lessons[l.id]) state.lessons[l.id] = { stars: 2, at: now, known: true }; else state.lessons[l.id].known = true;
  } else {
    const rec = state.lessons[l.id]; if (rec && rec.known) { if (rec.stars === 2 && !rec.played) delete state.lessons[l.id]; else delete rec.known; }
  }
  void items; void today;
  save();
  if (typeof cloudSync === "function") cloudSync().catch(err => console.warn("sync after known", err));
}
function _swipeReset(row, l) {
  const known = isStaged("learn-known"), showReset = isStaged("learn-reset-swipe");
  const OPEN = (known ? 96 : 0) + (showReset ? 96 : 0) || 96;
  const isKnown = !!(state.lessons[l.id] && state.lessons[l.id].known);
  const act = el(`<button class="lesson-reset" aria-label="Reset this session">Reset</button>`);
  const kn = known ? el(`<button class="lesson-known${isKnown ? " off" : ""}" aria-label="${isKnown ? "Remove the known mark; the session returns to the deck" : "Mark this session known"}">${isKnown ? "Remove Known" : "Known"}</button>`) : null;   // Remove Known (Tom 10/31): the session returns to the deck
  if (kn) row.appendChild(kn);
  if (showReset) { if (kn) act.style.left = "calc(100% + 96px)"; row.appendChild(act); }
  if (kn) kn.addEventListener("click", e => {
    e.stopPropagation();
    _markKnown(l, !isKnown);
    if (typeof toast === "function") toast(isKnown ? `${l.title}: Known removed` : `${l.title} marked known`);
    window._learnScroll = window.scrollY || 0; renderLearn();
  });
  let x0 = null, y0 = null, dx = 0, dragging = false, open = false;
  const setX = v => { row.style.transform = v ? `translateX(${v}px)` : ""; };
  const close = () => { open = false; row.classList.remove("swiped"); setX(0); };
  row.addEventListener("pointerdown", e => { if (e.target === act || e.target === kn) return; x0 = e.clientX; y0 = e.clientY; dx = 0; dragging = false; });
  row.addEventListener("pointermove", e => {
    if (x0 == null) return;
    const mx = e.clientX - x0, my = e.clientY - y0;
    if (!dragging) { if (Math.abs(mx) < 8 || Math.abs(my) > Math.abs(mx)) return; dragging = true; row.classList.add("swiping"); try { row.setPointerCapture(e.pointerId); } catch (_) {} }
    dx = Math.max(-OPEN - 24, Math.min(open ? OPEN : 0, mx + (open ? -OPEN : 0)));
    setX(dx);
    row.classList.toggle("swiped", dx < -OPEN / 2);
  });
  const end = () => {
    if (x0 == null) return;
    const was = dragging; x0 = y0 = null; row.classList.remove("swiping");
    if (!was) return;
    if (dx < -OPEN / 2) { open = true; row.classList.add("swiped"); setX(-OPEN); } else close();
    const swallow = e => { if (e.target === act || e.target === kn) return; e.stopPropagation(); e.preventDefault(); row.removeEventListener("click", swallow, true); };   // the action's own tap is never swallowed
    row.addEventListener("click", swallow, true);                  // the drag was not a tap
    setTimeout(() => row.removeEventListener("click", swallow, true), 400);
  };
  row.addEventListener("pointerup", end); row.addEventListener("pointercancel", end);
  document.addEventListener("pointerdown", e => { if (open && !row.contains(e.target)) close(); });
  act.addEventListener("click", e => {
    e.stopPropagation();
    delete state.lessons[l.id];
    const items = (l.items || []).concat((l.machines || []).flatMap(m => m.items || []));
    items.forEach(it => { const id = itemId(it); if (id && state.learn) delete state.learn[id]; });
    if (state.parkedEar && state.parkedEar.id === l.id) delete state.parkedEar;
    save();
    if (typeof cloudSync === "function") cloudSync().catch(err => console.warn("sync after reset", err));
    if (typeof toast === "function") toast(`${l.title} reset`);
    window._learnScroll = window.scrollY || 0; renderLearn();
  });
}

/* THE PLAN DRAWN (chat 11/7 R1, Tom's pick T1 of six rounds of mocks, STAGED "the-plan"): two gold hairlines across the chapter list.
   FOR THE TRIP sits under the goal's last session (the first min(23, N) sessions, N the days from the plan's start to the trip); BY TODAY
   sits under the session the pace says you should have finished by today (the goal's sessions spread over the plan's days, rounded down,
   capped at the goal). Behind, BY TODAY sits below your last played row; ahead, above; no sentence counts the gap. BY TODAY goes when it
   reaches FOR THE TRIP; both go once the trip has passed. The plan starts at the later of the day the date was set and 42 days out.
   The line's dress (Tom): two sparkles drift in from the line's ends, meet in the middle with a soft bloom, and part; the line is the
   whole statement. Still for reduced motion. */
const _SPARKLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z"/></svg>';
function _planStart(p) {
  const trip = new Date(p.tripDate + "T00:00:00");
  const sixWeeks = dayStr(new Date(trip.getTime() - 42 * 864e5));
  const set = p.dateSetAt && p.dateSetAt < p.tripDate ? p.dateSetAt : sixWeeks;
  return set > sixWeeks ? set : sixWeeks;
}
function _planMarks() {
  if (!isStaged("the-plan") || typeof daysUntil !== "function") return null;
  const p = state.profile || {}; if (!p.tripDate) return null;
  if (daysUntil(p.tripDate) < 0 || (typeof onTrip === "function" && onTrip())) return null;   // on the trip too, from its first day (chat 12/11 §3)                                              // both lines go once the trip has passed
  const start = _planStart(p);
  const day = s => new Date(s + "T00:00:00").getTime();
  const daysTotal = Math.max(1, Math.round((day(p.tripDate) - day(start)) / 864e5));
  const elapsed = Math.max(0, Math.round((day(todayStr()) - day(start)) / 864e5));
  const lessons = (DECK ? DECK.stages : []).flatMap(st => st.lessons).filter(l => !l.bonus);
  if (!lessons.length) return null;
  const knownN = lessons.filter(l => state.lessons[l.id] && state.lessons[l.id].known).length;   // a Known session costs no plan day: the goal extends by their number, capped at the whole (chat 11/16)
  const goalN = Math.min(typeof planSessions === "function" ? planSessions() : 23, lessons.length, daysTotal + knownN);   // the goal is the deck's chapters 1 and 2 (chat 11/20e), capped by the days
  // BY TODAY MOVES AT THE PACE THE GOAL PAGE STATES (chat 12/22 §1, STAGED "pace-daily", amends 11/7 R1): one session a day from the plan's
  // start (a Known session costs no day), where it spread the goal over the days to the trip (29 over 42 days is 4.8 a week).
  const paceN = isStaged("pace-daily") ? Math.min(goalN, elapsed + knownN) : Math.min(goalN, Math.floor(goalN / daysTotal * elapsed));
  return { goalId: lessons[goalN - 1].id, paceId: paceN >= 1 && paceN < goalN ? lessons[paceN - 1].id : null, goalN, paceN, daysTotal, elapsed, start };
}
function _planMark(trip) {
  return el(`<div class="plan-mark${trip ? " trip" : ""}" role="img" aria-label="${trip ? "For the trip" : "By today"}"><span class="run"><span class="spark"></span><span class="spk a">${_SPARKLE}</span><span class="spk b">${_SPARKLE}</span></span><span class="lbl">${trip ? "FOR THE TRIP" : "BY TODAY"}</span></div>`);
}
// the run (the moving part) ends where the label begins, so the sparkles turn right beside the words whatever the label's width
function _sizePlanMarks() {
  document.querySelectorAll(".plan-mark").forEach(m => { const lbl = m.querySelector(".lbl"), run = m.querySelector(".run"); if (lbl && run) run.style.width = Math.max(40, m.clientWidth - lbl.offsetWidth - 8) + "px"; });
}
if (typeof window !== "undefined") window.addEventListener("resize", _sizePlanMarks);
// passes render as chapters (learning spec §1b.2); Stage 0 is Chapter 0 once content exists.
// Later chapters SOFT-gate: dimmed with invitation copy, browsable, never barred.
function _journeyView(scroll) {
  const recId = (typeof recommendedLessonId === "function") ? recommendedLessonId() : null;
  const stages = (typeof DECK !== "undefined" && DECK) ? DECK.stages : [];
  let cur = stages.findIndex(st => st.lessons.some(l => !l.bonus && !lessonDone(l.id)));
  if (cur < 0) cur = stages.length - 1;
  const marks = _planMarks();
  if (marks) { setTimeout(_sizePlanMarks, 0); if (document.fonts && document.fonts.ready) document.fonts.ready.then(_sizePlanMarks); }
  stages.forEach((st, i) => {
    const visible = st.lessons.filter(l => !l.bonus);
    const done = visible.filter(l => lessonDone(l.id)).length;
    // started chapters never dim (migration plan, ratification pending): the map never points an
    // active learner backward; machines reach existing users through the composer's weave instead.
    const started = st.lessons.some(l => lessonDone(l.id) || (l.items || []).some(it => { const s = state.learn && state.learn[it.id]; return s && s.exposures >= 1; }));
    const locked = i > cur && !started;
    const chap = el(`<div class="chapter${locked ? " locked" : ""}"></div>`);
    chap.appendChild(el(`<div class="chap-head">
      <div class="chap-kicker">CHAPTER ${(stages[1] && stages[1].id === "sp-first-sentences") ? i + 1 : (st.pass != null ? st.pass : i)}</div>
      <div class="chap-row"><span class="chap-title">${st.title}</span><span class="chap-whisper">${done} of ${visible.length}</span></div>
      ${st.blurb ? `<div class="chap-blurb">${st.blurb}</div>` : ""}
    </div>`));
    if (isStaged("chapter-flow") && typeof renderChapterDoor === "function" && stages[1] && stages[1].id === "sp-first-sentences") {   // the heading reopens the chapter's door (Tom 9/21)
      const head = chap.querySelector(".chap-head"); head.style.cursor = "pointer";
      head.addEventListener("click", () => renderChapterDoor(i, () => renderLearn(), { cta: "Back to the list", back: () => renderLearn() }));
    }
    st.lessons.forEach(l => {
      chap.appendChild(_lessonRow(l, l.id === recId));
      if (marks && marks.paceId === l.id) chap.appendChild(_planMark(false));   // BY TODAY under the pace's session
      if (marks && marks.goalId === l.id) chap.appendChild(_planMark(true));    // FOR THE TRIP under the goal's last session
    });
    if (locked && stages[cur]) {
      chap.appendChild(el(`<div class="lock-hint">${icon("lock-simple", 12)}<span>Best after ${stages[cur].title}. You can peek anytime.</span></div>`));
    }
    scroll.appendChild(chap);
  });
}

// coverage display and topic-drill action are ONE surface: a row names the topic, shows why,
// and IS the entry into Practice prefiltered to that scenario (decisions 2026-07-18).
function _placesView(scroll) {   // STAGED review-places (Tom 11/4): Topics = the six places, each a review door
  const tiles = isStaged("places-page");   // 12/28: a place is a tile with its icon, and opens its page
  if (tiles) _placesTiles(scroll);
  else scroll.appendChild(el(`<div class="topics-intro">Your six places. Tap one to review it.</div>`));
  (tiles ? [] : typeof STATS_PLACES !== "undefined" ? STATS_PLACES : []).forEach(pl => {
    const st = statsPlace(pl), met = st.met.map(m => m.it), pct = st.notYet ? 0 : st.score;
    const band = st.notYet ? "t-none" : pct >= 65 ? "t-strong" : pct >= 40 ? "t-fair" : "t-low";
    const label = st.notYet ? "Not yet" : st.known ? "Known" : pct >= 65 ? "Strong" : pct >= 40 ? "Fair" : "Low";
    const row = el(`<div class="topic ${band}" role="button">
      <div class="tmain">
        <div class="trow"><span class="tname">${pl.name}</span><span class="tpct">${st.notYet ? "" : pct + "%"}</span></div>
        <div class="tbar"><i style="width:${pct}%"></i></div>
        <div class="tsub">${label}${met.length ? ` \u00b7 ${met.length} met` : ""}</div>
      </div>
      <span class="chev">${icon("caret-right", 15)}</span>
    </div>`);
    if (met.length) row.addEventListener("click", () => startReview(met, { label: pl.name }));
    scroll.appendChild(row);
  });  // YOUR DIETARY LINES (Tom 11/18, under trip-celiac): the lines keyed to this learner's dietary answer are woven into Table words and Table
  // sentences (chat's seating), so nothing on Learn said "these are yours". One row here gathers them: read them all in one place, and review
  // them before a meal. A learner with no dietary answer has no such row. The row's words are Code's draft (ledger).
  if (isStaged("trip-celiac")) {
    const key = it => norm(it.es).replace(/[.?!\u00bf\u00a1]/g, "").trim(), seen = new Set();
    const all = (ALL_ITEMS || []).filter(it => it.diet);
    const lines = all.filter(it => { const k = key(it); if (seen.has(k)) return false; seen.add(k); return true; });   // a card and its sentence are one line (the card comes first and carries the note)
    if (lines.length) {
      const sent = all.filter(it => !it.card), met = sent.filter(it => { const s = state.learn && state.learn[it.id]; return s && s.exposures >= 1; });
      const pct = met.length ? Math.round(met.reduce((a, it) => a + itemStrength(state.learn[it.id]), 0) / met.length) : 0;
      const band = !met.length ? "t-none" : pct >= 65 ? "t-strong" : pct >= 40 ? "t-fair" : "t-low";
      const row = tiles ? el(`<div class="topic place-tile" role="button"><span class="place-ic">${icon("loaf", 24)}</span><div class="tmain"><div class="tname">Your dietary lines</div><div class="tsub">${lines.length} line${lines.length === 1 ? "" : "s"}${met.length ? ` \u00b7 ${met.length} met` : " \u00b7 none met yet"}</div></div><span class="chev">${icon("caret-right", 15)}</span></div>`)   // under the six, drawn as they are, and not counted as a place (chat 12/28 §3)
      : el(`<div class="topic ${band}" role="button">
        <div class="tmain">
          <div class="trow"><span class="tname">Your dietary lines</span><span class="tpct">${met.length ? pct + "%" : ""}</span></div>
          <div class="tbar"><i style="width:${pct}%"></i></div>
          <div class="tsub">${lines.length} line${lines.length === 1 ? "" : "s"}${met.length ? ` \u00b7 ${met.length} met` : " \u00b7 none met yet"}</div>
        </div>
        <span class="chev">${icon("caret-right", 15)}</span>
      </div>`);
      row.addEventListener("click", () => {
        openCardsSheet({ id: "__diet__", title: "Your dietary lines", items: lines });
        const sheet = document.querySelector(".cards-sheet");
        if (sheet && met.length) { const b = el(`<button class="btn" style="margin-top:14px">Review these</button>`); b.addEventListener("click", () => { closeSheet(); startReview(met, { label: "Your dietary lines" }); }); sheet.appendChild(b); }
      });
      scroll.appendChild(row);
    }
  }
}
function _topicsView(scroll) {
  if (isStaged("review-places")) return _placesView(scroll);
  const cats = (typeof coverageCats === "function") ? coverageCats() : {};
  const keys = Object.keys(cats).filter(c => cats[c].seen > 0)
    .sort((a, b) => (cats[b].credit / cats[b].total) - (cats[a].credit / cats[a].total));
  scroll.appendChild(el(`<div class="topics-intro">Your coverage by topic. Tap any topic to practice it.</div>`));
  if (!keys.length) { scroll.appendChild(el(`<p class="onb-dim">Finish a lesson and your topics show up here.</p>`)); return; }
  keys.forEach(c => {
    const e = cats[c], pct = Math.round((e.credit / e.total) * 100), fading = _catFading(c);
    const band = pct >= 65 ? "t-strong" : pct >= 40 ? "t-fair" : "t-low";
    const label = pct >= 65 ? "Strong" : pct >= 40 ? "Fair" : "Low";
    const row = el(`<div class="topic ${band}" role="button">
      <div class="tmain">
        <div class="trow"><span class="tname">${c}</span><span class="tpct">${pct}%</span></div>
        <div class="tbar"><i style="width:${pct}%"></i></div>
        <div class="tsub">${label}${fading ? ` · <span class="fading">${fading} fading</span>` : ""}</div>
      </div>
      <span class="chev">${icon("caret-right", 15)}</span>
    </div>`);
    row.addEventListener("click", () => { const its = itemsInCategory(c); if (its.length) startReview(its); });
    scroll.appendChild(row);
  });
}

/* ===== GOING AHEAD BY PLACE (chat 12/28, docs/rulings-1228-places.md; STAGED "places-page" and "requires-guard") =====
   THE RULE: new lines are learned in a session, met lines are reviewed, no run mixes the two. A place offers Review (its met lines) and
   ONE session: the first unplayed in the chain (what must come first, then the place's own in pack order). What must come first is pack
   data (curriculum.js PACK_REQUIRES); this only reads it. A Known session counts as played. */
function _deckSessions() { return DECK ? DECK.stages.flatMap(st => st.lessons) : []; }
function sessionPlayed(l) { return !!(l && state.lessons[l.id]); }   // played or marked Known: both leave a record
function sessionRequires(l) {   // every session that must be played before this one, in pack order: its own list and the lists of those
  const R = (typeof PACK_REQUIRES !== "undefined") && PACK_REQUIRES[(state.profile && state.profile.destination) || state.active || "spain"];
  if (!R || !l) return [];
  const all = _deckSessions(), at = id => all.findIndex(x => x.id === id), isSent = x => !!(x.sentences || (x.items || []).some(i => i.sentence));
  const direct = x => { const i = at(x.id);
    return (R.any || []).concat(isSent(x) ? (R.sentence || []) : []).filter(id => at(id) < i)   // the two general lists reach only later sessions
      .concat((R.by && R.by[x.id]) || []).filter(id => id !== x.id && at(id) >= 0); };          // an id this deck does not hold is passed over
  const seen = new Set(), walk = x => direct(x).forEach(id => { if (seen.has(id)) return; seen.add(id); walk(all[at(id)]); });
  walk(l);
  return all.filter(x => seen.has(x.id));
}
function unmetRequires(l) { return sessionRequires(l).filter(x => !sessionPlayed(x)); }
function placeSessions(pl) { const all = _deckSessions(); return pl.lessons.flatMap(_stLessons).sort((a, b) => all.indexOf(a) - all.indexOf(b)); }
function placeNext(pl) {   // the one session a place offers; `before` is set when it is not the place's own
  const own = placeSessions(pl).find(l => !sessionPlayed(l)); if (!own) return null;
  const need = unmetRequires(own);
  return need.length ? { l: need[0], before: own } : { l: own, before: null };
}
/* A SESSION THAT NEEDS ANOTHER FIRST SAYS SO (Tom 12/28, STAGED "requires-guard": "i dont want them to jump into sesions they arent
   prepared for ... We may need to make popups if people havent completed pre-requisite sessions if we dont want to restrict them").
   The sheet names the first session needed and plays it, and its quiet button plays the tapped session anyway (Tom 12/28; my first
   cut had no way on, and he chose the recommendation over the lock). The words are Code's drafts (ledger). */
function requiresSheet(l, need, demo) {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  // its own sheet, not confirmSheet: there the big button is Cancel (it guards erasing); here the big button is the way forward.
  // v766, Tom: "the title shouldnt be 'First: First words - Part 1'. It should read something like 'Previous Sessions Recommended' or
  // something with maybe some caution or alert icon"; and the Known line "more of a whisper rather part of this big paragraph".
  // v767, Tom, with a screenshot: "looks oddly bunched to the left and the whisper should still be above the button".
  // v768, Tom: "Can we make that more of a banner with the caution icon on the left of the banner. THen for the next lines have them left
  // justified"; and "i guess the not now for previous recommended sessions should be play it anyway". So the title is a banner, the
  // sentence and the whisper sit left under it, and the quiet button starts the session that was tapped: the sheet recommends, it does
  // not stop anyone. Tapping outside it closes it.
  // v769, Tom: "For the banner lets center the words and add another caution icon on the right side too". v770, Tom: "Never mind I dont
  // think I like the second caution triangle. I also wanted a banner more similar to what the trip profile is showing. Regarding icon vs
  // words. Can I see the trip profile like option and the current option with 1 triangle where the words are larger to fill the rest of
  // the space on that line". Two drawings on pick "rqlook": pane (the mark fills the banner's left end, as the flag fills the Trip
  // profile tile) and big (one mark, the words as large as the line allows).
  const wrap = el(`<div class="sheet-wrap"><div class="sheet rq-sheet"><div class="sheet-grab"></div>
    <div class="rq-banner rq-big"><span class="rq-ic">${icon("warning", 24)}</span><span class="rq-title">Previous sessions recommended</span></div>
    <div class="confirm-body"></div>
    <div class="rq-whisper">Already know them? Swipe that session on Learn and mark it Known.</div>
    <button class="btn" id="rq-play"></button><button class="confirm-ghost" id="rq-any">Play it anyway</button></div></div>`);
  wrap.insertBefore(el(`<div class="sheet-backdrop"></div>`), wrap.firstChild);
  // v771, Tom, having picked the banner with one triangle and big words: "the next block of words doesnt really feel super readable after.
  // Should we be bolding the session names? ... it looks off graphically". Three session names with their dots ran together in one grey
  // paragraph. Now: one sentence, the session's name bold and bright in it; the first session needed is named once, on the button.
  const bold = t => { const e = document.createElement("b"); e.textContent = t; return e; }, body = wrap.querySelector(".confirm-body");
  // chat's voice pass 12/29: "uses words from N sessions you haven't played". Its second sentence ("The first is ...") stays off, on Tom's ear (v771).
  if (need.length > 1) body.append(bold(l.title), ` uses words from ${need.length} sessions you haven't played.`);
  else body.append(bold(l.title), " uses words from ", bold(need[0].title), ", which you haven't played.");
  wrap.querySelector("#rq-play").textContent = `Play ${need[0].title}`;
  const close = () => { wrap.classList.remove("show"); setTimeout(() => wrap.remove(), 260); };
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show")); setTimeout(() => wrap.classList.add("show"), 60);   // the timer is the fallback when frames are not running
  wrap.querySelector(".sheet-backdrop").addEventListener("click", close);
  // STAGED places-enter: both buttons started their session with a cut. The big button grows as a Learn row does; Play it anyway has no
  // surface of its own to grow, so the pop-up's card grows instead.
  let gone = false;
  const start = (x, from) => {
    if (demo) { close(); return toast("A picture: nothing starts from here."); }
    window._lessonFrom = "learn";
    if (typeof pausedDue === "function" && pausedDue(x)) { close(); return pausedSheet(x); }
    if (!isStaged("places-enter")) { close(); return startLesson(x); }
    if (gone) return; gone = true; enterWith(from, () => { wrap.remove(); startLesson(x); });
  };
  wrap.querySelector("#rq-play").addEventListener("click", e => start(need[0], e.currentTarget));
  wrap.querySelector("#rq-any").addEventListener("click", () => start(l, wrap.querySelector(".sheet")));
}
// the six tiles: the place's icon (Stats' own), its name, one line. A tap opens the place's page.
function _placesTiles(scroll) {
  // STAGED places-words (Tom 12/30: "I dont like the sub header on the places screen in learn. It should be Words and Phrases by Place. Review
  // or go further in a specific place here. Feel free to work shop"). Three drawings on pick "placeshead": a = his words as the one grey
  // line; b = his first sentence as a small heading, his second as the line; c = the heading with a shorter line (Code's).
  if (isStaged("places-words")) {
    const v = labPick("placeshead", "a"), T = "Words and phrases by place", L = "Review or go further in a specific place here.";
    if (v === "a") scroll.appendChild(el(`<div class="topics-intro">${T}. ${L}</div>`));
    else { scroll.appendChild(el(`<div class="places-h">${T}</div>`)); scroll.appendChild(el(`<div class="topics-intro">${v === "c" ? "Review a place, or go further there." : L}</div>`)); }
  } else
  scroll.appendChild(el(`<div class="topics-intro">Your six places. Review one, or go further there.</div>`));   // chat's draft 12/28, Tom's ear
  const dueIds = new Set((typeof dueForReview === "function" ? dueForReview() : []).map(i => i.id));
  (typeof STATS_PLACES !== "undefined" ? STATS_PLACES : []).forEach(pl => {
    const st = statsPlace(pl), dueN = (st.met || []).filter(m => dueIds.has(m.it.id)).length;
    const line = st.known ? "Marked Known" : !st.metN ? "Not started" : `${st.metN} of ${st.total} met${dueN ? ` \u00b7 ${dueN} due` : ""}`;   // "due", as the Review row on the place's page says it (chat 12/29c: one word for one thing)
    const row = el(`<div class="topic place-tile" role="button"><span class="place-ic">${icon(pl.icon, 24)}</span><div class="tmain"><div class="tname">${pl.name}</div><div class="tsub">${line}</div></div><span class="chev">${icon("caret-right", 15)}</span></div>`);
    row.addEventListener("click", () => renderPlacePage(pl.key));
    scroll.appendChild(row);
  });
}
/* THE PLACE PAGE (Tom 12/28, of the list of every line with Met or Not yet: "It almost reads like a raw excel. We should think of a much
   better way to deliver this or have someone click multiple times to read this if they want"; "Yes aligned with a place page"). One page
   for a place, opened from Learn's Places: how much is met, Review, the next session there, and the place's sessions as the same rows
   Journey has (a tap plays, the caret reads the cards). The lines themselves are one more tap away, inside each session.
   v766, LEARNING ONLY (Tom: "Are we sure we should be including the stats under learn > places too? Im leaning to we shouldnt be
   blending the use of each tab"; and of Stats opening this page, "i dont think clicking a place on the stats tab should take you to a
   learning journey"): no success rate here and no list of replies; Stats has its own sheet for a place (screen-stats.js). A place not
   begun reads "Not started", nothing more (his: "Adding its first sessions opens it is obvious"). */
let _placeBack = null;
function renderPlacePage(key, opts) {
  const pl = (typeof STATS_PLACES !== "undefined" ? STATS_PLACES : []).find(p => p.key === key); if (!pl) return;
  const from = typeof cameFrom === "function" ? cameFrom() : null;
  if (from) _placeBack = from;
  const mock = !!(opts && opts.mock);
  clearFooter(); document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const app = $("#app"); app.innerHTML = ""; window.scrollTo(0, 0);
  const st = statsPlace(pl);
  const wrap = el(`<div class="settings place-page learn"></div>`);
  wrap.appendChild(el(`<div class="set-head"><button class="close-btn" id="back">${icon("caret-left", 26)}</button><span class="place-ic">${icon(pl.icon, 24)}</span><h2>${pl.name}</h2></div>`));
  if (mock) wrap.appendChild(el(`<div class="place-mock">A picture from the Test Lab: this place for someone who has played nothing. Only the back arrow works.</div>`));
  const line = st.known ? "Marked Known. It is not taught or reviewed." : !st.metN ? "Not started" : `${st.metN} of ${st.total} met`;
  wrap.appendChild(el(`<div class="place-line">${line}</div>`));
  const body = el(`<div class="place-body"></div>`); wrap.appendChild(body);
  const sec = t => { const k = el(`<div class="pl-k pf-k"></div>`); k.textContent = t; return k; };
  // Review: the lines met here, and how many are due
  const met = (st.met || []).map(m => m.it);
  if (met.length) {
    const dueIds = new Set((typeof dueForReview === "function" ? dueForReview() : []).map(i => i.id)), dueN = met.filter(it => dueIds.has(it.id)).length;
    const r = el(`<div class="set-row place-review" role="button" style="cursor:pointer"><div><div class="set-t">Review</div><div class="set-d">${met.length} met here${dueN ? `, ${dueN} due` : ""}</div></div><span class="chev">${icon("caret-right", 20)}</span></div>`);
    // STAGED places-enter (Tom 12/30: "we need a transition when someone enters a session from the places tab"): this row started with a cut
    r.addEventListener("click", () => { const go = () => startReview(met, { label: pl.name, shape: "place" }); if (isStaged("places-enter")) enterWith(r, go); else go(); });
    body.appendChild(r);
  }
  // Go further: one session, the first unplayed in the chain
  const nx = placeNext(pl);
  body.appendChild(sec("Go further here"));
  if (nx) {
    body.appendChild(_lessonRow(nx.l, true));
    if (nx.before) body.appendChild(el(`<div class="place-need">Needed before ${nx.before.title}.</div>`));   // chat's draft 12/28, Tom's ear
  } else body.appendChild(el(`<div class="place-done">Every session here is played.</div>`));
  // the place's own sessions, as Journey draws them
  body.appendChild(sec("Sessions here"));
  placeSessions(pl).forEach(l => body.appendChild(_lessonRow(l, false)));
  // the full list, at the foot (v767, Tom: "we can include the full list within places in the learn tab, that should have been kept at the
  // bottom. it also works in stats too. Its relevant for both"). The same list Stats opens, without the rate line: Learn carries no rates.
  if (typeof statsPlaceSheet === "function") {
    const full = el(`<button class="st-full" role="button"><span>Full list<small>Every word and phrase here</small></span>${icon("caret-right", 18)}</button>`);
    full.addEventListener("click", () => statsPlaceSheet(Object.assign({ key: pl.key, name: pl.name, icon: pl.icon }, statsPlace(pl)), { full: true, noRate: true }));
    body.appendChild(full);
  }
  if (mock) body.style.pointerEvents = "none";
  app.appendChild(wrap);
  wrap.querySelector("#back").addEventListener("click", () => (_placeBack || renderLearn)());
}
// the Test Lab's picture: a place as someone who has played nothing sees it (Tom's own record has every session played). Nothing is saved.
function placePageMock(key) {
  const from = typeof cameFrom === "function" ? cameFrom() : null; if (from) _placeBack = from;
  const keep = { lessons: state.lessons, learn: state.learn };
  try { state.lessons = {}; state.learn = {}; renderPlacePage(key, { mock: true }); }
  finally { state.lessons = keep.lessons; state.learn = keep.learn; }
}

function renderLearn() {
  showTabbar("learn");
  clearFooter();
  const app = $("#app"); app.innerHTML = "";
  const wrap = el(`<div class="screen tab-screen learn"></div>`);
  const head = el(`<div class="learn-head">
    <div class="learn-title">Learn</div>
    <div class="segs">
      <button class="seg${_learnView === "journey" ? " active" : ""}" data-v="journey">Journey</button>
      <button class="seg${_learnView === "topics" ? " active" : ""}" data-v="topics">${isStaged("places-page") ? "Places" : "Topics"}</button>
      <button class="seg${_learnView === "phrases" ? " active" : ""}" data-v="phrases">Phrases</button>
    </div>
  </div>`);
  head.querySelectorAll(".seg").forEach(b => b.addEventListener("click", () => { _learnView = b.dataset.v; renderLearn(); }));
  wrap.appendChild(head);
  const scroll = el(`<div class="learn-scroll"></div>`);
  if (_learnView === "phrases") phrasebookBody(scroll);
  else if (_learnView === "topics") _topicsView(scroll);
  else _journeyView(scroll);
  wrap.appendChild(scroll);
  if (window._learnScroll != null && isStaged("learn-peek")) { const y = window._learnScroll; window._learnScroll = null; requestAnimationFrame(() => window.scrollTo(0, y)); }   // back to the same spot (Tom 9/22)
  app.appendChild(wrap);
  if (_learnView === "journey" && !window._labLearn) _knownPeek(wrap);
}
/* LEARN ON A MADE-UP PLAN, FOR THE TEST LAB (Tom 12/22: "The by today line I cant see with my current app state, can u mock up a real
   scenario"). His own trip is over, so Learn draws no plan lines. This draws the real Learn list as a learner four weeks from a trip would
   see it: the plan began 14 days ago and 11 sessions are played. The made-up trip and progress are held only while the list is drawn (the
   drawing is one synchronous pass with no save in it) and his own are put back before this returns. The list cannot be pressed or swiped:
   it is a picture. Returns what the plan lines read, for the bar. */
function learnMockPlan() {
  const ls = (DECK ? DECK.stages : []).flatMap(st => st.lessons).filter(l => !l.bonus);
  const real = { profile: state.profile, lessons: state.lessons, learn: state.learn };
  const day = n => dayStr(new Date(Date.now() + n * 864e5));
  const fake = {}, met = {};   // the played sessions' lines are met, so their rows read as played rows do (no "N new")
  ls.slice(0, 11).forEach(l => { fake[l.id] = { stars: 3, at: new Date().toISOString() }; (l.items || []).forEach(it => { const id = it.id || (typeof itemId === "function" ? itemId(it) : null); if (id) met[id] = { exposures: 3, streak: 2, lapses: 0, interval: 5, ease: 2.3, lastSeen: day(-1), lastCorrect: day(-1), due: day(4) }; }); });
  let marks = null;
  window._labLearn = true;
  try {
    state.profile = Object.assign({}, real.profile || { destination: state.active || "spain", needs: [], allergies: [] }, { tripDate: day(28), dateSetAt: day(-14) });
    delete state.profile.leftAt; delete state.profile.tripHold;
    state.lessons = fake; state.learn = met;
    _learnView = "journey";
    renderLearn();
    marks = _planMarks();
  } finally { state.profile = real.profile; state.lessons = real.lessons; state.learn = real.learn; window._labLearn = false; }
  if (typeof hideTabbar === "function") hideTabbar();
  document.querySelectorAll(".learn-scroll, .learn-head .segs").forEach(n => { n.style.pointerEvents = "none"; });
  const m = document.querySelector(".plan-mark:not(.trip)"); if (m) m.scrollIntoView({ block: "center" });
  return marks;
}
/* THE KNOWN PEEK (Tom 12/20, STAGED "learn-known-peek"): "b can be a quick slide left of the session bar on first learn look". The first time
   the Learn tab is seen, the next session's row slides left by itself, Known shows behind it for a moment, and the row slides back: the
   swipe is shown where it lives, once. A learner who has already marked a session Known never sees it (they found it). No words are added.
   The Test Lab replays it (window._knownPeekAgain). The slide is the swipe's own transform, a little slower. */
function _knownPeek(wrap) {
  if (!isStaged("intake-short") || !isStaged("learn-known")) return;   // the peek rides the settled intake since v748 (Tom 12/21: "yes the learn known slide plays on the top row")
  const again = !!window._knownPeekAgain; window._knownPeekAgain = false;
  if (!again) {
    if (state.knownPeek) return;
    if (Object.values(state.lessons || {}).some(r => r && r.known)) { state.knownPeek = todayStr(); save(); return; }
  }
  /* v745 (Tom 12/20): "shouldnt that be shown for like first words part 2 or even 1. Its more where someone will look when they first enter.
     Also when I click the example it takes me to the bottom of the learn page and I need to scroll up". The row that slides is one ON SCREEN:
     the next session's row when it is in view (for a new person that is First words 1, at the top), otherwise the first row in view. The page
     is never scrolled to reach one. The Test Lab's replay opens Learn at its top, so it plays where a new person would see it. */
  if (again) { window._learnScroll = null; window.scrollTo(0, 0); const sc = document.scrollingElement; if (sc) sc.scrollTop = 0; }
  if (!wrap.querySelector(".lesson:not(.known) .lesson-known")) return;
  setTimeout(() => {
    if (!document.body.contains(wrap)) return;
    if (again) window.scrollTo(0, 0);
    const bar = document.getElementById("tabbar"), floor = (bar && bar.getBoundingClientRect().top > 0) ? bar.getBoundingClientRect().top : window.innerHeight;
    const seen = r => { const b = r.getBoundingClientRect(); return b.height > 0 && b.top >= 60 && b.bottom <= floor; };
    const rows = Array.from(wrap.querySelectorAll(".lesson:not(.known)")).filter(r => r.querySelector(".lesson-known") && seen(r));
    const row = rows[0];   // v746 (Tom 12/21: "First look on learn is showing still on numbers part 1 for me"): v745 preferred the row tagged Next when it was on screen, which for him is Numbers Part 1. It is the first row on screen now, whoever is looking (a row marked Known is passed over: its button says Remove Known)
    if (!row || row.classList.contains("swiping")) return;
    if (!again) { state.knownPeek = todayStr(); save(); }   // spent only when it was actually played
    row.classList.add("peek", "swiped"); row.style.transform = "translateX(-96px)";
    setTimeout(() => {
      if (!document.body.contains(row) || row.classList.contains("swiping")) return;
      row.classList.remove("swiped"); row.style.transform = "";
      setTimeout(() => row.classList.remove("peek"), 520);
    }, 1600);
  }, 700);
}
// phrases fading in a category (seen but below the review threshold)
function _catFading(cat) {
  let n = 0;
  (DECK ? DECK.stages : []).forEach(st => st.lessons.forEach(l => {
    if (categoryOf(l.topic) !== cat) return;
    l.items.forEach(it => { const s = state.learn && state.learn[it.id]; if (s && s.exposures >= 1 && itemStrength(s) < 55) n++; });
  }));
  return n;
}
