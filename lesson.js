/* ============================== LESSON RUNNER ============================== */
// chooseType() + the exposure ladder live in srs.js; review pools (dueForReview,
// recentMisses, cramActive) too. composeSession() weaves them into one queue.

// §8.4 a phrase is "fading" below this strength — the retention-notification threshold (§6.1)
const RETENTION_FADE = 40;

/* ===== THE FIELD (design/listening-family.html, 2026-07-25) =====
   The facet landscape is the exercise ground app-wide: one field, one volume.
   SVG is VERBATIM from the artifact (74 facets + the light layer). The light
   follows the LOCAL CLOCK in both themes: daylight window [tune], evaluated
   once at session start (run.daylight), never mid-session. */
const FIELD_DAY_START = 7, FIELD_DAY_END = 19;   /* [tune] */
const FACET_FIELD_SVG = `<svg viewBox="0 0 390 555" preserveAspectRatio="none"><defs><linearGradient id="g-gold-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity="0.42"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient><linearGradient id="g-gold-r" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stop-color="var(--accent)" stop-opacity="0.34"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient><linearGradient id="g-sky" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity="0.26"/><stop offset="0.55" stop-color="var(--secondary)" stop-opacity="0.10"/><stop offset="1" stop-color="var(--secondary)" stop-opacity="0"/></linearGradient><linearGradient id="g-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--secondary)" stop-opacity="0.30"/><stop offset="1" stop-color="var(--secondary)" stop-opacity="0"/></linearGradient></defs><polygon points="0,0 150,0 84,86" fill="var(--secondary)" opacity="0.16"/><polygon points="150,0 285,0 205,70" fill="var(--primary)" opacity="0.12"/><polygon points="285,0 390,0 330,96" fill="var(--secondary)" opacity="0.18"/><polygon points="0,0 84,86 0,170" fill="var(--accent)" opacity="0.12"/><polygon points="390,0 390,180 330,96" fill="var(--accent)" opacity="0.11"/><polygon points="0,170 84,86 60,260" fill="var(--primary)" opacity="0.10"/><polygon points="390,180 330,96 322,268" fill="var(--primary)" opacity="0.11"/><polygon points="0,170 60,260 0,330" fill="var(--secondary)" opacity="0.08"/><polygon points="390,180 322,268 390,340" fill="var(--secondary)" opacity="0.09"/><polygon points="0,330 60,260 96,368" fill="var(--accent)" opacity="0.055"/><polygon points="390,340 322,268 300,380" fill="var(--accent)" opacity="0.05"/><polygon points="84,86 150,0 148,74" fill="var(--accent)" opacity="0.09"/><polygon points="148,74 150,0 205,70" fill="var(--secondary)" opacity="0.07"/><polygon points="84,86 148,74 132,128" fill="var(--primary)" opacity="0.08"/><polygon points="148,74 205,70 176,120" fill="var(--accent)" opacity="0.075"/><polygon points="132,128 148,74 176,120" fill="var(--secondary)" opacity="0.10"/><polygon points="205,70 262,110 176,120" fill="var(--primary)" opacity="0.065"/><polygon points="205,70 285,0 262,110" fill="var(--secondary)" opacity="0.085"/><polygon points="262,110 285,0 330,96" fill="var(--accent)" opacity="0.07"/><polygon points="262,110 330,96 296,158" fill="var(--secondary)" opacity="0.095"/><polygon points="176,120 262,110 224,164" fill="var(--accent)" opacity="0.06"/><polygon points="132,128 176,120 158,178" fill="var(--secondary)" opacity="0.055"/><polygon points="176,120 224,164 158,178" fill="var(--primary)" opacity="0.07"/><polygon points="224,164 262,110 296,158" fill="var(--primary)" opacity="0.055"/><polygon points="224,164 296,158 258,214" fill="var(--secondary)" opacity="0.065"/><polygon points="158,178 224,164 196,228" fill="var(--accent)" opacity="0.05"/><polygon points="84,86 132,128 108,190" fill="var(--secondary)" opacity="0.06"/><polygon points="108,190 132,128 158,178" fill="var(--accent)" opacity="0.045"/><polygon points="60,260 84,86 108,190" fill="var(--primary)" opacity="0.055"/><polygon points="108,190 158,178 140,248" fill="var(--primary)" opacity="0.045"/><polygon points="140,248 158,178 196,228" fill="var(--secondary)" opacity="0.05"/><polygon points="296,158 330,96 322,268" fill="var(--secondary)" opacity="0.06"/><polygon points="258,214 296,158 322,268" fill="var(--accent)" opacity="0.045"/><polygon points="196,228 224,164 258,214" fill="var(--secondary)" opacity="0.04"/><polygon points="60,260 108,190 140,248" fill="var(--accent)" opacity="0.04"/><polygon points="140,248 196,228 172,310" fill="var(--primary)" opacity="0.035"/><polygon points="196,228 258,214 232,296" fill="var(--secondary)" opacity="0.035"/><polygon points="258,214 322,268 288,330" fill="var(--primary)" opacity="0.03"/><polygon points="96,368 60,260 140,248" fill="var(--secondary)" opacity="0.03"/><polygon points="0,330 96,368 0,430" fill="var(--secondary)" opacity="0.06"/><polygon points="0,430 96,368 70,470" fill="var(--accent)" opacity="0.05"/><polygon points="96,368 120,352 150,400" fill="var(--primary)" opacity="0.05"/><polygon points="120,352 172,310 150,400" fill="var(--secondary)" opacity="0.055"/><polygon points="140,248 172,310 120,352" fill="var(--secondary)" opacity="0.025"/><polygon points="172,310 232,296 230,390" fill="var(--accent)" opacity="0.045"/><polygon points="150,400 172,310 230,390" fill="var(--secondary)" opacity="0.04"/><polygon points="150,400 230,390 180,470" fill="var(--primary)" opacity="0.04"/><polygon points="232,296 288,330 230,390" fill="var(--accent)" opacity="0.04"/><polygon points="230,390 288,330 310,420" fill="var(--secondary)" opacity="0.05"/><polygon points="288,330 300,380 310,420" fill="var(--primary)" opacity="0.045"/><polygon points="232,296 252,372 230,390" fill="var(--primary)" opacity="0.03"/><polygon points="390,340 310,420 390,450" fill="var(--secondary)" opacity="0.06"/><polygon points="310,420 390,450 330,500" fill="var(--accent)" opacity="0.045"/><polygon points="390,450 390,540 330,500" fill="var(--primary)" opacity="0.05"/><polygon points="300,380 390,340 310,420" fill="var(--accent)" opacity="0.035"/><polygon points="0,430 70,470 0,520" fill="var(--primary)" opacity="0.045"/><polygon points="70,470 150,400 100,500" fill="var(--secondary)" opacity="0.04"/><polygon points="100,500 150,400 180,470" fill="var(--accent)" opacity="0.035"/><polygon points="180,470 230,390 260,460" fill="var(--secondary)" opacity="0.04"/><polygon points="260,460 230,390 310,420" fill="var(--accent)" opacity="0.035"/><polygon points="260,460 310,420 330,500" fill="var(--secondary)" opacity="0.035"/><polygon points="70,470 100,500 60,540" fill="var(--secondary)" opacity="0.025"/><polygon points="100,500 180,470 140,545" fill="var(--primary)" opacity="0.025"/><polygon points="180,470 260,460 220,530" fill="var(--accent)" opacity="0.025"/><polygon points="260,460 330,500 285,555" fill="var(--secondary)" opacity="0.02"/><polygon points="330,500 390,540 340,555" fill="var(--primary)" opacity="0.02"/><polygon points="352,44 390,60 368,92" fill="var(--primary)" opacity="0.09"/><polygon points="14,196 52,186 30,238" fill="var(--accent)" opacity="0.07"/><polygon points="356,220 390,240 366,276" fill="var(--secondary)" opacity="0.08"/><polygon points="18,392 54,380 38,428" fill="var(--secondary)" opacity="0.06"/><polygon points="196,12 232,8 214,44" fill="var(--accent)" opacity="0.085"/><polygon points="366,132 390,120 382,168" fill="var(--accent)" opacity="0.07"/><polygon points="158,178 258,214 196,300" fill="var(--secondary)" opacity="0.085"/><g class="lightgroup"><polygon points="148,74 150,0 205,70" fill="var(--accent)" opacity="0.22"/><polygon points="176,120 224,164 158,178" fill="var(--accent)" opacity="0.20"/><polygon points="108,190 132,128 158,178" fill="var(--accent)" opacity="0.16"/><polygon points="196,12 232,8 214,44" fill="var(--accent)" opacity="0.24"/><polygon points="366,132 390,120 382,168" fill="var(--accent)" opacity="0.18"/><polygon points="120,352 172,310 150,400" fill="var(--accent)" opacity="0.12"/><polygon points="285,0 390,0 330,96" fill="url(#g-gold-d)"/><polygon points="0,0 84,86 0,170" fill="url(#g-gold-r)"/><polygon points="262,110 330,96 296,158" fill="url(#g-gold-d)"/><polygon points="158,178 258,214 196,300" fill="url(#g-sky)"/><polygon points="0,170 84,86 60,260" fill="url(#g-blue)"/><polygon points="230,390 288,330 310,420" fill="url(#g-sky)"/><polygon points="150,0 285,0 205,70" fill="url(#g-blue)"/></g></svg>`;
function fieldDaylight() { const h = new Date().getHours(); return h >= FIELD_DAY_START && h < FIELD_DAY_END; }
function facetField() {
  const day = (typeof run !== "undefined" && run && ("daylight" in run)) ? run.daylight : fieldDaylight();
  // THE BOTTOM LANDSCAPE (bottom-landscape.html r11, 2026-08-04): the field reaches both
  // shores - THE RANGE rides inside the same node as the 74 facets, bottom-anchored, and
  // enters/slides/fades WITH the shell as one surface (zero transition work, structural).
  // Gradient defs are the top svg's own (same document, ids shared - reference, no duplicate).
  return el(`<div class="facet-bg${day ? "" : " no-light"}" aria-hidden="true">${FACET_FIELD_SVG}${FACET_RANGE_SVG}</div>`);
}
// §8.3 correct-answer check that draws itself in (stroke animated in CSS); §8.4 restored strength arc
const FACET_RANGE_SVG = `<svg class="range" viewBox="0 0 390 245" preserveAspectRatio="none" aria-hidden="true"><polygon class="rf" points="0,245 0,150 62,245"/><polygon class="rf" points="0,150 38,74 84,196"/><polygon class="rfs" points="38,74 84,196 52,170"/><polygon class="rf2" points="38,74 58,44 86,110"/><polygon class="rfs" points="58,44 86,110 96,150"/><polygon class="rf2" points="20,120 34,96 44,132"/><polygon class="rf" points="62,245 108,170 150,245"/><polygon class="rfs" points="108,170 150,245 108,245"/><polygon class="rf" points="118,245 168,88 238,245"/><polygon class="rfs" points="168,88 238,245 168,245"/><polygon class="rf2" points="148,140 196,46 232,160"/><polygon class="rfs" points="196,46 232,160 214,200"/><polygon class="rf" points="196,46 214,14 240,84"/><polygon class="rfs" points="214,14 240,84 252,120"/><polygon class="rf2" points="232,160 262,120 276,190"/><polygon class="rf" points="262,245 316,150 372,245"/><polygon class="rfs" points="316,150 372,245 316,245"/><polygon class="rf2" points="316,150 342,112 368,170"/><polygon class="rf" points="352,200 390,140 390,245"/><polygon class="rf2" points="290,190 304,168 316,200"/><polygon class="rf2" points="120,60 134,44 142,72"/><polygon class="rf2" points="300,90 312,74 320,100"/><polygon class="rn" points="0,245 0,192 54,148 112,245"/><polygon class="rns" points="54,148 112,245 54,245"/><polygon class="rn2" points="84,245 128,178 170,245"/><polygon class="rn" points="150,245 216,128 292,245"/><polygon class="rns" points="216,128 292,245 216,245"/><polygon class="rn2" points="196,180 216,128 244,196"/><polygon class="rn" points="266,245 322,186 390,214 390,245"/><polygon class="rt" points="20,234 30,210 40,234"/><polygon class="rtb" points="45,228 52,213 59,228"/><polygon class="rtb" points="67,241 72,229 77,241"/><polygon class="rtb" points="82,214 88,201 94,214"/><polygon class="rt" points="109,236 118,216 127,236"/><polygon class="rt" points="128,230 134,217 140,230"/><polygon class="rtb" points="155,200 160,190 165,200"/><polygon class="rtb" points="173,212 178,201 183,212"/><polygon class="rt" points="181,228 190,206 199,228"/><polygon class="rt" points="238,238 246,220 254,238"/><polygon class="rtb" points="266,206 270,197 274,206"/><polygon class="rt" points="287,232 296,211 305,232"/><polygon class="rt" points="312,226 318,212 324,226"/><polygon class="rtb" points="337,204 342,194 347,204"/><polygon class="rt" points="359,236 366,220 373,236"/><polygon class="rtb" points="217,216 222,204 227,216"/><g class="lightgroup"><polygon points="148,140 196,46 232,160" fill="url(#g-gold-d)" opacity="0.5"/><polygon points="0,150 38,74 84,196" fill="url(#g-gold-r)" opacity="0.4"/></g></svg>`;
const CHECK_SVG = `<svg class="draw-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>`;
const ARC_SVG = `<svg class="restored-ring" viewBox="0 0 36 36" aria-hidden="true"><circle class="rr-bg" cx="18" cy="18" r="15"/><circle class="rr-fg" cx="18" cy="18" r="15"/></svg>`;

// a graded review rep for a seen item — mostly its ladder rung, sometimes reply
// comprehension for texture. cram pushes production. ("respond" retired 2026-07-20:
// its es-phrase options were phrase-MC, §7.0.)
function reviewQuestion(item, pool, cap) {
  if (cramActive() && item.es.trim().split(/\s+/).length >= 2) return { type: "build", item, pool };  // build = rung 2, ok under cap
  // §5.2b: logged confusion pairs preferentially spawn sound-choice reps — the mistake
  // loop's targeted remediation, at the axis where the confusion lives (the ear)
  const st = learnPeek(item);
  if (st && st.conf && st.conf.length && item.es.trim().split(/\s+/).length >= 2 && Math.random() < 0.5)
    return { type: "sound_choice", item, pool };
  if (item.reply && Math.random() < 0.3) return { type: "reply_listen", item, pool };  // comprehend the answer back
  return { type: chooseType(item, { cap }), item, pool };
}
/* §7.1 pairs: fold four short seen items out of a review pool into one board — the
   review workhorse. Items ARE the pairs (audio + en are item fields); best for kit
   items, machine fillers, short forms. Mutates the pool (the four leave their solo slots). */
function extractPairsBoard(pool) {
  // caps [tune]: 4-word phrases stacked 3 lines deep in the cards (Tom, 2026-08-02) - boards
  // take short items only; long phrases review through their own rungs instead
  const shorts = pool.filter(it => it.es.trim().split(/\s+/).length <= 3 && it.es.length <= 18 && exposuresOf(it) >= 1);
  if (shorts.length < 4) return null;
  const four = sample(shorts, 4);
  four.forEach(it => { const i = pool.indexOf(it); if (i >= 0) pool.splice(i, 1); });
  return { type: "pairs", items: four };
}
/* §7.1 the close: every lesson ends on 2 cold typed reps — (1) the lesson's anchor item,
   (2) a frame-swap variation composed from this frame × a cross-machine taught filler
   (Mix-it mechanics debuting; exclusions: no a-qué-hora in either direction — closed verb
   set; fillers graded exactly as taught). Swap prompt composes from the machine's beat-hint
   name + the filler. Zero per-lesson authoring; sanctioned exception to the first-pass cap. */
function closeReps(lesson) {
  const items = lesson.items || [];
  if (!items.length) return [];
  const anchor = items[0];
  const out = [{ type: "close", item: anchor }];
  const swap = composeSwap(lesson, anchor);
  if (swap) out.push(swap);
  return out;
}
function _machineLessonOf(frame) {
  const pk = (typeof activePack === "function") ? activePack() : null;
  for (const st of (pk && pk.stages) || []) for (const l of st.lessons || []) if (l.machine && l.frame === frame) return l;
  return null;
}
/* Composer guard (chat ruling 2026-07-27, decisions.md): semantic tags, DEFAULT CLOSED.
   A weld exists only when the home frame declares the filler's feature tag AND the article
   law is satisfied: hay takes the authored indef form only (existential hay rejects
   definiteness); dónde está takes the def form only; quiero/necesito prefer the indef form
   over the filler's home dress; cuesta/traer keep the home dress. Untagged filler,
   undeclared frame, or missing form = the weld does not exist — novelty is earned at
   authoring time, never assumed by the engine.
   (Two conservative tightenings on the ruling, flagged to chat: `place` is excluded from
   quiero/necesito — want-a-place reads as toddler-speak, want-to-GO is the verbal filler's
   job — and `deictic`/`amenity` were added as tags so esto and the hay-family fillers can
   compose without opening ¿Hay esto?.) */
const WELD_ACCEPTS = {
  "quiero ___": ["bringable", "purchasable", "service", "person", "consumable", "amenity", "deictic", "verbal"],
  "necesito ___": ["bringable", "purchasable", "service", "person", "consumable", "amenity", "deictic", "verbal"],
  "¿dónde está ___?": ["place", "person"],
  "¿cuánto cuesta ___?": ["purchasable", "service"],
  "¿me puede traer ___?": ["bringable", "consumable", "deictic"],
  "¿hay ___?": ["place", "bringable", "purchasable", "service", "person", "consumable", "amenity"]
};
function _weldFiller(frame, cand, homeDress) {
  const accepts = WELD_ACCEPTS[frame]; if (!accepts) return null;   // undeclared frame: closed
  const w = cand.weld; if (!w || !(w.tags || []).some(t => accepts.includes(t))) return null;
  let f = null;
  if (frame === "¿hay ___?") f = w.indef || null;                   // article law, strict
  else if (frame === "¿dónde está ___?") f = w.def || null;
  else if ((frame === "quiero ___" || frame === "necesito ___") && w.indef) f = w.indef;
  else f = homeDress;                                               // cuesta/traer: the filler as taught
  if (!f) return null;
  // gloss-forms (chat ruling 2026-07-28): English glosses follow ENGLISH — a filler may carry
  // a gloss beside its article forms that overrides the extracted en (esto's is "this one":
  // deictic bare "this" implies you already hold it; the Spanish was always fine)
  return w.gloss ? { es: f.es, en: w.gloss } : f;
}
function composeSwap(lesson, anchor) {
  const frame = lesson.machine ? lesson.frame : anchor.frame;
  if (!frame || /a qué hora/i.test(frame)) return null;
  const mates = (ALL_ITEMS || []).filter(x => x.frame === frame);
  const parts = _frameParts(frame, anchor.es) || (mates[0] && _frameParts(frame, mates[0].es));
  if (!parts) return null;
  const homeShell = _enShell(mates);
  if (!homeShell) return null;
  const taughtEs = new Set((ALL_ITEMS || []).map(x => norm(x.es)));
  // cross-machine taught fillers, novel compositions first (the transfer moment)
  const cands = shuffle((ALL_ITEMS || []).filter(x =>
    x.frame && x.frame !== frame && !/a qué hora/i.test(x.frame) && exposuresOf(x) >= 1));
  let fallback = null;
  for (const c of cands) {
    const p = _frameParts(c.frame, c.es); if (!p) continue;
    const fen = _fillerEn(_enShell((ALL_ITEMS || []).filter(x => x.frame === c.frame)), c.en);
    if (!fen) continue;
    const w = _weldFiller(frame, c, { es: p.filler, en: fen });
    if (!w) continue;                                               // DEFAULT CLOSED
    const composedEs = parts.pre + w.es + parts.post;
    const fenCased = homeShell.pre ? w.en.charAt(0).toLowerCase() + w.en.slice(1) : w.en;   // mid-sentence position
    const composedEn = homeShell.pre + fenCased + homeShell.post;
    const rep = {
      type: "close_swap",
      item: { id: itemId(c), es: composedEs, en: composedEn, tags: c.tags },
      prompt: _machineName(lesson.machine ? lesson : _machineLessonOf(frame), frame),
      // the chip carries the whole target ("Ask: Where is this one?"), not the bare filler —
      // "Now ask for: this" read like ask-for-the-object (Tom, 2026-07-24)
      swapHtml: `${/\?$/.test(composedEn) ? "Ask" : "Say"}: <b>${composedEn}</b>`
    };
    if (!taughtEs.has(norm(composedEs))) {
      rep.resNote = "You were never taught this sentence. You built it anyway.";
      return rep;
    }
    fallback = fallback || rep;                    // taught composition: still a valid cold rep, no novelty note
  }
  return fallback;
}
// "The bring-me machine. Your table workhorse." → "Your bring-me machine again."
function _machineName(mlesson, frame) {
  const beat = (mlesson && mlesson.beat) || "";
  const m = beat.match(/^The (.+?) machine\b/i);
  if (m) return `Your ${m[1]} machine again.`;
  return `Your ${(mlesson && mlesson.title) || frame} machine again.`;
}
// safety-critical phrases cram mode front-loads when the trip is near
function isCritical(item) { return (item.tags || []).some(t => t === "dietary" || t === "emergency"); }
/* introRep DELETED 2026-07-29 — superseded by the intro ladder (Sprint 2 ruling 3). */
// the Grasp beat (ladder rung 2): the NEW CHUNK alone at recognition scale.
// Needs a derivable word+gloss — chunk tagged "new", else the keyword's chunk.
// No derivable gloss = the beat is skipped, never faked (default closed).
function graspOf(item) {
  const chunks = Array.isArray(item.chunks) && item.chunks.length ? item.chunks : null;
  if (!chunks) return null;
  const nc = chunks.find(c => c[2] === "new");
  if (nc && nc[1]) return { word: nc[0], en: nc[1] };
  const kw = (item.keywords || [])[0];
  if (kw) { const c = chunks.find(x => norm(x[0]).includes(norm(kw))); if (c && c[1]) return { word: c[0], en: c[1] }; }
  return null;
}
// machine items derive their grasp mechanically: the new chunk IS the filler
// (the frame is the lesson's constant; the filler is what this item teaches)
function _graspFromFrame(item) {
  const frame = item.frame; if (!frame) return null;
  const p = _frameParts(frame, item.es); if (!p || !p.filler.trim()) return null;
  const fam = (ALL_ITEMS || []).filter(x => x.frame === frame);
  const fen = _fillerEn(_enShell(fam), item.en);
  return fen ? { word: p.filler, en: fen } : null;
}
// the Variation beat (ladder rung 4): the frame swaps one chunk — mount the item's frame,
// cue a TAUGHT same-frame sibling (or one presented earlier this lesson), tiles = fillers.
// Ungraded scaffold: exposure only, the pattern-feel rep, never an achievement.
function variationOf(item, lessonItems) {
  const frame = item.frame; if (!frame || /a qué hora/i.test(frame)) return null;
  const myIdx = lessonItems.indexOf(item);
  const sibs = (ALL_ITEMS || []).filter(x => x.frame === frame && x !== item &&
    (exposuresOf(x) >= 1 || (lessonItems.indexOf(x) >= 0 && lessonItems.indexOf(x) < myIdx)));
  if (!sibs.length) return null;
  const sib = pick(sibs);
  const sp = _frameParts(frame, sib.es);
  const ip = _frameParts(frame, item.es);
  if (!sp || !ip || norm(sp.filler) === norm(ip.filler)) return null;
  const family = (ALL_ITEMS || []).filter(x => x.frame === frame && x !== sib && x !== item)
    .map(x => { const p = _frameParts(frame, x.es); return p && p.filler; })
    .filter(f => f && norm(f) !== norm(sp.filler) && norm(f) !== norm(ip.filler));
  const tiles = shuffle([sp.filler, ip.filler, ...sample([...new Set(family)], 1)]);
  return { type: "variation", item: sib, parts: sp, tiles, correct: sp.filler, arc: true };
}

/* ---- session composer (M2): warm-up misses + new items + trip-wide review ---- */
/* RULING 6 - COLD PRODUCTION WAITS FOR CHAPTER TWO; RULING 7 - DIFFICULTY IS FLAT WITHIN A
   LESSON (2026-09-11, STAGED). The chapter floor and the learner's expertise decide a lesson's
   production form ONCE at composition; every beat and the close hold it. Chapter = the Learn
   tab's chapter (stage index). [tune] */
function chapterOf(lesson) {
  const sts = (DECK && DECK.stages) || [];
  for (let i = 0; i < sts.length; i++) if (sts[i].lessons.some(x => x.id === lesson.id)) return i;
  return 2;                                                        // reviews, scenes, circuits: the full ladder
}
function chapterFloor(lesson) {
  let ch = chapterOf(lesson);
  // chapter flow (chat's ruling 9/17): the first sentences stay on tiles, lap included; cold enters with sentences by place, lap first
  const inDeck = !!(DECK && DECK.stages.some(st => st.lessons.some(x => x.id === lesson.id)));   // reviews, scenes, circuits keep the full ladder
  if (inDeck && DECK.stages[1] && DECK.stages[1].id === "sp-first-sentences") ch = Math.max(0, ch - 1);
  if (ch === 0) return { lesson: "scaffolded", lap: "scaffolded" };
  if (ch === 1) return { lesson: "scaffolded", lap: "cold" };
  return { lesson: "ladder", lap: "cold" };
}
function lessonInputForm(lesson) {
  // typed only when the floor allows the full ladder AND every phrase in the lesson has climbed
  const floor = chapterFloor(lesson);
  const items = lesson.items || [];
  return floor.lesson === "ladder" && items.length && items.every(it => _inputClimbed(it)) ? "typed" : "tiles";
}
function scaffoldedFormFor(item) {
  // bare-letter fills never return (rung ruling 2026-09-12): word-in-sentence (phrase_fill) or tiles
  return ["build", "phrase_fill", "fill_blank"].find(m => _modeFeasible(m, item)) || "mc_es2en";
}
/* CHAPTER ONE'S RUNG (rulings 2026-09-12): two forms, one per lesson. The first kit half runs
   context_choice (finish the sentence: EN context as the ask, ES sentence with the slot, three
   ES choices); the second half runs context_build (same ask; the ES sentence from bare tiles).
   The lap and the close run in the lesson's form. Chapter two+: word-in-sentence before cold. */
function kitRungFor(lesson, item, pool, k) {
  const ch = chapterOf(lesson);
  const role = /\u00bf|\?/.test(item.contextEs || "") ? "Ask" : "Say";
  if (ch === 0 && contextChoiceFeasible(item)) {
    // VARIETY AFTER THE INTROS (Tom, 9/12): the forms rotate phrase to phrase - finish the
    // sentence (choices) · listen and build (tiles + one word that isn't said) · read and fill
    // (the missing word, Spanish only) · build the sentence (EN ask, tiles). All scaffolded,
    // one level; the second half starts on the tiles.
    const tiles = item.contextEs.split(/\s+/).map(w => w.replace(/^[\u00bf\u00a1("\u00ab]+|[?!).,;:"\u00bb]+$/g, "").toLowerCase()).filter(Boolean);
    const others = (pool || []).filter(x => x !== item).flatMap(x => (x.contextEs || x.es).split(/\s+/)).map(w => w.replace(/^[\u00bf\u00a1("\u00ab]+|[?!).,;:"\u00bb]+$/g, "").toLowerCase()).filter(w => w && !tiles.includes(w));
    const forms = [
      () => ({ type: "context_choice", item, pool, arc: true }),
      () => ({ type: "weld", item, pool, target: item.contextEs, tiles, distractors: others.length ? [sample(others, 1)[0]] : [], targetEn: item.contextEn, cueRole: "Listen and build the sentence", cueMeaning: "", heard: item.contextEs, heardHint: "Tap to hear it again", listenBuild: true, arc: true, inputForm: "tiles", contextBuild: true, noAudioRow: true }),   // pool: the silent fallback (finish the sentence) needs its three choices (Tom 9/22: one option)   // the main play button is the replay (Tom 9/13)
      () => ({ type: "context_choice", item, pool, arc: true, heard: item.contextEs, noAudioRow: true }),   // listen and fill; the main play button is the replay (Tom 9/13)
      () => ({ type: "weld", item, target: item.contextEs, tiles, targetEn: item.contextEn, cueRole: "Build the sentence", cueMeaning: item.contextEn, arc: true, inputForm: "tiles", contextBuild: true, noEn: true })   // the English is already the cue: no repeat in the reveal
    ];
    const offset = /-2$/.test(lesson.id) ? 3 : 0;
    // the emphases (Tom 9/26): a READ session rotates reading forms only (finish the sentence · read the sign, pick its meaning · build the
    // sentence); a HEAR session rotates listening forms only (listen and fill · listen and build · listen and pick the meaning)
    const emph = earOn() ? lesson.emphasis : null;
    if (emph === "read" && platesOn(lesson)) {   // signs as signs: act (if the sign has a situation) · which sign (if it answers a need) · pick its meaning
      const pf = [];
      const gender = state.profile ? ({ o: "m", a: "f" })[state.profile.grammar] : null;   // the intake's forms question (-o / -a / neutral) is its gender; neutral or unset means no act
      if (item.act && (!item.act.gender || item.act.gender === gender)) pf.push(() => ({ type: "sign_act", item, pool, arc: true }));   // a gendered act (the door plates, chat 11/5b) plays only for the learner it fits
      if (item.need) pf.push(() => ({ type: "sign_which", item, pool, arc: true }));
      pf.push(() => ({ type: "mc_es2en", item, pool, arc: true }));
      return pf[(k || 0) % pf.length]();
    }
    const set = emph === "read" ? [forms[0], () => ({ type: "mc_es2en", item, pool, arc: true }), forms[3]]
              : emph === "hear" ? [forms[2], forms[1], () => ({ type: "listen_choice", item, pool, arc: true })]
              : forms;
    return set[((k || 0) + offset) % set.length]();
  }
  return { type: scaffoldedFormFor(item), item, pool, arc: true };
}
function closeRepsFloored(lesson) {
  const floor = chapterFloor(lesson);
  if (floor.lap !== "scaffolded") return closeReps(lesson);
  const items = lesson.items || []; if (!items.length) return [];
  return [{ type: scaffoldedFormFor(items[0]), item: items[0], arc: true }];   // chapter one: the close is scaffolded too
}
function _applyFloor(qs, lesson) {
  const form = lessonInputForm(lesson);
  qs.forEach(q => { if (q.type === "weld" || q.type === "stretch" || q.type === "machine_drill") q.inputForm = form; });
  return qs;
}
/* RULING 2 - THE SHORT ARC: a room of two machines. Per machine: forge-present · conveyor ×3 ·
   weld ×2 · exchange ×1; the second forge marks the frame change; one lap across both frames
   closes the room. Depth (lap 2, the stretch, the other exchanges and welds) lives in the returns. */
function composeRoom(lesson) {
  state.sessionSeq = (state.sessionSeq || 0) + 1; save();
  const qs = [];
  lesson.machines.forEach((ml, mi) => {
    const items = ml.items || [];
    const shell = _enShell(items);
    const cues = items.map(it => ({ item: it, p: _frameParts(ml.frame, it.es), fen: _fillerEn(shell, it.en) })).filter(x => x.p && x.p.filler.trim() && x.fen);
    if (cues.length < 2) return;
    const lap1 = cues.slice(0, Math.min(3, cues.length));
    qs.push({ type: "machine_drill", forge: true, frame: ml.frame, mlesson: ml, cues: lap1, all: cues, arc: true,
      machineName: _machineBadgeName(ml.frame), firstMachine: mi === 0 && lesson.id === "room-asking-1" });
    lap1.slice(0, 2).forEach(c => qs.push({ type: "weld", item: c.item, cue: c, arc: true }));
    let replyPool = ml.replies || [];
    if (!replyPool.length && /^(quiero|necesito)/.test(ml.frame)) { const donor = _machineLessonOf("\u00bfme puede traer ___?"); replyPool = (donor && donor.replies) || []; }
    if (replyPool.length) qs.push({ type: "exchange", reply: sample(replyPool, 1)[0], frame: ml.frame, mlesson: ml, cue: sample(cues, 1)[0], arc: true });
  });
  // the room's close: one lap across both frames, one rep each, in the chapter's highest form
  lesson.machines.forEach(ml => {
    const items = ml.items || []; const shell = _enShell(items);
    const cue = items.map(it => ({ item: it, p: _frameParts(ml.frame, it.es), fen: _fillerEn(shell, it.en) })).filter(x => x.p && x.p.filler.trim() && x.fen);
    if (cue.length) { const c = sample(cue, 1)[0]; qs.push({ type: "weld", item: c.item, cue: c, arc: true, lap: true }); }
  });
  return _applyFloor(qs, lesson);
}
/* THE KIT HALF AS PLAYED (Tom, 9/12): every phrase's card -> ONE words-only board -> one rung
   per phrase, the FORMS ROTATING so nothing repeats -> the lap is the LISTENING board (every
   phrase once, by ear; the words board again when sound is off) -> the close in a scaffolded
   form. The weave is retired (Tom: no). */
/* BOARDS OF EIGHT AT MOST (Tom 11/6, STAGED "board-split"): a ten-pair board was too much to match, and the tune's last notes repeated.
   A pool past eight pairs plays as two boards, the first half then the second, the pack's order kept; the tune then fits each board
   (renderPairs). Off the switch: one board, whatever the size. */
function boardsOf(items) {
  if (!isStaged("board-split") || items.length <= 8) return [items];
  const half = Math.ceil(items.length / 2);
  return [items.slice(0, half), items.slice(half)];
}
function composeKitInterleaved(lesson, newItems, reviewPool, rungCap, opts) {
  const qs = [];
  const all = !!(opts && opts.all);                                                   // a replay (Tom 11/5): the whole session, cards only for words never met
  const pool = all ? (lesson.items || []).filter(it => !it.card) : (newItems.length ? newItems : (lesson.items || []));
  const daysSet = platesOn(lesson) && lesson.tables;                                 // days: met as a set (Tom 9/28), no board
  if (daysSet) qs.push({ type: "days_set", items: pool.slice(), arc: true });
  else (all ? newItems : pool).forEach(it => qs.push({ type: "present", item: it, arc: true }));   // 1. meet them all (a replay meets only the new ones)
  if (pool.length >= 3) boardsOf(pool.slice()).forEach(b => qs.push({ type: "pairs", mode: "text", items: b, arc: true }));   // 2. the words board (the days keep it too, Tom 9/28); two boards past eight pairs (staged)
  if (platesOn(lesson) && lesson.tables) tableSituations(lesson).forEach(s => qs.push(s));   // 3. days: the timetables, one situation each (Tom 9/26)
  else pool.forEach((it, i) => qs.push(kitRungFor(lesson, it, pool, i)));                // 3. one rung each, forms rotating
  const reviews = shuffle(reviewPool.map(it => reviewQuestion(it, reviewPool, rungCap)));
  reviews.forEach(r => qs.push(r));
  const floor = chapterFloor(lesson);
  if (floor.lap === "scaffolded") {
    if (platesOn(lesson) && lesson.tables) qs.push({ type: "days_order", items: pool.slice(), arc: true, lap: true });           // days: put the week in order (Tom 9/28)
    else if (platesOn(lesson) && pool.some(it => it.wall)) qs.push({ type: "sign_wall", items: pool.slice(), arc: true, lap: true });   // signs: the wall (Tom 9/28)
    else if (pool.length >= 3) boardsOf(pool.slice()).forEach((b, i) => qs.push(Object.assign({ type: "pairs", items: b, arc: true, encoreFirst: !isStaged("pairs-chain") && i === 0, lap: true }, (earOn() && lesson.emphasis === "read") ? { mode: "reverse" } : {})));   // 4. the final pass: hear them all (a read session: the board turned around, meaning to word). No lap chip (Tom 9/20: its words described the old typed lap, not a listening board)
  } else {
    shuffle(pool.slice(0, 7)).forEach((it, i) => qs.push({ type: "type_translation", item: it, arc: true, encoreFirst: i === 0, lap: true }));
  }
  // 5. the close: in chapter one the listening board IS the ending (Tom, 9/12: one beat after it
  //    felt anticlimactic); from chapter two the cold close stands
  const anchor = (lesson.items || [])[0];
  if (anchor && floor.lap !== "scaffolded") qs.push({ type: "close", item: anchor });
  return qs;
}
/* THE ASKS (STAGED "asks-1"; Tom + chat 9/25, confirmed 10/3): the chapter-1 kit shape for a frame and a slot. Meet the four (cards, the
   board), then per ask: which one do you say (situation 1) · build its sentence from met words · which one do you say (situation 2), the
   three passes interleaved so no ask repeats back to back; the listening board closes. The reveal carries the word glosses. */
/* the asks' build-the-sentence step, shared by the session and the review rung (one shape, one place) */
function _askBuild(it, pool) {
  const tilesOf = t => t.split(/\s+/).map(w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "").toLowerCase()).filter(Boolean);
  const tiles = tilesOf(it.contextEs);
  const others = pool.filter(x => x !== it).flatMap(x => tilesOf(x.contextEs || "")).filter(w => w && !tiles.includes(w));
  return { type: "weld", item: it, pool, target: it.contextEs, tiles, distractors: others.length ? [sample(others, 1)[0]] : [], targetEn: it.contextEn, cueRole: "Build the sentence", cueMeaning: it.contextEn, arc: true, inputForm: "tiles", contextBuild: true, noEn: true, hint: it.hint };
}
/* THE SITUATION IN REVIEW (Tom 10/20, STAGED "ask-review"): when an ask comes up for practice it is met the way it is used, a
   situation and "Which one do you say?", never a translation. The bank rotates (a pointer on the item's record), the other answers are
   the asks the learner has met (padded from the ask's own session while few are met), then its sentence is built. */
function _askReviewForms(it, st) {
  const k = (2 + ((st && st.sitK) || 0)) % it.sits.length;   // the session met the first two; review starts on the third and walks the bank
  if (st) st.sitK = ((st && st.sitK) || 0) + 1;
  const all = (typeof DECK !== "undefined" && DECK ? DECK.stages.flatMap(x => x.lessons) : []).filter(l => l.asks).flatMap(l => l.items || []).filter(x => x.sits && x.sits.length);
  const met = all.filter(x => x !== it && (learnPeek(x) || {}).exposures >= 1);
  const own = all.filter(x => x !== it && !met.includes(x) && (DECK.stages.flatMap(y => y.lessons).find(l => (l.items || []).includes(it)) || { items: [] }).items.includes(x));
  const pool = [it].concat(met.length >= 3 ? met : met.concat(own).slice(0, Math.max(3, met.length)));
  const forms = [{ type: "ask_which", item: it, pool, place: it.sits[k][0], sit: it.sits[k][1], arc: true }];
  if (it.contextEs) forms.push(_askBuild(it, pool));
  return forms;
}
/* WHAT THEY SAY BACK (STAGED "replies-1", Tom 10/24; mock dev/replies-beat-options.html): chapter 2's hearing session. Per set, each
   reply is heard once against the line you said; the three meanings of that set are the answers. Then the replies on the listening
   board, in two halves. The replies are hear items: the beat records an answer, the board a rep, and review takes them from there. */
/* SENTENCES BY PLACE (STAGED "sentences-1", Tom 10/24): the asks filled with chapter 1's words. Per sentence: build it from tiles
   (the English as the cue, the Hint pieces behind the button), hear it and pick its meaning, the exchange (you said it, they answer,
   pick what the answer meant); then the sentences on the listening board. Blocks, shuffled, no sentence twice at a seam. */
function _sentenceBuild(it, pool) {
  const tilesOf = t => t.split(/\s+/).map(w => w.replace(/^[\u00bf\u00a1("\u00ab]+|[?!).,;:"\u00bb]+$/g, "").toLowerCase()).filter(Boolean);
  const tiles = tilesOf(it.es);
  const others = [...new Set(pool.filter(x => x !== it).flatMap(x => tilesOf(x.es)).filter(w => w && !tiles.includes(w)))];
  return { type: "weld", item: it, pool, target: it.es, tiles, distractors: sample(others, Math.min(2, others.length)), targetEn: it.en, cueRole: "Build the sentence", cueMeaning: it.en, arc: true, inputForm: "tiles", contextBuild: true, noEn: true, hint: it.hint, resNote: (it.note && (!((learnPeek(it) || {}).noteShown) || (((learnPeek(it) || {}).missRun || 0) >= 2 && ((learnPeek(it) || {}).missRun % 2 === 0)))) ? it.note : null };   // two strays in chapter 2's banks (Tom 10/25); a sentence's note rides its reveal (croissant's spelling, 10/25)
}
/* THE REPLY THAT IS THIS SENTENCE'S OWN (Tom 10/29: Un momento and Ahora mismo answered half of chapter 2). A sentence's three replies
   carry one or two stock answers (wait, right away, of course) beside one that only this ask gets (El hospital, todo recto; Son cinco;
   Fuera no, dentro sí). The exchange picks the rarest across the pack's sentences first, so the stock answers are heard only where a
   sentence has nothing of its own; the no-twins pass then spreads what is left. */
let _replyFreq = null;
// THE FLOOR (chat 11/1, STAGED "reply-sets"): rarest-first stands, but a stock reply (the pack's list of eleven) owed to a place is heard
// once there, through the first sentence that carries it. Code's deviation: a play spends at most half its exchanges on owed stock replies
// (a place carries up to seven and has five to seven exchanges), the rest are owed to review. Memory = `heard` keys on the sentence's record.
function _replyKey(es) { return norm(es).replace(/^(si|no)\s+/, "").replace(/^(son \S+(?: y \S+)?) euros$/, "$1"); }   // a price with its euros said is the same reply (price-euros, shipped v804: eight replies gained the word): what was heard before stays heard
function _placeHeard(items) { const h = new Set(); (items || []).forEach(x => { const st = state.learn && state.learn[itemId(x)]; ((st && st.heard) || []).forEach(k => h.add(k)); }); return h; }
function _replyCtx(items, stockLeft) { const p = (typeof activePack === "function" && activePack()) || {}; return { heard: new Set(), placeHeard: _placeHeard(items), stockLeft, stock: new Set((p.stockReplies || []).map(_replyKey)) }; }
function _pickReply(it, ctx) {
  // a reply the sentence OWES its learner (chat 11/16: "Sí. ¿Quiere copia?" is the reason its batch exists): served the first time this sentence's exchange plays, until it has been heard once
  if (it.owe) { const o = (it.replies || []).find(r => r[0] === it.owe), k = o && _replyKey(o[0]), st0 = state.learn && state.learn[itemId(it)]; if (o && !((st0 && st0.heard) || []).includes(k) && !(ctx && ctx.heard.has(k))) { if (ctx) ctx.heard.add(k); return o; } }
  if (!ctx || !isStaged("reply-sets")) return _rareReply(it);
  const rs = (it.replies || []).slice(); if (!rs.length) return null;
  if (!_replyFreq) _rareReply(it);                                                  // builds the frequency map
  const key = r => _replyKey(r[0]), f = r => _replyFreq.get(key(r)) || 0, isStock = r => ctx.stock.has(key(r));
  const st = state.learn && state.learn[itemId(it)], mine = new Set((st && st.heard) || []);
  const fresh = rs.filter(r => !ctx.heard.has(key(r)));                              // never the same reply twice in one play
  const owed = fresh.filter(r => isStock(r) && !ctx.placeHeard.has(key(r)));
  let pick;
  if (owed.length && ctx.stockLeft > 0) { pick = owed.sort((a, b) => f(b) - f(a))[0]; ctx.stockLeft--; }   // the commonest owed stock reply first
  else { const own = fresh.filter(r => !isStock(r)); const c = [own.filter(r => !mine.has(key(r))), own, fresh, rs].find(t => t.length); const best = Math.min(...c.map(f)); pick = sample(c.filter(r => f(r) === best), 1)[0]; }
  ctx.heard.add(key(pick)); return pick;
}
function _rareReply(it) {
  if (!_replyFreq) { _replyFreq = new Map(); (ALL_ITEMS || []).forEach(x => (x.sentence ? (x.replies || []) : []).forEach(r => { const k = norm(r[0]).replace(/^(si|no)\s+/, ""); _replyFreq.set(k, (_replyFreq.get(k) || 0) + 1); })); }
  const rs = (it.replies || []).slice(); if (!rs.length) return null;
  const f = r => _replyFreq.get(norm(r[0]).replace(/^(si|no)\s+/, "")) || 0;
  const best = Math.min(...rs.map(f));
  return sample(rs.filter(r => f(r) === best), 1)[0];
}
function composeSentences(lesson) {
  const cards = (lesson.items || []).filter(it => it.card);   // a place frame's intro card (¿Me pone ___?, Tom 10/27): shown first, never a sentence of the ladder
  const pool = (lesson.items || []).filter(it => !it.card), place = lesson.place || "";
  // the frames: each ask's sentences, shuffled, so the beats spread across them (build one, hear another, answer a third)
  const frames0 = new Map();
  pool.forEach(it => { const k = it.ctag || it.frame || norm(it.es); if (!frames0.has(k)) frames0.set(k, []); frames0.get(k).push(it); });   // ctag (chat 11/23d): a composer-only tag. A learner's own dietary lines never count against the session's frame; the frame taught is unchanged
  // a frame that was just introduced on a card leads the ladder (Tom 11/5: the ¿Está? card, then a taxi line, read as a jump); the rest keep the pack's order
  const cardKeys = cards.map(c => c.frame || norm(c.es).replace(/[\u00bf?\u00a1!_,.]/g, "").trim()).filter(k => frames0.has(k));   // the slot and its punctuation drop (¿Está ___? is the frame esta); a card may name its frame outright (the taxi card: "Al hotel" leads the a-lines)
  const frames = new Map();
  cardKeys.forEach(k => frames.set(k, frames0.get(k)));
  frames0.forEach((list, k) => { if (!frames.has(k)) frames.set(k, list); });
  const builds = [], ears = [], exchanges = [], picks = [], typed = [];
  const ctx = _replyCtx(pool, Math.ceil(frames.size / 2));   // the floor's budget for this play
  frames.forEach(list => {
    const s = shuffle(list.slice()), at = i => s[i % s.length];
    if (isStaged("trip-table-another")) s.sort((a, b) => (exposuresOf(a) ? 1 : 0) - (exposuresOf(b) ? 1 : 0));   // a play serves three sentences of a tag: the unmet ones first, so a line that waited (or arrived since) is in this play (11/21, with the row's "N new")
    builds.push(_sentenceBuild(at(0), pool));
    if (s.length < 2) {   // a frame with ONE sentence (the Table's ¿Puedo?, ¿Dónde está?): build it and answer it, no ear or typed lap, so no sentence runs five times (Tom's rule 10/25: no sentence more than twice)
      const ex1 = at(0); if ((ex1.replies || []).length) { const r = _pickReply(ex1, ctx); exchanges.push({ type: "reply_hear", item: ex1, es: r[0], en: r[1], set: { ask: ex1.es, line: ex1.es, place, replies: ex1.replies.map(x => x[0]) }, options: ex1.replies.map(x => x[1]), arc: true }); }
      return;
    }
    ears.push(Object.assign(_sentenceBuild(at(1), pool), { heard: at(1).es, listenBuild: true, cueRole: "Listen, then build it", cueMeaning: "", hint: null, noEn: false, noAudio: true, resNote: null }));   // a sentence's note rides the first build only (once a session, Tom 10/25)   // the stage keeps the replay; the English shows in the reveal (Tom 10/25)
    const ex = at(2); if ((ex.replies || []).length) { const r = _pickReply(ex, ctx); exchanges.push({ type: "reply_hear", item: ex, es: r[0], en: r[1], set: { ask: ex.es, line: ex.es, place, replies: ex.replies.map(x => x[0]) }, options: ex.replies.map(x => x[1]), arc: true }); }
    const pk = [at(1), at(0), at(2)].find(x => (x.near || []).length >= 2); if (pk) picks.push({ type: "hear_pick", item: pk, es: pk.es, en: pk.en, place, options: [pk.en].concat(pk.near.slice(0, 2)), arc: true });
    typed.push(Object.assign(_sentenceBuild(at(s.length >= 3 ? 2 : 1), pool), { inputForm: "typed", cueRole: "Say it in Spanish", hint: null, arc: true, lap: true, resNote: null }));
  });
  // the once rule (chat 11/6, STAGED "frame-cards-once"): a frame card shows the first time the session is played and not on replay, like a
  // word session's cards; the replay opens on the frame's build (the card still leads its frame above). The gained-since exception stands:
  // a card whose frame has no met sentence yet is new to this learner and shows. A card with no frame of its own (esto, Está bien así) is read on Learn.
  const gainedSince = c => { const k = c.frame || norm(c.es).replace(/[¿?¡!_,.]/g, "").trim(); const list = frames0.get(k); return !!list && list.every(it => exposuresOf(it) === 0); };
  const shownCards = (isStaged("frame-cards-once") && lessonDone(lesson.id)) ? cards.filter(gainedSince) : cards;
  const qs = shownCards.map(it => ({ type: "present", item: it, arc: true }));
  const noSeam = block => { if (block.length > 1 && qs.length && qs[qs.length - 1].item === block[0].item) block.push(block.shift()); block.forEach(q => qs.push(q)); };
  // replies that are the same thing in different dress (Sí, claro / Claro; Sí, hay / No hay; Un momento / Sí, un momento) count as one:
  // the core is the reply without its yes or no. Each sentence prefers a reply no other exchange is using, and the order never puts
  // the same core twice in a row (Tom 10/28: Sí, claro and Claro came back to back at the Table).
  const core = es => norm(es).replace(/^(si|no)\s+/, "").trim();
  const used = new Map(); exchanges.forEach(x => used.set(core(x.es), (used.get(core(x.es)) || 0) + 1));
  exchanges.forEach(x => { const c = core(x.es); if ((used.get(c) || 0) > 1) { const alts = (x.item.replies || []).filter(r => !used.has(core(r[0]))); const alt = alts.length ? alts.sort((p, q) => (_replyFreq.get(core(p[0])) || 0) - (_replyFreq.get(core(q[0])) || 0))[0] : null; if (alt) { used.set(c, used.get(c) - 1); x.es = alt[0]; x.en = alt[1]; used.set(core(alt[0]), 1); } } });
  let exs = shuffle(exchanges);
  for (let t = 0; t < 60 && exs.some((q, i) => i > 0 && core(exs[i - 1].es) === core(q.es)); t++) exs = shuffle(exchanges);   // never the same reply, or its twin, twice in a row
  // the carded frames' builds lead, in card order (the card, then its own line; chat 11/5b confirms); the rest shuffled
  const bs = shuffle(builds), leadBuilds = [];
  cardKeys.forEach(k => { const i = bs.findIndex(q => q.item && (q.item.ctag || q.item.frame || norm(q.item.es)) === k); if (i >= 0) leadBuilds.push(bs.splice(i, 1)[0]); });
  noSeam(leadBuilds.concat(bs)); noSeam(shuffle(ears)); noSeam(exs); noSeam(shuffle(picks)); noSeam(shuffle(typed));
  return qs;
}
function composeReplies(lesson) {
  const byEs = new Map((lesson.items || []).map(it => [norm(it.es), it]));
  // the reply's own words and meaning come from the pack's entry (a reply met in chapter 1 is that item for its history, but it is
  // HEARD here as the reply: "¿Con leche?", not "con leche")
  const raw = new Map((((activePack().flow || {}).asks || []).find(l => l.id === lesson.id) || { items: [] }).items.map(d => [norm(d.es), d]));
  const beats = [];
  (lesson.sets || []).forEach(set => (set.replies || []).forEach(es => { const it = byEs.get(norm(es)), r = raw.get(norm(es)) || it; if (it) beats.push({ type: "reply_hear", item: it, es: r.es, en: r.en, set, options: set.replies.map(x => (raw.get(norm(x)) || byEs.get(norm(x)) || { en: x }).en), arc: true }); }));
  // shuffled so no ask comes twice in a row, each reply once
  let order = shuffle(beats);
  const clash = (x, y) => x.set === y.set || x.item === y.item;   // never the same ask, nor the same reply, twice in a row (Tom 10/24)
  for (let tries = 0; tries < 120 && order.some((b, i) => i > 0 && clash(order[i - 1], b)); tries++) order = shuffle(beats);
  const qs = order.slice();
  const half = Math.ceil((lesson.sets || []).length / 2);
  const firstSets = (lesson.sets || []).slice(0, half), lastSets = (lesson.sets || []).slice(half);
  const itemsOf = sets => [...new Set(sets.flatMap(st => st.replies.map(r => byEs.get(norm(r))).filter(Boolean)))];
  const a = itemsOf(firstSets), b = itemsOf(lastSets).filter(it => !a.includes(it));
  if (a.length >= 3) qs.push({ type: "pairs", items: a, arc: true, lap: true });
  if (b.length >= 3) qs.push({ type: "pairs", items: b, arc: true, lap: true });
  return qs;
}
/* A HEARD PRICE IS PICKED FROM AMONG NUMBERS ("price-near", SHIPPED v804). Tom's two screenshots 12/31 (That's four euros beside Right away and
   And the tapa?): "when the response is a number and euros its obviously not options like right away ... especially when you are hearing
   it. we should make it harder. have two? okay is a step in the right direction". When the reply played is a whole-number price, the
   choices become: the price; any reply of the sentence's own that carries a number (Two? Okay, another price); and, to fill three, other
   prices in the same wording. The other prices are chosen to be the ones an ear confuses: first a number the learner's own line just
   said (las dos ca\u00f1as: That's two euros), then the sound-alikes (cuatro: catorce, cuarenta), then the neighbours. Only numbers the
   learner's deck holds are used, so nothing unmet is shown. A price the deck cannot name (veintitr\u00e9s, or one with cents) is left alone. */
function _priceChoices(q) {
  try {
    if (!isStaged("price-near") || !q || !q.set || !q.item || !q.es || !q.en || !Array.isArray(q.options)) return;
    const m = norm(q.es).match(/^son (.+?)( euros)?$/); if (!m) return;
    const nums = (ALL_ITEMS || []).filter(x => x.num != null && x.en && !x.price), byWord = new Map(nums.map(x => [norm(x.es), x])), byNum = new Map(nums.map(x => [x.num, x]));
    const ans = byWord.get(m[1]); if (!ans) return;
    const tail = / euros$/.test(q.en) ? " euros" : "", price = it => "That's " + it.en + tail;
    if (price(ans) !== q.en) return;                                    // the wording is not the one this rule knows: leave the choices alone
    const said = es => norm(es).split(/\s+/).map(w => byWord.get(w)).filter(Boolean);   // the numbers a line says
    const pairs = (q.item.replies || []).concat(q.item.replies2 || []);
    const kept = [], taken = new Set([ans.num]);
    q.options.forEach(o => { if (o === q.en || kept.includes(o)) return; const p = pairs.find(r => r[1] === o), ns = p ? said(p[0]) : []; if (ns.length && !ns.some(x => x.num === ans.num)) { kept.push(o); ns.forEach(x => taken.add(x.num)); } });
    const n = ans.num, order = [];
    said(q.set.line || "").forEach(x => order.push(x.num));
    [n + 10, n * 10, n % 10 === 0 ? n / 10 : null, n > 10 ? n - 10 : null, n + 1, n - 1].forEach(v => { if (v != null) order.push(v); });
    nums.slice().sort((a, b) => Math.abs(a.num - n) - Math.abs(b.num - n)).forEach(x => order.push(x.num));
    const out = [q.en].concat(kept.slice(0, 2));
    for (const v of order) { if (out.length >= 3) break; const it = byNum.get(v); if (!it || taken.has(v)) continue; taken.add(v); out.push(price(it)); }
    if (out.length === 3 && new Set(out).size === 3) q.options = out;
  } catch (e) { console.warn("price-near not applied", e); }
}
function renderReplyHear(q) {
  const item = q.item, set = q.set, body = $("#qbody");
  _anchor(body);
  const top = el(`<div class="top"></div>`);
  const place = set ? set.place : q.place;   // the same beat hears a reply (after your line) or a sentence on its own (hear_pick)
  top.appendChild(el(`<div class="direction">${set ? "They answer" : "What did you hear?"}${place ? ` <span class="at">· ${place}</span>` : ""}</div>`));
  if (set) { const line = el(`<div class="act-sit need you-said"><span class="ys-label">You said</span><span class="ys-line">${set.line}</span></div>`); top.appendChild(line); if ((item.hint || []).length) _hairlineWords(line.querySelector(".ys-line"), { words: item.hint.map(h => [h[1], h[0]]) }); }   // the hint mark on the line you said (Tom 10/25)
  else top.appendChild(el(`<div class="act-sit need">Listen, then pick what it meant.</div>`));
  const silent = run.soundOff || state.sound === false || !("speechSynthesis" in window);
  const said = q.es || item.es, meaning = q.en || item.en;
  // THE EXCHANGE, HEARD (STAGED exchange-voices, Tom 11/4): your line first in your voice, then their reply in another; slow slows the reply only
  const voices = !!(set && isStaged("exchange-voices"));
  // THE REPLY STAYS ON ITS OWN SCREEN (Tom 11/24, STAGED "reply-stays"): your line's end handler also fires when the line is CUT (the next screen's
  // autoplay cancels it), so the reply was spoken 700ms later over whatever came next ("ya he terminado", then "tinto o blanco"). The reply now
  // speaks only while this beat is still the one on screen, and only for the latest tap (two taps no longer say it twice).
  const hear = slow => { if (voices) { const tok = q._hearTok = (q._hearTok || 0) + 1; speak(set.line, undefined, { onend: () => setTimeout(() => { if (isStaged("reply-stays") && (!run || !run.qs || run.qs[run.idx] !== q || q._hearTok !== tok)) return; speak(said, slow ? 0.55 : undefined, { who: "them", queue: true }); }, 700) }); } else slow ? speak(said, 0.55) : speak(said); };   // a breath between the two voices (Tom 11/4)
  const play = audioControl(hear, { speed: true });
  const stage = el(`<div class="listen-stage"></div>`);
  if (silent) stage.appendChild(el(`<div class="act-sit need you-said they-say"><span class="ys-label">${set ? "They say" : "The line"}</span><span class="ys-line">${said}</span></div>`));   // no sound: their line, labelled, under yours (Tom 10/26, mock A: the dialogue)
  else { stage.appendChild(play); stage.appendChild(el(`<div class="hint">${set ? (voices ? "They answer. Tap to hear the exchange again" : "They answer. Tap to hear it again") : "Tap to hear it again"}</div>`)); }
  top.appendChild(stage);
  body.appendChild(top);
  if (!silent) setTimeout(() => { if (!run.answered) play._fire(); }, 350);   /* [tune] autoplay-on-entry */
  q.esOnStage = true; q.noEn = true; q.noAudio = true; q.earReveal = true;
  if (!q._shuffled) { _priceChoices(q); q.options = shuffle(q.options.slice()); q._shuffled = true; }   // the right meaning never sits in the same seat
  const okIndex = q.options.indexOf(meaning);
  const answers = el(`<div class="answers at63"></div>`);
  const choices = _signChoices(q.options, okIndex, item, () => {
    if (silent) return;
    const pl = el(`<div class="played-line"></div>`);            // the stage gives way to the reply's line and its replay (the ear never loses the answer)
    pl.appendChild(audioControl(() => speak(said, undefined, voices ? { who: "them" } : undefined))); pl.appendChild(el(`<span>${said}</span>`));
    stage.replaceWith(pl); setTimeout(() => pl.classList.add("show"), 20);
  });
  answers.appendChild(choices);
  body.appendChild(answers);
  if (!silent) setTimeout(() => listenEscape($("#footer") || footer(``), q, { keep: true }), 0);   // the exchange is a listening rung: it carries the escape too (Tom 10/26)
}
function composeAsks(lesson, newItems) {
  const pool = lesson.items || [], qs = [];
  (newItems.length ? newItems : []).forEach(it => qs.push({ type: "present", item: it, arc: true }));
  if (newItems.length && pool.length >= 3) boardsOf(pool.slice()).forEach(b => qs.push({ type: "pairs", mode: "text", items: b, arc: true }));
  const tilesOf = t => t.split(/\s+/).map(w => w.replace(/^[\u00bf\u00a1("\u00ab]+|[?!).,;:"\u00bb]+$/g, "").toLowerCase()).filter(Boolean);
  const which = k => shuffle(pool.filter(it => (it.sits || [])[k])).map(it => ({ type: "ask_which", item: it, pool, place: it.sits[k][0], sit: it.sits[k][1], arc: true }));
  const build = shuffle(pool.filter(it => it.contextEs)).map(it => _askBuild(it, pool));
  const add = block => { if (block.length > 1 && qs.length && qs[qs.length - 1].item === block[0].item) block.push(block.shift()); block.forEach(q => qs.push(q)); };   // no ask twice in a row across a seam
  add(which(0)); add(build); add(which(1));
  if (pool.length >= 3) boardsOf(pool.slice()).forEach((b, i) => qs.push({ type: "pairs", items: b, arc: true, encoreFirst: !isStaged("pairs-chain") && i === 0, lap: true }));   // the final pass: hear them all
  return qs;
}
/* WHICH ONE DO YOU SAY? (the asks' own rung): a situation in plain English, the session's asks as the answers. Picking is knowing which
   ask to reach for when it is your turn. Anchored like every chapter-1 rung: the line up top, the answers in the lower third. */
function renderAskWhich(q) {
  const item = q.item, body = $("#qbody");
  _anchor(body);
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">Which one do you say?${q.place ? ` <span class="at">\u00b7 ${q.place}</span>` : ""}</div>`));   // shape B2 (Tom 10/5): the place in the row, the want as the line
  top.appendChild(el(`<div class="act-sit need">${q.sit}</div>`));
  body.appendChild(top);
  q.grownBelow = true; q.esOnStage = true;
  const all = (q.pool && q.pool.length ? q.pool : run.lesson.items).slice();
  const opts = shuffle(all.length > 4 ? [item].concat(sample(all.filter(x => x !== item), 3)) : all);   // four answers at most (a five-ask session, Part 2): the ask plus three of the others
  const answers = el(`<div class="answers at63"></div>`);
  const choices = _signChoices(opts.map(o => o.es), opts.indexOf(item), item, ok => { if (ok) _hairlineWords(choices.children[opts.indexOf(item)], item); });
  answers.appendChild(choices);
  body.appendChild(answers);
}
/* THE HINTS (Tom 10/5; mock dev/hint-scheme.html). Two forms, one mark, the hairline:
   - under an ANSWER (the prompt was not a translation): once the answer stands, each of its words wears a hairline; a tap shows that
     word's English in a solid bubble and its line turns gold. Nothing before the answer.
   - on a PROMPT that is the answer's English: a Hint button at the end of the direction row; pressed, each piece of the English gets a
     hairline with its Spanish beneath, in English order (the Spanish order stays the learner's). A peek is free.
   Never on a card (it already gives the meaning), never on the word under test. */
function _hairlineWords(host, item) {
  if (!host || !(item.words || []).length) return;
  // every mark is found on the plain text first, then the HTML is built once: a word is never matched inside a tag already inserted
  // ("pan" inside <span>, Tom's screenshot 10/27). Case-insensitive, the line keeps its own casing (the exchange's YOU SAID line, Tom 10/25).
  const text = host.textContent, marks = [];
  item.words.forEach(w => {
    const re = new RegExp(w[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig"); let m;
    while ((m = re.exec(text))) { const a = m.index, b = a + m[0].length; if (!marks.some(k => a < k.end && b > k.start)) { marks.push({ start: a, end: b, en: w[1] }); break; } }
  });
  marks.sort((a, b) => a.start - b.start);
  // a mark keeps the punctuation glued to it (¿ before, ?!., after), so a line never breaks between a word and its question mark (Tom 11/4)
  marks.forEach(k => { while (k.start > 0 && /[\u00bf\u00a1("\u00ab]/.test(text[k.start - 1])) k.start--; while (k.end < text.length && /[?!.,;:"\u00bb)]/.test(text[k.end])) k.end++; });
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  let html = "", pos = 0;
  marks.forEach(k => { html += esc(text.slice(pos, k.start)) + `<span class="hl" data-en="${esc(k.en).replace(/"/g, "&quot;")}">${esc(text.slice(k.start, k.end))}</span>`; pos = k.end; });
  html += esc(text.slice(pos));
  host.innerHTML = html; host.classList.add("hinted");
  host.querySelectorAll(".hl").forEach(n => n.addEventListener("click", e => {
    e.stopPropagation();
    const was = n.classList.contains("open");
    host.querySelectorAll(".hl.open").forEach(o => { o.classList.remove("open"); const p = o.querySelector(".hint-pop"); if (p) p.remove(); });
    if (!was) { n.classList.add("open"); n.appendChild(el(`<span class="hint-pop">${n.dataset.en}</span>`)); }
  }));
}
function _attachHint(body, q) {
  const dirEl = body.querySelector(".conv-cuewrap .direction"), cue = body.querySelector(".conv-cuewrap .cue-meaning");
  if (!dirEl || !cue || !(q.hint || []).length) return;
  const plain = cue.innerHTML;
  const paired = q.hint.map(p => p[1] ? `<span class="hint-col"><span class="pc">${p[0]}</span><span class="hint-es">${p[1]}</span></span>` : p[0]).join(" ");
  dirEl.classList.add("split");
  dirEl.innerHTML = `<span>${dirEl.innerHTML}</span>`;
  const btn = el(`<button class="hint-btn" aria-pressed="false">Hint</button>`);
  const set = on => {
    btn.classList.toggle("on", on); btn.setAttribute("aria-pressed", on ? "true" : "false");
    cue.innerHTML = on ? paired : plain; cue.classList.toggle("hinting", on);
    if (on) q.peeked = true;
  };
  btn.addEventListener("click", () => set(!btn.classList.contains("on")));
  dirEl.appendChild(btn);
  if (q.hintOpen) set(true);   // a line that came back after a miss opens with its hint showing (chat 12/31, staged review-miss-back). Set here, not by a click: a click in a screen's first moments is swallowed.
}
/* SOUNDS YOU'LL SAY (STAGED "sounds-1", Tom 10/6): nine Key Sound cards (introduction, a two-choice confirm) -> the wall in two rounds
   (one word at a time, the key part among decoys) -> the run of nine, said out loud -> the ending. Nothing here touches the SRS: the
   carriers are not items. */
function composeSounds(lesson) {
  const items = lesson.items || [], qs = [];
  items.forEach(it => qs.push({ type: "key_sound", item: it, arc: true }));
  const half = Math.ceil(items.length / 2);
  qs.push({ type: "sound_wall", items: items.slice(0, half), arc: true });
  if (items.length > half) qs.push({ type: "sound_wall", items: items.slice(half), arc: true });
  items.forEach((it, i) => qs.push({ type: "say_it", item: it, n: i + 1, of: items.length, arc: true }));
  qs.push({ type: "sounds_end", items, arc: true, lap: true });
  return qs;
}
function goldHtml(word, gold) {
  if (!gold) return word;
  const i = word.indexOf(gold); if (i < 0) return word;
  return word.slice(0, i) + `<span class="g">${gold}</span>` + word.slice(i + gold.length);
}
function renderKeySound(q) {
  const it = q.item, body = $("#qbody");
  body.appendChild(el(`<div class="present-label">KEY SOUND</div>`));
  body.appendChild(el(`<div class="present-card key-sound">
    <div class="present-es">${goldHtml(it.es, it.gold)}</div>
    <div class="snd-whisper">${it.en}</div>
    <div class="snd-rule">${(r => it.gold ? r.replace(new RegExp("(^|[^\\p{L}])(" + it.gold + ")(?![\\p{L}])", "u"), `$1<span class="g">$2</span>`) : r)(it.rule)}</div>
    ${(it.more || []).length ? `<div class="snd-more">${it.more.map((m, i) => `<span class="hl" data-i="${i}">${goldHtml(m[0], m[1])}</span>`).join("")}</div>` : ""}
  </div>`));
  // the other carriers wear the hairline (the hint mark): a tap says the word and shows what it means (Tom 10/6)
  body.querySelectorAll(".snd-more .hl").forEach(n => n.addEventListener("click", () => {
    const m = it.more[+n.dataset.i]; const was = n.classList.contains("open");
    body.querySelectorAll(".snd-more .hl.open").forEach(o => { o.classList.remove("open"); const p = o.querySelector(".hint-pop"); if (p) p.remove(); });
    speak(m[0]);
    if (!was && m[2]) { n.classList.add("open"); n.appendChild(el(`<span class="hint-pop">${m[2]}</span>`)); }
  }));
  const play = audioControl(slow => { slow ? speak(it.es, 0.55) : speak(it.es); }, { speed: true });
  const arow = el(`<div class="present-audio"></div>`); arow.appendChild(play); arow.appendChild(el(`<span class="audio-hint">Tap to hear it, or hear it slowly</span>`));
  body.appendChild(arow);
  if (run.idx === 0 && run.lesson.note) body.appendChild(el(`<div class="snd-once">${run.lesson.note}</div>`));   // the say-line law's one disclaimer, first card only (chat 10/6)
  setTimeout(() => play._fire(), 250);
  body.appendChild(el(`<div class="microrep">Tap the pronunciation</div>`));
  const two = shuffle([{ t: it.say, ok: 1 }, { t: it.wrong, ok: 0 }]);
  const opts = el(`<div class="opts">${two.map(o => `<button class="opt" data-ok="${o.ok}">${o.t}</button>`).join("")}</div>`);
  let odone = false;
  opts.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.ok === "1") {
      if (odone) return; odone = true; playSound("correct"); haptic("correct"); b.classList.add("got");
      const f = footer(`<button class="btn" id="pcont">Continue</button>`);
      f.querySelector("#pcont").addEventListener("click", () => slideOut(next));
    } else { haptic("press"); b.classList.add("dim"); opts.querySelectorAll(".opt").forEach(o => { if (o.dataset.ok === "1") o.classList.add("hinted"); }); }
  }));
  body.appendChild(opts);
  if (isStaged("opts-whole")) _wholePoint(opts);   // the row is a layer of its own: it starts on a whole point (12/14)
  const canBack = run.idx > 0 && run.qs[run.idx - 1] && run.qs[run.idx - 1].type === "key_sound";
  if (canBack) { const f = footer(`<button class="btn grey" id="pback">${icon('caret-left', 18)} Back</button>`); f.querySelector("#pback").addEventListener("click", () => { run.idx--; renderQuestion(); }); }
  else clearFooter();
}
function renderSoundWall(q) {
  const body = $("#qbody");
  _anchor(body);
  const asks = shuffle(q.items.slice());
  const tiles = shuffle(q.items.flatMap(it => [{ t: it.part, it }, { t: it.decoy, it: null }]));
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">Find the sound</div>`));
  const count = el(`<div class="found-count"></div>`); top.appendChild(count);
  const word = el(`<div class="wall-word"></div>`); top.appendChild(word);
  const sub = el(`<div class="wall-sub">The part in gold: how does it sound?</div>`); top.appendChild(sub);
  body.appendChild(top);
  const wall = el(`<div class="sound-wall"></div>`);
  const btns = new Map();
  tiles.forEach(t => { const b = el(`<button class="choice">${t.t}</button>`); btns.set(t, b); wall.appendChild(b); });
  top.appendChild(wall);                                            // the grid hangs under the word in flow (it can be ten tiles tall)
  let i = 0, wrongThis = false, missed = 0;
  const show = () => { count.textContent = `${i} of ${asks.length} found`; word.innerHTML = goldHtml(asks[i].es, asks[i].gold); wrongThis = false; setTimeout(() => speak(asks[i].es), 200); };
  const finish = () => {
    playSound("correct");
    const barEl = document.querySelector(".pbar > i");
    if (barEl) { run.pct = Math.max(run.pct || 0, Math.round((run.idx + 1) / run.qs.length * 100)); barEl.style.width = run.pct + "%"; }
    count.textContent = `${asks.length} of ${asks.length} found`; word.textContent = "You found every sound."; sub.innerHTML = missed ? (missed === 1 ? "One took a second look." : `${missed} took a second look.`) : "&nbsp;";   // the line keeps its height: the tiles do not shift (Tom 10/6)
    const cf = footer(`<button class="btn" id="cont">Continue</button>`);
    let gone = false; cf.querySelector("#cont").addEventListener("click", () => { if (gone) return; gone = true; slideOut(next); });
  };
  tiles.forEach(t => btns.get(t).addEventListener("click", () => {
    const b = btns.get(t); if (b.classList.contains("found") || i >= asks.length) return;
    if (t.it === asks[i]) {
      b.classList.add("found"); playSound("correct"); haptic("correct"); if (wrongThis) missed++; i++;
      if (i >= asks.length) finish(); else show();
    } else {
      if (!wrongThis) run.wrong++; wrongThis = true;
      b.classList.add("shake-x"); setTimeout(() => b.classList.remove("shake-x"), 400); playSound("wrong");
    }
  }));
  show();
}
function renderSayIt(q) {
  const it = q.item, body = $("#qbody");
  _anchor(body);
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">Say it</div>`));                    // the wall's format (Tom 10/6): the direction, then the count beneath
  top.appendChild(el(`<div class="found-count">${q.n - 1} of ${q.of} said</div>`));
  top.appendChild(el(`<div class="big-word">${goldHtml(it.es, it.gold)}</div>`));
  top.appendChild(el(`<div class="say-re">${it.say}</div>`));
  const arow = el(`<div class="present-audio say-row"></div>`);
  const play = audioControl(() => speak(it.es));
  arow.appendChild(play);
  // THE MIC CHECK is parked, not deleted (Tom 10/8): on iPhone, any web speech recognition moves playback to the quiet earpiece and the
  // route does not come back for the rest of the session. The whole path (auto-listen, the ring, the match, THAT'S IT) stays behind the
  // "mic-check" compare switch for Tom's testing, and for the native app, which can own the audio route. Off: say it, tap Said it.
  const Rec = isStaged("mic-check") ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
  const heard = el(`<div class="heard"></div>`);
  if (run.speakOff) arow.appendChild(el(`<span class="audio-hint">Just listen for now</span>`));   // the escape fired: listening only (Tom 10/6)
  else if (Rec && !(run.soundOff || state.sound === false)) {
    const mic = el(`<button class="mic" aria-label="Say it to the microphone">${icon("microphone", 20)}</button>`);
    const wordEl = top.querySelector(".big-word"), saidBtn = () => top.querySelector("#said");
    // THE LEVEL METER (Tom 10/6): the ring follows your voice. A second mic stream (getUserMedia) feeds an analyser; each frame sets
    // --level on the ring. If the phone refuses a second stream, the phone's sound-start/sound-end events drive the ring instead.
    let meterStop = null;
    const startMeter = async () => {
      // OFF (Tom 10/8): opening a second mic stream flips iPhone's audio route to the quiet earpiece speaker and it did not flip back after the
      // mic closed. The ring follows the phone's sound-start/sound-end events instead. (Kept behind state.micMeter for a future try.)
      if (!state.micMeter) return;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const AC = window.AudioContext || window.webkitAudioContext; const ctx = new AC();
        const src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser(); an.fftSize = 512; src.connect(an);
        const buf = new Uint8Array(an.fftSize); let raf = 0, smooth = 0;
        const tick = () => { an.getByteTimeDomainData(buf); let sum = 0; for (let k = 0; k < buf.length; k++) { const v = (buf[k] - 128) / 128; sum += v * v; }
          const rms = Math.sqrt(sum / buf.length); smooth = Math.max(rms, smooth * 0.82);
          const lvl = Math.min(1, smooth * 6);
          mic.style.boxShadow = `0 0 0 ${(4 + 18 * lvl).toFixed(1)}px rgba(216,183,19,${(0.10 + 0.22 * lvl).toFixed(3)})`; mic.style.transform = `scale(${(1 + 0.12 * lvl).toFixed(3)})`;   // set here, not in CSS calc (WebKit)
          mic.classList.toggle("hearing", lvl > 0.12); raf = requestAnimationFrame(tick); };
        raf = requestAnimationFrame(tick);
        meterStop = () => { cancelAnimationFrame(raf); stream.getTracks().forEach(t => t.stop()); try { ctx.close(); } catch (_) {} mic.style.boxShadow = ""; mic.style.transform = ""; mic.classList.remove("hearing"); meterStop = null; };
        mic.classList.add("metered");
      } catch (_) { /* no second stream: the event-driven pulse stays */ }
    };
    const listen = () => {
      if (mic.classList.contains("live") || mic.classList.contains("hit")) return;
      let rec; try { rec = new Rec(); } catch (_) { heard.textContent = "The microphone is not available here."; return; }
      rec.lang = (typeof activePack === "function" ? activePack().tts : "es-ES"); rec.maxAlternatives = 3; rec.interimResults = true;   // a match counts the moment it appears, not after the phone decides you have stopped (Tom 10/8)
      mic.classList.add("live"); heard.textContent = "Listening…";
      // the phone reports when sound starts and stops: the ring quickens; the meter above takes over when it can
      rec.onsoundstart = rec.onspeechstart = () => { if (!mic.classList.contains("metered")) mic.classList.add("hearing"); heard.textContent = "Hearing you…"; };
      rec.onsoundend = rec.onspeechend = () => { if (!mic.classList.contains("metered")) mic.classList.remove("hearing"); };
      let settled = false;
      rec.onresult = e => {
        if (settled) return;
        const alts = []; for (let k = 0; k < e.results.length; k++) for (let m = 0; m < e.results[k].length; m++) alts.push(e.results[k][m].transcript);
        const hit = alts.some(a => norm(a).includes(norm(it.es))); const final = e.results[e.results.length - 1].isFinal;
        if (!hit && !final) return;                                    // still listening: wait for a match or the final word
        settled = true; try { rec.stop(); } catch (_) {}
        if (hit) {
          // a right answer, in the house grammar: the ding, the word's green sweep, the kicker (Tom 10/6: it should feel like you got it right)
          playSound("correct"); haptic("correct");
          mic.classList.add("hit"); if (wordEl) { wordEl.classList.add("said"); wordEl.appendChild(el(`<span class="sweep2"></span>`)); }   // the green word and its sweep: kept (Tom 10/6)
          heard.innerHTML = `<div class="res-yours">THAT'S IT</div><div>You said ${it.es}.</div>`;   // copy under review (mock dev/say-it-win-options.html)
          const sb = saidBtn(); if (sb) sb.textContent = "Next";
        } else heard.innerHTML = `We heard "${alts[0]}". Try it once more, or move on.`;
      };
      rec.onerror = () => { heard.textContent = "The microphone did not catch that."; };
      rec.onend = () => { mic.classList.remove("live"); if (!mic.classList.contains("metered")) mic.classList.remove("hearing"); if (meterStop) meterStop(); mic.classList.remove("metered"); };
      rec.onstart = () => { if (!state.micOk) { state.micOk = true; save(); } };   // the phone let us listen once: from now on Say it listens by itself
      startMeter().finally(() => { try { rec.start(); } catch (_) { mic.classList.remove("live"); heard.textContent = "The microphone is not available here."; if (meterStop) meterStop(); } });
    };
    mic.addEventListener("click", listen);
    q._listen = listen;
    arow.appendChild(mic);
    arow.appendChild(el(`<span class="audio-hint">Hear it, or say it to the mic</span>`));
  } else arow.appendChild(el(`<span class="audio-hint">Say it, then tap to compare</span>`));
  top.appendChild(arow); top.appendChild(heard);
  const two = el(`<div class="two"><button class="btn" id="said">${run.speakOff ? "Next" : "Said it"}</button></div>`);   // no Again: the speaker already replays (Tom 10/6)
  let gone = false; two.querySelector("#said").addEventListener("click", () => { if (gone) return; gone = true; if (!run.speakOff) run.saidN = (run.saidN || 0) + 1; slideOut(next); });   // the ledger counts what you said out loud (Tom 10/8, option A)
  top.appendChild(two);
  body.appendChild(top);
  clearFooter();
  if (!run.speakOff) speakEscape(top, q);
  // the word plays, then the mic listens by itself once the phone has allowed it before (Tom 10/6); the first time still takes a tap
  setTimeout(() => {
    if (q._listen && state.micOk) { play.querySelector(".ac-speaker").classList.add("playing"); speak(it.es, null, { onend: () => { play.querySelector(".ac-speaker").classList.remove("playing"); setTimeout(() => { if (!run.answered) q._listen(); }, 250); } }); }
    else play._fire();
  }, 350);
  if (q._listen && !state.micOk) heard.textContent = "Tap the mic once to let the app listen.";
}
/* the speaking session's escape (Tom 10/6), the ear escape's sibling: listen for now, or come back when you can speak (parked like an ear session;
   the tile says Saved for speaking and offers it first next new day) */
function speakEscape(container, q) {
  const w = el(`<button class="whisper-escape">I can't speak right now</button>`);
  container.appendChild(w);
  w.addEventListener("click", () => {
    const body = $("#qbody");
    body.innerHTML = "";
    body.appendChild(el(`<div class="swapnote">
      <span class="big">This one is built for your voice.</span>
      <span>Listen for now, or come back when you can speak. It will be waiting on Home.</span></div>`));
    const cf = footer(`<button class="btn" id="swapcont">Keep going, just listening</button><button class="btn grey" id="swappark">Come back when I can speak</button>`);
    cf.querySelector("#swapcont").addEventListener("click", () => {
      // listening only: the rest of the run is not worth clicking through (Tom 10/6), so the remaining words become "Which one sounds
      // different?" rounds, one per sound that has an odd one out; the ending stays
      run.speakOff = true;
      const rest = run.qs.slice(run.idx).filter(x => x.type === "say_it").map(x => x.item).filter(it => it.odd);
      const tail = run.qs.slice(run.idx).filter(x => x.type !== "say_it");
      run.qs = run.qs.slice(0, run.idx).concat(rest.map(it => ({ type: "odd_one", item: it, pool: run.lesson.items, arc: true })), tail);
      body.className = ""; body.innerHTML = ""; renderQuestion();
    });
    cf.querySelector("#swappark").addEventListener("click", () => { parkEarSession(); leaveSession(); });
  });
}
/* WHICH ONE SOUNDS DIFFERENT? (the sounds session's listening form, Tom 10/6): three words that share the key sound and one that does not,
   plain, no gold (the gold would give it away). Tap the odd one; the reveal says why. */
function renderOddOne(q) {
  const it = q.item, body = $("#qbody");
  _anchor(body);
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">Which one sounds different?</div>`));
  top.appendChild(el(`<div class="act-sit need">Three of these share a sound.</div>`));   // the exercise size, like every other rung's line
  const sub = el(`<div class="odd-sub">Read them. Tap the one that does not belong.</div>`); top.appendChild(sub);
  body.appendChild(top);
  // no audio before the answer (Tom 10/6, mock D3): hearing the four would hand over the answer; the reveal plays the odd one
  const words = shuffle([it.es, ...(it.more || []).slice(0, 2).map(m => m[0]), it.odd[0]]);
  const grid = el(`<div class="odd4"></div>`);
  let done = false;
  words.forEach(w => {
    const b = el(`<button class="choice">${w}</button>`);
    b.addEventListener("click", () => {
      if (done) return;
      if (w === it.odd[0]) {
        done = true; b.classList.add("correct"); [...grid.children].forEach(c => { if (c !== b) c.classList.add("dim"); });
        run.oddN = (run.oddN || 0) + 1;                   // the ledger's listening-path row: odd ones found
        playSound("correct"); haptic("correct"); setTimeout(() => speak(w), 250);
        sub.textContent = it.odd[1];
        const barEl = document.querySelector(".pbar > i"); if (barEl) { run.pct = Math.max(run.pct || 0, Math.round((run.idx + 1) / run.qs.length * 100)); barEl.style.width = run.pct + "%"; }
        const cf = footer(`<button class="btn" id="cont">Continue</button>`);
        let gone = false; cf.querySelector("#cont").addEventListener("click", () => { if (gone) return; gone = true; slideOut(next); });
      } else { run.wrong++; b.classList.add("shake-x"); setTimeout(() => b.classList.remove("shake-x"), 400); playSound("wrong"); }
    });
    grid.appendChild(b);
  });
  const answers = el(`<div class="answers at63 odd-answers"></div>`); answers.appendChild(grid); body.appendChild(answers);
  clearFooter();
}
function renderSoundsEnd(q) {
  const body = $("#qbody");
  _anchor(body);
  const barEl = document.querySelector(".pbar > i"); if (barEl) { run.pct = 100; barEl.style.width = "100%"; }
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">Sounds you'll say</div>`));
  top.appendChild(el(`<div class="end-line">You said all ${q.items.length === 9 ? "nine" : q.items.length} out loud.</div>`));
  top.appendChild(el(`<div class="end-sub">You will hear every one of them in the next sessions. Now you know what you are hearing.</div>`));
  top.appendChild(el(`<div class="grid9">${q.items.map(it => `<div class="cell9">${goldHtml(it.es, it.gold)}<small>${it.say}</small></div>`).join("")}</div>`));   // the nine carriers, gold letters kept, say line under each (Tom 10/6, mock E1)
  body.appendChild(top);
  const cf = footer(`<button class="btn" id="cont">Continue</button>`);
  let gone = false; cf.querySelector("#cont").addEventListener("click", () => { if (gone) return; gone = true; slideOut(next); });
}
function composeSession(lesson) {
  state.sessionSeq = (state.sessionSeq || 0) + 1; save();             // §6 variety rule clock (srs.js reads it)
  const lessonItems = lesson.items || [];
  const newItems = lessonItems.filter(it => exposuresOf(it) === 0);   // teach ALL new (coverage before unlock)
  const rungCap = lessonDone(lesson.id) ? null : 2;   // §4.1 first-pass cap: introducing → never cold

  // §6 LESSON PURITY (2026-07-21): a lesson session carries ONLY the lesson's own items —
  // the tile's promise IS the session's contents, and the primer's scene is never broken
  // by a woven stranger. Cross-lesson SRS review (warm-up misses, due backlog, cram
  // criticals, restores) lives entirely in the Practice session (composeReview); home
  // promotes Practice dynamically by due-queue. The close's frame-swap filler is the one
  // sanctioned cross-lesson touch (a ritual composition, not review). Lessons now reliably
  // open primer → first presentation card.
  const reviewPool = newItems.length ? [] : lessonItems.slice();      // replays drill own items only
  if (lesson.numbers && isStaged("numbers-1")) return composeNumbers(lesson);   // numbers are an ear skill: their own session shape
  if (lesson.sentences) return composeSentences(lesson);                       // sentences by place: build, hear, the exchange, the board
  if (lesson.replySet) return composeReplies(lesson);                           // what they say back: hear the reply, pick what it meant
  if (lesson.asks) return composeAsks(lesson, newItems);                         // the asks: a frame and a slot, their own session shape
  if (lesson.sounds) return composeSounds(lesson);                              // the key sounds: introduce, find them, say them

  const qs = [];

  // A SESSION OPENED AGAIN IS THE FULL RUNDOWN (Tom 11/5, STAGED replay): a chapter-one kit replays as the whole session in its own
  // shapes, cards only for words it gained since, every word on the board and its rung, the listening board to close
  if (isStaged("replay") && isStaged("journey-1") && lessonDone(lesson.id) && chapterOf(lesson) === 0 && !lesson.sounds && !lesson.numbers)
    return _priceCloser(lesson, composeKitInterleaved(lesson, newItems, [], rungCap, { all: true }));
  // redo of a completed lesson → no new items to weave, just drill.
  // §4.1 replay rule holds by construction: presentation cards key on exposures === 0,
  // so replayed items enter at their current rung, never back at the card.
  if (!newItems.length) {
    const board = extractPairsBoard(reviewPool);                      // §7.1 pairs: the review workhorse
    shuffle(reviewPool.map(it => reviewQuestion(it, reviewPool, rungCap))).forEach(q => qs.push(q));
    // varied seat [tune]: every replay opened ON the board (Tom, 2026-08-02) - it now lands
    // anywhere in the first few slots so replays don't all begin identically
    if (board) qs.splice(Math.min(pick([0, 1, 2, 3]), qs.length), 0, board);
    const out = applyRhythm(qs.length ? qs : lessonItems.map(it => ({ type: chooseType(it), item: it })));
    if (chapterFloor(lesson).lesson === "scaffolded") {               // ruling 6: chapter one has no cold typing, replays included
      const COLD = ["type_translation", "listen_type", "speak_it", "audio_cloze", "word_fill"];
      out.forEach(q => { if (q.item && COLD.includes(q.type)) q.type = scaffoldedFormFor(q.item); });
      out.push(...closeRepsFloored(lesson));
      return _applyFloor(out, lesson);
    }
    out.push(...closeReps(lesson));                                   // §7.1 the close: the last reps, always
    return out;
  }

  // ===== MACHINE ARC (the Forge ruling, 2026-08-02): Present → Forge → Conveyor →
  // Exchange → close. The learner BUILDS the frame itself, then operates it; fillers are
  // taught by the conveyor's cues (the filler-Grasp MC is REMOVED for machines — more
  // production, less selection). Non-machine lessons keep the five-beat ladder below. =====
  if (lesson.machines && isStaged("journey-1")) return composeRoom(lesson);   // a room of two machines (journey-1, SHIPPED v278)
  if (lesson.machine && lesson.frame) {
    const shell = _enShell(lessonItems);
    const cues = lessonItems.map(it => ({ item: it, p: _frameParts(lesson.frame, it.es), fen: _fillerEn(shell, it.en) }))
      .filter(x => x.p && x.p.filler.trim() && x.fen);
    if (cues.length >= 2) {
      // MACHINE INTRO RESTRUCTURE (chat ruling 2026-08-02, supersedes the Forge arc order):
      // ONE Forge-present screen (frame meaning + build it - the machine IS the new phrase),
      // then the conveyor serves every filler (taught-moment = first serve, the new-mark
      // guides the first meeting), then the exchange. No present cards in machine lessons.
      // DEPTH RULING 2 (2026-08-05): the machine lesson grows to ~4 REAL minutes, sized by
      // Tom's measured medians (paper minutes are dead). Forge-present + lap 1 → Weld x4
      // (all fillers) → Conveyor lap 2 (cues shuffled; keyboard once climbed) → The stretch
      // x2 (authored variants built weld-style) → Exchange x4 (no same-lesson repeats) → Close.
      qs.push({ type: "machine_drill", forge: true, frame: lesson.frame, mlesson: lesson,
                cues, all: cues, arc: true });
      cues.forEach(c => qs.push({ type: "weld", item: c.item, cue: c, arc: true }));
      qs.push({ type: "machine_drill", forge: false, frame: lesson.frame, mlesson: lesson,
                cues: shuffle(cues.slice()), all: cues, arc: true });
      // the stretch: another way to say it, from the authored variants field [tune x2]
      const stretches = [];
      cues.forEach(c => (c.item.variants || []).forEach(v => stretches.push({ item: c.item, cue: c, ves: v })));
      sample(stretches, Math.min(2, stretches.length)).forEach(sv =>
        qs.push({ type: "stretch", item: sv.item, cue: sv.cue, ves: sv.ves, arc: true }));
      // quiero/necesito borrow the bring-me confirmations (reply-sets: "shared with
      // Quiero/Necesito confirmations" - Marchando answers a want as well as a bring)
      let replyPool = lesson.replies || [];
      if (!replyPool.length && /^(quiero|necesito)/.test(lesson.frame)) {
        const donor = _machineLessonOf("¿me puede traer ___?");
        replyPool = (donor && donor.replies) || [];
      }
      const reps = replyPool.length ? sample(replyPool, Math.min(4, replyPool.length)) : [];   // x4, drawn without same-lesson repeats (depth ruling 2)
      reps.forEach(r => qs.push({ type: "exchange", reply: r, frame: lesson.frame, mlesson: lesson, cue: sample(cues, 1)[0], arc: true }));
      // the in-lesson machine encore (flow ruling 2026-08-03) RETIRES under depth ruling 2:
      // lap 2 + the stretch absorbed its job; the encore FORM lives on as the return door's lap
      if (isStaged("journey-1")) { qs.push(...closeRepsFloored(lesson)); return _applyFloor(qs, lesson); }   // Need solo: full arc under the floor
      qs.push(...closeReps(lesson));
      return qs;
    }
  }
  if (isStaged("journey-1")) return _priceCloser(lesson, composeKitInterleaved(lesson, newItems, reviewPool, rungCap));   // STAGED: per-item weave

  // SPRINT 2 RULING 3 — THE INTRO LADDER: a new item's first lesson runs a fixed mini-arc,
  // Present → Grasp (the new chunk alone, word-scale MC) → Build (tiles/letters) → Variation
  // (the frame swaps one chunk) → Produce (typed cold). The order is fixed on first exposure;
  // expertise reversal governs after. Beats an item can't honor are skipped, never faked.
  // Arcs interleave ~2 at a time (the breath map); reviews fill gaps (empty in first-pass
  // lessons — lesson purity); every Produce lands at the end, after 2-4 (the ruling), which
  // is ALSO the encore's seat when it builds (increment 5). Supersedes: T1 ear-first
  // (2026-07-21) and, for arc beats only, the §4.1 never-cold first-pass cap — the ladder's
  // Produce IS the sanctioned first cold (ruling 9: first exposure summits the ITEM).
  const reviews = shuffle(reviewPool.map(it => reviewQuestion(it, reviewPool, rungCap)));
  let ri = 0; const nextReview = () => (ri < reviews.length ? reviews[ri++] : null);
  const glossPool = [];                                                // grasp distractors: every chunk gloss + frame-filler gloss in the lesson
  lessonItems.forEach(it => {
    (it.chunks || []).forEach(c => { if (c[1]) glossPool.push(c[1]); });
    const fg = _graspFromFrame(it); if (fg) glossPool.push(fg.en);
  });
  const mid = [], prod = [];                                           // Build+Variation queue · the Produce summit
  for (let b = 0; b < newItems.length; b += 2) {
    const batch = newItems.slice(b, b + 2);                            // ≤2 new items → ≤2 cards in a row
    for (const it of batch) {
      qs.push({ type: "present", item: it, arc: true });               // 1 Present (card precedes any test)
      const g = graspOf(it) || _graspFromFrame(it);
      if (g) qs.push({ type: "grasp", item: it, word: g.word, wordEn: g.en, pool: glossPool, arc: true });   // 2 Grasp
      else if (_wordCount(it) <= 2) qs.push({ type: "mc_es2en", item: it, pool: newItems, arc: true });      // word-scale item: its own MC IS the grasp
    }
    const r = nextReview(); if (r) qs.push(r);
    for (const it of batch) {
      const bt = ["build", "word_fill", "phrase_fill"].find(m => _modeFeasible(m, it));
      if (bt) mid.push({ type: bt, item: it, pool: newItems, arc: true });                                   // 3 Build
      const v = variationOf(it, lessonItems);
      if (v) mid.push(v);                                                                                    // 4 Variation
      prod.push({ type: "type_translation", item: it, arc: true });                                          // 5 Produce (held to the end)
    }
    if (mid.length >= 3) { qs.push(mid.shift()); const r2 = nextReview(); if (r2) qs.push(r2); }
  }
  while (mid.length || ri < reviews.length) {                          // drain Build/Variation + leftover reviews
    if (mid.length) qs.push(mid.shift());
    const r = nextReview(); if (r) qs.push(r);
  }
  prod.forEach(q => qs.push(q));                                       // the summit: every new item, produced cold
  const out = applyRhythm(qs.length ? qs : lessonItems.map(it => ({ type: chooseType(it), item: it })));  // safety net
  out.push(...encoreReps(lesson, newItems));                          // THE ENCORE: the lap (ruling 7)
  out.push(...closeReps(lesson));                                     // §7.1 the close: the last reps, always
  return out;
}

/* THE ENCORE (Sprint 2 ruling 7, increment 5): the lesson's penultimate phase - every item
   taught THIS lesson returns exactly once, production form, brisk (~90s cap [tune] = 6 reps),
   rings ticking. The miss ruling's clause lands here: an item whose SUMMIT was missed
   (run.summitMissed, read at render time via q.summitCheck) serves SCAFFOLDED, not cold. */
function encoreReps(lesson, newItems) {
  const pool = (newItems && newItems.length ? newItems : lesson.items || []).slice(0, 6);   /* [tune] the 90s cap */
  if (!pool.length) return [];
  return shuffle(pool.slice()).map((it, i) => ({
    type: "encore", item: it, encoreFirst: i === 0
  }));
}
// §8.5 exercise-variety rhythm: shape the *type* of graded slots by position — open on
// recognition warm-ups, lean production through the middle, close on an audio item — without
// reordering (the §6.1b weave stays intact) and without ever exceeding an item's earned tier.
// Only retypes; a slot whose item/pool can't honor the preference keeps its natural type.
function applyRhythm(qs) {
  const needsPool = t => t === "mc_es2en" || t === "listen_choice";
  const idx = [];
  qs.forEach((q, i) => { if (q && q.item && q.type !== "present") idx.push(i); });
  if (idx.length < 3) return qs;                          // too short to have a rhythm
  const steer = (i, prefer) => {
    const q = qs[i], t = chooseType(q.item, { prefer });
    if (q.t1 || q.arc) return;                          // ladder beats are fixed by ruling 3 (t1 kept for legacy composed runs)
    if (t === q.type) return;
    if (needsPool(t) && !(Array.isArray(q.pool) && q.pool.length >= 3)) return;   // no distractors → leave as-is
    q.type = t;
  };
  steer(idx[0], "recognition");                           // ease in
  if (idx.length >= 6) steer(idx[1], "recognition");
  const midFrom = Math.floor(idx.length / 3), midTo = Math.ceil(idx.length * 2 / 3);
  for (let k = midFrom; k < midTo; k += 2) steer(idx[k], "production");   // production through the middle
  steer(idx[idx.length - 1], "audio");                    // close on audio
  return qs;
}
// pure-review session (Home "Review" entry / all lessons complete): mistakes first, then due
/* DEPTH RULING 4 (2026-08-05): a practice session takes the 5-8 items that most need work
   and drills each with 2-3 CLIMBING forms (recognition round, scaffolded round, cold round -
   the input climbs within the set; machines drill in their NATIVE forms). The 14x1 breadth
   shape retires; the pile is PACED - a daily portion at depth, never purged; the basics
   exemption holds (8/2-17). Old mistakes-first front-load folds into the scoring: a missed
   item is weak AND overdue, so it surfaces on its own. */
const PRACTICE_BASICS = new Set(["si", "no", "gracias", "por favor", "hola", "adios", "perdon", "de nada", "vale", "buenos dias", "buenas tardes", "buenas noches", "hasta luego"]);   // greetings joined 8/18 (Tom: cold-producing Buenos dias is silly)
function _practicePick(pool, opts) {
  const now = Date.now();
  const cands = [];
  const known = (typeof knownItemIds === "function") ? knownItemIds() : new Set();
  for (const it of (pool && pool.length ? pool : (ALL_ITEMS || []))) {
    const st = learnPeek(it); if (!st || !st.exposures) continue;
    if (known.has(it.id)) continue;                                // KNOWN (chat 11/5): a session marked known is never quizzed
    if (PRACTICE_BASICS.has(norm(it.es))) continue;              // basics never eat a depth slot
    const strength = itemStrength(st);
    const overdue = st.due ? Math.max(0, (now - new Date(dueOf(st) + "T00:00:00").getTime()) / 864e5) : 0;
    const stakes = isCritical(it) ? 1.5 : 1;
    cands.push({ it, st, strength, overdue, score: (1 + Math.min(overdue, 21)) * (1.2 - strength / 100) * stakes });
    if (it.sentence && (st.missRun || 0) >= 3 && isStaged("stats")) cands[cands.length - 1].score += 1e6;   // a sentence missed three times running goes first, silently (chat 11/2)
  }
  cands.sort((a, b) => b.score - a.score);
  if (opts && opts.all) return cands;                              // a replay takes the whole session, weakest first (Tom 11/3)
  return cands.slice(0, Math.min(8, cands.length));
}
/* A PLACE SENTENCE IN REVIEW (STAGED "sentence-review", the review refit's first step, Tom 10/28): a due sentence from a place session comes
   back in the forms it was met in, with its place named: a near-miss meaning pick while it is weak, then the build from its English with the
   HINT (or the cold typed lap once it is solid), then the exchange (you said it, they answer, pick what it meant). Never a translation
   card, never a word exercise. The next step of the refit: a solid chapter-1 word reviewed inside a met sentence that carries it. */
function _sentenceReviewForms(it, st) {
  const strength = itemStrength(st);
  const pool = (ALL_ITEMS || []).filter(x => x.sentence && x.place === it.place && x.hint);
  const forms = [];
  if (strength < 55 && (it.near || []).length >= 2) forms.push({ type: "hear_pick", item: it, es: it.es, en: it.en, place: it.place, options: [it.en].concat(it.near.slice(0, 2)) });
  const build = _sentenceBuild(it, pool.length > 1 ? pool : [it]);
  Object.assign(build, { place: it.place, arc: false });   // the note rides a review build too, until it has been seen once (Tom 11/5)
  if (strength >= 40) Object.assign(build, { inputForm: "typed", cueRole: "Say it in Spanish", hint: null });
  forms.push(build);
  if ((it.replies || []).length) { const rc = _replyCtx((ALL_ITEMS || []).filter(x => x.sentence && x.place === it.place), 1); if (_reviewHeard) rc.heard = _reviewHeard; const r = _pickReply(it, rc); forms.push({ type: "reply_hear", item: it, es: r[0], en: r[1], set: { ask: it.es, line: it.es, place: it.place, replies: it.replies.map(x => x[0]) }, options: it.replies.map(x => x[1]) }); }
  return forms.slice(0, strength < 55 ? 3 : 2);
}
/* THE REPLAY (Tom 11/3, STAGED replay): a completed session, tapped again, goes straight in. The door's three cases compose it:
   every word holding → the lap (the session's own closing form); some slipping → the depth drill over the session's words, weakest
   first; most faded → the same, scaffolded first. The words come back in chapter one's own shapes (_ch1ReviewForms). */
function startReplay(lesson) {
  // chapter 2 (the asks, the places, the replies): the whole session again, in its own shape; the exchange's replies rotate (the
  // sentence's heard list first), a dietary line comes in its variant, no primer. The full session is the replay (Tom 11/3).
  // every kind (Tom 11/5): a session opened again from Learn is the full rundown, new words included (Bathroom words gained five and the
  // replay served only the three already met). The depth drill over a session's words stays Practice's.
  return _startLessonProper(lesson);
}
function _ch1LessonOf(it) {
  for (const st of (DECK ? DECK.stages : [])) for (const l of st.lessons) if (!l.sounds && chapterOf(l) === 0 && (l.items || []).some(x => x.id === it.id)) return l;
  return null;
}
// chat's refit step two (10/28): a solid chapter-1 word is reviewed inside a met place sentence that carries it
function _carrierSentence(it) {
  const w = norm(it.es); if (!w) return null;
  const met = (ALL_ITEMS || []).filter(x => x.sentence && x.hint && x.id !== it.id && exposuresOf(x) >= 1 && (" " + norm(x.es) + " ").includes(" " + w + " "));
  if (!met.length) return null;
  met.sort((a, b) => itemStrength(learnPeek(a) || {}) - itemStrength(learnPeek(b) || {}));   // the weakest carrier first: two birds
  return met[0];
}
function _ch1ReviewForms(it, st, opts) {
  const lesson = _ch1LessonOf(it); if (!lesson || !contextChoiceFeasible(it)) return null;
  const pool = (lesson.items || []).filter(x => !x.card);
  const strength = itemStrength(st), scaffold = opts && opts.scaffoldFirst;
  const carrier = (!scaffold && strength >= 55) ? _carrierSentence(it) : null;
  if (carrier) {
    const build = _sentenceBuild(carrier, (ALL_ITEMS || []).filter(x => x.sentence && x.place === carrier.place && x.hint));
    build.credit = it;                                                                        // the word earns its rep inside the sentence
    return [build, kitRungFor(lesson, it, pool, 1)];                                          // then heard and built on its own
  }
  const forms = [];
  if (scaffold || strength < 55) forms.push(kitRungFor(lesson, it, pool, 0));                 // finish the sentence (a pick)
  forms.push(kitRungFor(lesson, it, pool, strength < 55 ? 1 : 3));                            // listen and build · build the sentence
  if (!scaffold && strength >= 55 && _inputClimbed(it)) forms.push(Object.assign(kitRungFor(lesson, it, pool, 3), { inputForm: "typed", cueRole: "Say it in Spanish", hint: null }));   // typed once climbed
  return forms.slice(0, (scaffold || strength < 55) ? 3 : 2);
}
function _practiceForms(it, st, opts) {
  if (it.sits && it.sits.length && isStaged("ask-review")) return _askReviewForms(it, st);   // an ask is reviewed as a situation, never a translation
  if (it.sentence && it.hint && isStaged("sentence-review")) return _sentenceReviewForms(it, st);   // a place sentence is reviewed as itself, in its place
  if (isStaged("replay") && !it.frame && !it.sentence && !(it.sits && it.sits.length)) { const f = _ch1ReviewForms(it, st, opts); if (f) return f; }   // chapter one's words in chapter one's shapes
  const strength = itemStrength(st);
  const scaffold = opts && opts.scaffoldFirst;   // GONE rebuild (door r5.5): skip recognition, open with scaffolded production
  const forms = [];
  const frameParts = it.frame ? _frameParts(it.frame, it.es) : null;
  if (frameParts && isStaged("replay")) {                       // a framed phrase outside the rebuilt chapters: the sentence built from its English, anchored (no "The weld", retired 10/28), typed once climbed
    const tilesOf = t => t.split(/\s+/).map(w => w.replace(/^[\u00bf\u00a1("\u00ab]+|[?!).,;:"\u00bb]+$/g, "").toLowerCase()).filter(Boolean);
    const tiles = tilesOf(it.es), kin = (ALL_ITEMS || []).filter(x => x !== it && x.frame === it.frame);
    const others = kin.flatMap(x => tilesOf(x.es)).filter(w => w && !tiles.includes(w));
    const build = () => ({ type: "weld", item: it, pool: ALL_ITEMS, target: it.es, tiles, distractors: others.length ? [sample(others, 1)[0]] : [], targetEn: it.en, cueRole: "Build the sentence", cueMeaning: it.en, arc: true, inputForm: "tiles", contextBuild: true, noEn: true });
    if (!scaffold && strength < 55) forms.push({ type: "listen_choice", item: it, pool: ALL_ITEMS });
    forms.push(build());
    if (!scaffold && strength >= 55 && _inputClimbed(it)) forms.push(Object.assign(build(), { inputForm: "typed", cueRole: "Say it in Spanish" }));
    return forms.slice(0, (scaffold || strength < 55) ? 3 : 2);
  }
  if (frameParts) {                                              // machines drill in native forms
    const shell = _enShell((ALL_ITEMS || []).filter(x => x.frame === it.frame));
    const fen = _fillerEn(shell, it.en);
    if (!scaffold && strength < 55) forms.push({ type: "listen_choice", item: it, pool: ALL_ITEMS });
    if (fen) forms.push({ type: "weld", item: it, cue: { item: it, p: frameParts, fen }, arc: true });
    forms.push({ type: chooseType(it, { prefer: "production" }) || "type_translation", item: it, pool: ALL_ITEMS });
    if (scaffold) forms.push({ type: _modeFeasible("phrase_fill", it) ? "phrase_fill" : "type_translation", item: it, pool: ALL_ITEMS });
  } else if (scaffold) {
    forms.push({ type: _modeFeasible("word_fill", it) ? "word_fill" : (_modeFeasible("build", it) ? "build" : "fill_blank"), item: it, pool: ALL_ITEMS });
    forms.push({ type: chooseType(it, { prefer: "production" }), item: it, pool: ALL_ITEMS });
    forms.push({ type: _modeFeasible("phrase_fill", it) ? "phrase_fill" : "type_translation", item: it, pool: ALL_ITEMS });
  } else {
    if (strength < 55) forms.push({ type: chooseType(it, { prefer: "recognition" }), item: it, pool: ALL_ITEMS });
    forms.push({ type: chooseType(it, { prefer: "production" }), item: it, pool: ALL_ITEMS });
    forms.push({ type: _modeFeasible("type_translation", it) && strength >= 40 ? "type_translation" : (_modeFeasible("phrase_fill", it) ? "phrase_fill" : "type_translation"), item: it, pool: ALL_ITEMS });
  }
  return forms.slice(0, (scaffold || strength < 55) ? 3 : 2);
}
function practicePickLine(picked) {
  if (!picked || !picked.length) return null;
  const fades = picked.filter(p => p.overdue > 0).length;
  const machines = picked.filter(p => p.it.frame && !p.it.sentence).length;   // a place sentence has a frame key but is not a machine phrase
  const bits = [];
  if (fades) bits.push(`${fades} fading`);
  if (machines) bits.push(`${machines} machine phrase${machines === 1 ? "" : "s"}`);
  if (!bits.length) bits.push("your weakest");
  // chat's voice pass 12/29 (rides the re-cut sheet): the app counts phrases and joins with the dot; "machine phrase" had nothing behind it
  if (typeof isStaged === "function" && isStaged("review-sheet")) return `${picked.length} phrase${picked.length === 1 ? "" : "s"} \u00b7 ${bits.join(" \u00b7 ").replace(/machine phrase/g, "sentence")}`;
  return `${picked.length} items: ${bits.join(" + ")}`;
}
/* THE CLOSING BOARD IS A FULL ONE (STAGED "pairs-fill"). Tom 12/30, of a general review: "I only got libre, ocupado and a la izquierda in
   matched pairs to finish. This was odd because I feel like there should be more and was relatively easy because they were from different
   contexts". The board was made only from the chapter-1 words that happened to be among the review's eight picks: three words, three pairs,
   and nothing on it that could be mistaken for anything else. Now a board of under six is filled to six from the SAME sessions those words
   came from: first each word's own opposite (the wrong option its card shows: Libre with Ocupado, Tirar with Empujar), then that session's
   other met words, weakest first, a session at a time. Only words already met; a matched pair records as it always did. */
const BOARD_FULL = 6;
function _boardFill(words) {
  if (words.length >= BOARD_FULL) return words.slice(0, BOARD_FULL);
  const out = words.slice(), has = new Set(out.map(itemId));
  const ok = it => !has.has(itemId(it)) && !it.card && !it.frame && !it.sentence && !(it.sits && it.sits.length) && contextChoiceFeasible(it) && exposuresOf(it) >= 1;
  const take = it => { out.push(it); has.add(itemId(it)); };
  const homes = []; words.forEach(w => { const l = _ch1LessonOf(w); if (l && !homes.includes(l)) homes.push(l); });
  words.forEach(w => { if (out.length >= BOARD_FULL || !w.wrong) return; const l = _ch1LessonOf(w), p = l && (l.items || []).find(x => x.en === w.wrong && ok(x)); if (p) take(p); });
  const str = it => { const s = learnPeek(it); return s ? itemStrength(s) : 0; };
  const lists = homes.map(l => (l.items || []).filter(ok).sort((a, b) => str(a) - str(b)));
  for (let i = 0, idle = 0; out.length < BOARD_FULL && idle < lists.length; i++) { const it = lists[i % lists.length].shift(); if (it && ok(it)) { take(it); idle = 0; } else idle++; }
  return out;
}
// a real matching board of exactly n pairs, as a lab run (nothing recorded): chapter 1's plain words, in deck order. For hearing the
// board's tune at every size the app shows (Tom 12/31: "select all the different amounts of matched pairs we show users").
function labBoardN(n, words, solved) {   // words: the words board (phrase to meaning, no sound cards); solved: drawn already matched (the finished view)
  const all = (DECK ? DECK.stages : []).flatMap(st => st.lessons).filter(l => !l.sounds && chapterOf(l) === 0).flatMap(l => l.items || []);
  const seen = new Set(), items = [];
  for (const it of all) { if (items.length >= n) break; if (it.card || it.frame || it.sentence || it.num != null || (it.sits && it.sits.length) || seen.has(it.en) || seen.has(it.es)) continue; seen.add(it.en); seen.add(it.es); items.push(it); }
  if (items.length < n) { toast("The deck does not hold that many plain words."); return; }
  _labStart({ id: "__review__", topic: "Review", items }, [Object.assign({ type: "pairs", items, arc: true, lap: true }, words ? { mode: "text" } : {}, solved ? { labSolved: true } : {})], "That is the board. Nothing was recorded.");
}
// the closing board for a made-up pick of three, as a lab run (nothing recorded)
function labBoard(names) {
  const all = (DECK ? DECK.stages : []).flatMap(st => st.lessons).filter(l => !l.sounds && chapterOf(l) === 0).flatMap(l => l.items || []);
  const words = names.map(n => all.find(x => x.es === n)).filter(Boolean);
  if (words.length < 3) { toast("Those words are not in the deck."); return; }
  const items = isStaged("pairs-fill") ? _boardFill(words) : words;
  _labStart({ id: "__review__", topic: "Review", items }, [{ type: "pairs", items, arc: true, lap: true }], "That is the board. Nothing was recorded.");
}
/* ===== REVIEW'S LAW (chat 12/31, docs/rulings-1231-review-and-passes.md §3; STAGED "review-law", "review-board", "review-miss-back") =====
   A session takes a line from unknown to said, with help. A review keeps a met line reachable. So, in all three reviews:
   - EACH LINE IS PRODUCED ONCE, in the hardest form its strength carries, then its reply where it has one. A weak word plays in one
     chapter 1 shape. A sentence is built until it holds (55) and typed after. A sentence is NEVER heard and picked in a review
     (Tom's v777 changes to the visit, made the rule everywhere).
   - THE HINT is free on a line under 40. From 40 it is not on screen; it opens after a miss.
   - NOTES only after a miss. A set is still eight lines.
   - (review-miss-back) A MISSED LINE RETURNS ONCE, at the end, one step easier, with the hint open. Tom retired the second chance
     inside a SESSION on 11/4 (requeueMiss); this is review only, and has its own switch so he can judge it alone.
   - (review-board) Recommended OPENS on one match board of six, built from the words this set's sentences carry, weakest first,
     filled as pairs-fill fills (opposites, then the same session's met words). No closing board: a review ends on a reply.
   Code's readings, on the ledger: a word that HOLDS is reviewed inside a met sentence that carries it (and not at all if that
   sentence is already in the set: the sentence's build credits the word); an ask plays Which one do you say? until it holds and its
   build after; a missed REPLY does not bring the line back (the line was said right); a returned line is not followed by a second reply. */
function _lawOn(opts) { return isStaged("review-law") && !(opts && (opts.scaffoldFirst || opts.all)); }
function _lawSentence(x) {
  const q = x.strength >= SHAPE_HOLDS ? _shapeTyped(x.it) : _shapeBuild(x.it);
  if (x.strength >= SHAPE_WEAK) q.hint = null;          // free under 40 only
  q.resNote = null; q.lawBack = true;
  return q;
}
function _lawOther(x, sentIds) {   // a word, an ask, or anything that is not a place sentence: one form
  const it = x.it;
  // review-numbers (SHIPPED v800; Tom 12/31: "The old once exercise was still in the recommended option"): a number came back as a general
  // pick or a typed answer in the template from before the rebuild, because it has no sentence to ride. It now comes back as it was
  // taught: heard, and keyed in (chapter 2's numbers on the plain keypad, chapter 1's on theirs).
  if (it.num != null && isStaged("review-numbers") && typeof _numSay === "function") {
    return it.price ? { type: "num_entry", kind: "plain", arc: true, say: _numSay(it.num), expected: String(it.num).split(""), shown: String(it.num), item: it }
                    : { type: "num_pad", item: it, arc: true };
  }
  const fs = _practiceForms(it, x.st, {});
  if (!fs.length) return null;
  let q;
  if (it.sits && it.sits.length) q = (x.strength >= SHAPE_HOLDS && fs[1]) ? fs[1] : fs[0];
  else if (fs[0] && fs[0].credit) { if (sentIds && sentIds.has(itemId(fs[0].item))) return { credit: fs[0].item }; q = fs[0]; }   // a holding word, inside its sentence
  else if (_ch1LessonOf(it) && contextChoiceFeasible(it)) q = fs[fs.length - 1];   // a chapter 1 word: its last shape (Tom 12/30)
  else q = fs[x.strength < SHAPE_WEAK ? 0 : x.strength < SHAPE_HOLDS ? Math.min(1, fs.length - 1) : fs.length - 1];   // anything else (a number, a line outside the rebuilt chapters): the rung its strength carries, never typed cold while weak
  if (q.type === "weld" && x.strength >= SHAPE_WEAK) q.hint = null;
  q.resNote = null; q.lawBack = true;
  return q;
}
function _lawBoard(picked) {
  const known = (typeof knownItemIds === "function") ? knownItemIds() : new Set();
  const sents = picked.filter(x => x.it.sentence).map(x => " " + norm(x.it.es) + " ");
  const isWord = it => !it.card && !it.frame && !it.sentence && !(it.sits && it.sits.length) && exposuresOf(it) >= 1 && !known.has(it.id) && !PRACTICE_BASICS.has(norm(it.es)) && contextChoiceFeasible(it) && !!_ch1LessonOf(it);
  const str = it => { const s = learnPeek(it); return s ? itemStrength(s) : 0; };
  const seen = new Set(), cand = [];
  (ALL_ITEMS || []).forEach(it => { const w = norm(it.es); if (!w || seen.has(w) || !isWord(it)) return; if (sents.some(s => s.includes(" " + w + " "))) { seen.add(w); cand.push(it); } });
  picked.forEach(x => { const w = norm(x.it.es); if (cand.length < 3 && !seen.has(w) && isWord(x.it)) { seen.add(w); cand.push(x.it); } });   // a set with few carried words: its own words seed the board
  if (!cand.length) return null;
  cand.sort((a, b) => str(a) - str(b));
  const items = _boardFill(cand.slice(0, BOARD_FULL));
  return items.length >= 3 ? { type: "pairs", items, arc: true, lap: true, warm: true } : null;
}
function _composeLaw(pool, opts) {
  state.sessionSeq = (state.sessionSeq || 0) + 1; save();
  _reviewHeard = new Set();
  const picked = _practicePick(pool, opts);
  if (!picked.length) return [];
  state.practiceLine = practicePickLine(picked);
  const isSent = x => !!(x.it.sentence && x.it.hint);
  const sentIds = new Set(picked.filter(isSent).map(x => itemId(x.it)));
  const lines = [];   // one entry a line: its one form, and its reply
  picked.forEach(x => {
    if (isSent(x)) { lines.push({ x, q: _lawSentence(x), ex: _shapeExchange(x.it) }); return; }
    const q = _lawOther(x, sentIds);
    if (!q) return;
    if (q.credit && !q.type) { const host = lines.find(l => itemId(l.x.it) === itemId(q.credit)); if (host) host.q.credit = x.it; else lines.push({ x, later: q.credit }); return; }
    lines.push({ x, q, ex: null });
  });
  // a word whose sentence comes later in the set: credit it there
  lines.filter(l => l.later).forEach(l => { const host = lines.find(h => h.q && itemId(h.x.it) === itemId(l.later)); if (host) host.q.credit = l.x.it; });
  const play = lines.filter(l => l.q);
  // it ends on a reply: the last line with one goes last
  const li = play.map(l => !!l.ex).lastIndexOf(true);
  if (li >= 0 && li !== play.length - 1) play.push(play.splice(li, 1)[0]);
  const qs = [];
  if (isStaged("review-board")) { const b = _lawBoard(picked); if (b) qs.push(b); }
  play.forEach(l => { qs.push(l.q); if (l.ex) { l.q.joinNext = true; qs.push(l.ex); } });
  return qs;
}
/* A MISSED LINE COMES BACK ONCE, AT THE END, A STEP EASIER, WITH THE HINT OPEN (STAGED "review-miss-back"). Typed becomes a build;
   a build keeps its tiles and gains the open hint; a word's build becomes its fill in the blank. The line's note rides the return. */
function lawReturn(q) {
  if (!run || !q || !q.item || q.returned) return;
  const it = q.item; let back = null;
  if (q.type === "weld" && it.sentence && it.hint) back = _shapeBuild(it);
  else if (q.type === "weld" && q.credit && q.item.hint) back = Object.assign(_sentenceBuild(it, (ALL_ITEMS || []).filter(x => x.sentence && x.place === it.place && x.hint)), { credit: q.credit, place: it.place, arc: false });
  else if (q.type === "weld" && it.sits && it.sits.length) back = Object.assign({}, q, { inputForm: "tiles", cueRole: "Build the sentence", hint: it.hint || q.hint || null });
  else { const L = _ch1LessonOf(it); back = L ? kitRungFor(L, it, (L.items || []).filter(x => !x.card), 0) : Object.assign({}, q); }
  if (!back) return;
  Object.assign(back, { returned: true, requeued: true, lawBack: false, hintOpen: !!(back.hint && back.hint.length), arc: false });
  if (back.type === "weld") back.resNote = it.note || null;
  delete back._shuffled; delete back.peeked;
  run.qs.push(back);
}
/* ===== ONE EXCHANGE, ONE SCREEN (STAGED "exchange-one"; a first cut for Tom to play) =====
   Tom 12/31: "Should we make an exercise that combines answering the first question and then has the response come next? The rationale
   is it can feel duplicative when you complete the one exercise and then the sentence is said again. ... Think I need to see it built
   and working to know for sure". In a review a sentence's build is followed straight away by its own exchange, on a second screen that
   shows the line again and says it again before the reply. With the switch on, a RIGHT build stays where it is: the line is said once
   (as it always is after a build; not at all after a listen-and-build), their reply follows 0.7 s after it, the reply's three meanings
   take the tile bank's place, and Continue comes after the pick. The separate exchange screen is then skipped. A WRONG build is
   unchanged: the correction, then the exchange as its own screen. Review only: in a session the builds and the exchanges are passes
   apart, so nothing there is said twice. The pick is graded and recorded exactly as the exchange's own screen records it. */
function _replyNoteFor(rq, miss) {   // a reply's Word for word note: first hearing, and after a miss (chat 12/31 §4)
  if (!rq || !isStaged("reply-note")) return null;
  const own = rq.replyNote || (() => { const r = rq.item && (rq.item.replies || []).concat(rq.item.replies2 || []).find(x => x[0] === rq.es); return r && r[2]; })();
  const note = own;
  if (!note) return null;
  const seen = state.replyNotes || {}, k = norm(rq.es || ""), lab = !!(run && run.lab);
  if (!(miss || !seen[k] || lab)) return null;
  if (!seen[k] && !lab) { seen[k] = 1; state.replyNotes = seen; save(); }
  return note;
}
/* THE COMBINED EXERCISE ANNOUNCES ITSELF (inside STAGED exchange-one; pick "exchangelook"). Tom 12/31: "the combo exercises need to give
   an idea that they are combo ones. Like we shouldnt surprise someone with the pop up response. The format is there from the beginning,
   the title calls it both. Maybe we show the 3 selections to be made later but without words until the first section is answered.
   Especially as it seems the response starts before you know the second part of the exercise exists. build a few options to consider".
   v791 offered four (plain, title, steps, slots). Tom, the same day: "i like the steps design but then for slots i like how we are showing
   something coming up but the three blocks dont directly indicate the exercise despite its attempt. I think just one block of dotted
   lines showing that something is next might be better". So the plain, title and three-slot drawings are deleted, and two remain on
   the pick: steps (the 1 and 2 marker over the title, the 2 lighting when it is its turn) and block (the marker, and ONE dotted block
   under the tiles or the typed line, carrying the same 2 Their answer). The second part shows the moment the first is right, and their
   reply still waits for your line to finish. The words are Code's drafts. */
/* THE PHONE DOES NOT OFFER YOUR CONTACT ON A TYPING FIELD ("no-autofill", SHIPPED v800; third cut, the first one chosen by measurement).
   Tom 12/31: "the type the answer question is giving my phone the option to autofill my contact (my address)". Two guesses of Code's
   failed (v794's search-TYPE field; the words "On the street" near the box). His two rounds of the Test Lab's lettered boxes then
   settled it on his own iPhone: A (the live box) showed his address; I (contenteditable) still showed the AutoFill option; J (a form with
   autocomplete off), K (a bare box), L (named and marked as a search box) and M (the search keyboard) showed NO autofill at all.
   L is applied here because it changes nothing the learner can see or type on: name and id beginning "search", role searchbox. (M
   would relabel the keyboard's return key; J would wrap every field in a form.) The label keeps a screen reader honest about what the
   field is for. */
let _noAfN = 0;
function _noAutofill(input) {
  if (!input || !isStaged("no-autofill")) return;
  try {
    _noAfN++;
    input.name = "search"; input.id = "search-" + _noAfN; input.setAttribute("role", "searchbox");
    input.setAttribute("autocomplete", "off");
    if (!input.getAttribute("aria-label")) input.setAttribute("aria-label", "Your answer");
  } catch (e) { console.warn("no-autofill not applied", e); }
}
function _comboLook(q, anchored) {
  if (!anchored || !q || !q.joinNext || !run || !run.review || !isStaged("exchange-one")) return null;
  const nx = run.qs[run.idx + 1];
  if (!(nx && nx.type === "reply_hear" && nx.set && nx.item && itemId(nx.item) === itemId(q.item))) return null;
  return "block";   // SHIPPED v794: the marker and one dotted block (Tom: "by i like it i meant step + blocks"); the marker-only drawing and the picker are gone
}
function _comboDress(q, look) {
  const qb = $("#qbody"); if (!qb || !run || run.qs[run.idx] !== q || qb.querySelector(".combo-steps, .combo-next")) return;
  const top = qb.querySelector(".top");
  qb.classList.add("combo");
  if (top) top.insertBefore(el(`<div class="combo-steps"><span class="cs on"><b>1</b>Your line</span><span class="cs"><b>2</b>Their answer</span></div>`), top.firstChild);
  if (look === "block") {   // one dotted block: something is next, and it is step 2
    const s = el(`<div class="combo-next"><span class="cs"><b>2</b>Their answer</span></div>`);
    if (qb.classList.contains("typed-lap") && top) top.appendChild(s); else { s.classList.add("at-foot"); qb.appendChild(s); }
  }
}
function _joinReply(q, rq, goNext) {
  const qb = $("#qbody"), item = q.item; if (!qb) return goNext();
  const silent = run.soundOff || state.sound === false || !("speechSynthesis" in window);
  const voices = isStaged("exchange-voices"), said = rq.es, meaning = rq.en;
  const live = () => !!(run && run.qs && run.qs[run.idx] === q && document.body.contains(qb));
  const sayThem = slow => speak(said, slow ? 0.55 : undefined, voices ? { who: "them" } : undefined);
  const pulseMs = Math.min(4000, 700 + said.length * 75);   // the speaker shows it is playing for about as long as their line takes
  /* THEIR STAGE (Tom 12/31, on v792: "we need the sound icon to be visually showing its playing the response like the other exercises and
     should it also be bigger and in the middle like the other exercise too? And they answer on the left of the icon"). The same control
     They answer has: the large speaker with its speed pill, in the middle, turning to moving bars while their reply plays; "They answer"
     on its left. A tap replays the exchange, your line then theirs. After the pick it gives way to their words with a small replay, as
     on They answer. The holder keeps its height through that change, so the choices under it never move. */
  const holder = el(`<div class="join-stage"></div>`);
  let ctl = null;
  const hearBoth = slow => { if (silent) return; speak(item.es, undefined, { onend: () => setTimeout(() => { if (live()) { if (ctl) ctl._pulse(pulseMs); sayThem(slow); } }, 700) }); };
  const toldLine = () => {   // their words, and a replay of their line alone
    const pl = el(`<div class="played-line"></div>`);
    if (!silent) pl.appendChild(audioControl(() => sayThem()));
    const t = el(`<span></span>`); t.textContent = said; pl.appendChild(t);
    holder.innerHTML = ""; holder.appendChild(pl); setTimeout(() => pl.classList.add("show"), 20);
  };
  if (silent) toldLine();
  else {
    const stage = el(`<div class="js-row"><span class="js-label">They answer</span></div>`);
    ctl = audioControl(hearBoth, { speed: true });
    stage.appendChild(ctl);   // the speaker takes the middle column and its speed pill the third (styles.css), so the speaker itself is centred
    holder.appendChild(stage);
  }
  // THE CHOICES KEEP CLEAR OF THEIR LINE (Tom's two screenshots 12/31: "The built and typed design is clipping into each other"): the
  // stage takes its place first, and the choices are pushed down by exactly what it needs (18 points of air), again after a note.
  // STAGED stage-room (Tom's screenshot 12/31: "some slight clipping at the top of the Audio button"): the stage carries 6 points of room
  // above and below the speaker (styles.css), and the two spacings here give those 6 back, so nothing sits anywhere new.
  const room = isStaged("stage-room") ? 6 : 0;
  const fit = () => { const ch = qb.querySelector(".join-choices"), an = qb.querySelector(":scope > .answers"); if (!ch || !an) return; const need = Math.round(holder.getBoundingClientRect().bottom + 18 - room - ch.getBoundingClientRect().top); if (need > 0) an.style.marginTop = ((parseFloat(an.style.marginTop) || 0) + need) + "px"; };
  if (!rq._shuffled) { _priceChoices(rq); rq.options = shuffle(rq.options.slice()); rq._shuffled = true; }
  const okIndex = rq.options.indexOf(meaning), choices = el(`<div class="choices join-choices"></div>`);
  let done = false, shown = false, themSaid = false;
  const themOnce = () => { if (themSaid || done || !live()) return; themSaid = true; if (ctl) ctl._pulse(pulseMs); sayThem(); };
  rq.options.forEach((lab, i) => {
    const c = el(`<button class="choice"></button>`); c.textContent = lab;
    c.addEventListener("click", () => {
      if (done || !live() || !choices.classList.contains("show")) return; done = true;
      const ok = i === okIndex, id = itemId(item);
      [...choices.children].forEach((ch, j) => ch.classList.add(j === okIndex ? "correct" : (ch === c ? "wrong" : "dim")));
      if (!ok) setTimeout(() => { c.classList.remove("wrong"); c.classList.add("dim"); }, 900);
      if (!silent) toldLine();
      if (!ok) { run.wrong++; if (run.missed) run.missed.set(id, item); }
      recordAnswer(id, ok, { mode: "reply_hear" });
      if (typeof _replyKey === "function" && !run.lab) { const sr = id && state.learn && state.learn[id]; if (sr) { const h = sr.heard || [], k = _replyKey(said); if (!h.includes(k)) sr.heard = h.concat(k).slice(-12); } }
      playSound(ok ? "correct" : "wrong"); haptic(ok ? "correct" : "wrong");
      const note = _replyNoteFor(rq, !ok), grown = qb.querySelector(".res-grown");
      if (note && grown && !grown.querySelector(".res-note.gtk")) { const n = el(`<div class="res-note gtk"><span class="cue-label note-label">Good to know</span></div>`); n.appendChild(document.createTextNode(note)); grown.appendChild(n); }
      rq._joinedDone = true;
      fit();
      const cf = footer(`<button class="btn" id="cont">Continue</button>`); cf.querySelector("#cont").addEventListener("click", goNext);
    });
    choices.appendChild(c);
  });
  /* THE SECOND PART ARRIVES, IT DOES NOT POP (Tom 12/31: "we need a way for the 3 buttons to show up more cleanly ... right now they appear
     abruptly"). The tiles and the dotted block fade out over 0.18 s; then their stage and the three choices fade in where they will stay,
     over 0.3 s. Fades only, on layers that are kept, so nothing shifts when a fade ends. */
  const go = () => {
    if (shown || !live()) return; shown = true;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();   // a typed line: the keyboard steps down for the choices
    const typed = qb.classList.contains("typed-lap"), top = qb.querySelector(".top");
    const bank = qb.querySelector(".bank"), nextBlock = qb.querySelector(".combo-next");
    [bank, nextBlock].forEach(n => { if (n) { n.style.transition = "opacity 180ms ease"; n.style.opacity = "0"; } });
    const st = qb.querySelectorAll(".combo-steps .cs"); if (st.length === 2) { st[0].classList.remove("on"); st[0].classList.add("done"); st[1].classList.add("on"); }
    const place = () => {
      if (!live()) return;
      if (holder.classList.contains("at-line")) {
        // THE SENTENCE'S FINAL FOOT, NOT ITS FOOT RIGHT NOW (found in the preview, v798): while the built words grow into the sentence the
        // row can stand two rows tall for a moment, and a stage placed then stayed 54 points too low. The finished height is read from a
        // hidden copy already in its final shape (the fuse's own method), so the stage is right whenever this runs.
        const ans = qb.querySelector(".build-answer"), q0 = qb.getBoundingClientRect().top; let foot = 0;
        if (ans) { const c = ans.cloneNode(true); c.classList.add("fused", "snap"); c.style.cssText += ";visibility:hidden;pointer-events:none;transition:none"; ans.parentElement.appendChild(c); foot = ans.getBoundingClientRect().top + c.getBoundingClientRect().height - q0; c.remove(); }
        holder.style.top = Math.round(ans ? foot + 22 - room : 0) + "px";
      }
      fit();
    };
    setTimeout(() => {
      if (!live()) return;
      if (nextBlock) nextBlock.remove();
      let answers = qb.querySelector(":scope > .answers");
      if (!answers) { answers = el(`<div class="answers at63"></div>`); qb.appendChild(answers); }
      answers.className = "answers at63"; answers.innerHTML = ""; answers.appendChild(choices);
      if (typed && top) top.appendChild(holder); else { qb.appendChild(holder); holder.classList.add("at-line"); }   // under the built sentence, clear of the choices
      place();
      setTimeout(() => { holder.classList.add("show"); choices.classList.add("show"); }, 30);
      setTimeout(place, 500);
    }, 200);
  };
  // THE SECOND PART SHOWS FIRST; THEIR REPLY WAITS FOR YOUR LINE (Tom 12/31: "it seems the response starts before you know the second
  // part of the exercise exists"). It arrives as the build resolves, your line is said, and theirs follows 0.7 s after it ends.
  setTimeout(go, 250);
  if (silent) return;
  if (q.noAudio) setTimeout(themOnce, 1300);   // a listen-and-build: the line was just heard, it is not said again
  else { setTimeout(() => { if (live()) speak(item.es, undefined, { onend: () => setTimeout(themOnce, 700) }); }, 250); setTimeout(themOnce, 6000); }   // the timer is the net if the voice never reports its end
}
let _reviewHeard = null;   // the replies heard in this review's composition: never the same one twice in a play (Tom 11/4: Ahora mismo twice running)
function _composeDepth(pool, opts) {
  if (_lawOn(opts)) return _composeLaw(pool, opts);   // STAGED review-law (chat 12/31): one form a line, then its reply
  state.sessionSeq = (state.sessionSeq || 0) + 1; save();
  _reviewHeard = new Set();
  const picked = _practicePick(pool, opts);
  if (!picked.length) return [];
  state.practiceLine = practicePickLine(picked);
  const perItem = picked.map(p => _practiceForms(p.it, p.st, opts));
  const qs = [];                                                 // round-robin: the whole set climbs together
  for (let round = 0; ; round++) {
    let added = false;
    for (const forms of perItem) if (forms[round]) { qs.push(forms[round]); added = true; }
    if (!added) break;
  }
  if (isStaged("review-board") && !(opts && (opts.scaffoldFirst || opts.all))) { const b = _lawBoard(picked); if (b) qs.unshift(b); }   // STAGED review-board: the board opens the set, and nothing closes it
  else if (isStaged("replay")) {   // chapter one's closing form: the listening board over the words that came back (three or more)
    const words = picked.map(p => p.it).filter(it => !it.frame && !it.sentence && !(it.sits && it.sits.length) && contextChoiceFeasible(it));
    if (words.length >= 3) qs.push({ type: "pairs", items: isStaged("pairs-fill") ? _boardFill(words) : words.slice(0, 6), arc: true, lap: true });
  }
  return qs;
}
function composeReview() { return _composeDepth(null); }
/* A REVIEW YOU CHOOSE HAS A SHAPE (chat 12/29, docs/rulings-1229-review-shapes.md §1 and §2; "review-shapes", SHIPPED v804). Tom 12/28: "We might
   need to determine session/exercise structure for review by section. Like by ask, maybe by place too". Until now both were the general
   set over a different pile, the lines taking turns.
   BY PLACE IS A VISIT: eight met lines, the engine's pick (weakest and most overdue first). At most two are words, and only words that
   are not holding; they play first, one form each (a solid word is reviewed inside its sentence, 11/3). The sentences then play
   in the pack's order, the way a visit runs. Each is said once (built with the hint, or typed once it holds; never picked by ear, Tom
   12/30), and its exchange follows straight after.
   No turns. It ends on the last sentence's exchange. The daily pick on a trip is the same shape, the eight shared across the places
   picked, in the order picked.
   BY ASK IS A DRILL, and the learner's own door: the app never recommends it. Up to eight met sentences on one ask, weakest first, no
   more than three from one place while another place has met lines. Built from the English with the place named; the ear build for a
   weak line; typed once it holds. No hear and pick (with the ask fixed, a near miss that turns on the frame gives itself away) and no
   situation pick (the learner already chose). An exchange on up to three lines, from different places where that can be, each straight
   after its line; it ends on one. It runs from three met lines.
   The three steps, both shapes (Code's reading, passed by chat 12/29c): weak is under SHAPE_WEAK (40), "holds" is SHAPE_HOLDS (55) and
   over. The two words that may lead a visit are weak ones. A daily pick shares its seats round the places and plays them one place at
   a time, in the order picked, never mixed. */
const SHAPE_SIZE = 8, SHAPE_WEAK = 40, SHAPE_HOLDS = 55, VISIT_WORDS = 2, ASK_MIN = 3, ASK_PER_PLACE = 3, ASK_EXCHANGES = 3;
function _shapeBuild(it) { const pool = (ALL_ITEMS || []).filter(x => x.sentence && x.place === it.place && x.hint); return Object.assign(_sentenceBuild(it, pool.length > 1 ? pool : [it]), { place: it.place, arc: false }); }
function _shapeTyped(it) { return Object.assign(_shapeBuild(it), { inputForm: "typed", cueRole: "Say it in Spanish", hint: null }); }
function _shapeExchange(it) {
  if (!(it.replies || []).length) return null;
  const rc = _replyCtx((ALL_ITEMS || []).filter(x => x.sentence && x.place === it.place), 1); if (_reviewHeard) rc.heard = _reviewHeard;
  const r = _pickReply(it, rc);
  return { type: "reply_hear", item: it, es: r[0], en: r[1], set: { ask: it.es, line: it.es, place: it.place, replies: it.replies.map(x => x[0]) }, options: it.replies.map(x => x[1]) };
}
function _composeVisit(groups) {   // groups: one pile of met lines per place, in the order the visit takes them
  state.sessionSeq = (state.sessionSeq || 0) + 1; save();
  _reviewHeard = new Set();
  const per = groups.map(g => (g && g.length) ? _practicePick(g, { all: true }) : []);   // an empty pile stays empty: _practicePick reads "no pile" as "everything"
  const sentOf = c => c.filter(x => x.it.sentence && x.it.hint);
  if (!per.some(c => sentOf(c).length)) return [];   // no sentence met there yet: the caller serves the general set over its words
  const words = per.flatMap(c => c.filter(x => !x.it.sentence && !(x.it.sits && x.it.sits.length) && x.strength < SHAPE_WEAK))   // weak ones only (chat 12/29c): a word between 40 and 55 is reviewed inside its sentence
    .sort((a, b) => b.score - a.score).slice(0, VISIT_WORDS);
  // the sentences' seats, shared across the places in order; a place with fewer than its share hands the rest on
  let seats = SHAPE_SIZE - words.length; const take = per.map(() => 0);
  for (let pass = 0; seats > 0 && pass < SHAPE_SIZE; pass++) per.forEach((c, i) => { if (seats > 0 && take[i] < sentOf(c).length) { take[i]++; seats--; } });
  const order = it => (ALL_ITEMS || []).indexOf(it), picked = words.slice(), qs = [];
  /* ONE FORM A WORD (Tom's play 12/30: "i got two exit sign questions in a row, then two entrada questions which is very duplicative and
     easy"; and at the Table "build the sentence for a glass of wine then following it i had fill in the blank for a glass of wine (not
     ideal)"). A word's review forms were made to be spread through a set that takes turns; a visit has no turns, so they landed back to
     back on the same line. A visit says each thing once: the word's last form, which is the one that asks most of the learner. */
  const law = isStaged("review-law");   // chat 12/31: the hint is free under 40 only, notes wait for a miss, a miss may return (lawBack)
  words.forEach(w => { const fs = _practiceForms(w.it, w.st, {}); if (fs.length) { const q = fs[fs.length - 1]; if (law) { q.resNote = null; q.lawBack = true; } qs.push(q); } });
  per.forEach((c, i) => sentOf(c).slice(0, take[i]).sort((a, b) => order(a.it) - order(b.it)).forEach(x => {
    picked.push(x);
    /* SAID, NEVER PICKED (Tom's play 12/30: "are we sure we want to do in the review section the listen to and select the correct phrase u
       heard and then do the response directly after it? in review it feels odd, almost duplicative again. it felt better for at the table
       when i had to cold produce the full translation and then did the response"). Hear and pick followed by the exchange was two
       listen-and-choose beats on one line. A visit's sentence is always produced: built with the hint until it holds, typed after.
       This sets aside the first step of chat's 12/29 table (hear and pick while weak), on Tom's ear; on the ledger. */
    qs.push(law ? _lawSentence(x) : x.strength >= SHAPE_HOLDS ? _shapeTyped(x.it) : _shapeBuild(x.it));
    const ex = _shapeExchange(x.it); if (ex) { qs[qs.length - 1].joinNext = true; qs.push(ex); }
  }));
  state.practiceLine = practicePickLine(picked);
  return qs;
}
function askDrillPick(pool) {   // which lines a drill takes: weakest first, a place capped while another still has lines to give
  if (!pool || !pool.length) return [];   // no met line on this ask: nothing, never "everything"
  const cands = _practicePick(pool, { all: true }).filter(x => x.it.sentence && x.it.hint), out = [], n = {};
  const more = () => cands.filter(x => !out.includes(x));
  while (out.length < SHAPE_SIZE && more().length) {
    const open = more().filter(x => (n[x.it.place] || 0) < ASK_PER_PLACE), x = (open.length ? open : more())[0];
    out.push(x); n[x.it.place] = (n[x.it.place] || 0) + 1;
  }
  return out;
}
function _composeAskDrill(pool) {
  const lines = askDrillPick(pool);
  if (lines.length < ASK_MIN) return [];
  state.sessionSeq = (state.sessionSeq || 0) + 1; save();
  _reviewHeard = new Set();
  // it ends on an exchange: the last line with a reply to give goes last
  const li = lines.map(x => (x.it.replies || []).length > 0).lastIndexOf(true);
  if (li >= 0 && li !== lines.length - 1) lines.push(lines.splice(li, 1)[0]);
  // up to three exchanges: the last line, then the earliest lines from places not yet answered, then any
  const ex = new Set(), places = new Set(), can = x => (x.it.replies || []).length > 0;
  const give = x => { ex.add(x); places.add(x.it.place); };
  if (lines.length && can(lines[lines.length - 1])) give(lines[lines.length - 1]);
  lines.forEach(x => { if (ex.size < ASK_EXCHANGES && can(x) && !ex.has(x) && !places.has(x.it.place)) give(x); });
  lines.forEach(x => { if (ex.size < ASK_EXCHANGES && can(x) && !ex.has(x)) give(x); });
  const qs = [], law = isStaged("review-law");   // chat 12/31. The ear build under 40 is 12/29's and stays until chat says (asked on the ledger).
  lines.forEach(x => {
    const q = x.strength < SHAPE_WEAK ? Object.assign(_shapeBuild(x.it), { heard: x.it.es, listenBuild: true, cueRole: "Listen, then build it", cueMeaning: "", hint: null, noEn: false, noAudio: true, resNote: null })
      : law ? _lawSentence(x) : x.strength >= SHAPE_HOLDS ? _shapeTyped(x.it) : _shapeBuild(x.it);
    if (law) { q.resNote = null; q.lawBack = true; }
    qs.push(q);
    if (ex.has(x)) { const e = _shapeExchange(x.it); if (e) { q.joinNext = true; qs.push(e); } }
  });
  state.practiceLine = practicePickLine(lines);
  return qs;
}
// which composer a chosen review gets: its shape when it has one and can fill it, the general set otherwise
function _composeChosen(items, opts) {
  if (isStaged("review-shapes") && items && items.length && opts) {
    const qs = opts.shape === "place" ? _composeVisit(opts.groups || [items]) : opts.shape === "ask" ? _composeAskDrill(items) : [];
    if (qs.length) return qs;
  }
  return _composeDepth(items && items.length ? items : null, opts);
}
// a Test Lab look at a shape: the run as it would be composed, played as a lab run (nothing recorded, the variety clock put back)
// the sign exercises as a review serves them (a lab run: nothing recorded). kinds: one exercise type a sign, in order.
function labSigns(kinds, end) {
  const L = (DECK ? DECK.stages : []).flatMap(st => st.lessons).find(l => l.plates && !l.tables);
  if (!L) { toast("The signs session is not in the deck."); return; }
  const qs = [];
  kinds.forEach(([type, es]) => { const it = L.items.find(x => x.es === es); if (it && (type !== "sign_act" || it.act) && (type !== "sign_which" || it.need)) qs.push({ type, item: it, pool: L.items, arc: true }); });
  if (!qs.length) { toast("Those signs are not in the deck."); return; }
  _labStart({ id: "__review__", topic: "Review", items: qs.map(q => q.item) }, qs, end || "That is all of it. Nothing was recorded.");
}
// Recommended, composed on the learner's own record and played as a lab run: nothing is recorded, and what composing touched is put back
function labRecommended(end) {
  const seq = state.sessionSeq, line = state.practiceLine, learn = JSON.stringify(state.learn || {}); let qs = [];
  try { qs = _composeDepth(null, {}); } finally { state.sessionSeq = seq; state.practiceLine = line; state.learn = JSON.parse(learn); save(); }
  if (!qs.length) { toast("Nothing is met yet."); return; }
  _labStart({ id: "__review__", topic: "Review", items: qs.filter(q => q.item).map(q => q.item) }, qs, end || "That is the review. Nothing was recorded.");
}
/* THE BOARD'S TUNE (STAGED "pairs-tune", pick "pairstune"). Tom 12/31: "Do we need to go straight up in notes for matched pairs? Can we
   more so have it build a rhythm of some sorts instead. I can see it going up 8 notes being somewhat annoying but more so a jingle may
   not be". The notes land when the learner matches, so the app cannot set a rhythm; what it can set is what each match plays. The two
   single-note shapes first offered (Steps, Bounce) are WITHDRAWN (Tom v810: "u can take out step and bounce"); the tune is now one of
   the chord voices below. This function only holds the straight climb, for the Test Lab's "The climb" button to compare against. */
function pairsTune(n, kind) {
  if (n <= 1) return [12];
  const S = [0, 2, 4, 5, 7, 9, 11, 12]; return Array.from({ length: n }, (_, i) => S[Math.round(i * 7 / (n - 1))]);   // the scale as it is today
}
// THE BOARD'S CHORDS (pick "chords", audio.js): the song's own order, one chord a match: E minor, C, G, D, then E minor, C, G again,
// each a shape higher the second time (v808, Tom: the seventh of eight went down, "odd"; the song has G there). The last pair always
// lands home on G: five pairs is Em C G D G; eight is Em C G D Em C G and a last, highest G. Every move but G to D goes up.
function pairsVoice() { const p = labPick("pairstune", "chords"); return CHORD_VOICES[p] ? p : "chords"; }   // the picked chord voice; an old pick (Steps, Bounce) reads as Chords
function pairsChord(n, i) {
  const at = k => k < 4 ? ["ch_vi", "ch_IV", "ch_I", "ch_V"][k] : ["ch_vi2", "ch_IV2", "ch_home"][(k - 4) % 3];
  if (i < n - 1) return at(i);
  return n >= 2 && at(n - 2) === "ch_home" ? "ch_top" : "ch_home";   // home, or one higher when the chord before it is already home's
}
// the clip a board of n pairs plays on match i (0 the first) in a chord voice: the quiet, short copy, and on the last pair the ending
// (the full ring at the quiet level; shipped v814 on his pick of three: "i also like the lowest sound option for the one at the end")
function pairsClip(n, i, kind) { return pairsChord(n, Math.min(i, n - 1)).replace("ch_", CHORD_VOICES[kind].pre + (i >= n - 1 ? "e_" : "s_")); }
/* EVERY TILE ONE SIZE (STAGED "pairs-even", v813): the tile's height is fixed in styles.css, so a text that will not fit steps its letters
   down, half a point at a time, to 11.5 at the least. Measured against the tile's own room, so it holds on a narrow phone and on a
   seven or eight board's shorter tiles. A sound card has nothing to fit until its word shows. */
function _fitCard(c) {
  const t = c.querySelector(".es-word") || (c.classList.contains("audio") ? null : c); if (!t || c.clientHeight < 20) return;
  c.style.fontSize = "";
  const cs = getComputedStyle(c), ts = t === c ? null : getComputedStyle(t), r = document.createRange(); r.selectNodeContents(t);
  const roomH = c.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  const roomW = c.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - (ts ? (parseFloat(ts.marginLeft) || 0) + (parseFloat(ts.marginRight) || 0) : 0);
  let fs = parseFloat(cs.fontSize);
  for (let i = 0; i < 12 && fs > 11.5; i++) { const b = r.getBoundingClientRect(); if (b.height <= roomH + 0.5 && b.width <= roomW + 0.5) break; fs -= 0.5; c.style.fontSize = fs + "px"; }
}
function labTune(n, kind) {   // the tune of a board of n pairs, a note every 0.45 s (the first inside the tap, so the phone lets it sound)
  if (CHORD_VOICES[kind]) {   // a chord every 0.6 s; if the clips are still being baked (the first press), a short wait first
    ensureChordClips(kind, true); let i = 0; const pre = CHORD_VOICES[kind].pre;
    const step = () => { playSound("correct", { clip: pairsClip(n, i, kind) }); if (++i < n) setTimeout(step, 600); };
    if (_clips[pre + "e_top"]) step(); else setTimeout(step, 300);
    return;
  }
  const t = pairsTune(n, kind); let i = 0;
  const step = () => { playSound("correct", { rate: Math.pow(2, t[i] / 12) }); if (++i < t.length) setTimeout(step, 450); };
  step();
}
// one exchange on one screen, straight in (a lab run): a sentence's build, then its reply. typed: the typed form.
function labExchange(es, typed) {   // typed: true = the typed form, "ear" = Listen, then build it (the drill's form for a weak line)
  const it = (ALL_ITEMS || []).find(x => x.sentence && x.hint && x.es === es) || (ALL_ITEMS || []).find(x => x.sentence && x.hint && (x.replies || []).length);
  if (!it) { toast("No sentence with a reply is in the deck."); return; }
  const b = typed === "ear" ? Object.assign(_shapeBuild(it), { heard: it.es, listenBuild: true, cueRole: "Listen, then build it", cueMeaning: "", hint: null, noEn: false, noAudio: true })
          : typed ? _shapeTyped(it) : _shapeBuild(it), ex = _shapeExchange(it);
  b.resNote = null; if (ex) b.joinNext = true;
  _labStart({ id: "__review__", topic: "Review", items: [it] }, ex ? [b, ex] : [b], "That is the exchange. Nothing was recorded.");
}
// numbers as a review serves them, straight in (a lab run)
function labNumbers(names) {
  const its = names.map(n => (ALL_ITEMS || []).find(x => x.es === n && x.num != null)).filter(Boolean);
  if (!its.length) { toast("Those numbers are not in the deck."); return; }
  const qs = its.map(it => _lawOther({ it, st: learnPeek(it) || {}, strength: 0 }, new Set())).filter(Boolean);
  _labStart({ id: "__review__", topic: "Review", items: its }, qs, "That is all of it. Nothing was recorded.");
}
// What did you hear? on one word, straight in (a lab run): the exercise redrawn in today's layout (listen-anchored)
// a keypad screen, straight in (a lab run): "price" = two heard prices (12,50 and 44), "number" = chapter 1's Tap the number on 20 and 50, "bill" = Tap the bill twice
function labKeypad(kind) {
  const by = n => (ALL_ITEMS || []).find(x => x.num === n);
  const qs = kind === "price" ? [_priceRep(12, 50, {}), _priceRep(44, null, {})]
    : kind === "bill" ? [50, 20].map(n => ({ type: "num_pad", item: by(n), bills: true, arc: true }))
    : [20, 50].map(n => ({ type: "num_pad", item: by(n), arc: true }));
  if (qs.some(q => !q || (q.type === "num_pad" && !q.item))) { toast("Those numbers are not in the deck."); return; }
  _labStart({ id: "__review__", topic: "Review", items: [] }, qs, "That is all of it. Nothing was recorded.");
}
// Which one do you say?, straight in (a lab run): one ask's two situations, its session's asks as the answers
function labAskWhich(part) {
  const lessons = (DECK ? DECK.stages : []).flatMap(st => st.lessons);
  const L = lessons.find(l => (l.items || []).some(x => (x.sits || []).length && x.es.includes(part)));
  if (!L) { toast("That ask is not in the deck."); return; }
  const it = L.items.find(x => (x.sits || []).length && x.es.includes(part));
  _labStart({ id: "__review__", topic: "Review", items: L.items }, it.sits.slice(0, 2).map(s => ({ type: "ask_which", item: it, pool: L.items, place: s[0], sit: s[1], arc: true })), "That is all of it. Nothing was recorded.");
}
function labListen(es) {
  const it = (ALL_ITEMS || []).find(x => x.es === es);
  if (!it) { toast("That word is not in the deck."); return; }
  _labStart({ id: "__review__", topic: "Review", items: [it] }, [{ type: "listen_choice", item: it, pool: ALL_ITEMS }, { type: "listen_choice", item: it, pool: ALL_ITEMS }], "That is all of it. Nothing was recorded.");
}
// one exchange, straight in: the sentence that owns this reply, then the reply (a lab run). note: a made-up Word for word line to show.
function labReply(esReply, note, ofEs) {   // ofEs: the sentence to use, when more than one owns the reply
  const owns = x => x.sentence && (x.replies || []).concat(x.replies2 || []).some(r => r[0] === esReply);
  const it = (ofEs && (ALL_ITEMS || []).find(x => owns(x) && x.es === ofEs)) || (ALL_ITEMS || []).find(owns);
  if (!it) { toast("That reply is not in the deck."); return; }
  const r = (it.replies || []).concat(it.replies2 || []).find(x => x[0] === esReply);
  const set3 = [r].concat((it.replies || []).filter(x => x[0] !== esReply)).slice(0, 3);
  const q = { type: "reply_hear", item: it, es: r[0], en: r[1], set: { ask: it.es, line: it.es, place: it.place, replies: set3.map(x => x[0]) }, options: set3.map(x => x[1]) };
  if (note) q.replyNote = note;
  _labStart({ id: "__review__", topic: "Review", items: [it] }, [q], "That is the exchange. Nothing was recorded.");
}
function labReviewShape(items, opts, end) {
  const seq = state.sessionSeq, line = state.practiceLine; let qs = [];
  try { qs = opts.shape === "place" ? _composeVisit(opts.groups || [items]) : _composeAskDrill(items); } finally { state.sessionSeq = seq; state.practiceLine = line; save(); }
  if (!qs.length) { toast(opts.shape === "ask" ? "That ask needs three met lines." : "No sentence is met at that place yet."); return; }
  _labStart({ id: "__review__", topic: "Review", items }, qs, end || "That is the review. Nothing was recorded.");
}


let run = null;
/* A DONE ROW WITH AN UNMET LINE SAYS SO, AND PLAYS IT FIRST (chat 11/20e A3, rides trip-table-another): a batch that adds a line to a session the
   learner already finished used to land silently (the wine list in Table sentences, Part 1). The Learn row's count gains "· 1 new", and the
   replay opens on the new line's beats, the rest after in their own order. Not for a Known row (its words are pinned), nor sounds or numbers. */
function lessonNewCount(l) {
  if (!(typeof isStaged === "function" && isStaged("trip-table-another")) || !l || l.sounds || l.numbers || l.machine || l.chain) return 0;
  if (!state.lessons || !state.lessons[l.id] || state.lessons[l.id].known) return 0;   // played, and not marked Known
  return (l.items || []).filter(it => !it.card && exposuresOf(it) === 0).length;
}
function _newFirst(lesson, qs) {
  if (!lessonNewCount(lesson)) return qs;
  const fresh = q => !!(q && q.item && !q.item.card && exposuresOf(q.item) === 0);
  return qs.filter(fresh).concat(qs.filter(q => !fresh(q)));
}
function startLesson(lesson) {
  if (lesson.chain) return renderChain(lesson);   // M4 boss lesson — a chat-style dialogue (§7.5)
  // A PAUSED SESSION OPENED FROM ITS ROW (Tom 11/26, STAGED learn-resume): it asks, continue or start over. Before this the row started it
  // over without a word and the paused copy stayed on Home. The pause still ends with the day (11/4).
  if (pausedDue(lesson)) return pausedSheet(lesson);
  // THE RETURN DOOR (depth ruling 5): a completed lesson greets before it drills. NO DOOR (Tom 11/3, STAGED replay): the row's
  // ring and the tile's preview already say it; a completed session opens its replay straight in, composed by the door's three cases
  if (lessonDone(lesson.id)) return isStaged("replay") ? startReplay(lesson) : renderReturnDoor(lesson);
  return _startLessonProper(lesson);
}
/* THE CHAPTER DOOR (Tom 2026-09-21; rides the chapter-flow switch): the first time a learner starts ANY lesson of a chapter, from
   Home or Learn, the chapter introduces itself before the lesson's primer: "Chapter 1" in the logo faces over the photo, the
   chapter's name, its one line, Begin. Once per chapter (state.chapterDoors); the Learn tab's chapter heading reopens it. */
function chapterDoorDue(lesson) {
  if (!isStaged("chapter-flow") || !(DECK && DECK.stages[1] && DECK.stages[1].id === "sp-first-sentences")) return null;
  const i = DECK.stages.findIndex(st => st.lessons.some(x => x.id === lesson.id));
  if (i < 0) return null;
  const seen = (state.chapterDoors || []);
  return seen.includes(DECK.stages[i].id || String(i)) ? null : i;
}
function renderChapterDoor(i, onDone, opts) {
  const st = DECK.stages[i]; if (!st) return onDone();
  const app = $("#app"); clearFooter(); hideTabbar(); app.innerHTML = "";
  document.body.classList.add("in-runner");
  const wrap = el(`<div class="runner scene-basics"></div>`);
  wrap.appendChild(facetField());
  wrap.appendChild(el(`<div class="progress-row"><button class="close-btn" id="quit">${icon('x', 24)}</button></div>`));
  const door = el(`<div class="scene-door chapter-door"></div>`);
  const photo = `./img/es/${["market", "cafe", "hero", "default"][i] || "default"}.jpg`;   // stand-ins from the pack until chapter photos are chosen
  // "Chapter 1" in the logo faces, the session count whispered to its right (Tom 9/21)
  const swash = isStaged("door-swash");   // SHIPPED v359: the upleveled door (centered, the count under Chapter 1, the lighthouse with its lantern's glow, Source Serif 4)
  if (swash) door.classList.add("swash");
  door.appendChild(el(`<div class="door-photo"><div class="door-name chapter-name"><span><span class="n1">Chapter</span> <span class="n2">${i + 1}</span></span><span class="scene-sub chapter-count">${st.lessons.filter(x => !x.bonus).length} SESSIONS</span></div><img src="${photo}" alt=""></div>`));
  door.appendChild(el(`<div class="chapter-door-title">${st.title}</div>`));   // the name IS the title: bold, balanced so no word sits alone on a line
  if (swash) door.appendChild(el(`<div class="door-mark-row" aria-hidden="true"><div class="door-mark"><div class="door-mark-glow"></div>${lighthouse(60)}</div></div>`));   // the lighthouse, its light from the lantern (Tom 9/24, mock L1-c2); the swash retired
  if (st.blurb) door.appendChild(el(`<div class="scene-line"><span class="sl">${st.blurb}</span></div>`));
  wrap.appendChild(door); app.appendChild(wrap);
  const f = footer(`<button class="btn" id="cont">${(opts && opts.cta) || "Begin"}</button>`);   // the button at the bottom of the screen, like every exercise
  let gone = false;
  f.querySelector("#cont").addEventListener("click", () => {
    if (gone) return; gone = true;
    state.chapterDoors = Array.from(new Set((state.chapterDoors || []).concat([st.id || String(i)]))); save();
    // the door leaves on the slide every exercise leaves on (350ms out, then the next screen's 350ms in; Tom 9/24)
    void door.offsetWidth; door.classList.add("leaving");
    setTimeout(() => { clearFooter(); onDone(); }, 350);
  });
  wrap.querySelector("#quit").addEventListener("click", () => { clearFooter(); (opts && opts.back) ? opts.back() : renderLearn(); });
}
function _startLessonProper(lesson) {
  if (state.parkedEar && state.parkedEar.id === lesson.id) { delete state.parkedEar; save(); }   // the saved session, taken up again
  const ci = chapterDoorDue(lesson);
  if (ci != null) return renderChapterDoor(ci, () => _startLessonProper(lesson));
  // Compose FIRST (so the primer's guess item is still "new" here and stays in the session),
  // then run the primer on a first pass before the lesson proper. Replays/reviews skip straight in.
  run = { lesson, qs: _newFirst(lesson, composeSession(lesson)), idx: 0, wrong: 0, restored: 0, answered: false, reasks: {}, pct: 0, review: false, missed: new Map(), daylight: fieldDaylight(), soundOff: false };
  // chains may skip the guess moment (nothing new to guess, ruling 2026-07-24) but keep the scene
  if (!lessonDone(lesson.id) && lesson.primer && (lesson.primer.guessItem || lesson.primer.scene)) renderPrimer(lesson, renderQuestion);
  else renderQuestion();
}

/* ----- chained exchange (M4, §7.5): a chat-style dialogue used as a stage "boss." NPC lines are
   comprehension (shown + spoken, not tested); the learner PRODUCES each user turn via tap-to-build.
   Correct turns set the `chained` axis — the fourth mastery axis graduation otherwise can't feel. ----- */
function renderChain(lesson) {
  const turns = (lesson.chain && lesson.chain.turns) || [];
  const app = $("#app"); clearFooter(); hideTabbar(); app.innerHTML = "";
  document.body.classList.add("in-runner");
  const chainWrap = el(`<div class="runner chain">
    <div class="progress-row"><button class="close-btn" id="quit">${icon('x', 24)}</button><div class="chain-title">${(lesson.chain || {}).title || lesson.title}</div></div>
    <div class="chain-log" id="clog"></div>
  </div>`);
  chainWrap.insertBefore(facetField(), chainWrap.firstChild);   // the field backs the chain too
  app.appendChild(chainWrap);
  $("#quit").addEventListener("click", () => confirmSheet({ title: "Leave the conversation?", body: "Your progress in it is lost.", confirmLabel: "Leave", cancelLabel: "Keep going", onConfirm: renderHome }));
  const log = $("#clog");
  const bubble = (side, es, en) => { log.appendChild(el(`<div class="cbub ${side}"><div class="cbub-es">${es}</div><div class="cbub-en">${en}</div></div>`)); log.scrollTop = 1e6; };
  const resolve = ref => (ALL_ITEMS || []).find(x => x.es === ref || x.id === ref);
  let idx = 0;
  function step() {
    clearFooter();
    if (idx >= turns.length) return finishChain(lesson);
    const t = turns[idx];
    if (t.narr) {                                   // scene-setting beat (capstone opener, §9b.5)
      log.appendChild(el(`<div class="cnarr">${t.narr}</div>`)); log.scrollTop = 1e6;
      const f = footer(`<button class="btn" id="cnext">${idx === 0 ? "Begin →" : "Continue →"}</button>`);
      f.querySelector("#cnext").addEventListener("click", () => { idx++; step(); });
    } else if (t.npc) {
      bubble("npc", t.npc.es, t.npc.en); speak(t.npc.es);
      const nextIsUser = turns[idx + 1] && turns[idx + 1].user;
      const f = footer(`<button class="btn" id="cnext">${nextIsUser ? "Your turn →" : "Continue →"}</button>`);
      f.querySelector("#cnext").addEventListener("click", () => { idx++; step(); });
    } else {
      const item = resolve(t.user);
      if (!item) { idx++; return step(); }
      chainProduce(item, () => { bubble("user", item.es, item.en); recordAnswer(itemId(item), true, { mode: "chained" }); idx++; step(); });
    }
  }
  step();
}
// tap-to-build a single user turn inside the chain; retry-on-miss (a boss line, not a graded question)
function chainProduce(item, onDone) {
  const strip = w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "") || w;
  const original = item.es.split(" ");
  const bankWords = original.map(strip);
  const display = i => (i === 0 ? bankWords[i].charAt(0).toLowerCase() + bankWords[i].slice(1) : bankWords[i]);
  const f = footer(`<div class="chain-you">Your turn, say: "${item.en}"</div>
    <div class="build-answer" id="cans"></div><div class="bank" id="cbank"></div>
    <button class="btn" id="ccheck" disabled>Say it</button>`);
  const ans = f.querySelector("#cans"), bank = f.querySelector("#cbank");
  const chosen = [];
  const refresh = () => { f.querySelector("#ccheck").disabled = chosen.length !== original.length; };
  shuffle(original.map((_, i) => i)).forEach(i => {
    const tile = el(`<button class="word" data-i="${i}">${display(i)}</button>`);
    tile.addEventListener("click", () => {
      if (tile.classList.contains("used")) return;
      tile.classList.add("used"); chosen.push(i);
      const slot = el(`<button class="word">${original[i]}</button>`);
      slot.addEventListener("click", () => { tile.classList.remove("used"); slot.remove(); chosen.splice(chosen.indexOf(i), 1); refresh(); });
      ans.appendChild(slot); refresh();
    });
    bank.appendChild(tile);
  });
  f.querySelector("#ccheck").addEventListener("click", () => {
    const built = chosen.map(i => bankWords[i]).join(" ").toLowerCase();
    if (built === bankWords.join(" ").toLowerCase()) { playSound("correct"); onDone(); }
    else { playSound("wrong"); [...ans.children].forEach(s => s.remove()); bank.querySelectorAll(".used").forEach(t => t.classList.remove("used")); chosen.length = 0; refresh(); }
  });
}
function finishChain(lesson) {
  clearFooter();
  const first = !lessonDone(lesson.id);
  const now = new Date().toISOString();
  state.lessons[lesson.id] = { stars: 3, at: now };
  const userTurns = (lesson.chain.turns || []).filter(t => t.user).length;
  // a chain is a session too (§6b): its correct turns are honest "stronger" movement
  run = { restored: 0, soloed: 0, exposed: null, strongerIds: null };
  _sessionEndBookkeeping({ at: now, lessonId: lesson.id, category: "Conversation", phrases: userTurns, correct: userTurns },
    { stronger: userTurns });
}
/* §4c.4 scenario primer — a ~20s first-pass-only pre-lesson flow. Its job is as much emotional as
   cognitive: it connects the next 6 minutes of effort to the trip the user is excited about, by
   putting them in their future self's shoes. Anticipation of something real, never fear of a
   counter (the no-streak philosophy). Scene copy stays concrete + second-person — a moment they're
   about to live, not a lesson description. The step-2 guess is ungraded and records nothing beyond
   the reveal's exposure, so it doesn't violate the introduce-first rule (§4.1). */
function renderPrimer(lesson, onDone) {
  const p = lesson.primer || {};
  const items = lesson.items || [];
  // no guessItem = the guess moment is skipped by design (chains: nothing new to guess)
  const guess = p.guessItem ? (items.find(it => it.es === p.guessItem || it.id === p.guessItem || (it.keywords || []).includes(p.guessItem)) || items[0]) : null;
  const app = $("#app"); clearFooter(); hideTabbar();
  document.body.classList.add("in-runner");             // the primer is the runner's front porch
  const photo = introPhoto(lesson);

  const scene = () => {
    app.innerHTML = "";
    app.appendChild(el(`<div class="runner primer">
      <div class="primer-photo" style="background-image:url('${photo}')"></div>
      <div class="primer-fg">
        <div class="primer-label">The scene</div>
        <div class="primer-scene">${p.scene || ""}</div>
        <div class="primer-mission"><b>Your mission</b> ${p.mission || ""}</div>
      </div></div>`));
    footer(`<button class="btn" id="pnext">I'm in →</button>`);
    $("#pnext").addEventListener("click", guessStep);
  };
  const guessStep = () => {
    if (!guess) return onDone();
    app.innerHTML = "";
    let others = items.filter(it => it !== guess).map(it => it.en);
    // a chain owns almost nothing (its user lines reference items homed elsewhere), so the
    // guess borrows decoys from the wider deck rather than rendering a one-button choice
    if (others.length < 2) others = others.concat((ALL_ITEMS || []).filter(it => it !== guess && it.en !== guess.en).map(it => it.en));
    const opts = shuffle([guess.en, ...[...new Set(others)].filter(Boolean).sort(() => Math.random() - .5).slice(0, 2)]);
    app.appendChild(el(`<div class="runner primer">
      <div class="primer-body">
        <div class="primer-label">Take a guess, no penalty</div>
        <div class="primer-guess-es">${guess.es}</div>
        <div class="qtype">What do you think it means?</div>
        <div class="choices" id="pchoices"></div>
      </div></div>`));
    const cc = $("#pchoices");
    opts.forEach(o => { const b = el(`<button class="choice">${o}</button>`); b.addEventListener("click", reveal); cc.appendChild(b); });
    footer(`<button class="btn grey" id="pskip">Skip, just show me</button>`);
    $("#pskip").addEventListener("click", reveal);
  };
  const reveal = () => {
    recordExposure(itemId(guess));                 // reveal doubles as the guess item's presentation card → exposure 1
    app.innerHTML = "";
    app.appendChild(el(`<div class="runner primer">
      <div class="primer-body reveal">
        <div class="primer-label ok">Here it is</div>
        <div class="primer-guess-es big">${guess.es}</div>
        <span id="psp" class="ac-mount"></span>
        <div class="primer-en">${guess.en}</div>
        ${guess.anchor ? `<div class="primer-anchor">${icon('bulb', 16)} ${guess.anchor}</div>` : ""}
      </div></div>`));
    const pspAc = audioControl(() => speak(guess.es));
    $("#psp").replaceWith(pspAc);
    setTimeout(() => pspAc._fire(), 200);
    footer(`<button class="btn accent" id="pstart">Start the lesson →</button>`);
    $("#pstart").addEventListener("click", onDone);
  };
  scene();
}
// startReview() → due-item session; startReview(items) → focused review of those items (e.g. mistakes)
function startReview(items, opts) {
  opts = opts || {};
  // ONE SESSION, ONE DOOR (structure law 5): the open Practice door serves a SCENE when a
  // scene's due-mass clears the threshold, a CIRCUIT otherwise; pooled runs are circuits
  if (!(items && items.length) && !opts.circuit && scenesOn()) {
    const sc = pickSceneForReview();
    if (sc && sceneDueMass(sc) >= sceneMassMin()) return startScene(sc);
  }
  const body = _composeChosen(items, opts);   // depth ruling 4: 5-8 at depth, from the pool or the world; a chosen review may have its own shape (12/29)
  if (!body.length) { toast("Nothing to review yet. Finish a lesson first."); return; }
  const label = opts.label || "CIRCUIT: FADING PHRASES";
  const straight = isStaged("review-straight-in");   // Tom 10/21: no Start card, no END CIRCUIT; the first exercise is the start and the ceremony is the end
  const qs = straight ? body.slice() : [{ type: "circuit_door", label, line: _circuitLine(body) }].concat(body, [{ type: "circuit_close", count: body.length }]);
  run = { lesson: { id: "__review__", topic: "Review", items: items || [] }, qs, idx: 0, wrong: 0, restored: 0, answered: false, reasks: {}, pct: 0, review: true, missed: new Map(), daylight: fieldDaylight(), soundOff: false };
  renderQuestion();
}

/* THE MACHINE SHOP (depth ruling 3, door 3): ONE machine drilled full - conveyor lap +
   all welds + 3 exchanges (~4 min). A practice form, so no close (the close is the
   lesson's ritual) and review-style bookkeeping. */
function startMachineShop(lesson) {
  const items = lesson.items || [];
  const shell = _enShell(items);
  const cues = items.map(it => ({ item: it, p: _frameParts(lesson.frame, it.es), fen: _fillerEn(shell, it.en) }))
    .filter(x => x.p && x.p.filler.trim() && x.fen);
  if (cues.length < 2) { toast("Meet this machine in its lesson first."); return; }
  const qs = [{ type: "machine_drill", forge: false, frame: lesson.frame, mlesson: lesson, cues: shuffle(cues.slice()), all: cues, arc: true }];
  cues.forEach(c => qs.push({ type: "weld", item: c.item, cue: c, arc: true }));
  let replyPool = lesson.replies || [];
  if (!replyPool.length && /^(quiero|necesito)/.test(lesson.frame)) {
    const donor = _machineLessonOf("¿me puede traer ___?");
    replyPool = (donor && donor.replies) || [];
  }
  sample(replyPool, Math.min(3, replyPool.length)).forEach(r =>
    qs.push({ type: "exchange", reply: r, frame: lesson.frame, mlesson: lesson, cue: sample(cues, 1)[0], arc: true }));
  state.sessionSeq = (state.sessionSeq || 0) + 1; save();
  if (!isStaged("review-straight-in")) {
    qs.unshift({ type: "circuit_door", label: "CIRCUIT: THE MACHINES", line: `${_machineBadgeName(lesson.frame) || "One"} machine, start to finish.` });
    qs.push({ type: "circuit_close", count: qs.length - 1 });
  }
  run = { lesson: { id: "__shop__", topic: lesson.topic, items }, qs, idx: 0, wrong: 0, restored: 0,
    answered: false, reasks: {}, pct: 0, review: true, missed: new Map(), daylight: fieldDaylight(), soundOff: false };
  renderQuestion();
}

/* THE LAP (depth ruling 5, the strong return): every item of the lesson once, production
   form, brisk - the encore form re-homed at the return door. Review bookkeeping. */
function startLap(lesson) {
  const items = (lesson.items || []).filter(it => exposuresOf(it) >= 1);
  if (!items.length) { toast("Nothing to lap yet."); return; }
  const qs = shuffle(items.map(it => {
    const fp = it.frame ? _frameParts(it.frame, it.es) : null;
    if (fp) {
      const shell = _enShell((lesson.items || []).filter(x => x.frame === it.frame));
      const fen = _fillerEn(shell, it.en);
      if (fen) return { type: "weld", item: it, cue: { item: it, p: fp, fen }, arc: true };
    }
    const t = ["build", "phrase_fill", "type_translation"].find(m => _modeFeasible(m, it)) || "type_translation";
    return { type: t, item: it, pool: lesson.items };
  }));
  state.sessionSeq = (state.sessionSeq || 0) + 1; save();
  run = { lesson: { id: "__lap__", topic: lesson.topic, items: lesson.items }, qs, idx: 0, wrong: 0, restored: 0,
    answered: false, reasks: {}, pct: 0, review: true, missed: new Map(), daylight: fieldDaylight(), soundOff: false };
  renderQuestion();
}

/* THE SCENES (learning constitution first build; re-ruled 2026-08-21): scenes PIN their
   phrases; THE ENGINE PICKS THE SCENE, NOT THE PIECES - it selects which scene to serve by
   due-mass across the scene's own items, and swaps nothing inside. Flexibility exists only
   where the author wrote it: alt lists (authored alternates) on beats whose stanza names no
   content. (Slot-composition retired to the graveyard: composed slots failed the jealousy
   test in the wild, v250.) */
function _sceneItem(beat, used) {
  const byEs = es => (ALL_ITEMS || []).find(it => norm(it.es) === norm(es));
  const cands = [];
  if (beat.es) { const it = byEs(beat.es); if (it) cands.push(it); }
  (beat.alt || []).forEach(es => { const it = byEs(es); if (it) cands.push(it); });
  const seen = cands.filter(it => !used.has(it.id) && exposuresOf(it) >= 1);   // known content only
  if (!seen.length) return null;
  const now = Date.now();
  seen.sort((a, b) => {                                          // due-first, then weakest
    const sa = learnPeek(a), sb = learnPeek(b);
    const oa = sa && sa.due ? (now - new Date(dueOf(sa) + "T00:00:00").getTime()) : -1;
    const ob = sb && sb.due ? (now - new Date(dueOf(sb) + "T00:00:00").getTime()) : -1;
    if (oa !== ob) return ob - oa;
    return itemStrength(sa) - itemStrength(sb);
  });
  return seen[0];
}
/* due-mass: how much this scene's own items need review right now - the scene chooser's
   score (coverage amendment: scenes crown the room; depth sets keep the floor) */
function sceneDueMass(scene) {
  const byEs = es => (ALL_ITEMS || []).find(it => norm(it.es) === norm(es));
  let mass = 0, known = 0;
  const now = Date.now();
  (scene.dueMass || []).forEach(es => {
    const it = byEs(es); if (!it || exposuresOf(it) < 1) return;
    known++;
    const st = learnPeek(it);
    const overdue = st && st.due ? Math.max(0, (now - new Date(dueOf(st) + "T00:00:00").getTime()) / 864e5) : 0;
    mass += (1 + Math.min(overdue, 21)) * (1.2 - itemStrength(st) / 100);
  });
  return known >= 2 ? mass : 0;                                  // a scene whose phrases are unmet is not servable
}
function pickSceneForReview() {
  const scored = sceneList().map(sc => ({ sc, mass: sceneDueMass(sc) })).filter(x => x.mass > 0);
  scored.sort((a, b) => b.mass - a.mass);
  return scored.length ? scored[0].sc : null;
}
function _scenePhoto(scene) {
  const region = (state.active === "spain" && ES_PHOTOS.has(scene.img)) ? "es" : "mx";
  return `./img/${region}/${scene.img}.jpg`;
}
function sceneList() { return (activePack().scenes || []); }
/* PROFILE-KEYED BEATS (ruling 2026-09-06): when: skips a beat cleanly when the intake condition
   fails (the spine never gaps); fill: substitutes the profile's value into cue/tiles/target.
   First use: the allergy beat (profile.dietary = the learner's declared allergies). */
function _beatWhen(cond) {
  const p = state.profile || {};
  if (!cond) return true;
  if (cond === "profile.dietary") return !!(p.allergies && p.allergies.length);
  if (cond === "profile.home") return !!p.home;
  return true;
}
function _beatFill(beat) {
  if (!beat.fill) return beat;
  const p = state.profile || {};
  let vars = null;
  if (beat.fill === "profile.dietary" && p.allergies && p.allergies.length) {
    // the allergy whose phrase is most due rides the beat; the first declared otherwise
    const cands = p.allergies.map(k => ALLERGENS.find(a => a.key === k)).filter(Boolean);
    const scored = cands.map(a => { const it = (ALL_ITEMS || []).find(x => norm(x.es) === norm(`Tengo alergia ${a.frag}`)); const st = it && learnPeek(it); return { a, due: st && st.due ? new Date(st.due + "T00:00:00").getTime() : Infinity }; });
    scored.sort((x, y) => x.due - y.due);
    const a = scored[0].a;
    const sp = a.frag.indexOf(" ", a.frag.startsWith("a l") ? 2 : 0);
    // frag "al marisco" -> art "al", es "marisco"; "a los frutos secos" -> art "a los", es "frutos secos"
    const m = a.frag.match(/^(al|a la|a los|a las)\s+(.+)$/);
    vars = { dietary_frag: a.frag, dietary_art: m ? m[1] : "", dietary_es: m ? m[2] : a.frag, dietary_en: a.en };
  }
  if (!vars) return beat;
  const sub = str => typeof str === "string" ? str.replace(/\{(\w+)\}/g, (_, k) => vars[k] != null ? vars[k] : "") : str;
  const out = Object.assign({}, beat);
  ["cue", "cueLabel", "target", "targetEn", "records", "context"].forEach(k => { if (out[k]) out[k] = sub(out[k]); });
  if (out.tiles) out.tiles = out.tiles.map(sub).filter(Boolean);
  if (out.accept) out.accept = out.accept.map(sub);
  return out;
}
function startScene(scene) {
  const byEs = es => es ? (ALL_ITEMS || []).find(it => norm(it.es) === norm(es)) : null;
  const qs = [{ type: "scene_door", scene }];
  scene.beats.forEach(b0 => {
    if (!_beatWhen(b0.when)) return;                             // profile-keyed: skipped cleanly
    const b = _beatFill(b0);
    if (b.type === "weld") {
      const rec = byEs(b.records);
      // known-content law: a weld that records to a pack item needs that item met; a weld
      // recording nowhere is scene-local production (flagged in the data)
      if (b.records && (!rec || exposuresOf(rec) < 1)) return;
      qs.push({ type: "weld", item: rec || { es: b.target, en: b.targetEn || b.cue, id: null }, target: b.target, tiles: b.tiles,
        targetEn: b.targetEn, accept: b.accept, cueLabel: b.cueLabel, cueMeaning: b.cue, stanza: [b.context], arc: true, sceneLocal: !rec });
      return;
    }
    if (b.type === "role-inversion" && !b.tiles) {
      // ROLE-INVERSION as comprehension (the Corner's shape): their ask heard, what do they need
      const it = byEs(b.heard);
      qs.push({ type: "scene_hear", beat: b, item: it || null, stanza: [b.context] });
      return;
    }
    if (b.type === "role-inversion") {
      // ROLE-INVERSION (structure law 2, channel 3): their ask is heard, the learner produces
      const rec = byEs(b.records);
      if (b.records && (!rec || exposuresOf(rec) < 1)) return;
      qs.push({ type: "weld", item: rec || { es: b.target, en: b.targetEn || b.cue, id: null }, target: b.target, tiles: b.tiles,
        targetEn: b.targetEn, accept: b.accept, cueLabel: b.cueLabel, cueMeaning: b.cue, stanza: [b.context], arc: true, sceneLocal: !rec,
        heard: b.heard, heardEn: b.heardEn, heardHint: b.hint });
      return;
    }
    if (b.type === "read-sign") {
      // READ-SIGN (channel 2, eyes): the sign card, no audio, three meanings
      const it = byEs(b.sign);
      qs.push({ type: "scene_sign", beat: b, item: it || null, stanza: b.context ? [b.context] : null });
      return;
    }
    const it = byEs(b.heard);                                      // a heard line that IS a pack phrase records its rep
    qs.push({ type: "scene_hear", beat: b, item: it || null, stanza: [b.context] });
  });
  if (qs.length < 3) { toast("This scene needs more of its phrases met first."); return; }
  qs.push({ type: "scene_close", scene, count: qs.length - 1 });
  state.sessionSeq = (state.sessionSeq || 0) + 1; save();
  run = { lesson: { id: "__scene__", topic: scene.fieldTopic || "Review", items: [] }, qs, idx: 0, wrong: 0, restored: 0,
    answered: false, reasks: {}, pct: 0, review: true, missed: new Map(), daylight: fieldDaylight(), soundOff: false };
  renderQuestion();
}
/* scene hear-beats (exchange-understand / exchange-number / overheard-time / grasp-meaning):
   a heard line (scene-local speech, or a pack phrase when it matches one), the ask, three
   authored choices, the played-line reveal. A pack-phrase beat grades through the normal
   path (SRS rep); scene-local speech grades locally (heard-only content has no SRS home). */
function renderSceneHear(q) {
  if (run.soundOff || !("speechSynthesis" in window) || state.sound === false) { next(); return; }
  const body = $("#qbody");
  const b = q.beat;
  const play = audioControl(slow => { slow ? speak(b.heard, 0.55) : speak(b.heard); }, { speed: true });
  const stage = el(`<div class="listen-stage"></div>`);
  stage.appendChild(play);
  stage.appendChild(el(`<div class="hint">${b.hint || "Tap to hear it again"}</div>`));
  body.appendChild(stage);
  // no autoplay on narrative beats (Tom, 9/3-10): the context line is read first, then you tap
  body.appendChild(el(`<div class="prompt">${b.prompt}</div>`));
  const choices = el(`<div class="choices"></div>`);
  const pl = el(`<div class="played-line"></div>`);
  pl.appendChild(audioControl(() => speak(b.heard)));
  pl.appendChild(el(`<span>${b.heard}</span>`));
  // the tap exists only when it adds meaning the choices did not already reveal (Tom, 9/7-1a):
  // scene-local speech with an authored gloss that is not the answer itself
  const glossText = (b.heardEn && norm(b.heardEn).replace(/[^a-z]/g, "") !== norm(b.answer || "").replace(/[^a-z]/g, "")) ? b.heardEn : null;
  const reveal = () => {
    stage.replaceWith(pl); setTimeout(() => pl.classList.add("show"), 20);
    if (glossText && isStaged("gloss-tap")) {          // STAGED: tap the line to see what it meant (Tom, 9/3-1/-11; design pending)
      const tap = el(`<button class="btn-quiet gloss-tap">What did that mean?</button>`);
      tap.addEventListener("click", () => tap.replaceWith(el(`<div class="fill-gloss">${glossText}</div>`)));
      pl.after(tap);
    }
  };
  shuffle(b.choices.slice()).forEach(opt => {
    const c = el(`<button class="choice">${opt}</button>`);
    c.addEventListener("click", () => {
      if (run.answered) return;
      const ok = opt === b.answer;
      [...choices.children].forEach(ch => ch.classList.add(ch.textContent === b.answer ? "correct" : (ch === c ? "wrong" : "dim")));
      if (!ok) setTimeout(() => { c.classList.remove("wrong"); c.classList.add("dim"); }, 900);   // wrong-then-release
      reveal();
      if (q.item) { q.earReveal = true; grade(ok, q.item); return; }                       // pack phrase: the real rep
      run.answered = true; _recordSlotTime(q, ok);                                         // scene-local: no SRS home
      playSound(ok ? "correct" : "wrong"); haptic(ok ? "correct" : "wrong");
      if (!ok) run.wrong++;
      const f = footer(`<button class="btn" id="cont">Continue</button>`);
      f.querySelector("#cont").addEventListener("click", () => next());
    });
    choices.appendChild(c);
  });
  body.appendChild(choices);
  const f = footer(``);
  listenEscape(f, q);
}

/* READ-SIGN (structure law 2, the eyes channel): the sign as a card, no audio, three
   meanings. A pack sign item grades through the real path; otherwise scene-local. */
function renderSceneSign(q) {
  const body = $("#qbody");
  const b = q.beat;
  body.appendChild(el(`<div class="sign-card">${b.sign}</div>`));
  body.appendChild(el(`<div class="prompt">${b.prompt || "What does it say?"}</div>`));
  const choices = el(`<div class="choices"></div>`);
  shuffle(b.choices.slice()).forEach(opt => {
    const c = el(`<button class="choice">${opt}</button>`);
    c.addEventListener("click", () => {
      if (run.answered) return;
      const ok = opt === b.answer;
      [...choices.children].forEach(ch => ch.classList.add(ch.textContent === b.answer ? "correct" : (ch === c ? "wrong" : "dim")));
      if (!ok) setTimeout(() => { c.classList.remove("wrong"); c.classList.add("dim"); }, 900);
      if (q.item) { grade(ok, q.item); return; }
      run.answered = true; _recordSlotTime(q, ok);
      playSound(ok ? "correct" : "wrong"); haptic(ok ? "correct" : "wrong");
      if (!ok) run.wrong++;
      const f = footer(`<button class="btn" id="cont">Continue</button>`);
      f.querySelector("#cont").addEventListener("click", () => next());
    });
    choices.appendChild(c);
  });
  body.appendChild(choices);
}

/* THE CIRCUIT (structure law 5): non-scene review wears the door grammar with no story
   pretense - field ground, "CIRCUIT: ___", one honest line, END CIRCUIT. Gym register. */
const SCENE_MASS_MIN = 6;   /* [tune] due-mass a scene needs before the room serves it over a circuit */
/* THE TILT (learning constitution: the mix inverts as the countdown falls). 0 at six weeks out,
   1 in the final week [tune]. Staged behind "review-door" until Tom ships it. */
function tiltShare() {
  const p = state.profile || {};
  if (!p.tripDate) return 0;
  const days = Math.max(0, daysUntil(p.tripDate));
  return Math.max(0, Math.min(1, (42 - days) / 35));
}
function sceneMassMin() { return isStaged("review-door") ? SCENE_MASS_MIN * (1 - 0.5 * tiltShare()) : SCENE_MASS_MIN; }
/* THE AUGUST SCENES REST (Tom 12/28, STAGED "scenes-rest": "Recommended is currently recommending some sessions that are old scenes with
   old exercises and all. Let's remove"). The four scenes in the pack were written 8/19 to 9/3, before the chapters: their beats are the
   old forms (bare-tile welds, overheard times, sign cards) and their lines are not the chapters' lines. No scene has been written since;
   the 11/21 ruling ("scenes are composed visits inside review") is still to be built. Until then nothing offers a scene: this one
   gate answers every caller (Recommended, Home's tile, the Review sheet's line). The Test Lab's scene row can still play one. */
function scenesOn() { return !(typeof isStaged === "function" && isStaged("scenes-rest")); }
function sceneReady() { if (!scenesOn()) return null; const sc = pickSceneForReview(); return sc && sceneDueMass(sc) >= sceneMassMin() ? sc : null; }
function _circuitLine(qs) {
  const items = new Set(qs.filter(q => q.item && q.item.id).map(q => q.item.id));
  const n = items.size || qs.length;
  const forms = Math.max(1, Math.round(qs.length / Math.max(1, n)));
  const w = k => (_NUMWORD[k] ? _NUMWORD[k] : String(k));
  return `${w(n)} phrase${n === 1 ? "" : "s"}, ${w(forms).toLowerCase()} form${forms === 1 ? "" : "s"} each.`;
}
function renderCircuitDoor(q) {
  const body = $("#qbody");
  body.appendChild(el(`<div class="scene-sub" style="margin:26px 0 10px;">${q.label}</div>`));
  body.appendChild(el(`<div class="circuit-line">${q.line}</div>`));
  const grown = el(`<div class="res-grown show"><button class="btn res-cont">Start</button></div>`);
  grown.querySelector(".res-cont").addEventListener("click", () => { run.answered = false; next(); });
  body.appendChild(grown);
}
function renderCircuitClose(q) {
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype" style="margin-top:34px;">END CIRCUIT \u00b7 ${q.count} REP${q.count === 1 ? "" : "S"}</div>`));
  const grown = el(`<div class="res-grown show"><button class="btn res-cont">Done</button></div>`);
  grown.querySelector(".res-cont").addEventListener("click", () => finishReview());
  body.appendChild(grown);
}

/* the door r24 (stamped FINAL 2026-08-22): silver cap -> solid photo, bottom fade ->
   the name in the logo faces riding the fade -> SCENE: [PLACE] · [TIME] -> two-line
   verse -> one CTA. The framed-photo window is graveyarded. */
function renderSceneDoor(q) {
  const body = $("#qbody");
  const sc = q.scene;
  const sp = sc.title.indexOf(" ");
  const n1 = sp > 0 ? sc.title.slice(0, sp) : sc.title;
  const n2 = sp > 0 ? sc.title.slice(sp + 1) : "";
  const wrap = el(`<div class="scene-door"></div>`);
  wrap.appendChild(el(`<div class="door-photo"><div class="door-name"><span class="n1">${n1}</span>${n2 ? ` <span class="n2">${n2}</span>` : ""}</div><img src="${_scenePhoto(sc)}" alt=""></div>`));
  wrap.appendChild(el(`<div class="scene-sub" style="margin:10px 0 12px;">${sc.label || sc.sub}</div>`));
  const st = el(`<div class="scene-line"></div>`);
  (sc.door.verse || sc.door).forEach(l => st.appendChild(el(`<span class="sl">${l}</span>`)));
  wrap.appendChild(st);
  const grown = el(`<div class="res-grown show"><button class="btn res-cont">${(sc.door && sc.door.cta) || "Step in"}</button></div>`);
  let gone = false;
  grown.querySelector(".res-cont").addEventListener("click", () => { if (gone) return; gone = true; run.answered = false; slideOut(next); });   // the scene door leaves on the slide too (Tom 9/24)
  wrap.appendChild(grown);
  body.appendChild(wrap);
}
/* the finale r24: ONE line, then the ledger */
function renderSceneClose(q) {
  const body = $("#qbody");
  const sc = q.scene;
  const st = el(`<div class="scene-line" style="margin-top:26px;"></div>`);
  (sc.finale ? [sc.finale.line] : (sc.close || [])).forEach(l => st.appendChild(el(`<span class="sl">${l}</span>`)));
  body.appendChild(st);
  body.appendChild(el(`<div class="qtype" style="margin-top:14px;">${sc.endLabel || "END SCENE"} \u00b7 ${q.count} PHRASE${q.count === 1 ? "" : "S"}</div>`));
  const grown = el(`<div class="res-grown show"><button class="btn res-cont">Done</button></div>`);
  grown.querySelector(".res-cont").addEventListener("click", () => finishReview());
  body.appendChild(grown);
}

/* THE RETURN DOOR r5.5 (design/return-door.html, stamped 2026-08-12): the scene (the
   lesson's introPhoto in home's atmo blend), the machine badge in the logo's faces (ladder
   lessons wear the wordmark + their title as pedestal), the frame as pedestal, the mess-up
   headline from the voice library, the count whisper, the record line, one CTA. Three
   cases: FADING -> Bring them back (depth drill) · STRONG -> Run the lap (encore) ·
   GONE (>50% under RETENTION_FADE [tune]) -> Rebuild it (depth drill starting scaffolded;
   never a lesson re-run). X exits. */
const DOOR_GONE_FRAC = 0.5;   /* [tune] fraction of items faded that reads as GONE */
const _MACHINE_NAMES = [
  [/traer/, "Bring"], [/cuesta/, "Price"], [/hay\b/, "There"], [/necesito/, "Need"],
  [/hora/, "When"], [/quiero/, "Want"], [/d[o\u00f3]nde/, "Find"]
];
function _machineBadgeName(frame) {
  const f = norm(frame || "");
  const hit = _MACHINE_NAMES.find(([re]) => re.test(f));
  return hit ? hit[1] : null;
}
/* The mess-up library (voice session Part 3; the artifact's own line joins the food set).
   Keyed by categoryOf(topic). Safety items always straight talk (voice law carve-out). */
const _MESSUP_LIB = {
  "Food & Drink": [
    "Good timing. La cuenta was slipping, and the check never comes to the table that can't ask.",
    "Smart to review now. You were one letter from ordering pollo (chicken) instead of bollo (a bun).",
    "Good timing. Otra ca\u00f1a was slipping, and what's lunch without a second round?"
  ],
  "Numbers & Time": [
    "Smart to review now. Quince and cincuenta look alike until the change comes back wrong.",
    "Good timing. Mix up las dos and las cinco and you wait three hours outside a closed shop."
  ],
  "Directions": [
    "Smart to review now. Izquierda and derecha were blurring. That is two blocks the wrong way."
  ],
  "Transport": [
    "Good timing. Transbordo was fading. You were about to get a tour of the train depot, not the Picasso exhibit.",
    "Smart to review now. Without your numbers, the meter is a matter of trust."
  ],
  "Lodging": [
    "Good timing. La llave was fading. The front desk can only mime so much."
  ],
  "Basics": [
    "Good timing. Tirar means pull. You were about to be manhandling a door handle from 1918."
  ],
  "Sights": [
    "__ES__ was slipping, and the ticket line is no place to improvise."
  ]
};
function _doorHeadline(kase, lesson, fading, total) {
  const wrap = (line, cls) => line.replace(/\b(slipping|holding|faded|fading)\b/, `<span class="${cls}">$1</span>`);
  if (kase === "strong")
    return wrap(`All ${_NUMWORD[total] ? _NUMWORD[total].toLowerCase() : total}, still holding. Extra reps today make it automatic in Spain.`, "st-hold");
  if (kase === "gone")
    return wrap("Most of this has faded. In Spain that is pointing at the menu and hoping.", "st-fade");
  const safety = fading.find(it => (it.tags || []).some(t => t === "dietary" || t === "emergency"));
  if (safety) return wrap(`${safety.es} was fading. That one is not optional.`, "st-slip");
  // machines key by FRAME first (their topic reads "Core"); categories cover the rest
  const frameLib = lesson.frame ? ({
    traer: ["Good timing. La cuenta was slipping, and the check never comes to the table that can't ask."],
    cuesta: ["Smart to review now. Quince and cincuenta look alike until the change comes back wrong."],
    hora: ["Good timing. Mix up las dos and las cinco and you wait three hours outside a closed shop."],
    donde: ["Smart to review now. Izquierda and derecha were blurring. That is two blocks the wrong way."],
    quiero: ["Quiero was slipping. Mime alone orders the mystery plate."],
    hay: ["\u00bfHay...? was fading. Without it, finding the bathroom becomes a self-guided tour."],
    necesito: ["Necesito was slipping, and a dead phone can't ask for a charger."]
  })[norm(lesson.frame).replace(/[^a-z]/g, " ").split(/\s+/).find(w => ["traer","cuesta","hora","donde","quiero","hay","necesito"].includes(w)) || ""] : null;
  const lines = frameLib || _MESSUP_LIB[categoryOf(lesson.topic || "")] || null;
  if (lines) {
    const seed = (lesson.id || "").length + new Date().getDate();   // rotates per lesson + day
    return wrap(lines[seed % lines.length].replace("__ES__", fading[0].es), "st-slip");
  }
  // no library entry for this category yet: name the weakest item plainly (flagged to chat)
  return wrap(`Good timing. ${fading[0].es} was slipping, and this lesson leans on it.`, "st-slip");
}
const _NUMWORD = ["zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen"];
function renderReturnDoor(lesson) {
  const app = $("#app"); clearFooter(); hideTabbar(); app.innerHTML = "";
  document.body.classList.add("in-runner");
  const wrap = el(`<div class="runner ${sceneClass(lesson.topic)}"></div>`);
  wrap.appendChild(facetField());
  wrap.appendChild(el(`<div class="progress-row"><button class="close-btn" id="quit">${icon('x', 24)}</button></div>`));
  const body = el(`<div id="qbody" class="qenter${isStaged("chips-still") ? " qrest" : ""}"></div>`);
  wrap.appendChild(body);
  app.appendChild(wrap);
  wrap.querySelector("#quit").addEventListener("click", () => renderLearn());

  const items = (lesson.items || []).filter(it => exposuresOf(it) >= 1);
  const fading = items.filter(it => { const st = learnPeek(it); return st && itemStrength(st) < RETENTION_FADE; });
  const total = items.length;
  const kase = !fading.length ? "strong" : (fading.length > total * DOOR_GONE_FRAC ? "gone" : "fading");

  // the scene: the lesson's photo under home's atmo blend; the badge rides it
  const badgeName = lesson.frame ? _machineBadgeName(lesson.frame) : null;
  const badge = badgeName
    ? `<div class="door-badge"><span class="t1">${badgeName}</span><span class="t2">machine</span></div>`
    : `<div class="door-badge">${wordmark(15)}</div>`;
  body.appendChild(el(`<div class="door-photo">${badge}<img src="${introPhoto(lesson)}" alt=""></div>`));

  // the pedestal: the machine's frame (gold slot) or the ladder lesson's title
  if (lesson.frame) {
    const disp = lesson.frame.replace(/[a-záéíóúñ]/i, c => c.toUpperCase());   // first LETTER: "¿me..." -> "¿Me..."
    body.appendChild(el(`<div class="door-frame"><div class="frame-mount">${disp.replace("___", '<span class="slot"><span class="dashes">\u2013 \u2013 \u2013</span></span>')}</div></div>`));
  } else {
    body.appendChild(el(`<div class="door-frame"><div class="door-title">${lesson.title || ""}</div></div>`));
  }

  body.appendChild(el(`<div class="door-head">${_doorHeadline(kase, lesson, fading, total)}</div>`));
  const whisper = kase === "strong" ? `${total} of ${total} <span class="st-hold">holding</span>`
    : kase === "gone" ? `${fading.length} of ${total} phrases <span class="st-fade">faded</span>`
    : `${fading.length} of ${total} phrases <span class="st-slip">slipping</span>`;
  body.appendChild(el(`<div class="door-fade">${whisper}</div>`));
  const rec = state.lessons[lesson.id] || {};
  const when = rec.at ? new Date(rec.at).toLocaleDateString("en-US", { month: "long", day: "numeric" }) : "";
  if (when) body.appendChild(el(`<div class="door-rec">Completed ${when}</div>`));

  const cta = kase === "strong" ? "Run the lap" : kase === "gone" ? "Rebuild it" : "Bring them back";
  const grown = el(`<div class="res-grown show"><button class="btn res-cont">${cta}</button></div>`);
  grown.querySelector(".res-cont").addEventListener("click", () => {
    if (kase === "strong") return startLap(lesson);
    // fading AND gone run the depth drill over this lesson's pool - never a lesson re-run,
    // no one re-sits the primer (r5.5); gone starts scaffolded
    startReview(items, { scaffoldFirst: kase === "gone" });
  });
  body.appendChild(grown);
}

/* ----- speed round (M4, §6.4/§7.6): 60s timed match over phrases you already own. Advances nothing —
   pure retention + fun. The "you're ahead" payoff, and the fallback when nothing's due. ----- */
function speedPool() {
  const all = ALL_ITEMS || [];
  const grad = all.filter(it => { const s = learnPeek(it); return s && s.axes && s.axes.production && s.axes.cold && s.axes.native && s.axes.chained; });
  if (grad.length >= 4) return grad;
  const strong = all.filter(it => { const s = learnPeek(it); return s && s.exposures >= 5 && s.streak >= 2; });
  if (strong.length >= 4) return strong;
  return all.filter(it => exposuresOf(it) >= 1);                 // any seen phrase
}
function startSpeedRound() {
  const pool = speedPool();
  if (pool.length < 4) { toast("Speed rounds need phrases you know. Finish a few lessons first."); return; }
  renderSpeedRound(pool);
}
function renderSpeedRound(pool) {
  const app = $("#app"); clearFooter(); hideTabbar(); app.innerHTML = "";
  document.body.classList.add("in-runner");
  let timeLeft = 60, matched = 0, sel = null, timer = null;
  const speedWrap = el(`<div class="runner speed">
    <div class="progress-row"><button class="close-btn" id="quit">${icon('x', 24)}</button>
      <div class="speed-timer" id="stime">0:60</div><div class="speed-score" id="sscore">0</div></div>
    <div class="qtype" style="text-align:center;margin:6px 0 12px">Match them, fast!</div>
    <div class="match" id="sgrid"></div></div>`);
  speedWrap.insertBefore(facetField(), speedWrap.firstChild);   // one field, one volume, everywhere
  app.appendChild(speedWrap);
  const grid = $("#sgrid");
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  $("#quit").addEventListener("click", () => { stop(); renderHome(); });
  function loadBatch() {
    grid.innerHTML = "";
    const batch = shuffle(pool.slice()).slice(0, 5);
    const left = shuffle(batch.map(it => ({ key: it.es, label: it.es })));
    const right = shuffle(batch.map(it => ({ key: it.es, label: it.en })));
    for (let r = 0; r < batch.length; r++) [[left[r], "L"], [right[r], "R"]].forEach(([d, side]) => {
      const tile = el(`<button class="tile" data-key="${encodeURIComponent(d.key)}" data-side="${side}">${d.label}</button>`);
      tile.addEventListener("click", () => tap(tile));
      grid.appendChild(tile);
    });
    grid._left = batch.length;
  }
  function tap(tile) {
    if (tile.classList.contains("gone") || !timer) return;
    if (!sel) { [...grid.children].forEach(c => c.classList.remove("sel")); tile.classList.add("sel"); sel = tile; return; }
    if (sel === tile) { tile.classList.remove("sel"); sel = null; return; }
    if (sel.dataset.key === tile.dataset.key && sel.dataset.side !== tile.dataset.side) {
      [sel, tile].forEach(c => { c.classList.remove("sel"); c.classList.add("gone"); }); sel = null;
      matched++; $("#sscore").textContent = matched; playSound("correct");
      if (--grid._left === 0) loadBatch();
    } else {
      const a = sel, b = tile; [a, b].forEach(c => c.classList.add("bad")); sel = null;
      setTimeout(() => [a, b].forEach(c => c.classList.remove("sel", "bad")), 300);
    }
  }
  function tick() { timeLeft--; $("#stime").textContent = `0:${String(Math.max(0, timeLeft)).padStart(2, "0")}`; if (timeLeft <= 0) { stop(); results(); } }
  function results() {
    app.innerHTML = "";
    app.appendChild(el(`<div class="complete">
      <h2>Speed round</h2>
      <div class="scorebar"><div class="score"><div class="n">${matched}</div><div class="l">pairs matched</div></div></div>
      <div class="reward">Nothing is scored here. These reps keep your phrases sharp.</div>
      <button class="btn accent" id="again">Go again</button><div style="height:10px"></div>
      <button class="btn grey" id="done">Done</button></div>`));
    $("#again").addEventListener("click", startSpeedRound);
    $("#done").addEventListener("click", renderHome);
  }
  loadBatch();
  timer = setInterval(tick, 1000);
}
// §8.3 ambient scenario tint — map a lesson's category to a barely-there background class
function sceneClass(topic) {
  return "scene-" + ({
    "Food & Drink": "food", "Transport": "transit", "Directions": "directions",
    "Lodging": "lodging", "Sights": "sights", "Numbers & Time": "numbers", "Advanced": "advanced"
  }[categoryOf(topic || "")] || "basics");
}
/* A ROW ON ITS OWN LAYER STARTS ON A WHOLE POINT (STAGED opts-whole, Tom's recording 12/14 21-07, measured at 60 a second): the card's two
   buttons sit at rows 1164-1307 while the card slides in and at 1166-1309 from the frame the slide ends, the whole row at once, while every
   other line of the card moves up one. 1164 is a whole point (388); 1166 is the nearest pixel to a half point. His screenshot from before
   the outline shows the same thing from the other side: the buttons drawn at 1167 and cut flat at 1308, the foot of a box placed at the
   whole point. So the row's true place is a part-point (the card's small lines are half a point tall: 15px at 1.5 is 22.5), its layer is
   placed on the whole point, and the two disagree whenever the layer is handed over. The row is nudged (under half a point) so its top
   is a whole point: then both agree. Measured on the device at the time, so it holds whatever the lines above come to. */
function _wholePoint(e) {
  const snap = () => {
    if (!e.isConnected) return;
    e.style.marginTop = "";
    const base = parseFloat(getComputedStyle(e).marginTop) || 0, t = e.getBoundingClientRect().top, d = Math.round(t) - t;
    if (Math.abs(d) > 0.02) e.style.marginTop = (base + d).toFixed(3) + "px";
  };
  snap(); setTimeout(snap, 420); if (document.fonts && document.fonts.ready) document.fonts.ready.then(snap);
}
/* THE POSITIONS READOUT (Test Lab, Tom 12/14: "Why does this shift keep happening in so many places?"). The preview is not an iPhone: it does
   not round a line's height or place a layer the way the phone does, so every one of these faults has been fixed from recordings, one place
   at a time. With the readout on, a session screen lists where the phone itself puts each block (top and height, in points, to a
   thousandth) so the part-points can be read off a screenshot. Nothing is saved; it draws over the lower half and takes no taps. */
function _posOn() { try { return localStorage.getItem("sts_pos_readout") === "1"; } catch (_) { return false; } }
function _posReadout() {
  let box = document.getElementById("pos-readout");
  const qb = document.getElementById("qbody");
  if (!_posOn() || !qb) { if (box) box.remove(); return; }
  if (!box) { box = document.createElement("pre"); box.id = "pos-readout"; box.style.cssText = "position:fixed;left:6px;right:6px;bottom:104px;z-index:9000;margin:0;padding:6px 8px;border-radius:8px;background:rgba(0,0,0,.82);color:#e8e6da;font:10px/13px ui-monospace,Menlo,monospace;pointer-events:none;white-space:pre;overflow:hidden"; document.body.appendChild(box); }
  const f = n => n.toFixed(3), name = e => (e.tagName.toLowerCase() + (e.classList.length ? "." + [...e.classList].slice(0, 2).join(".") : "")).slice(0, 24);
  const vv = window.visualViewport, rows = [];
  const add = (e, d) => { const r = e.getBoundingClientRect(); if (!r.height && !r.width) return; rows.push(("  ".repeat(d) + name(e)).padEnd(28) + f(r.top).padStart(9) + f(r.height).padStart(9) + (Math.abs(r.top - Math.round(r.top)) > 0.02 ? " *" : "")); };
  add(qb, 0);
  [...qb.children].forEach(c => { add(c, 1); if (rows.length < 20) [...c.children].slice(0, 4).forEach(g => add(g, 2)); });
  box.textContent = `${typeof APP_BUILD !== "undefined" ? APP_BUILD : ""} dpr ${window.devicePixelRatio} inner ${window.innerWidth}x${window.innerHeight}` + (vv ? ` vv ${f(vv.height)} top ${f(vv.offsetTop)}` : "") + ` scroll ${f(window.scrollY)}\n` + "block".padEnd(28) + "top".padStart(9) + "height".padStart(9) + "\n" + rows.slice(0, 22).join("\n");
}
document.addEventListener("click", () => { if (_posOn()) setTimeout(_posReadout, 500); }, true);
function renderQuestion() {
  if (_posOn()) { setTimeout(_posReadout, 80); setTimeout(_posReadout, 800); } else { const pr = document.getElementById("pos-readout"); if (pr) pr.remove(); }
  const app = $("#app");
  const q = run.qs[run.idx];
  // progress only moves forward — re-queued misses extend the lesson, never rewind the bar
  const prevPct = run.pct || 0;
  run.pct = Math.max(prevPct, Math.round(run.idx / run.qs.length * 100));
  // §8.2 progress-milestone haptic: a slightly richer notch as the bar passes 25/50/75%
  if ([25, 50, 75].some(m => prevPct < m && run.pct >= m)) haptic("milestone");
  clearFooter();
  hideTabbar();
  document.body.classList.add("in-runner");             // runners wear no topbar (the field is identity)
  // THE SLIDE (Sprint 2 ruling 2): between exercises the runner SHELL holds — the field,
  // the chrome, the progress bar never move — and only the work travels: the outgoing
  // content left via .leaving (40px left + fade), the incoming #qbody enters from the right.
  const scene = sceneClass(run.lesson && run.lesson.topic);
  let wrap = app.querySelector(".runner[data-scene]");
  if (wrap && wrap.dataset.scene === scene) {
    const old = wrap.querySelector("#qbody"); if (old) old.remove();
    window.scrollTo(0, 0);                             // a tall exercise may have scrolled; the new one enters with the shell at rest
    const bar = wrap.querySelector(".pbar > i"); if (bar) bar.style.width = run.pct + "%";
    const sr = wrap.querySelector("#q-sring"); if (sr) sr.innerHTML = "";
    const st = wrap.querySelector("#q-stick"); if (st) st.classList.remove("show");
    wrap.appendChild(el(`<div id="qbody" class="qenter${isStaged("chips-still") ? " qrest" : ""}"></div>`));
  } else {
    app.innerHTML = "";
    wrap = el(`<div class="runner ${scene}"></div>`);    // §8.3 ambient scenario tint
    wrap.dataset.scene = scene;
    wrap.appendChild(facetField());                      // the field: the exercise ground, behind everything
    wrap.appendChild(el(`
      <div class="progress-row">
        <button class="close-btn" id="quit">${icon('x',24)}</button>
        <div class="pbar"><i style="width:${run.pct}%"></i></div>
        <span class="q-sring" id="q-sring"></span>
        <div class="stick" id="q-stick">Stronger</div>
        ${stagingOn() ? `<span class="dev-nav"><button id="dev-back" title="Previous exercise (test mode)">${icon('caret-left', 18)}</button><button id="dev-fwd" title="Next exercise (test mode)">${icon('caret-right', 18)}</button></span>` : ""}
      </div>`));
    wrap.appendChild(el(`<div id="qbody" class="qenter${isStaged("chips-still") ? " qrest" : ""}"></div>`));
    app.appendChild(wrap);
    if (stagingOn()) {                                   // test mode: scrub through the composed session without playing it (Tom 9/12)
      const hop = d => { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (_) {} clearFooter(); run.answered = false;
        if (d > 0) { if (run.idx + 1 < run.qs.length) { run.idx++; run.pct = Math.round(run.idx / run.qs.length * 100); renderQuestion(); } else next(); return; }
        if (run.idx > 0) { run.idx--; run.pct = Math.round(run.idx / run.qs.length * 100); renderQuestion(); } };   // test mode: the bar follows the hop both ways (Tom 9/28)
      wrap.querySelector("#dev-back").addEventListener("click", () => hop(-1));
      wrap.querySelector("#dev-fwd").addEventListener("click", () => hop(1));
      // test mode: tap or drag the bar to land anywhere in the session (Tom 10/6)
      const bar = wrap.querySelector(".pbar"); let scrubbing = false;
      const jumpTo = x => { const r = bar.getBoundingClientRect(); const i = Math.max(0, Math.min(run.qs.length - 1, Math.floor((x - r.left) / r.width * run.qs.length)));
        if (i === run.idx) return; try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (_) {} clearFooter(); run.answered = false; run.idx = i; run.pct = Math.round(i / run.qs.length * 100); renderQuestion(); };
      bar.classList.add("scrub"); bar.style.touchAction = "none";
      const thumb = el(`<span class="scrub-thumb" aria-hidden="true"></span>`); bar.appendChild(thumb);   // a handle under the finger while scrubbing (Tom 10/8)
      const place = x => { const r = bar.getBoundingClientRect(); thumb.style.left = Math.max(0, Math.min(r.width, x - r.left)) + "px"; };
      bar.addEventListener("pointerdown", e => { scrubbing = true; bar.setPointerCapture(e.pointerId); bar.classList.add("scrubbing"); place(e.clientX); jumpTo(e.clientX); });
      bar.addEventListener("pointermove", e => { if (scrubbing) { place(e.clientX); jumpTo(e.clientX); } });
      ["pointerup", "pointercancel"].forEach(ev => bar.addEventListener(ev, () => { scrubbing = false; bar.classList.remove("scrubbing"); }));
    }
    // listeners live on the persistent shell — bound once per runner, not per question
    ["pointerdown", "click"].forEach(ev => wrap.addEventListener(ev, e => {
      if (Date.now() < run.guardT) { e.stopPropagation(); e.preventDefault(); }
    }, true));
    // §8.2 card-press haptic — one delegated listener covers every interactive card in the runner
    wrap.addEventListener("pointerdown", e => { if (e.target.closest(".choice,.word,.tile")) haptic("press"); });
    wrap.querySelector("#quit").addEventListener("click", sessionSheet);
  }
  // THE BATCH PREVIEW SAYS WHERE A LINE LIVES (Tom 11/20): a Test Lab batch plays lines from more than one session back to back (the Table's
  // batch carried one Help reply), so each beat is labelled with its session. Lab runs only; a learner never sees it.
  { const old = wrap.querySelector("#lab-from"); if (old) old.remove();
    // It hangs just under the progress bar, out of the flow (Tom 11/23: in the flow it pushed nothing down and sat on the exercise's first line,
    // which is anchored to the screen, not to what is above it). Placed from the bar's own box, so it follows the bar on any phone.
    if (run.lab && q && q.labFrom) { const tag = el(`<div id="lab-from" class="lab-from"></div>`); tag.textContent = "From " + q.labFrom; wrap.appendChild(tag);
      const bar = wrap.querySelector(".pbar"), b = bar && bar.getBoundingClientRect(), w = wrap.getBoundingClientRect();
      if (b && b.width) { tag.style.top = Math.round(b.bottom - w.top + 13) + "px";   /* 13: clear of the ring and the close button, whose boxes hang lower than the bar */ tag.style.left = Math.round(b.left - w.left + b.width / 2) + "px"; } } }
  // tap guard (backlog 7/26-3): a fast Continue tap was landing on the NEXT exercise's
  // options — a fresh question swallows input for its first 300ms [tune], capture-phase
  run.guardT = Date.now() + 300;
  // the listening escape holds for the WHOLE session: already-composed ear beats swap to
  // their visual siblings here (compose-time types are fixed since the ladder; the escape
  // must bite at render - Tom's catch, 2026-08-02)
  if (run.soundOff && q.item && EAR_SIBLINGS[q.type]) {
    const sib = [EAR_SIBLINGS[q.type], "word_fill", "phrase_fill"].find(m => _modeFeasible(m, q.item));
    if (sib) { if (!q._earType) q._earType = q.type; q.type = sib; }   // remembered, so sound back on restores it
  }
  run.answered = false;
  run.slotT0 = Date.now();                              // per-slot timing telemetry (2026-07-22)
  run.t0 = run.t0 || Date.now();                        // the session's own clock (the stats record, chat 11/2)
  run.slotPlays = 0;                                    // replays asked for before the answer (chat 11/5: first-hear counts for more, later; counted now, silently)
  // strength ring only when exactly one item is on stage (§3.7); multi-item boards
  // (pairs, match) use a collective whisper instead
  const sring = document.getElementById("q-sring");
  if (sring) sring.style.display = q.item ? "" : "none";
  const qs = q.item && state.learn ? state.learn[itemId(q.item)] : null;
  _setQStrength(qs ? Math.round(itemStrength(qs)) : 0, false);
  // make the mistake re-queue visible: label a phrase you missed coming back around
  if (q.requeued) $("#qbody").appendChild(el(`<div class="retry-chip">${icon('arrows-clockwise', 15)} Second chance, you missed this one</div>`));
  // THE ENCORE resolves its production form at RENDER time (ruling 7 + miss ruling c+):
  // a missed summit serves SCAFFOLDED - the encore catches what the summit drops; everyone
  // else takes the ladder's production pick. Post-arc: normal grading, rung-downs apply.
  if (q.type === "encore" && q.lapForm) {                            // ruling 6 (staged): the lap's form is the chapter's
    q.type = q.lapForm === "scaffolded" ? scaffoldedFormFor(q.item) : "type_translation";
  } else if (q.type === "encore") {
    const missedSummit = run.summitMissed && run.summitMissed.has(itemId(q.item));
    q.type = missedSummit
      ? (["build", "word_fill", "phrase_fill"].find(m => _modeFeasible(m, q.item)) || "mc_es2en")
      : chooseType(q.item, { prefer: "production" });
  }
  if (q.encoreFirst) $("#qbody").appendChild(el(`<div class="retry-chip lap-chip">The lap: today's phrases, once each, fast.</div>`));
  // THE SCENES: a beat's framing stanza rides any exercise (stanza form: one line per
  // sentence, air between - scene law) and an optional narrative sub replaces nothing
  if (q.stanza && q.stanza.length) {
    const st = el(`<div class="scene-line"></div>`);
    q.stanza.forEach(l => st.appendChild(el(`<span class="sl">${l}</span>`)));
    document.getElementById("qbody").appendChild(st);
  }
  ({ present: renderPresent, build: renderBuild, mc_es2en: renderMC,
     grasp: renderGrasp, variation: renderVariation,
     machine_drill: renderMachineDrill, exchange: renderExchange, weld: renderWeld, stretch: renderWeld,
     type_translation: renderType, listen_type: renderListen, fill_blank: renderFill, speak_it: renderSpeak,
     listen_choice: renderListenChoice, reply_listen: renderReply, reply_hear: renderReplyHear, hear_pick: renderReplyHear,
     pairs: renderPairs, close: renderClose, close_swap: renderClose,
     word_fill: renderWordFill, phrase_fill: renderPhraseFill,
     sound_choice: renderSoundChoice, audio_cloze: renderAudioCloze, ear_build: renderEarBuild,
     scene_door: renderSceneDoor, scene_close: renderSceneClose, scene_hear: renderSceneHear, scene_sign: renderSceneSign, context_choice: renderContextChoice,
     num_set: renderNumSet, num_pad: renderNumPad, num_run: renderNumRun, num_entry: renderNumEntry,
     ask_which: renderAskWhich, key_sound: renderKeySound, sound_wall: renderSoundWall, say_it: renderSayIt, odd_one: renderOddOne, sounds_end: renderSoundsEnd, sign_act: renderSignAct, sign_which: renderSignWhich, sign_table: renderSignTable, days_set: renderDaysSet, sign_wall: renderSignWall, days_order: renderDaysOrder,
     circuit_door: renderCircuitDoor, circuit_close: renderCircuitClose,
     reply: renderReplyChat }[q.type])(q);
  setTimeout(() => soundBackOnWhisper(q), 0);   // sound off on an ear rung: the way back sits where the escape sat (Tom 10/26)
}

/* ----- intro flow: new phrases one at a time over a regional photo, then a recap page ----- */
// pick a scenario photo from the active region for the lesson being introduced
function introPhoto(lesson) {
  const t = ((lesson && lesson.topic || "") + " " + (lesson && lesson.title || "")).toLowerCase();
  const pick =
    /coffee|caf|pastr|bakery|breakfast/.test(t) ? "cafe" :
    /market|shop|bargain/.test(t) ? "market" :
    /taxi|transport|airport|plane|metro|bus|ferry|direction|way|around/.test(t) ? "transport" :
    /sight|ruin|landmark|museum/.test(t) ? "sights" :
    /hotel|check|airbnb|room|towel|lodg/.test(t) ? "default" :
    /number|money|peso|time|pay/.test(t) ? "market" :
    /food|order|taco|eat|diet|allerg|bar|mezcal|table/.test(t) ? "food" :
    "cafe";                                   // greetings / small talk / rescue → a warm café
  // Spain photos we actually have (img/es/, CC0 placeholders); other categories fall back to the
  // img/mx set until Spain versions are chosen. Add a name to ES_PHOTOS when its img/es/<name>.jpg lands.
  const region = (state.active === "spain" && ES_PHOTOS.has(pick)) ? "es" : "mx";
  return `./img/${region}/${pick}.jpg`;
}
const ES_PHOTOS = new Set(["cafe", "market", "default"]);
/* renderIntro (the old photo intro flow) DELETED 2026-07-21 — unreachable since the
   micro-batch weave replaced it (~51 lines). introPhoto() lives on for the primer. */

/* ----- presentation card (single-phrase re-teach after a miss — teach, never grade) ----- */
// §4c.1 v2.1 dismissal check targets the NEW material — the new chunk for chunked phrases, else the item.
// Distractor is an auto-picked plausible near-meaning (content pass will author better ones).
function _itemDistractor(item) {
  if (run.lesson && run.lesson.asks) { const sib = run.lesson.items.filter(x => x !== item); if (sib.length) return sample(sib, 1)[0].en; }   // an ask's wrong option is another ask
  const m = mcOptions(item, true, run.lesson && run.lesson.items);
  return m.options.find(o => norm(o) !== norm(m.answer)) || null;
}
function _glossDistractor(correctEn) {
  const wc = s => s.trim().split(/\s+/).length, tgt = wc(correctEn);
  const pool = [];
  (ALL_ITEMS || []).forEach(it => { if (Array.isArray(it.chunks)) it.chunks.forEach(c => { if (c[1]) pool.push(c[1]); }); });
  const uniq = [...new Set(pool)].filter(g => norm(g) !== norm(correctEn));
  const near = uniq.filter(g => Math.abs(wc(g) - tgt) <= 1);
  const pick = near.length ? near : uniq;
  return pick.length ? sample(pick, 1)[0] : null;
}
/* THE CARD'S WRONG OPTION HAS THE SAME SHAPE (Tom 10/28: "this" against "Chicken or pasta?" was wildly different): the other meaning is
   another item's English of the same kind: a word against a word, a frame with a slot against a frame with a slot, a question against a
   question, within a word of the same length. The session's own items first, then the whole pack; an ask's wrong option stays another ask. */
function _shapedDistractor(item) {
  const en = item.en || ""; const wc = t => t.trim().split(/\s+/).length;
  const shape = t => ({ w: wc(t), slot: /___/.test(t), q: /\?\s*$/.test(t) });
  const tgt = shape(en);
  const fits = t => { if (!t || norm(t) === norm(en)) return false; const sh = shape(t); if (sh.slot !== tgt.slot || sh.q !== tgt.q) return false; if (tgt.slot) return true; return tgt.w <= 2 ? sh.w <= 2 : Math.abs(sh.w - tgt.w) <= 1; };   // a frame with a slot: any other frame with a slot of the same kind
  const own = ((run.lesson && run.lesson.items) || []).filter(x => x !== item && !x.card).map(x => x.en).filter(fits);
  if (own.length) return sample(own, 1)[0];
  const all = (ALL_ITEMS || []).filter(x => x !== item && !x.card).map(x => x.en).filter(fits);   // the asks included: a frame with a slot wants another frame with a slot
  return all.length ? sample(all, 1)[0] : null;
}
/* ONE FIXED, RELATED OPTION (Tom 11/23, STAGED "card-pair": "another" against "Wednesday" took him out of it, and the pair changed every time).
   The card's wrong meaning is now the same one each time, and near the right one: (1) the pack's own word for it (`wrong`), where the card has
   no relative in its session; (2) else the next item in its own session of the same kind (a card beside a card, a word beside a word) and the
   same shape, never one that all but repeats the right answer ("Will you charge me, please?" against "Will you charge me?"); (3) else the old
   pick. In a Test Lab batch the card's own session is used, so the preview shows what the session shows. Of 118 cards, 16 had no relative
   and drew from the whole course; those carry `wrong` (Code's drafts, with chat). */
function _homeLesson(item) {
  if (run && run.lesson && !run.lab) return run.lesson;
  for (const st of (DECK ? DECK.stages : [])) for (const l of st.lessons) if ((l.items || []).includes(item)) return l;
  return run && run.lesson;
}
function _pairedDistractor(item) {
  if (item.wrong) return item.wrong;
  const l = _homeLesson(item), items = (l && l.items) || [], en = item.en || "";
  const wc = t => t.trim().split(/\s+/).length, shape = t => ({ w: wc(t), slot: /___/.test(t), q: /\?\s*$/.test(t) }), tgt = shape(en);
  const plain = t => norm(t).replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim(), pe = plain(en);
  const twin = t => { const p = plain(t); return !p || p === pe || p.includes(pe) || pe.includes(p); };
  const fits = t => { if (!t || twin(t)) return false; const sh = shape(t); if (sh.slot !== tgt.slot || sh.q !== tgt.q) return false; if (tgt.slot) return true; return tgt.w <= 2 ? sh.w <= 2 : Math.abs(sh.w - tgt.w) <= 1; };
  // the session's order, nearest first: the one after it, the one before, two after, two before... The same neighbour every time, and the
  // closest in the list (Buenas tardes against Buenos días, not against Por favor four rows on).
  const i = items.indexOf(item), after = [];
  if (i < 0) after.push(...items); else for (let d = 1; d < items.length; d++) { if (items[i + d]) after.push(items[i + d]); if (items[i - d]) after.push(items[i - d]); }
  const kin = after.filter(x => !!x.card === !!item.card), rest = after.filter(x => !!x.card !== !!item.card);
  const hit = kin.concat(rest).map(x => x.en).find(fits);
  if (hit) return hit;
  if (l && l.asks) { const sib = kin.map(x => x.en).find(t => t && !twin(t)); if (sib) return sib; }   // an ask's wrong option stays another ask, whatever its shape
  return null;
}
function _presentCheck(item, chunked) {
  const nc = chunked ? (item.chunks.find(c => c[2] === "new") || null) : null;
  if (!nc && isStaged("card-pair")) { const d = _pairedDistractor(item); if (d) return { es: null, correct: item.en, distract: d }; }
  if (nc) return { es: nc[0], correct: nc[1], distract: _glossDistractor(nc[1]) || _itemDistractor(item) };
  if (run.lesson && run.lesson.asks) return { es: null, correct: item.en, distract: _itemDistractor(item) };   // an ask against another ask
  return { es: null, correct: item.en, distract: _shapedDistractor(item) || _itemDistractor(item) };
}
// WORD, PHRASE, OR SIGN (Tom 10/3, amended 11/6): the Spanish decides. One content word of Spanish is a word, whatever the English gloss
// needs to say (cortado is a word; papel is a word even glossed toilet paper); more is a phrase (con leche, para llevar, ¿Algo más?).
// Articles do not count. A plated session's cards are signs. Read by the intro card's label and by Learn's cards sheet.
function cardKind(item, lesson) {
  if (platesOn(lesson)) return "Sign";
  const n = (item.es || "").replace(/[¿?¡!.,]/g, "").trim().split(/\s+/).filter(w => w && !/^(el|la|los|las|un|una|unos|unas)$/i.test(w)).length;
  return n <= 1 ? "Word" : "Phrase";
}
function renderPresent(q) {
  const item = q.item;
  const body = $("#qbody");
  const chunked = Array.isArray(item.chunks) && item.chunks.length;
  const short = item.es.trim().split(/\s+/).length < 3 || !!(run.lesson && run.lesson.wordsSession && item.contextEs) || !!(item.card && item.contextEs);   // a word session's card always shows its context ("¿Qué le pongo?" is three words); a place frame's card too
  // Attention semantics (decisions 2026-07-15, per design/presentation-card.html): GOLD + a NEW tag mark
  // the one new piece; everything already-known is unmarked (green "known" outline retired app-wide). The
  // new piece is content-flagged (chunks[i][2] === "new"). Tap any pill → meaning popover + chunk audio.
  // no "New phrase" label on a re-teach — the "Second chance" chip already frames it
  if (!q.requeued) {
    const newCount = chunked ? item.chunks.filter(c => c[2] === "new").length : 0;
    const oneWord = cardKind(item, run.lesson) === "Word";   // Chunked cards are phrases by build.
    const label = platesOn(run.lesson) ? "NEW SIGN" : short && !chunked && oneWord ? "NEW WORD"
      : "NEW PHRASE" + (newCount === 1 ? " · ONE NEW PIECE" : "");
    body.appendChild(el(`<div class="present-label">${label}</div>`));
  }
  let card, pop = null;
  if (chunked) {
    const pills = item.chunks.map((c, i) =>
      `<button class="chunk-pill ${c[2] === "new" ? "new" : ""}" data-i="${i}">${c[0]}${c[2] === "new" ? `<span class="cp-tag">NEW</span>` : ""}</button>`).join("");
    card = el(`<div class="present-card chunked">
        <div class="chunk-row">${pills}</div>
        <div class="present-en">${item.en}</div>
        <div class="present-pop" id="present-pop"></div>
      </div>`);
    pop = card.querySelector("#present-pop"); let hideT;
    card.querySelectorAll(".chunk-pill").forEach(p => p.addEventListener("click", e => {
      e.stopPropagation(); clearTimeout(hideT);
      const i = +p.dataset.i;
      pop.textContent = item.chunks[i][1]; pop.classList.add("show");
      const s = card.getBoundingClientRect(), r = p.getBoundingClientRect();
      pop.style.left = Math.max(8, r.left - s.left) + "px"; pop.style.top = (r.top - s.top - 38) + "px";
      speak(item.chunks[i][0]);
      p.classList.add("playing"); clearTimeout(p._t); p._t = setTimeout(() => p.classList.remove("playing"), 1200);
      hideT = setTimeout(() => pop.classList.remove("show"), 1800);
    }));
    document.addEventListener("click", () => pop && pop.classList.remove("show"));
  } else {
    const ctx = short && item.contextEs
      ? `<div class="present-ctx"><span class="es" data-es="${item.contextEs.replace(/"/g, "&quot;")}">${item.contextEs}</span>${item.contextEn ? ` <span class="ctx-en">(${item.contextEn})</span>` : ""}</div>`
      : "";
    const plated = platesOn(run.lesson);
    card = plated ? el(`<div class="present-card sign-card">
      <div class="plate-stage">${plateHtml(item.es)}</div>
      <div class="present-en">${item.en}</div>
      ${item.place ? `<div class="plate-place">${item.place}</div>` : ""}
    </div>`) : el(`<div class="present-card">
      <div class="present-es">${item.es}</div>
      <div class="present-en">${item.en}</div>
      ${ctx}
      ${item.note ? `<div class="cue-label note-label">Good to know</div><div class="present-note">${item.note}</div>` : ""}
      ${item.anchor ? `<div class="present-anchor"><span class="lead">Think:</span> ${item.anchor}</div>` : ""}
    </div>`);
    const ctxEs = card.querySelector(".present-ctx .es");
    if (ctxEs) ctxEs.addEventListener("click", () => {
      speak(ctxEs.dataset.es);
      ctxEs.classList.add("playing"); clearTimeout(ctxEs._t); ctxEs._t = setTimeout(() => ctxEs.classList.remove("playing"), 1200);
    });
  }
  body.appendChild(card);
  // an introduction is never a test (Tom 10/4): the card shows its words at once in every session, the hear sessions too; the line plays
  // on arrival and the ear work lives in the rungs. (The listen-first wait of 9/26 read as a loading bug twice and is retired.)
  // audio row: 44px speaker + inline hint, matching the artifact's AudioControl composition
  const replay = audioControl(() => speak(item.es));
  const hint = platesOn(run.lesson) ? "Tap to hear it said" : chunked ? "Tap any part to hear it alone" : "Tap the sentence to hear it in context";
  const audioRow = el(`<div class="present-audio"></div>`);
  audioRow.appendChild(replay);
  audioRow.appendChild(el(`<span class="audio-hint">${hint}</span>`));
  body.appendChild(audioRow);
  // the chunked card's "Think:" anchor sits below the audio row (its meta block); plain card carries it inline
  if (chunked && item.anchor) body.appendChild(el(`<div class="present-anchor"><span class="lead">Think:</span> ${item.anchor}</div>`));
  setTimeout(() => replay._fire(), 250);
  // §4c.1 v2.1 active dismissal: a two-soft-option meaning check on the NEW material replaces "Got it".
  // Ungraded — correct → green + auto-advance; wrong → gold-ring the correct option (card can't be failed).
  run.exposed = run.exposed || new Set();
  const advance = () => {
    const id = itemId(item);
    if (!item.card && !run.exposed.has(id)) { run.exposed.add(id); recordExposure(id); }   // idempotent — Back can't inflate exposures; a place frame's card is not an item for review
    next();
  };
  const check = _presentCheck(item, chunked);
  let distract = check.distract;
  if (!distract || norm(distract) === norm(check.correct)) distract = "not sure";
  const prompt = check.es ? `<span class="q">${check.es}</span> means:` : "Tap the meaning";
  body.appendChild(el(`<div class="microrep">${prompt}</div>`));
  const two = shuffle([{ t: check.correct, ok: 1 }, { t: distract, ok: 0 }]);
  const opts = el(`<div class="opts">${two.map(o => `<button class="opt" data-ok="${o.ok}">${o.t}</button>`).join("")}</div>`);
  let odone = false;
  opts.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
    // Sprint 2 ruling 1: the exit is the learner's tap, HERE TOO — the 650ms auto-advance
    // was the app's last timer-paced exit (the present card predates the Pacing Rule)
    if (b.dataset.ok === "1") {
      if (odone) return; odone = true; playSound("correct"); haptic("correct"); b.classList.add("got");
      const f = footer(`<button class="btn" id="pcont">Continue</button>`);
      f.querySelector("#pcont").addEventListener("click", () => slideOut(advance));   // the present card leaves on the slide too
    }
    else { haptic("press"); b.classList.add("dim"); opts.querySelectorAll(".opt").forEach(o => { if (o.dataset.ok === "1") o.classList.add("hinted"); }); }
  }));
  body.appendChild(opts);
  if (isStaged("opts-whole")) _wholePoint(opts);   // the row is a layer of its own: it starts on a whole point (12/14)
  // §feedback #1: Back — step back to the previous present card (never rewind into a graded question)
  const canBack = run.idx > 0 && run.qs[run.idx - 1] && run.qs[run.idx - 1].type === "present";
  if (canBack) {
    const f = footer(`<button class="btn grey" id="pback">${icon('caret-left', 18)} Back</button>`);
    f.querySelector("#pback").addEventListener("click", () => { run.idx--; renderQuestion(); });
  } else clearFooter();
}
function footer(html) {
  const old = $("#footer"); if (old) old.remove();
  const f = el(`<div class="footer" id="footer">${html}</div>`);
  document.body.appendChild(f);
  return f;
}
function clearFooter() { const f = $("#footer"); if (f) f.remove(); }

/* distractors must be the same KIND as the answer. §4b.4 distractor ladder: prefer siblings that
   share a CATEGORY (tags) — other numbers for a number, other dishes for a dish — tightened by
   length "shape" so a one-word answer never sits beside full sentences. Falls back to shape-only
   (legacy behaviour) so untagged packs, or answers with no same-tag siblings, never regress. */
function mcOptions(item, es2en, siblings) {
  const answer = es2en ? item.en : item.es;
  const val = x => es2en ? x.en : x.es;
  const wc = s => s.trim().split(/\s+/).length;
  const shape = n => n <= 1 ? 0 : n <= 3 ? 1 : 2;      // word / short phrase / sentence
  const tb = shape(wc(answer));
  const tags = item.tags || [];
  const sameTag = x => tags.length && (x.tags || []).some(t => tags.includes(t));
  const sameShape = x => shape(wc(val(x))) === tb;
  const sibs = (siblings && siblings.length ? siblings : []);
  const all = ALL_ITEMS || [];
  if (isStaged("chapter-flow")) {
    // SHAPE OUTRANKS TOPIC (Tom 9/20: "card" sat beside "Excuse me, I think there's a mistake on the bill"). The rungs are taken
    // IN ORDER, best first, never sampled across: a word is only ever compared with words until every word in the pack is used up.
    const short = n => n <= 3 ? 0 : 1;                                // a word and a two- or three-word phrase are one class ("card" beside "the check"); a sentence is another
    const tbs = short(wc(answer)), sameShape = x => short(wc(val(x))) === tbs;
    const picked = [];
    const other = x => es2en ? x.es : x.en, otherAns = es2en ? item.es : item.en;   // the side not shown: two words that mean the same never share a pick (Tom 11/5: servicios and aseos)
    const take = arr => { for (const x of shuffle(arr)) { const v = val(x); if (picked.length < 2 && v !== answer && !picked.includes(v) && norm(other(x) || "") !== norm(otherAns || "")) picked.push(v); } };
    [sibs.filter(x => sameTag(x) && sameShape(x)), sibs.filter(sameShape), all.filter(x => sameTag(x) && sameShape(x)), all.filter(sameShape),
     all.filter(sameTag), sibs, all].forEach(tier => { if (picked.length < 2) take(tier); });
    return { answer, options: shuffle([answer, ...picked]) };
  }
  const cand = [];
  const add = arr => { for (const x of arr) if (val(x) !== answer && !cand.includes(x)) cand.push(x); };
  add(sibs.filter(x => sameTag(x) && sameShape(x)));                 // same lesson · same category · same shape
  if (cand.length < 3) add(all.filter(x => sameTag(x) && sameShape(x)));  // any lesson · same category · same shape
  if (cand.length < 3) add(all.filter(sameTag));                    // any lesson · same category · any shape
  if (cand.length < 3) add(sibs.filter(sameShape));                 // same lesson · same shape (legacy)
  if (cand.length < 3) add(all.filter(sameShape));                  // any lesson · same shape (legacy)
  if (cand.length < 3) add(sibs);                                   // same lesson · any shape
  if (cand.length < 3) add(all);                                    // last resort
  const distract = [...new Set(sample(cand, 8).map(val))].filter(v => v !== answer).slice(0, 2);   // 3 options total (Sprint 2 ruling 4: the 4th bought scan-reading, not recognition)
  return { answer, options: shuffle([answer, ...distract]) };
}

/* ----- multiple choice ----- */
// §4b.3 variant presentation: once an item is familiar (exposures ≥ 3), ~1 in 4 recognition/listening
// reps surface a natural `variant` instead of the canonical string — locals won't use our exact words.
// Never in the first 3 exposures (canonical form stabilizes first). Grading already accepts variants.
function presentEs(item) {
  const vs = chosenVariants(item);                                 // the chosen agreement only (2026-09-06)
  if (vs.length && exposuresOf(item) >= 3 && Math.random() < 0.25) return { text: pick(vs), variant: true };
  return { text: item.es, variant: false };
}
// §4c.5 effort framing: one-time line the first time a learner hits a cold-production exercise.
function coldEffortNote(body) {
  if (state.effortColdShown) return;
  state.effortColdShown = true; save();
  body.appendChild(el(`<div class="effort-line">${icon('pencil', 16)} Typing it cold is what makes it stick.</div>`));
}
// meaning-pick only (§7.0, 2026-07-20): the shown/heard phrase is es, the options are ENGLISH.
// The en→es direction (es-phrase options) was phrase-MC and is retired.
/* ===== Sound-off escape (listening family, 2026-07-25) =====
   Escapes are whispers in the exit zone; persistence is system. Tap = this rep swaps
   to its visual sibling AND the session flips sound-off (chooseType keeps swapping the
   remaining ear members via EAR_SIBLINGS + _audioOff); the reset lives in the session
   sheet. OS-mute detection is Capacitor-only and stays dormant on the web PWA. */
function listenEscape(f, q, opts) {
  const w = el(`<button class="whisper-escape">I can't listen right now</button>`);
  f.insertBefore(w, f.firstChild);
  w.addEventListener("click", () => {
    if (run.answered) return;
    run.soundOff = true;
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (_) {}
    if (!(opts && opts.keep)) { if (!q._earType) q._earType = q.type; q.type = (typeof EAR_SIBLINGS !== "undefined" && EAR_SIBLINGS[q.type]) || "mc_es2en"; }   // keep: the renderer has its own sound-off form
    const body = $("#qbody");
    body.innerHTML = "";
    const numbers = !!(run.lesson && run.lesson.numbers);           // numbers are an ear skill: the escape says so (chat's door line, Tom 9/22)
    const ear = earOn() && isEarLesson(run.lesson);                 // an ear session's escape offers the way back (Tom 9/26); copy is Code's draft for chat
    body.appendChild(el(`<div class="swapnote">
      <span class="big">${numbers ? "Numbers are an ear skill." : ear ? "This one is built for your ears." : "Switched to reading and typing"}</span>
      <span>${ear ? "Keep going without sound, or come back to it when you can listen. It will be waiting on Home." : numbers ? "This one is better with sound on. Sound stays off for this session; turn it back on any time from the line under the exercise." : "Sound stays off for this session. Turn it back on any time from the line under the exercise."}</span></div>`));
    if (ear) {
      const cf = footer(`<button class="btn" id="swapcont">Keep going without sound</button><button class="btn grey" id="swappark">Come back when I can listen</button>`);
      cf.querySelector("#swapcont").addEventListener("click", () => renderQuestion());
      cf.querySelector("#swappark").addEventListener("click", () => { parkEarSession(); leaveSession(); });
    } else {
      const cf = footer(`<button class="btn" id="swapcont">Continue</button>`);
      cf.querySelector("#swapcont").addEventListener("click", () => renderQuestion());
    }
  });
}
/* THE WAY BACK (Tom 10/26): with sound off, the escape's slot offers "Turn sound back on" on every ear rung; a tap restores the rung's
   ear form (the type or build it had before the swap) and re-renders it, escape and all. The session menu's button does the same. */
function _earRung(q) { return !!(q && (q.heard || q.listenBuild || q._ear || q._earType || (typeof EAR_SIBLINGS !== "undefined" && EAR_SIBLINGS[q.type]) || /^(reply_hear|hear_pick|listen_choice|reply_listen|scene_hear|num_)/.test(q.type || ""))); }
function soundBackOn(q) {
  run.soundOff = false;
  const cur = q || run.qs[run.idx];
  if (cur && cur._ear) { Object.assign(cur, cur._ear); delete cur._ear; }
  if (cur && cur._earType) { cur.type = cur._earType; delete cur._earType; }
  if (!run.answered) renderQuestion();
}
function soundBackOnWhisper(q) {
  if (!run || !run.soundOff || run.answered || !_earRung(q)) return;
  const f = $("#footer") || footer(``);
  if (f.querySelector(".whisper-escape")) return;
  const w = el(`<button class="whisper-escape">Turn sound back on</button>`);
  f.insertBefore(w, f.firstChild);
  w.addEventListener("click", () => { if (run.answered) return; soundBackOn(q); });
}
/* parking an ear session (Tom 9/26): leaving one before it is done saves it; the tile offers it first next new day */
function parkEarSession() { if (!run || !run.lesson || lessonDone(run.lesson.id)) return; state.parkedEar = { id: run.lesson.id, day: dayKey() }; save(); }
/* THE REPLY DOES NOT OUTLIVE ITS SESSION (reply-stays, SHIPPED v739; Tom 12/19: "good between the initial exercises until the end where it sends
   back to the test lab and the they response can be still speaking"). Between two screens the next screen's own voice cuts the reply; at
   the end of a session, or on leaving one, there is no next screen, so the reply went on over whatever came after. Under the switch the
   voice is stopped when a session ends or is left. */
function _hushAtEnd() { if (!isStaged("reply-stays")) return; try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (_) {} }
function leaveSession() { _hushAtEnd(); clearFooter(); if (run && run.lab) { run = null; if (typeof showTabbar === "function") showTabbar("profile"); return renderProfile(); } (isStaged("learn-peek") && window._lessonFrom === "learn") ? renderLearn() : renderHome(); }
/* THE BATCH PREVIEW (Tom 11/17, Test Lab): one trip-notes batch played by itself, so a batch is reviewed in succession and not hunted for
   in situ. Only what the batch added or changed, in the pack's order: a new card as its card; a new sentence built once, then each of its
   replies heard once; a changed sentence built once (its new note rides the build), then each reply the batch added heard once; a new word as
   its card and one rung. Nothing is recorded (run.lab: no answers, no exposures, no heard marks, no session, no stats). The batch's switch
   must be on (or shipped) for its items to be in the deck. */
function startBatchPreview(key) {
  if (!isStaged(key)) { toast("Turn staging on to play this batch."); return; }   // a batch still on its switch is not in the deck with staging off
  const raw = [];   // the pack's own sessions that carry this batch's marks
  const walk = o => { if (!o || typeof o !== "object") return; if (Array.isArray(o)) return o.forEach(walk); if (typeof o.id === "string" && Array.isArray(o.items) && o.items.some(d => d && (d.staged === key || (d.swap && d.swap.staged === key)))) raw.push(o); Object.values(o).forEach(walk); };
  walk((typeof CONTENT !== "undefined" && CONTENT[state.active || "spain"]) || {});
  const deckLessons = (DECK ? DECK.stages : []).flatMap(st => st.lessons);
  const qs = [];
  raw.forEach(w => {
    const ls = deckLessons.filter(x => x.id === w.id || x.id.startsWith(w.id + "-")); if (!ls.length) return;   // a session may be split into parts
    // a deck item is matched by the pack item's identity: its id when the pack gives one, else its phrase; an item rewritten for the learner's
    // adjective answer (forms) no longer shares the pack's phrase, so it is matched by its mark and its seat among the batch's items of that session
    // a deck item is matched to the pack item by its `tid` when the batch gives one (a template filled per allergen, or an item rewritten for the
    // learner's adjective answer, no longer shares the pack's phrase; one template may be several deck items), else by its phrase
    const finds = d => { const out = []; ls.forEach(l => (l.items || []).forEach(it => { if (!!it.card !== !!d.card) return; if (d.tid ? it.tid === d.tid : it.es === d.es) out.push({ l, it }); })); return out; };
    w.items.forEach(d => {
      const isNew = d.staged === key, changed = d.swap && d.swap.staged === key; if (!isNew && !changed) return;
      finds(d).forEach(({ l, it }) => {   // none: not in this learner's deck (profile-keyed: the Test Lab's dietary pretend shows the rest)
        const pool = (l.items || []).filter(x => !x.card), place = l.place || "";
        const add = q => { if (q) q.labFrom = l.title; qs.push(q); };   // each beat says which session it is from (Tom 11/20: a batch may touch more than one)
        const hear = (it, r) => ({ type: "reply_hear", item: it, es: r[0], en: r[1], set: { ask: it.es, line: it.es, place, replies: it.replies.map(x => x[0]) }, options: it.replies.map(x => x[1]), arc: true });
        if (it.card || !l.sentences) { add({ type: "present", item: it, arc: true }); if (!it.card && !l.sentences) { if (l.asks) { if (isNew && it.contextEs) add(_askBuild(it, pool)); } else if (typeof kitRungFor === "function") add(kitRungFor(l, it, pool, 0)); } return; }   // an ask plays in the asks' own shape (its sentence built), never the word rung's fallback, which showed the slot as a tile (Tom 11/24); a changed note alone is the card alone
        add(_sentenceBuild(it, pool));
        const before = new Set(((d.replies2 || d.replies) || []).map(r => r[0]));
        (it.replies || []).filter(r => isNew || !before.has(r[0])).forEach(r => add(hear(it, r)));
      });
    });
  });
  if (!qs.length) { toast("Nothing to play: turn the batch's switch on first."); return; }
  run = { lesson: { id: "__lab_batch__", topic: "Review", items: [] }, qs, idx: 0, wrong: 0, restored: 0, answered: false, reasks: {}, pct: 0, review: true, lab: true, missed: new Map(), daylight: fieldDaylight(), soundOff: false };
  renderQuestion();
}
/* THE BUILD PREVIEW (Tom 12/14, of the Test Lab's Open Review button: "can the open review button just take me to a relevant exercise
   instead of just choose which review"): four place sentences to build, straight in, for looking at how the tiles become the sentence and
   how the English line arrives. A lab run: nothing is recorded, the X and the end both go back to the Test Lab. Sentences already met come
   first. listen: every one is a listen-and-build (the only build whose English line arrives after the answer); otherwise they alternate
   with the plain build. With sound off a listen-and-build turns into the plain build by itself, as in a session. */
function startBuildPreview(listen) {
  const sent = (ALL_ITEMS || []).filter(x => x.sentence && x.hint);
  if (!sent.length) { toast("No sentences in this deck to build."); return; }
  const met = sent.filter(x => exposuresOf(x) >= 1);
  const from = sample(met.length >= 4 ? met : sent, Math.min(4, sent.length));
  const qs = from.map((it, i) => {
    const pool = sent.filter(x => x.place === it.place);
    const b = Object.assign(_sentenceBuild(it, pool.length > 1 ? pool : sent), { place: it.place, resNote: null });
    return (listen || i % 2 === 0) ? Object.assign(b, { heard: it.es, listenBuild: true, cueRole: "Listen, then build it", cueMeaning: "", hint: null, noEn: false, noAudio: true }) : b;
  });
  run = { lesson: { id: "__lab_look__", topic: "Review", items: [] }, qs, idx: 0, wrong: 0, restored: 0, answered: false, reasks: {}, pct: 0, review: true, lab: true, labEnd: "That is the four. Nothing was recorded.", missed: new Map(), daylight: fieldDaylight(), soundOff: false };
  renderQuestion();
}
/* THE CARD PREVIEW (Tom 12/14: the Test Lab's card button opened a session that began on a listening exercise, not a card). Four new word
   cards from the first plain words session, straight in, as a lab run: nothing is recorded, the X and the end go back to the Test Lab. */
function startCardPreview() {
  let L = null;
  for (const st of (DECK ? DECK.stages : [])) { for (const l of st.lessons) if (!L && l.wordsSession && !l.numbers && !l.plates && !l.sounds && !l.tables && !l.asks && (l.items || []).filter(x => x.contextEs && !x.card).length >= 3) L = l; }
  if (!L) { toast("No word cards in this deck."); return; }
  const items = sample(L.items.filter(x => x.contextEs && !x.card), 4);
  const qs = items.map(it => ({ type: "present", item: it, arc: true }));
  run = { lesson: Object.assign({}, L, { id: "__lab_look__" }), qs, idx: 0, wrong: 0, restored: 0, answered: false, reasks: {}, pct: 0, review: true, lab: true, labEnd: "That is the four. Nothing was recorded.", missed: new Map(), daylight: fieldDaylight(), soundOff: false };
  renderQuestion();
}
/* THE TEST LAB'S STRAIGHT-IN BUTTONS FOR THE OLDER STAGED CHANGES (Tom 12/19: "make the older staged changes have show me buttons").
   Each opens the exercise a change lives in as a lab run: nothing is recorded, the X and the end go back to the Test Lab. */
function _labStart(L, qs, end) {
  run = { lesson: Object.assign({}, L, { id: "__lab_look__" }), qs, idx: 0, wrong: 0, restored: 0, answered: false, reasks: {}, pct: 0, review: true, lab: true, labEnd: end || "That is all of it. Nothing was recorded.", missed: new Map(), daylight: fieldDaylight(), soundOff: false };
  renderQuestion();
}
function _deckLesson(id) {
  for (const st of (DECK ? DECK.stages : [])) for (const l of st.lessons) if (l.id === id || l.id.startsWith(id + "-")) return l;
  return null;
}
// a whole session, as the deck holds it now, played as a lab run (composing ticks the variety clock: put back, so nothing at all is kept)
function startLessonPreview(id) {
  const L = _deckLesson(id);
  if (!L) { toast("That session is not in the deck right now. Set the change to After first."); return; }
  const seq = state.sessionSeq; let qs = []; try { qs = composeSession(L); } finally { state.sessionSeq = seq; save(); }
  if (!qs.length) { toast("Nothing to play in that session."); return; }
  _labStart(L, qs, "That is the session. Nothing was recorded.");
}
/* The session sheet: quit + (when the escape fired) the sound-off reset point */
/* PAUSE AND RESUME (STAGED resume, Tom 11/4): leaving a session parks it; Home's tile offers it back until the day ends. The beats are
   kept with their items as ids and revived from the index, so the session resumes exactly where it stopped, same forms, same order. */
function _serializeQs(qs) {
  return JSON.stringify(qs, (k, v) => (v && typeof v === "object" && !Array.isArray(v) && typeof v.id === "string" && typeof v.es === "string") ? { __it: v.id } : v);
}
function _reviveQs(json) {
  const qs = JSON.parse(json, (k, v) => (v && typeof v === "object" && v.__it) ? ((typeof ITEM_INDEX !== "undefined" && ITEM_INDEX[v.__it]) || null) : v);
  return qs.filter(q => q && (!("item" in q) || q.item));
}
function pauseSession() {
  if (!run || !run.qs || !run.qs.length) return false;
  try {
    const l = run.lesson || {};
    state.paused = { day: dayKey(), lessonId: l.id, title: run.review ? "Review" : (l.title || "the session"), review: !!run.review, idx: run.idx, n: run.qs.length, wrong: run.wrong || 0, restored: run.restored || 0, pct: run.pct || 0,
      items: (l.items || []).map(it => it.id).filter(Boolean), qs: _serializeQs(run.qs) };
    save(); return true;
  } catch (e) { console.warn("pause failed", e); return false; }
}
function resumeSession() {
  const p = state.paused; if (!p) return;
  let lesson = null;
  if (p.review) lesson = { id: "__review__", topic: "Review", items: (p.items || []).map(id => ITEM_INDEX[id]).filter(Boolean) };
  else for (const st of (DECK ? DECK.stages : [])) for (const l of st.lessons) if (l.id === p.lessonId) lesson = l;
  let qs = [];
  try { qs = _reviveQs(p.qs); } catch (e) { qs = []; }
  delete state.paused; save();
  if (!lesson || !qs.length || p.idx >= qs.length) { toast("That session is gone. Start it fresh."); return renderHome(); }
  run = { lesson, qs, idx: p.idx, wrong: p.wrong, restored: p.restored, answered: false, reasks: {}, pct: p.pct, review: p.review, missed: new Map(), daylight: fieldDaylight(), soundOff: false };
  renderQuestion();
}
function pausedDue(lesson) {                                              // a pause of THIS session, from today? An older one is dropped here.
  const p = state.paused;
  if (!isStaged("learn-resume") || !p || p.review || !lesson || p.lessonId !== lesson.id) return false;
  if (p.day === dayKey() && p.n > 0) return true;
  delete state.paused; save(); return false;
}
/* THE SHEET COMES FIRST (Tom's recording 11/26): the row's launch played, the list came back with the sheet on it, and the session then
   opened with no launch at all. Now a Learn row with a pause opens the sheet straight away, and the launch plays from the button the
   learner picks, as the Practice sheet's options do. */
function pausedSheet(lesson) {                                            // copy ruled by chat 11/29 (rulings-1129-hour, D1); the title and the question mark are Tom's, 12/19 ("Previous session paused"; it is asking, so it ends on a question mark)
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const p = state.paused;
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div><div class="sheet"><div class="sheet-grab"></div>
    <div class="sheet-title">Previous session paused</div><div class="confirm-body">${p.idx} of ${p.n} done. Continue where you left it, or start over?</div>
    <button class="btn" id="ps-go">Continue</button>
    <button class="btn grey" id="ps-over">Start over</button></div></div>`);
  const close = () => { wrap.classList.remove("show"); setTimeout(() => wrap.remove(), 260); };
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  wrap.querySelector(".sheet-backdrop").addEventListener("click", close);
  let gone = false;
  const launch = (btn, fn) => { if (gone) return; gone = true; enterWith(btn, () => { wrap.remove(); fn(); }); };
  wrap.querySelector("#ps-go").addEventListener("click", e => launch(e.currentTarget, () => resumeSession()));
  wrap.querySelector("#ps-over").addEventListener("click", e => launch(e.currentTarget, () => { delete state.paused; save(); startLesson(lesson); }));
}
function sessionSheet() {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const canPause = isStaged("resume") && run && !run.lab && run.qs && run.idx < run.qs.length - 1;   // a lab preview is never paused
  const wrap = el(`<div class="sheet-wrap"><div class="sheet-backdrop"></div><div class="sheet"><div class="sheet-grab"></div>
    <div class="sheet-title">${canPause ? "Leave the session?" : "Quit lesson?"}</div><div class="confirm-body">${canPause ? "Pause it and it waits on Home until the day ends. Quit, and next time it starts over." : "Your progress in it is lost."}</div>
    <button class="btn" id="cs-cancel">Keep going</button>
    ${canPause ? `<button class="btn grey" id="cs-pause">Pause</button>` : ""}
    ${run && run.soundOff ? `<button class="btn grey" id="cs-sound">Turn sound back on</button>` : ""}
    <button class="confirm-ghost" id="cs-ok">${canPause ? "Quit" : "Quit lesson"}</button></div></div>`);
  const close = () => { wrap.classList.remove("show"); setTimeout(() => wrap.remove(), 260); };
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  wrap.querySelector(".sheet-backdrop").addEventListener("click", close);
  wrap.querySelector("#cs-cancel").addEventListener("click", close);
  const sb = wrap.querySelector("#cs-sound");
  if (sb) sb.addEventListener("click", () => { close(); soundBackOn(); toast("Sound is back on"); });
  const pb = wrap.querySelector("#cs-pause");
  if (pb) pb.addEventListener("click", () => { close(); if (pauseSession()) { toast("Paused. It waits on Home."); leaveSession(); } else { toast("Could not pause this one"); } });
  wrap.querySelector("#cs-ok").addEventListener("click", () => { close(); if (earOn() && run && isEarLesson(run.lesson)) parkEarSession(); leaveSession(); });   // leave to where you came from (Tom 9/21); an ear session left early is saved for sound (Tom 9/26)   // leave to where you came from (Tom 9/21)
}

function renderMC(q) {
  const item = q.item;
  const { answer, options } = mcOptions(item, true, q.pool && q.pool.length ? q.pool : run.lesson.items);
  const body = $("#qbody");
  // mean-anchored (Tom 12/30, SHIPPED v781): a review is never a word session, so a chapter-1 word fell back to the old template there. The
  // word's HOME session decides the drawing, whichever run serves it.
  const home = (run.lesson && run.lesson.wordsSession) ? run.lesson : (isStaged("mean-anchored") ? _ch1LessonOf(item) : null);
  if (earOn() && home && home.wordsSession) {   // chapter 1's word sessions: the anchored layout, choices on the 63% line (Tom 9/26: the old template showed on the read rung)
    _anchor(body);
    const top = el(`<div class="top"></div>`);
    top.appendChild(el(`<div class="direction">What does this mean?</div>`));
    const pe = presentEs(item);
    const plated = platesOn(home);
    const prompt = plated ? el(`<div class="plate-stage">${plateHtml(pe.text)}</div>`) : el(`<div class="prompt es-phrase mc-word">${pe.text}</div>`);
    top.appendChild(prompt);
    const arow = el(`<div class="res-audio-row"></div>`);
    arow.appendChild(audioControl(() => speak(pe.text)));
    top.appendChild(arow);
    body.appendChild(top);
    // one progression, not two (Tom 9/26): the word at the top takes the green underline, the chosen option confirms the meaning, and the
    // hint joins the speaker already on screen; the reveal frame keeps only its kicker and note
    q.esOnStage = true; q.noEn = true; q.noAudioRow = true;
    q.onResolve = () => { if (plated) prompt.querySelector(".plate").classList.add("confirmed"); else { prompt.appendChild(el(`<span class="sweep2"></span>`)); prompt.classList.add("confirmed"); } arow.appendChild(el(`<span class="audio-hint">Tap to hear it again</span>`)); };
    const answers = el(`<div class="answers at63"></div>`);
    answers.appendChild(mcChoices(options, answer, item));
    body.appendChild(answers);
    return;
  }
  body.appendChild(el(`<div class="qtype">What does this mean?</div>`));
  const pe = presentEs(item);
  body.appendChild(el(`<div class="prompt es-phrase">${pe.text}</div>`));
  if (pe.variant) body.appendChild(el(`<div class="prompt-sub">Another common way to say it</div>`));
  body.appendChild(audioControl(() => speak(pe.text)));
  body.appendChild(mcChoices(options, answer, item));
}
// shared choice grid → grades opt===answer.
// §feedback #2: strip leading/trailing punctuation (¿ ¡ ? ! . , : ; " «») from the DISPLAYED
// options so a lone question mark / inverted mark can't hand away which one is right. Grading works
// in the same stripped space; the fully-punctuated form is revealed in the feedback afterward.
// strips only the telltale marks (¿ ¡ ? ! . , : ; and wrapping quotes) — NOT parentheses, which are
// content (e.g. "Rare (steak)" must keep its closing bracket).
const choiceLabel = s => String(s).replace(/^[¿¡"«“‘\s]+|[?!.,;:"»”’\s]+$/g, "");
function mcChoices(options, answer, item, mopts) {
  mopts = mopts || {};
  const ans = choiceLabel(answer);
  const choices = el(`<div class="choices"></div>`);
  options.forEach(opt => {
    const c = el(`<button class="choice">${choiceLabel(opt)}</button>`);
    c.addEventListener("click", () => {
      if (run.answered) return;
      [...choices.children].forEach(ch => ch.classList.add(ch.textContent === ans ? "correct" : (ch === c ? "wrong" : "dim")));
      const ok = choiceLabel(opt) === ans;
      // wrong-then-release (listening resolutions): the error is marked, then released
      // to the uniform dim settle — never left glowing (900ms [tune])
      if (!ok && mopts.wrongRelease) setTimeout(() => { c.classList.remove("wrong"); c.classList.add("dim"); }, 900);
      if (!ok && mopts.onMiss) try { mopts.onMiss(); } catch (_) {}
      // §5.2b: log the chosen wrong option (single words only) so confusion pairs can
      // spawn targeted sound-choice reps later; capped at the last 3
      if (!ok && /^\S+$/.test(choiceLabel(opt))) {
        const st = learnState(itemId(item));
        if (st) { st.conf = (st.conf || []).slice(-2); st.conf.push(choiceLabel(opt)); }
      }
      grade(ok, item);
    });
    choices.appendChild(c);
  });
  return choices;
}

/* ("respond" renderer retired 2026-07-20 — es-phrase options were phrase-MC, spec §7.0.
   Its job splits into the reply (English options) and the close (cold production). */

/* ----- understand the reply (M2): hear what a local says back → pick its meaning ----- */
function renderReply(q) {
  const item = q.item, r = item.reply;
  if (!r) return renderMC({ type: "mc_es2en", item });                 // safety: no reply data
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Understand the reply</div>`));
  body.appendChild(el(`<div class="prompt-sub" style="margin-bottom:8px">You said: “${item.es}”</div>`));
  const play = audioControl(slow => { if (slow) q.slow = true; slow ? speak(r.es, 0.55) : speak(r.es); }, { speed: true });
  body.appendChild(play);
  body.appendChild(el(`<div class="prompt-sub">They answer. What did they say?</div>`));
  setTimeout(() => play._fire(), 300);
  const answer = r.en;
  const pool = [...new Set((ALL_ITEMS || []).flatMap(x => x.reply && x.reply.en !== answer ? [x.reply.en] : []).concat((ALL_ITEMS || []).filter(x => x.en !== answer).map(x => x.en)))];
  const options = shuffle([answer, ...sample(pool, 2)]);   // 3 options (Sprint 2 ruling 4)
  body.appendChild(mcChoices(options, answer, item));
}

/* ----- listen & choose (M2): hear it → pick the meaning (great for numbers) ----- */
function renderListenChoice(q) {
  const item = q.item;
  const { answer, options } = mcOptions(item, true, q.pool && q.pool.length ? q.pool : run.lesson.items);   // English options
  const body = $("#qbody");
  /* TODAY'S LAYOUT (STAGED "listen-anchored"; Tom 12/31, two recordings: "Was this once exercise just an old design in general? Why do
     the selections jump up like that"). It was: this exercise had only the template from before chapter 1 was rebuilt, in a session
     (Words you'll hear) and in review alike. There the speaker row sits in the page's flow, so when it gave way to the short heard
     line everything under it jumped up about 90 points, and the heard line stepped one point after settling (measured twice, v785).
     Now it is drawn exactly as its sibling for a sentence is (What did you hear? in renderReplyHear): the stage inside .top, the answers
     pinned on the 63% line. In that layout the same line holds still on his phone (his recording of They answer, measured: no step). */
  if (isStaged("listen-anchored")) {
    _anchor(body);
    const top = el(`<div class="top"></div>`);
    top.appendChild(el(`<div class="direction">What did you hear?</div>`));
    top.appendChild(el(`<div class="act-sit need">Listen, then pick what it meant.</div>`));
    const pe = presentEs(item);
    const play = audioControl(slow => { if (slow) q.slow = true; slow ? speak(pe.text, 0.55) : speak(pe.text); }, { speed: true });
    const stage = el(`<div class="listen-stage"></div>`);
    stage.appendChild(play); stage.appendChild(el(`<div class="hint">Tap to hear it again</div>`));
    top.appendChild(stage); body.appendChild(top);
    setTimeout(() => { if (run && !run.answered) play._fire(); }, 350);
    q.esOnStage = true; q.noEn = true; q.noAudio = true; q.earReveal = true;
    let shown = false;
    const reveal = () => {
      if (shown) return; shown = true;
      const pl = el(`<div class="played-line"></div>`);
      pl.appendChild(audioControl(() => speak(pe.text))); pl.appendChild(el(`<span>${pe.text}</span>`));
      stage.replaceWith(pl); setTimeout(() => pl.classList.add("show"), 20);
    };
    q.onResolve = reveal;
    const answers = el(`<div class="answers at63"></div>`);
    answers.appendChild(mcChoices(options, answer, item, { wrongRelease: true, onMiss: reveal }));
    body.appendChild(answers);
    listenEscape(footer(``), q);
    return;
  }
  body.appendChild(el(`<div class="qtype">What did you hear?</div>`));
  const pe = presentEs(item);                          // §4b.3: listening may play a natural variant
  const play = audioControl(slow => { if (slow) q.slow = true; slow ? speak(pe.text, 0.55) : speak(pe.text); }, { speed: true });
  // sound is the centerpiece: the canonical control at its hero size variant, centered
  const stage = el(`<div class="listen-stage"></div>`);
  stage.appendChild(play);
  stage.appendChild(el(`<div class="hint">Tap to hear it again</div>`));
  body.appendChild(stage);
  setTimeout(() => play._fire(), 350);                 // [tune] autoplay-on-entry
  // THE EAR NEVER LOSES THE ANSWER: every resolution reveals the played es as a
  // played-line (display text + replayable control), correct or missed. No-repeat
  // holds: es on the played-line, en on the options, nothing twice.
  q.esOnStage = true; q.noEn = true; q.noAudio = true;
  q.earReveal = true;                                  // one correction surface per miss: the reveal IS the correction
  let revealed = false;
  const revealPlayed = () => {
    if (revealed) return; revealed = true;
    const pl = el(`<div class="played-line"></div>`);
    pl.appendChild(audioControl(() => speak(pe.text)));
    pl.appendChild(el(`<span>${pe.text}</span>`));
    stage.replaceWith(pl);                             // the hero stage gives way to the reveal
    setTimeout(() => pl.classList.add("show"), 20);    // timeout, not rAF: backgrounded tabs starve rAF
  };
  q.onResolve = revealPlayed;                          // correct path (miss path fires via mcChoices)
  body.appendChild(mcChoices(options, answer, item, { wrongRelease: true, onMiss: revealPlayed }));
  const f = footer(``);                                // exit zone: the whisper escape lives above Continue
  listenEscape(f, q);
}

/* ----- the Grasp (Sprint 2 ruling 3, canvas beat 2): the new chunk alone, word-scale MC ----- */
function renderGrasp(q) {
  const item = q.item;
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">New piece</div>`));
  body.appendChild(el(`<div class="grasp-word">${q.word}</div>`));
  const row = el(`<div class="present-audio"></div>`);
  row.appendChild(audioControl(() => speak(q.word)));
  body.appendChild(row);
  setTimeout(() => { if (!run.answered) speak(q.word); }, 350);   /* [tune] autoplay-on-entry */
  body.appendChild(el(`<div class="prompt-sub">What does it mean?</div>`));
  const pool = [...new Set((q.pool || []).filter(g => g && norm(g) !== norm(q.wordEn)))];
  const options = shuffle([q.wordEn, ...sample(pool, 2)]);
  body.appendChild(mcChoices(options, q.wordEn, item));           // grades the REAL item, mode "grasp"
}

/* ----- the Variation (Sprint 2 ruling 3, canvas beat 4): same frame, swap one part.
   Ungraded scaffold — the correct tile settles the slot (exposure only), a wrong tile
   recedes; the pattern-feel rep, never an achievement. ----- */
function renderVariation(q) {
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Swap one part</div>`));
  // THE CUE GRAMMAR (ladder-beats r1): micro-caps label + the meaning at content scale —
  // the cue is the en-side of the rep, never chrome. The conveyor's cue adopts this too.
  body.appendChild(el(`<div class="cue-label">Make it</div>`));
  body.appendChild(el(`<div class="cue-meaning">${q.item.en}</div>`));
  const mount = el(`<div class="frame-mount">${q.parts.pre}<span class="slot"><span class="dashes">– – –</span></span>${q.parts.post}</div>`);
  body.appendChild(mount);
  const tray = el(`<div class="var-tray"></div>`);
  q.tiles.forEach(t => {
    const tile = el(`<button class="word vtile">${t}</button>`);
    tile.addEventListener("click", () => {
      if (run.answered) return;
      if (norm(t) === norm(q.correct)) {
        run.answered = true;
        mount.querySelector(".slot").innerHTML = `<span class="filled">${q.correct}</span>`;
        tile.classList.add("used");
        playSound("correct"); haptic("correct");
        recordExposure(itemId(q.item));                            // exposure, not achievement
        tray.classList.add("recede");                              // supply rule: spent supply recedes
        q.esOnStage = true;                                        // the mounted frame IS the es
        const st = learnPeek(q.item);
        resolveCorrect(q.item, q, { yoursNow: false, restored: false, strengthAfter: st ? Math.round(itemStrength(st)) : 0, miss: false });
      } else {   // wrong-then-release (900ms), then the tile recedes (ladder-beats r1)
        haptic("wrong"); tile.classList.add("vwrong");
        setTimeout(() => { tile.classList.remove("vwrong"); tile.classList.add("dim"); }, 900);
      }
    });
    tray.appendChild(tile);
  });
  body.appendChild(tray);
}

/* ===== THE MACHINE DRILLS (ruling 6 + the Forge, 2026-08-02): the learner BUILDS the
   frame (tiles; letter scale for one-word frames), the slot OPENS in the fused frame, and
   the same stage becomes the conveyor's mount — streamed cues (cue grammar), the learner
   fills the slot from the lesson's fillers. Production, zero option-picking. ===== */
/* THE INPUT CLIMB (ruling 9 + machine flow ruling): the conveyor and the weld swap tiles
   for the KEYBOARD as an item strengthens - same threshold as the letter rungs' keys mode
   [tune, shared]. The lesson's shape never changes; only the input hardens. */
function _inputClimbed(item) {
  const st = learnPeek(item);
  return !!(st && st.exposures >= 5 + (item.difficulty || 2));
}
function _frameTokens(frame) {
  return frame.replace("___", " ").replace(/[¿¡?!.,]/g, " ").split(/\s+/).filter(Boolean);
}
function renderMachineDrill(q) {
  const body = $("#qbody");
  const parts = q.cues[0].p;
  const shell = _enShell(q.mlesson.items) || { pre: "", post: "" };
  if (!q.forge) body.appendChild(el(`<div class="qtype">The machine again</div>`));
  const cueBlock = el(`<div class="conv-cuewrap"></div>`);
  const mountWrap = el(`<div class="machine-stage"></div>`);
  body.appendChild(cueBlock);
  body.appendChild(mountWrap);
  let mountEl, slotEl;
  if (q.forge) forgePhase(); else { mountFrame(); conveyorPhase(); }

  function forgePhase() {
    // FORGE-PRESENT composed like a present card (Tom, 2026-08-02): the machine meets you
    // the way a new phrase does - what it is, how you'll use it, its voice - and the BUILD
    // below is the active confirmation, sitting where the meaning check sits on cards.
    const anchorItem = q.mlesson.items.find(it => it.anchor) || q.mlesson.items.find(it => it.note);
    const frameSpeak = (parts.pre + " " + parts.post).replace(/\s+/g, " ").trim();
    body.insertBefore(el(`<div class="present-label">${q.machineName ? q.machineName.toUpperCase() + "MACHINE" : "NEW MACHINE"}</div>`), cueBlock);
    if (q.firstMachine) body.insertBefore(el(`<div class="present-anchor" style="margin:2px 0 10px"><span class="lead">Your first machine:</span> one frame, many asks.</div>`), cueBlock);   // name-it-once (ruling 5)
    body.insertBefore(el(`<div class="present-card">
      <div class="present-es">${parts.pre}<span class="pm-slot">___</span>${parts.post}</div>
      <div class="present-en">${shell.pre}...${shell.post}</div>
      ${q.mlesson.beat ? `<div class="present-note">${q.mlesson.beat}</div>` : ""}
      ${anchorItem && anchorItem.anchor ? `<div class="present-anchor"><span class="lead">Think:</span> ${anchorItem.anchor}</div>` : ""}
    </div>`), cueBlock);
    const arow = el(`<div class="present-audio"></div>`);
    arow.appendChild(audioControl(() => speak(frameSpeak)));
    arow.appendChild(el(`<span class="audio-hint">Tap to hear it again</span>`));   /* D1: one string app-wide (entries autoplay, "again" is always true) */
    body.insertBefore(arow, cueBlock);
    setTimeout(() => { if (!run.answered) speak(frameSpeak); }, 350);   /* [tune] the card speaks first */
    cueBlock.appendChild(el(`<div class="cue-label">Build it</div>`));
    const tokens = _frameTokens(parts.pre + " " + parts.post);
    const letterScale = tokens.length <= 1;          // short frames (¿Hay?) forge at letter scale
    // D6: TILES ARE BARE — lowercase, no punctuation, no case cues that telegraph position;
    // capitalization and marks arrive at the fuse (maturation in place, after the sweep)
    const seq = (letterScale ? (tokens[0] || "").split("") : tokens).map(t => t.toLowerCase());
    const ans = el(`<div class="build-answer forge-answer"></div>`);
    const bank = el(`<div class="bank"></div>`);
    mountWrap.appendChild(ans); mountWrap.appendChild(bank);
    let need = 0;
    shuffle(seq.map((t, i) => ({ t, i }))).forEach(({ t }) => {
      const tile = el(`<button class="word${letterScale ? " lkey" : ""}">${t}</button>`);
      tile.addEventListener("click", () => {
        if (run.answered || tile.classList.contains("used")) return;
        if (norm(tile.textContent) === norm(seq[need])) {
          tile.classList.add("used");
          ans.appendChild(el(`<span class="word">${seq[need]}</span>`));
          need++;
          if (need === seq.length) fuse();
        } else { haptic("wrong"); tile.classList.add("vwrong"); setTimeout(() => tile.classList.remove("vwrong"), 900); }
      });
      bank.appendChild(tile);
    });
    function fuse() {
      playSound("correct"); haptic("correct");
      ans.appendChild(el(`<span class="sweep"></span>`));
      requestAnimationFrame(() => ans.classList.add("fused"));
      bank.classList.add("recede");
      // D6: the fuse DRESSES the bare tiles — case and marks mature in place after the sweep
      setTimeout(() => {
        const dressed = (parts.pre + "___" + parts.post).trim().split(/\s+/);
        ans.querySelectorAll(".word").forEach(w => w.remove());
        const sweepEl = ans.querySelector(".sweep");
        dressed.forEach(t => ans.insertBefore(el(`<span class="word">${t}</span>`), sweepEl));
      }, 550);   /* [tune] after the sweep lands */
      // THE SLOT OPENS: the fused frame becomes the conveyor's mount — continuity is the
      // point, so the handoff BREATHES: the fused build fades (250ms), the mounted frame
      // fades in with the slot growing open (Tom: the cut was jumpy, 2026-08-02)
      setTimeout(() => {
        mountWrap.classList.add("phase-out"); cueBlock.classList.add("phase-out");
        setTimeout(() => {
          mountWrap.innerHTML = ""; cueBlock.innerHTML = "";
          mountWrap.classList.remove("phase-out"); cueBlock.classList.remove("phase-out");
          mountWrap.classList.add("phase-in"); cueBlock.classList.add("phase-in");
          mountFrame(true); conveyorPhase();
          setTimeout(() => { mountWrap.classList.remove("phase-in"); cueBlock.classList.remove("phase-in"); }, 420);
        }, 260);
      }, 900);   /* [tune] let the fuse land before the handoff */
    }
  }
  function mountFrame(opening) {
    mountEl = el(`<div class="frame-mount">${parts.pre}<span class="slot${opening ? " opening" : ""}"><span class="dashes">– – –</span></span>${parts.post}</div>`);
    mountWrap.appendChild(mountEl);
    slotEl = mountEl.querySelector(".slot");
  }
  function conveyorPhase() {
    const dots = el(`<div class="conv-dots">${q.cues.map(() => `<i></i>`).join("")}</div>`);
    const cueLabel = el(`<div class="cue-label">Ask for</div>`);
    const cueMeaning = el(`<div class="cue-meaning conv-cue"></div>`);
    cueBlock.appendChild(dots); cueBlock.appendChild(cueLabel); cueBlock.appendChild(cueMeaning);
    const tray = el(`<div class="var-tray conv-tray"></div>`);
    mountWrap.appendChild(tray);
    shuffle(q.all.slice()).forEach(cue => {
      const f = cue.p.filler;
      const tile = el(`<button class="word vtile">${f}</button>`);
      const st0 = learnPeek(cue.item);
      // the new-mark persists on met-but-never-produced words (dotted gold; clears after
      // the item's first successful production [tune])
      if (st0 && st0.exposures > 0 && !(st0.axes && st0.axes.production)) tile.classList.add("new-mark");
      tile.addEventListener("click", () => onTile(f, tile));
      tray.appendChild(tile);
    });
    let ci = -1, wrongTaps = 0, current = null;
    const nextCue = () => {
      ci++;
      if (ci >= q.cues.length) return doneAll();
      current = q.cues[ci]; wrongTaps = 0;
      cueLabel.innerHTML = current.item && current.item.narr ? `<span class="cue-narr">${current.item.narr}</span> · Ask for` : "Ask for";   // narrative cue (scene law; sentence-case ruling)
      cueMeaning.textContent = current.fen;
      slotEl.innerHTML = `<span class="dashes">– – –</span>`;
      // THE INPUT CLIMB: a climbed filler is TYPED into the slot; tiles serve the rest
      if (q.inputForm ? q.inputForm === "typed" : _inputClimbed(current.item)) {
        tray.style.display = "none";
        const inp = el(`<input class="slot-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Type the word">`); _noAutofill(inp);
        inp.style.width = Math.max(6, current.p.filler.length + 2) + "ch";   // sized to the answer, sentence stays one line
        slotEl.innerHTML = "";
        slotEl.appendChild(inp);
        setTimeout(() => inp.focus(), 50);
        inp.addEventListener("keydown", e => {
          if (e.key !== "Enter" || !inp.value.trim() || run.answered) return;
          const cur = current;
          const ok = [cur.p.filler].some(t => judgeTyped(inp.value, t).ok);
          if (ok) settleCue(cur, null);
          else { wrongTaps++; haptic("wrong"); inp.classList.add("vwrong"); setTimeout(() => inp.classList.remove("vwrong"), 900); }
        });
      } else tray.style.display = "";
      // taught-moment = the first conveyor serve (the record the present cards owned);
      // the new-mark guides the first meeting: the answer tile settles in, speaks once,
      // wears the dotted gold until first successful production
      if (exposuresOf(current.item) === 0) {
        recordExposure(itemId(current.item));
        const tile = [...tray.children].find(t => norm(t.textContent) === norm(current.p.filler));
        if (tile) {
          tile.classList.add("new-mark", "settle-pop");
          setTimeout(() => tile.classList.remove("settle-pop"), 420);
          setTimeout(() => speak(current.p.filler), 250);   /* one autoplay of the word [tune] */
        }
      }
      [...dots.children].forEach((d, i) => d.className = i === ci ? "now" : (i < ci ? "done" : ""));
    };
    function settleCue(cur, tile) {
      if (tile) tile.classList.add("used");
      const st1 = learnPeek(cur.item);
      const marked = st1 && !(st1.axes && st1.axes.production);
      slotEl.innerHTML = `<span class="filled${marked ? " new-mark" : ""}">${cur.p.filler}</span>`;
      if (marked) {
        slotEl.querySelector(".filled").addEventListener("click", e => {
          e.stopPropagation();
          const st2 = learnPeek(cur.item); if (st2) st2.nmTaps = (st2.nmTaps || 0) + 1;   // uncertainty telemetry
          const chip = el(`<span class="gloss-chip">${cur.fen}</span>`);
          slotEl.appendChild(chip);
          setTimeout(() => chip.remove(), 1800);
        });
      }
      playSound("correct"); haptic("correct");
      speak(cur.item.es, null, { queue: true });         // the machine speaks what it just made - and finishes, even if you race
      recordAnswer(itemId(cur.item), wrongTaps === 0, { mode: "conveyor" });
      if (wrongTaps > 0) run.wrong++;
      setTimeout(nextCue, 1300);   /* [tune] the beat between orders (900 clipped the voice) */
    }
    function onTile(f, tile) {
      if (run.answered || !current || tile.classList.contains("used")) return;
      if (norm(f) === norm(current.p.filler)) settleCue(current, tile);
      else { wrongTaps++; haptic("wrong"); tile.classList.add("vwrong"); setTimeout(() => tile.classList.remove("vwrong"), 900); }
    }
    function doneAll() {
      run.answered = true; current = null;
      tray.classList.add("recede");
      q.esOnStage = true; q.noAudio = true;
      if (q.forge) q.resNote = "You built the machine. Then you ran it.";
      resolveCorrect({ es: `${parts.pre}___${parts.post}`, en: `${shell.pre}...${shell.post}` }, q,
        { yoursNow: false, restored: false, strengthAfter: 0, miss: false });
    }
    nextCue();
  }
}

/* THE WELD (D3, machine-family r6): a full-sentence build after the conveyor, before the
   exchange — the assembly skill the forge taught, now producing a complete ask. Bank tiles
   are BARE lowercase words (D6); the fuse dresses them in place. A real production rep. */
function renderWeld(q) {
  // listen-and-build without sound: the read-and-fill form is its backup (Tom 9/12)
  if (q.heard && q.listenBuild && (run.soundOff || !("speechSynthesis" in window) || state.sound === false)) {
    if (q.item.contextEs) return renderContextChoice(Object.assign({}, q, { type: "context_choice" }));   // a word with a context line: fill the blank
    // a sentence has no context line (the Counter, Tom 10/25: the escape left a blank screen); it is built from its English instead, hint and all
    if (!q._ear) q._ear = { heard: q.heard, listenBuild: true, cueRole: q.cueRole, cueMeaning: q.cueMeaning, noEn: q.noEn, noAudio: q.noAudio, hint: q.hint };   // kept, so sound back on restores the ear form (Tom 10/26)
    Object.assign(q, { heard: null, listenBuild: false, cueRole: "Build the sentence", cueMeaning: q.item.en, noEn: true, noAudio: false, hint: q.item.hint || null });
  }
  const item = q.item;
  const target = q.target || q.ves || item.es;         // the stretch builds an authored VARIANT (depth ruling 2); scenes pin a target
  const body = $("#qbody");
  const anchored = !!q.contextBuild;   // kit rung: the anchored layout, a plain direction, no brand line (Tom 9/13); the typed form too (chapter 2's cold lap, Tom 10/24)
  if (anchored) _anchor(body);
  else body.appendChild(el(`<div class="qtype">${q.ves ? "The stretch" : "The weld"}</div>`));
  const cueBlock = el(`<div class="conv-cuewrap"></div>`);
  const outOfLesson = run && run.review;   // depth set / shop / lap: no machine established on screen
  // NARRATIVE CUE (north star scene law): one diegetic line may ride the cue - the weld
  // is the real ask, a situation waiting ("The glass is empty · Ask for")
  // sentence-case ruling (2026-08-20): diegetic lines are story, not chrome - the narr span
  // resets the label's micro-caps; the functional label keeps them
  const narrLine = q.sceneNarr || (!q.ves && q.item.narr);
  const narr = narrLine ? `<span class="cue-narr">${narrLine}</span> · ` : "";
  // scene welds carry their authored cue verbatim (label + meaning); everything else composes
  const placeTag = anchored && (q.place || (q.item && q.item.place)) ? ` <span class="at">\u00b7 ${q.place || q.item.place}</span>` : "";   // where you are, on every sentence rung (Tom 10/27: the context, in the session and in review)
  // exchange-one: the exercise says from its first frame that it has two parts (Tom 12/31; _comboLook, _comboDress)
  const combo = _comboLook(q, anchored);
  if (combo) setTimeout(() => _comboDress(q, combo), 0);
  cueBlock.appendChild(el(`<div class="${anchored ? "direction" : "cue-label"}">${q.cueRole ? q.cueRole : (q.cueLabel ? `<span class="cue-narr">${q.cueLabel}</span>` : (q.ves ? "Another way to ask for" : narr + (outOfLesson ? (_inputClimbed(q.item) ? "Type it in Spanish" : "Say it in Spanish") : "Ask for")))}${placeTag}</div>`));
  let heardRow = null;
  if (q.heard) {                                                  // role-inversion: hear their ask first
    const play = audioControl(slow => { slow ? speak(q.heard, 0.55) : speak(q.heard); }, { speed: true });
    heardRow = el(`<div class="listen-stage inv-ask"></div>`);
    heardRow.appendChild(play);
    heardRow.appendChild(el(`<div class="hint">${q.listenBuild ? "Tap to hear it again" : (q.heardHint || "They ask you. Tap to hear it again")}</div>`));
    if (anchored) cueBlock.appendChild(heardRow);                 // anchored: direction, then the play row
    else body.appendChild(heardRow);                              // scenes: the ask rides above the cue block
    if (q.listenBuild) {                                          // listen-and-build (kit rung): autoplay + the escape (Tom 9/12)
      setTimeout(() => { if (!run.answered) play._fire(); }, 350);   /* [tune] autoplay-on-entry */
      setTimeout(() => listenEscape($("#footer") || footer(``), q, { keep: true }), 0);
    }
  }
  if (q.cueMeaning !== "") cueBlock.appendChild(el(`<div class="cue-meaning conv-cue">${q.cueMeaning || (outOfLesson && !q.ves ? q.item.en : q.cue.fen)}</div>`));
  if (anchored) { const top = el(`<div class="top"></div>`); top.appendChild(cueBlock); body.appendChild(top); }
  else body.appendChild(cueBlock);
  if (q.hint && anchored) _attachHint(body, q);                   // the Hint button (asks; Tom 10/5)
  const stage = el(`<div class="machine-stage"></div>`);
  if (q.inputForm ? q.inputForm === "typed" : _inputClimbed(item)) {   // ruling 7: the form was fixed at composition when staged
    // the climb: tiles retire, the keyboard serves (typed weld; typo/accent tolerance,
    // standard resolution + correction). The cue chrome stays - the task is unchanged.
    const input = el(`<input class="text-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Escribe aquí…">`); _noAutofill(input);
    stage.appendChild(input);
    if (anchored) { q.esOnStage = true; q.onResolve = () => {   // the right answer shown in full, wrapping (an input cannot wrap: Tom 11/4, the Table line cut off)
      input.value = target; input.readOnly = true; input.blur();
      const out = el(`<div class="text-input typed-result"></div>`); out.textContent = target; input.after(out); input.classList.add("typed-hidden");
      const sync = () => { out.className = "text-input typed-result " + [...input.classList].filter(c => c !== "text-input" && c !== "typed-hidden").join(" "); };
      sync(); requestAnimationFrame(() => requestAnimationFrame(sync)); setTimeout(sync, 400);
    }; }   // chapter 2's cold lap: the typed line is the es on stage (no-repeat), matured to the canonical form on resolve (Tom 10/25: the reveal doubled it and crowded the audio row)
    if (anchored) { const topEl = body.querySelector(".top"); (topEl || body).appendChild(stage); body.classList.add("typed-lap"); }   // the field right under the English, in flow: when the keyboard opens the phone keeps the cue in view (Tom 10/25: the anchored seat scrolled it away)
    else body.appendChild(stage);
    setTimeout(() => input.focus(), 50);
    const f = footer(`<button class="btn" id="check" disabled>Check</button>`);
    input.addEventListener("input", () => { $("#check").disabled = !input.value.trim(); });
    // scene welds accept authored alternates when typed ("esto" or "un cortado", Tom 9/3-5)
    const gradeAs = q.target ? Object.assign({}, item, { es: target, variants: (q.accept || []).concat(item.variants || []) }) : item;
    const submit = () => { if (!run.answered && input.value.trim()) gradeTyped(input.value, gradeAs); };
    input.addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
    f.querySelector("#check").addEventListener("click", submit);
    return;
  }
  const ans = el(`<div class="build-answer"></div>`);
  const bank = el(`<div class="bank"></div>`);
  if (anchored) {                                                 // two baselines; the sentence rests on line one; the bank on the 73% line
    body.appendChild(el(`<div class="lines"></div>`));
    body.appendChild(ans);
    const answers = el(`<div class="answers at73"></div>`); answers.appendChild(bank); body.appendChild(answers);
  } else { stage.appendChild(ans); stage.appendChild(bank); body.appendChild(stage); }
  const dressed = target.split(/\s+/);
  // authored tiles (scenes) may bind words ("la cuenta"); otherwise every word is a tile
  const seq = q.tiles ? q.tiles.map(t => t.toLowerCase()) : dressed.map(w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "").toLowerCase()).filter(Boolean);
  let need = 0, wrongTaps = 0; const wrongWords = [];
  const bankTiles = seq.concat((q.distractors || []).map(t => t.toLowerCase()));   // listen-and-build: a word that isn't said (Tom 9/12)
  shuffle(bankTiles.map((t, i) => ({ t, i }))).forEach(({ t }) => {
    const tile = el(`<button class="word">${t}</button>`);
    tile.addEventListener("click", () => {
      if (run.answered || tile.classList.contains("used")) return;
      if (norm(tile.textContent) === norm(seq[need])) {
        tile.classList.add("used");
        ans.appendChild(el(`<span class="word">${seq[need]}</span>`));
        need++;
        if (need === seq.length) fuse();
      } else { wrongTaps++; wrongWords.push(tile.textContent); haptic("wrong"); tile.classList.add("vwrong"); setTimeout(() => tile.classList.remove("vwrong"), 900); }
    });
    bank.appendChild(tile);
  });
  function fuse() {
    run.answered = true;
    playSound("correct"); haptic("correct");
    ans.appendChild(el(`<span class="sweep"></span>`));
    // THE FUSE AS TOM APPROVED IT (recording 19-33, 10/28): the tiles stay in their rows, the chrome dissolves and the gap closes in place
    // (450ms), the dressed words take over at 550ms. The one-run-of-text and ghost versions (v534-v542) moved words between rows and
    // read as a different design; they are retired. On the ruled band a sentence that wraps gets a second green line under its first
    // row (the sweep sits under the last row), so every row carries the green. The one-point rise at the reveal is cured on the row itself.
    // each row's green runs the width of that row's words, not the stage (Tom 10/28: a lone word on the second row carried a full-width line).
    // The second row's line is decided once the words have dressed: the padded tiles can wrap where the fused sentence does not, and a
    // first-row line under a one-row sentence sat flush against the main one and read as a line twice as thick (Tom's "too wide", 10/28).
    // the rows and the per-row widths are read from a FINISHED layout (the hidden clone below, or the row once settled): the green of
    // each row is sized before it starts to draw, so it never draws at one width and jumps to another (Tom's recording 19-49, 10/29)
    const fitSweeps = (from) => {
      if (!ans.closest("#qbody.anchored")) return;
      const src = from || ans, left = src.getBoundingClientRect().left, rows = new Map();
      src.querySelectorAll(".word").forEach(w => { const r = w.getBoundingClientRect(); const k = Math.round(r.top / 10); rows.set(k, Math.max(rows.get(k) || 0, r.right)); });
      const tops = [...rows.keys()].sort((a, b) => a - b); if (!tops.length) return;
      let s1 = ans.querySelector(".sweep-1"); const s0 = ans.querySelector(".sweep:not(.sweep-1)");
      if (tops.length > 1 && !s1) { s1 = el(`<span class="sweep sweep-1"></span>`); ans.appendChild(s1); }
      if (tops.length < 2 && s1) { s1.remove(); s1 = null; }
      if (s1) s1.style.width = Math.round(rows.get(tops[0]) - left) + "px";
      if (s0) s0.style.width = Math.round(rows.get(tops[tops.length - 1]) - left) + "px";
    };
    if (ans.closest("#qbody.anchored")) {
      // NO WORD CHANGES ROWS TWICE (Tom's recording 22-30, 10/28, measured: llevar went up at +0.25s as the gap closed, then back down at +0.55s
      // when the dressed, wider words arrived). The words dress AT the tap, so the widths are final from the first frame; then the final
      // layout is measured before anything moves: if closing the gap would change the row count, the row snaps to its final shape at
      // the tap (the chrome still dissolves) instead of sliding through a re-wrap; if the rows hold, the gap closes as approved.
      ans.querySelectorAll(".word").forEach((w, i) => { if (dressed[i] != null) w.textContent = dressed[i]; });
      // ONE FUSE FOR EVERY SENTENCE (Tom 10/29): the growth always plays (no snap, so every build moves at the same pace); the finished
      // layout is read from a hidden clone, never from the live row (toggling the live row's classes killed the growth, v554), and the
      // green of each row is sized from that clone before it draws.
      const probe = ans.cloneNode(true); probe.classList.add("fused", "snap"); probe.style.cssText = "visibility:hidden; pointer-events:none;";
      ans.parentElement.appendChild(probe); fitSweeps(probe);
      // THE WORDS GROW ON A LINE THAT DOES NOT MOVE (STAGED fuse-steady; Tom's recording 12/14 19-51, measured at 60 a second on both builds in
      // it): while the text size animates, the iPhone rounds the line's metrics to whole points at every size, so the baseline steps up and
      // down a point all through the growth (rows 1143, 1141, 1143, 1140, 1143, 1147, then 1144 at rest: "starts to settle low but bumps up").
      // Start and rest are a third of a point apart; everything between is rounding. So the line's height and baseline are taken from a
      // holder set at the final size from the first frame (.wl), and only the letters inside it (.wt) grow. Where the letters sit at the
      // tap and at rest is measured in both shapes, old and new, and carried as two offsets, so neither end moves from where it is today.
      if (isStaged("fuse-steady")) {
        const yOf = row => { const w = row.querySelector(".word"), t = w && (w.querySelector(".wt") || w); if (!t) return 0; const r = document.createRange(); r.selectNodeContents(t); return r.getBoundingClientRect().top - w.getBoundingClientRect().top; };
        const w0 = ans.querySelector(".word"), cs = w0 && getComputedStyle(w0);
        if (cs) {
          const y0old = yOf(ans), yFold = yOf(probe);
          ans.style.setProperty("--t-fs", cs.fontSize); ans.style.setProperty("--t-ff", cs.fontFamily); ans.style.setProperty("--t-fw", cs.fontWeight);
          ans.querySelectorAll(".word").forEach(w => { const wl = el(`<span class="wl"><span class="wt"></span></span>`); wl.firstChild.textContent = w.textContent; w.textContent = ""; w.appendChild(wl); });
          ans.classList.add("steady");
          const y0new = yOf(ans);
          const probe2 = ans.cloneNode(true); probe2.classList.add("fused", "snap"); probe2.style.visibility = "hidden"; probe2.style.pointerEvents = "none";
          ans.parentElement.appendChild(probe2); const yFnew = yOf(probe2); probe2.remove();
          ans.style.setProperty("--r0", (y0old - y0new).toFixed(3) + "px"); ans.style.setProperty("--rF", (yFold - yFnew).toFixed(3) + "px");
        }
      }
      probe.remove();
      requestAnimationFrame(() => ans.classList.add("fused"));
      bank.classList.add("recede");
      setTimeout(() => fitSweeps(), 600);   // the settled row says the same; a safety for a wrap the clone could not foresee
    } else {
      requestAnimationFrame(() => ans.classList.add("fused"));
      bank.classList.add("recede");
      setTimeout(() => {   // D6: the fuse dresses the bare tiles in place
        ans.querySelectorAll(".word").forEach(w => w.remove());
        const sweepEl = ans.querySelector(".sweep");
        dressed.forEach(t => ans.insertBefore(el(`<span class="word">${t}</span>`), sweepEl));
      }, 550);
    }
    if (wrongTaps > 0) { const rn = _adverbOrderNote(item, wrongWords) || _dayArticleNote(item, wrongWords); if (rn) q.resNote = rn; }   // only the adverb went wrong: the note again (chat 11/5); only el before a day: its note (chat 11/7)
    if (!q.sceneLocal) recordAnswer(itemId(item), wrongTaps === 0, { mode: q.ves ? "stretch" : "weld" });   // scene-local welds record nowhere (flagged in data)
    if (wrongTaps > 0) run.wrong++;
    q.esOnStage = true;
    const st = q.sceneLocal ? null : learnPeek(item);
    const resolved = q.target ? { es: target, en: q.targetEn || q.cueMeaning || item.en } : (q.ves ? { es: target, en: item.en } : item);
    setTimeout(() => resolveCorrect(resolved, q, { yoursNow: false, restored: false, strengthAfter: st ? Math.round(itemStrength(st)) : 0, miss: false }), 700);
  }
}

/* the Exchange (ruling 6): the learner's ask is mounted, Spain ANSWERS through current
   listening truth, and the rep resolves on comprehension of the ANSWER. Replies are
   heard-only (no SRS homes); reuseId welds record exposure — the spiral audible. */
function renderExchange(q) {
  if (run.soundOff || !("speechSynthesis" in window) || state.sound === false) { next(); return; }   // pure ear beat: steps aside without sound
  const body = $("#qbody");
  const r = q.reply;
  body.appendChild(el(`<div class="qtype">The exchange</div>`));
  body.appendChild(el(`<div class="prompt-sub">You ask:</div>`));
  body.appendChild(el(`<div class="frame-mount exch-ask">${q.cue.item.es}</div>`));
  const play = audioControl(slow => { slow ? speak(r.es, 0.55) : speak(r.es); }, { speed: true });
  const stage = el(`<div class="listen-stage"></div>`);
  stage.appendChild(play);
  stage.appendChild(el(`<div class="hint">They answer. Tap to hear it again</div>`));
  body.appendChild(stage);
  setTimeout(() => { if (!run.answered) play._fire(); }, 350);   /* [tune] autoplay-on-entry */
  body.appendChild(el(`<div class="prompt">${r.target.q}</div>`));
  const opts = shuffle(r.target.options.slice());
  const choices = el(`<div class="choices"></div>`);
  // D5 — THE FLIGHT (machine-family r6, solved; fragile to "improvements", built exactly):
  // the REAL played-line is inserted at its destination, invisible but occupying true space,
  // while the stage gives up exactly its height in the same frame (net zero, nothing moves).
  // The hero flies alone (420ms, transform-only, scale measured from true rects); the words
  // rise in AFTER landing (200ms); the flown icon is removed and the real component becomes
  // visible (nothing hand-styled survives the landing); only then does the stage's leftover
  // height collapse so the choices glide up once. Reduced motion: the fade.
  const flight = after => {
    const hero = stage.querySelector(".ac-speaker");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seat = el(`<div class="played-line show"></div>`);
    const seatCtl = audioControl(() => speak(r.es));
    const seatWords = el(`<span>${r.es}</span>`);
    seat.appendChild(seatCtl); seat.appendChild(seatWords);
    stage.parentElement.insertBefore(seat, stage);
    const seatSpk = seatCtl.querySelector(".ac-speaker") || seatCtl;
    if (reduced || !hero) {
      stage.style.display = "none";
      if (after) after();
      return;
    }
    seatSpk.style.visibility = "hidden";
    seatWords.style.visibility = "hidden"; seatWords.style.opacity = "0";
    seatWords.style.transform = "translateY(4px)";
    seatWords.style.transition = "opacity 200ms ease, transform 200ms cubic-bezier(.2,.7,.3,1)";
    // freeze the composite: the stage gives up exactly the seat's FOOTPRINT (height + its
    // vertical margins - rects exclude margins, and the 10px gap read as a mid-flight nudge)
    const scs = getComputedStyle(seat);
    const seatH = seat.getBoundingClientRect().height + (parseFloat(scs.marginTop) || 0) + (parseFloat(scs.marginBottom) || 0);
    const lH = stage.getBoundingClientRect().height;
    stage.classList.add("frozen");
    stage.style.height = Math.max(0, lH - seatH) + "px";
    const hint = stage.querySelector(".hint"); if (hint) hint.style.opacity = "0";
    // measured flight between two true states
    const box = body; box.style.position = "relative";
    const boxRect = box.getBoundingClientRect();
    const hRect = hero.getBoundingClientRect();
    const tRect = seatSpk.getBoundingClientRect();
    hero.classList.add("flying");
    hero.style.left = (hRect.left - boxRect.left) + "px";
    hero.style.top = (hRect.top - boxRect.top) + "px";
    hero.style.width = hRect.width + "px"; hero.style.height = hRect.height + "px";
    box.appendChild(hero);
    const scale = tRect.height / hRect.height;
    const dx = tRect.left - hRect.left, dy = tRect.top - hRect.top;
    setTimeout(() => {
      hero.style.transformOrigin = "top left";
      hero.style.transform = `translate(${dx}px,${dy}px) scale(${scale})`;
    }, 30);
    setTimeout(() => {
      seatSpk.style.visibility = "";
      hero.remove();
      seatWords.style.visibility = "";
      setTimeout(() => { seatWords.style.opacity = "1"; seatWords.style.transform = "none"; }, 20);
      setTimeout(() => {
        stage.style.height = "0px"; stage.style.paddingTop = "0"; stage.style.paddingBottom = "0";
        if (after) after();
      }, 120);
    }, 470);
  };
  const resolve = miss => {
    run.answered = true;
    if (!miss && r.reuseId) recordExposure(r.reuseId);
    if (miss) run.wrong++;
    q.esOnStage = true; q.noAudio = true;
    clearFooter();
    flight(() => resolveCorrect({ es: r.es, en: r.en }, q, { yoursNow: false, restored: false, strengthAfter: 0, miss }));
  };
  opts.forEach(o => {
    const c = el(`<button class="choice">${o.t}</button>`);
    c.addEventListener("click", () => {
      if (run.answered) return;
      run.answered = true;                                 // lock immediately; the sequences below own the beat
      if (o.ok) {
        c.classList.add("correct"); playSound("correct"); haptic("correct");
        [...choices.children].forEach(x => { if (x !== c) x.classList.add("dim"); });
        resolve(false);
      } else {
        // D4: YOUR pick wears wrong-then-release (900ms → dim), THEN the correct washes and
        // the reveal flies — never an instant auto-select
        haptic("wrong"); c.classList.add("wrong");
        setTimeout(() => {
          c.classList.remove("wrong"); c.classList.add("dim");
          [...choices.children].forEach((x, i) => {
            if (opts[i].ok) x.classList.add("correct");
            else if (x !== c) x.classList.add("dim");
          });
          resolve(true);
        }, 900);
      }
    });
    choices.appendChild(c);
  });
  body.appendChild(choices);
  const ef = footer(``);                               // the escape lives in the exit zone here too (Tom: it was missing)
  listenEscape(ef, q);
}

/* ----- type the translation (English → Spanish) ----- */
function renderType(q) {
  const item = q.item;
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Type it in Spanish</div>`));
  coldEffortNote(body);                                // §4c.5 one-time cold-production framing
  body.appendChild(el(`<div class="prompt">${item.en}</div>`));
  body.appendChild(el(`<div class="prompt-sub">Accents and capitals don't matter.</div>`));
  const input = el(`<input class="text-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Escribe aquí…">`); _noAutofill(input);
  body.appendChild(input);
  setTimeout(() => input.focus(), 50);
  const f = footer(`<button class="btn" id="check" disabled>Check</button>`);
  input.addEventListener("input", () => { $("#check").disabled = !input.value.trim(); });
  const submit = () => { if (!run.answered && input.value.trim()) gradeTyped(input.value, item); };
  input.addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
  f.querySelector("#check").addEventListener("click", submit);
}

/* ----- listen & type ----- */
function renderListen(q) {
  const item = q.item;
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Type what you hear</div>`));
  coldEffortNote(body);                                // §4c.5 one-time cold-production framing
  const pe = presentEs(item);                          // §4b.3: may play a natural variant (grading accepts it)
  // §5.4: 0.75× slower replay is scaffolding — using it (slow=true) means this rep doesn't earn the `native` axis
  const play = audioControl(slow => { if (slow) q.slow = true; slow ? speak(pe.text, 0.55) : speak(pe.text); }, { speed: true });
  // sound is the centerpiece (item 7): hero size variant, centered, replay hint below
  const stage = el(`<div class="listen-stage"></div>`);
  stage.appendChild(play);
  const hint = el(`<div class="hint">Tap to hear it again</div>`);
  stage.appendChild(hint);
  body.appendChild(stage);
  setTimeout(() => play._fire(), 350);                 // [tune] autoplay-on-entry
  const input = el(`<input class="text-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Escribe en español…">`); _noAutofill(input);
  body.appendChild(input);
  setTimeout(() => input.focus(), 50);
  // resolution: the typed input MATURES to canonical es in place (forgiveness silent);
  // the en sits adjacent below (adjacency law); the hero control keeps the replay
  q.esOnStage = true; q.noAudio = true;
  q.onResolve = () => { input.readOnly = true; input.blur(); input.value = item.es; hint.remove(); };
  // "Can't tell, skip" RETIRED (ruling 2026-07-24): the escape covers modality, the honest
  // miss + rung-down covers difficulty — a skip denied the engine its signal
  const f = footer(`<button class="btn" id="check" disabled>Check</button>`);
  listenEscape(f, q);
  input.addEventListener("input", () => { $("#check").disabled = !input.value.trim(); });
  input.addEventListener("keydown", e => { if (e.key === "Enter" && input.value.trim() && !run.answered) gradeTyped(input.value, item); });
  f.querySelector("#check").addEventListener("click", () => { if (!run.answered && input.value.trim()) gradeTyped(input.value, item); });
}

/* ----- speak it (M4): say the phrase aloud; Web Speech recognition, lenient match (§7.4).
   "I can't speak now" swaps to type-the-translation — an equally-hard cold rep for the same item,
   so a user in a quiet room / on a bus is never blocked and still gets a real production credit. ----- */
function speechMatch(heard, item) {
  const h = norm(heard).split(/\s+/).filter(Boolean);
  return [item.es].concat(item.variants || []).some(t => {   // ≥70% token overlap with any accepted form
    const ts = norm(t).split(/\s+/).filter(Boolean);
    return ts.length && ts.filter(w => h.includes(w)).length / ts.length >= 0.7;
  });
}
function renderSpeak(q) {
  const Rec = (typeof window !== "undefined") && (window.SpeechRecognition || window.webkitSpeechRecognition);
  if (!Rec) { q.type = "type_translation"; return renderType(q); }        // unsupported → type instead
  const item = q.item;
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Say it in Spanish</div>`));
  body.appendChild(el(`<div class="prompt">${item.en}</div>`));
  const status = el(`<div class="prompt-sub" id="spk-status">Tap the mic and say it aloud.</div>`);
  body.appendChild(status);
  body.appendChild(el(`<button class="mic-btn" id="mic">${icon("microphone", 30)}</button>`));
  const f = footer(`<button class="btn grey" id="cant">I can't speak right now</button>`);

  const mic = $("#mic");
  let done = false, active = null, watchdog = null;
  const stopRec = () => {
    if (watchdog) { clearTimeout(watchdog); watchdog = null; }
    if (active) { try { active.abort(); } catch (_) {} active = null; }
    mic.classList.remove("live");
  };
  // equally-hard substitute: retype the current slot as a cold typed rep (same production axis).
  // The escape ALWAYS works: it kills any live recognizer first (a hung "Listening…" was
  // blocking the exit — Tom, 2026-07-24)
  f.querySelector("#cant").addEventListener("click", () => { stopRec(); done = true; q.type = "type_translation"; renderQuestion(); });

  mic.addEventListener("click", () => {
    if (run.answered || done) return;
    if (active) { stopRec(); status.textContent = "Tap the mic and say it aloud."; return; }   // tap while live = stop, never stack
    const rec = new Rec();
    active = rec;
    rec.lang = (typeof activePack === "function" ? activePack().tts : "es-MX");
    rec.interimResults = false; rec.maxAlternatives = 3;
    mic.classList.add("live"); status.textContent = "Listening…";
    // watchdog: some engines (iOS PWA) never fire onend — after 8s a silent hang resets cleanly
    watchdog = setTimeout(() => { if (!done && !run.answered) { stopRec(); status.textContent = "Didn't catch that, tap to try again."; } }, 8000);
    rec.onresult = e => {
      if (rec !== active) return;                  // a stopped/superseded recognizer never grades
      done = true; stopRec();
      const alts = [...e.results[0]].map(r => r.transcript);
      status.textContent = `Heard: “${alts[0]}”`;
      grade(alts.some(a => speechMatch(a, item)), item);
    };
    rec.onerror = () => { if (rec === active) { stopRec(); status.textContent = "Didn't catch that, tap to try again."; } };
    rec.onend = () => { if (rec === active) { stopRec(); if (!done && !run.answered) status.textContent = "Tap the mic and say it aloud."; } };
    try { rec.start(); } catch (_) { stopRec(); status.textContent = "Didn't catch that, tap to try again."; }
  });
  q.onResolve = () => stopRec();                   // leaving the slot never leaves a hot mic
}

/* ----- fill in the blank ----- */
function renderFill(q) {
  const item = q.item;
  const clean = w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "");
  const words = item.es.split(" ");
  // §4b.1 blank rotation: blank a KEYWORD (the content word that carries meaning), rotating which
  // one across exposures so repeated encounters test different keywords. Multi-word keywords (e.g.
  // "por favor") don't match a single token, so we fall back to the longest-word heuristic — no regression.
  const kws = (item.keywords || []).map(k => norm(k));
  let idxs = words.map((w, i) => i).filter(i => kws.includes(norm(clean(words[i]))));
  // §4b.2 blank-count progression: one blank is the entry mode; after 2 correct one-blank passes,
  // blank TWO keywords (if the phrase has ≥2). One-blank stays the workhorse the learner meets most.
  const learn = state.learn && state.learn[itemId(item)];
  if (idxs.length >= 2 && ((learn && learn.fill1) || 0) >= 2) { q.blanks = 2; return renderFillTwo(q, item, words, clean, idxs.slice(0, 2)); }
  q.blanks = 1;
  if (!idxs.length) idxs = words.map((w, i) => i).filter(i => clean(words[i]).length >= 4);
  const idx = idxs.length ? idxs[(exposuresOf(item) || 0) % idxs.length] : Math.floor(Math.random() * words.length);
  const raw = words[idx];
  const lead = (raw.match(/^[¿¡("«]+/) || [""])[0];
  const trail = (raw.match(/[?!).,;:"»]+$/) || [""])[0];
  const answer = raw.slice(lead.length, raw.length - trail.length);
  const shown = words.map((w, i) => i === idx ? `${lead}<span class="blank">_____</span>${trail}` : w).join(" ");
  // distractors: prefer single-word content words (keywords) from same-CATEGORY items, then this
  // lesson's words near the answer's length, then anywhere (legacy) — so options are plausibly wrong.
  const tags = item.tags || [];
  const sameTag = x => tags.length && (x.tags || []).some(t => tags.includes(t));
  const wordsFrom = arr => [...new Set(arr.flatMap(x => x.es.split(" ").map(clean)))]
    .filter(w => norm(w) !== norm(answer) && w.length >= 3);
  const kwsFrom = arr => [...new Set(arr.flatMap(x => (x.keywords || []).map(clean)))]
    .filter(w => /^\S+$/.test(w) && norm(w) !== norm(answer) && w.length >= 3);
  let otherWords = kwsFrom((ALL_ITEMS || []).filter(sameTag));       // same-category content words
  if (otherWords.length < 3) { const lw = wordsFrom(run.lesson.items); otherWords = lw.filter(w => Math.abs(w.length - answer.length) <= 3); if (otherWords.length < 3) otherWords = lw; }
  if (otherWords.length < 3) otherWords = wordsFrom(ALL_ITEMS);
  const options = shuffle([answer, ...sample(otherWords, 2)]);   // 3 options (ruling 4; the last 4-option residue - Tom's catch 2026-08-03)

  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Fill in the blank</div>`));
  body.appendChild(el(`<div class="prompt es-stage-line">${shown}</div>`));
  body.appendChild(el(`<div class="cue-meaning">${item.en}</div>`));   // cue grammar: the meaning is the instruction, content scale (Tom 2026-08-02)
  const choices = el(`<div class="choices"></div>`);
  options.forEach(opt => {
    const c = el(`<button class="choice">${opt}</button>`);
    c.addEventListener("click", () => {
      if (run.answered) return;
      [...choices.children].forEach(ch => ch.classList.add(ch.textContent === answer ? "correct" : (ch === c ? "wrong" : "dim")));
      const ok = opt === answer;
      if (!ok) {                                   // §5.2b: word-level confusion log → sound-choice remediation
        const st = learnState(itemId(item));
        if (st) { st.conf = (st.conf || []).slice(-2); st.conf.push(opt); }
      }
      grade(ok, item);
    });
    choices.appendChild(c);
  });
  body.appendChild(choices);
}
// §4b.2 two-blank fill: two keyword slots filled from one word bank (2 answers + 2 distractors).
function renderFillTwo(q, item, words, clean, blankIdxs) {
  const body = $("#qbody");
  const part = raw => { const lead = (raw.match(/^[¿¡("«]+/) || [""])[0], trail = (raw.match(/[?!).,;:"»]+$/) || [""])[0]; return { lead, trail, core: raw.slice(lead.length, raw.length - trail.length) }; };
  const answers = blankIdxs.map(i => part(words[i]).core);
  const shown = words.map((w, i) => {
    const bi = blankIdxs.indexOf(i); if (bi < 0) return w;
    const p = part(w); return `${p.lead}<span class="fillslot" data-slot="${bi}"></span>${p.trail}`;
  }).join(" ");
  body.appendChild(el(`<div class="qtype">Fill in the blanks</div>`));
  const prompt = el(`<div class="prompt es-stage-line">${shown}</div>`); body.appendChild(prompt);
  body.appendChild(el(`<div class="cue-meaning">${item.en}</div>`));   // cue grammar: the meaning is the instruction, content scale (Tom 2026-08-02)
  const tags = item.tags || [], na = answers.map(a => norm(a));
  const kwsFrom = arr => [...new Set(arr.flatMap(x => (x.keywords || []).map(clean)))].filter(w => /^\S+$/.test(w) && !na.includes(norm(w)) && w.length >= 3);
  let distract = kwsFrom((ALL_ITEMS || []).filter(x => (x.tags || []).some(t => tags.includes(t))));
  if (distract.length < 2) distract = [...new Set((ALL_ITEMS || []).flatMap(x => x.es.split(" ").map(clean)))].filter(w => !na.includes(norm(w)) && w.length >= 3);
  const bankWords = shuffle([...answers, ...sample(distract, 2)]);
  const bank = el(`<div class="bank"></div>`); body.appendChild(bank);
  const slotEls = [...prompt.querySelectorAll(".fillslot")];
  const fill = {};
  slotEls.forEach((se, bi) => se.addEventListener("click", () => {
    if (run.answered || fill[bi] == null) return;
    const w = fill[bi]; delete fill[bi]; se.textContent = ""; se.classList.remove("filled");
    const t = [...bank.children].find(b => b.textContent === w && b.classList.contains("used")); if (t) t.classList.remove("used"); refresh();
  }));
  const nextEmpty = () => slotEls.findIndex((_, bi) => fill[bi] == null);
  bankWords.forEach(w => {
    const tile = el(`<button class="word">${w}</button>`);
    tile.addEventListener("click", () => {
      if (run.answered || tile.classList.contains("used")) return;
      const bi = nextEmpty(); if (bi < 0) return;
      fill[bi] = w; tile.classList.add("used"); slotEls[bi].textContent = w; slotEls[bi].classList.add("filled"); refresh();
    });
    bank.appendChild(tile);
  });
  const f = footer(`<button class="btn" id="check" disabled>Check</button>`);
  function refresh() { $("#check").disabled = slotEls.some((_, bi) => fill[bi] == null); }
  f.querySelector("#check").addEventListener("click", () => {
    if (run.answered) return;
    grade(slotEls.every((_, bi) => norm(fill[bi] || "") === norm(answers[bi])), item);
  });
}

/* ----- tap to build ----- */
// §1b.4: tokens the learner has mastered "everywhere" — a stripped token in ≥3 items at exposures ≥5
// (e.g. "por favor" after heavy use). Pre-placing these keeps a build's difficulty on its NEW words.
function _masteredTokens() {
  const strip = w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "");
  const count = new Map();
  (ALL_ITEMS || []).forEach(it => {
    if (exposuresOf(it) < 5) return;
    [...new Set(it.es.toLowerCase().split(/\s+/).map(strip).filter(Boolean))].forEach(t => count.set(t, (count.get(t) || 0) + 1));
  });
  const set = new Set(); count.forEach((n, t) => { if (n >= 3) set.add(t); }); return set;
}
function renderBuild(q) {
  const item = q.item;
  const strip = w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "") || w;
  const original = item.es.split(" ");            // with punctuation + caps → shown in the built line
  const bankWords = original.map(strip);          // stripped → tiles (no positional giveaway) + grading
  const display = i => (i === 0 ? bankWords[i].charAt(0).toLowerCase() + bankWords[i].slice(1) : bankWords[i]);  // hide "word 1" cap
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Build the sentence</div>`));
  body.appendChild(el(`<div class="prompt">${item.en}</div>`));
  const ans = el(`<div class="build-answer"></div>`);
  const bank = el(`<div class="bank"></div>`);
  const target = () => bankWords.join(" ").toLowerCase();

  // §1b.4 scaffolded build: pre-place mastered chunks in position; the learner assembles only the new
  // words. (Builds never set the `production` axis in recordAnswer, so an easy scaffolded build can't
  // fake cold production — graduation still needs a typed rep. §1b.4 credit-weighting is satisfied.)
  const mastered = _masteredTokens();
  const scaffold = new Set(original.map((_, i) => i).filter(i => mastered.has(bankWords[i].toLowerCase())));
  const novel = original.map((_, i) => i).filter(i => !scaffold.has(i));
  const useScaffold = scaffold.size > 0 && novel.length > 0 && novel.length < original.length;

  if (useScaffold) {
    body.appendChild(el(`<div class="prompt-sub">The words you know are placed, add the rest.</div>`));
    body.appendChild(ans); body.appendChild(bank);
    const slotOf = {};                            // novel position -> slot element
    const fill = {};                              // novel position -> placed bank index (tile's original idx)
    original.forEach((w, i) => {
      if (scaffold.has(i)) { ans.appendChild(el(`<span class="word locked">${w}</span>`)); return; }
      const s = el(`<span class="slot" data-i="${i}"></span>`);
      s.addEventListener("click", () => {                       // tap a filled slot → return the tile
        if (run.answered || fill[i] == null) return;
        const bi = fill[i]; delete fill[i]; s.textContent = ""; s.classList.remove("filled");
        bank.querySelector(`.word[data-i="${bi}"]`).classList.remove("used"); refresh();
      });
      slotOf[i] = s; ans.appendChild(s);
    });
    const nextEmpty = () => novel.find(i => fill[i] == null);
    shuffle(novel.slice()).forEach(bi => {
      const tile = el(`<button class="word" data-i="${bi}">${display(bi)}</button>`);
      tile.addEventListener("click", () => {
        if (run.answered || tile.classList.contains("used")) return;
        const sp = nextEmpty(); if (sp == null) return;
        fill[sp] = bi; tile.classList.add("used");
        slotOf[sp].textContent = original[bi]; slotOf[sp].classList.add("filled"); refresh();
      });
      bank.appendChild(tile);
    });
    const f = footer(`<button class="btn" id="check" disabled>Check</button>`);
    function refresh() { $("#check").disabled = novel.some(i => fill[i] == null); }
    f.querySelector("#check").addEventListener("click", () => {
      if (run.answered) return;
      const built = original.map((w, i) => scaffold.has(i) ? bankWords[i] : bankWords[fill[i]]).join(" ").toLowerCase();
      grade(built === target(), item);
    });
    return;
  }

  // ---- standard build: all tiles in the bank, appended in order ----
  body.appendChild(el(`<div class="prompt-sub">Tap the words in order.</div>`));
  body.appendChild(ans); body.appendChild(bank);
  const chosen = [];
  shuffle(original.map((_, i) => i)).forEach(i => {
    const tile = el(`<button class="word" data-i="${i}">${display(i)}</button>`);
    tile.addEventListener("click", () => {
      if (run.answered || tile.classList.contains("used")) return;
      tile.classList.add("used"); chosen.push(i);
      const slot = el(`<button class="word">${original[i]}</button>`);
      slot.addEventListener("click", () => {
        if (run.answered) return;
        tile.classList.remove("used"); slot.remove();
        chosen.splice(chosen.indexOf(i), 1); refreshCheck();
      });
      ans.appendChild(slot); refreshCheck();
    });
    bank.appendChild(tile);
  });
  const f = footer(`<button class="btn" id="check" disabled>Check</button>`);
  function refreshCheck() { $("#check").disabled = chosen.length !== original.length; }
  f.querySelector("#check").addEventListener("click", () => {
    if (run.answered) return;
    const built = chosen.map(i => bankWords[i]).join(" ").toLowerCase();
    grade(built === target(), item);
  });
}

/* renderMatch/onMatchTap (the old text-match warm-up board) DELETED 2026-07-21 —
   unreachable in live sessions; pairs (audio × en) is the review board now (~39 lines). */

/* ===== §7.1 exercise batch (2026-07-20): pairs, the close, sound choice, audio cloze,
   ear build, the reply. All content-agnostic templates; artifact captions are the canonical
   spec (design/pairs-exercise.html, design/the-close.html, design/exercise-variants.html). ===== */

// split a machine frame around its ___ slot; pull the filler out of a full phrase.
// Case-insensitive match, original casing preserved (frames are authored lowercase).
function _frameParts(frame, es) {
  const cut = frame.indexOf("___"); if (cut < 0) return null;
  const pre = frame.slice(0, cut), post = frame.slice(cut + 3);
  const le = es.toLowerCase();
  if (!le.startsWith(pre.toLowerCase()) || !le.endsWith(post.toLowerCase())) return null;
  if (es.length <= pre.length + post.length) return null;
  return {
    pre: es.slice(0, pre.length),
    post: post.length ? es.slice(es.length - post.length) : "",
    filler: es.slice(pre.length, es.length - post.length)
  };
}
// the shared en shell of a frame family ("Where is " ___ "?") — computed from the
// members' en strings (longest common prefix + suffix), never authored.
function _enShell(items) {
  const ens = items.map(it => it.en).filter(Boolean);
  if (ens.length < 2) return null;
  let p = ens[0], s = ens[0];
  for (const e of ens) {
    let i = 0; while (i < p.length && i < e.length && p[i] === e[i]) i++; p = p.slice(0, i);
    let j = 0; while (j < s.length && j < e.length && s[s.length - 1 - j] === e[e.length - 1 - j]) j++; s = s.slice(s.length - j);
  }
  // shell must break at a word boundary: a mixed family ("Where is" + "Where's") collapses
  // the prefix mid-word and composes garbage ("Wherethis?") — degenerate shells are refused
  if (p && !/[\s]$/.test(p)) return null;
  return (p.length + s.length) ? { pre: p, post: s } : null;
}
function _fillerEn(shell, en) {
  if (!shell || !en) return null;
  if (!en.startsWith(shell.pre) || !en.endsWith(shell.post) || en.length <= shell.pre.length + shell.post.length) return null;
  return en.slice(shell.pre.length, en.length - shell.post.length);
}
// small gold speaker glyph + animated bars for FLAT cards (glyph color law §3.7:
// flat cards carry the gold glyph; raised gold buttons carry the dark one).
function _cardAudioHtml() {
  return `<span class="pc-glyph">${icon('speaker', 16)}</span><span class="pbars" aria-hidden="true"><span></span><span></span><span></span></span>`;
}
function _cardPlay(card, es) {
  speak(es);
  card.classList.add("playing");
  clearTimeout(card._pt); card._pt = setTimeout(() => card.classList.remove("playing"), 1100);
}

/* ----- pairs (§7.1): 4 audio × 4 en, the review-block workhorse. Matched pairs settle
   PRESSED-IN (discrete objects reaching done — never fusion); on the 4th match THE REUNION
   composes the board into paired rows (FLIP, one pair at a time); collective "4 stronger"
   whisper (multi-item board: no per-item ring). Mismatch dims briefly: no red, no shake. ----- */
/* PROTOTYPE for the exercise-variants session (Tom, 9/12; STAGED journey-1): "finish the
   sentence and pick which word is right" - the phrase's authored context sentence in English
   above, the Spanish sentence with the phrase blanked below, three Spanish choices from the
   lesson. Uses the pack's existing contextEs/contextEn. Chat rules the real shape. */
/* find a phrase inside its context sentence, case- and accent-insensitively, and return the
   span in the RAW string (norm() drops characters, so its indices never map back - the
   "por favor r" bug, Tom 9/12). Letters/digits compare normalized; everything else literal. */
function _findSpan(context, phrase) {
  const toks = s => { const out = []; for (let i = 0; i < s.length; i++) { const ch = s[i]; const n = norm(ch); if (n.length) out.push({ n, i }); } return out; };
  const c = toks(context), p = toks(phrase);
  if (!p.length) return null;
  for (let s = 0; s + p.length <= c.length; s++) {
    let ok = true;
    for (let k = 0; k < p.length; k++) if (c[s + k].n !== p[k].n) { ok = false; break; }
    if (ok) return [c[s].i, c[s + p.length - 1].i + 1];
  }
  return null;
}
function contextChoiceFeasible(item) {
  return !!(item.contextEs && item.contextEn && _findSpan(item.contextEs, item.es));
}
/* THE ANCHORED LAYOUT (staged journey-1; Tom's ruling 9/13, measured off Duolingo): the exercise
   portion starts 16% down the screen; the tappable things center on a line (choices 63%, tile
   bank 73%); build assembles on two faint baselines at 47% and 53%. Percentages are of the
   viewport, so the body learns its own offset (--qtop) and the stylesheet subtracts it. */
function _anchor(body) {
  body.classList.add("anchored");
  const top = body.getBoundingClientRect().top + (window.scrollY || 0);
  // WHOLE POINTS (STAGED whole-points, 12/14): the offset is kept exact, not rounded, so that an anchor rounded to a whole point of the screen
  // (styles.css) lands on that point whatever part-point the body itself starts on. Rounded, the body's own fraction leaked into every block.
  body.style.setProperty("--qtop", (isStaged("whole-points") ? top.toFixed(3) : Math.round(top)) + "px");
  // the top line never sits under the Stronger whisper: its 16% anchor is a share of the screen, the whisper hangs a fixed distance under
  // the ring, so on a short phone (or one with a tall notch) the two met (Tom 10/5). The line takes whichever is lower.
  const st = document.getElementById("q-stick");
  if (st) body.style.setProperty("--top-min", Math.round(st.getBoundingClientRect().bottom + (window.scrollY || 0) + 8) + "px");
}
/* SIGNS AS SIGNS (Tom 9/26; STAGED "sign-plates"): a read session shows its word as a PLATE (door plate on the dark theme, enamel on the
   light one). The card: plate, meaning, where you'd see it. The rungs: read the sign then act (a situation, two actions) · which sign do
   you follow (a need, three plates) · read the sign, pick its meaning. Days: the plates are timetables in the 24-hour clock with three
   fixed answers. The Spanish on screen is only the sign; nothing depends on sound. */
function platesOn(lesson) { return !!(lesson && lesson.plates && isStaged("sign-plates")); }
function plateHtml(text, cls) { return `<span class="plate${cls ? " " + cls : ""}">${text}</span>`; }
function tableHtml(tb) { return `<div class="plate tt"><div class="tt-head">Horario</div>${tb.rows.map(r => `<div class="tt-row"><span class="tt-day">${r[0]}</span><span class="tt-hrs">${r[1]}</span></div>`).join("")}</div>`; }
function _signChoices(labels, okIndex, item, onPick) {
  const choices = el(`<div class="choices"></div>`);
  labels.forEach((lab, i) => {
    const c = el(`<button class="choice">${lab}</button>`);
    c.addEventListener("click", () => {
      if (run.answered) return;
      const ok = i === okIndex;
      [...choices.children].forEach((ch, j) => ch.classList.add(j === okIndex ? "correct" : (ch === c ? "wrong" : "dim")));
      if (!ok) setTimeout(() => { c.classList.remove("wrong"); c.classList.add("dim"); }, 900);
      if (onPick) onPick(ok);
      grade(ok, item);
    });
    choices.appendChild(c);
  });
  return choices;
}
function renderSignAct(q) {
  const item = q.item, body = $("#qbody"), a = item.act;
  _anchor(body);
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">Read the sign</div>`));
  const plate = el(`<div class="plate-stage">${plateHtml(item.es)}</div>`);
  top.appendChild(plate);
  top.appendChild(el(`<div class="act-sit">${a.sit}</div>`));
  body.appendChild(top);
  q.grownBelow = true; q.esOnStage = true; q.noEn = true; q.noAudioRow = !isStaged("sign-voice");   // sign-voice (Tom 12/30, SHIPPED v779): the speaker a wrong answer's sheet has, after a right one too
  const answers = el(`<div class="answers at63"></div>`);
  answers.appendChild(_signChoices(a.opts, a.ok, item, ok => { if (ok) plate.querySelector(".plate").classList.add("confirmed"); }));
  body.appendChild(answers);
}
function renderSignWhich(q) {
  const item = q.item, body = $("#qbody");
  _anchor(body);
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">Which sign?</div>`));
  top.appendChild(el(`<div class="act-sit need">${item.need}</div>`));
  body.appendChild(top);
  q.grownBelow = true; q.esOnStage = true; q.noEn = true; q.noAudioRow = !isStaged("sign-voice");
  const pool = (q.pool && q.pool.length ? q.pool : run.lesson.items).filter(x => x !== item && norm(x.es) !== norm(item.es));
  const opts = shuffle([item, ...sample(pool, Math.min(2, pool.length))]);
  const choices = el(`<div class="choices plates"></div>`);
  opts.forEach(opt => {
    const c = el(`<button class="choice">${plateHtml(opt.es, "sm")}</button>`);
    c.addEventListener("click", () => {
      if (run.answered) return;
      const ok = opt === item;
      [...choices.children].forEach(ch => ch.querySelector(".plate").classList.add(ch.textContent.trim() === item.es ? "confirmed" : (ch === c ? "wrong" : "dim")));
      grade(ok, item);
    });
    choices.appendChild(c);
  });
  const answers = el(`<div class="answers at63"></div>`); answers.appendChild(choices); body.appendChild(answers);
}
const TABLE_ANSWERS = ["Go in", "Come back later", "Come back tomorrow"];   // what YOU do (Tom 9/28: "closed today" is not an action)   // the same three every time, never quoting the plate (Tom 9/26)
function renderSignTable(q) {
  const item = q.item, body = $("#qbody");
  _anchor(body);
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">Read the sign</div>`));
  const plate = el(`<div class="plate-stage">${tableHtml(q.table)}</div>`);
  top.appendChild(plate);
  top.appendChild(el(`<div class="act-sit long">${q.sit.sit}</div>`));
  body.appendChild(top);
  q.grownBelow = true; q.esOnStage = true; q.noEn = true; q.noAudioRow = true; q.noAudio = true;   // the ding only: the answer was read off digits and a day row, there is no Spanish to echo (Tom 9/29)
  const answers = el(`<div class="answers at63"></div>`);
  answers.appendChild(_signChoices(q.sit.opts || TABLE_ANSWERS, q.sit.ok, item, ok => { if (ok) plate.querySelector(".plate").classList.add("confirmed"); }));   // a friend's question carries its own answers
  body.appendChild(answers);
}
/* THE DAYS SET CARD (Tom 9/28, mock S1): the week on one card, tap a day to hear it, like the numbers set card */
function renderDaysSet(q) {
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Days</div>`));
  body.appendChild(el(`<div class="num-title">The seven days, as you'll read them on a door.</div>`));
  body.appendChild(el(`<div class="num-tap-hint">${icon("speaker", 15)}<span>Tap a day to hear it.</span></div>`));
  const grid = el(`<div class="num-grid days-grid"></div>`);
  q.items.forEach(it => {
    const c = el(`<button class="num-chip day-chip"><span class="n">${it.abbr || it.es[0]}</span><span class="w">${it.es}</span><span class="en">${it.en}</span></button>`);   // the posted letter in gold (mock S1-letter, Tom 9/28)
    c.addEventListener("click", () => { _chipHeard(c); speak(it.es); });
    grid.appendChild(c);
  });
  body.appendChild(grid);
  body.appendChild(el(`<div class="num-line">On a business hours sign they shrink to a letter. X is mi\u00e9rcoles.</div>`));   // Code's draft for chat
  run.exposed = run.exposed || new Set();
  q.items.forEach(it => { const id = itemId(it); if (!run.exposed.has(id)) { run.exposed.add(id); recordExposure(id); } });
  const f = footer(`<button class="btn" id="cont">Continue</button>`);
  f.querySelector("#cont").addEventListener("click", () => next());
}
/* THE WALL (Tom 9/28, mock G1): the closer for Signs. Every plate stays on screen, a station wall; the needs come one after another;
   tap the right plate, it dims; the wall thins as you go. One screen, no reshuffle: the skill is scanning. */
function renderSignWall(q) {
  const body = $("#qbody");
  _anchor(body);
  const asks = shuffle(q.items.filter(it => it.wall));
  const plates = shuffle(q.items.slice());
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">Find the sign for each one</div>`));   // Tom 9/28
  const need = el(`<div class="act-sit need"></div>`); top.appendChild(need);
  body.appendChild(top);
  const wall = el(`<div class="plates-grid wall${plates.length % 3 === 2 ? " last-two" : plates.length % 3 === 1 ? " last-one" : ""}"></div>`);   // equal-width plates on a 3-column grid (Tom 9/28, mock W1)
  const btns = new Map();
  plates.forEach(it => { const b = el(`<button class="choice">${plateHtml(it.es, "sm")}</button>`); btns.set(it, b); wall.appendChild(b); });
  const answers = el(`<div class="answers at63"></div>`); answers.appendChild(wall); body.appendChild(answers);
  let i = 0, wrongThis = false; const missed = new Set();
  const show = () => { need.textContent = asks[i].wall; wrongThis = false; };
  const finish = () => {
    playSound("correct");
    const barEl = document.querySelector(".pbar > i");
    if (barEl) { run.pct = Math.max(run.pct || 0, Math.round((run.idx + 1) / run.qs.length * 100)); barEl.style.width = run.pct + "%"; }
    need.textContent = missed.size ? `You found every sign. ${missed.size === 1 ? "One" : missed.size === 2 ? "Two" : missed.size === 3 ? "Three" : missed.size} took a second look.` : "You found every sign.";   // the ending lives in the need line at the top (Tom 9/28); the wall holds still
    const cf = footer(`<button class="btn" id="cont">Continue</button>`);
    let gone = false; cf.querySelector("#cont").addEventListener("click", () => { if (gone) return; gone = true; slideOut(next); });
  };
  plates.forEach(it => btns.get(it).addEventListener("click", () => {
    const b = btns.get(it); if (b.classList.contains("found") || i >= asks.length) return;
    if (it === asks[i]) {
      b.classList.add("found"); b.querySelector(".plate").classList.add("confirmed");   // the green edge and the ding, like every right answer; the plate then settles to a faded green (Tom 9/28)
      recordAnswer(itemId(it), !wrongThis, { mode: "wall" }); if (wrongThis) missed.add(it);
      playSound("correct"); i++;
      if (i >= asks.length) finish(); else show();
    } else {
      wrongThis = true; b.classList.add("shake-x"); setTimeout(() => b.classList.remove("shake-x"), 400); playSound("wrong");
    }
  }));
  show();
}
/* PUT THE WEEK IN ORDER (Tom 9/28, mock D1): the closer for Days. The seven plates scattered; tap them Monday first; each moves up into the row. */
function renderDaysOrder(q) {
  const body = $("#qbody");
  _anchor(body);
  const order = q.items.slice();            // the data holds the week in order
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">Put the week in order</div>`));
  top.appendChild(el(`<div class="act-sit need">Tap the days, Monday first.</div>`));
  const row = el(`<div class="order-row order-grid"></div>`); top.appendChild(row);
  body.appendChild(top);
  const pool = el(`<div class="plates-grid${order.length % 3 === 1 ? " last-one" : order.length % 3 === 2 ? " last-two" : ""}"></div>`);   // the pool and the row share one 3-column grid (Tom 9/28, mock K1)
  const btns = new Map();
  shuffle(order).forEach(it => { const b = el(`<button class="choice">${plateHtml(it.es, "sm")}</button>`); btns.set(it, b); pool.appendChild(b); });
  const answers = el(`<div class="answers at63"></div>`); answers.appendChild(pool); body.appendChild(answers);
  let i = 0, wrongThis = false; const missed = new Set();
  order.forEach(it => btns.get(it).addEventListener("click", () => {
    if (i >= order.length) return;
    if (it === order[i]) {
      const b = btns.get(it); b.classList.add("ghost");               // the supply rule: a taken plate leaves its slot behind, the pool holds still (Tom 9/28)
      const p = el(plateHtml(it.es, "sm confirmed")); row.appendChild(p);
      recordAnswer(itemId(it), !wrongThis, { mode: "order" }); if (wrongThis) missed.add(it);
      playSound("correct"); i++; wrongThis = false;
      if (i >= order.length) {
        playSound("correct");
        const barEl = document.querySelector(".pbar > i");
        if (barEl) { run.pct = Math.max(run.pct || 0, Math.round((run.idx + 1) / run.qs.length * 100)); barEl.style.width = run.pct + "%"; }
        pool.classList.add("recede");                                 // the empty pool fades
        top.querySelector(".act-sit").textContent = `The whole week, in order.${missed.size ? ` ${missed.size === 1 ? "One" : missed.size === 2 ? "Two" : missed.size === 3 ? "Three" : missed.size} took a second try.` : ""}`;   // one short line at the top (Tom 9/28)
        const cf = footer(`<button class="btn" id="cont">Continue</button>`);
        let gone = false; cf.querySelector("#cont").addEventListener("click", () => { if (gone) return; gone = true; slideOut(next); });
      }
    } else {
      wrongThis = true; const b = btns.get(it); b.classList.add("shake-x"); setTimeout(() => b.classList.remove("shake-x"), 400); playSound("wrong");
    }
  }));
}
function tableSituations(lesson) {
  const byDay = d => (lesson.items || []).find(it => norm(it.es) === norm(d)) || lesson.items[0];
  const out = [];
  shuffle((lesson.tables || []).slice()).forEach(tb => (tb.sits || []).forEach(s => out.push({ type: "sign_table", item: byDay(s.day), table: tb, sit: s, arc: true })));   // stories shuffled, beats in order (Tom 9/28)
  return out;
}
// an English context line that names the Spanish word itself ("A caña, please.") would give the blank away: the word's own English stands in (Tom 11/4)
function _cueEnMasked(item) {
  const en = item.contextEn || "", es = item.es || ""; if (!en || !es) return en;
  const re = new RegExp("(^|[^\\p{L}])" + es.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?=$|[^\\p{L}])", "iu");
  if (!re.test(en)) return en;
  const gloss = String(item.en || "").split(/\s*\(/)[0].trim() || "___";
  return en.replace(re, (m, pre) => pre + gloss);
}
function renderContextChoice(q) {
  const item = q.item, body = $("#qbody");
  const soundOff = run.soundOff || !("speechSynthesis" in window) || state.sound === false;
  _anchor(body);
  const top = el(`<div class="top"></div>`);
  if (q.heard && !soundOff) {                                              // listen and fill: the ear is the context (Tom 9/12)
    top.appendChild(el(`<div class="direction">Listen and fill in the blank</div>`));
    const play = audioControl(slow => { slow ? speak(item.contextEs, 0.55) : speak(item.contextEs); }, { speed: true });
    const row = el(`<div class="listen-stage inv-ask"></div>`); row.appendChild(play);
    row.appendChild(el(`<div class="hint">Tap to hear it again</div>`));
    top.appendChild(row);
    setTimeout(() => { if (!run.answered) play._fire(); }, 350);   /* [tune] autoplay-on-entry (Tom 9/12) */
    setTimeout(() => listenEscape($("#footer") || footer(``), q, { keep: true }), 0);   // "I can't listen right now" → the English-asked form
  } else {                                                                 // the English is the context (also the sound-off backup)
    top.appendChild(el(`<div class="direction">Fill in the blank</div>`));
    top.appendChild(el(`<div class="conv-cuewrap"><div class="cue-meaning conv-cue">${_cueEnMasked(item)}</div></div>`));
  }
  const span = _findSpan(item.contextEs, item.es) || [0, item.contextEs.length];
  const before = item.contextEs.slice(0, span[0]), after = item.contextEs.slice(span[1]);
  const filledText = item.contextEs.slice(span[0], span[1]);                   // the phrase as it appears in the sentence
  const mount = el(`<div class="frame-mount ctx-mount">${before}<span class="slot"><span class="dashes">\u2013 \u2013 \u2013</span></span>${after}</div>`);
  top.appendChild(mount);
  body.appendChild(top);
  const pool = (q.pool && q.pool.length ? q.pool : (run.lesson && run.lesson.items) || []).filter(x => x !== item && norm(x.es) !== norm(item.es) && norm(x.en || "") !== norm(item.en || ""));   // never fewer than three choices; never a second right answer (Tom 11/5)
  const opts = shuffle([item, ...sample(pool, Math.min(2, pool.length))]);
  const choices = el(`<div class="choices"></div>`);
  opts.forEach(opt => {
    const c = el(`<button class="choice">${opt.es}</button>`);
    c.addEventListener("click", () => {
      if (run.answered) return;
      const ok = opt === item;
      [...choices.children].forEach(ch => ch.classList.add(ch.textContent === item.es ? "correct" : (ch === c ? "wrong" : "dim")));
      if (!ok) setTimeout(() => { c.classList.remove("wrong"); c.classList.add("dim"); }, 900);
      mount.querySelector(".slot").innerHTML = `<span class="filled">${filledText}</span>`;
      q.esOnStage = true;
      grade(ok, item);
    });
    choices.appendChild(c);
  });
  const answers = el(`<div class="answers at63"></div>`);              // the middle choice sits on the 63% line
  answers.appendChild(choices);
  body.appendChild(answers);
}

/* ===== NUMBERS (Tom's strategy 2026-09-19/20, chat's rulings 9/20; STAGED "numbers-1") =====
   Numbers are an EAR skill: met as a set (one card), practised on ONE keypad whose digits never
   move (dialer order), so all the difficulty is Spanish. Three stimuli: heard -> digit · the run
   of three · the reverse keypad (the keys are the words). The heard price is a row of five bills.
   Silent: a single flashed word is a gimmick (reading is far easier than hearing), so the silent
   twin is THE RUN - three words in succession in ONE spot, chosen from the neighbors that really
   trip people, adaptive and never punishing. "Show it again" records a supported rep, never a fail. */
const NUM_NEIGHBORS = [[6, 7], [2, 10], [5, 50], [5, 100], [50, 100]];   // seis/siete · dos/diez · cinco/cincuenta · cinco/cien · cincuenta/cien (once, sesenta/setenta join in chapter 2)
const NUM_BILLS = [5, 10, 20, 50, 100];
const _numSilent = () => !!(run && run.soundOff) || !("speechSynthesis" in window) || state.sound === false;
const _numItems = () => { const seen = new Set(); return (ALL_ITEMS || []).filter(it => it.num != null && !it.price && !seen.has(it.num) && seen.add(it.num)); };   // chapter 1's thirteen: the tens and teens of chapter 2 (`price`) stay in their own sessions
const _numBy = n => _numItems().find(it => it.num === n);
function composeNumbers(lesson) {
  state.sessionSeq = (state.sessionSeq || 0) + 1; save();
  if (lesson.numbers === "prices" || lesson.numbers === "hour" || lesson.numbers === "past") return _applyFloor(_composePriceHour(lesson), lesson);   // chapter 2's four (chat 11/23, re-cut 11/29)
  const items = lesson.items.filter(it => it.num != null), by = n => items.find(it => it.num === n);
  const qs = [], pad = (it, extra) => Object.assign({ type: "num_pad", item: it, arc: true }, extra || {});
  if (items.some(it => exposuresOf(it) === 0)) qs.push({ type: "num_set", items, arc: true });          // met as a set, never a card per number
  const ctx = shuffle(items.filter(contextChoiceFeasible));
  const rungs = (from, n) => ctx.slice(from, from + n).map((it, k) => kitRungFor(lesson, it, items, from + k));   // how many: chat's contexts on the shipped rungs
  const bills = n => sample(items.filter(it => NUM_BILLS.includes(it.num)), n).map(it => pad(it, { bills: true }));
  const runs = n => Array.from({ length: n }, () => ({ type: "num_run", arc: true }));
  if (lesson.numbers === "ear") {
    // NUMBERS · 2, BY EAR (Tom 9/20): no new words, the ear's workout; runs lean on the neighbor pairs and grow to four
    qs.push(...runs(2), ...rungs(0, 3), ...bills(3), ...runs(3), ...rungs(3, 3), ...runs(3).map(q => Object.assign(q, { lap: true })));
    return _applyFloor(qs, lesson);
  }
  // NUMBERS · 1, MEET THEM: heard singles (a neighbor pair + three), the numeral board, the say keypad, two bills, three rungs
  const pair = sample(NUM_NEIGHBORS.filter(p => by(p[0]) && by(p[1])), 1)[0] || [items[0].num, items[1].num];
  shuffle([by(pair[0]), by(pair[1])].concat(sample(items.filter(it => !pair.includes(it.num)), 3))).forEach(it => qs.push(pad(it)));   // silent: they run as the flashed twin
  qs.push({ type: "pairs", mode: "numeral", items: sample(items, Math.min(7, items.length)), arc: true });
  sample(items.filter(it => it.num <= 10), 5).forEach(it => qs.push(pad(it, { reverse: true })));          // the saying side
  qs.push(...bills(2), ...rungs(0, 3));
  if (lesson.numbers === true) qs.push(...runs(3).map(q => Object.assign(q, { lap: true })));              // a pack with one numbers session keeps runs as its lap
  return _applyFloor(qs, lesson);
}
/* a session may CLOSE on heard prices (pack: `priceCloser: n`): the bills row, where numbers get used. Only numbers already met. */
function _priceCloser(lesson, qs) {
  if (!lesson.priceCloser || !isStaged("numbers-1")) return qs;
  const met = _numItems().filter(it => NUM_BILLS.includes(it.num) && exposuresOf(it) > 0);
  sample(met, lesson.priceCloser).forEach(it => qs.push({ type: "num_pad", item: it, bills: true, arc: true }));
  return qs;
}
function _numDone(q, goStrength) {                                     // the rep's exit: the bar advances, Continue waits at the bottom (Pacing Rule: the learner's tap)
  const barEl = document.querySelector(".pbar > i");
  if (barEl) { run.pct = Math.max(run.pct || 0, Math.round((run.idx + 1) / run.qs.length * 100)); barEl.style.width = run.pct + "%"; }
  if (goStrength) goStrength();
  let gone = false;
  const f = footer(`<button class="btn" id="cont">Continue</button>`);
  f.querySelector("#cont").addEventListener("click", () => { if (gone) return; gone = true; slideOut(next); });
}
function renderNumSet(q) {
  if (q.set) return _renderNumSetCard(q);
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Numbers</div>`));
  body.appendChild(el(`<div class="num-title">One to ten, and the bills.</div>`));
  if (!_numSilent()) body.appendChild(el(`<div class="num-tap-hint">${icon("speaker", 15)}<span>Tap a number to hear it.</span></div>`));   // one callout, not an icon per tile (Tom 9/20)
  const chip = it => {
    const c = el(`<button class="num-chip"><span class="n">${it.num}</span><span class="w">${it.es}</span></button>`);
    c.addEventListener("click", () => { _chipHeard(c); if (!_numSilent()) speak(it.es); });
    return c;
  };
  const grid = el(`<div class="num-grid"></div>`);
  q.items.filter(it => it.num <= 10).sort((a, b) => a.num - b.num).forEach(it => grid.appendChild(chip(it)));
  body.appendChild(grid);
  const hand = q.items.filter(it => it.num > 10).sort((a, b) => a.num - b.num);
  if (hand.length) {
    body.appendChild(el(`<div class="cue-label num-hand-label">In your hand</div>`));
    const row = el(`<div class="num-hand"></div>`); hand.forEach(it => row.appendChild(chip(it))); body.appendChild(row);
  }
  body.appendChild(el(`<div class="num-line">You will hear these far more than you say them.</div>`));
  if (_numSilent()) { body.appendChild(el(`<div class="num-status">Numbers are an ear skill. This one is better with sound on.</div>`)); run.numSilentNoted = true; }   // the door line: silent opens only
  run.exposed = run.exposed || new Set();
  q.items.forEach(it => { const id = itemId(it); if (!run.exposed.has(id)) { run.exposed.add(id); recordExposure(id); } });
  const f = footer(`<button class="btn" id="cont">Continue</button>`);
  f.querySelector("#cont").addEventListener("click", () => next());
}
const NUM_DELETE_SVG = `<svg viewBox="0 0 32 24" width="40" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.2 2.5h15.3a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H11.2a3 3 0 0 1-2.2-1L2.6 13.3a2 2 0 0 1 0-2.6L9 3.5a3 3 0 0 1 2.2-1Z"/><path d="m15.2 8.2 7.6 7.6m0-7.6-7.6 7.6"/></svg>`;   // the calculator's backspace: a tag pointing left with an x (Tom 9/20)
/* A RIGHT KEY SHOWS IT (Tom 1/2, STAGED "key-green"): "when tapping the numbers shouldnt the first number button show green if correct? And
   at least stay green for a little bit. I think it can decay and leave the last number the one that stays green". Every right tap before the
   last washes green and fades back (colours only); the last key holds its green as before (its timer is cleared where it lands). */
function _keyGreen(key) {
  if (!key || !isStaged("key-green")) return;
  key.classList.add("correct"); clearTimeout(key._gt); key._gt = setTimeout(() => key.classList.remove("correct"), 650);   /* [tune] */
}
function _numKeypad(kind, onTap, onDelete, sep) {                                     // ONE surface: the digits never move (1-2-3 / 4-5-6 / 7-8-9 / 0)
  if (kind === "bills") {
    const row = el(`<div class="bills"></div>`);
    NUM_BILLS.forEach(v => { const b = el(`<button class="nkey bill" data-v="${v}"><span>${v}</span></button>`); b.addEventListener("click", () => onTap(b, String(v))); row.appendChild(b); });
    return row;
  }
  const pad = el(`<div class="numpad"></div>`);
  [1, 2, 3, 4, 5, 6, 7, 8, 9, null, 0, onDelete ? "del" : null].forEach(d => {
    if (d === "del") { const k = el(`<button class="nkey delkey dim" aria-label="Delete">${NUM_DELETE_SVG}</button>`); k.addEventListener("click", () => onDelete(k)); pad.appendChild(k); return; }
    if (d === null && sep && !pad.querySelector(".sepkey")) {          // THE CORNER KEY (chat 11/23, Tom's pick 11/25: a key like the others): the pad's one empty corner, a comma for a price, a colon for the hour
      const k = el(`<button class="nkey sepkey" data-v="${sep}" aria-label="${sep === "," ? "Comma" : "Colon"}"><span class="g${sep === "," ? " comma" : ""}">${sep}</span></button>`);
      k.addEventListener("click", () => onTap(k, sep)); pad.appendChild(k); return; }
    if (d === null) { pad.appendChild(el(`<span class="nkey empty"></span>`)); return; }
    const word = kind === "words" ? ((_numBy(d === 0 ? 10 : d) || {}).es || "") : null;   // the reverse keypad: the keys are the words; diez takes the bottom key
    if (kind === "words" && !word) { pad.appendChild(el(`<span class="nkey empty"></span>`)); return; }
    const k = el(`<button class="nkey${word ? " wordkey" : ""}" data-v="${word || d}">${word || d}</button>`);
    k.addEventListener("click", () => onTap(k, String(word || d)));
    pad.appendChild(k);
  });
  return pad;
}
function renderNumPad(q) {
  const silent = _numSilent();
  if (!q.reverse && silent) { if (q.bills) return next(); q.type = "num_run"; return renderNumRun(q); }   // silent skips the singles and runs the flashed twin
  const item = q.item, body = $("#qbody"); _anchor(body);
  const top = el(`<div class="top"></div>`);
  if (q.reverse) {
    top.appendChild(el(`<div class="direction">Tap</div>`));
    top.appendChild(el(`<div class="conv-cuewrap"><div class="cue-meaning conv-cue">${item.en}</div></div>`));
  } else {
    top.appendChild(el(`<div class="direction">You hear</div>`));
    top.appendChild(el(`<div class="conv-cuewrap"><div class="cue-meaning conv-cue">${q.bills ? "Tap the bill" : "Tap the number"}</div></div>`));
    const play = audioControl(slow => { if (slow) q.slow = true; slow ? speak(item.es, 0.55) : speak(item.es); }, { speed: true });
    const row = el(`<div class="listen-stage inv-ask num-listen"></div>`); row.appendChild(play);
    row.appendChild(el(`<div class="hint">Tap to hear it again</div>`));
    top.appendChild(row);
    setTimeout(() => { if (!run.answered) play._fire(); }, 350);   /* [tune] autoplay-on-entry */
    setTimeout(() => listenEscape($("#footer") || footer(``), q, { keep: true }), 0);
  }
  const echo = el(`<div class="num-echo"></div>`); top.appendChild(echo);
  body.appendChild(top);
  const expected = q.reverse ? [item.es] : q.bills ? [String(item.num)] : String(item.num).split("");
  let pos = 0, wrong = 0, here = 0, giving = false; const given = new Set();
  const paint = () => { echo.innerHTML = q.reverse || q.bills ? "" : expected.map((d, i) => `<span class="${i < pos ? "in" : "ph"}${given.has(i) ? " given" : ""}">${i < pos ? d : "–"}</span>`).join(""); };
  paint();
  let land = null;
  const pad = _numKeypad(q.reverse ? "words" : q.bills ? "bills" : "digits", (key, val) => {
    if (run.answered || giving) return;
    if (q.reverse && !silent) speak(val);                              // a tapped word key speaks
    if (val === expected[pos]) land(key);
    else {
      wrong++; here++; haptic("wrong"); key.classList.add("vwrong");            // wrong-then-release: 900ms, then dim
      setTimeout(() => { key.classList.remove("vwrong"); if (expected.length === 1) key.classList.add("dim"); }, 900);
      // NEVER STUCK, ON EVERY KEYPAD (chat 11/29, STAGED prices-hour): three wrong taps on one spot and the app puts that one in. A digit goes
      // in dim; a one-tap answer (a word key, a bill) is shown on its own key. The rep was a miss from the first wrong tap.
      if (here >= 3 && isStaged("prices-hour")) { giving = true; setTimeout(() => { giving = false; if (!run || run.answered || !echo.isConnected) return; given.add(pos);
        const k = expected.length === 1 ? [...pad.querySelectorAll(".nkey")].find(x => x.dataset.v === expected[0]) || null : null; if (k) k.classList.remove("vwrong", "dim"); land(k); }, 600); }   /* [tune] */
    }
  });
  land = key => {
      pos++; here = 0; paint();
      if (pos < expected.length) { _keyGreen(key); return; }
      run.answered = true;
      const ok = wrong === 0, id = itemId(item); _recordSlotTime(q, ok);
      recordAnswer(id, ok, { mode: q.reverse ? "num_say" : "num_hear", scaffolded: !!q.slow });
      if (!ok) run.wrong++;                                            // a miss informs; it never re-serves in the session
      if (ok) playSound("correct"); haptic(ok ? "correct" : "wrong");
      if (key) { clearTimeout(key._gt); key.classList.add("correct"); }                           // the correct key washes green
      echo.innerHTML = q.reverse ? `<span class="rv">${item.num} <i>→</i> ${item.es}</span>` : `<span class="rv">${item.es} <i>→</i> ${item.num}</span>`;
      const st = state.learn && state.learn[id];
      _numDone(q, () => _setQStrength(st ? Math.round(itemStrength(st)) : 0, ok));
  };
  const answers = el(`<div class="answers ${q.bills ? "atbill" : "atpad"}"></div>`); answers.appendChild(pad); body.appendChild(answers);
}
function _numSilentNote(top) {                                       // said once per session when it opens with sound off (chat: the door line, silent opens only)
  if (!_numSilent() || run.numSilentNoted) return;
  run.numSilentNoted = true;
  top.appendChild(el(`<div class="num-status">Numbers are an ear skill. This one is better with sound on.</div>`));
}
function renderNumRun(q) {
  const silent = _numSilent(), body = $("#qbody"); _anchor(body);
  const pace = run.numPace = run.numPace || { ms: 450, len: 3, clears: 0 };   /* [tune] ~450ms a word (chat); tightens as runs clear */
  if (!q.seq) {                                                        // neighbors, never random: the pair that trips people + the rest; every number gets its turn
    const all = _numItems(), used = run.numUsed = run.numUsed || {};
    const use = it => (used[it.num] || 0);
    const pairs = shuffle(NUM_NEIGHBORS.filter(p => _numBy(p[0]) && _numBy(p[1]))).sort((a, b) => (use(_numBy(a[0])) + use(_numBy(a[1]))) - (use(_numBy(b[0])) + use(_numBy(b[1]))));
    const pair = pairs[0] || [];                                       // the least-used pair (cien was never in one, Tom 9/22)
    const rest = shuffle(all.filter(it => !pair.includes(it.num))).sort((a, b) => use(a) - use(b)).slice(0, Math.max(0, pace.len - pair.length));
    q.seq = shuffle(pair.map(_numBy).concat(rest)).slice(0, pace.len);
    if (q.item && !q.seq.includes(q.item)) q.seq[0] = q.item;          // a silent single becomes a run that still carries its number
    q.seq.forEach(it => { used[it.num] = use(it) + 1; });
  }
  const seq = q.seq, n = seq.length;
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">${silent ? "You read" : "You hear"}</div>`));
  top.appendChild(el(`<div class="conv-cuewrap"><div class="cue-meaning conv-cue">Tap all ${n === 4 ? "four" : "three"}, in order</div></div>`));
  let supported = false, playing = false;
  const spot = el(`<div class="num-spot off"></div>`);
  const flash = () => {                                                // ONE spot: each word replaces the last; the light turns on, never travels
    if (playing || run.answered) return; playing = true; let i = 0;
    const step = () => {
      if (run.answered) { playing = false; return; }
      if (i >= n) { spot.classList.add("off"); playing = false; return; }
      spot.textContent = seq[i].es; spot.classList.remove("off");
      setTimeout(() => { spot.classList.add("off"); i++; setTimeout(step, 120); }, pace.ms);
    };
    step();
  };
  if (silent) {
    top.appendChild(spot);
    const again = el(`<button class="num-again">Show it again</button>`);
    again.addEventListener("click", () => { if (playing || run.answered) return; supported = true; flash(); });   // a supported rep, never a fail
    top.appendChild(again);
    setTimeout(flash, 500);
  } else {
    const say = slow => speak(seq.map(it => it.es).join(", "), slow ? 0.55 : undefined);
    const play = audioControl(slow => { if (slow) supported = true; say(slow); }, { speed: true });
    const row = el(`<div class="listen-stage inv-ask num-listen"></div>`); row.appendChild(play);
    row.appendChild(el(`<div class="hint">Tap to hear it again</div>`));
    top.appendChild(row);
    setTimeout(() => { if (!run.answered) play._fire(); }, 350);
    setTimeout(() => listenEscape($("#footer") || footer(``), q, { keep: true }), 0);
  }
  const echo = el(`<div class="num-echo"></div>`); top.appendChild(echo);
  _numSilentNote(top);
  body.appendChild(top);
  const want = seq.map(it => String(it.num)), total = want.join("").length;
  let taps = "";
  const paint = () => { echo.innerHTML = Array.from({ length: total }, (_, i) => `<span class="${i < taps.length ? "in" : "ph"}">${i < taps.length ? taps[i] : "–"}</span>`).join("");
    const dk = pad && pad.querySelector(".delkey"); if (dk) dk.classList.toggle("dim", !taps.length || !!run.answered); };
  let pad = null;
  pad = _numKeypad("digits", (key, val) => {
    if (run.answered || playing) return;
    taps += val; paint();
    if (taps.length < total) return;
    run.answered = true;
    let at = 0; const okAt = want.map(w => { const got = taps.slice(at, at + w.length); at += w.length; return got === w; });
    const okAll = okAt.every(Boolean); _recordSlotTime(q, okAll);
    seq.forEach((it, i) => { const id = itemId(it); if (supported && okAt[i]) recordExposure(id); else recordAnswer(id, okAt[i], { mode: "num_run" }); });
    if (!okAll) run.wrong++;
    playSound(okAll ? "correct" : "wrong"); haptic(okAll ? "correct" : "wrong");
    // the reveal: the words with their digits; a missed position dims, the rest hold
    spot.remove(); const ag = top.querySelector(".num-again"); if (ag) ag.remove();
    echo.innerHTML = `<div class="rv-words">${seq.map((it, i) => `<span class="${okAt[i] ? "" : "miss"}">${it.es}</span>`).join(`<i>·</i>`)}</div>
      <div class="rv-digits">${seq.map((it, i) => `<span class="${okAt[i] ? "" : "miss"}">${it.num}</span>`).join(`<i>·</i>`)}</div>`;
    echo.classList.add("revealed");
    // adaptive, never punishing: tighter and longer as runs clear, easier after a miss
    if (okAll && !supported) { pace.clears++; pace.ms = Math.max(300, Math.round(pace.ms * 0.88)); if (pace.clears >= 2) pace.len = 4; }
    else if (!okAll) { pace.clears = 0; pace.ms = Math.min(700, Math.round(pace.ms * 1.2)); pace.len = 3; }
    pad.querySelector(".delkey").classList.add("dim");
    _numDone(q);
  }, () => { if (run.answered || playing || !taps.length) return; taps = taps.slice(0, -1); haptic("press"); paint(); });   // take back the last digit; the last tap still submits
  paint();
  const answers = el(`<div class="answers atpad"></div>`); answers.appendChild(pad); body.appendChild(answers);
}
/* ===== NUMBERS IN CHAPTER 2 (chat 11/23, docs/rulings-1123c-numbers.md; Tom's picks 11/25; STAGED "prices-hour") =====
   Three ear sessions on the same keypad: Prices you'll hear, Part 1 (the tens, y, con) and Part 2 (eleven to fifteen; the other teens, the
   twenties and ciento by ear), and The hour (a las, a la una, y media). ONE rep shape: a price or a time is said once and tapped in, with the
   corner key for its second part (a comma for the cents, a colon for the hour). A wrong tap does not go in; the last right tap finishes it.
   THE READOUT STARTS EMPTY (chat's law, Tom's pick): it never shows the shape of an answer the ear is being tested on. Dashes would give away
   the comma, and with it y against con. Chapter 1's Numbers keep their dashes.
   The pack holds every word and how they join (flow.numberSpeech); this only arranges them. A price never ends in one euro (uno changes
   before euros). A rep records against the one number word it leans on; the fused forms (dieciséis, veintidós, ciento) are heard only and record nothing. */
// A TAPPED CHIP HOLDS STILL (Tom 11/29, STAGED chips-still): the chip's "heard" class also matched a general `.heard` rule written 10/6 for the
// line under the mic (an 8px top margin, a 20px minimum height), so every tapped chip pushed its row and the rows under it down. Measured in
// the pane: 7 to 8px per tapped row. The fix resets those two on the chip; the dimmer word and its typeface on a tapped chip are left as they are.
// THE CARD MOVES WHILE A CHIP IS PRESSED (Tom's second recording 11/29, measured at 60 frames a second): everything inside #qbody sits 2 device
// pixels lower (1 higher on Prices · Part 1) for exactly as long as the finger is down; the progress bar, the arrows, and Continue do not move.
// Chromium's layout does not change at all when the press class goes on. #qbody is the one element the slide-in leaves pinned on its own
// layer (the qenter fill, styles.css). The read, not proven on a phone: the phone re-places that layer when a chip inside it starts to travel.
// Under chips-still, #qbody takes `qrest`: the slide-in lets go when it ends. Tom on his phone, v664: "it didn't move". The compare switch
// (a press without the travel) was never needed and is retired.
function _chipHeard(c) { c.classList.add("heard"); if (isStaged("chips-still")) c.classList.add("still"); }
const _numAny = n => (ALL_ITEMS || []).find(it => it.num === n);
const _numSpeech = () => ((activePack().flow || {}).numberSpeech) || { join: " y ", cents: " con ", hundred: "ciento", euros: "euros", fused: {}, hourOne: "a la una", hourAt: "a las ", half: " y media" };
function _numSay(n) {
  const sp = _numSpeech(), w = k => ((_numAny(k) || {}).es || String(k));
  if (n > 100) return sp.hundred + " " + _numSay(n - 100);
  if (sp.fused && sp.fused[n]) return sp.fused[n];
  if (_numAny(n)) return w(n);
  return w(Math.floor(n / 10) * 10) + sp.join + w(n % 10);
}
function _priceRep(euros, cents, o) {                                   // o: { item, drop, euroWord, gtk }
  o = o || {}; const sp = _numSpeech(), whole = cents == null, cc = whole ? "" : String(cents).padStart(2, "0");
  return { type: "num_entry", kind: "price", arc: true, euros, cents: whole ? null : cents,
    // "euros" (chat 11/29, amends 11/23): after a whole price (veinte euros), or between the euros and the cents in the full form
    // (tres euros con cincuenta). It never follows the cents, and the dropped-con form never carries it.
    say: _numSay(euros) + (whole ? (o.euroWord ? " " + sp.euros : "") : (o.drop ? " " : (o.euroWord ? " " + sp.euros : "") + sp.cents) + _numSay(cents)),
    expected: String(euros).split("").concat(whole ? [] : [","].concat(cc.split(""))), shown: euros + (whole ? "" : "," + cc) + "\u00a0\u20ac",
    item: o.item === undefined ? (_numAny(euros) || null) : o.item, gtk: o.gtk || null };
}
function _hourRep(h, half) {
  const sp = _numSpeech();
  return { type: "num_entry", kind: "hour", arc: true, hour: h, half: !!half, say: (h === 1 ? sp.hourOne : sp.hourAt + _numSay(h)) + (half ? sp.half : ""),
    expected: String(h).split("").concat([":"], half ? ["3", "0"] : ["0", "0"]), shown: h + ":" + (half ? "30" : "00"),
    item: (half && (ALL_ITEMS || []).find(it => it.half)) || _numAny(h) || null };   // y media is a tracked word (chat 11/29): a half-hour rep turns on it
}
function _composePriceHour(lesson) {
  const qs = [], items = lesson.items || [], lean = lesson.lean || [], notes = lesson.notes || {};
  if (lesson.set && (!(state.lessons && state.lessons[lesson.id]) || items.some(it => exposuresOf(it) === 0))) qs.push({ type: "num_set", set: lesson.set, lesson, items, arc: true });   // met as a set, on the first play; Part 2 has no card (chat 11/29)
  const pick = a => sample(a, 1)[0], unit = () => pick([2, 3, 4, 5, 6, 7, 8, 9]);
  const seen = new Set(), add = q => { const k = q.shown; if (seen.has(k)) return false; seen.add(k); qs.push(q); return true; };   // by the price itself, so 3,50 is not heard short and then in full
  const fresh = make => { for (let i = 0; i < 12; i++) if (add(make())) return; };          // never the same price twice in a sitting
  if (lesson.numbers === "hour") {
    // THE HOUR: the board (said against printed), then ten heard times: the three pairs that trip people, an hour against its half, two more halves
    qs.push({ type: "pairs", mode: "numeral", noRecord: true, boardLine: "Match each time to how it is said", boardEnd: lesson.boardEnd || null, arc: true, items: (lesson.board || []).map((p, i) => ({ id: "hourboard:" + i, es: p[0], num: p[1] })) });
    const pairs = shuffle(lean.slice()), others = shuffle([3, 4, 5, 8, 9, 10]);
    const pairReps = p => shuffle(p.slice()).map(h => _hourRep(h, false));
    const h0 = others[0];
    [pairReps(pairs[0] || [1, 11]), shuffle([_hourRep(h0, false), _hourRep(h0, true)]), pairReps(pairs[1] || [2, 12]),
     [_hourRep(others[1], true), _hourRep(pick([1, 2, 6, 7]), true)], pairReps(pairs[2] || [6, 7])].forEach(g => g.forEach(add));
    return qs;
  }
  if (lesson.numbers === "past") {
    // NUMBERS PAST TEN (chat 11/29, the re-cut): the eleven new words, plain. No y, no con, no euros, no price. The tens one at a time (the pack's
    // `together` pairs back to back: sesenta and setenta, cuarenta beside the owned cincuenta) · a board of the eight tens · the five teens one
    // at a time · a board of the teens beside treinta, cuarenta, cincuenta · then one of each pair that sounds alike. Repeats are the point here.
    const plain = n => ({ type: "num_entry", kind: "plain", arc: true, say: _numSay(n), expected: String(n).split(""), shown: String(n), item: _numAny(n) || null });
    const board = ns => ({ type: "pairs", mode: "numeral", arc: true, items: ns.map(_numAny).filter(Boolean) });
    const tog = lesson.together || [], inTog = new Set(tog.flat());
    shuffle(tog.map(pr => shuffle(pr.slice())).concat([30, 40, 50, 60, 70, 80, 90].filter(n => !inTog.has(n)).map(n => [n]))).forEach(g => g.forEach(n => qs.push(plain(n))));
    qs.push(board([20, 30, 40, 50, 60, 70, 80, 90]));
    shuffle([11, 12, 13, 14, 15]).forEach(n => qs.push(plain(n)));
    qs.push(board(shuffle([11, 12, 13, 14, 15, 30, 40, 50])));
    let last = null;
    shuffle(lean.slice()).forEach(pr => { const n = pr.includes(last) ? pr.find(x => x !== last) : pick(pr); last = n; qs.push(plain(n)); });   // never the same number twice running
    return qs;
  }
  const newTens = [30, 40, 60, 70, 80, 90], T = () => pick(newTens);
  const centsTen = () => pick([10, 20, 30, 40, 60, 70, 80, 90]);
  if (lesson.part !== 2) {
    // PART 1, HOW A PRICE IS BUILT (chat 11/29; every word already met in Numbers past ten): four joined with y (two lean on a unit and its
    // ten: treinta y tres) · three with con (one con cincuenta) · y against con, back to back (35, then 30,50) · two in the full form with euros
    // (tres euros con cincuenta) · three that mix y and con. "euros" also follows two of the five whole prices (about one in three).
    const ut = sample(lean.filter(p => p[0] < 10 && newTens.includes(p[1])), 2);
    ut.forEach((p, i) => add(_priceRep(p[1] + p[0], null, { item: _numAny(p[1]), euroWord: i === 1 })));
    fresh(() => { const t = T(); return _priceRep(t + unit(), null, { item: _numAny(t) }); });
    fresh(() => { const t = T(); return _priceRep(t + unit(), null, { item: _numAny(t), euroWord: true }); });
    add(_priceRep(unit(), 50, { item: _numAny(50) }));
    fresh(() => { const c = centsTen(); return _priceRep(unit(), c, { item: _numAny(c) }); });
    fresh(() => { const c = centsTen(); return _priceRep(pick([10, 20]), c, { item: _numAny(c) }); });
    const yc = pick(newTens.filter(t => !seen.has(_priceRep(t + 5, null).shown) && !seen.has(_priceRep(t, 50).shown))) || T();   // a ten whose 35 and 30,50 are both still unheard, so the pair always plays whole
    add(_priceRep(yc + 5, null, { item: _numAny(yc) })); add(_priceRep(yc, 50, { item: _numAny(yc) }));
    fresh(() => _priceRep(unit(), 50, { item: _numAny(50), euroWord: true }));
    fresh(() => { const c = centsTen(); return _priceRep(pick([10, 20]), c, { item: _numAny(c), euroWord: true }); });
    fresh(() => { const t = T(); return _priceRep(t + unit(), 50, { item: _numAny(t) }); });
    fresh(() => { const t = T(), c = centsTen(); return _priceRep(t + unit(), c, { item: _numAny(t) }); });
    fresh(() => { const t = T(), c = centsTen(); return _priceRep(t + unit(), c, { item: _numAny(c) }); });
    return qs;
  }
  // PART 2, THE HARDER ONES (chat 11/29; no intro card, its forms are met by ear): three of eleven to fifteen as whole prices (one with euros) ·
  // dos con cincuenta against doce con cincuenta · the other two teens with cents · dieciséis and diecisiete together · one twenty · ciento twice ·
  // con noventa y cinco · con left out twice, doce cincuenta first. "euros": three of the eight whole prices, and the full form with cents twice.
  const teens = shuffle([11, 12, 13, 14, 15]), wholeTeens = teens.slice(0, 3), centTeens = teens.slice(3);
  wholeTeens.forEach((n, i) => add(_priceRep(n, null, { euroWord: i === 1 })));
  shuffle([_priceRep(2, 50, { item: _numAny(2) }), _priceRep(12, 50, { item: _numAny(12) })]).forEach(add);
  const tcs = sample([20, 40, 60, 80], 2);
  add(_priceRep(centTeens[0], tcs[0], {}));                                             // heard again at the end with con left out
  add(_priceRep(centTeens[1], tcs[1], { euroWord: true }));
  const earE = pick([16, 17]);
  shuffle([16, 17]).forEach(n => add(_priceRep(n, null, { item: null, euroWord: n === earE })));
  add(_priceRep(pick([22, 23, 24, 25, 26, 27, 28, 29]), null, { item: null }));
  let hundredSaid = false;
  shuffle([pick([110, 112, 115]), pick([120, 130, 140, 150, 160, 170, 180, 190])]).forEach(n => { add(_priceRep(n, null, { item: null, gtk: hundredSaid ? null : notes.hundred, euroWord: hundredSaid })); hundredSaid = true; });
  add(_priceRep(pick([9, 16, 19, 24, 29]), 95, { item: _numAny(90), euroWord: true }));
  qs.push(_priceRep(12, 50, { item: _numAny(12), drop: true, gtk: notes.drop }));   // the note's own example, heard with con a few screens earlier
  qs.push(_priceRep(centTeens[0], tcs[0], { drop: true }));
  return qs;
}
function _renderNumSetCard(q) {                                          // the set card of a chapter 2 number session: the pack's title, chips, worked examples and line
  const body = $("#qbody"), L = q.lesson, set = q.set, hour = L.numbers === "hour", silent = _numSilent(), sp = _numSpeech();
  body.appendChild(el(`<div class="qtype">${hour ? "The hour" : "Numbers"}</div>`));
  body.appendChild(el(`<div class="num-title">${set.title}</div>`));
  if (!silent) body.appendChild(el(`<div class="num-tap-hint">${icon("speaker", 15)}<span>Tap a ${hour ? "time" : "number"} to hear it.</span></div>`));
  const chip = (n, w) => {
    const c = el(`<button class="num-chip"><span class="n">${n}</span><span class="w">${w}</span></button>`);
    c.addEventListener("click", () => { _chipHeard(c); if (!_numSilent()) speak(w); });
    return c;
  };
  const grid = el(`<div class="num-grid${hour ? " num-hours" : ""}"></div>`);
  if (hour) { for (let h = 1; h <= 12; h++) grid.appendChild(chip(h, h === 1 ? sp.hourOne : sp.hourAt + _numSay(h))); grid.appendChild(chip(":30", sp.half.trim())); }
  else if (L.numbers === "past") [20, 30, 40, 50, 60, 70, 80, 90].forEach(n => grid.appendChild(chip(n, _numSay(n))));   // the eight tens (veinte and cincuenta are owned), then the teens in one row of five (chat 11/29)
  else if (L.numbers !== "prices") q.items.slice().sort((a, b) => a.num - b.num).forEach(it => grid.appendChild(chip(it.num, it.es)));   // Prices · Part 1's card is its examples alone: every word on it is already met
  if (grid.children.length) body.appendChild(grid);
  if (L.numbers === "past") { const row = el(`<div class="num-teens"></div>`); [11, 12, 13, 14, 15].forEach(n => row.appendChild(chip(n, _numSay(n)))); body.appendChild(row); }
  if (set.examples && set.examples.length) { const ex = el(`<div class="num-ex"></div>`); set.examples.forEach(e => ex.appendChild(chip(e[0], e[1]))); body.appendChild(ex); }
  if (set.line) body.appendChild(el(`<div class="num-line">${set.line}</div>`));
  if (silent) { body.appendChild(el(`<div class="num-status">Numbers are an ear skill. This one is better with sound on.</div>`)); run.numSilentNoted = true; }
  run.exposed = run.exposed || new Set();
  q.items.forEach(it => { const id = itemId(it); if (!run.exposed.has(id)) { run.exposed.add(id); recordExposure(id); } });
  const f = footer(`<button class="btn" id="cont">Continue</button>`);
  f.querySelector("#cont").addEventListener("click", () => next());
}
function renderNumEntry(q) {
  const silent = _numSilent(), body = $("#qbody"); _anchor(body);
  const hour = q.kind === "hour", plain = q.kind === "plain", sep = hour ? ":" : plain ? null : ",";   // a plain number (Numbers past ten): no corner key, no euro sign
  const top = el(`<div class="top"></div>`);
  top.appendChild(el(`<div class="direction">${silent ? "You read" : "You hear"}</div>`));
  top.appendChild(el(`<div class="conv-cuewrap"><div class="cue-meaning conv-cue">${hour ? "Tap the time" : plain ? "Tap the number" : "Tap the price"}</div></div>`));
  let supported = false, playing = false;
  const spot = el(`<div class="num-spot phrase off"></div>`);
  if (silent) {                                                        // the flashed twin: the words, once, in the one spot; "Show it again" is a supported rep, never a fail
    const flash = () => { if (playing || run.answered) return; playing = true; spot.textContent = q.say; spot.classList.remove("off");
      setTimeout(() => { spot.classList.add("off"); playing = false; }, Math.max(900, q.say.split(" ").length * 420)); };   /* [tune] */
    top.appendChild(spot);
    const again = el(`<button class="num-again">Show it again</button>`);
    again.addEventListener("click", () => { if (playing || run.answered) return; supported = true; flash(); });
    top.appendChild(again);
    setTimeout(flash, 500);
  } else {
    const play = audioControl(slow => { if (slow) q.slow = true; slow ? speak(q.say, 0.55) : speak(q.say); }, { speed: true });
    const row = el(`<div class="listen-stage inv-ask num-listen"></div>`); row.appendChild(play);
    row.appendChild(el(`<div class="hint">Tap to hear it again</div>`));
    top.appendChild(row);
    setTimeout(() => { if (!run.answered) play._fire(); }, 350);   /* [tune] autoplay-on-entry */
    setTimeout(() => listenEscape($("#footer") || footer(``), q, { keep: true }), 0);
  }
  const echo = el(`<div class="num-echo entry"></div>`); top.appendChild(echo);
  _numSilentNote(top);
  body.appendChild(top);
  setTimeout(() => { const st = top.querySelector(".num-status"), pd = body.querySelector(".numpad"); if (st && pd && st.getBoundingClientRect().bottom > pd.getBoundingClientRect().top - 4) st.remove(); }, 0);   // a short phone has no room for the door line above the pad; the escape screen has just said it
  const expected = q.expected, answers = el(`<div class="answers atpad"></div>`);
  let pos = 0, wrong = 0, here = 0, giving = false; const given = new Set();
  // the readout starts EMPTY: only what was tapped, and for a price the euro sign waiting after it
  const paint = () => { echo.innerHTML = expected.slice(0, pos).map((d, i) => `<span class="in${d === sep ? " sep" : ""}${given.has(i) ? " given" : ""}">${d}</span>`).join("") + (hour || plain ? "" : `<span class="eur">${pos ? "&nbsp;" : ""}&euro;</span>`); };
  paint();
  let land = null;
  const pad = _numKeypad("digits", (key, val) => {
    if (run.answered || playing || giving) return;
    if (val === expected[pos]) land(key);
    else {
      wrong++; here++; haptic("wrong"); key.classList.add("vwrong");    // wrong-then-release, as the number screens do: it does not go in
      setTimeout(() => key.classList.remove("vwrong"), 900);
      // NEVER STUCK (Tom 11/26): three wrong taps on one spot and the app puts that one in, dim, and the learner goes on from there.
      // The rep was a miss from the first wrong tap, so nothing about the record changes.
      if (here >= 3) { giving = true; setTimeout(() => { giving = false; if (!run || run.answered || !echo.isConnected) return; given.add(pos); land(null); }, 600); }   /* [tune] */
    }
  }, null, sep);
  land = key => {
      pos++; here = 0; paint();
      if (pos < expected.length) { _keyGreen(key); return; }
      run.answered = true;
      const ok = wrong === 0; _recordSlotTime(q, ok);
      const id = q.item ? itemId(q.item) : null;
      if (id) { if (supported && ok) recordExposure(id); else recordAnswer(id, ok, { mode: "num_hear", scaffolded: !!q.slow }); }
      if (!ok) run.wrong++;                                            // a miss informs; it never re-serves in the session
      if (ok) playSound("correct"); haptic(ok ? "correct" : "wrong");
      if (key) { clearTimeout(key._gt); key.classList.add("correct"); }
      spot.remove(); const ag = top.querySelector(".num-again"); if (ag) ag.remove();
      echo.innerHTML = `<span class="rv">${q.say} <i>→</i> ${q.shown}</span>`;
      pad.querySelectorAll(".vwrong").forEach(k => k.classList.remove("vwrong"));   // a slip a moment ago does not stay red on the answer
      if (q.gtk) { const note = el(`<div class="res-note gtk num-note"><span class="cue-label note-label">Good to know</span>${q.gtk}</div>`); top.appendChild(note);
        if (note.getBoundingClientRect().bottom > pad.getBoundingClientRect().top - 6) answers.classList.add("gone"); }   // a short phone has no room for the note above the pad: the pad has done its job and steps aside
      const st = id && state.learn && state.learn[id];
      _numDone(q, id ? () => _setQStrength(st ? Math.round(itemStrength(st)) : 0, ok) : null);
  };
  answers.appendChild(pad); body.appendChild(answers);
}
function renderPairs(q) {
  const items = q.items;
  const numeral = q.mode === "numeral";            // numbers (rulings 2026-09-20): the numeral to its word, 7 to siete
  const reverse = q.mode === "reverse";            // a read session's lap (Tom 9/26): the meaning on the left, find the word
  const text = q.mode === "text" || numeral || reverse;      // (Tom, 9/12): the first board matches the WORDS - phrase to meaning, no audio
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">${q.boardLine ? q.boardLine : numeral ? "Match each number to its word" : reverse ? "Match each meaning to its word" : text ? "Match each phrase to its meaning" : "Match the sound to its meaning"}</div>`));
  const grid = el(`<div class="pairs${text ? " pairs-text" : ""}${items.length > 6 ? " pairs-fit" : ""}" style="--rows:${items.length}"></div>`);   // boards over six rows fit ONE screen (Tom 9/20: Signs scrolled, Continue clipped)
  const audioOrder = shuffle(items.map((_, i) => i));
  let enOrder = shuffle(items.map((_, i) => i));
  // at most ONE pair sits straight across (Tom 9/25): two columns shuffled apart average one across per board whatever its size, but a
  // quarter of boards land two or three and read as lazy; a cap of one keeps it honest without becoming a tell ("never across" would be one)
  for (let tries = 0; tries < 60 && enOrder.filter((v, i) => v === audioOrder[i]).length > 1; tries++) enOrder = shuffle(items.map((_, i) => i));
  for (let r = 0; r < items.length; r++) {
    const a = text
      ? el(`<button class="pcard es" data-idx="${audioOrder[r]}" data-side="audio"><span class="es-word">${numeral ? items[audioOrder[r]].num : reverse ? items[audioOrder[r]].en : items[audioOrder[r]].es}</span></button>`)
      : el(`<button class="pcard audio" data-idx="${audioOrder[r]}" data-side="audio">${_cardAudioHtml()}</button>`);
    const e = el(`<button class="pcard en" data-idx="${enOrder[r]}" data-side="en">${(numeral || reverse) ? items[enOrder[r]].es : items[enOrder[r]].en}</button>`);
    [a, e].forEach(c => c.addEventListener("click", () => tapCard(c)));
    grid.appendChild(a); grid.appendChild(e);
  }
  body.appendChild(grid);
  const even = isStaged("pairs-even"), fitAll = () => { if (even) [...grid.children].forEach(_fitCard); };   // STAGED pairs-even: a long text steps its letters down, the tile never grows
  fitAll();
  if (items.length > 6) requestAnimationFrame(() => {               // ONE screen, measured (Tom 9/20): the phone's top inset and any chip above the grid change the room, so the grid asks the screen
    const probe = el(`<div style="position:fixed;left:0;bottom:0;width:0;height:env(safe-area-inset-bottom);visibility:hidden"></div>`); document.body.appendChild(probe);
    const inset = probe.getBoundingClientRect().height || 0; probe.remove();
    const room = window.innerHeight - (grid.getBoundingClientRect().top + (window.scrollY || 0)) - (84 + inset) - 64;   // the Continue bar, then the all-set lines
    grid.style.setProperty("--pc-h", Math.max(36, Math.min(62, Math.floor(room / items.length - 6))) + "px");
    /* STAGED pairs-room (Tom 1/1, screenshots of an eight and a six: "i think for the 8 pairs we can give them more spacing right? i think
       theres room on the final view with the 8 words stronger and the continue button. 6 look better spaced out"). He is right. Measured:
       the sum above is taken from where the grid sits WHILE PLAYING, under its direction line, but in the finished view that line is gone
       (the grid rises 26 pt) and the closing lines need 47 pt, not 64; on his phone the finished eight left about 59 pt unused. So the
       room is now taken from the finished view: the grid's top less the direction line, the closing lines (10 above, 37 of lines, 13 of
       air; a written closing line may run to two), the Continue bar. The rows get a six's 10 pt between them when the tiles still come
       out 50 pt or more; a short phone keeps 6. Nothing sits under the grid while it is played, so the start view has the room too. */
    if (isStaged("pairs-room")) {
      const dir = body.querySelector(".qtype"), gt = grid.getBoundingClientRect().top, lift = dir ? Math.max(0, gt - dir.getBoundingClientRect().top) : 0;
      const avail = window.innerHeight - (gt + (window.scrollY || 0) - lift) - (84 + inset) - (q.boardEnd ? 76 : 60);
      const n = items.length, hFor = g => Math.floor((avail - g * (n - 1)) / n), gap = hFor(10) >= 50 ? 10 : 6;
      grid.style.rowGap = gap + "px";
      grid.style.setProperty("--pc-h", Math.max(36, Math.min(62, hFor(gap))) + "px");
    }
    fitAll();   // the tiles have their measured height now
  });
  // the first sound tile auto-plays on entry (Tom's ruling 2026-07-24): the board opens
  // with a voice, not silence — the learner hears tile 1 and starts hunting its meaning
  const firstAudio = text ? null : grid.querySelector('.pcard.audio');
  let sel = null, matched = 0;
  /* THE CHAIN (Tom 9/19, STAGED "pairs-chain"): the board hands you the sound. The tile that plays is already
     SELECTED, so the next tap is the meaning; after a match the next unmatched sound plays and selects itself;
     after a miss the same sound stays selected. The learner can still tap any other sound to take it instead. */
  const chain = !text && isStaged("pairs-chain");
  /* THE HAND (Tom 1/2, STAGED "pairs-hand"): "can we also have the non-sound matched pairs auto select the tile next on the left, but
     still allow people to select others as well. Will decrease a lot of taps". A words board does what the chain does, without a voice:
     the top left tile is in hand when the board opens, after a match the next unmatched left tile is (at once: nothing to wait for),
     after a miss the same one stays. Any other left tile can still be tapped to take it (the same-side swap in tapCard). */
  const hand = text && isStaged("pairs-hand");
  const handNext = () => cue(grid.querySelector('.pcard[data-side="audio"]:not(.matched)'), true);
  const cue = (card, silent) => {
    if (!card || run.answered || card.classList.contains("matched")) return;
    if (sel && sel !== card) { if (sel.dataset.side === "en") return; sel.classList.remove("sel"); }   // a meaning already in hand: leave the learner's choice alone
    sel = card; card.classList.add("sel");
    if (!silent) _cardPlay(card, items[+card.dataset.idx].es);
  };
  if (firstAudio && !q.labSolved) setTimeout(() => { if (run.answered) return; if (chain) cue(firstAudio); else _cardPlay(firstAudio, items[+firstAudio.dataset.idx].es); }, 350);   /* [tune] */
  if (hand && !q.labSolved) handNext();
  const missed = new Set();                       // audio items involved in a mismatch → low-weight outcome
  function tapCard(c) {
    const it = items[+c.dataset.idx];
    if (c.classList.contains("matched")) { if (c.dataset.side === "audio" && !text) _cardPlay(c, it.es); return; }
    if (run.answered) return;
    if (c.dataset.side === "audio" && !text) _cardPlay(c, it.es);
    if (!sel) { sel = c; c.classList.add("sel"); return; }
    if (sel === c) return;                        // re-tap: replay handled above, stay selected
    if (sel.dataset.side === c.dataset.side) { sel.classList.remove("sel"); sel = c; c.classList.add("sel"); return; }
    const a = sel.dataset.side === "audio" ? sel : c;
    const e = sel.dataset.side === "en" ? sel : c;
    const shown = i => norm(String(numeral ? items[i].es : items[i].en));
    if (a.dataset.idx === e.dataset.idx || shown(+a.dataset.idx) === shown(+e.dataset.idx)) {   // two cards that READ the same are the same answer (never mark a right match wrong)
      if (a.dataset.idx !== e.dataset.idx) { const twin = grid.querySelector(`.pcard[data-side="en"][data-idx="${a.dataset.idx}"]`); if (twin && !twin.classList.contains("matched")) { const t = twin.dataset.idx; twin.dataset.idx = e.dataset.idx; e.dataset.idx = t; } }
      [a, e].forEach(x => { x.classList.remove("sel"); x.classList.add("matched"); });
      // STAGED pairs-fade (Tom 1/1: "our matched pairs doesn't feel as simple and smooth as Duolingo's"): the pair shows green for half a
      // second, then BOTH cards step back (styles.css), so the board clears as it is played. Colours only, never opacity (iPhone rule).
      if (isStaged("pairs-fade")) { [a, e].forEach(x => x.classList.add("flash")); setTimeout(() => [a, e].forEach(x => x.classList.remove("flash")), 520); }
      const mi = items[+a.dataset.idx];
      if (!text) a.innerHTML = `<span class="pc-glyph">${icon('speaker', 16)}</span><span class="es-word">${mi.es}</span><span class="pbars" aria-hidden="true"><span></span><span></span><span></span></span>`;
      if (even && !text) _fitCard(a);   // the word just shown: fitted to the tile, which stays its size
      // no replay on a correct match (Tom's ruling 2026-07-24; the reveal shows the spelling,
      // the learner just HEARD the sound — replaying it slowed the board). Delta vs the pairs
      // artifact's "sound, meet spelling" caption: flag at next re-issue.
      haptic("correct");
      // the tune fits the board (Tom 11/6, STAGED "board-split"): the matches climb the major scale, spread over the board's length so the last
      // match lands the octave whatever the size (five pairs: do mi sol la do; eight: the whole scale). Before: whole tones, the octave on
      // the seventh match, every match past it holding the same note (a ten-pair board ended on four of them)
      const SCALE = [0, 2, 4, 5, 7, 9, 11, 12], n = items.length;
      const fitRate = n <= 1 ? 2 : Math.pow(2, SCALE[Math.round(Math.min(matched, n - 1) * 7 / (n - 1))] / 12);   // matched counts up after the ding: 0 on the first match, n-1 on the last
      const tuneKind = isStaged("pairs-tune") ? pairsVoice() : "";
      const chordTune = !!(tuneKind && CHORD_VOICES[tuneKind]);   // one of the chord voices (audio.js)
      const tuneRate = tuneKind && !chordTune ? Math.pow(2, pairsTune(n, tuneKind)[Math.min(matched, n - 1)] / 12) : 0;   // STAGED (Tom 12/31): a small tune, not a straight climb
      if (chordTune) {
        // STAGED pairs-soft (Tom 1/1): every match but the last plays the voice's quiet, short copy; the last pair keeps the full chord
        ensureChordClips(tuneKind, true);
        playSound("correct", { clip: pairsClip(n, matched, tuneKind) });   // the quiet chord; on the last pair, the ending
      }   // STAGED (Tom 12/31): a chord a match; the plain chime if the clip is not baked yet
      else playSound("correct", { rate: tuneRate || (isStaged("board-split") ? fitRate : isStaged("pairs-chain") ? Math.pow(2, (Math.min(matched, 7) - 1) / 6) : Math.pow(2, Math.min(matched, 6) / 6)) });   // the tune: whole tones, one per match. Staged (Tom 9/20): EIGHT notes, starting a tone lower, the octave on the 8th; boards past eight hold the octave
      // a clean pair is a real review rep; a missed one records at low weight [tune]:
      // exposure only, so the slip neither advances nor resets the item (§5, artifact caption)
      const id = itemId(mi);
      if (q.noRecord) { /* a board of phrases that are not items (the hour's): nothing to record */ } else if (missed.has(id)) recordExposure(id); else recordAnswer(id, true, { mode: "pairs" });
      matched++;
      if (matched === items.length) { run.answered = true; setTimeout(() => reunite(), 420); }
      else if (chain) setTimeout(() => { if (!sel) cue(grid.querySelector(".pcard.audio:not(.matched)")); }, 650);   /* [tune] after the ding */
    } else {
      missed.add(itemId(items[+a.dataset.idx]));
      run.wrong++;
      const s1 = sel, s2 = c;
      [s1, s2].forEach(x => { x.classList.remove("sel"); x.classList.add("miss"); });
      setTimeout(() => { s1.classList.remove("miss"); s2.classList.remove("miss"); if ((chain || hand) && !sel) cue(a, true); }, 450);   // the same sound stays in hand, no replay
    }
    sel = null;
    if (hand && !run.answered && !c.classList.contains("miss")) handNext();   // after a match: the next left tile, at once (a miss keeps its own, above)
  }
  // THE REUNION: the board composes itself into paired rows, one pair at a time,
  // top row first (FLIP, 420ms travel, 200ms stagger) — the scattered game becomes
  // the tidy study sheet. Sequential composes, simultaneous shuffles (§4.9).
  function reunite() {
    const cards = [...grid.children];
    const rects = new Map(cards.map(c => [c, c.getBoundingClientRect()]));
    items.forEach((_, i) => {
      const a = cards.find(x => x.dataset.side === "audio" && +x.dataset.idx === i);
      const e = cards.find(x => x.dataset.side === "en" && +x.dataset.idx === i);
      grid.appendChild(a); grid.appendChild(e);
    });
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      [...grid.children].forEach(c => {
        const first = rects.get(c), last = c.getBoundingClientRect();
        const dx = first.left - last.left, dy = first.top - last.top;
        if (dx || dy) { c.style.transform = `translate(${dx}px, ${dy}px)`; c.style.transition = "none"; }
      });
      void grid.offsetHeight;
      [...grid.children].forEach((c, i) => {
        c.style.transition = `transform 420ms cubic-bezier(.2,.7,.3,1) ${Math.floor(i / 2) * 200}ms` + (isStaged("pairs-fade") ? ", background-color 420ms ease, border-color 420ms ease, color 420ms ease" : "");   // the last pair still steps back while it travels
        c.style.transform = "";
      });
      setTimeout(() => [...grid.children].forEach(c => { c.style.transition = ""; }), 1100);
    }
    if (!(isStaged("pairs-soft") && isStaged("pairs-tune"))) playSound("correct");   // pairs-soft: the last pair's full chord IS the finish; the plain chime no longer follows it
    const clean = items.filter(it => !missed.has(itemId(it))).length;
    const barEl = document.querySelector(".pbar > i");
    if (barEl) { run.pct = Math.max(run.pct || 0, Math.round((run.idx + 1) / run.qs.length * 100)); barEl.style.width = run.pct + "%"; }
    const grown = el(`<div class="res-grown pairs-grown">
      ${clean && !q.noRecord ? `<div class="pairs-tick">${clean} stronger</div>` : ""}
      <div class="pairs-allset">${q.boardEnd ? q.boardEnd : q.boardLine ? q.boardLine + "." : numeral ? "Match every number to its word." : reverse ? "Match each meaning to its word." : text ? "Every phrase, matched to what it means." : (items.length === 4 ? "Match the four sounds to their meanings and spellings." : "Match each sound to its meaning and its spelling.")}</div>
      ${isStaged("pairs-chain") ? "" : `<button class="btn res-cont">Continue</button>`}
    </div>`);
    let gone = false; const go = () => { if (gone) return; gone = true; slideOut(next); };
    const rc = grown.querySelector(".res-cont"); if (rc) rc.addEventListener("click", go);
    else { const cf = footer(`<button class="btn" id="cont">Continue</button>`); cf.querySelector("#cont").addEventListener("click", go); }   // the bottom bar, never clipped under a tall board
    const dir = body.querySelector(".qtype"); if (dir) dir.remove();   // the direction has done its job; the closing line says it once (chat 9/25: one of the two, not both)
    body.appendChild(grown);
    setTimeout(() => grown.classList.add("show"), reduced ? 0 : 1050);
  }
  // a lab board shown already matched (labBoardN's third word): the finished view, with no playing and no sound, for judging its spacing
  if (q.labSolved) setTimeout(() => {
    if (run.answered) return;
    [...grid.children].forEach(c => { c.classList.remove("sel"); c.classList.add("matched"); if (c.dataset.side === "audio" && !text) { c.innerHTML = `<span class="pc-glyph">${icon('speaker', 16)}</span><span class="es-word">${items[+c.dataset.idx].es}</span><span class="pbars" aria-hidden="true"><span></span><span></span><span></span></span>`; if (even) _fitCard(c); } });
    matched = items.length; run.answered = true; reunite();
  }, 450);
}

/* ----- the close (§7.1): end-of-lesson ritual, cold typed, scaffold-free. Announced in
   flow by the gold THE CLOSE kicker; no interstitial. The machine is RUN here, never built.
   type "close" = the lesson's anchor item; type "close_swap" = a frame-swap variation the
   composer built (q.item is synthetic: the filler's id carrying the composed es/en). ----- */
function renderClose(q) {
  const item = q.item;
  const body = $("#qbody");
  body.appendChild(el(`<div class="close-kicker">THE CLOSE</div>`));
  body.appendChild(el(`<div class="close-prompt">${q.type === "close" ? `Say it in Spanish: “${item.en}”` : q.prompt}</div>`));
  if (q.swapHtml) body.appendChild(el(`<div class="swap-line">${q.swapHtml}</div>`));
  const wrap = el(`<div class="tiwrap es-stage"><span class="sweep3"></span></div>`);
  const input = el(`<input class="text-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Escribe aquí…">`); _noAutofill(input);
  wrap.insertBefore(input, wrap.firstChild);
  body.appendChild(wrap);
  setTimeout(() => input.focus(), 50);
  q.esOnStage = true;                              // the typed sentence is the es on stage (no-repeat §3.7)
  // the answer matures in place to the canonical form: accepted slips are corrected
  // silently by the reveal itself (es-always-reveals + silent forgiveness, both hold)
  q.onResolve = () => { input.value = item.es; input.readOnly = true; input.blur(); wrap.classList.add("swept"); };
  const f = footer(`<button class="btn" id="check" disabled>Check</button>`);
  input.addEventListener("input", () => { $("#check").disabled = !input.value.trim(); });
  const submit = () => {
    if (run.answered || !input.value.trim()) return;
    if (q.type === "close") return gradeTyped(input.value, item);
    const j = judgeTyped(input.value, item.es);        // composed sentence: graded as taught, no variants
    const extra = j.accent ? "Almost: watch the accent." : (j.typo ? "Close: mind the spelling." : null);
    finishGrade(j.ok, item, extra, input.value);
  };
  input.addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
  f.querySelector("#check").addEventListener("click", submit);
}

/* ----- sound choice (§7.1): a sentence with a blank + two audio options — which sound
   belongs? Wired to logged confusion pairs first (§5.2b, the mistake loop's targeted
   remediation), phonetic near-forms otherwise. The completed sentence IS the es reveal. ----- */
// candidate confusable words for a blanked word: logged confusions → close edit-distance
// keywords from the deck. Principled, never random (§7.1); null = infeasible this rep.
function _soundDistractor(item, answer) {
  const st = learnPeek(item);
  const na = norm(answer);
  const logged = ((st && st.conf) || []).filter(w => /^\S+$/.test(w) && norm(w) !== na);
  if (logged.length) return pick(logged);
  // phonetic near-forms need substance to be near anything: short function words are
  // infeasible (edit distance is meaningless at 2 letters), and a near-form must be
  // close in BOTH distance and length (cuenta/cuento, not no/baño)
  if (na.length < 4) return null;
  const clean = w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "");
  const pool = [...new Set((ALL_ITEMS || []).flatMap(x => (x.keywords || []).map(clean)))]
    .filter(w => /^\S+$/.test(w) && norm(w) !== na && w.length >= 4 && Math.abs(w.length - answer.length) <= 2);
  const scored = pool.map(w => ({ w, d: levenshtein(norm(w), na) })).filter(x => x.d >= 1 && x.d <= 2);
  if (!scored.length) return null;
  scored.sort((a, b) => a.d - b.d);
  return scored[0].w;
}
function renderSoundChoice(q) {
  const item = q.item;
  const clean = w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "");
  const words = item.es.split(" ");
  const kws = (item.keywords || []).map(k => norm(k));
  let idxs = words.map((w, i) => i).filter(i => kws.includes(norm(clean(words[i]))));
  if (!idxs.length) idxs = words.map((w, i) => i).filter(i => clean(words[i]).length >= 4);
  if (!idxs.length) { q.type = "mc_es2en"; return renderMC(q); }    // only function words → nothing worth blanking
  const idx = idxs[(exposuresOf(item) || 0) % idxs.length];        // §4b.1 blank rotation
  const raw = words[idx];
  const lead = (raw.match(/^[¿¡("«]+/) || [""])[0];
  const trail = (raw.match(/[?!).,;:"»]+$/) || [""])[0];
  const answer = raw.slice(lead.length, raw.length - trail.length);
  const distractor = _soundDistractor(item, answer);
  if (!distractor) { q.type = "mc_es2en"; return renderMC(q); }     // safety: no principled distractor
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Which sound completes it?</div>`));
  const shown = words.map((w, i) => i === idx ? `${lead}<span class="blank sc-blank" id="sc-blank">---</span>${trail}` : w).join(" ");
  body.appendChild(el(`<div class="prompt es-stage-line">${shown}</div>`));
  const opts = el(`<div class="audio-opts"></div>`);
  const pairAB = shuffle([{ w: answer, right: true }, { w: distractor, right: false }]);
  let sel = null;
  pairAB.forEach(o => {
    const c = el(`<button class="pcard sc-card">${_cardAudioHtml()}</button>`);
    c.addEventListener("click", () => {
      if (run.answered) { if (c.classList.contains("settled")) _cardPlay(c, o.w); return; }   // the settled reveal stays replayable
      _cardPlay(c, o.w);
      if (sel) sel.classList.remove("sel");
      sel = c; c.classList.add("sel");
      $("#check").disabled = false;
    });
    c._opt = o;
    opts.appendChild(c);
  });
  body.appendChild(opts);
  body.appendChild(el(`<div class="sc-hint">Tap to hear each. Pick the one that belongs.</div>`));
  // the first sound card auto-plays on entry (Tom's ruling 2026-07-24) — same voice-first
  // opening as the pairs board; the second card stays the learner's tap
  setTimeout(() => { if (!run.answered && opts.children[0]) _cardPlay(opts.children[0], pairAB[0].w); }, 350);   /* [tune] */
  q.esOnStage = true;                              // the filled sentence is the es reveal (no-repeat §3.7)
  q.earReveal = true;                              // sheetless: the CORRECT OPTION carries the reveal (wash + replayable)
  q.onResolve = () => {
    [...opts.children].forEach(c => {
      if (c._opt.right) {
        c.classList.remove("sel"); c.classList.add("settled");
        c.insertBefore(el(`<span class="es-word">${c._opt.w}</span>`), c.querySelector(".pbars"));
      } else c.classList.add("fade");
    });
    const b = document.getElementById("sc-blank");
    if (b) { b.textContent = answer; b.classList.add("filled"); }
  };
  const f = footer(`<button class="btn" id="check" disabled>Check</button>`);
  listenEscape(f, q);
  f.querySelector("#check").addEventListener("click", () => {
    if (run.answered || !sel) return;
    const ok = sel._opt.right;
    if (!ok) { const st = learnState(itemId(item)); if (st) { st.conf = (st.conf || []).slice(-2); st.conf.push(sel._opt.w); } }
    grade(ok, item);
  });
}

/* ----- audio cloze (§7.1): hear the whole phrase, type the missing word. Blank rotation
   picks the gap; silent forgiveness applies; the word fills the blank at resolution. ----- */
function renderAudioCloze(q) {
  const item = q.item;
  const clean = w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "");
  const words = item.es.split(" ");
  const kws = (item.keywords || []).map(k => norm(k));
  let idxs = words.map((w, i) => i).filter(i => kws.includes(norm(clean(words[i]))));
  if (!idxs.length) idxs = words.map((w, i) => i).filter(i => clean(words[i]).length >= 4);
  if (!idxs.length) idxs = words.map((w, i) => i);
  const idx = idxs[(exposuresOf(item) || 0) % idxs.length];        // §4b.1 blank rotation
  const raw = words[idx];
  const lead = (raw.match(/^[¿¡("«]+/) || [""])[0];
  const trail = (raw.match(/[?!).,;:"»]+$/) || [""])[0];
  const answer = raw.slice(lead.length, raw.length - trail.length);
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Listen, then type the missing word</div>`));
  const row = el(`<div class="bigspk"><span class="ac-mount"></span><span class="audio-hint">Hear the whole phrase</span></div>`);
  const play = audioControl(() => speak(item.es));
  row.querySelector(".ac-mount").replaceWith(play);
  body.appendChild(row);
  setTimeout(() => play._fire(), 350);
  const shown = words.map((w, i) => i === idx ? `${lead}<span class="blank sc-blank" id="sc-blank">---</span>${trail}` : w).join(" ");
  body.appendChild(el(`<div class="prompt es-stage-line">${shown}</div>`));
  const input = el(`<input class="text-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="La palabra que falta…">`); _noAutofill(input);
  body.appendChild(input);
  setTimeout(() => input.focus(), 50);
  q.esOnStage = true;                              // the completed sentence is the es reveal (no-repeat §3.7)
  q.earReveal = true;                              // sheetless: the fill-in-place settle IS the reveal
  q.onResolve = () => {
    input.readOnly = true; input.blur();
    const b = document.getElementById("sc-blank");
    if (b) { b.textContent = answer; b.classList.add("filled"); }
  };
  const f = footer(`<button class="btn" id="check" disabled>Check</button>`);
  listenEscape(f, q);
  input.addEventListener("input", () => { $("#check").disabled = !input.value.trim(); });
  const submit = () => {
    if (run.answered || !input.value.trim()) return;
    const j = judgeTyped(input.value, answer);
    const extra = j.accent ? "Almost: watch the accent." : (j.typo ? "Close: mind the spelling." : null);
    finishGrade(j.ok, item, extra, input.value);
  };
  input.addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
  f.querySelector("#check").addEventListener("click", submit);
}

/* ----- ear build (§7.1): audio only, NO English shown — assemble from tiles. Resolution
   fuses the assembly (becoming a sentence) and the MEANING arrives in the materialization.
   Distractor tiles are a difficulty dial on the scaffolded→cold axis: 1–2 early, 3–4 at
   strength [tune]; selected from confusion near-forms → same-frame fillers → structural
   twins — never random. Distractors must test the EAR, not process of elimination. ----- */
function _earDistractors(item, count) {
  const strip = w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "");
  const own = new Set(item.es.toLowerCase().split(/\s+/).map(strip).map(norm));
  const out = [];
  const push = w => { if (w && /^\S+$/.test(w) && !own.has(norm(w)) && !out.some(x => norm(x) === norm(w))) out.push(w); };
  const st = learnPeek(item);
  ((st && st.conf) || []).forEach(push);                                 // 1) logged confusion near-forms
  if (out.length < count && item.frame) {
    (ALL_ITEMS || []).filter(x => x !== item && x.frame === item.frame)  // 2) same-frame fillers
      .forEach(x => { const p = _frameParts(item.frame, x.es); if (p) p.filler.split(/\s+/).forEach(w => push(strip(w))); });
  }
  if (out.length < count) {
    const tags = item.tags || [];                                        // 3) structural twins: same-category
    const pool = [...new Set((ALL_ITEMS || [])                           //    keywords nearest in shape
      .filter(x => x !== item && tags.length && (x.tags || []).some(t => tags.includes(t)))
      .flatMap(x => (x.keywords || []).map(strip)))]
      .filter(w => /^\S+$/.test(w) && !own.has(norm(w)));
    sample(pool, count).forEach(push);
  }
  return out.slice(0, count);
}
function renderEarBuild(q) {
  const item = q.item;
  const strip = w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "") || w;
  const original = item.es.split(" ");
  const bankWords = original.map(strip);
  const display = i => (i === 0 ? bankWords[i].charAt(0).toLowerCase() + bankWords[i].slice(1) : bankWords[i]);
  // distractor count keys on the item's rung: scaffolded gets 1–2, cold gets 3–4 [tune §8t]
  const s = learnPeek(item);
  const cold = s && s.exposures >= 5 + (item.difficulty || 2);
  const dCount = cold ? 3 + Math.round(Math.random()) : 1 + Math.round(Math.random());
  const distractors = _earDistractors(item, dCount);
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">Build what you hear</div>`));
  const row = el(`<div class="bigspk"><span class="ac-mount"></span><span class="audio-hint">This one is listening only.</span></div>`);
  const play = audioControl(() => speak(item.es));
  row.querySelector(".ac-mount").replaceWith(play);
  body.appendChild(row);
  setTimeout(() => play._fire(), 350);
  const ans = el(`<div class="build-answer"></div>`);
  const bank = el(`<div class="bank"></div>`);
  body.appendChild(ans); body.appendChild(bank);
  const chosen = [];                               // indices into tiles[]
  const tiles = shuffle([
    ...original.map((_, i) => ({ w: bankWords[i], label: display(i), real: i })),
    ...distractors.map(w => ({ w, label: w.toLowerCase(), real: -1 }))
  ]);
  tiles.forEach((t, ti) => {
    const tile = el(`<button class="word">${t.label}</button>`);
    tile.addEventListener("click", () => {
      if (run.answered || tile.classList.contains("used")) return;
      tile.classList.add("used"); chosen.push(ti);
      const slot = el(`<button class="word">${t.real >= 0 ? original[t.real] : t.label}</button>`);
      slot.addEventListener("click", () => {
        if (run.answered) return;
        tile.classList.remove("used"); slot.remove();
        chosen.splice(chosen.indexOf(ti), 1); refresh();
      });
      ans.appendChild(slot); refresh();
    });
    bank.appendChild(tile);
  });
  q.earReveal = true;                              // sheetless: the assembled line's settle IS the reveal
  const f = footer(`<button class="btn" id="check" disabled>Check</button>`);
  listenEscape(f, q);
  function refresh() { $("#check").disabled = !chosen.length; }
  f.querySelector("#check").addEventListener("click", () => {
    if (run.answered) return;
    const built = chosen.map(ti => tiles[ti].w).join(" ").toLowerCase();
    grade(built === bankWords.join(" ").toLowerCase(), item);
  });
}

/* ----- the reply (§7.1): a cast voice speaks a local's line (standard audio control, 44px);
   the learner picks their RESPONSE from English meaning options — never es phrases (§7.0).
   The chosen reply's es arrives at resolution; its en stays on screen in the settled option.
   DORMANT until replyTo is authored (Phase-3); K3 "What locals say" is the seed corpus. ----- */
function renderReplyChat(q) {
  const item = q.item;
  const local = (ALL_ITEMS || []).find(x => x.id === item.replyTo || x.es === item.replyTo);
  if (!local) { q.type = "mc_es2en"; return renderMC(q); }           // safety: dangling replyTo
  const body = $("#qbody");
  body.appendChild(el(`<div class="scene-line">${q.scene || "They ask you."}</div>`));   // narrative, not a type label
  // the gloss is the answer to the comprehension work — hidden until the learner has
  // answered, then it materializes with the sweep drawing under the understood es line
  const bub = el(`<div class="bubble">
    <div class="who">${(local.cast || "A local").toUpperCase()}</div>
    <div class="line"><span class="ac-mount"></span><span class="es-txt">${local.es}<span class="sweep4"></span></span></div>
    <div class="en-gloss">${local.en}</div>
  </div>`);
  const play = audioControl(() => speak(local.es));
  bub.querySelector(".ac-mount").replaceWith(play);
  body.appendChild(bub);
  setTimeout(() => play._fire(), 400);
  q.onResolve = () => bub.classList.add("resolved");
  const { options } = mcOptions(item, true, q.pool && q.pool.length ? q.pool : run.lesson.items);
  const opts = el(`<div class="choices"></div>`);
  options.forEach(opt => {
    const c = el(`<button class="choice">${choiceLabel(opt)}</button>`);
    c.addEventListener("click", () => {
      if (run.answered) return;
      const ok = choiceLabel(opt) === choiceLabel(item.en);
      if (ok) { c.classList.add("got"); [...opts.children].forEach(o => { if (o !== c) o.classList.add("fade"); }); }
      grade(ok, item);
    });
    opts.appendChild(c);
  });
  body.appendChild(opts);
  q.esFootnote = true;   // the settled English option IS the meaning; es arrives as the 13px footnote line (no-repeat + footnote zone, §3.7)
}

/* ===== §7.1b letter rungs (design/letter-rungs.html, 2026-07-22): word_fill + phrase_fill.
   The production cliff's missing middle: orthography becomes yours letter by letter.
   Blanks are principled, never random (slip/conf telemetry first, trap heuristics after);
   forgiveness applies at the blank (a accepted where á is wanted, the slot settles the
   accent); completion always resolves — the exercise never dead-ends. ===== */
function _isVowelCh(c) { return "aeiouáéíóúü".includes(c.toLowerCase()); }
function _trapScore(text, i, learnRec) {
  const lc = text[i].toLowerCase();
  let s = 0;
  if ("áéíóúüñ".includes(lc)) s += 3;                                            // accents + ñ: the top trap
  if ("bvh".includes(lc)) s += 2;                                                // b/v confusion, silent h
  if (lc === "q" || (lc === "c" && text[i + 1] && "eiu".includes(text[i + 1].toLowerCase()))) s += 2;  // c/qu family
  if (text[i + 1] && text[i + 1].toLowerCase() === lc) s += 1.5;                 // doubled letters (ll, rr)
  if (_isVowelCh(text[i]) && text[i + 1] && _isVowelCh(text[i + 1])) s += 1;     // vowel clusters (ue/ie/ei)
  if (learnRec && (learnRec.slips || 0) > 0 && "áéíóúüñ".includes(lc)) s += 2;   // this learner's logged trap class
  if (learnRec && learnRec.conf) learnRec.conf.forEach(cf => {                   // letters where a logged confusion diverges
    const n1 = norm(cf), n2 = norm(text);
    if (n1[i] && n2[i] && n1[i] !== n2[i]) s += 1;
  });
  return s;
}
function _pickSlotIdx(text, learnRec, minSlots) {
  const letters = [];
  for (let i = 0; i < text.length; i++) if (/[a-záéíóúüñ]/i.test(text[i])) letters.push(i);
  const max = Math.max(minSlots || 1, Math.floor(letters.length * 0.4));         // never blank >40% of letters
  const cap = Math.min(max, Math.floor(letters.length * 0.4)) || 1;
  const scored = letters.map(i => ({ i, s: _trapScore(text, i, learnRec) + Math.random() * 0.3 }));
  scored.sort((a, b) => b.s - a.s);
  return new Set(scored.slice(0, Math.max(minSlots || 1, cap)).map(x => x.i));
}
function renderWordFill(q) { renderLetterFill(q, "word"); }
function renderPhraseFill(q) { renderLetterFill(q, "phrase"); }
function renderLetterFill(q, scale) {
  const item = q.item;
  const learnRec = learnPeek(item);
  // input is a rung dimension, not a new type: tray (scaffolded) retires to native keys
  // as the item strengthens (expertise reversal); +1.0 difficulty in the atlas model
  const exp = learnRec ? learnRec.exposures : 0;
  const keysMode = q.input === "keys" || (q.input !== "tray" && exp >= 5 + (item.difficulty || 2));
  q.input = keysMode ? "keys" : "tray";
  const body = $("#qbody");
  body.appendChild(el(`<div class="qtype">${scale === "word" ? "Complete the word" : "Complete the phrase"}</div>`));
  // target: word_fill takes the keyword (or the longest word); phrase_fill takes the phrase
  const clean = w => w.replace(/^[¿¡("«]+|[?!).,;:"»]+$/g, "");
  let text;
  if (scale === "word") {
    const words = _fillWords(item);                                // cognates never take the tray (Tom 9/7-3)
    const kws = (item.keywords || []).filter(k => /^\S+$/.test(k));
    text = kws.map(k => words.find(w => norm(clean(w)) === norm(k))).find(Boolean)
        || words.slice().sort((a, b) => clean(b).length - clean(a).length)[0] || item.es;
  } else text = item.es;
  const slotIdx = _pickSlotIdx(text, learnRec, scale === "phrase" ? 2 : 1);
  const line = el(`<div class="fill-line ${scale}"></div>`);
  const slots = [];
  const fixedChars = new Set();   // printed (non-slot) letters: taps matching them are neutral, never a miss
  let cursor = 0;
  text.split(/(\s+)/).forEach(part => {
    if (!part.length) return;
    if (/^\s+$/.test(part)) { line.appendChild(document.createTextNode(" ")); cursor += part.length; return; }
    const w = el(`<span class="lt"></span>`);
    for (let j = 0; j < part.length; j++) {
      const gi = cursor + j;               // true global index via running cursor
      const ch = part[j];
      if (slotIdx.has(gi)) {
        const want = ch;
        const accept = norm(want) !== want.toLowerCase() ? norm(want) : "";
        const sEl = el(`<span class="lslot" data-want="${want}" data-accept="${accept}"><span class="dashes">-</span></span>`);
        slots.push(sEl); w.appendChild(sEl);
      } else { w.appendChild(document.createTextNode(ch)); if (/[a-z\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1\u00fc]/i.test(ch)) fixedChars.add(norm(ch)); }
    }
    line.appendChild(w);
    cursor += part.length;
  });
  body.appendChild(line);
  body.appendChild(el(`<div class="fill-gloss">${item.en}</div>`));   // gloss rule: the screen holds es, the line holds en
  let nextSlot = 0, wrongTaps = 0, done = false;
  const slotWrong = new Array(slots.length).fill(0);   // three strikes on one slot: it fills itself (Tom, 9/7-5)
  const markNext = () => { slots.forEach(x => x.classList.remove("next")); if (nextSlot < slots.length) slots[nextSlot].classList.add("next"); };
  const acceptInput = (letter, tile) => {
    if (done || run.answered || nextSlot >= slots.length) return;
    const slot = slots[nextSlot];
    const want = slot.dataset.want;
    if (letter === want || letter.toLowerCase() === want.toLowerCase() || (slot.dataset.accept && norm(letter) === slot.dataset.accept)) {
      slot.textContent = want;                       // forgiveness: the slot settles the required letter
      slot.classList.add("filled");
      if (tile) tile.classList.add("spent");
      haptic("press");
      nextSlot++; markNext();
      if (nextSlot >= slots.length) { done = true; setTimeout(() => _finishFill(q, item, wrongTaps), 340); }
    } else {
      // already on the board (printed text or a settled slot)? Reading the word and tapping
      // a letter that is visibly there is not a slip - neutral, no flash (Tom, 8/19-3)
      const visible = new Set(fixedChars);
      for (let i = 0; i < nextSlot; i++) visible.add(norm(slots[i].dataset.want));
      if (visible.has(norm(letter))) { haptic("press"); return; }
      wrongTaps++;                                   // slip logged silently at resolve; no copy, no chastisement
      if (tile) { tile.classList.add("shake"); setTimeout(() => tile.classList.remove("shake"), 340); }
      slot.classList.add("wrongflash");
      setTimeout(() => slot.classList.remove("wrongflash"), 340);
      if (++slotWrong[nextSlot] >= 3) {              // the slot fills itself; the slip already counted, no letter-by-letter gate
        const w = want;
        setTimeout(() => { if (!done && !run.answered && slots[nextSlot] === slot) acceptInput(w, null); }, 360);
      }
    }
  };
  if (!keysMode) {
    // tray: needed letters (in slot order, duplicates kept) + slip-informed distractors.
    // Tray ruling (Tom, 2026-07-23, both scales): the tray offers BASE letters only —
    // never á and a side by side. The accent materializes when the right letter settles
    // the slot (green sweep, the existing forgiveness path).
    const wants = slots.map(s => norm(s.dataset.want));
    const distract = [];
    const traps = "bvhoue".split("").filter(c => !wants.some(x => x.toLowerCase() === c) && !fixedChars.has(c) && !distract.includes(c));
    while (distract.length < Math.min(3, 2 + Math.floor(wants.length / 2)) && traps.length) distract.push(traps.shift());
    const tray = el(`<div class="keytray"></div>`);
    shuffle([...wants, ...distract]).forEach(letter => {
      const b = el(`<button class="keytile">${letter}</button>`);
      b.addEventListener("click", () => acceptInput(letter, b));
      tray.appendChild(b);
    });
    body.appendChild(tray);
    q.onResolve = () => tray.classList.add("recede");
  } else {
    const aff = el(`<div class="kbd-affordance"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h.01M18 14h.01M9 14h6"/></svg>No letters offered at this rung. Use your keyboard.</div>`);
    body.appendChild(aff);
    const inp = el(`<input class="fill-hidden-input" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`);
    body.appendChild(inp);
    setTimeout(() => inp.focus(), 60);
    inp.addEventListener("keydown", e => { if (e.key.length === 1) { acceptInput(e.key, null); e.preventDefault(); } });
    body.addEventListener("click", () => { if (!done) inp.focus(); });
    q.onResolve = () => aff.classList.add("recede");
  }
  markNext();
  q.esOnStage = true; q.noEn = true; q.noAudioRow = true;   // the completed line is the surface; gloss already holds
  // the en. Row hidden but the phrase still SPEAKS at resolve (redundancy rule: sound meets
  // spelling; the fills were silently resolving — backlog 7/24-8)
}
/* graceful grading (the exercise never dead-ends): 0-1 wrong taps = pass (slips logged),
   2+ = a miss for SRS/re-ask purposes while still completing in place [tune] */
function _finishFill(q, item, wrongTaps) {
  run.answered = true;
  const id = itemId(item);
  const pre = id && state.learn && state.learn[id];
  const wasFading = !!(pre && pre.exposures >= 1 && itemStrength(pre) < RETENTION_FADE);
  const strengthBefore = pre ? itemStrength(pre) : 0;
  const pass = wrongTaps <= 1;
  _recordSlotTime(q, pass);
  recordAnswer(id, pass, { mode: q.type });
  const post = id && state.learn && state.learn[id];
  if (wrongTaps > 0 && post) post.slips = (post.slips || 0) + wrongTaps;   // silent telemetry feeds future blanks
  const restored = pass && wasFading;
  if (restored) run.restored = (run.restored || 0) + 1;
  if (pass && post && itemStrength(post) > strengthBefore && !(run.exposed && run.exposed.has(id)))
    (run.strongerIds = run.strongerIds || new Set()).add(id);
  if (pass) { playSound("correct"); haptic(restored ? "restored" : "correct"); }
  else { run.wrong++; if (run.missed) run.missed.set(id, item); if (!q.arc) requeueMiss(item, q.type); }
  resolveCorrect(item, q, { yoursNow: false, restored, strengthAfter: post ? Math.round(itemStrength(post)) : 0, miss: !pass });
}
// per-slot elapsed time -> rolling per-type means (the atlas graduates from estimates
// to measured medians as this accrues; the word was said 2026-07-22)
function _recordSlotTime(q, ok) {
  const ms = run && run.slotT0 ? Date.now() - run.slotT0 : null;
  if (ok !== undefined && typeof recordStat === "function") recordStat(q, !!ok, ms);   // the stats record (chat 11/2): every graded answer
  if (ms == null || !q || !q.type || ms > 180000) return;
  const t = state.telem = state.telem || {};
  const e = t[q.type] = t[q.type] || { n: 0, mean: 0 };
  e.n++; e.mean = Math.round(e.mean + (ms - e.mean) / e.n);
}

/* ----- grading + feedback ----- */
function grade(ok, item) { finishGrade(ok, item, null); }
// typed answers get typo/accent tolerance (edit distance ≤ 1, accent slips accepted)
/* THE GRAMMAR RE-SHOW (chat 11/5, STAGED grammar-reshow): a build or a typed answer whose only miss is the adverb's position gets the
   sentence's GOOD TO KNOW again, with one line above it naming the verb's rule. Only the two noted shapes (está + adverb, hay + adverb). */
function _adverbOrderNote(item, wrongWords) {
  if (!(typeof isStaged === "function" && isStaged("grammar-reshow"))) return null;
  const note = item && item.note; if (!note || !/^With (est\u00e1|hay)/.test(note)) return null;
  const adv = norm(item.es).split(" ").find(w => w === "lejos" || w === "cerca"); if (!adv) return null;
  // in a build the slip shows as the adverb tapped early (hay: cerca before the thing) OR the next word tapped in its place (está: la before lejos)
  const toks = norm(item.es).split(" ").filter(Boolean), after = toks[toks.indexOf(adv) + 1];
  const allowed = new Set([adv, after].filter(Boolean));
  const ws = (wrongWords || []).map(w => norm(String(w))).filter(Boolean);
  if (!ws.length || ws.some(w => !allowed.has(w))) return null;       // another word was wrong too: not only the order
  // Tom 12/9: the second half ("With está, lejos comes first.") said what the note under it says ("With está, the far or near comes right after it"), so it is cut. The hay line had the same echo and goes with it.
  return `Only the order was off.<br>${note}`;
}
/* THE MISSED EL BEFORE A DAY (chat 11/7, under grammar-reshow): "esta abierto domingo" is marked wrong (right), and the sheet now teaches: the
   line "Only el was missing." above the Domingo plate's own note, the same string, so it is learned once. Only when el is the only miss. */
const DAY_EL_NOTE = "On the sign it is just Domingo. When it says when, the day takes el: Cerrado el domingo, closed on Sunday.";
function _dayArticleNote(item, wrongWords) {
  if (!(typeof isStaged === "function" && isStaged("grammar-reshow"))) return null;
  if (!item || !/\bel (lunes|martes|miércoles|jueves|viernes|sábado|domingo)\b/i.test(item.es || "")) return null;
  const ws = (wrongWords || []).map(w => norm(String(w))).filter(Boolean);
  if (!ws.length || ws.some(w => w !== "el")) return null;
  return `Only el was missing.<br>${DAY_EL_NOTE}`;
}
function gradeTyped(raw, item) {
  // §4b.3: accept the canonical form OR any authored variant (same typo tolerance)
  let j = { ok: false }, words = null;
  for (const t of [item.es].concat(item.variants || [])) {
    const w = typeof judgeWords === "function" ? judgeWords(raw, t) : null;   // word by word (Tom 10/27): a slipped word counts, and the miss is marked on its word
    if (w && w.ok) { j = w; words = w.words; break; }
    const r = judgeTyped(raw, t); if (r.ok) { j = r; break; }
    if (!words && w && t === item.es) words = w.words;                     // the miss, marked word by word against the canonical form
  }
  // a word typed in the wrong place is out of place, not missing (Tom 10/29: "la metro entrada" said metro was missing)
  let missing = [], moved = [];
  if (!j.ok && words) {
    const extras = words.filter(w => w.kind === "extra"), misses = words.filter(w => w.kind === "missing");
    misses.forEach(m => { const e = extras.find(x => x.kind === "extra" && norm(x.typed) === norm(m.right)); if (e) { e.kind = "moved"; m.kind = "moved-slot"; moved.push(m.right); } else missing.push(m.right); });
  }
  const extra = j.accent ? "Almost: watch the accent." : (j.typo ? "Close: mind the spelling." : ([missing.length ? `${missing.length === 1 ? "One word missing" : "Missing"}: ${missing.join(", ")}.` : "", moved.length ? `Out of place: ${moved.join(", ")}.` : ""].join(" ").trim() || null));
  if (!j.ok && words && moved.length === 1 && !missing.length && !words.some(w => w.kind === "extra")) {   // only the adverb out of place (chat 11/5)
    const rn = _adverbOrderNote(item, moved); const qq = run && run.qs && run.qs[run.idx]; if (rn && qq) qq.resNote = rn;
  } else if (!j.ok && words && missing.length === 1 && !moved.length && !words.some(w => w.kind === "extra")) {   // only one word missing, and it is the el before a day (chat 11/7)
    const rn = _dayArticleNote(item, missing); const qq = run && run.qs && run.qs[run.idx]; if (rn && qq) qq.resNote = rn;
  }
  finishGrade(j.ok, item, extra, raw, words);          // pass the raw attempt (and its words) for the marked line
}
function finishGrade(ok, item, extra, wrong, words) {
  run.answered = true;
  _recordSlotTime(run.qs[run.idx], ok);
  const q = run.qs[run.idx];
  const id = itemId(item);
  // §8.4: was this phrase fading BEFORE we graded it? (seen ≥once + strength under the notify threshold)
  const pre = id && state.learn && state.learn[id];
  const wasFading = !!(pre && pre.exposures >= 1 && itemStrength(pre) < RETENTION_FADE);
  const strengthBefore = pre ? itemStrength(pre) : 0;                // for the session-end "stronger" fact (§6b)
  const coldBefore = !!(pre && pre.axes && pre.axes.cold);           // for the Yours-now milestone (§3.5)
  if (!ok) { run.wrong++; if (run.missed) run.missed.set(id, item); }
  recordAnswer(id, ok, { mode: q && q.type, scaffolded: q && q.slow });
  if (q && q.credit) { const cid = itemId(q.credit); if (cid && cid !== id) recordAnswer(cid, ok, { mode: "in_sentence" }); }   // a chapter-1 word reviewed inside the sentence that carries it (STAGED replay)
  if (run && run.review && !run.lab) { const mark = x => { const r = x && state.learn && state.learn[x]; if (r) r.reviewed = true; }; mark(id); if (q && q.credit) mark(itemId(q.credit)); }   // the word enters Retention at its first review (chat 11/5)
  if (q && q.type === "reply_hear" && q.es && q.item && typeof _replyKey === "function" && !(run && run.lab)) { const sid = itemId(q.item), sr = sid && state.learn && state.learn[sid]; if (sr) { const h = sr.heard || [], k = _replyKey(q.es); if (!h.includes(k)) sr.heard = h.concat(k).slice(-12); } }   // the reply heard through this sentence (the floor's memory, chat 11/1)   // q.slow = used the 0.75× replay
  const restored = ok && wasFading;                    // correctly recalled a fading phrase → the sawtooth jump (§8.4)
  // Yours-now (§3.5): first cold production ever — typed/spoken only (tiles are scaffolding), once per item
  const post = id && state.learn && state.learn[id];
  const yoursNow = ok && !coldBefore && !!(post && post.axes && post.axes.cold)
    && (q && ["type_translation", "speak_it", "close", "close_swap"].includes(q.type)) && !(post && post.yoursShown);
  if (yoursNow) { post.yoursShown = true; run.soloed = (run.soloed || 0) + 1; }   // §6b ledger: soloed
  if (restored) run.restored = (run.restored || 0) + 1;
  // §6b ledger: "stronger" = items whose strength rose this session, excluding items
  // introduced this session (their first ticks are intake, not achievement [tune])
  if (ok && post && itemStrength(post) > strengthBefore && !(run.exposed && run.exposed.has(id)))
    (run.strongerIds = run.strongerIds || new Set()).add(id);
  // §4b.2: count correct one-blank fills so the item graduates to two-blank fills
  if (ok && q && q.type === "fill_blank" && (q.blanks || 1) === 1) { const st = state.learn && state.learn[id]; if (st) st.fill1 = (st.fill1 || 0) + 1; }
  playSound(ok ? "correct" : "wrong");
  haptic(restored ? "restored" : ok ? "correct" : "wrong");
  // Sprint 2 miss ruling (option c+): ARC misses never re-queue — the arc's remaining beats
  // are the retest; a missed summit is absorbed by the encore (served scaffolded, not cold)
  if (!ok && q && q.arc && q.type === "type_translation") (run.summitMissed = run.summitMissed || new Set()).add(itemId(item));
  if (!ok && q && q.item && !q.arc) requeueMiss(item, q.type);
  if (!ok && q && q.lawBack && run.review && isStaged("review-miss-back")) lawReturn(q);   // STAGED (chat 12/31): once, at the end, a step easier, hint open

  // ONE CORRECTION SURFACE PER MISS (ruling 2026-07-24): where the resolution reveals the
  // answer in place (q.earReveal: the played-line + wrong-then-release + correct wash), the
  // in-place reveal IS the correction and the sheet yields. Ear family first.
  if (!ok && q && q.earReveal) {
    clearFooter();
    resolveCorrect(item, q, { yoursNow: false, restored: false, strengthAfter: post ? Math.round(itemStrength(post)) : 0, miss: true });
    return;
  }
  // §3.3/§4c.2 (everywhere else): a wrong answer opens the correction sheet (no footer, no shake — the sheet is the feedback)
  if (!ok) { clearFooter(); showCorrection(item, extra, wrong, words); return; }   // drop the exercise's Check footer so its shadow doesn't sit behind Continue

  // ---- correct: §3.5 resolution frame (built to design/resolution-frame.html r7) ----
  // Both mid-exercise toasts retired (decisions 2026-07-19): Restored folds into the frame's kicker;
  // accent/typo slips are forgiven SILENTLY (we grade for the trip, not the classroom; the es-reveal
  // teaches passively). Slip telemetry logs quietly; it never surfaces.
  if (extra && post) post.slips = (post.slips || 0) + 1;
  const slips = words ? words.filter(w => w.kind === "typo") : [];   // a letter slip is called out in the reveal, on the word; an accent slip passes in silence (Tom 10/27)
  resolveCorrect(item, q, { yoursNow, restored, strengthAfter: post ? Math.round(itemStrength(post)) : 0, slips });
}

/* ---- §3.5 resolution frame: every correct answer matures the page IN PLACE. The learner's own
   assembly is the achievement object and never disappears: build tiles FUSE where they stand (chrome
   dissolves, gaps close), the green sweep draws under their sentence, es ALWAYS reveals (sound meets
   spelling, listening included), en + full-phrase native audio materialize, the item's strength ring
   ticks with a "Stronger" whisper, the unused tray recedes to 28%. Sheets stay reserved for the miss.
   Exit (§8.5, Pacing Rule): self-paced, always: Continue materializes with the frame. ---- */
function resolveCorrect(item, q, info) {
  const qb = $("#qbody"); if (!qb) return next();
  if (!info.miss) qb.classList.add("qcorrect");                      // base layer: wash on input-style exercises (never on a graceful miss)
  clearFooter();                                                     // the resolution owns the exit
  if (q && q.onResolve) try { q.onResolve(); } catch (_) {}          // §7.1 exercise-specific settle (fill the blank, settle the card)
  // STAGED exchange-one: a right build that is followed by its own exchange keeps the screen, and the reply plays here (see _joinReply).
  // Decided before the reveal is drawn: the joined screen leaves out the build's own replay row (their row replays the whole exchange).
  const joinQ = (q && q.joinNext && !info.miss && run && run.review && isStaged("exchange-one") && qb.classList.contains("anchored")) ? run.qs[run.idx + 1] : null;
  const joined = !!(joinQ && joinQ.type === "reply_hear" && joinQ.set && joinQ.item && itemId(joinQ.item) === itemId(q.item));
  if (joined) {
    q.noAudioRow = true; qb.classList.add("joined");
    /* ONE SPEAKER ONCE THE SECOND PART IS HERE (STAGED "combo-clear"; Tom's screenshot 12/31 of a drill's Listen, then build it: "We also
       need to think which sound icon to keep or the role of both. I imagine we don't need both though"). The top speaker is how you
       hear the sentence in order to build it; once it is built that job is done, and their speaker replays the whole exchange, your
       line then theirs. So the top one fades out where it stands. It is lifted out of the column's flow first, without moving, so the
       English line is born in its final place under the title and nothing shifts. */
    if (isStaged("combo-clear")) {
      const hs = qb.querySelector(".top .listen-stage"), op = hs && hs.offsetParent;
      if (hs && op) {
        const y = hs.getBoundingClientRect().top - op.getBoundingClientRect().top;
        Object.assign(hs.style, { position: "absolute", left: "0", right: "0", top: Math.round(y) + "px", transition: "opacity 200ms ease", opacity: "0", pointerEvents: "none" });
      }
    }
  }
  const barEl = document.querySelector(".pbar > i");                 // progress advances
  if (barEl) { run.pct = Math.max(run.pct || 0, Math.round((run.idx + 1) / run.qs.length * 100)); barEl.style.width = run.pct + "%"; }

  // fusion: placed tiles dissolve their tile-ness in place; the unused bank recedes, nothing vanishes
  const ans = qb.querySelector(".build-answer");
  if (ans) {
    if (!ans.querySelector(".sweep")) ans.appendChild(el(`<span class="sweep"></span>`));   // the fuse already drew its own (sized to the row); a second, full-width one read as a thicker, longer line (Tom 10/28)
    requestAnimationFrame(() => ans.classList.add("fused"));
    const bank = qb.querySelector(".bank"); if (bank) bank.classList.add("recede");
  }

  // materialization: es always reveals (the fused build row IS the es), then en + audio grow in
  // one kicker per resolution; milestone beats event (YOURS NOW > RESTORED); a graceful
  // miss resolves quietly (no kicker, no wash, no Stronger whisper - the SRS took its note)
  const kick = info.miss ? null : (info.yoursNow ? "yours" : (info.restored ? "restored" : null));
  const kicker = kick === "yours" ? `<div class="res-yours">YOURS NOW</div>`
    : kick === "restored" ? `<div class="res-kick"><svg class="kring" width="17" height="17" viewBox="0 0 17 17" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6.5" fill="none" stroke="var(--ring-track, var(--bg-elevated))" stroke-width="2.5"/><circle class="kfg" cx="8.5" cy="8.5" r="6.5" fill="none" stroke-width="2.5" stroke-linecap="round" transform="rotate(-90 8.5 8.5)"/></svg><span class="res-yours res-restored">RESTORED</span></div>`
    : "";
  // YOURS NOW rides silent (Tom, 2026-08-15): the kicker is the whole message, the
  // explaining sentence dignified the moment (voice law 4). RESTORED keeps its note: it
  // carries information the kicker alone does not (that the item had faded).
  // A REPLY MAY CARRY A NOTE (chat 12/31 §4, STAGED "reply-note"): the reply's third field, shown under the right answer the first time
  // that reply is heard, and again after a miss. Written as one line starting "Word for word:" where the natural English differs.
  if (q && (q.type === "reply_hear")) { const rn = _replyNoteFor(q, !!info.miss); if (rn) q.resNote = rn; }
  if (q && q.resNote && q.item && q.resNote === q.item.note) { const stn = learnPeek(q.item); if (stn) stn.noteShown = true; }   // seen once: the first-meeting note retires for this word (q.item, not the resolved stub)
  const note = (q && q.resNote) ? `<div class="res-note gtk"><span class="cue-label note-label">Good to know</span>${q.resNote}</div>`   // the aside's one dress: a label over the line (Tom 10/25, mock B)
    : kick === "restored" ? `<div class="res-note">This one was fading. You brought it back.</div>` : "";
  // no-repeat (§3.7): the grown carries only what's MISSING from the screen. When the
  // exercise's own sentence completed in place (fused row, filled blank, typed close),
  // it IS the es reveal; the reply keeps es (appears nowhere else) but carries it as
  // the standard 13px footnote line — no language-based styling in the footnote zone.
  const esHeld = ans || (q && q.esOnStage);
  const grown = el(`<div class="res-grown">
    ${kicker}
    ${!esHeld ? (q && q.esFootnote
      ? `<div class="res-en">${item.es}</div>`
      : `<div class="es-reveal">${item.es}<span class="sweep2"></span></div>`) : ""}
    ${(q && (q.noEn || q.esFootnote)) ? "" : `<div class="res-en">${item.en}</div>`}
    ${(q && (q.noAudio || q.noAudioRow)) ? "" : `<div class="res-audio"></div>`}
    ${(info.slips || []).length ? `<div class="res-slip"><span class="cue-label note-label">Spelling</span>${info.slips.map(w => `<span class="slip"><s>${w.typed}</s>${w.right}</span>`).join("")}</div>` : ""}
    ${note}
    ${isStaged("journey-1") ? "" : `<button class="btn res-cont">Continue</button>`}
  </div>`);
  if (isStaged("reveal-still")) grown.classList.add("held");        // STAGED (Tom's recordings 12/13, 12/14): the reveal keeps its layer and fades in where it rests, with no rise (styles.css)
  let advanced = false;
  const goNext = () => { if (advanced) return; advanced = true; slideOut(next); };
  if (isStaged("journey-1") && !joined) {                          // Continue lives at the bottom of the screen, every exercise (Tom 9/13)
    const cf = footer(`<button class="btn" id="cont">Continue</button>`);
    cf.querySelector("#cont").addEventListener("click", goNext);
  }
  const playWhole = () => speak(item.es);
  if (!(q && (q.noAudio || q.noAudioRow))) {
    const arow = el(`<div class="res-audio-row"></div>`);
    arow.appendChild(audioControl(playWhole));
    arow.appendChild(el(`<span class="audio-hint">Tap to hear it again</span>`));   /* D1 */
    grown.querySelector(".res-audio").appendChild(arow);
  }
  const rc = grown.querySelector(".res-cont"); if (rc) rc.addEventListener("click", goNext);
  // the reveal grows under the stage, where it lives everywhere; on the sign rungs (grownBelow) it measures first and drops under the
  // answers only when the stage has no room for it (Tom 9/29: by the prompt unless it truly doesn't fit)
  const topEl = qb.querySelector(".top"), ansEl = qb.querySelector(".answers");
  const room = (topEl && ansEl) ? ansEl.getBoundingClientRect().top - topEl.getBoundingClientRect().bottom : Infinity;
  if (q && q.grownBelow && qb.classList.contains("anchored") && room < 64) { grown.classList.add("grown-below"); qb.appendChild(grown); }
  else (qb.classList.contains("anchored") ? (topEl || qb) : qb).appendChild(grown);
  // a sentence's own note (croissant's spelling, 10/25) sits under the built row, the thing it reads; the stage above the row has no
  // room for it beside a three-line hint. It fades in last, like the note in the reveal.
  const builtRow = qb.classList.contains("anchored") ? qb.querySelector(":scope > .build-answer") : null, nt0 = grown.querySelector(".res-note");
  if (builtRow && nt0 && q && q.resNote) {
    nt0.remove(); nt0.classList.add("under-build"); builtRow.after(nt0);   // a sibling, not a child: the row's sweep stays under the words
    const lines = qb.querySelector(":scope > .lines");   // the stage's ruled band: the note sits under its second line, never across it (Tom's screenshot 10/25)
    const place = () => { const under = lines || builtRow; nt0.style.top = (Math.max(under.offsetTop + under.offsetHeight, builtRow.offsetTop + builtRow.offsetHeight) + 14) + "px"; };
    place(); requestAnimationFrame(() => requestAnimationFrame(() => { place(); nt0.classList.add("show"); })); setTimeout(place, 520);   // again once the fuse's gap has settled
  }
  // the reveal must not run into the answers (Tom 10/20: a four-line situation plus RESTORED's note overlapped the first tile). Measured
  // after the fact: if the top now reaches the answers, the note goes first (the kicker already says it); if it still does not fit, the
  // reveal drops under the answers.
  if (qb.classList.contains("anchored") && topEl && ansEl && !grown.classList.contains("grown-below")) {
    const fits = () => topEl.getBoundingClientRect().bottom <= ansEl.getBoundingClientRect().top - 6;
    if (!fits()) { const nt = grown.querySelector(".res-note"); if (nt) nt.remove(); }
    if (!fits()) { grown.classList.add("grown-below"); qb.appendChild(grown); }
  }
  /* THE TRANSLATION SITS BY ITS SENTENCE (inside STAGED combo-clear; Tom's screenshot 12/31, the listening form on the combined screen:
     "Shouldn't the translation be closer to the Spanish words?"). v797 let the English be born under the title, a long way above the
     sentence it translates. It now sits just above the built sentence (8 points over the row), and fades in there. Only the listening
     form reveals English after the answer; the built and typed forms show it from the start as the line you translate. */
  if (joined && isStaged("combo-clear")) {
    const en0 = grown.querySelector(".res-en"), ansRow = qb.querySelector(":scope > .build-answer");
    if (en0 && ansRow) {
      const je = el(`<div class="res-en join-en"></div>`); je.textContent = en0.textContent; en0.remove(); qb.appendChild(je);
      je.style.top = Math.round(ansRow.offsetTop - je.offsetHeight - 8) + "px";
      setTimeout(() => je.classList.add("show"), 30);
    }
  }
  requestAnimationFrame(() => requestAnimationFrame(() => grown.classList.add("show")));
  // the exit is the learner's tap (Pacing Rule) — so the tap must be ON SCREEN: tall
  // exercises (requeued chip + choices) can push Continue past the fold on short phones
  setTimeout(() => {
    try {
      const rm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      grown.scrollIntoView({ block: "nearest", behavior: rm ? "auto" : "smooth" });
    } catch (_) {}
  }, 700);

  // the item's strength ring ticks up, "Stronger" whispers (never on a graceful miss)
  _setQStrength(info.strengthAfter, !info.miss);

  // Pacing Rule (design system §1.2): the exit is the learner's tap, always. Audio autoplays;
  // no auto-advance, no timers, no dwell math. The resolution delivers NEW information (the es
  // reveal), and new information is never swept away.
  // the ding lands first, THEN the phrase speaks: on iOS, starting TTS immediately ducks
  // the WebAudio ding into silence (backlog 7/25-6). 250ms [tune].
  if (joined) _joinReply(q, joinQ, goNext);
  else if (!(q && q.noAudio)) setTimeout(playWhole, 250);
}

// per-item strength ring in the runner's top row (scale ladder: the rep shows ITEM strength, §3.5)
const _SRING_C = 2 * Math.PI * 10;
function _setQStrength(val, tick) {
  const host = document.getElementById("q-sring"); if (!host) return;
  const off = (_SRING_C * (1 - Math.max(0, Math.min(100, val || 0)) / 100)).toFixed(1);
  const fg = host.querySelector(".sr-fg");
  if (fg) fg.style.strokeDashoffset = off;
  else host.innerHTML = `<svg viewBox="0 0 26 26" width="26" height="26" aria-hidden="true">
    <circle class="sr-bg" cx="13" cy="13" r="10"/>
    <circle class="sr-fg" cx="13" cy="13" r="10" stroke-dasharray="${_SRING_C.toFixed(1)}" stroke-dashoffset="${off}" transform="rotate(-90 13 13)"/></svg>`;
  if (tick) { const st = document.getElementById("q-stick"); if (st) { st.classList.add("show"); setTimeout(() => st.classList.remove("show"), 1600); } }
}
// §3.3 correction sheet (built to design/correction-sheet.html): scrim over the dimmed exercise,
// the phrase as chunk pills (known ones outlined green, tappable for meaning), gold replay audio,
// the anchor line, one Continue exit. Not dismissible by scrim-tap — the tap-through is the pedagogy.
function showCorrection(item, extra, wrong, words) {
  document.querySelectorAll(".corr-wrap").forEach(n => n.remove());
  // the attempt, word by word (Tom 10/27): only the word that was off is struck; a slipped word is underlined; a missing word shows in red
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const wrongHtml = words && words.length
    ? words.map(w => w.kind === "extra" ? `<span class="w-extra">${esc(w.typed)}</span>` : w.kind === "moved" ? `<span class="w-moved">${esc(w.typed)}</span>` : (w.kind === "missing" || w.kind === "moved-slot") ? `<span class="w-miss">${esc(w.right)}</span>` : (w.kind === "typo" ? `<span class="w-slip">${esc(w.typed)}</span>` : `<span>${esc(w.typed)}</span>`)).join(" ")   // an accent slip is not marked (it passes in silence everywhere, Tom 10/29); a word out of place wears a dotted line, its right place shows in red
    : (wrong ? esc(wrong) : "");
  const chunked = Array.isArray(item.chunks) && item.chunks.length;
  // Attention semantics (decisions 2026-07-16): gold marks a POINT, never a region. Box the error chunk
  // ONLY when the error is localized to exactly one chunk (you know the phrase except this spot). A diffuse
  // miss (2+ chunks) has no single locus — the whole phrase is the correction, so no boxes: it renders as
  // the clean dotted-underline sentence. Green retired from chunk marking; "known" is the unmarked default.
  const errSet = new Set();
  if (chunked && wrong) {
    const w = norm(wrong);
    item.chunks.forEach((c, i) => { if (!w.includes(norm(c[0]))) errSet.add(i); });
    if (errSet.size !== 1) errSet.clear();   // singular error locus only; diffuse miss → plain phrase
  }
  const pills = chunked
    ? item.chunks.map((c, i) => `<span class="corr-chunk ${errSet.has(i) ? "error" : ""}" data-i="${i}">${c[0]}</span>`).join("")
    : `<span class="corr-chunk plain">${item.es}</span>`;
  const anchor = item.anchor ? `<div class="corr-anchor"><span class="lead">Think:</span> ${item.anchor}</div>`
    : (extra ? `<div class="corr-anchor">${extra}</div>` : "");
  const wrap = el(`<div class="corr-wrap">
    <div class="corr-scrim"></div>
    <div class="corr-sheet" role="dialog" aria-label="Correction">
      <div class="corr-grab"></div>
      ${wrong ? `<div class="corr-wrong${words && words.length ? " by-word" : ""}">${wrongHtml}</div>` : ""}
      ${(run && run.qs && run.qs[run.idx] && run.qs[run.idx].resNote) ? `<div class="res-note gtk"><span class="cue-label note-label">Good to know</span>${run.qs[run.idx].resNote}</div>` : ""}
      <div class="corr-label">The phrase</div>
      <div class="corr-chunks">${pills}<button class="corr-audio" aria-label="Replay audio">${icon('speaker', 18)}</button></div>
      <div class="corr-trans">${item.en}</div>
      ${anchor}
      <button class="btn corr-continue" id="corr-cont">Continue</button>
      <div class="corr-pop" id="corr-pop"></div>
    </div>
  </div>`);
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  wrap.querySelector(".corr-audio").addEventListener("click", () => speak(item.es));
  speak(item.es);                                      // §3.3 auto-play with a replay control
  // chunk meaning popover (§3.4 — a popover, not a sheet); tapping a pill also speaks that chunk
  const pop = wrap.querySelector("#corr-pop"); let hideT;
  wrap.querySelectorAll(".corr-chunk[data-i]").forEach(ch => ch.addEventListener("click", e => {
    e.stopPropagation(); clearTimeout(hideT);
    pop.textContent = item.chunks[+ch.dataset.i][1]; pop.classList.add("show");
    const s = ch.closest(".corr-sheet").getBoundingClientRect(), r = ch.getBoundingClientRect();
    pop.style.left = Math.max(8, r.left - s.left) + "px"; pop.style.top = (r.top - s.top - 38) + "px";
    speak(item.chunks[+ch.dataset.i][0]);
    ch.classList.add("playing"); clearTimeout(ch._t); ch._t = setTimeout(() => ch.classList.remove("playing"), 1200);
    hideT = setTimeout(() => pop.classList.remove("show"), 1800);
  }));
  wrap.addEventListener("click", () => pop.classList.remove("show"));
  // Continue is the only exit; a forced beat first so the correction can't be blown past (§4c.2)
  const cont = wrap.querySelector("#corr-cont"); cont.disabled = true;
  setTimeout(() => { cont.disabled = false; }, 1200);
  cont.addEventListener("click", () => {
    if (cont.disabled) return;
    wrap.classList.remove("show"); setTimeout(() => wrap.remove(), 300);
    slideOut(next);                                    // the exercise below leaves on the slide too
  });
}
// missed item → re-serve later in the session, one ladder rung easier (capped to avoid spirals)
function requeueMiss(item, failedType) {
  if (isStaged("replay")) return;                        // SECOND CHANCE RETIRED (Tom 11/4): a miss informs and comes back through review a day sooner, never re-served in the session
  const id = itemId(item); if (!id) return;
  run.reasks[id] = run.reasks[id] || 0;
  if (run.reasks[id] >= 2) return;                       // cap at 2 re-asks/item; M2 warm-up catches the rest
  run.reasks[id]++;
  const type = rungDownType(failedType, item);
  const pos = Math.min(run.qs.length, run.idx + 3 + Math.floor(Math.random() * 3));   // 3-5 slots later
  run.qs.splice(pos, 0, { type, item, requeued: true });
}
/* THE SLIDE, exit half (Sprint 2 ruling 2): release the entrance animation FIRST — its
   fill pins transform, and an animation beats a transition, so starting the travel in the
   same style pass renders as a SNAP, not a slide (Tom's catch, 2026-07-29). Reflow between
   the release and the travel makes the browser honor the transition. 400ms matches
   #qbody.leaving (Tom's A/B pick: equal halves, 400/400). */
function slideOut(after) {
  const qb = $("#qbody");
  if (!qb) { after(); return; }
  qb.classList.remove("qenter");
  void qb.offsetWidth;
  qb.classList.add("leaving");
  setTimeout(after, 350);
}
function next() {
  clearFooter();
  run.idx++;
  while (run.qs[run.idx] && run.qs[run.idx]._joinedDone) run.idx++;   // exchange-one: that reply was answered on its build's own screen
  if (run.idx >= run.qs.length) return finishLesson();
  renderQuestion();
}

/* ----- completion ----- */
function finishLesson() {
  _hushAtEnd();
  clearFooter();
  if (run.lab) { const said = run.labEnd || "That is the whole batch. Nothing was recorded."; run = null; if (typeof showTabbar === "function") showTabbar("profile"); renderProfile(); toast(said); return; }   // the batch preview ends where it began
  const lesson = run.lesson;
  if (run.review) return finishReview();               // pure-review session: no lesson to mark
  const stars = run.wrong === 0 ? 3 : run.wrong <= 2 ? 2 : 1;
  const prev = state.lessons[lesson.id];
  const now = new Date().toISOString();
  state.lessons[lesson.id] = { stars: Math.max(stars, prev ? prev.stars : 0), at: now };
  // per-category accuracy → powers the group "best/worst at" view
  const cat = categoryOf(lesson.topic);
  const total = run.qs.length, correct = Math.max(0, total - run.wrong);
  state.topicStats = state.topicStats || {};
  const cs = state.topicStats[cat] = state.topicStats[cat] || { correct: 0, total: 0 };
  cs.correct += correct; cs.total += total;
  // session log → powers Momentum / Recency / Retention
  // a sounds session has no words for the ledger (nothing new, stronger, restored or soloed): its own two rows,
  // what arrived (the sounds) and what you did (said them, or found the odd ones on the listening path). Tom 10/8, option A.
  const facts = lesson.sounds ? { newN: 0, stronger: 0, restored: 0, soloed: 0, sounds: (lesson.items || []).length, said: run.saidN || 0, odd: run.oddN || 0 } : null;
  /* KNOWN'S THIRD TEACHING (chat 12/22 §5, STAGED "known-reminder"): once ever, after the first chapter session with every answer right,
     and only while chapter 1 still has sessions not played. Never after a review (finishReview never comes here). Also never for someone
     who has already marked a session Known (Code's addition, the same rule as Learn's slide: they have found it).
     ITS PLACE (Tom 12/22): a screen of its own between the last exercise and the session's end (knownTipScreen), not a line under the
     session's rows. The session is recorded first, so closing the app on that screen loses nothing; the win sound waits for the ceremony. */
  let hint = false;
  if (isStaged("known-reminder") && !state.knownHint && run.wrong === 0 && !lesson.sounds && !lesson.bonus) {
    const all = (DECK ? DECK.stages : []).flatMap(st => st.lessons), ch1 = (DECK && DECK.stages[0] ? DECK.stages[0].lessons : []).filter(x => !x.bonus);
    const anyKnown = all.some(x => state.lessons[x.id] && state.lessons[x.id].known);
    if (!anyKnown && ch1.some(x => !state.lessons[x.id])) { hint = true; state.knownHint = now; }
  }
  _sessionEndBookkeeping({ at: now, lessonId: lesson.id, category: cat, phrases: total, correct }, facts, hint && typeof knownTipScreen === "function" ? knownTipScreen : null);
}

/* §6b session end (2026-07-21): shared bookkeeping for every completed flow, then straight
   home — the ceremony IS the completion surface (the old "lesson complete" screen retired;
   missed items keep flowing through next-session warm-up + home's review row). */
function _sessionEndBookkeeping(sessionRec, factsOverride, first) {   // first(go): a screen shown before the session's end; it calls go when left
  const prev = state.scoresCache || {};
  const before = { readiness: prev.readiness, momentum: prev.momentum, retention: prev.retention };
  if (typeof statSessionEnd === "function") statSessionEnd(sessionRec);   // the stats record: duration + expected time (chat 11/2)
  state.sessions = state.sessions || [];
  state.sessions.push(sessionRec);
  registerActivity();
  const scores = computeScores();
  applyTierUpdate();                                   // §2.2: session completion is a tier trigger
  save(); renderTopbar();
  cloudSync().catch(() => {});
  const toEnd = () => { playSound("win"); haptic("complete"); goHomeAfterSession(); };
  run.sessionEnd = {
    before,
    after: { readiness: scores.readiness, momentum: scores.momentum, retention: scores.retention },
    facts: Object.assign({
      newN: run.exposed ? run.exposed.size : 0,
      stronger: run.strongerIds ? run.strongerIds.size : 0,
      restored: run.restored || 0,
      soloed: run.soloed || 0
    }, factsOverride || {})
  };
  if (first) first(toEnd); else toEnd();
}

/* pure-review completion: log the session for Momentum/Recency, but mark no lesson */
function finishReview() {
  _hushAtEnd();
  const now = new Date().toISOString();
  state.reviewSetDay = todayStr();                      // today's set is done: the tile moves on (Tom 11/4, STAGED replay)
  const total = run.qs.length, correct = Math.max(0, total - run.wrong);
  _sessionEndBookkeeping({ at: now, lessonId: "__review__", category: "Review", phrases: total, correct });
}

/* the board tiles' press (Tom 10/19): a class set while the finger is down, cleared the moment it lifts or the touch is cancelled.
   iPhone's own :active stuck to a tapped tile until the next touch (the tile sat sunk while selected and popped up at the match). */
document.addEventListener("pointerdown", e => { const c = e.target.closest && e.target.closest(".pcard, .num-chip"); if (c) c.classList.add("press"); }, { passive: true });
["pointerup", "pointercancel"].forEach(ev => document.addEventListener(ev, () => document.querySelectorAll(".pcard.press, .num-chip.press").forEach(c => c.classList.remove("press")), { passive: true }));
