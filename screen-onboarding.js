/* ============================== ONBOARDING ============================== */
/* ---- Tripfluent onboarding config ---- */
const DESTINATIONS = [
  { key: "mexico", label: "Mexico", flag: "🇲🇽", dialect: "Mexican Spanish", blurb: "Oaxaca, CDMX & beyond", tz: "America/Mexico_City" },
  { key: "spain", label: "Spain", flag: "🇪🇸", dialect: "Castilian Spanish", blurb: "Barcelona, Madrid & beyond", tz: "Europe/Madrid" }
];
const destInfo = k => DESTINATIONS.find(d => d.key === k) || DESTINATIONS[0];
const TRIP_TYPES = [
  ["foodie", "🍮 Foodie / culture", "Eat well, talk to locals"],
  ["beach", "🏖️ Beach + relax", ""],
  ["adventure", "🥾 Adventure + outdoors", ""],
  ["business", "💼 Business", ""],
  ["family", "👪 Visiting family", ""],
  ["sightseeing", "📸 General sightseeing", ""]
];
// every option must do something (personalization spec §2): dietary → its own lesson, chat → smalltalk
// weight. The old solo / off-beaten / cities options informed nothing and were cut.
const GRAMMAR_OPTIONS = [
  { key: "o",       label: "-o forms (alérgico, cansado)" },
  { key: "a",       label: "-a forms (alérgica, cansada)" },
  { key: "neutral", label: "Neutral where possible (tengo alergia)" }
];
// Celiac is its own answer beside Gluten-free (chat 11/17, STAGED "trip-celiac"): two different truths, two different lines. The app never puts
// "I'm celiac" in the mouth of someone who is not, or leaves it out for someone who is. Celiac gets everything gluten-free gets, and its own.
const NEEDS_ALL = [
  ["gluten_free", "Gluten-free"], ["celiac", "Celiac"], ["lactose_free", "Lactose-free"], ["vegetarian", "Vegetarian / vegan"],   // Lactose-free (chat 11/18, Tom confirmed 11/18): its own chip for the intolerance; two truths, two words, as with celiac. A dairy ALLERGY is lácteos, chosen under Food allergies
  ["allergies", "Food allergies"], ["chat", "Want to chat with locals"]
];
const allergenList = () => ALLERGENS.filter(a => a.key !== "gluten" || !(typeof isStaged === "function" && isStaged("trip-celiac")));   // gluten is the Gluten-free and Celiac chips' business (chat 11/17)
// NAME THE CONDITION, NOT THE PRODUCT (chat 11/19, under trip-celiac), and the two pairs are exclusive: Celiac / Gluten-free, not celiac, and
// Milk allergy / Lactose intolerant. Choosing one of a pair clears the other.
const _celiacOn = () => typeof isStaged === "function" && isStaged("trip-celiac");
const NEED_LABELS_TRIP = { gluten_free: "Gluten-free, not celiac", lactose_free: "Lactose intolerant" };
/* THE INTAKE, CUT TO WHAT DOES SOMETHING (Tom 12/20, STAGED "intake-short"): measured 12/19, four questions changed nothing in Spain's
   sessions: the kind of trip, where you stay, how you get around (their sessions sat in the old chapters, off since v623) and where you are
   from (no live line uses it); the "chat with locals" chip only added a line to the plan screen. They leave the intake and the Profile editor.
   What stays does something: where and when, the dietary answers, the allergies, the adjective forms (the bathroom door, the allergy note,
   Soy vegetariano / vegetariana), the Known line. Saved answers are never erased: the fields simply stop being asked. */
const intakeShort = () => typeof isStaged === "function" && isStaged("intake-short");
const needsList = () => NEEDS_ALL.filter(n => ((n[0] !== "celiac" && n[0] !== "lactose_free") || _celiacOn()) && !(n[0] === "chat" && intakeShort())).map(n => [n[0], (_celiacOn() && NEED_LABELS_TRIP[n[0]]) || n[1]]);
const allergenLabel = a => (_celiacOn() && a.key === "dairy") ? "Milk allergy" : a.en[0].toUpperCase() + a.en.slice(1);
function dietExclusive(needs, allergies, key, isAllergy) {   // call after `key` was switched ON
  if (!_celiacOn()) return;
  const drop = (arr, k) => { const i = arr.indexOf(k); if (i >= 0) arr.splice(i, 1); };
  if (!isAllergy && key === "celiac") drop(needs, "gluten_free");
  if (!isAllergy && key === "gluten_free") drop(needs, "celiac");
  if (!isAllergy && key === "lactose_free") drop(allergies, "dairy");
  if (isAllergy && key === "dairy") drop(needs, "lactose_free");
}
const PLACEMENT = [
  { es: "Gracias", answer: "Thank you", opts: ["Thank you", "Goodbye", "Please", "Sorry"] },
  { es: "¿Cuánto cuesta?", answer: "How much is it?", opts: ["How much is it?", "Where is it?", "What time is it?", "What's your name?"] },
  { es: "La cuenta, por favor", answer: "The check, please", opts: ["The check, please", "A table for two", "The menu, please", "Water, please"] },
  { es: "¿Dónde está el baño?", answer: "Where is the bathroom?", opts: ["Where is the bathroom?", "How do I get there?", "Is it far?", "What is this?"] }
];
const daysUntil = d => Math.ceil((new Date(d + "T00:00:00") - new Date(todayStr() + "T00:00:00")) / 864e5);
/* THE PLAN, SAID (chat 11/7, STAGED "the-plan"): one line when the date is set. The goal for a trip N days out is the first min(23, N) sessions
   of the two chapters in order; the pace spreads them to the trip at most one a day. Numbers under ten in words, the rest in figures. No line
   says what you will not reach. The Learn tab's two hairlines (FOR THE TRIP, BY TODAY) are the same plan drawn; mocked first (Tom 11/7). */
const PLAN_SESSIONS = 23;   // the fallback only: used while the derived goal is still on its switch, or when no deck is built yet
// THE GOAL IS THE DECK (chat 11/20e A3, rides trip-table-another): every session of chapters 1 and 2 this learner is served, never a number in
// the code (25 once the Table is in two, 26 with a row of their own). The days still cap it on Learn, and the pace is the goal over the weeks.
function planSessions() {
  if (!(typeof isStaged === "function" && isStaged("trip-table-another"))) return PLAN_SESSIONS;
  const n = (typeof DECK !== "undefined" && DECK ? DECK.stages : []).filter(st => st.pass == null || st.pass <= 1).flatMap(st => st.lessons).filter(l => !l.bonus).length;
  return n || PLAN_SESSIONS;
}
const _numWord = n => (["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][n] || String(n));
function planLine(days) {
  const weeks = Math.round(days / 7);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const goal = planSessions(), six = _numWord(Math.min(7, Math.ceil(goal / 6)));   // the six-week pace: the goal over six weeks, rounded up (four at 23 sessions, five at 25)
  if (days >= 42) return weeks > 6
    ? `${cap(_numWord(weeks))} weeks out. The words, then the sentences: ${six} sessions a week gets you there with time to spare, and the review keeps it fresh.`
    : `Six weeks out. The words, then the sentences: ${six} sessions a week and you arrive with both.`;
  if (days >= 23) { const perWeek = Math.min(7, Math.ceil(goal / Math.max(1, weeks))); return `${cap(_numWord(weeks))} weeks out. The words, then the sentences: ${_numWord(perWeek)} sessions a week and you arrive with both.`; }
  if (days >= 16) return `${cap(_numWord(days))} days out. One session a day gets you the words and the first sentences.`;
  if (days >= 8) return `${cap(_numWord(days))} days out. One session a day gets you the words that get you by.`;
  return `${cap(_numWord(days))} day${days === 1 ? "" : "s"} out. One session a day: hello, thanks, and the numbers.`;
}
// §2.1: pull the account-scoped answers (skill level, dietary/allergies) from any prior trip profile,
// so a returning user creating a new trip doesn't retake the quiz or re-declare their diet.
function priorAccountAnswers() {
  const profs = [];
  if (state.profile) profs.push(state.profile);
  Object.values(state.trips || {}).forEach(t => { if (t && t.profile) profs.push(t.profile); });
  const p = profs.find(x => x && x.level);
  return p ? { level: p.level, allergies: p.allergies || [], needs: p.needs || [], home: p.home || "", grammar: p.grammar || null } : null;
}
// §5.3 seam: the most recent completed trip + the current (decayed) mean phrase strength, for the
// "record vs faded state" line a returning user sees. Language-scoped, DECK-independent.
function _priorArchived() { const a = (state.archive || []); return a.length ? a[a.length - 1] : null; }
function _currentLangStrength() {
  const vals = Object.values(state.learn || {}).filter(s => s && s.exposures >= 1).map(s => itemStrength(s));
  return vals.length ? Math.round(vals.reduce((x, y) => x + y, 0) / vals.length) : null;
}

function renderOnboarding(opts) {
  opts = opts || {};   // { screen, preview }: the Test Lab shows one screen and returns to Profile. { walk }: the Test Lab walks the whole intake
  // as a new user sees it (Tom 12/19, working on the intake): nothing carried in from this phone's own answers, nothing saved at the end.
  const app = $("#app");
  const draft = { destination: null, date: "", tripType: null, lodging: [], transport: [], needs: [], allergies: [], home: "", grammar: null, pIdx: 0, pScore: 0, level: null };
  // §2.1: level and dietary/allergies are ACCOUNT-scoped — a returning user making a new trip
  // carries them forward and only answers the trip-scoped questions (type, lodging, transport).
  const prior = opts.walk ? null : priorAccountAnswers();
  const returning = !!prior;
  const leaveWalk = said => { showTabbar("profile"); renderProfile(); if (said) toast(said); };
  if (returning) { draft.level = prior.level; draft.allergies = prior.allergies.slice(); draft.needs = prior.needs.slice(); draft.home = prior.home || ""; draft.grammar = prior.grammar || null; }
  let screen = opts.screen || "welcome";

  const go = s => { screen = s; render(); };
  const afterDiet = () => intakeShort() ? "grammar" : "home";   // intake-short: no home city question
  const nextAfterNeeds = () => draft.needs.includes("allergies") ? "allergens" : afterDiet();

  function render() {
    clearFooter();
    hideTabbar();
    app.innerHTML = "";
    const wrap = el(`<div class="onb"></div>`);
    if (opts.walk) { const out = el(`<button class="linkbtn" style="display:block;margin:0 0 10px auto">Leave the walk (nothing is saved)</button>`); out.addEventListener("click", () => leaveWalk()); wrap.appendChild(out); }

    if (screen === "welcome") {
      wrap.appendChild(el(`
        <div class="onb-card">
          <div class="hero-mark" style="margin-bottom:16px">${wordmark(36)}${lighthouse(48)}</div>
          <p>Not a fluency app. A get-ready-for-<i>this trip</i> app. A few quick questions and you'll get a plan timed to your departure.</p>
        </div>`));
      const btn = el(`<button class="btn">Plan my trip</button>`);
      btn.addEventListener("click", () => go("where"));
      wrap.appendChild(btn);
      // the reinstall door (Tom, 2026-07-25): login used to live only in Settings, BEHIND
      // the intake — a returning user had to redo onboarding just to reach the restore
      const signin = el(`<button class="linkbtn" style="margin-top:12px">Have an account? Sign in</button>`);
      signin.addEventListener("click", () => { if (opts.walk) { toast("On a real first open this goes to sign in."); return; } renderAuth("login", () => renderOnboarding()); });
      wrap.appendChild(signin);

    } else if (screen === "where") {
      wrap.appendChild(el(`<div class="onb-q">Where are you headed, and when?</div>`));
      wrap.appendChild(el(`<div class="onb-sub">This sets your regional Spanish and starts the countdown.</div>`));
      const chips = el(`<div class="chips"></div>`);
      DESTINATIONS.forEach(d => {
        const chip = el(`<button class="chip ${draft.destination === d.key ? "on" : ""}">
          <span class="chip-l">${d.flag} ${d.label}</span><span class="chip-d">${d.dialect} · ${d.blurb}</span></button>`);
        chip.addEventListener("click", () => { draft.destination = d.key; render(); });
        chips.appendChild(chip);
      });
      wrap.appendChild(chips);
      wrap.appendChild(el(`<div class="set-t" style="margin:18px 0 6px">Trip date</div>`));
      const date = el(`<input class="text-input" type="date" min="${todayStr()}" value="${draft.date}">`);
      date.addEventListener("change", () => { draft.date = date.value; refreshNext(); });
      wrap.appendChild(date);
      if (typeof tripLenOn === "function" && tripLenOn()) {   // the trip's length, beside its date (chat 12/11 §2, STAGED "trip-length")
        wrap.appendChild(el(`<div class="set-t" style="margin:18px 0 6px">${TRIP_LEN_WORDS.label}</div>`));
        wrap.appendChild(tripDaysStepper(() => draft.days || TRIP_DAYS_DEFAULT, v => { draft.days = v; }));
      }
      const next = el(`<button class="btn" id="onext" style="margin-top:18px" ${draft.destination && draft.date ? "" : "disabled"}>Continue</button>`);
      next.addEventListener("click", () => { if (draft.destination && draft.date) go(intakeShort() ? (returning ? "plan" : "needs") : "triptype"); });   // intake-short: the kind of trip, lodging and transport are not asked
      wrap.appendChild(next);
      function refreshNext() { const b = $("#onext"); if (b) b.disabled = !(draft.destination && draft.date); }

    } else if (screen === "triptype") {
      wrap.appendChild(el(`<div class="onb-q">What kind of trip is it?</div>`));
      const chips = el(`<div class="chips"></div>`);
      TRIP_TYPES.forEach(([key, label, desc]) => {
        const chip = el(`<button class="chip ${draft.tripType === key ? "on" : ""}">
          <span class="chip-l">${label}</span>${desc ? `<span class="chip-d">${desc}</span>` : ""}</button>`);
        chip.addEventListener("click", () => { draft.tripType = key; go("lodging"); });
        chips.appendChild(chip);
      });
      wrap.appendChild(chips);

    } else if (screen === "lodging") {
      wrap.appendChild(el(`<div class="onb-q">Where are you staying?</div>`));
      wrap.appendChild(el(`<div class="onb-sub">An apartment or Airbnb unlocks host and check-out phrases hotels don't need.</div>`));
      const chips = el(`<div class="chips"></div>`);
      LODGING_OPTIONS.forEach(o => {
        const on = draft.lodging.includes(o.key);
        const chip = el(`<button class="chip ${on ? "on" : ""}"><span class="chip-l">${o.label}</span></button>`);
        chip.addEventListener("click", () => {
          const i = draft.lodging.indexOf(o.key); i >= 0 ? draft.lodging.splice(i, 1) : draft.lodging.push(o.key); render();
        });
        chips.appendChild(chip);
      });
      wrap.appendChild(chips);
      const next = el(`<button class="btn" style="margin-top:18px">Continue</button>`);
      next.addEventListener("click", () => go("transport"));
      wrap.appendChild(next);

    } else if (screen === "transport") {
      wrap.appendChild(el(`<div class="onb-q">How will you get around?</div>`));
      wrap.appendChild(el(`<div class="onb-sub">Pick any. Each mode adds the phrases for tickets, stops, and reading the signs.</div>`));
      const chips = el(`<div class="chips"></div>`);
      TRANSPORT_OPTIONS.forEach(o => {
        const on = draft.transport.includes(o.key);
        const chip = el(`<button class="chip ${on ? "on" : ""}"><span class="chip-l">${o.label}</span></button>`);
        chip.addEventListener("click", () => {
          const i = draft.transport.indexOf(o.key); i >= 0 ? draft.transport.splice(i, 1) : draft.transport.push(o.key); render();
        });
        chips.appendChild(chip);
      });
      wrap.appendChild(chips);
      const next = el(`<button class="btn" style="margin-top:18px">Continue</button>`);
      // returning user already answered the account-scoped questions → straight to the plan
      next.addEventListener("click", () => go(returning ? "plan" : "needs"));
      wrap.appendChild(next);

    } else if (screen === "needs") {
      wrap.appendChild(el(`<div class="onb-q">Anything we should tailor for?</div>`));
      wrap.appendChild(el(`<div class="onb-sub">Pick any. Dietary needs get their own safety phrases. It's our specialty.</div>`));
      const chips = el(`<div class="chips"></div>`);
      needsList().forEach(([key, label]) => {
        const on = draft.needs.includes(key);
        const chip = el(`<button class="chip ${on ? "on" : ""}"><span class="chip-l">${label}</span></button>`);
        chip.addEventListener("click", () => {
          const i = draft.needs.indexOf(key); if (i >= 0) draft.needs.splice(i, 1); else { draft.needs.push(key); dietExclusive(draft.needs, draft.allergies, key, false); } render();
        });
        chips.appendChild(chip);
      });
      wrap.appendChild(chips);
      const next = el(`<button class="btn" style="margin-top:18px">Continue</button>`);
      next.addEventListener("click", () => go(nextAfterNeeds()));
      wrap.appendChild(next);

    } else if (screen === "allergens") {
      wrap.appendChild(el(`<div class="onb-q">Which allergies?</div>`));
      wrap.appendChild(el(`<div class="onb-sub">We'll drill the exact phrases to keep you safe at the table.</div>`));
      const chips = el(`<div class="chips"></div>`);
      allergenList().forEach(a => {
        const on = draft.allergies.includes(a.key);
        const chip = el(`<button class="chip ${on ? "on" : ""}"><span class="chip-l">${allergenLabel(a)}</span></button>`);
        chip.addEventListener("click", () => {
          const i = draft.allergies.indexOf(a.key); if (i >= 0) draft.allergies.splice(i, 1); else { draft.allergies.push(a.key); dietExclusive(draft.needs, draft.allergies, a.key, true); } render();
        });
        chips.appendChild(chip);
      });
      wrap.appendChild(chips);
      const next = el(`<button class="btn" style="margin-top:18px">Continue</button>`);
      next.addEventListener("click", () => {
        // intake-short: "Food allergies" with no allergy named does nothing, so it is not kept (the plan screen then makes no promise about it)
        if (intakeShort() && !draft.allergies.length) { const i = draft.needs.indexOf("allergies"); if (i >= 0) draft.needs.splice(i, 1); }
        go(afterDiet());
      });
      wrap.appendChild(next);

    } else if (screen === "home") {
      // HOME CITY (intake fix, 2026-09-08): the first personalized frame ("Soy de ___") fills from it
      wrap.appendChild(el(`<div class="onb-q">Where are you from?</div>`));
      wrap.appendChild(el(`<div class="onb-sub">Your city or country, the way you'd say it to a stranger. It fills "Soy de ___" later.</div>`));
      const inp = el(`<input class="text-input" type="text" autocomplete="off" placeholder="New York" value="${draft.home || ""}">`);
      inp.addEventListener("input", () => { draft.home = inp.value; });
      wrap.appendChild(inp);
      const next = el(`<button class="btn" style="margin-top:18px">Continue</button>`);
      next.addEventListener("click", () => go("grammar"));
      wrap.appendChild(next);
      const skip = el(`<button class="btn-quiet" style="margin-top:10px">Skip for now</button>`);
      skip.addEventListener("click", () => go("grammar"));
      wrap.appendChild(skip);
    } else if (screen === "grammar") {
      // THE INTAKE GRAMMAR FIELD (ruling 2026-09-06): framed as grammar, not identity
      wrap.appendChild(el(`<div class="onb-q">Spanish adjectives change with the speaker. Which forms should we teach you?</div>`));
      const chips = el(`<div class="chips chips-col"></div>`);
      GRAMMAR_OPTIONS.forEach(g => {
        const chip = el(`<button class="chip ${draft.grammar === g.key ? "on" : ""}"><span class="chip-l">${g.label}</span></button>`);
        chip.addEventListener("click", () => { draft.grammar = g.key; render(); });
        chips.appendChild(chip);
      });
      wrap.appendChild(chips);
      wrap.appendChild(el(`<div class="onb-sub" style="margin-top:12px">This only affects how a few phrases are worded. Neutral forms are understood everywhere.</div>`));
      const next = el(`<button class="btn" style="margin-top:18px" ${draft.grammar ? "" : "disabled"}>Continue</button>`);
      next.addEventListener("click", () => go(isStaged("intake-known") ? "known" : "placement"));   // the level quiz retires for the Known screen (chat 11/1, STAGED intake-known)
      wrap.appendChild(next);
    } else if (screen === "known") {
      // THE KNOWN SCREEN (chat 11/1, STAGED "intake-known"): one screen in the level quiz's place; the Learn tab is the list, marking there is the one way
      wrap.appendChild(el(`<div class="onb-q">Already know some Spanish?</div>`));
      wrap.appendChild(el(`<div class="onb-sub" style="margin-top:10px">Swipe any session on the Learn tab and mark it Known. It will not be taught or reviewed. Remove Known brings it back.</div>`));
      const next = el(`<button class="btn" style="margin-top:18px">Got it</button>`);
      next.addEventListener("click", () => { if (opts.preview) { showTabbar("profile"); renderProfile(); return; } draft.level = draft.level || "new"; go("plan"); });
      wrap.appendChild(next);
    } else if (screen === "placement") {
      const q = PLACEMENT[draft.pIdx];
      wrap.appendChild(el(`<div class="onb-sub">Quick check (${draft.pIdx + 1}/${PLACEMENT.length}), no studying, just tap.</div>`));
      wrap.appendChild(el(`<div class="onb-q">What does this mean?</div>`));
      wrap.appendChild(el(`<div class="prompt">${q.es}</div>`));
      const choices = el(`<div class="choices"></div>`);
      shuffle(q.opts.slice()).forEach(opt => {
        const c = el(`<button class="choice">${opt}</button>`);
        c.addEventListener("click", () => {
          if (opt === q.answer) draft.pScore++;
          if (draft.pIdx < PLACEMENT.length - 1) { draft.pIdx++; render(); }
          else { draft.level = draft.pScore <= 1 ? "new" : draft.pScore <= 3 ? "some" : "confident"; go("plan"); }
        });
        choices.appendChild(c);
      });
      wrap.appendChild(choices);

    } else if (screen === "plan") {
      const d = destInfo(draft.destination);
      const days = Math.max(0, daysUntil(draft.date));
      const weeks = Math.max(1, Math.round(days / 7));
      const cram = days > 0 && days < 14;
      const dietary = draft.needs.includes("gluten_free") || draft.needs.includes("celiac") || draft.needs.includes("lactose_free") || draft.needs.includes("vegetarian") || draft.needs.includes("allergies");
      const outcomes = [];
      if (dietary) outcomes.push("order food that's safe for your diet");
      outcomes.push("order food and drinks like a regular", "handle taxis and the bill", "navigate markets and directions");   // Code's draft, live v671 (chat's voice pass owed): the hotel desk has no session (ruled 11/21)
      if (draft.needs.includes("chat") && !intakeShort()) outcomes.push("chat with locals and bartenders");
      outcomes.push("recover when a conversation goes sideways");
      const sessions = cram ? Math.max(6, days) : 24;
      // §5.3 returning-user seam: acknowledge the record and the faded state together, once.
      const prior = _priorArchived(), cur = _currentLangStrength();
      if (returning && prior && cur != null && cur < prior.readinessAtDeparture - 5) {
        wrap.appendChild(el(`<div class="onb-seam">${destInfo(prior.destination).label}: ${prior.readinessAtDeparture}%. Your Spanish has faded to about ${cur}% since, but with that foundation you'll rebuild far faster than you built it.</div>`));
      }
      wrap.appendChild(el(`
        <div class="onb-card plan">
          <div class="onb-emoji">${d.flag}</div>
          <h2>${days <= 0 ? "Your trip is here!" : cram ? `${days} days until ${d.label}, cram mode on` : `${weeks} weeks until ${d.label}`}</h2>
          ${isStaged("the-plan") && days > 0 ? `<p class="plan-line">${planLine(days)}</p><p>By departure you'll be able to:</p>` : `<p>Here's your trip-ready path: <b>~${sessions} sessions</b>, about <b>6 minutes a day</b>. By departure you'll be able to:</p>`}
          <ul class="plan-list">${outcomes.map(o => `<li>${o}</li>`).join("")}</ul>
          <p class="onb-dim">All in ${d.dialect}. Change anything later in ${intakeShort() ? "Profile" : "Settings"}.</p>
        </div>`));
      const btn = el(`<button class="btn">Start my first lesson →</button>`);
      btn.addEventListener("click", finish);
      wrap.appendChild(btn);
    }
    app.appendChild(wrap);
  }

  function finish() {
    if (opts.walk) return leaveWalk("That is the intake. Nothing was saved. A real one opens the first session next.");
    const d = destInfo(draft.destination);
    const newProfile = {
      destination: draft.destination, tripDate: draft.date, tripDays: (typeof tripLenOn === "function" && tripLenOn()) ? (draft.days || TRIP_DAYS_DEFAULT) : undefined,
      tripType: draft.tripType, needs: draft.needs, allergies: draft.allergies,
      level: draft.level || "new", lodging: draft.lodging, transport: draft.transport,
      home: (draft.home || "").trim(), grammar: draft.grammar || "neutral",
      dateSetAt: todayStr()   // the plan starts at the later of the date set and 42 days out (chat 11/7)
    };
    snapshotActive();                          // stash the trip we're leaving
    state.active = draft.destination;
    applyTrip(draft.destination);              // load existing progress for this destination (if any)
    state.profile = newProfile;                // refresh the plan with the new answers
    save(); rebuildDeck();
    // the level quiz no longer seeds progress (Tom 10/31): everyone starts at zero and marks Known on the Learn tab
    toast(`¡Vamos! ${d.flag} ${Math.max(0, daysUntil(draft.date))} days to go`);
    const first = DECK.stages[0] && DECK.stages[0].lessons[0];
    const fresh = Object.keys(state.lessons).length === 0;
    (first && fresh) ? startLesson(first) : renderHome();   // new trip → straight into L1; returning → map
  }
  render();
}
