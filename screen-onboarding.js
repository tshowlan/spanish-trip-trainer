/* ============================== ONBOARDING ============================== */
/* ---- Tripfluent onboarding config ---- */
const DESTINATIONS = [
  { key: "mexico", label: "Mexico", flag: "🇲🇽", dialect: "Mexican Spanish", blurb: "Oaxaca, CDMX & beyond", tz: "America/Mexico_City" },
  { key: "spain", label: "Spain", flag: "🇪🇸", dialect: "Castilian Spanish", blurb: "Barcelona, Madrid & beyond", tz: "Europe/Madrid" }
];
const destInfo = k => DESTINATIONS.find(d => d.key === k) || DESTINATIONS[0];
/* FLAGS, DRAWN (Tom 12/21: "to not make it AI slop we shouldnt use emojis lets look at other options", "We may need to redo flags throughout
   the app"). An emoji flag is the phone's own drawing, glossy and different on every system. These are flat, cut round, in the flag's own
   colours. Spain without its arms; Mexico with a plain mark where the eagle sits, so it is not read as Italy. Used by the intake only, so far. */
// A flag beside a name, anywhere outside the intake (SHIPPED v756, Tom 12/21: "Yea lets swap the emoji flags elsewhere", 12/28: "Yes ship
// the drawn flags"): the drawn flag at the size of the words. The emoji in DESTINATIONS is read only by the old intake, until the new one ships.
function flagMark(key, size) {
  const d = destInfo(key);
  return destFlagSvg(d.key, size || 16).replace('class="flag-art"', 'class="flag-art flag-in"');
}
/* SHARED WITH THE TRIP PROFILE EDITOR (Tom 12/21: "Lets adjust the trip profile to adopt the same style as we just made for the intake"):
   the trip date on its line, and the dietary choices as two groups of small round choices. One drawing, two screens. */
function tripDateLine(get, set, min) {   // the phone's own date picker is the input, laid unseen over the row: a tap anywhere opens it
  const said = iso => { const dd = new Date(iso + "T00:00:00"); return isNaN(dd) ? "" : dd.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }); };
  const v0 = get() || "";
  const row = el(`<div class="wh-w"><span class="wh-wl">Trip date</span><span class="wh-wr"><span class="wh-wv${v0 ? "" : " none"}">${v0 ? said(v0) : "Choose a date"}</span>${icon("caret-right", 14)}</span></div>`);
  const date = el(`<input class="wh-date-in" type="date" aria-label="Trip date"${min ? ` min="${min}"` : ""} value="${v0}">`);
  date.addEventListener("click", () => { try { if (date.showPicker) date.showPicker(); } catch (e) { /* the tap itself opens it where showPicker is refused */ } });
  date.addEventListener("change", () => { set(date.value); const v = row.querySelector(".wh-wv"); v.textContent = date.value ? said(date.value) : "Choose a date"; v.classList.toggle("none", !date.value); });
  row.appendChild(date);
  return row;
}
function dietBubbleGroups(needs, allergies, rerender) {   // both arrays are changed in place; Food allergies is kept in step with whether an allergy is named
  const pill = (label, on, tap) => { const p = el(`<button class="al-pill${on ? " on" : ""}"></button>`); p.textContent = label; p.addEventListener("click", () => { tap(); const has = allergies.length > 0, i = needs.indexOf("allergies"); if (has && i < 0) needs.push("allergies"); if (!has && i >= 0) needs.splice(i, 1); rerender(); }); return p; };
  const g1 = el(`<div class="dn-group"><div class="pl-k">Dietary needs</div><div class="al-pills"></div></div>`);
  needsList().filter(([key]) => key !== "allergies" && key !== "chat").forEach(([key, label]) => g1.lastElementChild.appendChild(pill(label, needs.includes(key), () => { const i = needs.indexOf(key); if (i >= 0) needs.splice(i, 1); else { needs.push(key); dietExclusive(needs, allergies, key, false); } })));
  g1.appendChild(el(`<div class="need-note dn-note">${needs.includes("celiac") ? "Celiac already covers gluten-free." : "\u00a0"}</div>`));   // the line's room is always kept, so nothing below moves when it shows
  const g2 = el(`<div class="dn-group"><div class="pl-k">Allergies</div><div class="al-pills"></div></div>`);
  allergenList().forEach(a => g2.lastElementChild.appendChild(pill(allergenLabel(a), allergies.includes(a.key), () => { const i = allergies.indexOf(a.key); if (i >= 0) allergies.splice(i, 1); else { allergies.push(a.key); dietExclusive(needs, allergies, a.key, true); } })));
  return [g1, g2];
}
function destFlagSvg(key, size) {
  const body = key === "mexico"
    ? `<rect width="64" height="64" fill="#f4f1e8"/><rect width="21.4" height="64" fill="#006847"/><rect x="42.6" width="21.4" height="64" fill="#ce1126"/><circle cx="32" cy="30.5" r="4.6" fill="#8c6a3f"/><path d="M25.5 35a6.5 6.5 0 0 0 13 0" fill="none" stroke="#006847" stroke-width="2" stroke-linecap="round"/>`
    : `<rect width="64" height="64" fill="#aa151b"/><rect y="16" width="64" height="32" fill="#f1bf00"/>`;
  return `<svg class="flag-art" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${body}</svg>`;
}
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
/* SAID PLAINLY (Tom 12/22, inside "intake-short" since 12/28): "do we think people will understand that this is for gendered language without us
   saying it? Are there other words more obvious to use then Cansado? Alergico makes sense considering the previous screen". Code's
   suggestion, which he agreed to ("Yes im aligned with the suggestion for the adjective screen on gendered naming"): one line under the
   question that says who says which, and vegetariano for cansado (cansado is in no session; vegetariano is taught and follows the dietary
   screen). The 9/6 ruling framed this as grammar, not identity: "usually" keeps it a fact about the language. Words are Code's draft (ledger). */
const formsPlain = () => intakeShort();   // settled 12/28 and folded into intake-short (was the switch intake-forms-plain)
const FORMS_PLAIN_LINE = "Men usually say al\u00e9rgico, women al\u00e9rgica.";
/* 12/23 to 12/28, THE TWO PICKS, SETTLED. Each choice stands on its own row with a line under it (Tom 12/23: "can we put the blurbs below the
   pills so under alergico it says men usually use o- forms, and below -a forms say women usually use -a forms"). Two things were compared on
   the screen's bar, the line under each (use -o forms, or say al\u00e9rgico) and the buttons (chat's ruling was the words alone: "-o forms and
   -a forms are textbook notation the learner has not met"). Tom 12/28: "lets do 'use -o forms' for the line under each and 'with -o forms'
   for the buttons". His ear outranks; the other sides are deleted. */
const grammarOptions = () => !formsPlain() ? GRAMMAR_OPTIONS : [
  { key: "o",       label: "-o forms (al\u00e9rgico, vegetariano)" },
  { key: "a",       label: "-a forms (al\u00e9rgica, vegetariana)" },
  { key: "neutral", label: "Neutral where possible (tengo alergia)" }
];
const grammarHint = key => key === "o" ? "Men usually use -o forms" : key === "a" ? "Women usually use -a forms" : "";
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
// (NEED_SMALL left at v750: the small line lives in dietBubbleGroups now)   // CODE'S DRAFT (intake-chip-lines). True to the deck: a celiac learner is served every gluten line (engine.js glutenAnswer) plus the celiac ones
/* THE INTAKE, CUT TO WHAT DOES SOMETHING (Tom 12/20, STAGED "intake-short"): measured 12/19, four questions changed nothing in Spain's
   sessions: the kind of trip, where you stay, how you get around (their sessions sat in the old chapters, off since v623) and where you are
   from (no live line uses it); the "chat with locals" chip only added a line to the plan screen. They leave the intake and the Profile editor.
   What stays does something: where and when, the dietary answers, the allergies, the adjective forms (the bathroom door, the allergy note,
   Soy vegetariano / vegetariana), the Known line. Saved answers are never erased: the fields simply stop being asked. */
const intakeShort = () => typeof isStaged === "function" && isStaged("intake-short");
// A drawing picked in the Test Lab (Tom 12/20: the welcome and the plan page are each drawn more than one way, for his pick on his phone).
// A learner never has a pick stored, so the default drawing is what a staged switch shows until one is chosen.
const labPick = (k, d) => { try { return localStorage.getItem("sts_pick_" + k) || d; } catch (e) { return d; } };
const _monthDay = iso => { const d = new Date(iso + "T00:00:00"); return isNaN(d) ? "" : d.toLocaleDateString("en-US", { month: "long", day: "numeric" }); };
/* THE PLAN PAGE, REDRAWN (Tom 12/20, STAGED "intake-plan", two drawings): "I like how we are telling people what they'll be able to do and
   what it takes. But I think we can more specifically state what the structure of the app is and the purpose", and "do we need to tell them
   about their goal with the time like Chapter 2 session 10? And if they get farther even better". The page names the goal for the date (the
   Learn tab's FOR THE TRIP line, said in words) and the two chapters, read from the deck this learner will be served. The chapter lines are
   CODE'S DRAFT from Tom's own words; chat's pass is owed. Chapter 3 is not drawn: it is not built, and the intake promises nothing that is not there. */
/* v745 (Tom 12/20, after seeing v744): one page was "def way too much", so the chapters always get their own page; "Lets also not recreate the
   descriptions of the chapters. Lets use the descriptions we have in the learn section" (my two lines are gone: the page reads each
   chapter's title and line from the deck, the ones Learn prints); chapter 3 is drawn from the pack's `flow.upcoming`; the tiles left for
   two other drawings; the checkmarks came back as one fixed list about the whole app, never the goal (CODE'S DRAFT, to workshop). */
/* v746 (Tom 12/21): path picked; the checkmarks sit on the chapters page ("It makes sense to show the structure of how your taught and info on what
   the content is included"); "should we include an and more... to be fair we do include much more like how to read signs": the signs get a line of
   their own and a quiet last line says there is more. All CODE'S DRAFT. */
// THE SWIPE, DRAWN ONCE: the intake's Known screen and the screen after a first perfect session (knownTipScreen) show the same row
function knownDemo() {
  const first = (typeof DECK !== "undefined" && DECK && DECK.stages[0] && DECK.stages[0].lessons[0]) || null;
  const cnt = first ? (first.items || []).filter(it => !it.card).length : 7;
  return el(`<div class="kn-demo" aria-hidden="true"><div class="kn-cap">On the Learn tab</div><div class="kn-clip"><div class="lesson kn-row">
    <span class="caret-new">${icon("caret-right", 13)}</span>
    <div class="lmain"><div class="lname-row"><span class="lname">${first ? first.title : "First words"}</span></div><div class="lmeta">${cnt} ${first && first.wordsSession ? "words" : "phrases"}</div></div>
    <span class="chev">${icon("caret-right", 15)}</span>
    <span class="lesson-known">Known</span><span class="kn-tap"></span>
  </div></div></div>`);
}
/* KNOWN'S THIRD TEACHING, AS A SCREEN OF ITS OWN (Tom 12/22, STAGED "known-reminder"). The Good to know line under the session's rows was
   not liked ("I dont like the design of the good to know on the end ceremony"); his ask: "another screen like in the intake that has the
   good to know and swipe example and put it after the last exercise and before the ceremony". So: the intake's Known screen again, with
   the swipe drawing, one button, then the session's end as always. The session is already recorded when this shows. Words: chat's 12/22
   sentence split over the title and the line, and the intake's settled line. */
function knownTipScreen(after) {
  const app = $("#app"); clearFooter(); if (typeof hideTabbar === "function") hideTabbar();
  document.body.classList.remove("in-runner");
  app.innerHTML = ""; window.scrollTo(0, 0);
  const wrap = el(`<div class="onb kn-tip"></div>`);
  // Tom 12/23: "lets put the good to know below every answer right and lets say Great work! Every answer right." The label then leads its own
  // sentence, and the swipe drawing (which carries a small label of its own) comes after it, so two small labels never sit one on the other.
  wrap.appendChild(el(`<div class="onb-q">Great work! Every answer right.</div>`));
  wrap.appendChild(el(`<div class="pl-k kn-tip-k">Good to know</div>`));
  wrap.appendChild(el(`<div class="onb-sub kn-tip-s">If you already know what's coming, swipe a session on the Learn tab and mark it Known. It won't be taught or reviewed.</div>`));
  wrap.appendChild(knownDemo());
  app.appendChild(wrap);
  const f = footer(""); f.classList.add("onb-foot");
  const btn = el(`<button class="btn">Continue</button>`);
  btn.addEventListener("click", () => { clearFooter(); after(); });
  f.appendChild(btn);
  wrap.style.paddingBottom = (f.offsetHeight + 20) + "px";
}
const PLAN_CHECKS = ["Order food and drinks, and pay", "Ask for what you need in a shop or on the street", "Catch prices and times when you hear them", "Be polite, and sound like yourself"];   // four (Tom 12/21: "5 checkmark bullets is too long... We can remove the line about signs, that can just be for more along the way")
const PLAN_CHECKS_MORE = "And more along the way.";
/* THE MINUTES A SESSION TAKES, MEASURED (chat 12/22: "only if six is the measured average... Code confirms the figure or fills the measured one").
   Tom's record on 12/22: 27 timed chapter sessions, middle one 3.5 minutes, average 3.8, half of them between 1.6 and 5.4. So four, not six.
   Shown as ~4 (Tom 12/22: "I dont like the about next to 6. Can we do a Tilda ~ instead"). His record is one practised learner's. */
const PLAN_MINUTES = 4;
const PLAN_CHECK_DIET = "Order around your dietary needs, and pay";   // chat 12/22: the app teaches the asking; it cannot promise the food. Was "Order food that is safe for you, and pay"   // takes the first line's place for a learner with a dietary answer
function planChaptersFor(draft) {   // the chapters as this learner will be served them: the deck is built for the draft, read, and put back. Nothing is saved.
  const keepP = state.profile, keepA = state.active; let out = [];
  // A PACK NOT YET IN CHAPTERS READS SPAIN'S (Tom 12/21: "When I select Mexico the how Tripfluent is built screen somehow falls back to the old
  // chapter format with survival kit. It will follow the Spain form. We dont have to build Mexico to match, lets just make it say so on the
  // intake"). Mexico's pack still has the old stages, so the intake's two plan pages are read from Spain's deck for it. OWED BEFORE THE INTAKE
  // SHIPS TO ANYONE CHOOSING MEXICO: the pack itself in chapters, or these pages promise sessions it does not have.
  const hasFlow = k => typeof CONTENT !== "undefined" && CONTENT[k] && CONTENT[k].flow && CONTENT[k].flow.chapters;
  const dest = hasFlow(draft.destination) ? draft.destination : "spain";
  try {
    state.profile = { destination: dest, tripDate: draft.date, needs: draft.needs.slice(), allergies: draft.allergies.slice(), lodging: [], transport: [], grammar: draft.grammar || "neutral", level: "new", home: "" };
    state.active = dest; rebuildDeck();
    const chs = DECK.stages.filter(st => st.pass == null || st.pass <= 1);
    out = chs.map(st => ({ title: st.title, blurb: st.blurb || "", n: st.lessons.filter(l => !l.bonus).length }));
    out.titles = chs.flatMap(st => st.lessons.filter(l => !l.bonus).map(l => l.title));   // each session's name as Learn's row shows it, in order (chat 12/22 §2: the two a day note names the session, never a number)
    const pk = (typeof activePack === "function") ? activePack() : null;
    out.coming = (pk && pk.flow && pk.flow.upcoming) ? pk.flow.upcoming.map(c => ({ title: c.title, blurb: c.blurb || "", coming: true })) : [];   // chapters named before they are built
  } catch (e) { console.warn("plan page: the deck for these answers could not be read", e); }
  finally { state.profile = keepP; state.active = keepA; try { rebuildDeck(); } catch (e) { console.warn("plan page: the deck could not be put back", e); } }
  return out;
}
function planGoal(chapters, days) {   // the same sum as the Learn tab's FOR THE TRIP line: one session a day from the later of today and six weeks out, capped at the two chapters
  const total = chapters.reduce((t, c) => t + c.n, 0), first = chapters[0] ? chapters[0].n : 0;
  const goalN = Math.max(1, Math.min(total, Math.min(Math.max(1, days), 42)));
  const whole = goalN >= total;
  const at = whole ? chapters.length - 1 : goalN <= first ? 0 : 1;
  const words = whole ? (chapters.length > 1 ? "Chapter 1 and Chapter 2" : "Chapter 1") : goalN === first ? "All of Chapter 1" : at === 0 ? `Chapter 1, session ${goalN}` : `Chapter 2, session ${goalN - first}`;
  return { goalN, total, whole, at, words };
}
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
  if (opts.seed) Object.assign(draft, opts.seed);   // the Test Lab opens one screen straight in with answers already given
  // §2.1: level and dietary/allergies are ACCOUNT-scoped — a returning user making a new trip
  // carries them forward and only answers the trip-scoped questions (type, lodging, transport).
  const prior = opts.walk ? null : priorAccountAnswers();
  const returning = !!prior;
  const leaveWalk = said => { if (typeof labWalkBarOff === "function") labWalkBarOff(); if (typeof renderTopbar === "function") renderTopbar(); showTabbar("profile"); renderProfile(); if (said) toast(said); };
  if (returning) { draft.level = prior.level; draft.allergies = prior.allergies.slice(); draft.needs = prior.needs.slice(); draft.home = prior.home || ""; draft.grammar = prior.grammar || null; }
  let screen = opts.screen || "welcome";

  const trail = [];   // the screens passed, for Back (STAGED "intake-back")
  const go = s => { trail.push(screen); screen = s; render(); };
  const goBack = () => { if (trail.length) { screen = trail.pop(); render(); } else if (opts.walk) leaveWalk(); };   // a screen opened straight in from the Test Lab goes back to it
  const welcomePick = () => intakeShort() ? "c" : "";   // C picked (Tom 12/20: "Intake first screen, I like C"); the lighthouse and photo drawings left at v746
  const planPick = () => intakeShort() ? "b" : "";   // the one-page drawing left at v745 (Tom: "def way too much")
  const toPlan = () => (planPick() && !returning) ? "how" : "plan";   // how the app is built gets its own page before the plan
  const afterDiet = () => intakeShort() ? "grammar" : "home";   // intake-short: no home city question
  const allergyHere = () => intakeShort();   // which allergies is asked on the dietary screen itself
  const nextAfterNeeds = () => (draft.needs.includes("allergies") && !allergyHere()) ? "allergens" : afterDiet();

  function render() {
    clearFooter();
    hideTabbar();
    if (intakeShort()) { const fl = document.querySelector(".stat.streak"); if (fl) fl.style.display = "none"; }   // no flame on the intake, for a returning learner either (Tom 12/21); renderTopbar puts it back
    app.innerHTML = "";
    const wrap = el(`<div class="onb"></div>`);
    const fullHello = screen === "welcome" && !!welcomePick();
    const top = el(`<div class="onb-top"></div>`);
    if (intakeShort() && (trail.length || opts.walk) && screen !== "welcome") {   // Back (Tom 12/20: "should we include a back button?"): every screen after the welcome; answers already given are kept
      const bk = el(`<button class="onb-back" aria-label="Back">${icon("caret-left", 16)}<span>Back</span></button>`); bk.addEventListener("click", goBack); top.appendChild(bk);
    }
    // (the walk's Leave link left at v747: the Test Lab's bar over the walk carries Back to the Test Lab, so the screen is drawn as a real one)
    if (top.children.length && !fullHello) wrap.appendChild(top);

    if (fullHello) {
      /* THE WELCOME, A CEREMONY (Tom 12/20, STAGED "intake-welcome", two drawings): "I want the first screen to be more ceremonious. Welcome to
         Tripfluent, more full screen experience. Like the whoop intro". The whole screen, no top bar; the words low, the button at the bottom.
         A: the lighthouse and its lantern's light. B: a photo of the place, fading into the ground. The words are today's, placed, not rewritten.
         C (v744, the default): the Whoop screen itself, which Tom sent after seeing A and B described: no picture at all. "Welcome to", the
         wordmark and the line, centred in the middle of the screen on a quiet slanted wash of the app's blue; one button at the bottom.
         Only opacity moves, and what fades in keeps its layer (will-change), so nothing shifts when a fade ends on iPhone. */
      /* v746, settled by Tom 12/21: "lets def use lato for welcome to"; "I like the plain option for this trip not bold or slanted"; and his
         question, "Should get-ready-for-this trip app have a dash between this and trip too?": yes. Words joined to describe the noun after them
         are hyphened all the way through; the gap was there only because the slant set "this trip" apart, and plain it reads as a slip. */
      wrap.classList.add("onb-hello-wrap");
      /* v751 (Tom 12/21: "The slide in is def at least 1.6 secs though I think the animation looks a bit choppy/jittery at the end"). Speeds are
         1.6, 2.0, 2.4. The jitter, as I read it (unseen, unmeasured): the words were moved by `left`, which the phone can only place on whole
         screen dots, so in the slow last part of the slide they stepped dot by dot. Now they ride a layer (transform), which moves between
         dots, and they KEEP that layer for good (will-change, and the last frame holds its transform), so nothing is handed from layer to
         page when the slide ends. The `left` version stays as a pick to compare. */
      const ohDur = 1600;   // settled (Tom 12/22: "For the words slide in lets go with 1.6 and smooth looks great"); the speeds, the `left` version and the plain fade left at v752
      const hello = el(`<div class="onb-hello w-c">
        <div class="oh-ground"></div>
        <div class="oh-words oh-slide oh-tf" style="--oh-dur:${ohDur}ms">
          <div class="oh-kicker oh-fl">Welcome to</div>
          <div class="oh-name oh-fr">${wordmark(44)}</div>
          <p class="oh-line"><span class="oh-fl">Not a fluency app.</span><span class="oh-fr">A get-ready-for-this-trip app.</span></p>
          <p class="oh-small oh-in" style="animation-delay:.15s;animation-duration:${ohDur}ms">A few quick questions, then a plan timed to your trip.</p>
        </div>
        <div class="oh-foot oh-in" style="animation-delay:${Math.round(ohDur * .75)}ms">
          <button class="btn">Plan my trip</button>
          <button class="linkbtn" style="margin-top:10px">Have an account? Sign in</button>
        </div>
      </div>`);
      hello.querySelector(".btn").addEventListener("click", () => go("where"));
      hello.querySelector(".oh-foot .linkbtn").addEventListener("click", () => { if (opts.walk) { toast("On a real first open this goes to sign in."); return; } renderAuth("login", () => renderOnboarding()); });
      wrap.appendChild(hello);

    } else if (screen === "welcome") {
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
      wrap.appendChild(el(`<div class="onb-sub">${intakeShort() ? "This sets your language and starts the countdown." : "This sets your regional Spanish and starts the countdown."}</div>`));   // Tom 12/21: "Can we say this set your language since I plan to add more languages as well"; "sets your language and starts the countdown is right"
      /* THE COUNTRY: ROUND FLAGS, IN THE MIDDLE (Tom 12/21: "For the country I like the flags"; "should we center the flag circles since it looks
         like there should be more than 2 when they are on the left"). The rows drawing and the tiles left at v748. What fills the circle is still
         open: a drawn flag (the default), the country's two letters, or the emoji as it was. */
      if (intakeShort()) {
        const rowF = el(`<div class="wh-flags"></div>`);
        DESTINATIONS.forEach(d => {   // drawn flags (Tom 12/21: "Lets do drawn flags"); the letters and the emoji left at v749
          const b = el(`<button class="wh-flag${draft.destination === d.key ? " on" : ""}"><span class="wh-ring">${destFlagSvg(d.key, 62)}</span><span class="wh-n">${d.label}</span></button>`);
          b.addEventListener("click", () => { draft.destination = d.key; render(); });
          rowF.appendChild(b);
        });
        wrap.appendChild(rowF);
        const cur = DESTINATIONS.find(d => d.key === draft.destination);
        wrap.appendChild(el(`<div class="wh-said">${cur ? `${cur.dialect} \u00b7 ${cur.blurb}` : "\u00a0"}</div>`));
      } else {
      const chips = el(`<div class="chips"></div>`);
      DESTINATIONS.forEach(d => {
        const chip = el(`<button class="chip ${draft.destination === d.key ? "on" : ""}">
          <span class="chip-l">${d.flag} ${d.label}</span><span class="chip-d">${d.dialect} · ${d.blurb}</span></button>`);
        chip.addEventListener("click", () => { draft.destination = d.key; render(); });
        chips.appendChild(chip);
      });
      wrap.appendChild(chips);
      }
      /* THE TRIP DATE, ON A LINE (Tom 12/21: "It seems basic and then the data is very far to the left with a lot of space on the right. Maybe we
         just remove the bar outline"; then "Line for the trip date"; the row drawing left at v749). The label, then the date in words on the
         ground with a hairline under it. The phone's own date picker is the same input, laid unseen over the row, so a tap anywhere opens it.
         THE LENGTH IN THE MIDDLE (STAGED "intake-len-mid"): "Can I see trip length - days + be centered". */
      const lenOn = typeof tripLenOn === "function" && tripLenOn();
      if (intakeShort()) {
        const when = el(`<div class="wh-when wh-line"></div>`);
        when.appendChild(tripDateLine(() => draft.date, v => { draft.date = v; refreshNext(); }, todayStr()));
        if (lenOn) { const r2 = el(`<div class="wh-w wh-mid"><span class="wh-wl">${TRIP_LEN_WORDS.label}</span></div>`); r2.appendChild(tripDaysStepper(() => draft.days || TRIP_DAYS_DEFAULT, v => { draft.days = v; })); when.appendChild(r2); }   // in the middle (Tom 12/21: "Trip length lets keep in the middle")
        wrap.appendChild(when);
      } else {
      const date = el(`<input class="text-input" type="date" min="${todayStr()}" value="${draft.date}">`);
      wrap.appendChild(el(`<div class="set-t" style="margin:18px 0 6px">Trip date</div>`));
      date.addEventListener("change", () => { draft.date = date.value; refreshNext(); });
      wrap.appendChild(date);
      if (lenOn) {   // the trip's length, beside its date (chat 12/11 §2, STAGED "trip-length")
        wrap.appendChild(el(`<div class="set-t" style="margin:18px 0 6px">${TRIP_LEN_WORDS.label}</div>`));
        wrap.appendChild(tripDaysStepper(() => draft.days || TRIP_DAYS_DEFAULT, v => { draft.days = v; }));
      }
      }
      const next = el(`<button class="btn" id="onext" style="margin-top:18px" ${draft.destination && draft.date ? "" : "disabled"}>Continue</button>`);
      next.addEventListener("click", () => { if (draft.destination && draft.date) go(intakeShort() ? (returning ? toPlan() : "needs") : "triptype"); });   // intake-short: the kind of trip, lodging and transport are not asked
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
      wrap.appendChild(el(`<div class="onb-sub">${intakeShort() ? "Pick as many as you'd like or none. What you pick here gets its own lines in the table sessions." : "Pick any. Dietary needs get their own safety phrases."} It's our specialty.</div>`));   // Tom 12/21: "lets go with the option that pick as many as you'd like"
      /* EVERY CHOICE AT ONCE (Tom 12/21: "lets figure out a way to show all the selections on the page at one time. Should they all be bubbles",
         then "I like the bubbles for the allergies page"). Two groups of small round choices, nothing hidden: the dietary needs, then the
         allergies. Food allergies is no longer a choice of its own: naming an allergy is the choice (the saved answer is the same). Celiac's
         small line shows when it is picked. The tiles with the allergies opening under one of them left at v750; the old tiles below are
         only what the intake shows while intake-short is off. */
      if (intakeShort()) dietBubbleGroups(draft.needs, draft.allergies, render).forEach(g => wrap.appendChild(g));
      else {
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
      }
      const next = el(`<button class="btn" style="margin-top:18px">Continue</button>`);
      next.addEventListener("click", () => {
        if (intakeShort() && !draft.needs.includes("allergies")) draft.allergies = [];   // Food allergies unpicked after going Back: the allergies named under it go with it
        if (allergyHere() && !draft.allergies.length) { const i = draft.needs.indexOf("allergies"); if (i >= 0) draft.needs.splice(i, 1); }   // picked, none named: not kept (as on the screen it replaces)
        go(nextAfterNeeds());
      });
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
      if (intakeShort()) {   // bubbles, settled, at the size named Bigger (Tom 12/22: "I like the bigger option not biggest for the adjective pills")
        const plain = formsPlain();   // each choice stands on its own row with its line under it (Tom 12/23); the line under the question left with that
        const pills = el(`<div class="al-pills gr-pills gr-b${plain ? " gr-rows" : ""}"></div>`);
        grammarOptions().forEach(g => {
          const p = el(`<button class="al-pill${draft.grammar === g.key ? " on" : ""}"></button>`); p.textContent = g.label; p.addEventListener("click", () => { draft.grammar = g.key; render(); });
          if (!plain) return pills.appendChild(p);
          const row = el(`<div class="gr-opt"></div>`), hint = grammarHint(g.key); row.appendChild(p);
          if (hint) { const h = el(`<div class="gr-hint"></div>`); h.textContent = hint; row.appendChild(h); }
          pills.appendChild(row);
        });
        wrap.appendChild(pills);
      } else {
      const chips = el(`<div class="chips chips-col"${intakeShort() ? ` style="margin-top:20px"` : ""}></div>`);   // room under the question (Tom 12/20): 4 became 20, what a question with a grey line under it has
      GRAMMAR_OPTIONS.forEach(g => {
        const chip = el(`<button class="chip ${draft.grammar === g.key ? "on" : ""}"><span class="chip-l">${g.label}</span></button>`);
        chip.addEventListener("click", () => { draft.grammar = g.key; render(); });
        chips.appendChild(chip);
      });
      wrap.appendChild(chips);
      }
      // Tom 12/30: "the words below neutral should look like the ones below o and a forms". On the settled screen this line sat right under
      // Neutral in the page's grey (another face, size and edge); it now takes the hints' own style and their left edge. Words unchanged.
      wrap.appendChild(el((intakeShort() && formsPlain()) ? `<div class="gr-hint gr-hint-foot">This only affects how a few phrases are worded. Neutral forms are understood everywhere.</div>`
        : `<div class="onb-sub" style="margin-top:12px">This only affects how a few phrases are worded. Neutral forms are understood everywhere.</div>`));
      const next = el(`<button class="btn" style="margin-top:18px" ${draft.grammar ? "" : "disabled"}>Continue</button>`);
      next.addEventListener("click", () => go(isStaged("intake-known") ? "known" : "placement"));   // the level quiz retires for the Known screen (chat 11/1, STAGED intake-known)
      wrap.appendChild(next);
    } else if (screen === "known") {
      // THE KNOWN SCREEN (chat 11/1, STAGED "intake-known"): one screen in the level quiz's place; the Learn tab is the list, marking there is the one way
      wrap.appendChild(el(`<div class="onb-q">Already know some Spanish?</div>`));
      if (intakeShort()) {   // settled (Tom 12/21: "The swipe shown on the known screen is good and is the copy")
        // THE SWIPE, SHOWN (Tom 12/20, STAGED "intake-known-demo"): "a visual of the session bar being swiped and clicked". A session row as
        // the Learn tab draws it slides left, Known appears behind it, a tap lands on it, the row slides back. It loops; nothing in it can be pressed.
        wrap.appendChild(knownDemo());
      }
      wrap.appendChild(el(`<div class="onb-sub" style="margin-top:10px">Swipe any session on the Learn tab and mark it Known. ${intakeShort() ? "It won't be taught or reviewed. To undo it, swipe again and tap Remove Known." : "It will not be taught or reviewed. Remove Known brings it back."}</div>`));   // Tom 12/21: "Im aligned to your known sentence suggestion"
      const next = el(`<button class="btn" style="margin-top:18px">Got it</button>`);
      next.addEventListener("click", () => { if (opts.preview) { showTabbar("profile"); renderProfile(); return; } draft.level = draft.level || "new"; go(toPlan()); });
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

    } else if (screen === "how" || (screen === "plan" && planPick())) {
      const d = destInfo(draft.destination);
      const days = Math.max(0, daysUntil(draft.date)), weeks = Math.max(1, Math.round(days / 7));
      const chapters = planChaptersFor(draft), goal = planGoal(chapters, days);
      const dietary = ["gluten_free", "celiac", "lactose_free", "vegetarian"].some(k => draft.needs.includes(k)) || draft.allergies.length > 0;
      const all = chapters.concat(chapters.coming || []);   // the chapters as Learn names them, then the ones named before they are built
      if (screen === "how") {   // how the app is built, a page of its own: the path, then what it gets you ready to do
        // NO COMING TAG, FOUR CHECKMARKS (Tom 12/22, over chat's 12/22 ruling): "Lets remove the coming pill from chapter 3... Im not going to ship
        // this without it and if we change it we can do that later. Also lets put the 4th checkmark back in too". The intake waits for chapter 3.
        const nWord = ["No", "One", "Two", "Three", "Four", "Five"][all.length] || String(all.length);
        wrap.appendChild(el(`<div class="onb-q pl-title">How Tripfluent is built</div>`));
        wrap.appendChild(el(`<div class="onb-sub">${nWord} chapter${all.length === 1 ? "" : "s"}, in the order you'll need them.</div>`));
        wrap.appendChild(el(`<div class="pl-steps pl-path">${all.map((c, i) => `<div class="pl-step"><div class="pl-num">${i + 1}</div><div class="pl-st"><div class="pl-t">${c.title}</div>${c.blurb ? `<div class="pl-d">${c.blurb}</div>` : ""}</div></div>`).join("")}</div>`));
        wrap.appendChild(el(`<div class="pl-checks"><div class="pl-k">What Tripfluent gets you ready to do</div><ul class="pl-list">${(dietary ? [PLAN_CHECK_DIET].concat(PLAN_CHECKS.slice(1)) : PLAN_CHECKS).map(c => `<li>${icon("check", 15)}<span>${c}</span></li>`).join("")}</ul><div class="pl-more">${PLAN_CHECKS_MORE}</div></div>`));
        const next = el(`<button class="btn" style="margin-top:22px">Continue</button>`);
        next.addEventListener("click", () => go("plan"));
        wrap.appendChild(next);
      } else {
        wrap.appendChild(el(`<div class="pl-head"><div class="pl-flag">${destFlagSvg(d.key, 38)}</div><div class="pl-title">${days <= 0 ? "Your trip is here" : days < 14 ? `${days} day${days === 1 ? "" : "s"} until ${d.label}` : `${weeks} weeks until ${d.label}`}</div></div>`));
        /* THE GOAL, OPEN ON THE GROUND (Tom 12/21: "I like the open style on the goal page"; the tile left at v748).
           HIS WORDS (STAGED "intake-goal-words"): "Saying chapters 1 and 2 seems duplicative" (All of Chapter 2); "we should say 6 minutes for one
           session a day, not 6 minutes each. Because the purpose of this screen is to say what u can accomplish in the time and how you do it"
           (the second figure carries the pace: one session a day, or the days a week when the trip is far enough off); and in place of chat's
           plan line, which he could not read ("I dont know what we are trying to say there"): "Stay on plan and youll impress yourself with how
           well you can navigate through [country]". His "Five weeks out." lead is left off: the page's own title says it two lines above.
           EVEN BETTER (a pick): "move the if you get farther, even better below the goal header or at least lets add that as a toggle".
           THE STRETCH (STAGED "intake-stretch", pace option 2): when the two chapters do not fit the days left, the same quiet line says what
           two a day would reach. Never the goal. The sum is chat's; the review that two a day brings is not yet measured. */
        const gw = intakeShort();   // settled (Tom 12/21: "The goals words we changed so far are good")   // even better sits under the goal (Tom 12/21: "I like even better under the goal")
        /* CHAT'S RULINGS, 12/22 (docs/rulings-1222-intake.md). The goal's name when it is everything: "All of Chapters 1 and 2" ("All of Chapter 2"
           reads as one chapter). The two a day note names the session by its Learn title, never a number, and "gets you through all of
           Chapters 1 and 2" when it finishes everything. FAR OUT (amends 11/7 R1): the pace is one session a day at every distance; when the
           days left are more than two weeks beyond the goal's sessions, one quiet line sits in the two a day note's place: finish in about
           N weeks, then review keeps it until the trip. The time is "About 6 minutes" (six is unconfirmed: the Test Lab reads the record). */
        const allWords = chapters.length > 1 ? "All of Chapters 1 and 2" : "All of Chapter 1";   // Tom 12/22: "All of chapters 1 and 2 sounds good". His "all 3 chapters" for later is NOT built (chat 12/23): it would move the plan's goal (11/20: chapters 1 and 2), so it is decided in chapter 3's brief
        const goalWords = (gw && goal.whole) ? allWords : goal.words;
        let stretch = "";
        if (days > 0 && !goal.whole) {   // settled (Tom 12/21: "I like the 2 a day note after if you get farther even better when its under a month")
          const s2 = planGoal(chapters, days * 2);
          const title = (chapters.titles || [])[s2.goalN - 1];
          if (s2.goalN > goal.goalN) stretch = s2.whole ? ` Two a day gets you through ${allWords.replace(/^All/, "all")}.` : title ? ` Two a day reaches ${title}.` : ` Two a day reaches ${s2.words}.`;
        }
        const slackWeeks = Math.max(1, Math.round(goal.goalN / 7));
        const slack = (goal.whole && days - goal.goalN > 14) ? `At one a day you finish in about ${_numWord(slackWeeks)} week${slackWeeks === 1 ? "" : "s"}. After that, a short review a few times a week keeps it until ${d.label}.` : "";
        const better = slack ? `<div class="pl-open-e top">${slack}</div>` : goal.whole ? "" : `<div class="pl-open-e top">If you get farther, even better.${stretch}</div>`;   // even better is not said to someone whose goal is already everything (Tom 12/21)
        // THE LINE UNDER THE FIGURES (Tom 12/22: "I like places for the goals page"). Three other wordings were compared and left: navigate through
        // Spain, get by in Spain (chat's), land in Spain Tripfluent. The places are ones the app teaches; it has no hotel sessions.
        const goalLine = "Stay on plan and you'll impress yourself at the caf\u00e9, the restaurant, the shop, and more.";
        wrap.appendChild(el(`<div class="pl-open">
          <div class="pl-k">${days > 0 ? `Your goal by ${_monthDay(draft.date)}` : "Your goal"}</div>
          <div class="pl-open-w">${goalWords}</div>
          ${better}
          <div class="pl-figs"><div class="pl-fig"><span class="pl-fn">${goal.goalN}</span><span class="pl-fl">session${goal.goalN === 1 ? "" : "s"}</span></div><div class="pl-fig"><span class="pl-fn">${gw ? "~" + PLAN_MINUTES : 6}</span><span class="pl-fl">${gw ? "minutes, one session a day" : "minutes each"}</span></div></div>
          ${days > 0 ? `<div class="pl-open-p">${gw ? goalLine : planLine(days)}</div>` : ""}
        </div>`));
        wrap.appendChild(el(`<p class="onb-dim pl-foot pl-quiet">Change any of this later in Profile, under Edit trip profile.</p>`));   // Tom 12/21: "lets remove the all in Castilian Spanish sentence and can we make the rest of that blurb in the whisper grey color"
        const btn = el(`<button class="btn">Start my first lesson \u2192</button>`);
        btn.addEventListener("click", finish);
        wrap.appendChild(btn);
      }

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
    /* THE BUTTON STAYS PUT (Tom 12/20, STAGED "intake-foot"): "Should the continue button be stuck to the bottom of the screen instead of
       bouncing around". The screen's own buttons (Continue, Got it, Start, and a Skip under them) move into the bar every exercise uses, at the
       bottom of the screen, so they sit in one place from screen to screen; the page keeps room under its last line so nothing hides behind it.
       A screen whose choices move it on has no button and gets no bar. The welcome already has its button at the bottom. */
    app.appendChild(wrap);
    if (intakeShort() && !fullHello && screen !== "welcome") {
      const btns = Array.from(wrap.children).filter(n => n.matches && n.matches("button.btn, button.btn-quiet"));
      if (btns.length) {
        const f = footer(""); f.classList.add("onb-foot");
        btns.forEach(b => { b.style.marginTop = ""; f.appendChild(b); });
        wrap.style.paddingBottom = (f.offsetHeight + 20) + "px";
        if (document.documentElement.scrollHeight > window.innerHeight + 2) { f.classList.add("over"); wrap.style.paddingBottom = (f.offsetHeight + 20) + "px"; }   // only a page that scrolls fades under the bar; a short page shows its ground whole
      }
    }
    // the Test Lab's bar over the walk (Tom 12/21): the switches that touch this screen, flipped in place; a flip draws this screen again
    if (opts.walk && typeof labWalkBar === "function") labWalkBar(screen, render, () => leaveWalk(), { days: () => draft.date ? daysUntil(draft.date) : null, setDate: iso => { draft.date = iso; render(); } });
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
    if (typeof renderTopbar === "function") renderTopbar();   // the flame comes back with the app
    clearFooter();   // the intake's bottom bar (intake-foot) leaves with the intake
    // the level quiz no longer seeds progress (Tom 10/31): everyone starts at zero and marks Known on the Learn tab
    toast(intakeShort() ? `¡Vamos! ${Math.max(0, daysUntil(draft.date))} days to go` : `¡Vamos! ${d.flag} ${Math.max(0, daysUntil(draft.date))} days to go`);   // no emoji flag once the intake's flags are drawn
    const first = DECK.stages[0] && DECK.stages[0].lessons[0];
    const fresh = Object.keys(state.lessons).length === 0;
    (first && fresh) ? startLesson(first) : renderHome();   // new trip → straight into L1; returning → map
  }
  render();
}
