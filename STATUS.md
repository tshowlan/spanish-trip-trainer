# STATUS

Running handoff log. Most recent entry at top. Terse: dates, what changed, deviations, what's next.

## 2026-07-26 — CLOSED: "received 16, kept 16" — the ring is on the lesson
- Tom's device X-ray confirms the full pipeline: server -> wire -> merge -> UI, end to end on hardware. The vault saga is over at v203.
- Final architecture invariants, all client-side: (1) restore is atomic-or-fail at login; (2) the vault mapping is write-once; (3) a device that hasn't successfully read the vault this session cannot write to it; (4) boot pulls-merges before it pushes; (5) an instance never re-pushes a payload it already pushed (the farewell push is disarmed). Plus truthful instrumentation: APP_BUILD beside SW version, backed-up/restored timestamps, and the received/kept X-ray line.
- Still recommended, optional: server-side jsonb merge in sync_player (Supabase SQL paste) as the absolute multi-device guarantee.

## 2026-07-26 — THE ASSASSIN UNMASKED (v203): the farewell push
- The X-ray delivered: "received 3" — the device's pull was honest; the server had already been clobbered. Mechanism: the pagehide/close push re-sent the closing instance's boot-time state, licensed by its own (stale) hydration — every seed died the moment Tom CLOSED the app to reopen it. v201's hydration gate guarded the wrong moment.
- v203: an instance never re-pushes a state it already pushed (payload signature gate). The farewell push becomes a no-op unless real progress happened; idle instances can no longer overwrite anything.
- Remaining recommendation: server-side jsonb merge in sync_player (Supabase SQL paste) as the absolute guarantee for multi-device futures.

## 2026-07-26 — X-ray (v202): the device testifies
- v201's device says "restored just now" yet pushes 3-of-16 — while the identical flow on identical data restores 16/16 in the harness. Stop inferring: applyPlayer now records what each restore RECEIVED vs KEPT (counts + first keys), displayed in Settings. One read from Tom's device settles whether the wire delivers 16 (merge fails on-device) or 3 (something between device and server lies).

## 2026-09-11 — THE BEGINNING OF THE JOURNEY, STAGED (v266; behind the Staging switch)
- Rulings 1-7 built behind "journey-1": the deck replaces seven machine lessons with four rooms
  (Asking for things · 1 = Want + Bring, · 2 = Need solo; Finding out · 1 = Find + There, · 2 =
  Price + When), splits every kit over 8 into halves ("· 1 / · 2"), and alternates kit halves
  with rooms in chapter one. Rooms compose the short arc (forge · conveyor ×3 · weld ×2 · exchange
  ×1 per machine, one lap across both frames); kits interleave per item (present · grasp · one
  scaffolded rung), the lap in the chapter's highest form, the close floored. Chapter one: no
  cold typing anywhere; chapter two: cold in the lap; chapter three+: the ladder. The
  production form is fixed at composition (q.inputForm) and held through the lesson. Forge
  label = the machine's name; "Your first machine: one frame, many asks." once, on the first room.
- Test Lab: "Start over as a fresh learner (keeps your profile)". Harness: Journey 1 stories.
- Not yet: the room's door grammar (rooms wear the ladder return-door for now); the "Cold lap"
  named option; moving the first table scenario into chapter one (a content reorder for chat).
- Surfaces touched (staged): the deck's lesson list, the composer, the forge label, the machine
  shop's list. Untouched: Home, session end, resolution frame, field. Staging off = unchanged.

## 2026-09-09 — FIX: the primer's "I'm in" button unreachable on device (v265)
- Tom's catch (Coffee shop lesson): the tap did nothing. Cause: since the runner claims 100dvh
  (v230), the primer's foreground layer extends under the fixed footer and stacks ABOVE it
  (footer z-index was auto), so a real finger hit the primer text, not the button. Synthetic
  .click() in verification bypasses hit-testing, which is why every pane check passed.
- Fix: .footer z-index 30 (under toasts 50 and sheets 60, above runner content). Verified with
  elementFromPoint at 375x812 + a dispatched click from the hit element: the button is on top
  and advances to the guess step.
- Verification lesson recorded: device-facing taps get an elementFromPoint hit-test at phone
  size, not just .click().
- Surfaces touched: the footer (every runner screen) - a stacking fix, no visual change.

## 2026-09-09 — Test Lab: scene readiness readout + "Make ready" (v264, dev surface)
- Tom saw cram at 8 days and the pile at 15 with staging on: no scene cleared the bar, because
  the lab fabricates FUTURE due dates (so the due dial reads exactly) and scene phrases never
  look due. The Test Lab now shows each scene's due-mass vs today's bar (with the tilt and the
  staging state) and offers "Make ready" per scene (its phrases go seen, weak, overdue).
- Surfaces touched: Test Lab only.

## 2026-09-08 — PROCESS CHANGE: staging before live (v263)
- Tom's rule: nothing reaches the live app before he has played it. Mechanism: STAGED flags
  (config.js) + a Staging switch in the Test Lab; increments deploy gated; "ship" is Tom's word,
  then the flag comes off. Ship note (<=10 plain lines) on every increment; docs/app-today.md is
  the living page (synced to the Desktop per refresh); one surface per ship.
- Retroactive: the "What did that mean?" tap is now STAGED (shipped 9/3 without Tom's eyes).
- FIRST STAGED INCREMENT: the review room's door + the tilt - a ready scene names itself on the
  Practice line and takes the hero tile when the tilt (0 at six weeks out -> 1 in the final week)
  crosses 0.5 or no lesson remains; the tilt also lowers the scene threshold by up to half.
- Consolidation rulings ON HOLD until Tom has read them.
- Surfaces touched: Home hero tile + Practice sheet line (staged), Test Lab (switch), scene
  hear beats (gate). Nothing visible changes with staging off.

## 2026-09-08 — THE FRICTION MAP + chat's interim block (v262)
- docs/friction-map.md replaces the inventory as the consolidation document (Tom: age is not a
  verdict; Home + session end keep as-is; rank by exposure; tie to backlog). Top item: the review
  room has no door. New process rule: "Surfaces touched" on every handoff and ship report.
- Chat's block applied: "agreement" banned from rendered copy, four note/anchor verdicts verbatim
  (house phrase "works for everyone"); The Corner v1.1 (+EMPUJAR read-sign, +"¿Ves? Todo recto."
  overheard = 8 asks) and Toni's Bar v1.2 (+"¡Otra ronda!" overheard, +CABALLEROS read-sign = 10
  asks) as data; function-word ruling recorded - glue-gloss lines drafted as pack data (12 words,
  chat voice-passes) with the tap surface deferred to the ask-grammar ruling (one surface at a
  time). Andrés' taxi file is on the Desktop awaiting Tom's pass.
- Surfaces touched: none new (data + copy only).

## 2026-09-08 — SURFACE INVENTORY + THE INTAKE FIX (v261)
- docs/surface-inventory.md: 17 screens / 30 renderers / 11 sheets, each marked CANON, LEGACY,
  or GAP with its artifact and date; duplicates to retire listed; consolidation order proposed.
  The finite list behind "inconsistencies throughout". Consolidation session next (Tom + chat).
- THE INTAKE FIX: "Edit trip profile" now opens ONE screen (renderProfileEdit) showing every
  selection - date, trip kind, lodging, transport, needs, allergies, home city, the grammar
  field - editable in place; Save rebuilds the deck. The questionnaire is never re-run.
  Intake gains two questions for new users: home city (fills "Soy de ___" later; skippable)
  and THE GRAMMAR FIELD (chat's copy verbatim, three options). profile.home + profile.grammar.
  The chosen agreement: variants with -o/-a stems surface only in the chosen form (chosenVariants,
  AGREEMENT_FORMS in engine.js; neutral drops both); the generated allergy note names only the
  chosen form. "Soy de ___" as a personalized frame still literal (scene fill: profile.home is
  ready when a scene uses it).

## 2026-09-07 — Batch 6 structure fixes + chat's interim block (v260)
- Chat's glosses ruled = the shipped ones (no change); records deviations ratified; Andrés
  met-in line added to the Taxi! lesson note (cast-met-first prereq for the taxi scene).
- Cognates never drilled at the letter rungs (_isCognate gate in _modeFeasible); translate tap
  only when it adds meaning; three-strikes slot fill in the letter rungs.
- Batch 6 triaged (backlog 9/7). NEXT BUILD: the intake fix as one profile-edit screen.

## 2026-09-06 — WRITING NIGHT #2 applied (v258)
- Three Wave 1 scenes shipped as data (Rosa's, The Corner, Toni's Bar) + Café Paloma renamed;
  four rulings merged (profile-keyed beats, intake grammar field, neutral primary + chosen
  variant, plain-English venue naming). Remaining Wave 1: Andrés' taxi. Wave 2 lessons APPROVED
  (stamp comment updated); intake fix now carries home city + grammar field (queued).
- Runner: when:/fill: live (_beatWhen/_beatFill; allergy beat fills from profile.allergies with
  the most-due allergy; the frag splits into article + noun tiles); role-inversion with choices
  runs as a hear beat (the Corner's shape). Toni's met-in line added to the caña note (Order like
  a regular). Neutral-primary applied to the static shellfish item AND the generated allergy /
  dietary lessons (Tengo alergia al ___ / No como carne / No puedo comer gluten, agreement forms as
  variants) - Code's phrasings, flagged for chat's voice pass. Photos: all three scenes ride the
  default photo until the pictures session. POC r27.1 committed.
- Deviations flagged: Rosa's table beat builds "Una mesa para dos" (authored tiles) and records to
  the pack's "...por favor" item with accept alternates; The Corner's "Sí, muy cerca" records to
  "cerca". Code-authored glosses on new heard lines (filete, cerca, viene a las diez, cerramos).

## 2026-09-04 — REVIEW-ROOM STRUCTURE built (v257)
- Five laws merged (scope ceiling, overhearing = core x3 channels, essence guard, rationale in the
  method section, THE CIRCUIT). Structure doc committed to docs/scenes/.
- Runner: `read-sign` (sign card, no audio, 3 meanings; pack sign items grade for real) ·
  `role-inversion` (their ask heard above a weld the learner produces) · `overheard` generic
  (any hear-type). THE CIRCUIT: startReview wears circuit_door ("CIRCUIT: FADING PHRASES" +
  "N phrases, F forms each.") and circuit_close ("END CIRCUIT · N REPS"); the machine shop is
  "CIRCUIT: THE MACHINES". ONE DOOR: the open Practice door serves a scene when its due-mass
  clears SCENE_MASS_MIN [tune, 6], a circuit otherwise; pooled runs are always circuits.
- WAVE 2 DRAFT authored by Code for Tom + chat review (pack): lesson "Three sentences with a
  stranger" (s2-smalltalk, 8 phrases: Soy de Estados Unidos [personalized frame pending an
  intake home field], De donde es, Salud, hace calor/frio, esta lloviendo, claro, le importa si
  me siento aqui) · Vuelva mas tarde (Your room) · Dos canas y dos copas de vino + Ya esta,
  gracias (Order like a regular) · Dentro o fuera? + En la terraza (First words at the table).
  Audit clean. NOT yet stamped: review pass owed.
- Harness: read-sign, role-inversion, and circuit stories.

## 2026-09-03 — Batch 5 structure fixes + scenario catalog (v256)
- Scene hear-beats: no autoplay (read the line, then tap); tap-to-translate on the revealed
  heard line (pack phrases: their en; scene-local: authored heardEn); welds resolve with a
  literal targetEn and accept authored alternates when typed.
- docs/scenes/scenario-catalog.md: Tom's travel-stories starters mapped to pack coverage
  (which phrases each scenario can pin, and the gaps) - the writing night's map.
- Design items (eye-flow, quote-paragraph narrative, listening rethink) parked for CHAT
  after the structure work, per Tom's sequencing.

## 2026-09-03 — BAR PALOMA v1 as data + runner contract (v255)
- docs/scenes/scene-bar-paloma-morning.md committed as the authoring source; the pack carries
  the same scene transcribed to data (every phrase pinned, choices + answers explicit).
- Runner speaks the contract: beat types exchange-understand / exchange-number / overheard-time /
  grasp-meaning (new renderSceneHear: heard line -> three choices -> played-line reveal; pack
  phrases grade through the real path, scene-local speech grades locally) + weld (authored
  tiles, pinned target, cue verbatim, rep recorded to the `records` pack item).
- Three laws live: overheard uncapped (constitution), narrative italic (Plus Jakarta Sans italic
  self-hosted, fonts.css + sw), END SCENE label mirrors the door. POC r27 committed. Shell
  template font link carries italic axes for both display faces.
- FLAGS for chat: (1) "La cuenta, cuando pueda" is not a pack phrase - the weld records nowhere
  (known-content law); rule: add to the pack or pin a taught phrase. (2) "Cuanto cuesta un
  cortado" records to the cuesta frame item (same machine); (3) r27 italicizes whole lines
  including quoted Spanish; the block says Spanish stays upright - artifact followed, delta noted.

## 2026-08-30 — SCENE FORMAT r24 applied (v253)
- design/scene-poc.html r24 committed (STAMPED FINAL). The door rebuilt: silver cap ->
  solid photo with bottom fade -> logo-face name riding the fade -> SCENE: CAFE · MORNING ->
  two-line verse -> Step in. Scoped .scene-door so the return door keeps its own grammar;
  dual-dark twins added for the name faces (POC had data-theme only).
- Beats to r24: ONE context line each (Bar Paloma template rewritten to the r24 lines
  verbatim); the finale is one line + the ledger. The framed-photo window CSS deleted;
  graveyard + decisions entries verbatim; brevity law updated in the constitution.
- Cortado/esto writing-night flag carried. WRITING NIGHT WRITES TO r24's SHAPE.

## 2026-08-27 — CONSOLIDATED RULINGS applied: pinned scenes + cast canon (v252)
- RE-RULING live: the engine picks the SCENE, not the pieces. Beats pin exact phrases (es)
  or carry authored alternates (alt) only where the stanza names no content; _sceneItem
  resolves due-first among authored candidates only; sceneDueMass + pickSceneForReview select
  the scene; _scenePick slot-composer deleted. Constitution carries both amendments (engine
  picks the scene + coverage amendment) and the graveyard entry verbatim.
- CAST CANON migrated: Marina = Bar Paloma's barista (sings after dark), Pau = her regular,
  Rosa = the tasca (12 primer/title/note sites moved), Montse = the farmacia night shift.
  Directions mission checked: venue-neutral, STANDS as Marina. POC patched r15.1 (Cantas);
  the pack's scene template matches.
- docs/cast-registry.md created (canon + met-in + threads; anonymous figures listed).
- v250 keyword bug confirmed and mooted: the cobras accept never matched ("cobra" is the
  keyword) - pinned phrases end that failure class.
- Verified composed run is the authored story exactly: pongo -> cuesta weld -> number
  (situation-shaped alt) -> aproveche -> Me cobra build -> close. Due-mass 22.9, picker
  selects sc-bar-paloma.
- WRITING-NIGHT FLAG in the template: the cortado stanza rides a pinned "esto" phrase - one
  gets rewritten at the writing night. Writing night is UNBLOCKED.

## 2026-08-27 — THE SCENE RUNNER (north star step 3) + cue verdicts (v250)
- Chat's cue pass applied: 4 rewrites verbatim; SENTENCE-CASE ruling live (.cue-narr span
  resets the label's micro-caps; ruling merged to the voice family + decisions).
- THE SCENE RUNNER live: pack.scenes template data (Bar Paloma authored from POC r15
  verbatim - stanzas, door, close), _scenePick composes due-first/weakest items into typed
  slots (frame | keywords | tags; known-content only; produce slots never fall back to
  recognition - the cold test), scene_door renders THE WINDOW (POC CSS ported as the spec),
  stanzas ride any exercise via the renderQuestion hook, scene_close = art + human moment +
  ledger ("THAT'S THE SCENE · N PHRASES, ONE MORNING"). Review-style bookkeeping.
- Entry points: Test Lab "Play a scene" (dev; the real entry arrives with step 5's tilt) +
  harness story. Verified composed run: door -> pongo listen -> cuesta weld (SOLO EFECTIVO
  stanza + "Marina waits") -> numbers listen -> aproveche listen -> cuenta build -> close.
- FLAG for chat (canon): the pack's coffee-shop primer casts PAU at the cafe machine;
  the POC casts MARINA as Bar Paloma's barista, but pack canon has Marina at the tasca.
  Needs a ruling: recast the scene to Pau, or move Marina's canon.
- Next: step 4 scene authoring v1 (Tom + chat) · step 5 tilt wiring.

## 2026-08-27 — North star build steps 1-2 (v249)
- Constitution merge: THE LEARNING CONSTITUTION merged verbatim as the constitution's FIRST
  family (above voice) - star, method, six tenets + tests, rulings, core/periphery/frozen,
  the scenes, two tracks. Handoff's three decision lines appended.
- design/scene-poc.html committed (stamped r15); played end to end in the pane before
  building (Tom's gate): door window -> 2 exchanges -> cash-only weld -> overheard line ->
  crossword listen -> regular's-move build -> resolution.
- NARRATIVE CUES live: any exercise cue may carry one diegetic line (item.narr). Weld +
  conveyor render it as a cue-label prefix ("The glass is empty · Ask for"). Author pass:
  29 lines across all seven machines, role-nouns only (cast-met-first law holds; no names
  in machine lessons). Lines listed in the report for chat's review; safety items straight.
- Note for chat: cue-label is micro-caps, so the diegetic line renders in caps; if the
  scenes' warmth wants sentence case here, that is a small design delta.
- Next per build order: (3) the scene runner (beat player per POC, templates as data,
  composer fills slots), (4) scene authoring v1 (Tom + chat), (5) tilt wiring.

## 2026-08-19 — NORTH STAR closed: the learning constitution ratified + THE SCENES POC stamped (r15)
- The star, the method, the tilt, six tested tenets; scenes = the review room's identity; two
  tracks; the window ruled.
- Build order: constitution merge -> narrative cues in lessons -> scene runner -> scene
  authoring v1 (Tom + chat workstream) -> tilt wiring.
- Spain track resumes after: letter rungs, then pictures (scene photo sourcing folds into it).

## 2026-08-19 — Batch 3 + north-star prep (v248)
- Ding saga closed at v247 (original waveform, 0.95 normalized - Tom confirmed).
- CODE fixes v248: already-visible letter taps are neutral in the letter rungs (printed or
  settled letters never flash wrong; distractors avoid the word's own letters); typed
  out-of-lesson weld labeled "Type it in Spanish".
- SERVER deployed (Supabase notify): em dash out; stale readiness % dropped from the
  reminder (snapshot is as-of last app open - wrong exactly when reminders fire). FLAG:
  server notification copy never went through the voice audit.
- Batch 3 triaged (backlog 8/19). NORTH-STAR session prepped:
  tripfluent-northstar-kickoff.md (Tom's framing verbatim, the already-ruled ethos
  collected, open questions, build-side tensions, deliverable shape).

## 2026-08-19 — Correct ding voiced up + normalized (v245)
- Gain bumps stalled (two short thin sines read quiet at any level), so the clip changed
  instead: octave-down partial under each note for body, slightly longer decays, and the
  renderer gained peak-normalization - correct now renders at 0.95 true peak, the loudest
  possible without distortion. Win/wrong untouched (Tom ruled win about right).

## 2026-08-19 — Ding re-level (v243)
- Tom confirmed the v242 TTS-cancel fix works on device, then caught the ding sitting well
  under the voice: the clips baked at 0.18 peak vs the voice's full volume. Correct/win
  re-bake at 0.45/0.4 (~+8dB, clip-safe); wrong nudges 0.12 -> 0.18 but stays soft by
  design (errors never blare).

## 2026-08-18 — Listen ding fix (v242)
- Tom's device answer pinned 8/18-3: the ding dies only when answering near the voice's end.
  Fix in playSound: grade dings (correct/wrong) cancel any active/pending TTS first (the
  answer ends the listening; the conveyor's queued speech is untouched - grade dings only),
  plus a one-shot 60ms retry when iOS rejects the first play() at TTS teardown. No delay:
  Sprint 1's instant-ding ruling holds.
- Verification limit: iOS audio-session behavior cannot reproduce in the desktop pane;
  node --check + logic review here, device confirmation is Tom's.

## 2026-08-18 — Device pass + batch 2 triage (v241)
- Tom's device screenshots passed the luminous gate (both themes); return door stamp CLOSED.
- Greetings joined PRACTICE_BASICS (no more cold-producing Buenos dias in a depth set).
- Batch 2 triaged into backlog 8/18: listen-ding hypothesis awaiting Tom's answer; notif ideas
  flagged against the no-streaks register; hay machine confirmed content-short (0 variants,
  no replies; also quiero/cuesta/donde); machine levels + primer upgrade parked as sessions.

## 2026-08-17 — Door library complete (v240)
- Chat's four lines landed: wantmachine (mystery plate), theremachine (self-guided tour),
  needmachine (dead phone, deliberately non-medical), Sights (ticket line, weakest item
  interpolated). No-category fallback KEPT (passed the order test as written).
- GONE rebuild behavior ratified; decisions.md carries the scaffolded-first rule.
- Door fully closed pending Tom's device screenshot (luminous gate).

## 2026-08-17 — RETURN DOOR r5.5 built (v239)
- Chat's stamped artifact committed (design/return-door.html supersedes r2); renderReturnDoor
  rebuilt to the composition: scene (introPhoto, home's atmo blend verbatim), machine badge in
  the logo's faces (seven names via frame lookup; ladder doors wear the wordmark + title as
  pedestal), frame as pedestal (gold slot dashes), mess-up headline (voice Part 3 library keyed
  by categoryOf, rotates per lesson + day, safety carve-out enforced, status word colored),
  count whisper, record line, one CTA.
- Three cases wired: FADING -> Bring them back -> depth drill over the lesson pool · STRONG ->
  Run the lap -> encore lap · GONE (>50% under RETENTION_FADE, DOOR_GONE_FRAC [tune]) ->
  Rebuild it -> depth drill starting scaffolded (recognition round dropped, scaffolded
  production opens). Never a lesson re-run from the door.
- Playfair Display Italic 500 was already self-hosted (fonts.css + sw ASSETS): build note 1
  pre-satisfied. DESIGN_PAIRS gains returnDoor. Harness: GONE + ladder-door stories added.
- Library gap flagged to chat: Sights and no-category lessons fall back to a plain weakest-item
  line pending authored entries.

## 2026-08-15 — Voice closeout (v238)
- Chat approved the Recency deviation; decisions.md carries the factor-line/number-line rule.
- Tom's cut: "You typed it cold. That is the strongest kind of rep." removed - YOURS NOW rides
  silent, the kicker is the whole message. RESTORED keeps its note (informative, not dignifying).
- Voice session closed on both sides. Next Spain-track session: return door r3.

## 2026-08-15 — VOICE SESSION applied (v237)
- THE VOICE merged to the constitution: five laws (literal, full sentences, stakes humor, serve
  don't dignify, quiet dials) + the order test + the safety carve-out + the three moves; "filling"
  retired from the metaphor vocabulary (now: machines, frames, slots, patterns, asks).
- Part 2 rewrite list applied verbatim: 34 lines across screen-home, lesson, onboarding, tiers,
  push, curriculum, and two design artifacts (lesson-breath, ladder-beats). Variation label is
  "Swap one part"; return door interim anchors per the ruling (r3 rewrites the layout).
- ONE DEVIATION (flagged to chat): "A session today moves Recency most." carries a factor name,
  not a number, so "One session adds about ___." could not land verbatim; applied as "One session
  moves Recency most." in the quiet-dials register.
- "filling" grep: remaining hits are plain-English uses (spec "word filling the slot", decisions
  "corner glow filling", letter-rungs doc "types filling the cliff") - not the euphemism, left.
- Part 3 (strength-case register + mess-up library) parked verbatim in tripfluent-voice.md for
  return door r3, the next Spain-track session.

## 2026-08-10 — Tom's batch triaged; two quick fixes (v236)
- QUICK FIX 8/10-6: out-of-lesson welds (depth sets, the shop, the lap) cue the full English
  sentence ("Say it in Spanish: I need a taxi") - the bare filler left the machine a guess.
  Final register still belongs to chat's parked weld-cue item.
- QUICK FIX 8/10-8: the review action tile leads with the paced portion ("Bring back today's
  8"), the pile count demoted to the sub line.
- Parked for CHAT (backlog 8/10): voice session (copy reads too Claude), return door r3
  (whisper not headline, scene pictures, cheeky strength-calibrated mess-up lines), letter-rungs
  reform ESCALATED (remove bare letter fills, word-in-sentence always, cognates exposed not
  drilled), prompt hierarchy (EN first), picture-selection exercise.
- BOARD CORRECTION: Mexico is catch-up-only; Spain finalization is the track.

## 2026-08-09 — DEPTH SESSION phases 2+3: practice at depth + the return door (v235)
- Ruling 4 live: composeReview/startReview replaced by the depth composer. A practice session
  takes the 5-8 items scoring highest on (overdue x weakness x stakes), drills each with 2-3
  CLIMBING forms served round-robin (recognition round -> scaffolded round -> cold round;
  machines drill in native weld forms). Basics exemption (si/no/gracias/...) holds; the pile
  is paced, never purged; mistakes-first front-load folds into the scoring.
- Ruling 3 live: the practice chooser is three doors. "Practice" is the merged smart default
  with the engine's one-line pick summary ("8 items: 8 fading + 2 machine phrases");
  practiceRecommend retired. "By scenario" now drills its category at depth (rides the same
  composer). "The machine shop" lists met machines by frame; picking one runs conveyor lap +
  ALL welds + 3 exchanges (~4 min, review bookkeeping, no close).
- Ruling 5 live: THE RETURN DOOR. startLesson on a done, non-chain lesson renders one screen
  from design/return-door.html r2 grammar. FADING (any item under RETENTION_FADE): record
  line "COMPLETED MAY 21 · 4 PHRASES", "Three pieces are slipping.", up to 3 named, CTA
  "Bring them back" -> the replay drill (_startLessonProper). STRONG: "All four, still
  holding." + the extra-reps line, CTA "Run the lap" -> startLap (every item once,
  production-native, shuffled). X exits to Learn. No secondary buttons.
- Harness: new "Depth session (in build)" group (practice set / both door cases / the shop)
  with fabricated-SRS seeders; INTRO LADDER story now clears the lesson-done record so the
  door doesn't intercept it. Sprint 2 group relabeled (shipped).
- Verified in-browser: 8x3 climbing composition + summary line; both door cases match the
  artifact text verbatim; shop = drill + weld x4 + exchange x3; conformance lint 0 failing.
- Next: Test Lab passes on real fabricated profiles; telemetry re-read after a week of new
  sizes; Mexico pass.

## 2026-08-05 — DEPTH SESSION phase 1: machine lessons at ~4 real minutes (v234)
- Ruling 2 live: machine lessons recompose to drill(forge+lap1) -> WELD x4 (all fillers) ->
  conveyor lap 2 (shuffled) -> THE STRETCH x2 (authored variants built weld-style: "Me trae
  agua?") -> EXCHANGE x4 (distinct replies) -> close. 4.4 real minutes at Tom's medians,
  verified in composition. The in-lesson machine encore retires (lap 2 + stretch absorbed it;
  the encore form becomes the return door's lap).
- Ruling 1 live: the atlas now scores in REAL minutes from Tom's measured medians (paper
  numbers replaced in its SECONDS table; new types added).
- return-door.html (r2) committed to design/. Phases next: chooser + composeReview reform
  (rulings 3-4, one system), then the return door wiring (ruling 5).

## 2026-08-05 — Landscape device gate CLOSED; both v230 build notes ratified
- Chat confirmed v230: dual-dark twins were the law working; the min-height 100dvh line is now
  LAW in the field family verbatim ("fixed-frame artifacts imply it, the build states it").
  Tom's screenshot was the stamp; the bottom landscape is fully law. Side note from chat: the
  "Cuanto cuesta un medico?" weld in the screenshot is the composer guard working as ruled.

## 2026-08-05 — Test-Lab findings round 1: five fixes + real times (v233)
- Tom fabricated a user, ran the bring-me machine, produced 9 findings + the telemetry
  screenshot. REAL TIMES are 2-4x faster than paper estimates (machine lesson ~2 real min) -
  dossier addendum written; the sizing session now argues from measured fact.
- Fixed: conveyor speech queues (no more beheaded agua); exchange gained the listening escape;
  dial delta line always reserved; over-target active-days copy; TEST LAB chip into the header.
- Four design items enriched + parked (Tom taking to chat): BUILD IT presence, weld cue
  framing/register, THE REPLY EXPERIENCE RULE (never meet a phrase first via listening), and
  resolution spacing/EN scale.

## 2026-08-05 — THE TEST LAB + the depth dossier (v232)
- Test Lab in Profile (Tom's ask): fabricate ANY user - journey %, days to trip, streak, exact
  due count, cadence (sessions/week x weeks). Per-lesson RESET-TO-NEW (primers replay).
  Measured per-type exercise times readout (device telemetry, accruing since 7/22). SAFETY:
  first Apply snapshots real state to a separate slot; bootSync + cloudSync sealed while
  simming (the vault never learns fabricated progress); TEST LAB chip on every screen;
  Restore = wholesale local restore + clean reboot (vault re-pull).
- Lesson-length dossier (docs/ + Tom's folder): the "too short" lessons are the MACHINES -
  8 beats/~5 paper-min vs ladders' 29-55 beats; depth levers unused (28 replies, 2 served;
  2 of 4 welds; 1 conveyor serve; 49 legal welds, 1 touched). Kickoff written for the depth
  session (lesson depth + the return door + practice depth-over-breadth).

## 2026-08-05 — Landscape STAMPED by Tom + two screenshot fixes (v231)
- Tom stamped the range on device. His screenshots surfaced: (1) the topbar alive mid-ceremony
  on device while the harness computes opacity 0 - the hide is now BINARY (visibility: hidden
  rides along; flips back instantly on exit while opacity carries the fade-in); (2) the fixed
  footer painted a black band cutting the mountains on every runner - the exit zone now floats
  (container transparent, buttons stay opaque per the law); chat owns the final grounding
  treatment (parked with the screenshots' insight).

## 2026-08-04 — THE BOTTOM LANDSCAPE built (v230; Tom's device eye completes the stamp)
- The field reaches both shores (bottom-landscape r11): THE RANGE - stacked triangle massifs,
  hand-scattered facet forest, alpenglow riding the lightgroup - embedded inside the ONE field
  node beside the 74 facets (defs referenced, not duplicated). Geometry + CSS verbatim; dark
  overrides shipped in BOTH blocks (dual-dark law twin added to the handoff's data-theme rules).
- Integration truth the artifact's fixed frame implied: the runner now claims min-height 100dvh
  so the range grounds at the TRUE screen bottom (it was surfacing under the content edge).
- Zero transition work by construction (the range rides the persistent shell). Constitution:
  both laws merged into the field family; decisions recorded; backlog item closed.
- GATE: device screenshot (dark theme) - Tom's eye completes the stamp per the luminous law.

## 2026-08-03 — Climb input unboxed (v229)
- Tom's catch: the climbed conveyor rendered the STANDALONE boxed .text-input inside the
  sentence, breaking the frame line. The slot input is now invisible - no box, letters land on
  the slot's own gold underline at frame scale, width sized to the answer; a miss flags the
  LINE red briefly. The boxed input remains correct for standalone typing (type/weld-typed).

## 2026-08-03 — INCREMENT 5: encore + input climb. SPRINT 2 COMPLETE (v228)
- THE ENCORE live: ladder lessons run the lap before the close (every taught item once,
  production form via chooseType prefer, capped at 6 reps [tune ~90s], "The lap: everything
  from today, once, quick." chip on rep 1). The miss ruling's clause lands: a missed summit
  serves SCAFFOLDED at the encore (run.summitMissed consumed). Machine encore = 2 reps as
  ruled: one weld-form + one conveyor-form.
- THE INPUT CLIMB live: conveyor and weld swap tiles for the KEYBOARD at the letter-rung
  threshold (exposures >= 5 + difficulty [tune, shared]) - climbed conveyor cues type the
  filler into the slot (typo/accent tolerance), climbed welds type the sentence (standard
  grading + correction). The lesson's shape never changes; the input hardens.
- Harness: THE ENCORE + THE CLIMB stories added. Verified: composed shapes (machine ends
  weld-encore -> conveyor-encore -> close), summit-miss scaffolding, slot typing, typed weld.
- SPRINT 2 IS COMPLETE: conformance (v216) · the slide (v217/227) · intro ladder + MC
  retirement (v221) · machine family with Forge/Conveyor/Weld/Exchange (v224-225) · encore +
  climb (v228). Every lesson in the app now breathes to the ruled map.
- Noted for Sprint 4: one Survival lesson composes ~50 beats (13 items x full ladder) - lesson
  SIZE is now the pacing frontier, not exercise flow.

## 2026-08-03 — Slide re-tuned to 350/350 (v227)
- Tom's re-pick from the harness variants: the slide runs 350ms both halves (was 400/400).

## 2026-08-03 — Tom's 10-note triage: 4 quick fixes (v226)
- fill_blank was the LAST 4-option exercise: now 3 (ruling 4 finally complete app-wide).
- Pairs matches ding and CLIMB: each match re-pitches the correct clip (playbackRate,
  preservesPitch off; 1 / 1.12 / 1.26 / 1.414 [tune]) - the sound map's first landing.
- Idle waveform bars hidden on matched/settled cards (read as stray dots beside the word;
  visible only while playing). Artifact delta flagged for pairs + sound-choice.
- Slide speed variants back in the harness (shipped 400 / 350 / 300) for Tom's re-pick.
- Logged for chat: lesson re-entry greeting, sound_choice EN translation, logo tint,
  progressive letter supply for long trays, the close as ceremony. Full triage in backlog.

## 2026-08-03 — MACHINE FAMILY stamped (r6) + all six deltas built (v225)
- design/machine-family.html committed (stamped r6). Deltas live: D1 one replay-hint string
  ("Tap to hear it again"); D3 THE WELD (full-sentence build, bare lowercase tiles, fuse
  dresses in place, a real production rep); D4 exchange miss = wrong-then-release THEN the
  correct washes (never instant auto-select; sound_choice renderer queued for the same
  pattern); D5 THE FLIGHT built exactly (real seat at true size, frozen composite - drift
  measured at -4px mid-flight, was +10 before counting seat margins - hero flies alone 420ms
  transform-only, words rise after landing, stage collapses once); D6 tiles are bare, the
  fuse dresses them (forge + weld).
- Flow ruled + composed: Forge -> Conveyor 4x1 -> Weld x2 -> Exchange x2 -> Close; machine
  encore 2 reps [tune] and the climb over conveyor+weld land in increment 5.
- Six anti-drift rules merged (constitution: Anti-drift family; README-FIRST): headlined by
  ARTIFACT-SHELL.HTML now in the chat-design-pack - canonical skeleton, fonts to weight 800
  (the old base stopped at 700: every past artifact synthesized its boldest weight), live css
  embedded, regenerated by the ritual script (design/artifact-shell-template.html +
  tools/build-artifact-shell.mjs). Four decisions recorded.

## 2026-08-02 — SPRINT 2 INCREMENT 4 SHIPPED: the machine family (v224)
- THE FORGE-PRESENT: machine lessons open with ONE present-card screen (frame big with dim slot,
  meaning, the beat line as context, anchor, voice) and the BUILD as active confirmation. Fuse ->
  the slot opens (200ms) -> the same stage becomes THE CONVEYOR: streamed cues (cue grammar at
  23/700, blessed), learner fills the slot from the lesson's fillers, the machine speaks each
  phrase made. No present cards in machine lessons; taught-moments moved to fuse/first-serve.
- THE NEW-MARK: first serve = settle-in rise + one autoplay + dotted gold on the tile;
  tap-to-check gloss chip on marked settled words (nmTaps telemetry); clears on first
  production. Settled-correct slot line = SOLID green always (Tom: dotted green read as
  semi-correct). Short frames (hay) forge at letter scale; quiero/necesito borrow the bring-me
  confirmations for their exchange.
- THE EXCHANGE: the ask mounted, the reply through the hero stage (autoplay), resolve on
  comprehension; reuseId welds record exposure (the spiral audible); stage breathes into the
  played-line. The FLYING-SPEAKER reveal is PARKED for the exchange artifact session (layout
  reflows mid-flight; chat blessed the motion, the fade ships interim).
- Also: fill-family EN lines at cue scale; forge->conveyor handoff breathes; five embedded
  "Think:" anchor prefixes cleaned in both packs (doubled on present cards). Constitution:
  machine arc + new-mark laws merged; decisions recorded.

## 2026-08-02 — Tom's 28-note triage: 4 quick fixes shipped (v223)
- Intake process live: Tom streams notes, Code triages. This batch: 4 QUICK FIXES (flame swell on
  open · pairs caps + varied seat · sound-off escape re-bites at render, a real regression since
  compose-time types · dial numbers NaN-proofed + promise-line restricted to new users), 13 items
  logged/parked with owners in docs/backlog.md, 6 answered inline, rest confirmed already
  done/queued. Full triage in the backlog's 2026-08-02 section.

## 2026-08-02 — Increment-3 rulings executed + ladder-beats stamped (v222)
- Miss ruling (option c+) live: arc-internal misses never re-queue (the arc's remaining beats are
  the retest); a PRODUCE miss marks run.summitMissed for the encore to serve scaffolded (increment
  5 consumes); rung-down's floor is now recognition - the Present card NEVER re-serves.
- ladder-beats.html r1 committed to design/ (Grasp + Variation pixel artifact). Cue grammar
  minted + built: micro-caps label (11/600 dim) + meaning at content scale (17/600) - the
  conveyor's cue adopts it at build time. Wrong tile: wrong-then-release (900ms) then dim; tray
  recedes on settle (supply rule); grasp audio already at standard 44. Constitution + DESIGN_PAIRS
  + context pack updated; lint green (0 failing, 7 checked).

## 2026-07-29 — Sprint 2 increment 3: THE INTRO LADDER + MC retirement (v221)
- Ruling 3 live: every new item's first lesson runs Present -> Grasp -> Build -> Variation ->
  Produce (typed cold - the sanctioned first summit, ruling 9). Arcs interleave 2 at a time;
  Produce holds to the end. Beats an item can't honor are skipped, never faked. Machine items
  derive their Grasp from the frame filler (_graspFromFrame) and grasp distractors from sibling
  filler glosses - all 5 machine lessons run the full arc. Two new renderers: grasp (word-scale
  MC, 3 opts) + variation (frame-mount, slot, filler tiles; ungraded, exposure only).
- Ruling 4 live: MC is word-scale (<= 2 tokens) only, everywhere; ALL option-picks are 3 options
  (mcOptions, reply); ladder fallback + sound-off swaps honor the ban (phrase items fall to
  letter rungs, never MC). Ruling 5 audit: packs clean (Si/No are answers, not glue).
- Verified: 34/34 lessons compose with zero ladder violations; real-click walkthrough
  primer -> present -> grasp -> ... ; Tom played the machine-lesson arc and approved.
- OPEN (chat): the re-ask after a missed NEW phrase (Tom: same-type re-serve feels punitive);
  variation/grasp visual design session (cue line too small - DOM exports in Tom's folder).

## 2026-07-29 — Gloss-forms + all three rulings settled (v220)
- Chat's rulings back: weld 5 blessed, BOTH guard deviations upheld (place stays out of
  quiero/necesito; deictic + amenity join the set - nine tags total). New gloss ruling from Tom's
  catch executed: fillers carry gloss-forms beside article forms (weld.gloss overrides the
  extracted en); esto glosses "this one" - "Could you bring me this" is gone from every weld.
  Re-audit: 49 welds, 0 failures, no bare "this". decisions.md records all four.

## 2026-07-29 — Reply-sets banked (v219)
- Chat's 28 exchange replies (5 machines) transcribed onto machine lessons as `replies:` in
  curriculum.js - pure data, unused until the exchange builds (increment 4). Exact-match pass
  found 5 reuse welds (chat marked 4; "Está cerrado hasta las cinco" also matches verbatim).
  Authoring rules merged into the constitution (Replies family). Pack audit clean.
- Sprint 2 build order stays: increment 3 (intro ladder + MC retirement) next; nothing blocked.

## 2026-07-29 — The slide's final speed: equal halves 400/400 (v218)
- Tom A/B'd four speeds in the harness (450/500 shipped, -10/-15/-20%); the winner is SYMMETRIC:
  400ms out, 400ms in. Shipped app-wide; harness variants collapsed back to the one shipped story.

## 2026-07-29 — Sprint 2 increment 2: THE SLIDE (v217)
- The slide is live, Tom-approved in the harness after three tuning rounds: the whole exercise
  rides off the LEFT edge solid (450ms), the next rides in from off-screen RIGHT (500ms), the
  field + progress chrome persist as the same DOM nodes (runner shell reuse in renderQuestion).
  Final values are [tune]d well past the canvas's 260ms/40px, which read as invisible on eye.
- THE BUG THAT HID IT: qenter's animation fill pins transform forever, and an animation beats a
  transition — every previous exit SNAPPED invisibly. slideOut() now releases the entrance class,
  forces a reflow, then starts the travel; all four exit paths route through it. Traced the
  computed transform frame-by-frame to prove real travel.
- Insights whisper empty state shipped (Tom's pick, chat's #2): "Insights arrive after a week of
  practice." when no trend exists yet; flat/falling weeks for established users stay silent.
  Closes the last Sprint 1 open.
- New harness story: "Sprint 2 — THE SLIDE (3 exercises, tap through)".

## 2026-07-28 — SPRINT 2 STAMPED by chat; build increment 1 SHIPPED (v216)
- Chat's lesson-feel session closed: nine Tom-ratified rulings (headline: advance-on-TTS is the
  graveyarded auto-advance), the breath map (INTRO ARCS -> THE MIX -> ENCORE -> CLOSE), conveyor +
  exchange as the machine drills. Files: tripfluent-sprint2-handoff.md + composer ruling (executed
  v215) + design/lesson-breath.html (STAMPED canvas - NOT YET RECEIVED, Tom to export; constitution
  ritual + canvas-dependent builds wait on it).
- Increment 1 (checklist item 1) live: the present card's 650ms auto-advance replaced with a
  learner-paced Continue (it was the app's LAST timer-paced exit - the resolution frame already
  conformed); speak()'s dead onend socket removed so advance-on-TTS can't return; reveal [tune]s
  applied (res-grown 600ms hold -> live from first paint with ~150ms staggered beats, option settle
  300ms, played-line already 280ms).
- OPEN (chat): reply-set authoring on fresh pack-state (export riding with this report) · insights
  whisper copy (chat votes #2: "Insights arrive after a week of practice." - Tom's word pending).
- NEXT (build order): slide -> intro ladder -> MC/glue retirement -> conveyor+exchange -> encore +
  input climb -> harness stories.

## 2026-07-28 — Composer guard executed: semantic tags, default-closed (v215)
- Chat's ruling on the 121-weld evidence (tripfluent-composer-ruling.md) is live: fillers carry
  feature tags in curriculum.js (`weld:` field, 22 items authored), frames declare accepts
  (WELD_ACCEPTS, lesson.js), article law enforced (hay = indef only, donde esta = def only,
  quiero/necesito prefer indef, cuesta/traer keep home dress), everything else DEFAULT CLOSED.
- 121 welds -> 49, every chat spot verdict passes (asserted by script against the REAL extracted
  functions; roster in composer-welds-after-guard.md). Live in-app check: all six frames emit only
  legal welds, none starved. decisions.md + CLAUDE.md item-fields updated.
- Two flagged deviations for chat: place excluded from quiero/necesito accepts; deictic + amenity
  added as tags. Mexico pack fillers are untagged -> composer closed there until its authoring pass.

## 2026-07-28 — The rail stays pinned while tabs scroll (v214)
- Tom: on the three non-home tabs, scrolling carried the topbar (and its veil tint) off-screen.
  Root cause: the v169 axis-lock put overflow-x: clip on html+body, and an overflow-x rule on the
  page root silently breaks position:sticky on iOS Safari (desktop browsers tolerate it, which is
  why every harness check looked fine). Fix: the sideways clip moved to main#app (the topbar is a
  sibling, so sticky survives); touch-action pan-y on body still stops sideways finger-panning.
  Verified: all three tabs pin the rail + veil, no sideways scroll anywhere, home unchanged.

## 2026-07-28 — Meaning check: wrong option recedes (v213)
- Tom: on the new-phrase meaning check, a wrong tap should grey out the tapped option, not just
  gold-ring the correct one. Added .opt.dim (0.45 opacity, dim text, untappable) on the wrong
  tap alongside the existing gold-ring hint. Delta flagged for chat's present-card artifact.

## 2026-07-28 — New-phrase meaning check gets the ding (v212)
- Tom: the correct ping was missing on the new-phrase card. The present card's two-option meaning
  check gave the success haptic but no sound (it predates the resolve-audio work). Correct tap now
  dings; the wrong tap stays soft on purpose (the card is ungraded and can't be failed - it
  gold-rings the right answer instead).

## 2026-07-28 — Keeper reverted: the voice outranks the ding (v211)
- Tom: with v210's keeper, exercise-start audio broke — on iOS a playing media element stomps on
  speechSynthesis. The keeper is gone (and a comment in audio.js forbids its return). Media-clip
  dings stay (v209 reliability); latency trimmed instead by rewinding clips AFTER playback (a
  pre-play seek was adding to the next ding's start cost). Residual cold-start beat on the first
  ding of a burst is an iOS floor; options if it still bothers: fire the ding on pointerdown
  inside renderers, or re-bake clips louder/sharper so onset reads faster. Awaiting device read.

## 2026-07-28 — The ding starts on time (v210)
- Tom: v209 dings land but a beat LATE. Cause: iOS spins the media pipeline down when idle; a
  cold <audio> play() pays the wake-up cost. Fix: a keeper — an inaudible looping clip (20Hz at
  -60dB) that holds the pipeline warm while the user is actively tapping, self-pausing after 60s
  [tune] of quiet so background music isn't held hostage between lessons. Any tap or ding
  (re)starts it. Also: the correct-ding recipe is UNCHANGED since forever (E5+B5, same envelope,
  same gain); v209 only changed the delivery lane — it now follows media volume, not ringer
  volume, and the full two-note chime finally plays reliably, which can read as "different".

## 2026-07-28 — The ding becomes media (v209)
- v208 (audioSession + wake-on-tap) did NOT fix it on device: live WebAudio on the iOS PWA stays
  unreliable — TTS interrupts it and the silent switch mutes it regardless. Stopped fighting it:
  each ding is now synthesized ONCE offline (OfflineAudioContext -> WAV blob) and played through an
  <audio> element — the same media lane TTS rides. "If the voice is audible, the ding is audible"
  is now true by construction. Clips prime (muted play/pause) on early taps to satisfy the
  gesture-unlock rule; playSound is a rewind-and-play. Ding loudness stays at the authored gain
  (0.18) [tune if quiet next to TTS].

## 2026-07-28 — The missing ding, root-caused (v208)
- Tom's real complaint behind 7/25-6: the ding often doesn't play AT ALL on iPhone, even with the
  silent switch off. Cause was three iOS facts in audio.js: (1) TTS and WebAudio live on different
  audio channels — the silent switch mutes WebAudio (the ding) but not TTS (the voice); (2) iOS
  suspends/interrupts the WebAudio context after TTS, lock, or calls, and playSound scheduled notes
  on the frozen clock without waiting for resume() — those notes are swallowed silently; (3) nothing
  re-woke the context after interruptions.
- Fix: navigator.audioSession.type = "playback" (iOS 17+) puts the ding on the same media channel as
  the voice — the law is now "if the voice is audible, the ding is audible"; a persistent pointerdown
  listener re-wakes the context on every tap; playSound waits for resume() before scheduling.

## 2026-07-27 — SPRINT 1 SHIPPED (v207): eight backlog quick fixes
- Streak flame hidden until a profile exists (intake shows no streak) · 300ms tap guard on fresh exercises [tune] (fast Continues were mis-selecting) · score-reveal clears the camera + pace tick un-clipped (overflow:visible) · sheets cap at 78vh so the backdrop escape is always reachable (the by-scenario trap) · insights whisper = 1 week [tune] with copy updated (new-user empty copy = open chat question) · the ding lands before the phrase speaks (250ms [tune]; TTS was ducking it) · sound audit: word/phrase fill were resolving SILENTLY (noAudio conflated row+speech; decoupled via noAudioRow — fills now speak, redundancy rule) · composer evidence generated: 121 novel welds enumerated to Tom's folder for chat's legality ruling (the "Where is a table for two" family).
- Pace-tick timing confirmed correct-by-design (trip date + 5 sessions + history); first-reveal always shows one via fallback.

## 2026-07-27 — Rail-shed hotfix (v205): the runner carries its own safe-area
- Tom's catch: with the rail gone, runner content became topmost and the progress row clipped under the dynamic island (the topbar had been absorbing the inset). .runner now pads calc(16px + safe-area-inset-top). The shift-up itself is the intended design (the runner owns the screen); only the inset was missing. Applies to questions/chains/speed (shared .runner padding).

## 2026-07-26 — HEADER BEYOND HOME stamped + BUILT (v204)
- The rail beyond home: wordmark + flame (Tom kept the logo at review); chip home-only; eased veil; screens own titles. (chat's stamp, same-night session)
- Build: chip gated to body.home-lit (display none beyond); rail padding 14/24/8; the eased 4-stop veil replaces the 85% cutoff everywhere the topbar renders; DESIGN_PAIRS.headerBeyondHome added; constitution gains "the rail" family.
- DOUBLE-CHROME RECONCILED: not a leaking variant — the export's "runners don't render the topbar" line was documentation error (no code ever hid it; every runner wore both chromes). Now enforced: body.in-runner sheds the rail on questions/chains/speed/primers; every tab surface restores it via showTabbar. Wording note to chat: home's trip header itself is not tappable for switching — the home-only chip + Profile trips carry it; coverage intact.
- Canvas deltas logged: Progress/Profile adopt content tabtitles at next touch.

## 2026-07-26 — THE HYDRATION INVARIANT (v201): no read, no write
- v200's pull was best-effort with an unconditional push — a cold-boot network miss reproduced the ambush (row clobbered again post-v200). The permanent client-side rule: a device that has not successfully READ the vault this session may never WRITE to it. _cloudHydrated gates every push; cloudSync itself pull-merges first when unhydrated and SKIPS the push if the pull fails; login + sync-code restores count as reads. Settings now shows both directions ("backed up X · restored Y").

## 2026-07-26 — THE AMBUSH (v200): boot pushed before it ever pulled
- The final mechanism, post-restart-proven: app.js boot ran cloudSync() (a blind PUSH) the moment the app opened — a signed-in device instantly overwrote any server progress it hadn't seen. Every manual vault repair died at Tom's next app-open, BEFORE the sign-in that was meant to receive it. The zombie-tab and stale-code theories were partially real earlier, but this explains the persistent post-v199 clobbers with verified-current code (harness restores identical data 16/16).
- v200: bootSync() = pull-merge-THEN-push. The app self-heals from the vault on every launch; sequence discipline is no longer required from anyone.

## 2026-07-26 — The deeper truth (v199): the device was executing MONTHS-OLD JavaScript
- Tom's repaired row was clobbered AGAIN by a sign-in that toasted "progress restored" — while the harness restores the EXACT same data perfectly under both fresh-local and stale-local scenarios. By elimination: the device's PWA runs June-era code (the pre-merge-helpers login-rollback bug) under a service worker that never activated its replacements; the version line lied because cache names show pre-created caches of workers that never took over. Every fix since ~v19x has been shipping to a device that never executed it.
- v199: APP_BUILD stamp in config.js shown beside the SW version on the splash ("v199 · v199" — a mismatch or missing stamp = stale JS, undeniable); registration.update() forced on every boot so waiting workers stop waiting.
- Tom's row re-repaired (third time). Prescribed device reset: delete the PWA AND clear Safari website data for tshowlan.github.io, reinstall from Safari, sign in. That guarantees a fresh worker + fresh code; the vault restores from the server.

## 2026-07-26 — ROOT CAUSE FOUND + FIXED (v198): the silently-skipped restore that then clobbered the vault
- The full chain, proven by experiment: (1) doLogin treated a null get_player as OPTIONAL (`if (p) applyPlayer(p)`) — a transient miss silently skipped the restore and rendered a fresh home ("First words"); (2) the v195 post-login push then pushed that fresh-empty state OVER the good server copy (observed live: Tom's row held the day's lesson + 13 learn records at 20:47, clobbered to June-state by his sign-in at ~21:00). The merge itself is INNOCENT (full applyPlayer flow verified perfect against a reconstructed good row on a test player).
- Fix: RESTORE IS ATOMIC OR LOGIN FAILS — get_player retries once, then throws ("Nothing was changed, try again"); the post-login push only runs after a successful restore. doRestore already safe.
- Tom's vault repaired by hand from backup: June data + sp0-first-words completion + today's session/history (the 13 clobbered SRS records are unrecoverable; strengths rebuild through practice). Test-player rows used for all destructive experiments; Tom's row backed up before any write.

## 2026-07-26 — The two-identity diagnosis (v197): vault is write-once, login adopts the authoritative row
- Tom's vault row inspected via sync code: a JUNE snapshot (pre-restructure lesson ids, 0 learn records, history ends 07-05) — while the device's "backed up just now" pushes verifiably landed elsewhere (sentinel write/read on the row works perfectly). Conclusion: the device pushed under a DIFFERENT player identity than the one the account's vault restores — two identities, login picks the stale mapping.
- Hardening shipped regardless of which fork Tom confirms: vaultPush is now WRITE-ONCE (ignore-duplicates — a transient vaultPull failure during login can no longer rebind the account to a fresh empty player and orphan the data); login's no-vault branch re-pulls and ADOPTS the authoritative row when one exists.
- Tom's row was sentinel-tested and fully restored from backup. Open question to Tom: which email showed on Settings during "backed up just now" vs. which email was used to sign back in — if they differ, the missing progress lives under the other account.

## 2026-07-26 — Backup made visible (v196): truthful status line + sync code + push telemetry
- Tom's controlled round-trip FAILED (lesson -> delete -> reinstall -> sign in -> First words again), falsifying the "working as designed" call. Server round-trip verified GOOD via live RPC test (sync_player/get_player return lessons+learn intact) — the break is client-side or sequencing.
- Instead of guessing: cloudSync now records every push outcome (state.cloudLastPush / cloudLastPushError); Settings' account row shows the truth ("backed up 3 min ago" / "backup FAILED: ..." / "no backup yet"); the sync code escaped the Groups gate (signed-in Settings row) so a failing vault can be inspected directly.
- Next: Tom re-runs the loop with visible checkpoints (sign in -> status says backed up -> lesson -> status updates -> delete -> reinstall -> sign in). If it fails again, the sync code pinpoints the vault row.

## 2026-07-26 — Vault diagnosis + login push (v195)
- Tom's "restore gave me First words" decoded: NOT a restore bug — the vault only receives progress while SIGNED IN, and the recent progress was made signed out (the create-account banner was visible on home throughout). The vault faithfully restored its last signed-in snapshot. Unrecoverable by design; the sign-in door (v193) prevents the recurrence by making sign-in reachable before intake.
- Hardening: doLogin now pushes the merged state up immediately after restore (was: wait for the next lesson-finish/pagehide sync). Round-trip test prescribed to Tom: lesson -> delete -> reinstall -> sign in -> lesson still done.

## 2026-07-25 — The staleness class, closed (v194): HTTP-cache bypass + truthful version line
- Root cause of every "version says new, code is old" this week: the SW's network-first fetch went through the HTTP cache, and GitHub Pages serves max-age=600 — for 10 minutes after a deploy the "fresh" fetch returns stale files, while the splash version line read the INCOMING SW's pre-created cache name. Tom saw v193's label over v192's code (the missing sign-in button).
- Fix: fetch(request, {cache:"no-cache"}) forces ETag revalidation on every asset (304s, cheap, always fresh); the version line now asks the RUNNING worker via postMessage (cache keys lie mid-update). From v194 on, one cold open lands any update.

## 2026-07-25 — The reinstall door (v193): sign-in on the onboarding welcome
- WHY progress dies on reinstall: deleting a PWA wipes device storage (state + auth token) — that is platform behavior, unfixable; the account vault is the recovery. The PRODUCT bug: login lived only in Settings, BEHIND the intake, so a reinstalling user had to redo onboarding to reach the restore. Fix: "Have an account? Sign in" (quiet linkbtn) under Plan my trip on the welcome screen; renderAuth gained a backTo param (back returns to welcome, not Settings); successful login already restores the vault and lands on home. Verified in harness.
- Delta for chat: the onboarding welcome gained the sign-in door without an artifact pass (Tom-requested, existing components); adopt into the onboarding artifact at next touch.

## 2026-07-25 — Arrival hotfix 5 (v192): the halo's top edge
- Tom's catch on v191: a residual line at the TOP of the halo. The aura's box extended only 46px above the mark while its gradient radius wanted ~101px — the glow clipped at its own container's top edge. Fix: closest-side gradient sizing in a roomier box (inset -96/-110), which by definition reaches zero alpha exactly at the nearest edge — nothing can clip, in any engine. Build + artifact.

## 2026-07-25 — Arrival hotfix 4 (v191): banding, not edges — the tint learns to dither
- The remaining "lines" were OLED GRADIENT BANDING: the tint's abrupt 60% falloff quantizes into visible elliptical rims at low alpha on device (invisible on desktop). Two-part fix: eased multi-stop gradients (tint 6 stops to 84% reach, aura 5 stops) spread the falloff, and a 5% tiled-noise dither layer (#splash::after, tiny generated PNG) breaks what remains into grain. Applied to build + artifact.
- Also explains the web-vs-PWA difference Tom saw: the PWA was painting stale cached CSS (network-first still needs a full force-quit to drop the old sheet). v191 + two cold opens should converge both.

## 2026-07-25 — Arrival hotfix 3 (v190): the aura is a layer, never a filter
- The line survived v189 because it was a SECOND artifact: the lantern aura was a CSS drop-shadow FILTER, and iOS Safari clips the filter's paint region at a straight horizontal edge above the mark (desktop doesn't clip, so review missed it). The aura is now its own radial-gradient layer behind the mark (::before, inset -46/-60) — no filter region exists to clip. Applied to build + committed artifact; pattern for the constitution's motion/light family: glows are LAYERS, not filters, on device.

## 2026-07-25 — Arrival hotfix 2 (v189): the pre-lit eclipse orb
- Tom's catch: a glowing line above the lighthouse from frame one. Cause: the flood's two chained animations both used fill-mode BOTH — the later one (arr-flood-out, from opacity:1) wins the cascade during its backwards fill, pre-lighting the orb at t=0. Fix: flood-out fills FORWARDS only; the orb now holds opacity 0 until the eclipse (verified). Same one-word fix applied to the committed artifact (canvas-fixes-now) — chat to mirror in the canvas original.

## 2026-07-25 — Arrival hotfix (v188): the nav pill's centering survived the formation
- Tom's catch: post-splash the tab bar beached half off-screen. Cause: #tabbar centers via transform translateX(-50%), and the formation's translateY(4px) + arr-in transform:none both sheared it. Fix: the floating nav forms OPACITY-ONLY (the ceremony's precedent, now shared); centered at 0px offset during and after the arriving window, harness-verified.

## 2026-07-25 — THE ARRIVAL BUILT + SHIPPED (v187): the splash session closed, triage items 1-8 all landed
- Sequence per the contract: tinted black + lighthouse (arr-rise, gold aura) -> eclipse from behind the lantern (silhouette, consume 1.95s) -> daybreak to the THEME'S ground -> splash removes 2.6s -> formation in session-end's meter (photo 600ms beat, dials at its completion, tile/practice/lines/nav, whisper last 1.55s) -> the candle (atmo-ground ignites 1800ms [tune], one curve, opacity only).
- Tap-to-skip anywhere snaps to the finished home (verified: mid-eclipse tap -> everything formed instantly). Reduced motion: static marks -> crossfade -> formed home. Non-home boots (onboarding) get the door without the formation, gracefully.
- Formation mapped artifact->app: .atmo->.home-atmo .atmo-photo, .dials->.scores/.empty-hero, stack->.hero-tile/.practice, lines->.topbar/.trip/.home-diverge, .ground->.atmo-ground (the candle). Marks recomposed verbatim, never redrawn; runSplashZoom stays dormant; beacon sequence retired (markup canonical).
- Laws merged (light-turns-on, two-doors-one-meter, splash-is-a-curtain), decisions + graveyard appended, harness story "Arrival — the door", real-boot verified (zero stuck-hidden elements). Lint green.
- BOARD: Mexico (pack-state exported, narr cast waiting) · practice-chooser design · Progress depth brief · session-end stamp cut.

## 2026-07-25 — SHEETLESS FAMILY-WIDE (v186): earReveal on all five ear exercises
- Chat's carrier map executed: sound_choice's CORRECT OPTION carries the reveal (green wash over solid, replayable after settle — pairs-pattern tap); audio_cloze's fill settle and ear_build's assembly settle carry theirs (nothing added; a wrong assembly never fuses — the standard res block reveals in place); listen_choice/listen_type keep the played-line.
- Constitution law restated with the carrier map; all three miss paths verified sheetless in the harness (wash needed a dual-block dark rule — the pcard solid override outranked it). Lint 0 fails.

## 2026-07-25 — STAMP RECONCILED + TWO RULINGS SHIPPED (v185): the listening family is CLOSED
- Stamped listening-family.html committed (Tom-saved: toggle dead, clock hardwired, .whisper-escape adopted, caption = pure spec). Acceptance diff run: clean after triage (live-token precedence x3, font-stack noise, resolved-state pairs absent from the artifact's initial state; one .hint height row traced to a frozen-pane measurement, visually verified correct).
- RULING one correction surface per miss: listen_choice misses now resolve IN PLACE (played-line + wrong-then-release + Continue; no sheet, no wash, SRS unchanged) via q.earReveal in finishGrade; constitution law added, design-system SS3.3 gains the ear-family exception. Other ear members keep the sheet until they too reveal in place.
- RULING "Can't tell, skip" RETIRED from listen & type (the escape covers modality, the miss + rung-down covers difficulty).
- Grep-the-class-name absorbed chat-side (canvases verify against live styles.css at derivation). Pairs-board field flag: harness shows no collision so far; stays open for Tom's eye.
- THE LISTENING FAMILY: designed, shipped, built, reconciled, stamped. Next: the splash session.

## 2026-07-25 — LISTENING FAMILY + THE FIELD SHIPPED (v184)
- Chat's handoff built in full: listen_type hero stage (64px size variant, matured-input resolution, en adjacent), listen_choice played-line reveal BOTH paths (the ear never loses the answer), wrong-then-release (900ms [tune]) + settle uniformity, autoplay unified 350ms [tune].
- THE FIELD app-wide: 74-facet landscape (SVG verbatim from the artifact) behind every runner (exercises + chains + speed round); opaque composites --solid-card/--solid-track on all functional surfaces incl. pbar + strength-ring tracks + dark keytiles/pcards; light layer clock-bound (7-19 [tune], run.daylight at session start, both themes).
- Sound-off escape: whisper above Continue on all five ear exercises; tap = swapnote + sibling swap + session flag (_audioOff extended → composer swaps the rest); reset row in the session sheet ("Turn sound back on"). OS-mute detection dormant (web PWA, Capacitor-only).
- Ritual done: constitution +2 families +2 graveyard entries, decisions ×6, DESIGN_PAIRS.listeningFamily, specimen field section (SVG pulled LIVE from lesson.js), lint 0 fails, exercise-base v2.1 committed.
- DELTAS FOR CHAT: (1) the saved artifact is the r22 CANVAS — the stamp cut is owed (caption + tri-state toggle); acceptance diff runs when it lands; (2) .linkbtn.whisper ships as .whisper-escape (class collision); (3) listening misses still open the correction sheet per §3.3 (reveal runs behind its scrim) — rule if the sheet yields for the ear; (4) listen_type footer keeps "Can't tell, skip" (artifact never saw footers) — rule at re-issue; (5) dark matched pairs cards now solid (opacity law outranks their frost).

## 2026-07-25 — TOM'S FIX BATCH SHIPPED (v183): practice chooser, sound autoplay, swap copy, speak hardening
- Practice chooser: Recommended = stalest learned lesson ("Review: First words · 13 fading, your oldest weak spot"), topic fallback, disabled until a lesson is done; the next-lesson row is GONE from the chooser (tile owns it). New practiceRecommend() in screen-home.js.
- Pairs + sound choice auto-play their first tile on entry (450ms, never auto-selects); correct pair matches no longer replay (artifact's "sound, meet spelling" superseded — canvas delta).
- Close-swap: chip now carries the full target (Ask/Say: composed EN); root-caused the "Wherethis?" bug to mixed en shells ("Where is" + "Where's") — glosses normalized both packs, _enShell refuses non-word-boundary shells.
- Speak exercise: single active recognizer, abort on escape/resolve, tap-while-live stops, 8s watchdog for engines that never fire onend. Verified: mic-blocked environment resets cleanly and the escape always lands.
- Harness gained listen & type + speak it stories (both were missing). Chat items in flight separately: listening-family session (5,7), splash session (8).

## 2026-07-24 — RESIDUE RULINGS: SPAIN READS 36 · 0 · 0 (v182)
- Chat's three rulings executed: (1) band tolerance ±0.2 min (TOL in atlas; sub-tolerance = model noise, closes s4-hear/sp-help/s3-ferry); (2) kit overage sanctioned when it buys build-eligibility (First words 6.8 / Numbers 6.3 kept; SANCTIONED_OVER note in atlas, shown never silently swallowed; re-measure with telemetry before any trim); (3) s4-landmarks Sagrada Família phrase chunked.
- Atlas re-read: 36 lessons · 0 open gaps · 0 outside band. SPAIN IS DONE: all lessons in band, all primed, every phrase homed once, the finale says hasta la próxima.
- Pack-state exports now include narrator turns (both packs) per chat's canon request. Board: Mexico next (pack-state exported, inherits every law/band/template/instrument).

## 2026-07-24 — SPAIN COMPLETION AUTHORED (chat) → SHIPPED by Code (v181)
- 39 phrase adds / 19 lessons (sweep law: 4-8 tok bias; chat's TLDR said 38, actual count 39), 5 chunk specs, 2 kw fixes, 5 primers (s5-real, s5-fix, both chains, s4-room) w/ missions + guessItems.
- Chain-lastnight repaired: the missing buen-viaje reply becomes "Gracias, hasta la próxima" (new item, home: chain-lastnight; the cultureNote payload is now learnable). Narr opener deleted (the new primer scene absorbs it); Toni's vermuteria epilogue retained. NOTE: the "undefined turns" in the export were narrator turns the exporter didn't print (exporter fixed) — the missing reply was real.
- Ruling landed: chains skip the guess moment. The pre-lesson flow DID object (primer was gated on guessItem) — gate now accepts scene-only primers, guess step skips without a guessItem, and chain guesses borrow decoys from the deck (verified live: dinner scene->skip, lastnight 3-option guess).
- Next: atlas re-score -> read residue together. Then Mexico (pack-state file already exported; inherits all rulings).
- File: tripfluent-spain-completion.md

## 2026-07-23 — ATLAS RULINGS EXECUTED (v179): re-band, redistribution, split, seven duplicates
- Chat's four rulings landed (tripfluent-atlas-rulings.md): (1) LEDGER PRIMACY — machines audited by journey reps (>=15 [tune]); time band secondary, re-ratified 2-4; (2) redistribution before splitting — Numbers→sp-cash (veinte/cincuenta/cien + en efectivo home), First words trimmed (No entiendo + No lo sé → s1-rescue); (3) Checking in split at the key handoff — s4-room born (8 room phrases, primer awaits the writing session); (4) all seven duplicates deleted at their non-home sites per the adjudication table (context merged to home where richer).
- RE-SCORE: 36 lessons · 27 open gaps (was 35) · 17 outside band (was 26). All 7 machines green in the new band; First words 5.7 min and Numbers 5.2 min back in kit band; Checking in 5.1 min in band. CONFORMANCE LINT: 0 failing laws — fully green for the first time.
- Board reduces to ONE item: the Spain completion writing session (4 primers incl. s4-room, ~35 phrases with 4-8 token bias + chunking, redistribution residue: sp-cash 4.1/s1-rescue 4.4/s5 pair still under band until the sweep).

## 2026-07-23 — Font law sweep SHIPPED (v178) + letter-rungs r8 committed
- Chat's ruling executed: all 16 lint-caught tappables set the display font via one grouped rule (headline: .tab labels had rendered Arial since the tab bar was built). Lint font law now PASSES; base-citation check cleared by r8. Remaining lint FAIL: the seven duplicate items, sent to chat for home-assignment adjudication.
- design/letter-rungs.html r8 committed (Tom-saved, verified surgical: tray ruling, 0.3em gap, base citation) — first artifact through the full loop: designed → shipped → build-refined → re-issued to parity.

## 2026-07-23 — LETTER RUNGS + STANDING DESIGN GOVERNANCE SHIPPED (v177)
- word_fill + phrase_fill live (per design/letter-rungs.html): principled blanks (slip/conf telemetry first, trap heuristics fallback, ≤40%), slot color law (one bright NEXT slot), supply rule (live keys raised, spent recede 0.28), forgiveness at the blank, graceful grading (0-1 wrong taps pass with slips logged; 2+ = SRS miss + requeue, NO correction sheet, never dead-ends), tray→keys expertise reversal (exposures ≥ 5+difficulty, +1.0 atlas difficulty).
- Placement = Tom's scoping ruling: LADDER rung 2 (production band entry), rung-down re-ask law (typed misses step down phrase_fill→word_fill, climb back on success), second-chance re-asks. Sound-off sibling swaps (EAR_SIBLINGS) + per-slot timing telemetry (state.telem) shipped alongside.
- TRAY RULING (Tom, post-review): base letters only in every tray, no á/a pairs at any scale; the accent materializes at the green settle. Canvas delta open: letter-rungs.html specs the old tray + lacks a base citation.
- STANDING GOVERNANCE (chat's five-point system, all built): docs/design-constitution.md (all laws by family + graveyard) · design/exercise-base.html template family · dev/conform.html conformance lint (failures listed, never auto-fixed) · five-step handoff ritual (design-system §5.10 + CLAUDE.md) · design/context-pack/ (refresh script) · design/specimen.html living specimen (imports LIVE styles.css).
- LINT FIRST RUN (open, needs rulings): font law violated 16 more times incl. runtime-confirmed .tab → Arial (candidate systemic fix: global button font inherit — chat to rule); 7 duplicate items across packs (single-source violations — content rulings); letter-rungs.html base citation.
- Atlas rescored with the rungs in the flow; machine shortfalls expected to dissolve — re-audit next session.

## 2026-07-22 — Atlas v1.1: vet concessions, shape bands, Machine Exposure Ledger
- Chat's vet concerns answered IN CODE: (a) conceded partially — only 21 items pack-wide set author difficulty (rest default 2), so a token-length term joined the slot formula (+min(1.5,(tokens-3)x0.2)); (b) conceded — ramp (LSQ slope x body length, CLOSE EXCLUDED so its guaranteed 8+ spike can't mask a flat body) + peak now computed per lesson and sortable in the audit; flat flag = ramp <0.8 at 8+ slots.
- Shape bands ratified + live: machine 3-5 / kit 4-6 / scenario 5-8; global 6-min target retired. Re-scored: 35 open gaps, 26 outside shape bands (the bar ROSE for scenarios), 2 flat bodies, machines all still short - the letter-rung batch is expected to dissolve most of these.
- MACHINE EXPOSURE LEDGER built (new Machines tab): full-journey projection (every lesson first pass + replay + 6 practice sessions), counting own-lesson reps, close runs, filler credits, practice slots per machine. FIRST VERDICT: all seven machines land 20-26 total reps, none under the 60%-of-median line - the spiral holds the foundation, as designed.
- Telemetry answer for chat: NO per-slot elapsed-time logging exists yet (recordAnswer carries no timing); cheap to add when wanted [tune -> measure].

## 2026-07-22 — CONTENT ATLAS built (dev/atlas.html): the big-picture audit instrument
- Tom's ask: see how everything ladders up + find the gaps. A dev tool (harness-class, localhost-only, read-only sandbox — save() neutered, sims run on in-memory state) computing EVERYTHING from the live engine: real composeSession runs (12 per lesson per scenario), never spec descriptions.
- MAP: every lesson (both packs) with phrase count, primer status, machine/gated badges, est. time vs the 6-min target (4-8 band), difficulty 0-10, gap flags (thin/short/long/chunkless/keywordless/guess-stale/no-primer). Practice session card included. LESSON DETAIL: primer + one real composed run as a slot strip (ear-first T1s outlined, the close marked) + aggregate type mix + the difficulty ramp curve + per-item eligible-modes table. ENGINE FORKS: the ladder + mode families rendered from live constants, plus 13 fork/deviation cards (purity, T1 fork, first-pass cap + close exemption, second chance, rung-down, variety, replay, feasibility fallbacks, principled distractors, forgiveness, cram, escalation, session end) each with code anchors. AUDIT: sortable table, pass-median difficulty deviation, band outliers.
- Models are the audit's dials, all [tune] and shown in-tool: seconds/slot, difficulty/type + item modifier, 6-min target. Clean-run estimates (misses add time).
- FIRST REAL FINDINGS on load: Spain first-pass — 24 open gaps, 16 of 35 lessons outside the 4-8 min band (all 7 machines ~2.5 min short; Numbers that pay 7.0 min at difficulty 1.4 = long AND flat); Mexico: large unprimed set (primer wave hasn't arrived). The instrument works.

## 2026-07-22 — Home action stack SHIPPED (v176) — harness passed; four rulings applied (duration-promise law, presence visible, type tiers, scales pencil)
- Tile +20% (125px min-height, 18/16 padding, 11px row gap, type unchanged); Practice escalates in place: quiet → "N due" gold badge (≥3 [tune]) → urgent field ("N fading" badge; due ≥12 or retention-sag+≥6 [tune]) with the one-time arrival breath (verified: fires on first crossing only, re-renders still; state.practiceProm persists the crossing). Kicker conformed to artifact copy: "Next session". design/home.html DELETED per the handoff (git history archives it); DESIGN_PAIRS.homeActionStack added, diff clean (remaining rows: UA-button zeroing fixed; artifact-side #f0d060 kicker literal = token drift, flagged to chat).
- Process rules recorded (stamp cut §5.7, derive-don't-approximate §5.8); 4 action-surface rules in §3.9; decisions ×3. Practice-chooser DOM exported to Tom's folder for chat's design queue (built-but-never-artifacted).
- OPEN RULINGS FOR TOM (from the handoff): (1) tile duration "· 6 min" keep-or-drop; (2) .presence visible (build) vs hidden (old base) — artifact now shows it, confirm; (3) the 800-weight three-tier type law (600 control / 700 heading / 800 micro-labels <12px) bless-or-amend; (4) artifacts adopting the --space/--text scales [pencil].

## 2026-07-22 — Primer wave commit #4 SHIPPED (v175): all thirteen pass-2 scenes live
- Thirteen primers landed (scene + mission + guessItem each); ALL guessItems verified resolving in-lesson (including the four requires-gated lessons, checked against the raw pack). Six cultureNotes retired as woven (vermut, cortado, tipping, taxi, T-casual, Sagrada); three partial details overflowed to the Landed bin (taxi surcharge/Free Now, T-usual, Park Güell/timing). Cast canon: Pau, Carmen, Eva added; Andrés taxi-only, transport otherwise anonymous. Pack audit 0 hard errors.
- Every pass-0/1/2 lesson now carries a primer. Remaining unprimed: pass-3 chains (2, the bookend pre-written) + Mexico.

## 2026-07-21 — LESSON PURITY SHIPPED (v174): lessons own their content; Practice owns review
- Chat's feasibility questions answered with data: cross-lesson share was 20% of fresh-lesson slots, 40% of replays, and a cross-lesson warm-up rep OPENED every fresh lesson before the first card (Tom's sighting, traced to the weave's warm-up lead). No SRS coupling (recordAnswer is location-agnostic) — the split was cheap.
- Built: composeSession carries only the lesson's own items (presentations, T₁, re-tests, own-item pairs on replays, the close — its frame-swap filler stays the one sanctioned cross-lesson touch, ritual not review). composeReview (Practice) absorbs warm-up misses (leads), due backlog, cram criticals, boards, confusions. Verified: 0 cross slots in lessons; fresh lessons open primer → present; Practice leads with the recent miss. Spec §6.1 rewritten; decision logged with the data.
- OWED BY CHAT (design): home's dynamic Practice prominence (badge/ordering/hero-swap threshold [tune]) — the dials carry the incentive meanwhile. Commit #4 (13 pass-2 scenes) HELD as draft awaiting Tom's line-by-line.

## 2026-07-21 — Primer wave commit #3 SHIPPED (v173): guessItems fixed, thin lessons padded
- Four silent-fallback guessItems reassigned to in-list hooks (all verified resolving: ¿Puede repetir por favor? / el cambio / ¿Todo bien? / Me han robado). sp-cash 1→4 phrases (cash set), s4-hear 1→4 (locals set = replyTo seed corpus). DEDUP DEVIATION: "Aquí tiene" already lives in K3 with the change context, and item identity IS the phrase, so neither new set could carry it without duplicating the id; K3's copy absorbed the both-directions note instead (chat's pedagogy preserved, sets land at 3 each). Pack audit 0 hard errors; no duplicate ids.
- Pass-2 manifest exported to Tom's folder for the from-scratch writing block.

## 2026-07-21 — Primer wave commit #2 SHIPPED (v172): coherence pass + the Jordi discovery
- Four scenes revised verbatim (pa amb tomàquet in Marina's hands; Catalonia signs beat + antecedent fix; the Andrés plant; Sra. Rosa carries 112). Three woven cultureNotes retired (sp-table, s2-bathroom, sp-help); farmacia-de-guardia overflowed to the content-spec's Landed bin. s3-directions completed (mission + guessItem "la plaza", resolves in-lesson). Pack audit 0 hard errors.
- DISCOVERY during the rename: the pack already HAD the taxi through-line under the name Jordi — cast-list comment ("picks you up at El Prat") AND the pass-3 finale payoff ("Jordi dropped you near Plaça Reial"). Chat's planned arc existed; keep-the-world-take-the-name applied at all three sites; decision recorded. Andrés's finale drop-off is already written.
- MECHANICS ANSWER (blocking four guessItems): guessItems MUST resolve in-lesson (matched by es, id, or keyword) — unresolved ones fall back SILENTLY to the anchor item, so s1-rescue (¿Habla inglés?), sp-cash (cien), s4-hear (Que aproveche), sp-help (Es una emergencia) have been guessing on the wrong phrase since the Stage-0 migration. Chat supplies in-list replacements.
- Still waiting on Tom: thin-lesson padding bless (sp-cash cash set; s4-hear locals-lines / replyTo seed corpus).

## 2026-07-21 — Primer wave commit #1 SHIPPED (v171): 11 primers, cast canon, content spec
- Ten Stage-0 primers (7 machine-shaped, 3 kit) + s3-directions scenario scene landed in curriculum.js; machine/kit primers are scene-only (no mission/guessItem, so no pre-lesson interstitial — beat-hint + future-surface data per the handoff). Montse renamed Marina everywhere (9 sites; world kept, name changed); Núria/Sra. Rosa unchanged. docs/tripfluent-content-spec.md created (primer format rules + cast canon); decision recorded. Pack audit: 0 hard errors. frameGloss left in packs as dormant data (no renderer consumes it).
- FLAGS for chat: (1) s3-directions has scene only — needs mission + guessItem to fire the §4c.4 pre-lesson flow like its siblings; send the mission line. (2) The reply artifact's "Marina · The Harbor Café" is now canon-colliding (Marina runs a tasca) — relabel at next re-issue, noted in content spec.

## 2026-07-21 — Dial specs built (chat): momentum second-week ceiling + retention shrinkage — v170
- MOMENTUM third-term design: 45·(days7/5) + 25·(sess7/7) + 30·(daysPrior/5). DEVIATION FLAGGED: chat's pasted third term (days-in-14/10) computes 91 for one maxed week, contradicting its own stated properties; built the property-true variant (third term = the PRIOR week, days 8-14, target 5) — one perfect week = exactly 70, 100 = sustained both weeks. One-line revert if 91 was intended. Verified: 70 / 100 / 38 across seeded cases.
- RETENTION shrinkage per spec: n_eff = drilled + 0.3·baseline, display = (n_eff·raw + 20·50)/(n_eff+20), K [tune]. Note back to chat: the imagined day-one fake-100 never occurred — itemStrength reads fresh items ~37 (fragile), so shrinkage pulls small accounts UP toward 50 (verified: 10 fresh items = 46, was 38). Honesty about uncertainty cuts both ways; still correct.
- Canvas re-issue committed: variants blanks now dash-over-underline per Tom's direction (surgical: dashes + caption).

## 2026-07-21 — Native feel: horizontal axis locked; prompt font unified — v169
- The app pans vertically only (Tom): html+body overflow-x clip, overscroll-behavior-x none, touch-action pan-y pinch-zoom — sideways drags used to park the page off-center with no rubber-band (real scroll, not overscroll). Vertical bounce untouched.
- The big exercise prompt (.prompt 24px) wears the display font for ALL prompts now, en included, weight 800→700 — build-the-sentence was the last Inter holdout among display-scale text. Small dim en lines stay Inter (text face) deliberately.

## 2026-07-21 — Tom's cleanup seven — v168
- (1) Option cards conform to the variants artifact: .choice 15/500 app-wide (was 17/600). (2) The reply's scene line is narrative sentence case (14px dim, 16px gap), not the uppercase type label. (3) Ligatures off body-wide: the fi ligature was eating the i's dot ("wifi") — learners need to see letters. (4) Build tiles conform to the artifact tile spec (17/500, 1px border, radius 10, 8x12 padding; tray tiles sit quieter: bg-elevated + dim). (5) Fold fix: the resolution frame scrolls its Continue into view (requeued chip + choices could push it past short viewports; correction sheet itself verified viewport-anchored and fine). (6) Nav-light spill: #tabbar was missing the artifact's overflow:hidden clip; also bloom anchor now measured a frame after the bar shows (stale rects anchored it off-column on first paint). Harness clean() now rebuilds tabbar chrome (it was wiping navlight+tabs, lying to review).
- (7) The home lighting outlier Tom remembered = the standing 2026-07-17 flag in nav.js: home keeps its own ground glow + photo; adopting the shared bloom anchor is penciled for home's next revision — CHAT'S BOARD, design decision, not a bug.

## 2026-07-21 — Loose ends closed (chat): reward/cultureNote rehomed; canvas annotated
- Reward lines RETIRED as a surface (told-rewards redundant now reward is mechanical; "you can now X" fails the decay test). Content INVERTS into primer promises during the primer wave; cultureNote tips become CAST DIALOGUE in primers, overflow pencils to the Landed/in-trip spec. Pack fields stay as writing-session inputs; zero runtime consumers remain (verified). Decision recorded.
- session-end.html re-issue committed: max-width:300px annotated demo-frame-relative (one comment, verified surgical).

## 2026-07-21 — T₁ ear-first (chat-blessed) + dead code removed — v167
- The immediate post-presentation retrieval is now listen_choice (audio, no es text, English options): tested channel ≠ taught channel at T₁; distractors = co-introduced items by design. Sound-off/no-speech fallback → read-and-pick. T₁ slots carry a t1 flag so the §8.5 rhythm steer cannot retype them. Spec §6.1b + decision recorded.
- DELETED: renderIntro (old photo intro flow, ~51 lines) and renderMatch/onMatchTap (old text-match board, ~39 lines) — both unreachable; pairs is the review board, the weave is the intro. introPhoto() lives on for the primer.

## 2026-07-21 — Session-end ceremony SHIPPED (v166) — harness review passed, branch merged
- Tom's review pass beyond the r17-r19 riders: dial labels/deltas display font (ring-card button inheritance, latent on home since the dials shipped); no deltas on still dials (empty-ish + unmoved sides); dissolve made authored (900ms atmosphere breath + 6px materialize rise — was a uniform 550ms fade reading as slow loading); Continue full container width + cer-layer aligned to the 480px app column (artifact's 300px cap was frame-relative). Canvas note: artifact .cont max-width:300px should be annotated frame-relative on next re-issue.

## 2026-07-21 — Session-end ceremony approved (design/session-end.html, Option D) — built on branch `session-end`, now merged
- THE SURFACE: fires on return home after any completed learning flow. Sequence: ceremony (top-center tint), Readiness ISOLATED ticking its delta (58→61, 900ms, 600ms lead-in) → Momentum and Retention POP IN flanking it in HOME'S EXACT GEOMETRY (320ms scale-fades, staggered 1.7s/1.9s) and tick (sequential-composes), green side-deltas (+8/+1) after each settles → facts ledger + Continue.
- CONTINUE = the slow dissolve (Option D): the world EMPTIES (ceremony copy fades 600ms, tint drains 1200ms), the dials hold the stage ALONE for a beat, then home REFILLS around them piece by piece (photo 1.0s → lesson tile → practice → whisper lines → nav at ~150ms steps; bloom rises with it), "+3 today" whisper last (~2.15s). The dials never move, never re-render: same objects, both worlds.
- FACTS LEDGER: "5 new · 12 stronger · 3 restored · 1 soloed" — four past-tense events, grammatically uniform, left-aligned rows centered as a block, numbers column-aligned. "new" (gold plus glyph) and "soloed" (star) render only when >0. "restored" consumes the §8.4 session aggregate; glyph = rotate-CW (clockwise: restore = the ring REFILLING; ccw reads as undo). No duration anywhere (grind-optimization bait).
- TERMINOLOGY (ratified): SESSION = any completed learning flow (a lesson + its woven reviews, or pure practice). LESSON = the content unit only. This surface and its engine event are session-scoped: rename "lesson complete" → session end. Practice-only sessions get the same ceremony.
- DIAL LAW (ratified): the ceremony CONSUMES THE ANIMATION BUDGET — post-session home arrival renders dials settled and motionless (overwrites the prior scale-up-on-arrival direction for the post-session case; cold opens keep the load-in fill). DELTA SCOPING: side-dial deltas show TODAY'S movement only, nonzero-only, daily reset — the current home's +88/+35 cumulative deltas are mis-scoped; fix alongside. Home = now + latest movement (the two-week whisper line is home's only longer window); day/week/month depth belongs to the Progress tab [penciled brief].
- BUILT same day on branch `session-end` (harness review pending). Deltas/deviations for chat: (1) the old completion screens carried `lesson.reward` narrative lines + `cultureNote` "Local tip" + a "Review your N mistakes" button — the ceremony has no slot for any of them (mistakes still flow through next-session warm-up + home's review row; reward/culture copy currently UNSHIPPED — needs a chat decision on whether they get a home elsewhere). (2) Ledger renders ALL four lines nonzero-only (spec conditions only new/soloed; a "0 restored" row felt like noise — flag if wrong). (3) Ceremony side-deltas reuse home's own .dial-delta elements at today-scope (the fixed-point principle taken literally: same element, same value, both worlds; artifact's 11px/600 sdelta yields to the built dial row per its own caption). (4) Chains get the ceremony too (their correct turns count as "stronger").
- Next: primer wave (writing session, chat+Tom), canonical ear pass behind it.

## 2026-07-20 — Exercise batch SHIPPED (v165) — harness review passed, branch merged
- Tom's review pass added five more catches beyond the three canvas deltas below, all folded in pre-merge: cloze/sound-choice blanks read as dashes over ONE underline (underscores drew a doubled line); exercise inputs, choice cards, and word tiles all render in the display font (buttons/inputs don't inherit font — .choice and .word had fallen to the UA form font since they were built, a latent app-wide bug the batch review surfaced); Spanish phrase surfaces now wear the display font everywhere (MC phrase = .es-phrase 24/700; sentence-with-blank surfaces incl. legacy fill = .es-stage-line, the variants artifact's 21/500/1.6 with 600 slot; English prompts stay Inter deliberately).
- INVENTORY RESULT: phrase-MC had two live instantiations — mc_en2es (renderMC's en→es direction) and "respond" (situation → pick the learned es phrase). Both retired outright; renderMC simplified to meaning-pick only. RETAINED as compliant: mc_es2en, listen_choice, reply_listen (all English options), match, fill_blank (single-word es options = slot-fill).
- BUILT all six §7.1 types: pairs (pressed-in settles, FLIP reunion 420ms/200ms stagger, collective "N stronger" with honest count — a missed pair records at LOW weight: exposure only, neither advances nor resets [tune]); the close (close + close_swap; swap composes live from frame × cross-machine taught filler, prompt from beat-hint name "Your bring-me machine again.", novel compositions preferred with the never-taught note; credit records on the filler item, modes close/close_swap set production+cold; Yours-now extended to both); sound choice (blank + two audio cards; distractor from logged confusions first (learn[id].conf, now logged from MC + fill wrong picks) then edit-distance near-forms with substance guards — answer ≥4 chars, length within ±2, d ≤2; infeasible → falls back to meaning-pick); audio cloze (blank-rotation gap, typed word, judgeTyped forgiveness, blank fills canonical); ear build (audio only, tile assembly reusing build fusion, distractors 1–2 scaffold → 3–4 cold [tune] from conf → same-frame fillers → same-tag keywords); the reply (dormant on replyTo, feasibility-gated in the ladder; bubble + standard 44px control + English options).
- Ladder remapped (srs.js): sound_choice rung 1; audio_cloze/ear_build/reply rung 2; ear_build also rung 3 with more tiles. MODE_FAMILY updated. Variety rule LIVE: learn[id].{lm,lmt,lms} + state.sessionSeq (ticks per composed session); consecutive sessions never repeat a type at the same rung when an alternative exists.
- Composer: closeReps() appended to EVERY lesson session (first pass + replay; the §4.1 cap exception); extractPairsBoard() folds 4 short seen items from the review pool into one board (lesson replays + pure reviews). §5.2b live: items with logged confusions serve sound_choice at 50%. Replay rule verified compliant by construction (presentation keys on exposures===0; meet-the-piece not yet built).
- No-repeat mechanics in resolveCorrect: q.esOnStage suppresses the duplicate es-reveal (close, sound choice, audio cloze — their sentence completes in place; the close's typed input MATURES to the canonical es at resolve, so always-reveals + silent forgiveness both hold); q.noEn drops the en-line (the reply); q.resNote overrides the kicker note (swap's "You were never taught this sentence."). One-item rule: strength ring hidden when q.item is absent (pairs, match).
- §5 diff run on all three artifacts (DESIGN_PAIRS.pairsExercise/theClose/exerciseVariants + preps). Fixes from the diff: dark-theme overrides doubled to the house convention (media + stamped forms); pairs grown at the artifact's 200ms delay (not the frame's 600ms, which would stack on the FLIP); .res-en 13.5→13px per the batch's shared-footnote rule — NOTE FOR CHAT: resolution-frame.html canvas carries 13.5, next re-issue should adopt 13, do not revert. Stand-in triage: artifact inputboxes = app .text-input (global wins); artifact gold speaker buttons = the built AudioControl (dark circle, gold glyph — not gold-on-gold, law holds); artifact 21px blank-sentence = app's shared 24px .prompt. Diff harness itself fixed: force-finish animations in the offscreen iframe (transitioned props froze at FROM values and false-diffed).
- Deviation for chat: sound choice's grown drops the artifact's "(Not el cuento: the story.)" parenthetical — we have no word-level glosses, and a wrong gloss is worse than none; the discrimination still teaches through the two audio cards. Revisit if word glosses ever exist.
- Harness: 7 new stories (pairs, close core, close swap w/ live-composed payload, sound choice on a cuesta/cuenta item, audio cloze, ear build, reply preview). launch.json fixed to tools/serve.py (was the banned caching server).
- ON BRANCH per the held-work rule; Tom reviews in the harness, then merge + SW bump + deploy.
- TOM'S HARNESS CATCHES (mid-review, all built + committed; CANVAS DELTAS for chat's next re-issues): (1) fused build/ear-build sentence now matures to the es-reveal scale, 22px display 600, riding the 450ms choreography — artifacts still draw tile-size fused lines; (2) the reply's es arrives as the 13px footnote line, not the big green reveal (the variants caption already said so; build miss); (3) the reply's bubble GLOSS is the comprehension answer, so it hides until the learner answers, then materializes while the green sweep draws under the understood es line — artifact shows the gloss always visible.
- RIDER APPLIED (chat, same day): the appendix glyph rule was written from artifact stand-ins, backwards — corrected to "high-contrast, never tone-on-tone; the built AudioControl is canonical, do not restyle." Design-system §3.2 + §3.7 amended; new §5 working rule 7: precedence applies to RULE-MAKING (check review-derived rules against the built canonical component before they enter the constitution). Canvas-fixed re-issues committed: resolution-frame r8 (en-line 13px, matches build; only delta vs r7) + exercise-variants (gloss-gated parenthetical caption note; deliberate artifact/app difference, not drift).

## 2026-07-20 — Exercise system expansion approved (3 artifacts, 6 new types, phrase-MC retired) — building ON BRANCH `exercise-batch`
- RETIRED: full-phrase multiple choice — options are NEVER complete phrases in the target language (discrimination-gaming, near-zero generation; the feels-productive archetype). Inventory needed: which live exercises instantiate it and what each becomes (Code working session if any are load-bearing).
- NEW TYPES: Pairs (4 audio × 4 en review workhorse; pressed-in settles; staggered reunion completion; "4 stronger" collective tick) · The close (end-of-lesson ritual: 2 cold typed reps — core phrase + frame-swap variation composed from beat-hint name + filler, zero per-lesson authoring; Yours-now's natural home; scaffold-free) · Sound choice (blank + two audio options; §5 confusion-pair wiring = the mistake loop's targeted remediation) · Audio cloze (hear phrase, type missing word; blank-rotation picks the gap) · Ear build (audio only, tile assembly, fusion resolve, meaning arrives at resolution; distractor scaling 1–2→3–4 on the scaffolded→cold axis [tune], selection from confusion near-forms / same-frame fillers / structural twins — never random) · The reply (cast-voice bubble + English response options; es arrives at resolution; higher rungs swap options for typed input).
- Replay rule: presentation cards + meet-the-piece are exposure-0 furniture, fire once per item EVER; lesson replays enter items at current rung (expertise reversal).
- Composer variety rule: an item's consecutive sessions never repeat the same exercise type at the same rung.
- Speech pencils recorded: "say this phrase" production; card-pile drill (wrong → back of pile). Imageless-exercise decision INHERITED by all new types (2026-07-19 exception stands; concrete-noun pencil unchanged).
- Code's "Accents and capitals don't matter" input helper: RATIFIED (expectation-setting before the answer is consistent with silent forgiveness, which governs after).
- All six types are content-agnostic templates; only the reply needs authoring (`replyTo` link, dormant until the Phase-3 list; Chapter 0 K3 "What locals say" is the seed corpus). The close composes from the lesson's anchor item + frame × cross-machine filler (Mix-it exclusions apply), swap prompt from beat-hint name + filler.

## 2026-07-19 — Toast rework built (resolution frame r7) — ON BRANCH `toast-rework`
- Both mid-exercise toasts RETIRED at the source. Restored -> the frame's kicker: green RESTORED + inline mini strength ring animating fading-gold low-arc to strong-blue (600ms off .res-grown.show, pure CSS) + "This one was fading. You brought it back." Precedence: one kicker per resolution, YOURS NOW > RESTORED; run.restored still counts for the session tally.
- Accent/typo nudge KILLED, no replacement: accepted answers are never qualified; the always-on es-reveal is the passive mechanism. Silent slip telemetry added (learn[id].slips); never surfaces.
- Note: scores 8.4 always specced "Restored label + a subtle strength arc filling" inline on the card — the toast was an implementation shortcut; r7 is the spec's original intent finally built.
- Docs: scores 8.4 delivery finalized; learning-spec silent-grading note + session-end pencil gains restored count; design-system toast rule + forgiveness rule; 3 decisions.
- r7 artifact re-committed by chat WITH Tom's timing intact (the canvas relay worked this round).

## 2026-07-19 — Pacing Rule adopted; resolution frame converts to a self-paced Continue exit (branch)
- CORRECTING DELTA on the resolution frame: auto-advance struck (audio-end detection, 250ms buffer, sound-off dwell, tap-to-advance-early, 8s failsafe all deleted, not kept as fallback). The standard Continue (reconciled .btn spec) materializes WITH the en/audio block; audio autoplays; exit is the learner's tap, always.
- Design system §1.2: THE PACING RULE — sequence is the app's, pace is the learner's; every moment's exit is a learner action; scaffolds fade by data (expertise reversal), never assumption. Plus the redundancy rule (audio and displayed text always match). 4 decisions (pacing, expertise reversal, imageless-exercises exception logged with rationale, redundancy).
- ARTIFACT REGRESSION CAUGHT AGAIN: chat's r4 re-issue reverted Tom's timing stretch (canvas predates the harness call). Timing RESTORED (450/350/600, value-change class) and merged with the Continue exit as r5; caption warns; chat's canvas needs the same or the next re-issue reverts it.
- Mature-rep auto-advance = post-launch [tune] under expertise reversal (floor-latency taps <~400ms on mature reviews); §8t table row updated.
- Still on branch `resolution-frame` for Tom's harness review.

## 2026-07-19 — Resolution frame approved + BUILT ON BRANCH `resolution-frame` (harness review pending)
- ONE resolution language (design/resolution-frame.html): every correct answer matures the page IN PLACE — build tiles fuse where they stand (chrome dissolves, 300ms), green sweep under the learner's own sentence, es ALWAYS reveals (listening included), en + full-phrase audio materialize, item strength ring ticks w/ "Stronger" whisper, tray recedes to 28%. Wash survives as base layer. correct-feedback.html superseded-in-place (do-not-build-against).
- Built: resolveCorrect() at the single grading funnel (all nine types); speak() gained an onend hook; per-item strength ring + whisper in the runner top row (answer-tick retired); Yours-now = cold-axis 0→1 on typed/spoken only, once ever (s.yoursShown).
- Timing per artifact (§8.5 blessed this batch): advance at audio-end + 250ms, tap-to-advance from es-settle (replay re-arms via utterance token), sound-off 1200ms dwell, 8s failsafe, reduced-motion instant fusion. Supersedes the 650ms flat hold.
- Spec edits: design-system §3.5 replaced (resolution language + only-a-miss-interrupts + scale ladder); scores §8.5 dwell; learning spec §8t [tune] dials table (anchored to constants) + §10 pencils (Mix it w/ exclusions, session-end summary). 3 decisions.
- ON BRANCH per the held-work rule; Tom reviews in the harness (local server serves the branch working tree), then merge + SW bump + deploy.
- Next chat blocks: primer wave (17 Spain + 22 Mexico), canonical ear pass.

## 2026-07-19 — Stage 0 SHIPPED to both packs (Chapter 0 real) — HELD LOCALLY, not pushed
- Executed the content map (docs/tripfluent-stage0-content-map.md): pass-0 stage in BOTH packs — 3 kit lessons (Spain 37 / Mexico 35 items migrated by es-derived ID, SRS history intact) + 7 machines (Spain 25 / Mexico 23 authored fillers; exact-match claims: Spain 3, Mexico 5 incl. ¿Hay wifi? + ¿Dónde está el baño?). Emptied s1-hello/s1-numbers1/mx-greet/mx-numbers1 removed.
- Machines carry machine:true, frame, frameGloss, beat; fillers carry frame + tags:["core"]. Learn tab renders "Pattern · N fillers" from live data now.
- Engine-adjacent: categoryOf gains "Core" (checked first); CONTENT_WEIGHTS "Core": 0.15 + NO_MODIFIER (weight value flagged for ratification); seedPlacement stageCount +1 (Stage 0 seeds with pass 1 — placement semantics preserved). K3 floor collision: MOOT (floors key on category "Advanced"; emergency items were "Basics" already).
- Started-chapters-never-dim implemented in _journeyView (any done lesson or exposed item un-gates a chapter). RATIFIED by Tom 2026-07-19; decisions line added.
- Audit GREEN both packs: checks 11+12 = 0, all 7 machines at pass 0, audit-pack 0 hard errors. Tool aligned to the ratified head list + fixed an ASCII-\b regex bug that had under-counted dónde está (the census "0 instances" was partly artifact; the tail bucket caught them, so the reconciliation stands).
- Primer gaps now 26/31 (10 new Stage-0 lessons have none) — Phase-3 wave. Near-form flags for the human ear: ¿Dónde está la estación? (vs ...de metro), ¿A qué hora cierra? (vs ...la cocina), ¿Cuánto cuesta esto? (vs bare), Necesito ayuda (vs bare Ayuda), ¿Hay una farmacia cerca? (vs ¿Hay un cajero cerca?), Spain ¿Hay wifi? (vs ¿Tiene wifi? if present).
- NOT deployed: committed locally only; deploy waits on Tom's harness review of Chapter 0 + Learn tab together.

## 2026-07-18 — Learn tab approved + BUILT TO HARNESS (design/learn-tab.html) — NOT DEPLOYED
- Structure: THREE segments (was two): Journey (default, chaptered spine) | Topics (coverage strip PROMOTED to full view; every row = drill entry routing to Practice prefiltered by scenario) | Phrases (built view unchanged).
- Chapter naming set DECIDED + DATA EDIT APPLIED: live deck stage titles changed in BOTH packs ("Survival"->"Essentials", "Comfort"->"Getting comfortable", "Fluent"->"Like a local"); resolves the Survival/Survival-kit collision.
- Build deltas vs the shipped tab, all applied: segmented control 2->3; coverage strip moved OUT of Library-top INTO Topics; stage progress bars -> "N of M" whispers (deliberate removal, verified 0 remaining); pass chips REMOVED from lesson rows (verified 0 remaining); lesson rows gained a one-line narrative beat sourced from primer data (first sentence of primer.scene, `l.beat` overrides); locked chapters at 55% opacity w/ soft-gate copy ("Best after Essentials. You can peek anytime.") — browsable, never barred.
- Pattern machines: naming only, no glyph; meta renders "Pattern · N fillers" when `l.machine` is set (no content uses it yet).
- Passed-state = strength ring (existing), decaying honestly; no checkmarks.
- Stage 0 renders as Chapter 0 automatically once a pass-0 stage exists in a pack; nothing to gate manually.
- Docs: scores §3.1 three-view row; learning §1b.2 chapter set + §1b.0 Chapter 0 copy/no-glyph; 4 decisions.
- HELD FOR REVIEW in the harness ("Learn tab" story) at Tom's request before deploy. SW not yet bumped.

## 2026-07-17 — Nav light system approved + built (design/nav-light.html)
- RULE: the app has ONE light source, the active tab's under-glow; each tab's screen atmosphere is that light scaled up, blooming from the active tab's x-position at the bottom edge. Home's bottom-left glow is now law, not coincidence (leftmost tab).
- BUILT (v157): nav light is ONE `.navlight` element that translates along the bar (260ms) with the notch + glow riding it; per-tab `.tab.active::before/::after` decoration removed. `.bloom` is ONE oversized radial moved by transform (300ms), anchored to the active tab's centre in viewport x. Content crossfades 180ms via `#app.tab-fade`. Reduced motion: both jump, no glide.
- Home OPTS OUT for now: it keeps its designed photo + ground glow; `_setBloom()` removes the bloom on home. Reconcile at home's next revision (anchor -14% -> Home tab centre x ~12%), then home joins the shared bloom.
- Interstitials keep the top-center tint (ceremony rule unchanged). Design-system §2.1 one-light rule + §4.8 glide motion rule; 2 decisions appended.
- Learn tab (next design) inherits its atmosphere from this system: bloom at tab position 2.

## 2026-07-17 — First-score-reveal card approved; ahead-gap wash removed app-wide
- NEW: design/score-reveal.html (stamped). Fires ONCE when Readiness first exists (session end, before home). Sequence: 600ms count-up + ring fill → band chip → JOURNEY PREVIEW (forward-only sweep 44→72 Strong→91 Tripfluent w/ 750ms crown beat→settle, ~2.5s; teaches band colors wordlessly; never sweeps down through Low) → education copy → active dismissal "Tap your pace mark" (wrong-area taps gold-halo the tick; correct = "That's your pace." then advance). Pace mark pulses only while awaiting the tap. Reduced motion: instant, static halo, no journey. **BUILT** (v156): `scoreRevealCard()` in screen-home.js, fired from `goHomeAfterSession()` on the finishLesson/finishReview home buttons; `state.scoreRevealSeen` makes it once-only. Journey values verified 44→72(Strong)→91(Tripfluent)→44; tap paths verified (wrong area halos the mark, tick tap advances and persists the flag); both themes. Note: the preview browser throttles rAF/timers, so the animated path was verified by value trace + the reduced-motion path, not by wall-clock timing.
- design/home.html re-issued: ahead-gap green wash REMOVED. **Built**: wash stripped from ringSVG + .ring-gap CSS deleted; tick alone is the pace signal (fill-vs-tick position carries ahead/behind, words live in the detail sheet). Scores-spec pace-tick section updated in both places.
- REGRESSION CAUGHT on re-issue: the re-issued home.html restored the tick keyline that Tom removed 2026-07-17. App left correct (no keyline); artifact re-fixed and caption now says "do not re-add on re-issue." Chat's canvas needs the same fix or it will revert again.
- Design-system: interstitial top-tint rule + pulse-lighter-than-element rule (§2.1). 3 decisions appended.
- Design queue: Learn tab (renders pass 0 as Survival kit chapter) is next and last big undesigned surface.

## 2026-07-17 — Readiness detail sheet approved + built (design/readiness-detail.html)
- Opens on ring tap (scoreSheet("readiness")); scrim-tap dismisses. Three states: ahead / behind / Tripfluent-held.
- Pace row: apex-right triangle glyph + copy (ahead leads with cushion; behind = statement + action; held = "Holding Tripfluent", never achieved). Pace pts = readiness - glide target (_glideToday); held when readiness >= 85.
- Drivers: soft bars (Coverage/Retention --secondary, Recency --accent) + value + 7-day delta + plain descriptor; weights stay internal. Recency + coverage now added to the daily snapshot (_recordDaily) so their deltas accrue; delta hides until data exists.
- "What moves it": Recency pre-trip; held → reviews-hold-it line. Momentum/Retention sheets keep the prior simpler layout (not in this artifact).
- Design system §3.3 sheet-dismissal rule + 3 decisions (pace-glyph orientation, weights internal, crown/Landed-Tripfluent scope). scores-spec detail-view section rewritten. SW bumped.
- Design queue: first-score-reveal education card → Learn tab.

## 2026-07-17 — Pattern moment approved (design/pattern-moment.html) + §4c.3 amendments
- NEW artifact stamped (both views + themes): §4c.3 interstitial ("A pattern is forming", blue-slot machine, dotted fillers, one-time fill sequence, active-dismissal generalization rep on a never-drilled cognate) + §6.3 fast-path callout ("New word, same pattern").
- Head/tail split settled: HEAD frames = Stage-0 machines (deliberate, §6.3 callout); TAIL frames = §4c.3 pattern moment (organic reveal); never both. Cross-refs added to §1b.0 + §4c.3.
- Spec: §4c.3 rewritten (scoping, active-dismissal generalization rep, generalization-filler authoring rule, `frameGloss` field, fixed the wrong "sin ___" head-frame example → tail "¿Tiene ___?"). Design system §3.6: "dismissals are active app-wide" principle. decisions synced.
- Doc/design only — §4c.3 is Milestone 2 (needs `frame`/`frameGloss` data + composer trigger); NO app build this round.
- Design queue: readiness detail sheet → Learn tab (renders pass 0 as Survival kit chapter).

## 2026-07-17 — Presentation card v2.1 approved + built (design/presentation-card.html)
- Active dismissal: 'Got it' removed; ONE pattern on every variant — a two-soft-option meaning check on the NEW material (chunked: the new chunk; short: the item). Options unmarked (gold NEW box doesn't trivialize); wrong → gold-ring the correct option, correct → green + 650ms advance. Card cannot be failed; nothing recorded beyond exposure 1.
- Chunk taps stay PURE exploration (popover + audio) — tap-the-part machinery from v2 never built (chat caught the non-sequitur first). §4c.1 + decisions corrected to the v2.1 rule.
- Meet-the-piece variant (§4b.5): render deferred with its composer trigger (future engine work); not built this round.
- Built to the v2.1 artifact + verified; SW bumped.
- Design queue: pattern-moment interstitial → readiness detail sheet → Learn tab (renders pass 0 as Survival kit chapter).

## 2026-07-17 — Learning-engine amendment batch (curriculum architecture)
- Spec edits 1–8 per handoff: Stage 0 (§1b.0), meet-the-piece (§4b.5/§6.1), active dismissal (§4c.1), authoring rules 10–11 + audit checks 11–12, primer through-line (§9b.3), graded-reader pencil (§10).
- Content-pass impact: Mexico map gains a pass-0 chunk (survival kit + ~8–12 pattern machines) BEFORE existing pass 1; existing pass 1 lessons should be re-audited for frame-prerequisite compliance once machines are named.
- Design queue (chat): presentation-card v2 → pattern-moment interstitial → readiness detail sheet → Learn tab (must render pass 0 as "Survival kit" chapter).
- Doc-only batch: no app code touched; presentation-card v2 active-dismissal build waits on the v2 artifact.

## 2026-07-16 — Button reconciliation + token precedence (from correction-sheet audit)
- DECIDED (B): global `.btn` reconciles to the design-system button spec — 15px / weight 600 / radius-md (14) / 48px min-height. One CSS change, sweeps all buttons; retires the last pre-constitution component dialect. Press physics (translateY 2px + shadow collapse) preserved (separate `:active` rule) and verified.
- Token-precedence rule added to design system §5: live styles.css tokens outrank artifact token blocks — ends the frosted-glass class of diff noise; artifacts refresh tokens opportunistically on revision only.
- text-transform diff: confirmed non-issue, no action.
- No artifact re-issues needed for the button change (approved artifacts already ARE the B spec — the app moves to them, not vice versa). Correction-sheet spacing also aligned (gap 3/9, chunk line-heights, sheet padding 24). SW → v148.

## 2026-07-16 — Pacing model specced + tick redesigned (design/home.html re-stamped)
- Pace tick is now a Submariner-style bezel index: solid gold inverted triangle pointing inward from OUTSIDE the ring track, thin `--bg` keyline (fixes gold-on-gold at the Fair band; marker beside the dial, not on it).
- Ahead-gap between tick and fill washes soft `--green` (opacity ~0.38) on the arc; behind = deliberately unpainted.
- State-vs-progression model clarified (see decisions): home = state/pacing, Learn = progression; Tripfluent = HELD title; "Landed Tripfluent" = permanent trip record (PENCILED, own spec, do not build).
- Scores-spec edits in this batch: north-star opener, tick definition [tune], gap-wash rule, two education moments, held-title copy rules.
- Built to the artifact (v146): triangle index + green wash in `ringSVG` (readiness only), verified both themes + ahead/behind/crown in the harness.
- Design queue next: (1) Readiness detail sheet, (2) first-score-reveal card, (3) Learn tab, (4) Landed-Tripfluent moment (after its spec). Carry-overs: presentation-card re-approved by Tom (2026-07-17) — shipped; correction-sheet chunk conversion done.

## 2026-07-16 — Home build STAGE 1: atmosphere everywhere (Claude Code)
- App-wide dark-theme atmosphere shipped (both dark blocks): `--bg` #05060d, `--bg-card`/`--bg-elevated`/`--bg-nav`/`--border` now translucent; new `--ground` token (navy linear + warm top radial) and `--card-blur`. `body` background = `var(--ground, var(--bg))` fixed — gradient ground in dark, cream fallback in light (token fallback = zero light-theme change, verified). Curated surface classes get `backdrop-filter: var(--card-blur)` (frosted only in dark).
- Nav: active tab now **gold** (`--accent-2`) with the Whoop under-glow (`::before` radial from the bottom edge) + notch (`::after`), replacing the blue pill. Applies in both themes ("gold is the app's light").
- Verified in browser: dark = gradient ground + frosted cards + gold nav; light = unchanged cream + opaque cards + gold nav; readable both; no console errors. SW → v122.
- **Next stages:** (2) home screen composition to `design/home.html` via the §5 gate; (3) photo plumbing + free-licensed placeholders (user chose Unsplash/Pexels). Photo licensing still a ship blocker for final images.

## 2026-07-16 — Home build STAGE 2a: dial cluster (bands + crown + pace tick) (Claude Code)
- `readinessBand` labels → **Low / Fair / Strong / Tripfluent** (scoring.js). Readiness ring arc now tracks the band color (green/blue/gold/dim) via `band.cls` (was red/yellow/green `r-*`, now unused).
- Readiness hero: "Trip Readiness" ring label removed; the band renders as a **chip** (`.band-chip`, band-colored 13% fill) beneath the arc. **Tripfluent = crown** (metallic gold gradient border) with a **one-time sheen that fires only on crossing into the top band** (`state.lastBandTop` tracks it; `.just-crossed` gates the animation; reduced-motion disables it).
- Pace tick now **gold** (`--accent-2`, was `--text`) = the sole ambient pace signal. Countdown subline is **pure countdown** ("121d out"), the "· on pace / · behind" text removed. Negative dial delta is **dim, not red**.
- Verified in browser (dial cluster for Strong 72 + Tripfluent 91): gold tick, band chip, metallic crown, dim delta all correct; new labels confirmed in the served file (browser showed stale labels = HTTP script cache only). SW → v123.
- **Stage 2 remaining:** fade action tile, insight line (gold spark + green delta), presence line + weather tile. Header/photo-crown deferred to Tom's design session + Stage 3 photos.

## 2026-07-16 — Home build STAGE 2b: insight line + presence line (Claude Code)
- **Insight line** (`insightLine()`): gold spark + "Your last 2 weeks moved Readiness +N" with N in green display weight. Real data via `scoreTrend("readiness", 14)`; shows only the encouraging positive case (silence otherwise — never a negative nudge).
- **Presence line** (`presenceLine()`): green dot + the destination's LOCAL time ("7:06pm in Spain") via `Intl.DateTimeFormat` + a new `tz` field on `DESTINATIONS` (Europe/Madrid, America/Mexico_City) — free, no fetch. **Temperature omitted** (optional until the cached weather fetch lands, per §3.2) rather than faked; the weather TILE (inside ~3 weeks) also waits on that fetch.
- Both wired into `renderHome` under Practice, in rhythm (not bottom-pinned). Verified in browser: styling + real tz math correct. SW → v124.
- **Fade action tile moved to Stage 3** — its payoff is the session photo bleeding in, so it bundles with the photo work rather than half-building a navy block now. **Stage 3** = photo plumbing + free-licensed placeholders + fade tile + (with Tom's design session) the photo-crown header + weather tile when the fetch exists.

## 2026-07-16 — Home build STAGE 3a: fade action tile (Claude Code)
- Photo plumbing already existed: `introPhoto(lesson)` → `./img/<region>/<name>.jpg`, with 6 real Mexico photos tracked in `img/mx/` (Spain currently reuses them — `img/es/` is a TODO, being filled next).
- `heroTile` rebuilt to the **fade composition** (`design/home.html`): navy block + gold kicker (kind → "Next lesson"/"Review"/"Countdown"/etc.) + title + sub, with the session photo bleeding in from the right under a navy→transparent gradient. `heroState` now returns the `lesson` so the tile shows that lesson's primer photo; other actions get a warm destination default. Kind-coded background colors retired (kicker carries the kind now).
- Verified in browser (lesson + review tiles with real photos): photo bleed + gradient + gold kicker + readable text all correct. SW → v125.
- **Stage 3 remaining:** free-licensed Spain placeholders into `img/es/` + region fix (so Spain stops reusing Mexico photos); then the photo-crown header + weather tile (both gated on Tom's design session / the weather fetch).

## 2026-07-16 — Home build STAGE 3b: Spain placeholder photos (Claude Code)
- Pulled CC0 (public-domain, no-attribution) Spain photos via Openverse, **verified by eye** (titles were unreliable — the first pass returned an exhibition banner, a museum reliquary, a football stadium, a UK street named "Seville", and one non-image SVG). Kept the 3 that are genuinely good Spain scenes: `img/es/cafe.jpg` (Café Moka, Barcelona), `market.jpg` (Mercado Central, Valencia), `default.jpg` (Plaza Mayor, Madrid). Resized to ~200-350KB. Provenance in `img/es/CREDITS.txt`.
- `introPhoto` now resolves Spain's café/market/default to `img/es/`; every other category **falls back to the good `img/mx` set** (`ES_PHOTOS` gates per-name, so no 404s and nothing off-topic). Add a name to `ES_PHOTOS` when its `img/es/<name>.jpg` is chosen.
- Verified path resolution (Spain vs Mexico) + all three are valid JPEGs viewed. SW → v126.
- **Deliberately did NOT chase all 6 via CC0** — the pool is noisy and curated placeholders want a human eye (Tom is choosing final photos anyway). Food/transport/sights use the on-topic mx photos until Spain versions land.
- **Home build remaining (all externally gated):** photo-crown header (Tom's design session on header↔gradient), weather tile + temperature (cached weather edge function). The data-driven home is complete.

## 2026-07-16 — Home build STAGE 3c: photo crown + trip header + atmosphere (Claude Code)
- **Correction:** I had wrongly deferred the whole photo crown — Tom clarified the design session is about how the header works on the OTHER pages, not the home itself. The home must match `design/home.html` fully, photo included. Built it.
- **Home atmosphere** (`setHomeAtmo`/`clearHomeAtmo` in screen-home.js): a fixed layer behind the content — a destination **photo crown** (`destHero()` → the wide es/mx scenic) that **masks into the ground** (mask-don't-paint) + a warm **destination ground-glow** sweeping from bottom-left. Torn down when leaving home (nav.js `showTabbar`/`hideTabbar`), verified restored on return.
- **Trip header block**: big destination name + countdown ("Spain · 128 days out") anchoring over the photo.
- **photo-on treatment** (`body.home-lit`): transparent topbar, wordmark **halo forcing standard brand colors** (halo rule), white header text with shadow — both themes.
- Verified in the real app (seeded returning-user state, fresh port to beat the HTTP cache) in **dark + light**: photo crown + masking, trip header, band chip, fade tile, presence line all present and matching the design; atmosphere correctly torn down off-home. SW → v127.
- **Home now matches design/home.html.** Genuinely remaining: the header treatment on **other pages** (Tom's design session) and the **weather tile + temperature** (cached weather edge function).

## 2026-07-17 — Home keeps native rubber-band (chat decision) (Claude Code)
- Reversed the earlier `overflow: hidden` on home. Root cause of "frozen" feel was `body { overscroll-behavior: none }` (killed the bounce entirely). Changed to `overscroll-behavior-y: contain` (bounce yes, pull-to-refresh no) + `-webkit-overflow-scrolling: touch`. Home forces a **1px overflow** (`min-height: calc(100vh + 1px)`) so iOS engages the rubber-band even though content fits — imperceptible, no real scroll, no persistent header clip.
- Decision (decisions.md, chat): surfaces keep native scroll physics even when content fits — user-driven physics is feedback, not ambient animation; suppress pull-to-refresh wherever bounce is enabled. Generalizes to all screens. Capacitor WKWebView bounce retires the CSS trick later.
- iOS-only physics — not observable in the desktop preview; device-check. SW → v138.

## 2026-07-16 — Fix: light-theme dial track + status-bar theme-color regression (Claude Code)
- **Light-theme dials** were still washing out (I'd only added `--ring-track` to the dark blocks). Added a light `--ring-track` (translucent dark) so the tracks read over the bright photo + cream. Both themes now legible.
- **Status bar "black in both themes"** root cause: `applyTheme()` (ui.js) already syncs the single `theme-color` meta to `--bg` for the ACTIVE app theme — but the two `media`-query `theme-color` metas I'd added overrode it with the SYSTEM scheme, so a dark *system* pinned #05060d regardless of the app's theme toggle. Reverted to the single meta; theme-color follows the app theme again (light app → cream, dark app → #05060d). `black-translucent` kept for the edge-to-edge atmosphere (needs a PWA re-add to take effect — iOS caches status-bar-style at install). SW → v136.

## 2026-07-16 — Home polish: no-scroll, status bar, dial legibility (Claude Code)
- **No scroll on home:** `body.home-lit { overflow: hidden }` — home is a fixed one-screen composition (design `.screen`), nothing to scroll to; kills the overscroll/clip against the transparent header. Other tabs still scroll. Verified: docScrollTopMax=0, content clears the tab bar, no clipping (signed-in). (Edge case: a signed-out user's backup banner can tuck behind the tab bar since it can't scroll — minor.)
- **iPhone top reflects home:** status-bar-style `default`→**`black-translucent`** so the atmosphere reaches the top edge under the status bar (safe-area padding keeps content off the notch); added `theme-color` media queries (cream light / #05060d dark). iOS-only, not visible in the browser preview.
- **Flanker labels ALL CAPS** (`text-transform: uppercase` + design's 10.5px/.06em) — MOMENTUM / RETENTION.
- **Dials no longer wash out over the photo:** ring track was translucent `--bg-elevated`; added a near-opaque neutral `--ring-track` (both dark blocks) + thicker strokes (8 hero / 11 flank) so the rings read over the atmosphere.
- **Readiness % raised** to a superscript (design treatment) via `.ring-num` inline-flex + `.pct` margin-top. SW → v135.

## 2026-07-16 — Reconcile app to the re-mocked 390px home artifact (Claude Code)
- Tom re-mocked `design/home.html` at **390px** (the new baseline). It scales the design up ~12% for the wider frame: hero ring 150→168 / number 34→38, flank rings 72→80 / number 19→21, photo crown 230→264, screen padding 18/20→20/24. **`.trip .dest` stayed 28px** — so my earlier 33px "prominence" bump was wrong (font px don't scale with frame width; the re-mock put the size increase in the dials, not the hero).
- Reconciled the app to match (ran the §5 diff): readiness ring `min(168px,45vw)` + num 38px; flank rings `min(80px,22vw)` + num 21px; dest back to **28px**; `.atmo-photo` 264px; header/home horizontal padding → 24px; wordmark 20→19px.
- **Bug fixed:** the insight spark was 32px tall (never truly inline) due to a **class-name collision** — a bar-chart `.spark { height:32px; gap:4px }` was also hitting `.whisper .spark`. Overrode height/gap; spark is now a true 12px. (This was the real cause behind two rounds of "spark isn't in line.")
- Diff clean vs the re-mock bar render-identical noise (uppercased kicker, inline-vs-flex chevron box). SW → v133.

## 2026-07-16 — Home fidelity round 3: header space, countdown, light tint (Claude Code)
- **Header top space:** topbar padding-top 6→16px (+ safe-area). More breathing room above the wordmark/flame/lang on every screen.
- **Countdown de-duplicated:** removed the `Nd out` subline from under the Readiness dial — the countdown now lives only in the top-left trip block ("Spain / 128 days out"), per design/home.html (which has no dial subline). Set-date affordance moved to the trip sub when no trip date.
- **Light-theme ground tint now visible:** `.atmo-ground` was too weak on cream. Matched the design's dark values (rgba warm) and pushed the LIGHT peak stronger than the artifact (40% terracotta → gold) so the warm bottom-left glow reads on cream. Both themes verified.
- **Artifact-width fix (the "reads small" pattern):** design-system §5 now says mock at a **390px** `.phone` (was 340px) so px transfer 1:1 and the diff stays exact — briefed to chat. SW → v132.

## 2026-07-16 — Home fidelity round 2: practice row, spark, hero size (Claude Code)
- **Practice button** rebuilt to the design's bordered-row pattern (`.practice`: gold icon-circle + `.lbl` + chevron) — was the old centered `.practice-btn`.
- **Insight spark** now truly inline: `.whisper .spark` → `display:flex; align-items:center` + `svg{display:block}` (the `inline-flex`/baseline gap dropped it below the text). Verified: spark center-y == text center-y.
- **Hero "Spain"** bumped 28px → **33px** (letter-spacing -.02em) and the dials pushed down (`.trip` margin 2/16 → 10/30). Deliberate deviation from the artifact's 28px: the artifact is drawn on a 340px phone, so exact-px reads small on the 375px+ real screen — scaled up for the same prominence. (Diff flags this as intentional; NOT synced to the artifact, which stays calibrated to 340px.)
- **Ran the §5 diff** (added `.practice*` to `DESIGN_PAIRS.home`): clean except the intentional dest bump + render-identical noise. SW → v131.

## 2026-07-16 — Home fidelity fixes + §5 diff gate enforced (Claude Code)
- **Root cause of the misses:** I screenshotted the home build instead of running the §5 acceptance diff — the exact gate built to prevent this. Tom caught: wrong wordmark sizing, old gradient flame (should be gold), spark not inline, flag instead of the lang chip, action-tile font.
- **Fixes to match `design/home.html`:** `wordmark()` → the design's **vectorized SVG** (was font-based text — the sizing bug); topbar **flame → gold** design flame (`--accent-2`, was the orange/red gradient); lang **flag emoji → "ES · ES" text chip** (renderTopbar + `.lang-flag-top` restyle); photo-on flame now light-gold (`#f0d060`) not white. Then registered `DESIGN_PAIRS.home` and **ran the diff** — fixed every real mismatch it found (band-chip font-size/letter-spacing/padding, lang-chip padding, trip/hero line-heights). Diff now clean bar two render-identical items (CSS-uppercased kicker vs literal caps; no-op gap on a single-child span). Verified in-browser dark; wordmark/flame/chip/spark/tile all correct.
- **Process fix (so it can't recur):** design-system §5 now states the diff is **MANDATORY** on every design build (no "done" without a `DESIGN_PAIRS` entry + clean run), and adds **step 0 — markup fidelity**: the computed-style diff does NOT catch a wrong SVG / flag-vs-chip / font-vs-vector wordmark, so copy the artifact's actual markup/SVG, don't approximate. SW → v129.

## 2026-07-16 — Header layout applied app-wide (Claude Code)
- Clarified: the header as designed in `design/home.html` (`.approw`) IS the app-wide header spec — not a separate design session. Restructured the shared `.topbar`: **wordmark LEFT** (`order:-1`, was absolute-centered), **flame + language grouped RIGHT** (`.stat.streak` gets `margin-left:auto`; lang-flag no longer `margin-left:auto`). Wordmark height 22→20 to match.
- Applies to every screen. Photo-on treatment (wordmark halo + standard colors + white text) stays **home-only** via `body.home-lit`; other pages show the wordmark in normal brand colors, no halo.
- Verified in the real app: home (halo over photo) + Progress (plain), both correct. SW → v128.
- **Home + header now complete.** Only genuinely remaining home item: **weather tile + temperature** (cached weather edge function).

## 2026-07-16 — Home screen designed + approved (design/home.html)
- Atmosphere: photo + tint. Photo crowns top, dissolves via SELF-MASK (mask-don't-paint rule, see decisions); destination ground-glow sweeps diagonally from bottom-left (26% peak, full height), stacked BENEATH the photo. Dark theme = gradient ground (navy linear + warm top radial), cards translucent + blur — this is a styles.css token change: dark --bg becomes the gradient treatment, --bg-card translucent; APPLY TO BOTH DARK BLOCKS.
- Wordmark: real SVG, fills → --wordmark-1/-2 tokens (update source SVG in repo); white letterform halo in photo contexts; halo forces standard navy/blue fills in both themes.
- Dials: Readiness hero + gold pace tick = SOLE pace signal (subline = pure countdown; pace words only on divergence in detail view/whisper). Bands: Low / Fair / Strong / Tripfluent — chip treatment (sentence case, band-colored 13% fill). Tripfluent chip: metallic gradient border + soft gold halo + ONE-TIME sheen sweep, fired only on band-crossing events, disabled under prefers-reduced-motion. No ring label. Flankers: bare indices + 7-day delta whispers (negative = dim, never red).
- Action tile: fade style (navy block → session image bleeding in right; image = lesson's primer photo double-duty; review sessions = destination texture/icon).
- Practice: bordered-row pattern (icon + label + chevron). Insight line: gold spark + delta in --green display-weight, sits in rhythm under Practice (never margin-auto'd to bottom).
- Presence: quiet line by default ("6:12pm in Mallorca · 74°"); upgrades to the dynamic weather TILE inside ~3 weeks to trip (sky gradient keyed to destination-local time; conditions as STATIC texture — no ambient animation). Local time = tz math, free. Temperature = needs cached weather fetch (edge function) — build the line + tile with temp OPTIONAL until that lands.
- Nav: active tab gold with Whoop-style under-glow rising from the bar's bottom edge + bright notch. This changes the current blue active state — see decisions ("gold is the app's light").
- BEFORE SHIP: license or replace the Port de Sóller photo (watermarked stock preview); destination photo sourcing now scoped to ~1/destination for home + 1/lesson for primers.
- PENCILED (do not build): tint intensity as live variable (candidates: days-to-trip, momentum, destination-local time of day — the weather tile is the proof-of-concept for the last one); ±2pt display hysteresis at band boundaries.
- APPLIED (Claude Code): committed design/home.html; threaded all doc edits — scores-spec §1.1 bands (Low/Fair/Strong/Tripfluent, "Fluent for your trip" swept) + §3.2 (pace tick sole signal, band chip + crown, no ring label, countdown-only subline, insight line, presence/weather-tile); design-system §2.1 (gold-is-the-light, mask-don't-paint, halo rule, dark gradient-ground token note), §1.1 (don't-caption-the-obvious), §4 (one-time explanatory motion); decisions ×8. **BUILD is a separate pass, not started** — this is the design + docs stamp. The dark-theme token change is app-wide (affects every screen) and the photo licensing is a ship blocker; both to weigh when the build starts.

## 2026-07-15 — Hint popover approved + chunking authoring rule ratified
- NEW: design/hint-popover.html. Exercise hint affordance = dotted underline (no pill fill in exercises); tap = gold + chunk audio + canonical navy popover. Hints free on first pass; in review a used hint silently blocks the cold axis (no UI acknowledgment). Blank never hintable. No hint button — ambient layer; one-time discoverability tooltip only if needed. STAND-INS: progress bar, option buttons.
- Chunking authoring rule (5 criteria) added to learning-engine spec §11.1 + audit check — governs the ~150-phrase chunking pass. Chunk segmentations are content: revisable when hint-tap telemetry flags confusing cuts.
- Remediation queue remaining: home hero tile + chips re-cut in real tokens.
  - DONE (Claude Code): committed design/hint-popover.html; threaded §11.1 rule 9 + §11.2 check-10 extension + design-system §3.4 context rule + decisions. **Audit check implemented** in `tools/audit-pack.mjs` (>4 chunks / any single-word chunk → informational). The hint-layer *build* (dotted-underline affordance in exercises + hint-tap logging + cold-axis gate in review) is unbuilt — that's chunk-pipeline Phase 3, still pending.

## 2026-07-15 — Presentation card designed + approved
- NEW: design/presentation-card.html (§4c.1 / §4b.5), both layouts: chunked long phrase + short item w/ tappable context sentence. Composes built components (chunk pills, popover, AudioControl); STAND-IN: progress bar.
- New attention-semantics system ratified (see decisions): gold marks the NEW chunk (soft --accent fill + NEW tag, ≤-half rule); known chunks unmarked, popover carries provenance ("from Ordering Tacos").
- FOLLOW-UP on built correction sheet: replace the known-chunk green outline with gold on the ERROR chunk (cuenta/cuento chunk in the reference example). Small edit; same semantics.
  - DONE (Claude Code): `showCorrection` now marks the error chunk gold (`.corr-chunk.error`) instead of the green known-outline+check (both retired). Error locus = chunk whose normalized text is absent from the typed attempt (`wrong`), capped at ≤ half (a mostly-wrong attempt gets no marks; the struck-through line carries it). No `wrong` text (e.g. MC misses) → no marks. Updated `design/correction-sheet.html` to match (la cuenta = gold error). Diff gate clean; error detection verified (only "la cuenta" marked for the cuento attempt). SW v121.
- Build order: presentation card ships with M1's ladder work (it's the exposure-0 slot type).

## 2026-07-15 — AudioControl built (§3.2), first run through the diff gate (Claude Code)

Built the unified `AudioControl` to `design/audio-control.html`; retired every ad-hoc audio button.

- NEW `audioControl(play, {speed})` in `ui.js` — variant A (44px gold inline speaker, glyph → animated
  gold bars only while playing, tap restarts) and A2 (+ speed pill 1x/0.75x, gold when slowed, resets per
  item). `.ac-*` CSS in `styles.css` matches the artifact.
- **Replaced:** all `speak-btn`/`soundIcon` "Hear it" buttons (present card, intro card, primer reveal,
  es→en MC) → variant A plain speaker; `waveButton`+`slow-btn` in the three listening exercises
  (renderReply/renderListenChoice/renderListen) → variant A2; `pb-speak` (phrasebook) → variant A; intro
  list rows → row-as-trigger with the gold speaker visual (variant C). Chunk pills (present + correction)
  gained the variant-C gold-ring `.playing` state. Fixes an off-brand bug too: the old wave button was
  `--secondary` blue, not gold.
- **Removed dead code:** `soundIcon()`, `waveButton()`, and `.speak-btn/.wave-btn/.wv/.slow-btn/.sound-ic/
  .intro-spk/.pb-speak` CSS. `corr-audio` left as-is (governed by the correction-sheet artifact, which is a
  plain speaker per the AudioControl rules).
- **Acceptance (§5 gate): clean.** `designDiff('/design/audio-control.html', DESIGN_PAIRS.audioControl)`
  returned zero mismatches on `.ac-speaker/.ac-bars/.ac-bars span/.ac-speed`. All four component states
  screenshot-verified; listening exercise renders fresh with speaker+pill; no boot errors. Phrasebook
  visual blocked only by the preview's stale HTTP script cache (source verified correct; same pattern as
  the verified listening integration) — fresh on deploy via the SW bump.
- Minor accepted deviation: speed pill is 30px tall (matches the approved artifact) vs the §6 44px
  touch-target target, consistent with how `corr-audio` (40px) was handled. SW → v120.

## 2026-07-15 — AudioControl designed + approved
- NEW: design/audio-control.html (§3.2 component sheet, live states). Three variants: inline speaker (44px, gold glyph → animated gold bars while playing), speaker + speed pill (1× → 0.75×, gold when slowed, resets per item), chunk pill (pill is the trigger, gold ring while playing). Disabled = 40% opacity, never hidden.
- Build: replace every ad-hoc speaker/turtle button in the app with AudioControl instances per variant. This completes the original offender list (slow-voice button, phrase taps, correction popup).
- Behavioral rules in the artifact's rules block are normative: restart-not-pause; speed pill scoped to listening exercises only; bars freeze under prefers-reduced-motion; autoplay only where specced.

---

## 2026-07-15 — Design-diff acceptance gate + diff-caught fixes (Claude Code)

Built after two silent artifact mismatches (progress bar green-not-gold, 14px-not-4px) passed a
screenshot-only check. Root cause: "side-by-side = acceptance" relied on the eye. Fix: make acceptance
a **mechanical computed-style diff**.

- NEW `tools/design-diff.js` (dev-only, not an app asset / not in sw.js): `designDiff(artifactUrl, pairs)`
  loads a `design/` artifact in a theme-matched iframe and diffs computed styles of mapped element pairs
  vs the live app. `DESIGN_PAIRS` records the artifact→app selector map for correctFeedback + correctionSheet.
  Theme parity via srcdoc parse-time injection (a Chromium bug leaves descendant `var(--token)` used-values
  stale when data-theme is toggled post-paint — pre-injection sidesteps it). Container-independent property
  set; width/height treated as advisory.
- Design system §5 rewritten: acceptance = map every element the artifact draws → run the diff → triage
  each row into build-miss (fix) / shared-component stand-in (leave global) / intentional divergence (flag
  to chat) → *then* screenshot. Screenshot-only is never acceptance.
- **Diff-caught fixes (build misses):** correct-answer tick 18px→16px (`lesson.js`); `.corr-audio` stray
  UA button padding → `padding:0` (`styles.css`).
- **Flagged for decision — all three now RESOLVED:**
  - **Global `.btn` had no `font-family` → every button rendered in Arial.** Tom's call: fix the font only,
    keep existing 17px/800 sizing. Done — `.btn` now `font-family: var(--font-display)` (SW v119).
  - `.pbar > i` 0.5s spring vs artifact 0.3s → **spring stays**, now sanctioned under the refined §2.2
    duration rule (value-change animations may run to 600ms). No change.
  - `.text-input` geometry vs artifacts' generic stand-in input → **app geometry wins** per the new
    shared-component precedence rule (design system). Artifacts' input was a stand-in. No change.
- SW → v118, then v119 (button font). Design system §2.2 (duration rule) + §5 (precedence) updated by Tom.

## 2026-07-15 — Correct-answer wash (§3.5), built to design/correct-feedback.html (Claude Code)

Closes the last visible-feedback gap: correct answers no longer keep the old footer.

- NEW artifact `design/correct-feedback.html` (APPROVED 2026-07-15) committed to `design/`.
- **The wash (§3.5):** on a right answer `finishGrade` adds `.qcorrect` to `#qbody` → input gets green
  border + `color-mix(green 8%, --bg-card)` fill (160ms). Progress bar advances; a gold `.answer-tick`
  (checkmark polyline, `--accent-2`) pops in beside it. Hold 650ms, then the item fades out
  (`.leaving`, opacity/translateY-6, 200ms) and `next()` swaps in — **auto-advance, no tap**. Any
  "Restored"/extra note rides as a toast. Haptic/confirm-sound deferred to Capacitor (§4.4), per artifact.
- Correction sheet (wrong path, committed 4275624) unchanged. Both feedback states now verified
  side-by-side against their `design/` artifacts in the browser.
- SW → v115.

**Remaining §6:** off-token migration (~25 hex); artifact-gated components (AudioControl §3.2, hint
popover §3.4, home hero tile §3.6) still blocked on chat design artifacts.

## 2026-07-15 — Design system build: press physics, sheets, correction-sheet pilot (Claude Code)

Built from `docs/tripfluent-design-system.md` + `design/correction-sheet.html`.

- §2.2 tokens adopted: `--shadow-press` (both dark blocks), `--t-slow` 300ms, global
  `prefers-reduced-motion`. Weight/semantic-color are rules (no token).
- Press physics (§2.1): every `:active` is push-down now (translateY; raised elements collapse the
  offset shadow to `--shadow-press`). No scale-transforms remain. NOTE: doc §3.1 still says "scale to
  0.97" — stale, §2.1 governs; reconcile the doc line.
- Dialogs (§3.3/§7): all five `confirm()` → `confirmSheet()` bottom sheet (safe action primary,
  destructive as quiet ghost).
- Correction sheet (§3.3 pilot, built to `design/correction-sheet.html`): `showCorrection()` replaces
  the wrong-answer footer — scrim over dimmed exercise, struck-through attempt, gold "The phrase"
  label, chunk pills (known = green outline + check, tappable → meaning popover), gold replay audio,
  anchor line, single Continue (scrim-tap does NOT dismiss). Shake-on-error removed. Correct answers
  keep the light footer for now.
- Font flag removed (Jakarta won): all DEV-FONT-FLAG machinery + Schibsted/Source-Serif faces gone.
- Verified in browser: confirm sheet + correction sheet render and match the artifact. SW → v114.

**Remaining §6 remediation:** run the full interactive-element inventory; AudioControl component
(unify speaker buttons + speed toggle); §3.4 tappable-text hint popovers (chunk pipeline Phase 3);
correct-answer feedback → §3.5 wash (currently still a footer); off-token audit.

## 2026-07-15 — §6 remediation: inventory + touch-target sweep (Claude Code)

Design system §6 remediation started (correction sheet, confirm sheets, press physics, font flag
already done in earlier commits).

- **Inventory triage** of the interactive surface:
  - Needs a CHAT ARTIFACT before build (§0 rule — user-facing components): **AudioControl** (§3.2 — unify
    the 8 ad-hoc audio patterns: soundIcon/waveButton/slow-btn/pb-speak/corr-audio/intro-hear/speak-btn),
    **hint popover** (§3.4, also chunk Phase 3), **home hero tile + chips** redesign. Correct-answer wash
    (§3.5) already in progress with chat.
  - Mechanical (no artifact, done/queued here): touch targets (done), off-token migration (~25 hardcoded
    hex in styles.css >L70 — mostly #fff on filled buttons + the scene-tint hues; queued).
- **Touch-target sweep (§3.1 / §6 exit criterion):** icon-btn, lang-flag-top, close-btn, pb-speak, pb-save
  now min 44×44 (centered). Tabs (~51px) and mic-btn (100px) already pass; corr-audio stays 40px to match
  the approved artifact. SW → v114.

**Remaining §6:** off-token migration; and the three artifact-gated components above (blocked on chat).

## 2026-07-15 — Design system + design-first pipeline
- NEW: `docs/tripfluent-design-system.md` — design constitution: feel principles, UI copy rules (§1.1), token rules referencing styles.css:1–61 as source of truth (§2), component standards (§3: buttons, AudioControl, sheets, tappable text/chunk pills, exercise chrome, cards), interaction rules (§4), design-first workflow (§5), remediation audit plan (§6), banned list (§7).
- NEW: `design/` directory at repo root (sibling to docs/). Approved UI artifacts live here; Code matches them exactly. First artifact committed: `design/correction-sheet.html` (v2, real tokens, light+dark, live interactions).
- Correction sheet designed and approved as the pipeline pilot (learning spec §4c.2 + design system §3.3). Implements: 300ms sheet slide + scrim, struck-through wrong answer, chunk pills with known-chunk green outline, gold audio button with push-down press, anchor line, single Continue exit (scrim-tap does not dismiss).
- Font flag decided: Plus Jakarta Sans wins. Remove dev-font-flag machinery per tripfluent-dev-font-flag.md §6 (grep DEV-FONT-FLAG).
- IN PROGRESS: remediation audit (design system §6) — inventory interactive elements, cluster into patterns, redesign per pattern. Queue after correction sheet: presentation card w/ chunk pills → AudioControl component sheet → hint popover → home hero tile + chips.
- PENDING DECISION: design system §2.2 proposed token additions (--t-slow 300ms tier, weight rules, prefers-reduced-motion, semantic-color usage rule) — adopt/reject as a block.
- NEXT: Code reads docs/tripfluent-design-system.md; build correction sheet to match design/correction-sheet.html (side-by-side comparison = acceptance); run §6 inventory; add design/ rule line to CLAUDE.md.

## 2026-07-14 — Chunk pipeline Phase 1 (learning §4b.5) (Claude Code)

Long-phrase chunking, foundation phase. Spec edit (learning-engine §4b.5 + §11.2 #10) committed.

- **Schema:** items may carry `chunks: [[es-fragment, en-meaning], …]` (tier-2/3 long phrases; optional).
- **Segmented tappable present card:** chunked items render as pills; `_chunkKnown()` marks pieces the
  learner already owns (muted) vs the new one (accented) — a long sentence reads as one new chunk on
  known material. Tap a pill = meaning reveal + chunk audio (TTS). Non-chunked items unchanged.
- **Audit (§11.2 #10):** chunks must appear verbatim in order and concatenate (normalized) to `es` —
  hard error otherwise; long tier-2/3 phrases missing chunks flagged informationally.
- **Seed content:** `chunks` authored on 4 long Spain phrases (s5-real/s5-fix). Both packs audit clean.
- Verified in browser: card renders, known/new split correct, tap-toggle reveal works. SW → v111.

**Phase 2 (next):** chunk-granularity exercises — chunk-match (rung 1), blank-a-chunk + chunk-tile build
with descending granularity (rung 2→3), whole-phrase-MC demotion rule, `chooseType` routing.
**Phase 3:** tappable hint layer across all exercises + hint-tap logging + cold-axis gating in review.
**Content pass (parallel):** author `chunks` on remaining long phrases (~6 Spain, ~8 Mexico flagged).

## 2026-07-14 — Back up scoreHistory to the cloud (Claude Code)

- **Bug:** `scoreHistory` (daily dial snapshots — the substrate for the pace tick, delta whispers,
  and §7.2 charts) was local-only: not in the sync payload, not in DEST_FIELDS. So it didn't restore
  on login/device change, and a reset silently blanked those three features until it re-accumulated
  (one row/day). Core progress (lessons/learn/sessions) was never at risk — those are backed up.
- **Fix:** `scoreHistory` added to the `p_progress` sync payload and merged back in `applyPlayer` via
  `_mergeHistory` (union by date, local wins same-day, sorted, cap 120). Now durable across reloads/devices.
  Does not retroactively recover history already lost locally; those features self-heal over ~1-2 days of use.
- SW → v110.

## 2026-07-14 — Boot hardening + small fixes (Claude Code)

- **Stuck-splash fix (root cause: mid-deploy version skew).** Boot render is now wrapped so a
  render/auth throw can never strand the splash — `runSplash()` always runs (`.finally`), with a
  fallback to `renderOnboarding()`. Diagnosed via browser repro: current code renders fine across
  fresh/returning/past-trip states; the crash was a stale cached `app.js` (`$("#gear")` null-deref)
  loading against the new `index.html`. Resolved on Tom's device by re-fetching.
- **Em dashes** removed from two rendered strings (trip-complete overlay kicker, migration-card body).
- **Onboarding date input clipping:** `type="date"` got `-webkit-appearance:none` + indicator/value
  styling so the native iOS control stops overflowing its box.
- SW → v109.

## 2026-07-14 — Reconcile build to edited §3 tab map + §1b.5 (Claude Code)

Tom edited the scores/learning-engine/xp specs; reconciled the build to match.

- **Tabs (scores §3.1):** now **Home / Learn / Progress / Profile**. Phrases dissolved as a tab and
  **folded into Learn** as a second view (Library / Phrases segmented toggle; `phrasebookBody(wrap)`
  refactored out of `renderPhrasebook`). Quests already gone.
- **Header (scores §3.2):** removed the profile icon + settings gear; flame + wordmark + language flag
  only. Flag is now a tappable destination switcher (→ `renderTrips`). Dropped the `#gear`/`#profile`
  boot listeners.
- **Profile tab (scores §3.1):** `renderProfile` is now the tab and absorbs all Settings rows (theme,
  sound, reminder, trips, group, edit profile, reset, version). `renderSettings` aliased to it. Added a
  `user` icon to the PH map.
- **Seeded items (learning §1b.5):** `seedPlacement` now seeds ladder state — `exposures: 4` (scaffold-
  ready, never presentation-carded) with the S≈7 strength — was `exposures: 1`.
- **Spec edit committed:** `docs/tripfluent-scores-mvp-spec.md` (Tom's tab-map resolution).

Pending from the same spec edits (not yet built): learning §1b.5 audit additions (weight-vs-share report
+ depth checklist in `tools/audit-pack.mjs`) and content sizing to weights; xp §6 master notifications
toggle (rides with the §6 notifications engine).

## 2026-07-14 — Scores/IA + Personalization + XP→Status (Claude Code)

Large multi-track pass. Deployed through `sw.js` `sts-v107`. Specs: `docs/tripfluent-scores-mvp-spec.md`,
`docs/tripfluent-personalization-weights-spec.md`, `docs/tripfluent-xp-to-status-migration-spec.md`.

**Built / changed**
- Lesson experience (scores spec §8): removed hearts/lives; haptics (`haptic()` in `audio.js`, web
  `navigator.vibrate` + dormant Capacitor branch); motion (card spring, drawing checkmark, shake,
  question slide-in, pace-bar overshoot, scenario tint); "Restored" moment; §8.5 exercise-variety
  rhythm (`applyRhythm` + `chooseType(opts.prefer)`).
- Personalization/intake spec (all build-order steps): `weights.js` (demand weights + modifiers +
  `effectiveWeights`); **Coverage is now strength-aware + demand-weighted** (`scoring.js`); onboarding
  asks lodging + transport (unlocks previously-dark `requires` lessons); tripType wired to modifiers;
  `seedPlacement()` wires the level quiz to entry depth; veg/GF dietary lesson (`buildDietaryLesson`);
  cut dead needs (solo/off_beaten/cities) + deleted `profile.dialect`; returning-user trip-creation
  skips account-scoped questions.
- XP→Status migration spec (client): `tiers.js` five permanent tiers + legacy XP→floor grandfather +
  migration card + tier-up moment; trip lifecycle/archive (`checkTripCompletion`, frozen departure
  record, finish-line summary, archive shelf); **XP/gems removed everywhere** (session log is the record);
  group view reworked to Readiness comparison.
- Scores spec §3 (Home & IA): Home stripped to state + action (dial cluster, smart action tile, Practice
  chooser, one divergence line); new **Learn** tab (`screen-learn.js`) hosts the relocated lesson map with
  per-category coverage + per-lesson strength rings (replaced 3-star ratings); **Quests dissolved**; dial
  polish (pace tick, delta whispers, size asymmetry); Progress consolidated (tier + trends + divergence +
  archive). §7.2 trend charts (`charts.js`): climb / rhythm / sawtooth. §5.3 returning-user seam copy.
- Earlier same day: removed all em dashes from rendered text; Spain-pack narrative parity; assorted
  lesson/phrasebook polish; emoji → `icon()`/`soundIcon()`.

**Deviations from spec (documented)**
- Tiers computed **client-side** (PWA), carried in the synced blob — spec assumed a server-side daily
  evaluator. Sustained-day tier paths therefore read only recorded `scoreHistory` (a gap breaks a run):
  conservative, never dishonest.
- Group Readiness comparison **repurposes the existing `xp` int column** to carry Readiness (server sort
  `order by xp desc` becomes the Readiness sort) — zero Supabase schema change. Pre-migration members read
  stale/dimmed until they re-sync. Tier + weekly momentum ride in synced `stats` JSON under `__score`.
- Multi-language tiers (Ambassador via 2nd language, World Citizen) are implemented but **unreachable** —
  both packs are Spanish. Two-trips-at-85 path to Ambassador works.
- Haptics no-op on iOS Safari (web `navigator.vibrate` unsupported) — intended, degrades gracefully.

**Verification**: `node --check` + served-file/sandbox extraction for all logic; `tools/audit-pack.mjs`
clean on both packs. **No live browser check this session** — worth a device pass.

**Next**
- §6 Notifications engine — mostly a Supabase **edge function** (scheduling, priority countdown>pace>
  retention>group, quiet hours, caps). Client foundation exists (`notifSnapshot()`, pace check, reminder
  settings row).
- Minor: Learn-tab search; full Profile↔Settings merge.
- Backfill: existing users have empty `profile.lodging/transport` → add a Settings editor or re-onboard
  path so their gated lessons unlock.

## v397 (2026-10-02) — the light back to what it was; the real shift fixed
- MISDIAGNOSIS CORRECTED: the launch "shift" was never the light. Frame differences (5.2s vs 5.75s) show every Home element moving together: twilight kept the old formation's 4px rise and stretched it over 1.4s, so its tail landed after everything was visible. Twilight is now a fade only.
- The light is restored to Home's ground exactly as in Tom's 15-36 recording: one glow (no core), the same breath at launch (ground-breathe, from the corner), the same flame on Home. Kept from 10/2, because Tom asked for it: the light travels with the nav line (620ms, 70ms behind). Off Home the flame is brightness only (nothing slides).
- Lesson recorded: do not change what was not asked; diff frames before blaming a cause.

## v396 (2026-10-02) — the core small and quiet
- Tom's recording, measured at the corner band (left minus right luma): rest 15.3 (was 13.8 before the rebuild), swinging to 17.8 every 4.7s, launch peak 30 (the old breath peaked near 15). The core was 0.72W by 0.44H, so its breath read as the background pulsing from the bottom. Now: core 0.39W by 0.24H at about half the strength; the slow breath scale 1.05 / brightness 1.12; flicker to .9; the launch breath scale 1.3 / brightness 1.35. The wash (the old ground) is untouched, so the resting look returns to what shipped.

## v395 (2026-10-02) — the one light travels with the nav line; the flame lives at the source
- Tom's recording: the tabs' background oscillated (the flame's drift slid a full-screen gradient) and Home "shifted" at 6s (the breath's settle shrank the same full-screen gradient). And the ask: the light should move with the nav line, a beat behind, like a flame following a candle.
- ONE LIGHT now: .tab-candle > .candle-pos (three screens wide, the source at its middle; translateX places the source; glides 620ms with a 70ms lag) > .candle-wash (Home's old ground, still) + .candle-core (small, at the source; carries the flame and, at launch, the breath). Home: the source in the bottom-left corner as always; other tabs: under the active tab. July's .bloom and Home's own .atmo-ground are retired; the arrival animates the candle itself (no hand-off).

## v394 (2026-09-29) — the candle shows on every tab; the flame twice as visible
- Tom's recording, measured: on the tabs the candle was invisible (a negative depth put it under the body's own background, which paints as an ordinary layer because html carries a color); on Home the flame wavered by one luma unit. Now the candle sits at depth 0 and #app at depth 1 on every tab (the bars are 10/40/60, unchanged), so the light is above the page and below the content everywhere; and the drift, the glow, and the flicker are doubled.

## v393 (2026-09-29) — the candle shows on Home after the hand-off
- Tom: the light died on Home when the breath ended. The one candle (z -1) sat behind Home's photo layer, whose fade to the page color covers the corner. On Home the candle now takes the atmosphere's layer (z 0), placed just beneath the atmosphere in the DOM, so it shows through the photo's fade exactly as Home's own ground did.

## v392 (2026-09-29) — one candle for the whole app
- Tom: the corner light "turned on" arriving at Learn or Profile. Cause: each tab built its own candle, and Home's was another. Now ONE candle is made once, sits under every tab (Home included), and is never rebuilt, so it travels with the nav light. Home's own ground exists only during the arrival and hands off to the one candle in the same frame at the end of the breath (both at rest). The candle hides under runners and fades with the bloom; its flame pauses while hidden so it resumes at rest. Full strength everywhere (the quieter tab variant is gone).

## v391 (2026-09-29) — the breathing arrival ships; the tab candle behind the content
- THE LAUNCH is now "twilight, breathing": everything rises together over 1.4s, the candle with it, growing to 12% past rest at 1.6s and settling by 3s; the tile's pulse begins at 1.66s as the light turns back. The old formation (the ordered beats, the candle last) is kept under the Test Lab's "The old formation"; plain twilight too.
- The tab candle sits at z-index -1, behind the Learn rows and the Profile buttons it was washing out (Home's content already sat above its light).

## v390 (2026-09-29) — the flame, shipped: Home and every tab
- Tom: "i love it". The corner light's flame (the 5.3s and 7.9s drifts, the 1.7s flicker) is live on Home once its arrival is done, and Learn, Progress and Profile now carry the same corner light, a little quieter, with the flame. Runners have none. Off under reduced motion. The Test Lab's "with flame" button is gone (it is the baseline now); "Twilight, breathing" stays as the arrival candidate.

## v389 (2026-09-29) — the tile's first pulse in one motion (live); the tile at the candle's apex and a flame (Test Lab)
- LIVE: the action tile's glow used to rise to its resting level in 0.7s and then climb again on the loop, a hitch in Tom's recording. The first cycle is now one motion: nothing → peak → rest over 2.6s, then the loop.
- Test Lab: in the breathing arrival the pulse begins at 1.66s, as the corner light leaves its apex. A fourth button, "with flame": after the arrival the corner light drifts slowly (5.3s and 7.9s motions, alternating) with a faint 1.7s flicker.

## v388 (2026-09-29) — Test Lab: the breath, bigger and longer
- Peak at 1.6s, 12% past rest and a fifth brighter; the settle takes 1.4s; 3.0s in all (was 2.3s, 7%, 12%).

## v387 (2026-09-29) — Test Lab: twilight, breathing, reshaped
- Tom: the stop-start read as odd. Now the candle rises with everything at twilight's pace in one smooth motion, to 7% larger and 12% brighter than rest at 1.4s, then breathes back down to twilight's resting state over 0.9s. Starts with the rest, not after.

## v386 (2026-09-29) — Test Lab: "Twilight, breathing" replaces the slow candle
- The candle grows out of the corner as it brightens (scale .55 to 1 from the bottom-left, a small swell at 80%), catching fast and settling slow over 2.2s, starting 0.4s after everything else begins to rise. The shipped candle stays opacity-only.

## v385 (2026-09-29) — Test Lab: "from darkness" retired; a second twilight with the candle at the shipped pace
- Tom likes twilight. New button "Twilight, slow candle": everything rises together as before, but the candle ignites as shipped (1.8s in, over 1.8s), so the light arrives last. The veil variant and its CSS are gone.

## v384 (2026-09-29) — Test Lab: the arrival replayed, with two candidates
- Three buttons in the Test Lab replay the whole arrival (splash, then Home's formation): as shipped; "from darkness" (Home is whole under a black veil and the candle's light spreads from the bottom-left corner over 2.2s to reveal it); "twilight" (everything materializes together over 1.4s as the candle comes on). The shipped arrival is untouched; the candidates exist only through the buttons (body classes arr-dark / arr-twilight).

## v383 (2026-09-29) — sign-plates (staged): the reveal by the prompt when it fits; the timetable beats ding only
- The RESTORED / YOURS NOW reveal on the sign rungs measures the room between the scene and the answers and sits under the stage unless there is less than 64px, in which case it drops below the answers (the timetable beats, usually). The timetable beats no longer speak the day after a right answer: the ding only.

## v382 (2026-09-28) — sign-plates (staged): equal-width plates; the endings back at the top
- The wall and the week's pool are 3-column grids of equal-width plates (a last row of one or two centered); the row above the week uses the same grid. The endings return to the top line ("You found every sign." / "The whole week, in order." + the second-try count); the small line at the bottom is gone. Ghost slots stay.

## v381 (2026-09-28) — sign-plates (staged): the closers hold still
- The week in order: a taken plate leaves a ghost slot (the supply rule), so the pool never reflows; at the end the empty pool fades and the closing sentence fades in below, the direction line untouched. The wall: the need line fades and the closing sentence fades in under the wall. No more jump cut at the end (Tom).

## v380 (2026-09-28) — the Home divergence line parked
- Removed from Home (both messages); the function stays for chapter 3. docs/backlog.md holds the need. Live.

## v379 (2026-09-28) — sign-plates (staged): places reworded
- "Over the door you leave through." / "Over the door you enter through." / "Near the door handle." (push, pull) / "business hours sign" for timetable on the day cards and the set card's line (Tom).

## v378 (2026-09-28) — sign-plates (staged): the days session as three stories; the dev bar follows the hop
- Days you'll read: the set card, the words board (back in), three stories in a shuffled order (the electronics store: the afternoon close, what time you come back, the Saturday trap where "Come back Monday" is right; the museum: closed Monday, what time tomorrow; the café with the letters: Saturday afternoon go in, Sunday morning what time), then the week in order. Each "what you do" answer is right exactly once; the follow-ups carry their own answers (times).
- Test Lab: the progress bar now moves back and forth with the dev back/forward buttons (it only ever advanced before, by the requeue rule).

## v377 (2026-09-28) — sign-plates (staged): the reveal under the answers on tall sign rungs; the week's row centered
- On the act, which-sign, and timetable rungs the RESTORED / YOURS NOW kicker and note now sit under the answers (79% line) instead of under the stage, where they clipped the first answer (Tom's screenshot). The week-in-order row centers its plates.

## v376 (2026-09-28) — sign-plates (staged): the timetable situations as scenes; the week's close
- "window" not "windscreen". Each timetable situation now says where you are ("Tuesday, 15:30. You get to the electronics store door and see this schedule. You:"; the museum entrance; the café door). The third answer is "Come back tomorrow" (an action, not a state). The week-in-order close: "The whole week, in order. Every shop door in Spain just got easier to read." The situation line steps down to 19px so three lines clear the answers.

## v375 (2026-09-28) — sign-plates (staged): the wall's feedback and words
- Direction "Find the sign for each one"; a right tap gives the green edge and the correct ding, then the plate settles to a faded green; the close reads "You found every sign." with "Two took a second look." only when it applies; "You want out." → "You want to leave." The week-in-order closer dings the same way.

## v374 (2026-09-28) — sign-plates (staged): Libre / Ocupado, where you see them
- Tom: the toilet lock first, and a Spanish taxi's LIBRE is a lit card in the windscreen, not on the roof (the roof lamp is a plain green light). Places and the taxi need corrected.

## v373 (2026-09-28) — sign-plates (staged): the posted letter on the days card
- Mock S1-letter (Tom): each day's chip leads with its timetable letter in gold (L M X J V S D; item.abbr), then the word, the English at the right; a line under the grid says what the letter is. The bakery's Horario plate posts the letters ("L – S", "D") so the learner meets them on a plate too.

## v372 (2026-09-28) — sign-plates (staged): the days set card, the wall, the week in order
- Days you'll read opens on one card (the week as chips, tap to hear; mock S1) instead of seven cards and a board, then the timetables, then "Put the week in order" (tap Monday first; each plate moves into the row). Signs you'll read closes on "the wall": every plate on screen, eight short needs one after another, tap the right plate and it dims. Both record per item. Short wall needs are Code's drafts (item.wall).

## v371 (2026-09-28) — sign-plates (staged): the act situations as questions
- Tom: "This door:" was odd. Every act situation is now a full question with Yes / No or Push / Pull ("You want to leave. Do you take this door?").

## v370 (2026-09-28) — sign-plates (staged): the needs as scenes; the situation line at cue size
- Tom: "You want in" was odd and "a shop you can walk into" lacked context. The four needs now set the scene (the museum's way out; the supermarket's two doors; 8am and half the cafés shut; the taxi's roof light). The situation line is 23px/700, the size of every other rung's English cue.

## v369 (2026-09-26) — STAGED "sign-plates": signs as signs
- docs/sign-sessions.md. The plate (door on dark, enamel on light); the sign card (plate, meaning, where you'd see it); rungs sign_act / sign_which / mc_es2en with the plate; the days as seven plate cards then seven timetable situations on three Horario plates with three fixed answers; the reversed board as the lap. Data: place / act / need on the eight signs; tables on w-days. Code's copy drafts on the ledger.

## v368 (2026-09-26) — the sweep clears the speaker
- The read-and-pick word keeps 16px under it, so its green sweep no longer runs into the speaker (Tom's screenshot).

## v367 (2026-09-26) — the read-and-pick rung resolves in place
- Tom: the reveal repeated the word, its meaning, and the speaker. Now the word at the top takes the green sweep, the chosen option confirms the meaning, and "Tap to hear it again" joins the speaker already on screen; the reveal keeps only its kicker (RESTORED / YOURS NOW) and note. Rides ear-sessions.

## v366 (2026-09-26) — Days you'll read: the line
- "Seven words on every shop door." (Tom). Staged with chapter-1-adds.

## v365 (2026-09-26) — "(sign)" gone from every gloss; the read-and-pick rung on the anchored layout
- Tom: the choices needn't say they are signs. The suffix is stripped pack-wide (Signs, Bathroom words, the old loo/airport/hotel items). Live.
- The multiple-choice rung inside chapter 1's word sessions now uses the anchored layout (direction and word at the top, the choices on the 63% line); elsewhere the older layout stands for now. Rides ear-sessions.

## v364 (2026-09-26) — STAGED "ear-sessions": Best with sound, the way back, the hear and read emphases
- docs/ear-sessions.md. Ear = emphasis "hear" or numbers "ear". The tile's pill (T1) and the Learn row's bare tag (R2); the ear escape's two buttons (keep going without sound / come back when I can listen: parks); the X in an ear session parks quietly; next new day the tile offers the parked session first (SAVED FOR SOUND); starting it clears the park. Hear sessions: the card hides its words 1.9s while the line plays; rungs listen-and-fill / listen-and-build / listen-and-pick. Read sessions (Signs, Days): rungs finish-the-sentence / read-and-pick (mc_es2en) / build; the lap board reversed (meaning → word).

## v363 (2026-09-25) — boards: at most one pair straight across; the days capitalized as Signs are
- Pairs boards reshuffle the right column until at most one pair sits directly across (Tom 9/25). Live.
- Days you'll read (staged): cards Lunes … Domingo, capitalized like the Signs cards (read as posted; one case per session); the contexts keep the lowercase day inside the sentence, as Signs do.

## v362 (2026-09-25) — STAGED "chapter-1-adds": Days you'll read; zumo and té
- Chat's rulings (9/25), Tom's placement: "Days you'll read" (lunes … domingo, a READ session, lowercase as posted) sits after Signs and before Help, forced by the context rule (cerrado / abierto come from Signs). zumo and té join Counter words after agua (Part 1). Both behind the switch; the deck builder now honors a `staged` flag on a flow session or a word. Day contexts and the session line are Code's drafts (ledger A).
- design/keypad.html (chat's artifact r1) is in the repo; the conformance check against the shipped keypad is queued.

## v361 (2026-09-25) — glue glosses after chat's voice pass
- de, lo, que rewritten; la tweaked (docs/ledger-answers-0925.md). Chapter-2 rulings recorded in docs/chapter2-cues.md and decisions.md; three calls with Tom (¿Tiene? in, filler cards, days session).

## v360 (2026-09-25) — chat's milestone answers folded in
- Voice pass: the boards' closing lines "Match every number to its word." / "Match each sound to its meaning and its spelling."; the direction line leaves when the board completes (one of the two, not both).
- Chapter lines 2-4 in flow.blurbs (the door and the Learn heading). Chat's asks situations, Numbermachine cues, and D positions saved to docs/chapter2-cues.md. Ledger updated (glue glosses sent as strings; the shipped door recorded as a B change).

## v359 (2026-09-25) — the chapter door SHIPS; chapter one is done
- door-swash leaves the staged map: every learner gets the upleveled door (centered; 13 SESSIONS under Chapter 1 with the 1 in the darker blue; the title in Source Serif 4 semibold, white; the lighthouse at 60px with its lantern's glow; the line in Source Serif 4 regular, light grey; Begin slides out like an exercise). Tom: "we are done with chapter 1."

## v358 (2026-09-25) — door-swash (staged): Source Serif 4 on the door (mock T3)
- Source Serif 4 joins the app (fonts.css: 400 from the file already in fonts/, 600 added as fonts/source-serif-4-600.woff2, latin subset). The staged door: the 1 in the darker blue, the title white Source Serif 600 at 28px, the line Source Serif 400 at 18px in a light grey (#b9bfcc). Playfair stays only in the logo.

## v357 (2026-09-25) — door-swash (staged): the title back in the "fluent" face
- Tom: keep the title in the logo's italic serif (Playfair, 30px), now in the darker blue; everything else as v356.

## v356 (2026-09-25) — door-swash (staged): one face, two blues; the lighthouse clears the title
- Tom: the serif title didn't work and he is wary of a third face. Now: Chapter 1 all in the pale light blue (the Trip face), the title in the app's face in the darker blue the numeral wore, the subtitle upright (Inter, white). The lighthouse sits 34px under the title (was 12) so its glow no longer overlaps the title; the mark-to-subtitle spacing is unchanged.

## v355 (2026-09-25) — Review (was Practice); the pulse's first breath rises from nothing
- The Home row and its sheet are named Review (Tom, after discussion: the row works only on what has been met; "Practice" read as the lesson). Doors inside unchanged.
- Tom's recording: the glow appeared already at its resting level. A 700ms one-shot animation now rises from no glow to the resting level, and the loop starts at that level after the 700ms. Both wait for the arrival to end.

## v354 (2026-09-25) — Home: the pulse waits for the arrival; no Practice row until there is something to practice
- The action tile's pulse is off while body.arriving is set, so it begins as the candle finishes (3.75s after the formation starts). Live.
- The Practice row is not rendered while nothing has been met (state.learn empty): a new learner sees only the tile. Live.

## v353 (2026-09-24) — door-swash (staged): the numeral back to the word's face; the title in the logo's "fluent" face
- Tom: the 1 should match "Chapter" (as shipped), and the title should wear the logo's "fluent" face: Playfair Display Italic, 30px. Subtitle stays Inter italic, white.

## v352 (2026-09-24) — door-swash (staged): Chapter 1 in the logo's faces; the title and subtitle in the body face
- Tom: the door read as a different font from the exercises (it was all in the display face). Now: "Chapter" in the bold sans + the numeral in Playfair italic (the logo's pairing, light blue), the count, the title (Inter 700, 26px) and the subtitle (Inter italic, white) in the exercises' body face.

## v351 (2026-09-24) — door-swash (staged): the lighthouse in place of the swash (mock L1-c2)
- The logo's lighthouse at 60px between the title and the subtitle, the splash's gold aura behind it centered on the lantern (a radial layer, inset -46/-60), the title upright, the subtitle white italic. The swash is retired.

## v350 (2026-09-24) — door-swash (staged): the title in the app's own face set italic; the swash at 56px
- Tom: the serif read as a weird font; the title is now Plus Jakarta Sans 800 italic at its usual 27px. The swash back to the E size (56px).

## v349 (2026-09-24) — STAGED "door-swash": the chapter door upleveled (mock E-wide)
- Tom's pick after five mock rounds (dev/chapter-door-options.html): everything centered, 13 SESSIONS on its own line under Chapter 1, the title in Playfair Display Italic (28px, wraps), the doubled swash from the book page in gold (68px; one line at each end parting into two through the middle, drawn as an SVG), the subtitle upright in grey. Behind the Test Lab switch; the Learn tab's "Chapter 1" heading reopens the door for review.

## v348 (2026-09-24) — the drawer's labels, the step halved (option C2)
- Labels 28px in, the line and the words 40px in: a 12px step instead of 24. Tom's pick. Live.

## v347 (2026-09-24) — the drawer's labels at the card's edge (option C)
- ABOUT THIS SESSION and THE WORDS sit at the card's edge (16px); the line and the words 40px in (were 56). Tom's pick from dev/drawer-options.html. Live.

## v346 (2026-09-24) — the Learn drawer: two labels, whisper face (option 1)
- Tom's pick from dev/drawer-options.html: ABOUT THIS SESSION over the session's line (now plain, 14.5px, not the italic) and THE WORDS over the list, both in the whisper face (.cue-label). Live on Tom's word.

## v345 (2026-09-24) — the doors leave on the slide
- Tom: the chapter door "disappears very fast". It had no exit: Begin wiped it and the first card slid in. Now the chapter door (Begin) and the scene door (Step in) leave on the same 350ms slide left every exercise uses, then the next screen slides in (the July equal-halves ruling, 350 since 8/3). Double taps guarded. Reduced motion: a 200ms fade. Live on Tom's word.

## v344 (2026-09-24) — CHAPTER ONE SHIPS: every staged switch flips on
- Tom's word after his Numbers · 2 play and the bloom pick (white). The STAGED map is empty; isStaged() now returns true for all of: chapter-flow (thirteen word sessions, the four rooms as chapter 2, the chapter door), numbers-1, pairs-chain, learn-peek, hero-start (button tile with the pulse and the strip, Practice as a button), enter-bloom with bloom-white (the white bloom is THE bloom; the gold-only path stays in code, unselected), gloss-tap, review-door. STAGED_OPT_IN emptied. Test Lab reads "Nothing staged right now."
- Existing learners: their deck rebuilds into the chapter flow at next boot (items keep their history by phrase); the chapter door shows once on their first chapter-1 session.
- docs/app-today.md rewritten to the shipped state.
- Caught at verification: the deck builder still required "chapter-flow" to be IN the staged map, so with the map empty the old deck came back. Guard removed; with staging off a fresh learner now gets the flow deck, the tile with the strip, the white bloom, the chapter door, and the Learn list.

## v343 (2026-09-24) — the strip (staged "hero-start")
- Tom's pick from three mock rounds (F2): a 33px deeper-navy strip down the action tile's right edge with a hairline and a 22px gold chevron; the photo stops short of the strip, fading over its last sixth. dev/action-tile-strip-options.html.

## v342 (2026-09-24) — the upright card exists only while sideways; Practice's outline whole; the pulse
- The leak's real cause: a stray line of leftover declarations (from removing the chevron, v341) sat at the top level of styles.css right before the upright card's rules, so the browser swallowed the card's whole rule block, including the one that hid it. Removed. And the card is not on the page at all unless the app has measured a settled sideways phone (400ms, touch, wider than tall, not typing), with its position set inline; it is removed when the phone turns back. Live.
- Practice (staged): the 1px outline runs all the way round again; the pressed edge is a 4px shadow beneath it, not a replaced border.
- The action tile (staged): a slow gold glow breathes behind it (2.6s, a box-shadow animation so iPhone renders it); still on press; off under reduced motion.

## v341 (2026-09-24) — staged: no chevron; the Practice row as a button. Live: the upright card can't leak
- Tom: drop the chevron, the pressed edge says button. Gone; the tile keeps its edge, the 135px height and the stacked rows.
- Tom: make Practice more of a button, like the Learn rows. With hero-start on, the Practice row takes the Learn row's build (radius, 14/16 padding, 60px) plus the tile's pressed edge and press.
- Tom: the upright card leaked onto Home. It was shown by a media query alone (landscape, short, touch), which a transient viewport can match. Now it is hidden with !important and only shown when the app measures a settled sideways phone (400ms debounce, not while typing). Live for everyone.

## v340 (2026-09-24) — staged (hero-start): option A chevron; rows stacked from the top
- Tom: the glow didn't render (iPhone Safari drops CSS drop-shadow on that SVG), the gold faded into the photo, the chevron was too tall, and the line shouldn't pin to the bottom. Now: a gold chevron (stroke 4) over a thin navy rim (stroke 7), 37% of the tile's height, no CSS glow; the rows stack from the top with the line right under the title. Tile 135px.

## v339 (2026-09-24) — staged (hero-start): D3, the tall thin glowing chevron at 135px
- Tom's pick from the arrow mock: a tall gold chevron (stroke 4, three quarters of the tile's height, narrow) over the photo's fade with the lantern's glow, replacing the arrow circle; the tile at 135px with the B2 row spacing.

## v338 (2026-09-24) — staged (learn-peek): the drawer's line in the narrative italic
- Tom's pick from four (dev/drawer-options.html): option 2, the session's line in the app's italic voice (the chapter door's subtitle face), no labels; the type separates it from the word list.

## v337 (2026-09-24) — staged (hero-start): spacing B2
- Tom's pick from six spacings (dev/action-tile-options.html): the original 125px height, kicker and title together at the top (6px apart), the line at the bottom, 14px padding top and bottom.

## v336 (2026-09-24) — staged (hero-start): the tile's rows spread top to bottom
- Tom: the kicker should sit where it did in the pill version and the line the same distance from the bottom as the pill was. The inner column now fills the 150px tile and spreads its three rows (kicker top, title middle, line bottom) with the same 18px padding as before.

## v335 (2026-09-24) — staged (hero-start): no "Start:" in the title; the taller tile
- Tom: the word Start isn't needed (the edge and the arrow say it), and keep the pill version's height. The staged tile drops the "Start:" prefix and holds at 150px.

## v334 (2026-09-24) — staged (hero-start): the tile title never strands "1"
- The pane caught "Start: First words · Part / 1". The dot now stays with the name and "Part 1" stays together, so the title breaks as "Start: First words ·" / "Part 1".

## v333 (2026-09-24) — staged (hero-start): the whole tile is the button (option A); the pill retires
- Tom: a pill that looks like a button inside a card that presses is a mismatch; keep the whole tile clickable and make IT read as the button. Option A of four mocked (dev/action-tile-options.html): a 4px darker edge along the bottom (the key's depth), a gold arrow circle bottom-right over the photo's fade, the verb back in the title ("Start: First words · Part 1"), the session's line as the sub. On press the whole card sinks 3px onto its edge. The pill and its verbs are gone.

## v332 (2026-09-24) — staged (hero-start): the pill's word in the logo's navy
- Tom: black isn't used anywhere else. The word on the gold pill is now the wordmark's navy (#1c275e), fixed in both themes (option A of the four mocked).

## v331 (2026-09-24) — staged (hero-start): the Start pill in gold with an arrow
- Tom's pick from six (dev/start-pill-options.html): option B, the app's accent gold with dark text and the Practice row's right arrow. Replaces the white pill.

## v330 (2026-09-24) — photos paint instantly; small words never dangle at a line's end
- Tom's recording: leaving a lesson, Home's pictures load in late. Cause: the service worker is network-first for everything with revalidation, and the photos weren't precached, so every return to Home re-requested the 400KB hero photo before painting it. Photos are now precached on install and served CACHE-FIRST (they never change under a name). Live for everyone.
- Tom: the tile's line broke as "...you will say a / hundred times a day." `tidyBreaks()` ties a, an, the, of, to, and, or, in, on, at to the word after them, so the break falls before the small word. Applied to the Home tile's line and the drawer's line.

## v329 (2026-09-24) — staged: the session line leaves the Learn row; lives in the drawer and on the Home tile
- Tom: Learn rows should show just the title; the line only when a lesson is expanded, and not as a whisper. Rows are title + count again; the drawer opens with the line in the text color at 14.5px. No session door (a screen before every four-minute session would be clunky on top of the chapter door and the bloom); instead the Home action tile's second line carries the session's line, so the Home path sees it too.

## v328 (2026-09-24) — staged (chapter-flow): chat's thirteen session lines; no primer in chapter 1
- Chat's ruling (Tom-passed): a chapter-1 word session carries ONE line, what's in it and what it does for you, on the lesson row and wherever the session introduces itself; no narrative primer (narrative escalates by chapter: line → forge line → setting line → verse). The thirteen lines are in the flow data (`line`; `lines` for Counter's halves; `lineProfile` for Table words: "...the words that keep you safe." with an allergen, "...the bread, and the water." without). The lesson row's line now WRAPS in full (the old single-line truncation is what Tom disliked); the Learn drawer opens with the line above the words; chapter-1 sessions have no primer slot. Verified: all thirteen render, Street's long line wraps to two, the profile switch works. Chat's ship-blocker for chapter 1 is cleared.

## v327 (2026-09-22) — the quit sheet's stacked buttons get a gap
- Tom's screenshot: with sound off, "Turn sound back on" sat flush against "Keep going" in the quit sheet. Stacked buttons inside any sheet now get 10px between them. Live for everyone (a layout bug).

## v326 (2026-09-22) — numbers (staged): the ear-skill line where sound goes off
- Tom: numbers should tell you sound matters when you turn it off. Chat's line rode only the set card on a silent open, so Numbers · 2 (no set card) and the mid-session escape said nothing. Now: tapping "I can't listen right now" in a numbers session shows "Numbers are an ear skill." with "This one is better with sound on. Sound stays off for this session; turn it back on any time from the session menu."; a session that opens silent says the line once on its first beat. Verified: the escape note, then the flashed run; the silent open's first beat carries the line and the second does not.

## v325 (2026-09-22) — numbers (staged): three choices in the silent fallback; cien takes its turn in the runs
- Tom, Numbers · 2 with sound off: one exercise offered a single option. Cause: the listen-and-build rung's silent fallback (finish the sentence) had no choice pool on its question. The rung now carries the pool, and the finish-the-sentence renderer falls back to the lesson's items if a pool is ever missing. Every kit session's silent path had the same gap; fixed everywhere.
- Tom: cincuenta came up a lot, cien hardly. Runs always carried one neighbor pair, cincuenta was in a pair and cien was in none, and the rest were drawn from one to ten only. Now cien has pairs (cinco/cien, cincuenta/cien), the rest can be any number, and both the pair and the rest are chosen least-used-first within the session. Over six silent sessions every number appeared 6-16 times, cien 15.

## v324 (2026-09-22) — portrait only
- Tom: don't let the app rotate. The manifest already asks for portrait (Android honors it); `initPortraitOnly()` also requests `screen.orientation.lock("portrait")` where the API exists. iOS ignores both for home-screen web apps and has no API, so on a phone held sideways (landscape, height ≤ 500px, touch) a full-screen card shows the lighthouse and "Tripfluent works upright. Turn your phone back." and lifts when the phone turns back. Never on tablets or desktops. Not staged: a system behaviour, not a design surface. Pane check: the card exists and stays hidden upright; the sideways case needs the phone (the pane is not a touch device at that size).

## v323 (2026-09-22) — STAGED "hero-start": the action tile carries a Start pill
- Feedback to Tom: the action tile didn't read as a button next to the Practice row. Option A of four mocked (dev/action-tile-options.html): the card keeps its photo and kicker; a solid white pill in the bottom corner says the verb (START for a lesson; PRACTICE / DRILL / GO for the review, cram and momentum kinds). With the pill the title drops its "Start:" prefix and the sub reads topic · count ("Core basics · 7 words"). The pill is decoration inside the one tap target. Verified at 375×812.

## v322 (2026-09-22) — the splash holds the screen's height from birth (the launch settle)
- Frames from Tom's recording, measured: the lighthouse does not move at the flood, but at ~0.5s the whole splash layout drops ~58pt in one frame (the version stamp from row 2181 to 2355 of a 2532-row capture) while the lighthouse is still fading in and the aura lighting, which reads as "the lighthouse shifts down as the bloom starts". Cause: on iOS a home-screen app's web view starts short and grows to the full screen shortly after launch; the splash was sized to the viewport, so its percentage- and bottom-placed children moved with it. Fix: `initSplash()` sizes the splash to `screen.height` in standalone mode (innerHeight otherwise) and holds it; the stack is back to absolute inside that box. v320/v321's layer and clip changes stay (harmless).

## v321 (2026-09-22) — the splash: clip instead of a scroll container; the stack pinned to the screen
- v320's layer pinning did not stop the lighthouse's one-frame drop. Second theory: `#splash` was `overflow: hidden`, which is a scroll container; the flood scaled ×85 gives it a scrollable overflow, and any programmatic scroll at that moment (home building underneath) could move it a pixel. Now `overflow: clip` (never scrollable) and the stack is `position: fixed` to the screen. If it persists, Tom's recording is the next step.

## v320 (2026-09-22) — the splash lighthouse no longer snaps when the flood starts
- Tom: the lighthouse shifts down for a split second as the bloom starts. Diagnosis: nothing in the choreography moves it at 1450ms; the flood's layer being promoted (scale ×85) forced the stack to re-rasterize, and its fractional position (34% down, centered by a half-height translate) rounded differently for one frame. Fix: the stack, the lighthouse and the flood get their own compositor layers from the first frame (translateZ(0) / will-change / backface-visibility), so nothing re-rasterizes when the flood appears. Not a design change; live for everyone (the splash is not staged). Unverifiable in the pane; Tom's device is the check.

## v319 (2026-09-22) — staged (bloom-white): the gold blooms first, then the white takes over
- Tom: the white variant must keep the original gold illumination and bloom, and only then let the white take over, as the loading page goes lantern → daybreak. With the compare switch on, the gold light now grows exactly as in the gold version; at 360ms (the bloom nearly full) a white daybreak layer rises over it in 240ms and holds; the clear fades both to the lesson.

## v318 (2026-09-22) — staged: a compare switch for a WHITE light
- Tom: keep the gold version, add a toggle to see the same transition with a white light like the loading page's daybreak. Test Lab row "Entering a session, compare: a WHITE light", off by default (STAGED_OPT_IN). With it on, the breathe still lights gold from behind the tile; the light that takes over is a warm white (255,250,236 at 0.78 falling to 0). Everything else identical.

## v317 (2026-09-22) — staged (enter-bloom): the blue lets go as the growth starts
- Tom: the blue tile expanding took away from the light. The tile still breathes (words and picture fading) but its surface now fades out in the first 90ms of the growth, so the growth reads as the light swelling from behind the tile, not the blue filling the screen. The light and the grey-out are unchanged.

## v316 (2026-09-22) — staged (enter-bloom): the light grows from behind the tile into the oblong; the page greys to a blank ground
- Tom: the old light grew as an oblong in the middle with dark outside (the circle clipped by the phone); he wants the light to grow from BEHIND the tile into that, and the page (Home, Learn) to grey out fully, so the exercise comes in on a blank screen as in Duolingo. The light is now sized before the breathe (160px behind the tile) and present from the first beat, riding the cover's scale to ~1090px; the page, the bars and the home photo fade to 0 over 260ms as it grows; the exercise paints on the bare ground under the light, which then clears. Measured: light 160px at 120ms, 458px at 300ms, 1086px at 420ms, always centered on the tile; page at 0.02 by 420ms.

## v315 (2026-09-22) — staged (enter-bloom): the light centered by construction, one light, the first cut's dim
- Tom's screenshots: the light stemmed from the bottom-left and was far brighter than v306. Causes: (1) the light's left/top were set inline after an `inset` reset, which Safari dropped, so the circle anchored to the tile's corner; it is now centered with 50%/50% + translate in the stylesheet and only sized inline; (2) two lights stacked during the growth (the aura + the takeover light) over a page dimmed to 12%; the aura now fades out as the growth begins and the page dims to v306's 35%. Measured in Chrome at 375×812: light center = tile center (188,433), diameter 1003, aura 0 and light 0.91 mid-growth, page at 0.35.

## v314 (2026-09-22) — staged (enter-bloom): the first cut's light, with the growing tile
- Tom's second recording was v306's light: a circle from the tile's center reaching the corners, the page dimming around it, grey outside. He wants that light with the tile growth that came later. The takeover light is now sized as v306's (diameter 2.3 × the reach to the farthest corner, riding the cover's scale) with v306's gradient (0.55 at the center falling to 0 at the rim). Measured: light centered on the tile (188,433), diameter 1080 against a 472px reach.

## v313 (2026-09-22) — staged (enter-bloom): the light back to the lantern's strength
- Tom: v312's light was far too bright. The takeover light now uses the lantern's own recipe (v308's aura: 0.42 at the center falling to nothing), so the tile dissipates into a soft center glow with the grey ground showing at the edges, not a gold wash.

## v312 (2026-09-22) — staged (enter-bloom): the light takes over as the tile grows
- Tom, against Duolingo's dark hold: as the tile expands it should dissipate while the light grows brighter. A second, brighter radial layer (`.bloom-light`) rides the same scale: over the 200ms growth the tile's surface fades to 0 while the light comes up to 1; the hold is now gold, not dark; the clear fades the light to the new screen. Measured: at 260ms tile 0.87 / light 0.12; at 340ms tile 0.30 / light 0.69; at 420ms tile 0 / light 1 with the screen covered.

## v311 (2026-09-22) — staged (enter-bloom): the tile's surface grows; the light only on session-starting taps
- Tom: the action tile "just disappears". Cause: v310 faded the whole clone, surface included, so a dark cover grew over a dark page. Now only the tile's CONTENTS fade (words, picture); its own surface (the Home tile's blue, a row's card) is what grows to fill the screen, above the sheets and both bars, which fade with the page.
- Tom: the light flashed on "By scenario", which only opens another chooser. The light now rides only the tap that takes you into a session: Practice (the smart default), a scenario pick, a machine in the shop, a Learn row, the Home tile. "By scenario" and "The machine shop" are plain taps.

## v310 (2026-09-22) — staged: the tile's contents let go during the breathe; the Learn row returns to its place
- Tom: the words and picture were getting big before they faded. They now fade during the breathe (120ms after a 70ms beat), so the tile is empty by the time it grows. Measured: contents at 12% opacity at 150ms while the tile is still at 1.06.
- Tom: the Learn row "shifted away". Quitting a lesson started from Learn re-rendered the list scrolled to the top, so the row was somewhere else. The list now remembers its scroll position on the tap and returns to it (the row back in its place). Measured: row top 142px before, 142px after the round trip.

## v309 (2026-09-22) — staged (enter-bloom): the tile comes toward you
- Tom: the rectangle was stretching up and down. The fill is now a uniform scale about the tile's own center (the factor computed so every edge leaves the screen from wherever the tile sits), so the tile keeps its shape and grows toward you; the aura rides the scale. Paint at 450ms (it covers by ~420), clear at 540, gone by 900. Measured: the width-to-height ratio held at 2.42 from tile to full cover.

## v308 (2026-09-22) — staged (enter-bloom): the tile itself grows; the lantern's aura, not a line
- Tom: the light read as a line, and the tile didn't visibly grow. The cover is now a CLONE of the tapped tile (contents and all; the original steps aside), so what breathes and grows is the thing tapped; its contents let go as it becomes the screen. The light is the splash lantern's recipe: a soft radial LAYER behind the tile (never a filter, never a box-shadow), lit during the breathe and growing with the fill. Breathe 190ms → fill 170ms → paint at 400ms → clear 320ms. Measured at 375×812: aura 469×257 behind a 345px-wide breathing tile; the tile's contents at 0 opacity by 320ms as it reaches 374×745; runner on screen, cover gone by ~900ms.

## v307 (2026-09-22) — staged (enter-bloom): the tile itself grows to fill the screen (from Tom's Duolingo recording)
- Tom recorded Duolingo's entry and the first cut had it wrong: there the CARD grows to fill the screen; the light is tight around its edge and grows with it. Frames read off the recording: breathe up ~8% with an edge glow (~170ms) → the card expands to the whole screen while the page fades (~100ms) → a dark hold (~150ms) → the exercise fades in (~300ms). `enterWith()` is rebuilt on that: a cover the exact size and corner radius of the tapped tile, in the tile's surface color, breathes to 1.06 with a tight gold edge, then its box animates to the full viewport with the glow spreading (160ms), the page and any open sheet fade to 12%, the next screen paints under the cover at 380ms, the cover fades over 300ms. Same three doors (Home tile, Practice option, Learn row). Measured at 375×812: cover 327→375 wide and 135→812 tall between 170 and 420ms; runner on screen at 420ms; cover gone by 900ms.

## v306 (2026-09-22) — STAGED "enter-bloom": the light carries you into a session
- Tom: entering a lesson needs a transition; the Home tile should light up from behind and the light expand quickly, like the splash's daybreak. `enterWith(fromEl, go)` (ui.js): the tapped thing gets a gold rim, a radial light grows from its center to the farthest corner (380ms), Home dims to 35%, the next screen paints under the light at 300ms, the light clears over 260ms. ONE mechanic, three doors: the Home action tile, a Practice option (the sheet closes under the light), a Learn row (option A's start). Reduced motion: no light, straight in. Measured: light at scale 3 by 160ms, the runner on screen by 320ms, the layer gone by 760ms.

## v305 (2026-09-22) — staged: the chapter door's numeral in the title face; grey subtitle
- Tom's pick from the mock: the 1 in Plus Jakarta Sans 800 at the word's size, keeping the logo's blue (the italic serif retires on this door); the subtitle in the whisper's grey (`--text-dim`).

## v304 (2026-09-22) — staged: the chapter door, Tom's alignment pass
- "Chapter 1" left-justified with the title (both at 18px from the edge); the numeral a quarter larger again (1.68em, 56px tall beside a 32px cap); a full line of air (36px) between the title and the subtitle. Verified at 375×812.

## v303 (2026-09-21) — staged: the fresh-learner reset forgets the chapter doors
- Tom: the door wasn't showing after "Start over as a fresh learner". The reset cleared what was learned but not `state.chapterDoors`, so the door counted as seen. Now cleared with the rest. Verified: door seen → reset → Home's next lesson → the door shows.

## v302 (2026-09-21) — staged: the chapter door's numeral, one-line title, air under it
- Tom: the 1 as tall as the C; the title on one line; more space before the next line. The italic numeral is 1.34em (Playfair's figures sit short of its capitals); the title is 27px on one line at 375px (24px under 360px) with 18px under it. Verified at 375×812: one line, fits with margin, numeral 45px tall beside a 32px cap height.

## v301 (2026-09-21) — staged (chapter-flow): the chapter door, round two
- Tom's calls from the mock: "Chapter 1" (numeral) in the logo faces with "13 SESSIONS" whispered to its right on the same line; the chapter's name as the TITLE (30px, 800, balanced wrap so no word sits alone: "The words that / get you by"); no gold; Begin in the bottom bar like every exercise. The scene-voice line stays. Verified at 375×812.

## v300 (2026-09-21) — staged (chapter-flow): THE CHAPTER DOOR
- Tom's design from the mock: "Chapter one" in the logo faces over the photo (not the title), the label "13 SESSIONS", the chapter's name as the title line, the one line in the scene voice, Begin. Two lines only ("a third needs a fourth"). Shown the first time a learner starts ANY lesson of a chapter, from Home or Learn, before the lesson's primer; once per chapter (`state.chapterDoors`, synced with state); tapping a chapter heading on the Learn tab reopens it with "Back to the list". Rides the chapter-flow switch. Photos are stand-ins from the pack (market, café, hero) until chapter photos are chosen. Chapters 2-4 show their door with no line until the lines are written.
- Verified at 375×812: the door before First words · Part 1, Begin goes into the lesson, no door on the second lesson, chapter 2's own door, the heading reopens and returns to Learn.

## v299 (2026-09-21) — staged (chapter-flow): chapter 1 is "The words that get you by"
- Tom's title and line: **The words that get you by** · "Simple words that maximize every day of your trip." Both live in the flow data (`chapters`, `blurbs`); the line renders under the chapter heading on the Learn tab (it wraps; the lesson-row line was the one that truncated and stays retired). Chapters 2-4 have no line yet.
- The chapter DOOR (Tom: Home-path learners never see the heading) is mocked, not built: dev/chapter-door-options.html, three versions on the scene door's frame.

## v298 (2026-09-21) — staged (learn-peek): option A, one tap starts, the right arrow opens
- Tom chose option A from the four-way mock (dev/learn-row-options.html): he wants one tap to start a lesson. The row starts the lesson from anywhere on its body; the arrow on the right sits in its own 52px zone behind a hairline, points down, and toggles the drawer (up when open). The drawer is just the word list now: no Start button, since the row is the start. One drawer at a time. Replaces v297's tap-to-open. Verified at 375×812: the arrow zone is tappable and only opens; a tap on the row body starts "First words · Part 2"; quitting lands on Learn.

## v297 (2026-09-21) — STAGED "learn-peek": tap a lesson to see what's inside; "Part 1"; quit returns to Learn
- Tom: a lesson's title shouldn't have to say everything; the Learn tab should let you open a lesson and see what it holds. With the switch on, tapping a Learn row opens a DRAWER under it (one at a time, caret turns down): every word with its meaning (rooms list each frame, then its fillers) and a Start button ("Practice again" on a finished lesson, which then goes through the return door). Tapping the row again closes it. The row stays in sight under the top bar when the drawer opens. With the switch off a tap starts the lesson, as shipped.
- Parts read "First words · Part 1" (was "· 1"), for authored parts and for the automatic halves in every chapter. No dash (the no-em-dash rule); the middle dot stays the label separator.
- Quitting a lesson started from the Learn drawer returns to Learn; one started from Home returns to Home (`window._lessonFrom`). The return door already exited to Learn. Finishing a lesson still ends on the session end and Home.
- Verified at 375×812: drawer contents for a word session and a room, one drawer at a time, Start tappable, both quit paths.
- Code's copy for the ledger: "Start" / "Practice again".

## v296 (2026-09-21) — staged: one case per session, no exceptions
- Tom spotted "the bathroom" as the only lowercase choice in Bathroom words. Code had left that mix as deliberate (el baño said, the door words printed); to a player it read as an error. Rule tightened in the flow data: whole turns and signs capitalized, vocabulary lowercase, ONE case per session, majority wins where the kinds meet. Bathroom words: El baño / The bathroom. Every chapter-1 session now audits clean in both languages.

## v295 (2026-09-20) — staged (chapter-flow): one case per session; twin meanings can't be marked wrong
- Found in the casing audit: Aseos and Servicios both read "Restrooms (sign)", so a correct match could be scored a miss depending on which identical card was tapped. Aseos now reads "Toilets (sign)" (its context EN returns to chat's "The toilets? To the right."); and `renderPairs` treats two meaning cards that READ the same as the same answer (the cards swap their pairing so the reunion still lines up). No other duplicate meanings in chapter 1.
- Tom: why are "Ayuda" and "Help" the only capitalized choices in Help words? Code's entry error: chat's list was all lowercase; words that already existed in the pack as standalone phrases kept their capitals. Rule now in the flow data: sessions of whole turns (First words, Words you'll hear) and signs as printed are capitalized; vocabulary sessions are lowercase in both languages. Fixed: ayuda / help · ¿cuánto? / how much? · para llevar · ¿qué le pongo? · que aproveche · sin gluten / gluten-free. Bathroom words mixes on purpose (el baño is said; Aseos, Servicios, Caballeros, Señoras are printed). Item ids are unchanged (the slug ignores case), so progress carries.

## v294 (2026-09-20) — staged (pairs-chain): the lap chip leaves the closing listening board
- Tom: "The lap: today's phrases, once each, fast." read as legacy. It described the old typed lap; on a chapter-1 word session the final pass is a listening board and needs no name. With the switch on the chip no longer rides that board (the final pass itself stays). The rooms never showed it. It stays where its words are still true: the typed lap from Sentences by place onward, and "Run the lap" on the return door.

## v293 (2026-09-20) — staged: big boards measure their own room; the chat ledger begins
- Tom at play: on the closing listening board the "8 stronger" line and the all-set line sat behind the Continue bar. v291 sized cards from a fixed budget that ignored the lap chip above the grid and a phone's top inset. The grid now MEASURES at render (its own top, the Continue bar + bottom inset, the all-set lines) and sets `--pc-h`; verified with the chip at 375×812: 58px cards, the all-set block ends 31px above the bar. All-set copy for boards over four pairs no longer says "the four sounds".
- PROCESS (Tom): the per-ship "For chat" block is retired; `docs/chat-ledger.md` collects draft copy, changed rulings, writing jobs and open questions, sent at milestones. CLAUDE.md's ship-report rule updated.

## v292 (2026-09-20) — staged (chapter-flow): Libre / Ocupado replace Salidas / Llegadas in Signs
- Tom's call after the audit question: the airport pair is posted with English in Spain, so it gave up its two seats to Libre ("¿El taxi? Libre.") and Ocupado ("¿El baño? Ocupado."), signs that are never translated. Salidas / Llegadas stay in chapter 3's Reading the airport. Contexts are Code's drafts to chat's rule. Signs you'll read: Salida, Entrada, Empujar, Tirar, Abierto, Cerrado, Libre, Ocupado.

## v291 (2026-09-20) — staged (pairs-chain): big boards fit one screen; eight-note tune from a tone lower; Continue in the bar
- Tom at play: the Signs board (8 pairs) scrolled and its Continue was clipped. Boards over six rows now size their cards to the screen (`.pairs-fit`, `--rows`: clamp 38-62px, 6px gaps): 59px cards for 8 rows and 46px for Street words' 10 at 375×812, nothing scrolls. The board's Continue moves from under the grid to the bottom bar (the rule every other exercise follows).
- The tune: eight notes, one per match, starting a whole tone LOWER (rates 0.891 → 2.0, the octave on the 8th); boards past eight hold the octave. Four-pair boards now start a tone lower too (Tom: all boards). Shipped behaviour unchanged with the switch off.
- Open with Tom: whether Salidas / Llegadas earn a seat among eight signs (airports and big stations in Spain post them with English); Code's suggestion is Libre / Ocupado, keeping the airport pair in chapter 3's Reading the airport.

## v290 (2026-09-20) — staged (chapter-flow): chapter-one cards carry no inherited notes; every word card shows its context
- Tom at play: the "¿Qué le pongo?" card showed no context sentence and a blue note that made no sense there ("Counter Spanish. Pongo again: literally 'what shall I put you'."). Two causes: (1) a word that already lives in the pack reuses that item, and its `note` / `anchor` were written for its OLD seat in chapter 3 (after "¿Le pongo algo más?", hence "again"); (2) the intro card only showed a context for phrases under three words. Now `_chapterFlowDeck()` drops inherited `note` and `anchor` (chapter one shows only what its own data says; chat may add notes to the flow data deliberately), and a word session's card always shows its context. Seven cards were carrying old notes or anchors (Dígame, Aquí tiene, ¿Qué le pongo?, Que aproveche, Tirar, Gracias, cien, Entrada); three were missing their context (¿Qué le pongo?, a la derecha, a la izquierda). All 88 now show a context and no stray note.

## v289 (2026-09-20) — staged: Paying words drops the heard-price closer
- Tom at play: the two "Tap the bill" beats after Paying words' listening board read as a random tack-on. Removed from the session (`priceCloser` off in the flow data; `_priceCloser()` stays for chapter 2, where numbers and paying words combine in a sentence). Paying words ends on its listening board again, 14 beats.

## v288 (2026-09-20) — staged (chapter-flow): wrong answers match the word's size
- Tom at play: Paying words offered "Excuse me, I think there's a mistake on the bill" beside "card". Cause: `mcOptions()` ranked "same topic, any length" above "same length", then sampled across every rung it had opened. With chapter-flow staged the ladder now runs in strict order, best rung first, never sampled across: same session + topic + size → same session + size → any session + topic + size → any session + size → (only then) topic, session, anything. Size has two classes: up to three words, or a sentence, so "card" sits beside "the check", never beside a sentence.
- Measured over 4,040 intro-card checks across chapter 1: zero sentences beside a word; 95% of wrong answers come from the session's own words. The shipped ladder is untouched with the switch off.

## v287 (2026-09-20) — staged: Numbers as two sessions, the price closer, Street words whole
- Tom took Code's recommendations from the chapter-1 audit. **Numbers · 1 (meet them):** the set card, five heard singles (a neighbor pair + three), the numeral board, five on the say keypad, two bills, three how-many rungs (17 beats). **Numbers · 2 (by ear):** no new words; runs ×2, rungs ×3, bills ×3, runs ×3, rungs ×3, runs ×3 as the lap (17 beats, eight runs, growing to four). Same thirteen item objects in both (`numbers: "meet" | "ear"` in the flow data); · 2 is `noDerivedDone` (done only by being played). With numbers-1 off, · 2 drops and the kit rule halves · 1 as before.
- **Paying words closes on two heard prices** (`priceCloser: 2` → `_priceCloser()`): the bills row, only numbers already met, only with numbers-1 on.
- **Street words is one ten-word session** (`noSplit`): directions, then places; ~4.7 min. Counter stays in halves; Bathroom words stays short.
- "euros" stays glue (Tom): it shows up, it is never taught.
- Chapter 1 now: 13 sessions, 88 words.

## v286 (2026-09-20) — chapter-flow (staged): Bathroom words; Signs as eight; lejos
- Tom: "el baño" beside taxi and metro reads wrong, and restaurants label the door many ways, so teach several. New session **Bathroom words** after Street words (its contexts use the directions): el baño (said, "¿El baño, por favor?") + Aseos, Servicios, Caballeros, Señoras (read). Signs you'll read is now the eight door and airport signs, one session, no split. Street words gains lejos as cerca's pair ("¿Cerca? No, lejos."), so its halves are directions | places. Code's content edits, flagged to chat.
- Chapter 1 audit (composed fresh, medians): 13 sessions, 88 words, ~43 min; sessions run 2.8-3.9 min; the five-word sessions sit under 3 min. Numbers: 13 numbers in 19 beats with 3 runs. Discussion with Tom open on a second numbers session.

## v285 (2026-09-20) — chapter-flow (staged): Signs split by theme; el baño said, Aseos read
- Tom at play: Caballeros and Señoras were cut across Signs · 1 / · 2 (halves by position). The pack may now name the cut (`splitAt`, read by `_splitKit`); Signs splits 6 / 5 by theme: · 1 the door signs (Salida, Entrada, Empujar, Tirar, Abierto, Cerrado), · 2 the restroom and airport signs (Aseos, Caballeros, Señoras, Salidas, Llegadas). No pair is cut in any chapter-1 session.
- Tom: "isn't baño used more?" Yes: "el baño" is what you SAY (and the Find room welds ¿Dónde está el baño?); "Aseos" is what the door READS. Street words now teaches el baño ("¿El baño? A la derecha."); Signs · 2 gains Aseos with chat's old street context ("¿Los aseos? A la derecha."). Code's content edits, flagged to chat; "los aseos" in Where's the loo (chapter 3) is a separate, later item.

## v284 (2026-09-20) — numbers-1 (staged): delete as a full key; the set card says its chips speak
- Tom: the delete glyph was too small. It is now a key with the digits' own tile chrome (106×64) and a 40×30 glyph. The set card gains one callout under its title, a small speaker + "Tap a number to hear it." (Code's copy, flagged to chat), instead of an icon on every chip; hidden when the session opens silent (the better-with-sound line shows there).

## v283 (2026-09-20) — numbers-1 (staged): a delete key on the run keypad
- Tom: a delete to the right of 0, looking like the iOS calculator's. `_numKeypad(kind, onTap, onDelete)`: the bottom-right corner becomes a glyph key (a left-pointing tag with an x, no tile chrome) on RUNS, where taps collect; it takes back the last digit, sits dim with nothing entered and after the answer; the last tap still submits. Not on the heard single (every wrong tap is rejected there, so nothing wrong is ever entered), the reverse keypad, or the bills. Verified: 2, 9, delete → "2 – –", then a clean run; tappable at 375×812. Flag for chat: their ruling kept the corners for Show it again / Continue; delete now holds the right one.

## v282 (2026-09-20) — numbers-1 (staged): bills on the bottom-third line; keypad clear of Continue
- Tom, from the gallery: the bills row sat far too low and the 0 key met the Continue bar. The bills now center on the 66.6% line (`.answers.atbill`); the keypad's bottom offset is 76px plus the home-indicator inset (62px and 8px gaps under 700px tall). Measured: 36px between the 0 key and Continue at 375×812, 22px at 375×667; bills center at 66.6%. Gallery (dev/numbers-gallery.html) refreshed.

## v281 (2026-09-20) — STAGED "numbers-1": numbers as an ear skill (the set card, the keypad, runs)
- Tom's strategy (9/19-20) + chat's rulings (docs/numbers-rulings.md). Chapter 1's two Numbers kits become ONE session (`numbers: true` in `CURRICULUM.flow`, each item carries `num`); with the switch off the kit rule still splits it into Numbers · 1 / · 2 as before.
- `composeNumbers()`: the set card (when any number is new) → heard singles ×3 (a neighbor pair + one) → the numeral-to-word board (7 pairs) → the reverse keypad ×3 → the bills ×2 → six of chat's "how many" contexts on the shipped rungs [tune] → runs as the lap ×3. 19 beats.
- `renderNumSet`: ten chips (numeral + word, tap to hear) + IN YOUR HAND (20 · 50 · 100) + "You will hear these far more than you say them."; opens silent → "Numbers are an ear skill. This one is better with sound on." Records exposure for the set; no card per number.
- `renderNumPad`: ONE keypad, dialer order, 64px keys, corners empty. "You hear · Tap the number" (multi-digit numbers take their digits in order: 20 = 2, 0) · "Say · six" with word keys (diez on the bottom key; a tapped key speaks) · "You hear · Tap the bill" as a row of five bill faces. Wrong tap = red 900ms then dim; the rep records a miss, never re-serves; the correct key washes green; the echo line resolves to "veinte → 20"; Continue in the footer.
- `renderNumRun`: three numbers (four once two runs clear), one neighbor pair + the rest; heard = spoken in succession with the play control; silent = ONE spot, ~450ms a word, 120ms between [tune], "Show it again" = supported rep (exposure, not an answer). Taps collect without per-tap feedback; the reveal shows words over digits and dims the missed position. Pace tightens ×0.88 per clean run (floor 300ms), eases ×1.2 on a miss (cap 700ms).
- Silent mode: heard singles run as flashed runs that still carry their number; the bills step aside; "I can't listen right now" swaps the session.
- The keypad anchors to the bottom of the answers zone (`.answers.atpad`), not the 63% line, so the keys stay 64px on short phones; on screens under 700px tall the ask lifts to 12%. Verified at 375×812 and 375×667: no overlap before the answer.
- Verified in the pane: set card, a heard single with one wrong tap, the reverse keypad, a bill, a heard run with a deliberate miss (position dimmed, pace eased), a flashed run (three words seen in order in one spot), the supported rep leaving streaks untouched, the silent door line.
- Known, for play: no backspace on the keypad (a slip is a miss); a two-line reveal can touch the keypad's top edge on a 667px screen; the pixel artifact from chat is still to come, so conformance waits.
- Not yet: Numbermachine (chapter 2), the chapter 3 forms.

## v280 (2026-09-19) — STAGED "pairs-chain": the listening board hands you the sound
- Tom at play: the first tile autoplayed but still had to be tapped before its meaning. Now (staged) the tile that plays is already selected, so the next tap is the meaning; after a match the next unmatched sound plays and selects itself (650ms, after the ding); after a miss the same sound stays selected without replaying. Tapping any other sound still takes that one instead. Verified: a four-pair board cleared by tapping meanings only; one miss kept the sound in hand.
- Numbers: strategy discussion open with Tom (no build).

## v279 (2026-09-19) — STAGED "chapter-flow": chapter 1 = the words, chapter 2 = the rooms, chapters render 1-4
- Tom's rulings (9/16-17) + chat's pass (docs/chapter-flow-chat-pass.md): chapter 0 is the base layer of words you say, hear, or read, each met in ONE two-to-four-word context; chunks and welds are the next chapter; then sentences by place; then conversations.
- DATA: `CURRICULUM.flow` holds the eleven word sessions (94 entries incl. profile-keyed allergen and diet words), the room order, the chapter titles, and the re-home map. An entry whose `es` matches an existing pack phrase REUSES that item (notes, variants, SRS history carry); `hear` / `read` / `emphasis` mark what each session's inside gets later.
- ENGINE: `_chapterFlowDeck()` (engine.js) arranges it when the switch is on: stage 0 = The words; stage 1 = Your first sentences (rooms in the order Asking 1, Finding 1, Finding 2, Asking 2; the generated allergy/dietary lessons sit after them until The asks carries "Tengo alergia a"); stage 2 = Sentences by place (today's chapters 1 + 2, in order); stage 3 = Conversations. A word that a later lesson also carries is ONE item object (one id, one history; counted once in ALL_ITEMS). Old-kit phrases that are not words re-home (¿Habla inglés? and the two polite greetings to I only speak a little; the two number phrases to Euros & paying cash; the emergencies to If something's wrong; Pase, pase and ¿Está todo bien? to What locals say to you). Nothing is lost.
- FLOOR (chat's ruling): first sentences stay on tiles, lap included; cold enters with Sentences by place, lap first; conversations run the full ladder. Reviews, scenes and circuits keep the full ladder.
- LEARN TAB: kickers read CHAPTER 1-4 with the new titles when the flow is on; word sessions count "words".
- Kit split rule (ruling 4) applies: Counter, Street and Signs run as halves (Table too when the profile adds words), so chapter 1 is 14-15 sessions.
- Verified: staging off = the shipped v278 deck exactly; staging on = all word contexts buildable by the four rungs, no duplicate ids, no lost phrases; Paying words plays cards, words board, rotating rungs, listening lap.
- Code's two content edits, flagged to chat: "dentro / fuera" split into two items (dentro: "¿Dentro o fuera?"; fuera: "Fuera, por favor.") so the word under test is not answered inside its own sentence; four allergen words chat's table did not list (cacahuetes, huevo, pescado, soja) written to chat's "Sin ___, por favor." pattern.
- NOT in this increment: The asks (chunk session + its two rungs), the HEAR and READ emphases, primers and beats for the new sessions, retiring the generated allergy/dietary lessons, the order inside Sentences by place.

## v278 (2026-09-13) — THE BEGINNING OF THE JOURNEY SHIPS (journey-1 out of staging)
- Tom's word after playing v277: "ship the journey". `journey-1` leaves the STAGED map, so every learner gets: four room lessons (Asking for things · 1/· 2, Finding out · 1/· 2) replacing seven single-machine lessons; kits over 8 phrases split into halves; chapter one with no cold typing anywhere and flat difficulty within a lesson; the kit half as cards → words board → rungs rotating across four forms (finish / listen-and-build / listen-and-fill / build) → the listening board as the lap, no close; the anchored rung layout (16% / 63% / 47-53% / 73%); plain directions; Continue as the bottom bar on every correct-answer resolution.
- Replay gap closed while shipping: a redone chapter-one lesson (no new phrases) swapped cold types for scaffolded forms and uses the floored close, so ruling 6 holds on replays too.
- Existing learners: phrases keep their history (item identity is the phrase), but lesson-completion marks were keyed by the old lesson ids, so the new lessons show as not done. Acceptable at today's user count; noted.
- Still staged: gloss-tap, review-door. Test-mode skip buttons stay dev-only (staging on).
- Open for chat: grey ghost slots for used tiles; whether "The weld / The stretch" survive inside rooms; the response exercise; the voice pass on 28 contexts + 12 glue glosses.

## v277 (2026-09-13) — journey-1 staged: listening rungs drop the reveal's small play row; "Listen and fill in the blank"
- The listen-and-fill and listen-and-build rungs set `noAudioRow`: the reveal no longer adds the small speaker + "Tap to hear it again" (it clipped into the lines/choices under the anchored layout); the main play button above is the replay. The phrase still speaks on resolve.
- Direction fixed: "Listen and fill in the blank".

## v276 (2026-09-13) — journey-1 staged: the anchored layout (Duolingo-measured spacing), plain directions, Continue at the bottom
- Tom's ruling from play (9/13), built from a mock he confirmed (dev/mock-bottom-third.html; measurements off two Duolingo screens): on the chapter-one kit rungs the exercise portion starts 16% down the screen; fill-in-the-blank centers its middle choice at 63%; build assembles on two faint baselines at 47%/53% (row one rests on line one, a long sentence continues on line two) with the tile bank centered at 73%.
- Mechanism: `_anchor(body)` stamps `#qbody.anchored` with `--qtop` (the body's own offset); styles.css positions `.top`, `.answers.at63/.at73`, `.lines`, `.build-answer` as viewport percentages minus that offset. Fused words keep the 38px row so the sentence stays on its line.
- Directions are plain sentences: "Fill in the blank" / "Listen and fill the blank" / "Build the sentence" / "Listen and build the sentence". No "Say"/"Ask" role label and no "The weld" brand line on kit rungs (rooms and scenes unchanged).
- The resolution's Continue moves to the bottom footer on every exercise when journey-1 is staged; on anchored bodies the reveal grows under the stage. The plain build rung sets `noEn` (its English is already the cue).
- Verified at 375×812: prompt 16.0%, middle choice 63.0%, lines 47.0/53.3%, bank 73.0%, fused sentence bottom at 46% (on line one), Continue footer at 90%.
- Open for chat: grey ghost slots for used tiles (Duolingo) vs hidden-but-spaced; whether "The weld / The stretch" survive inside rooms.

## v275 (2026-09-12) — journey-1 staged: listening beats autoplay + escape + labels; 7-step pairs tune; dev skip buttons
- Listen-and-build and listen-and-fill now autoplay on entry (350ms) and carry the "I can't listen right now" escape; the escape keeps the beat's type and re-renders it as the English-asked form (listenEscape `{keep:true}`).
- Labels: "Listen and build the sentence" / "Listen and fill the blank" (was "You hear").
- Pairs tune: whole tones per match up to the octave on the 7th (`2^(n/6)`); 4-tile boards sound exactly as before.
- Test mode (staging on): caret buttons in the runner's progress row hop back/forward through the composed session without playing it; sound cancels on a hop. Not rendered when staging is off.
- Verified at 375px: labels, autoplay (speak called with the context sentence), escape → "Ask / Good morning, how are you?" with no play row, dev buttons tappable (the harness bar had covered them in the pane; not in the app).

## v274 (2026-09-12) — journey-1 staged: context span fix + listen-and-fill
- Bug: `renderContextChoice` sliced the context sentence with an index from `norm()` (which drops accents and ¿), so 21 finish-the-sentence beats showed a stray letter ("por favor r", "de nada a"). New `_findSpan()` locates the phrase in the RAW sentence (accent/case-insensitive) and returns raw indices; the filled slot shows the sentence's own spelling. All 89 contexts checked: 84 rebuild exactly, 5 later-stage items whose context doesn't contain the phrase literally ("el andén" in "al andén") correctly fall out of the form.
- Rotation form 3 is now LISTEN AND FILL (hear the context sentence, see it with the blank, choose the missing word; "You hear" + play row). The bare "You read" is gone from chapter one (Tom: every opener fit "___, señor"). Sound-off backup for both listen forms = the English-asked finish-the-sentence.
- Verified in the pane: First words · 1 = 7 presents · words board · rungs rotating (finish / listen-build / listen-fill / build …) · listening board as the lap · no close.
- Idea for chat: a RESPONSE exercise (someone says X, pick the reply) once reply pairs exist in chapter one.


## v398 (2026-10-02) — the jump at the end of the launch fade; the flame back to its approved strength
- **Measured first (recording 16-06, v397):** the jump is one frame, on the exact frame the 1.4s fade ends (same in all four 10/2 recordings; absent in the 9/29 twilight tests). Per element: dials +3 device px, tile +3, presence +2, trip text -1; the Review row, header bar, tab bar and photo do not move. The ones that stay are always on a layer of their own (backdrop blur, sticky, fixed); the ones that jump hold a layer only for the fade.
- **Fix:** `.home .trip/.scores/.hero-tile/.whisper/.presence` (+ empty-hero, home-diverge) carry `will-change: transform, opacity`, so they keep their layer like the Review row. NOT verified in motion here (the preview pane does not animate); needs Tom's recording. v397's "no rise" rule stays (it was real, but not the jump Tom sees).
- **Flame:** Home's flame returned to the v389 values Tom approved on 9/29 (scale 1.035, 5px/-4px, brightness 1.09, flicker .94). The 10/2 doubling measured as a full-screen swing (corner 35.5 to 43.9, far side 23.6 to 28.7) and read as the background moving.
- **Test Lab:** "The light on Home" → Hold the light still (this visit only), to tell the flame apart from anything else that moves.

## v399 (2026-10-03) — the tile's vibration; the no-ring compare switch
- **Tom's recording 10-03 09-28:** the dials hold still through the whole launch (the v398 layer fix works). The tile holds still until the pulse begins (6.1s), then steps between two places 1pt apart every few frames: its glow grows and shrinks, so the box it is drawn in changes size every frame, and now that the tile sits on its own layer that box is re-placed each time.
- **Fix:** an invisible fourth shadow at the glow's full reach (34px blur, 10px spread, alpha 0) in every pulse frame and in the resting shadow, so the drawn box never changes size. NOT verified in motion here; needs Tom's recording.
- **STAGED `tile-no-ring` (compare switch, off by default):** the pulse without the solid gold ring, glow only (`hero-pulse-soft`, `hero-pulse-first-soft`; body class `tile-no-ring` set when Home renders).

## v400 (2026-10-03) — STAGED `tile-gold-edge` (compare switch)
- The Review row's gold line (1.5px, accent-2 at 60% over the border color) drawn on the action tile's own edge as an outline (inset 1.5px, follows the corners), still; the glow breathes behind it with no ring. Second compare switch beside `tile-no-ring`; both off until Tom flips them.

## v401 (2026-10-03) — the gold edge as mock E1
- `tile-gold-edge` redrawn: a `::after` layer over the tile's surface (1.5px, the Review row's mix, radius inherited, z 2) instead of an outline, whose top side did not show on Tom's phone. Mock: dev/tile-edge-options.html (E1 picked). Two compare switches stay: the glow alone (`tile-no-ring`) and the gold edge.

## v402 (2026-10-03) — one voice on Home; the tile switches retired
- Review button: the urgent dress is off for good (`urgent` forced false in practiceButton; thresholds kept); badge "N due" from 3 due. Tom's ruling after the double flash (tile on review + button glowing). Ledger entry for chat; decisions.md line.
- `tile-no-ring` and `tile-gold-edge` retired (Tom kept the ring); STAGED_OPT_IN empty again. dev/tile-edge-options.html stays as the record.

## v403 (2026-10-03) — chapter-1 adds, sign plates and ear sessions SHIPPED
- STAGED map empty on Tom's word. Live for everyone: Days you'll read (chapter 1's fourteenth session, after Signs, 7 words, the three timetable stories, the week in order); zumo and té in Counter words · 1; the read sessions as plates (door plate dark, enamel light; read the sign then act, which sign, the sign wall); ear sessions (Best with sound / Saved for sound on the tile and the Learn row, the escape's way back next new day, hear sessions listen first, read sessions read only).
- Verified with staging off: 14 chapter-1 sessions in order, Days present (7 items), zumo/té present, platesOn true for Signs and Days, isEarLesson true for Words you'll hear. Test Lab reads "Nothing staged right now."

## v404 (2026-10-03) — the hear-first card shows its words when the line ends; word vs phrase by content words
- Tom's recording 9/30 (Words you'll hear): the card sat blank for two seconds and read as a loading bug. It was the hear-first beat on a fixed 1.9s clock. Now `speak()` takes `opts.onend`; the card's words return 220ms after the line ends (1.9s stays as the cap if the voice never reports).
- NEW WORD vs NEW PHRASE (Tom 10/3): a card is a word only when both languages have one content word (articles el/la/los/las/un/una/the/a/an do not count): la cuenta / the bill is a word; ¿Algo más? / Anything else?, Un momento / One moment, por favor / please, Dígame / Go ahead are phrases.

## v405 (2026-10-03) — the chapter door's font flash
- Source Serif 4 (door only) was fetched on first use, so the door could draw a frame in Georgia and swap (Tom 10/3, no fixed scenario: it depends on whether the font was still in memory). Now preloaded in index.html (both weights, plus Playfair) and warmed with document.fonts.load during the splash, which waits for them (1.5s cap). Verified: all five faces report loaded before the splash lifts.

## v406 (2026-10-04) — STAGED `ch1-three-words` (chat's 10/03 answers)
- ¿Qué tal? (hear) takes Pase's seat in Words you'll hear; Muy bien takes Adiós's seat and No entiendo joins as the eighth (before ¿Inglés?) in First words · Part 2; each carries chat's one-line note on the card (hidden with the words during the listen-first beat). New item field `until:` (the seat an item gives up when a staged swap is on) beside `staged:`. Verified both ways: switch off = today's lists; on = the swaps, 14 sessions either way. Pack audit: 0 hard errors.

## v407 (2026-10-04) — STAGED compare `hear-no-wait`
- Tom's recording 10/4 (v406): the hear-first wait now measures 1.0s (Dígame: card 1.2s, words 2.2s) and 1.3s (Aquí tiene), down from 2.0s, and still reads as loading. It is the 9/26 listen-first beat, not a load. Compare switch (off by default): the words show at once while the line plays.

## v408 (2026-10-04) — the listen-first wait retired
- Tom's ruling: an introduction is never a test. The hear card shows its words at once; the line still plays on arrival. `hear-first` code, style and the `hear-no-wait` compare switch removed; `speak()` keeps `opts.onend` (unused for now). decisions.md, ear-sessions.md and the ledger updated.

## v409 (2026-10-04) — STAGED `asks-1`: The asks · Part 1
- Chapter 2 opens with it (before the rooms) when the switch is on. Data: `flow.asks` in curriculum.js (four asks: es with the slot "___", gloss, contextEs/En, two situations each). Deck: `_chapterFlowDeck` prepends asks to stage 1 (`asks: true, wordsSession: true`). Composer: `composeAsks` (cards → board → ask_which ×4 → build ×4 → ask_which ×4 → listening board; no ask twice in a row across a seam). New rung `renderAskWhich` ("Which one do you say?", anchored, the session's asks as answers; reveal = meaning + word glosses via resNote). `speak()` reads the slot as silence. An ask card's wrong option is a sibling ask.
- Verified in the preview (staging on): card, which-one + reveal, build + reveal, both boards render; ids unique; switch off = chapter 2 unchanged. Motion and sound not judged here (pane limits); Tom's play is the test.

## v410 (2026-10-05) — Test Lab: the arrival without the flood ("calm")
- Tom's recording 10/5: the "white flash" is the splash's eclipse (the lantern's light floods the screen cream, 3.4-4.0s in the recording) between the dark lighthouse and the dark twilight Home. Before it: ~0.4s of black from iOS itself (no launch image), then the lighthouse rises.
- Test Lab replay button "No flash: the lighthouse hands straight to Home": `#splash.calm` hides the flood and daybreak, the lighthouse holds, the splash dissolves over 700ms as twilight rises; hold shortened 2600 → 1700ms. Shipped launch untouched.

## v411 (2026-10-05) — the grey flash before the lighthouse
- Tom's recording 10/5, frame by frame (1.30-1.95s): iOS's black launch, then TWO frames of grey (about 1.73-1.77s), then the splash. A light page showing through for two frames before the splash's dark ground paints. Three things could put a light color there before our stylesheet: the web view's first paint, the theme-color meta (cream), the manifest's background_color (cream). All three now carry the splash's ground #030408: an inline `html { background }` in the head, the meta's initial value (applyTheme still syncs it at runtime), and the manifest (iOS reads the manifest when the icon is added, so that part may need a re-add). Not verifiable off-device.

## v412 (2026-10-05) — launch images
- Tom's recording 10-26: launch 1 clean; launch 2 (a relaunch seconds later) shows two flat neutral-grey frames (6,6,6 then 51,51,51) before the splash; the 09-57 recording had four (3, 20, 44, 72). A white or near-white layer fading in until our first paint cuts it off: nothing in the page can paint earlier than its own first paint, so v411's in-page changes could only shorten it.
- Added `launch/` (12 flat #030408 stills, 484K total, one per iPhone size) and `apple-touch-startup-image` links. With the manifest's dark background_color (v411), both are read by iOS when the icon is ADDED, so they take effect only after Tom removes and re-adds the icon. Not in the service worker's asset list (install-time only).

## v413 (2026-10-05) — the first frame waits for nothing
- Tom's recording 10-39 (after the re-add): the launch image works (the screen holds at 2,4,6 instead of pure black), but two to three grey frames still ramp in (10, 29, 57) before the splash. Cause found: fonts.css and styles.css sat in the head and BLOCKED the first paint, and the service worker answers every file network-first (a revalidation round trip), so the web view stayed blank white for that round trip while iOS faded the launch image out over it. The length varied with the network, hence "sometimes".
- index.html: an inline critical style (html and #splash at #030408, everything else hidden) is all the first paint needs; the stylesheets are preloaded, then attached after the first frame by a small loader at the end of the body, which then adds the 27 scripts in their old order (async=false) once both sheets have loaded (8s safety). Nothing boots unstyled.
- Verified in the preview with the service worker cleared: v413 boots, both sheets attached, 27 scripts ran, app rendered. The launch itself can only be judged on the phone.

## v414 (2026-10-05) — the correction card solid on the dark theme
- `.corr-sheet` background #232118 on dark (was the 72% see-through card color; the answers showed through the phrase, Tom's screenshot). Light theme was already solid. Only the correction card; other sheets untouched.

## v415 (2026-10-05) — asks-1 (still STAGED): B2 situations and the hint scheme
- Situations are [place, want] pairs; the place rides the direction row in gold (`.direction .at`); the want is the line. Eight rewritten (Code's drafts, on the ledger).
- Hints (mock dev/hint-scheme.html): `_hairlineWords` (after a correct Which one, the chosen answer's words wear hairlines; tap = solid `.hint-pop` with the English, line turns gold) and `_attachHint` (Build the sentence: HINT button in the direction row toggles the cue between plain and piece-over-Spanish; `q.peeked` recorded, no cost). The equals-sign `resNote` is gone. Item data: `words` (ask glosses), `hint` (context pieces), `sits` pairs.
- Verified in the preview: B2 row, hairlines + bubble, Hint on/off, clean reveals. Not yet applied to chapter 1's exercises.

## v416-v417 (2026-10-05) — the Stronger whisper never meets the top line
- v416: `.stick` top 52 → 43px (tucked under the ring). v417: a guarantee instead of a nudge: `_anchor` measures the whisper's bottom and sets `--top-min`; the anchored top is `max(16dvh, --top-min)`. The 16% anchor is a share of the screen and the whisper hangs a fixed distance under the ring, so short phones and tall notches brought them together; the dev back/forward buttons play no part (the whisper is pinned to the right edge, not to the ring). Checked at 852 tall (clear 60px, unchanged) and 480 tall (held at 8px).
- asks-1 (staged): "me" is glossed "me", not "to me": the plain English word in that seat, no grammar-book padding.

## v418 (2026-10-06) — STAGED `sounds-1`: Sounds you'll say
- Chapter 1's third session (after First words · Part 2) when the switch is on; 15 chapter-1 sessions then. Data: `w-sounds` in flow.words (`sounds`, `speaking`, `noSplit`, `noDerivedDone`; items = nine key sounds with es/gold/en/rule/more/say/wrong/part/decoy). Engine: sounds items pass through untouched, never indexed into ALL_ITEMS (never reviewed); `isSpeakLesson`. Pill "Best said out loud" on the Home tile and the Learn row (ear-pill styling); Learn count "9 sounds"; drawer label "The sounds".
- Runner: `composeSounds` → `key_sound` ×9 (renderKeySound: card shape, gold letters, whisper, rule, carriers, slow audio, two-choice confirm, Back) → `sound_wall` ×2 (renderSoundWall: word on top, key parts and decoys in a 2-column grid in flow, found/shake, "Every sound, found.") → `say_it` ×9 (renderSayIt: count, word, say line, speaker + mic via Web Speech when present, Again / Said it) → `sounds_end`. Verified in the preview at phone width: seat, flow, card, wall (decoy shakes, right tile found), say it with mic, ending at 100%.

## v419 (2026-10-06) — the sounds drawer previews the sound
- The Learn drawer for Sounds you'll say lists each carrier with its key letters in gold and its say line on the right (GRA-thyas), not the translation (Tom 10/6).

## v420 (2026-10-06) — Sounds you'll say after Tom's first play
- Card: the whisper sits 8px under the word (the word card's gap); every sound shows TWO other carriers, each with a hairline: a tap says the word and opens a solid bubble with its meaning (more: [word, gold, meaning]). The qu card no longer mentions gu (it read as if guía were a k): "The qu is a plain k. The u is silent."; queso, aquí.
- The wall: the word on top is 24px like every other exercise's word (.prompt); the ending keeps the sub line's height, so the tiles no longer shift up.
- Say it: a matched recognition reads "That's it. We heard gracias."; a miss reads "We heard X. Try it once more, or move on."
- Not reproduced: the clipping Tom sees on the Tap the pronunciation buttons when the speaker plays (the 13-42 recording, frame by frame, shows the buttons intact at the autoplay and at the tap). Awaiting a screenshot of the moment.

## v421 (2026-10-06) — the speaking escape; the torn buttons
- Say it: "I can't speak right now" under the buttons → "This one is built for your voice." / "Listen for now, or come back when you can speak. It will be waiting on Home." → Keep going, just listening (run.speakOff: no mic, "Just listen for now", the button reads Next) or Come back when I can speak (parked exactly like an ear session: state.parkedEar; the tile and the Learn row read SAVED FOR SPEAKING; it comes back first next new day). A mic match now dings and buzzes like a right answer.
- The card's two answer buttons sit on their own layer (`.opts { transform: translateZ(0) }`): in Tom's 13-42 recording their bottom edge tore for the length of the speaker's bars animation. Not verifiable here; the recording is the evidence.

## v422 (2026-10-06) — Say it: the wall's header, the mic shows it hears you
- Header: "SAY IT" then "2 OF 9 SAID" beneath (the wall's format), replacing "SAY IT · 3 OF 9" over "SAY IT OUT LOUD".
- The mic: listening = a slow breathing ring (mic-listen); the phone's soundstart/speechstart events switch it to a quick bigger pulse with "Hearing you…" (mic-hear); soundend/speechend settle it; onend clears both. Reduced motion: a still ring.

## v423 (2026-10-06) — the mic follows your voice; a match feels like a right answer
- Level meter: on the mic tap a second mic stream (getUserMedia) feeds an analyser; each frame the ring's shadow and scale follow the voice level (set from JS; the phone's sound-start/end events drive a quick pulse when a second stream is refused). Tracks and the audio context stop with recognition.
- A match: the ding and buzz, the word turns green with the sweep underline, the mic ring turns green, the kicker THAT'S IT with "You said jamón.", the button reads Next (Tom: "it should feel like you got it right, not just that you did it").

## v424 (2026-10-06) — "Keep going, just listening" swaps in Which one sounds different?
- The speaking escape's listening path no longer clicks through the remaining words: the rest of the run becomes `odd_one` rounds (renderOddOne: four plain words, three share the sound, tap the odd one; a tap says the word; the reveal line says why; wrong taps shake and count), one per remaining sound that has an `odd` entry (seven of nine: v and the vowels have none), then the ending. Data: `odd: [word, why]` on each sound.

## v425 (2026-10-06) — the sounds session's ending: nine tiles (mock E1)
- The ending card shows the nine carrier words in a 3x3 of tiles, gold letters kept, the say line small under each, instead of the bare letter groups. Kept as the one session with an ending card: the run's last screen is not a close, and the nine words are the recap (Tom 10/6).

## v426 (2026-10-06) — the escape sheets read at arm's length
- `.swapnote` (shared by the listening and speaking escapes): the line 15 → 21px, the body 13 → 16px with more air (Tom 10/6: hard to read, harder for older eyes).

## v427 (2026-10-06) — test mode: scrub the session from the bar; the IPA behind every say line
- Test mode (staging on): tap or drag the progress bar to land on any exercise; the bar and the index follow (Tom 10/6: no more clicking through ten to see the end).
- Every key sound carries `ipa`, the standard Castilian transcription the say line is derived from (ˈɡɾa.θjas, xaˈmon, ˈo.la, ˈka.ʝe, ˈba.ɲo, ˈbi.no, ˈkje.ɾo, ˈpe.ro, kaˈfe); the pack comment names the rules (distinción, yeísmo, b/v, tap vs trill). The app's es-ES voice remains the authority a learner hears.

## v428 (2026-10-06) — Which one sounds different? as mock D3; the sounds handoff
- renderOddOne rebuilt: direction, the line at the exercise size ("Three of these share a sound."), "Read them. Tap the one that does not belong.", the four ordinary choice tiles in the lower third (at63), no audio before the answer; the reveal says the odd one and plays it. Verified at phone width (tiles at the ordinary color, answers at 441px of 812).
- docs/handoff-sounds-1006.md (Desktop copy): the pronunciation check for chat (the nine with IPA, say lines, decoys, carriers, open questions) and the voice pass on every line.

## v429 (2026-10-06) — chat's sounds ruling applied
- Say lines and decoys to the say-line law's key; wall tiles are the sound alone (the gold is the letter, the tile is its sound; hola oh/hoh and café's whole-word pair excepted); gold on the letter only; perro's carriers cerrado and carretera (pero stays the odd one on the listening path); rule lines 1 and 9 rewritten; "You found every sound."; "You said all nine out loud."; the first card carries "Said the Spain way. The voice is the real thing." once (lesson.note, rendered on idx 0 only). Verified in the preview: first-card confirm GRAH-see-ahs / GRAH-thyahs, the note on card 1 only, round-one tiles oh hoh y j s h l n th ny, the ending line.

## v430 (2026-10-06) — Say it listens by itself; the green word gone
- After the word plays, the mic starts listening on its own once the phone has allowed it before (`state.micOk`, set the first time recognition starts); the first Say it screen still asks for one tap ("Tap the mic once to let the app listen."). The word no longer turns green with a sweep on a match (Tom: it sat oddly); the ring turns green, the ding plays. The win's copy is under review (dev/say-it-win-options.html).

## v431 (2026-10-06) — Say it: the green word back, the Again button gone
- A mic match turns the word green with the sweep again (Tom likes it). The Again button is gone: the speaker already replays; one full-width button (Said it, or Next on the listening path). The win's copy stays "You said X." until Tom picks a line.

## v432 (2026-10-07) — three catches from Tom's 10/6 play
- The wall's café tiles were the whole-word stress pair (kah-FEH / KAF-fay, chat's exception); on the wall they read as the odd ones out. Now the vowel's own sound, eh / ay (the gold is the letter, the tile is its sound); the stress pair stays on the card's confirm. Noted for chat.
- The bloom (Learn row → session): the clone's words faded with a 70ms delay, so they rode the 1.06 breath and shifted sideways for a few frames. They now let go at once (60ms, no delay).
- Which one sounds different?: the block is no longer centered by a transform; on a wrong tap the phone re-placed the whole block (all four tiles bobbed). It is placed by top alone now, its center still on the 63% line.

## v433 (2026-10-07) — the odd-one block really stops moving; the rule names its letter in gold
- Tom's recording 21-29: on a wrong tap the three lower text rows rose 1pt for about half a second, twice. The 63% centering is the `translate` property (`#qbody.anchored .answers { translate: 0 -50% }`), which v432's `transform: none` did not touch. `.odd-answers` now has `translate: none` as well, placed by top alone.
- Key Sound cards: the rule line names its letter in the word's gold (the c, j, h, ll, ñ, v, qu), Unicode-aware match; rr and the vowels' rules do not name a single letter and are unchanged. Chosen over quotes: one mark for the letter everywhere.

## v434 (2026-10-07) — compare switch: quotes around the letters and sounds in the rule lines
- STAGED_OPT_IN `sound-quotes`: the Key Sound rule lines with single quotes around every letter and sound ('c', 'th', 'ny'), authored as `ruleQ` per sound; the key letter keeps its gold inside the quotes. Off = the gold letter alone (v433). Verified both states for all nine.

## v435 (2026-10-07) — the rule lines in news style: gold letter, quoted sound
- The one look (Tom 10/7, after the style-guide check): the key letter in gold (the app's stand-in for italics, letters as letters), the sound in single quotes as spoken ('th', 'y', 'ny', 'b', 'k'). The quotes-everywhere compare switch retired; `ruleQ` removed.

## v436 (2026-10-07) — the other letters in a rule line take quotes
- Only the key letter is gold; every other letter a rule mentions sits in single quotes ("The 'g' before 'e' or 'i'", "The 'u' is silent", "One 'r'", "like 'l' or 'r'"). decisions.md line amended.

## v437 (2026-10-08) — Tom's 10/8 notes
- Test mode scrub: a gold thumb appears under the finger while scrubbing and the bar's touch zone is 40px tall (the hairline was hard to grab).
- Café's rule reads as a sound, not an exercise: "The vowels are short and clean: 'ah', 'eh', 'ee', 'oh', 'oo', never stretched into two. The mark on the é says this is the part you lean on." (Code's draft, replaces chat's line 9; on the ledger.)
- Say it: recognition accepts an interim match the moment it appears (interimResults, stop on match), instead of waiting ~2s for the phone to decide you stopped (recording 09-00: Listening 3-5s, result at 6s). The word no longer turns green; only the sweep. The "line shifting down" could not be seen frame by frame (the sweep grows from the left at the word's baseline); re-check with the green gone.

## v438 (2026-10-08) — café as a key-sound card; the sweep keeps its layer
- Café: key "é · á · í"; the rule states the key sound first, then the two examples: "The é is a short, clean 'eh', never 'ay', and the mark says this is the part you lean on. The 'á' in está and the 'í' in días work the same way." The é is gold in the rule (accented key letters now allowed).
- The green sweep under a said word carries will-change: transform: in Tom's recording the line settled a pixel lower exactly as its 420ms sweep ended (6.41s), the layer being dropped; it keeps the layer now.

## v439 (2026-10-08) — the level meter off: the audio route stuck on the earpiece
- Tom: during Say it the sound moved to the quieter speaker and stayed there after the mic closed. The second mic stream (getUserMedia for the level meter) is what changes iPhone's audio route; closing it did not restore the route. The meter is off (state.micMeter keeps the code for a future try); the ring follows the phone's sound-start/sound-end events (the quick pulse). Speech recognition alone remains.

## v440 (2026-10-08) — the mic check parked behind a switch
- Say it runs without the mic by default (the honor system: say it, Said it). The entire mic path is intact behind STAGED_OPT_IN `mic-check` (off until flipped in the Test Lab); decisions.md records why and where. Nothing deleted.

## v441 (2026-10-08) — the ceremony's return in one breath, and the dial hop
- Tom's recording 20-08: after Continue, Home refilled piece by piece (trip 1.0s, tile 1.3s, nav 1.75s, the logo only when the layer came down at 2.75s) and read as delayed loading; and the dial row dropped 2pt. Measured frame by frame: the drop is on the exact frame the "+1 today" whisper begins its reveal (9.07s), nothing else on the screen moves, and layout is identical before and after (checked in the browser). So it is the whisper's reveal getting a layer of its own for 300ms and the dial row redrawn around it, the same class of jump as the 10/2 Home rows. Cure: `.delta-whisper, .dial-delta { will-change: transform, opacity }`, the layer exists from the start.
- The return is now the twilight arrival's shape: everything (atmosphere, logo bar, trip, tile, Practice, nav, the whisper) fades in together over 1400ms, one second after Continue, no rise; the layer comes down after the fade. The topbar's visibility returns with the fade (`.topbar.cer-back`), not at the teardown.
- The ceremony panel after Sounds you'll say is blank (no words to count): five copy options mocked (dev/ceremony-sounds-options.html). Nothing built until Tom picks.

## v442 (2026-10-08) — the ledger after Sounds you'll say (option A, staged with `sounds-1`)
- Tom picked A: two rows in the ledger's own grammar. What arrived, in gold: "9 sounds met". What you did, in green: "9 said out loud" (every Said it / Next tapped with the voice on), or on the listening path "5 odd ones found". The four word facts are forced to zero for a sounds session; the rows are nonzero-only like the rest.

## v443 (2026-10-10) — the app icon on a dark ground
- Tom's pick after four mock rounds (dev/app-icon-options*.html): the dark theme's ground behind the lighthouse (untouched drawing, at the chapter door's proportion), the lantern's gold light centred between the lantern and the tile's middle, dark left at the edges (mock G3). Same icon.svg via the manifest; iOS copies the icon when the app is added, so remove and re-add to see it.

## v444 (2026-10-12) — the app icon: the candle in the corner, nothing behind the lantern
- Tom: G3's light behind the lighthouse washed the mark out. Round five (dev/app-icon-options-5.html): plain dark grounds and the app's own candle. Pick J1: the dark theme's ground, the lighthouse untouched, the corner light at the app's strength rising from the bottom-left, as on Home.

## v445 (2026-10-12) — the app icon: a silver outline on the lighthouse
- Tom: J1 still hard to see. Round six (dev/app-icon-options-6.html): outlines (silver, light blue, gold) or a lighter tower. Pick K2: a heavier silver line around the tower, base, gallery and lantern, the beams untouched. Icon only; the lighthouse drawing stays as it is everywhere else.

## v446 (2026-10-12) — the app icon: the outline in gold (K4), to compare with K2
- Tom trying K4 after K2: the same line in the lantern's gold, thin. Icon only.

## v447 (2026-10-12) — the app icon: the lighthouse at full size (L4)
- Tom trying the full tile (480 of 512) with K4's gold outline and the corner candle, after the sizes mock (dev/app-icon-options-7.html).

## v448 (2026-10-12) — the app icon settled: L2
- Tom's pick after the sizes: the lighthouse at 400 of 512 (the old cream icon's size), the gold outline, the corner candle, the dark theme's ground.

## v449 (2026-10-12) — the icon's address carries its version
- Tom re-added the app and still saw L4: Safari keeps icon.svg in its own cache when the address has not changed. The manifest now points at icon.svg?v=448, a new address on every icon change, so the add-to-home-screen fetch is fresh.

## v450 (2026-10-12) — the app icon: lit from behind, no outline (M3)
- Tom: the drawn outline made the icon not fit with other apps. Round eight (dev/app-icon-options-8.html): lifts without a line. Pick M3: a soft gold light hugging the lighthouse's shape from behind (a blurred silhouette), the way the splash tints the mark with its own light. Size 400, corner candle, dark ground. Icon address bumped to v=450.

## v451 (2026-10-12) — the app icon: the two blues swapped (M2)
- Tom: M3 too dark. Pick M2: a light blue tower with navy stripes, the same two colours as the drawing, the lighter one carrying the shape. No outline, no glow. Size 400, corner candle, dark ground. Icon address v=451.

## v452 (2026-10-12) — the app icon: M2's blues with a wide light behind (N3)
- Tom's pick from round nine (dev/app-icon-options-9.html): the swapped blues of M2 with M3's shape-hugging gold light made wider. Size 400, corner candle, dark ground. Icon address v=452.

## v453 (2026-10-16) — the app icon settled: P2
- Tom's pick after eleven rounds (dev/app-icon-options*.html): the dark theme's ground, the corner candle at the app's strength, the lighthouse at 400 of 512 with its two blues swapped (light blue tower, navy stripes), the beams and lantern pane in the dark theme's gold at full strength (the drawing's 82% beams read muted on dark). No outline, no glow behind. Icon only; the lighthouse drawing is untouched everywhere else. Icon address v=453.

## v454 (2026-10-16) — the app icon: the ground a step lighter (Q1)
- Tom: P2's ground too dark. Round twelve (dev/app-icon-options-12.html). Pick Q1: a dark navy ground (#0c1020), everything else as P2. Icon address v=454.

## v455 (2026-10-16) — the app icon SETTLED: P2
- Tom, after Q1: back to P2 (the dark theme's ground #05060d, the corner candle, the lighthouse at 400 with swapped blues, full-strength gold beams and pane). The icon rounds close here; the twelve mocks stay in dev/ as history. Icon address v=455.

## v456 (2026-10-17) — the result rows' drop after their fade
- Tom's recordings 10-45-03 / 10-45-48 (Which one do you say?): after the right answer, the meaning line and "Tap to hear it again" appear, then shift down. Measured: each row sits 1pt high during its 300ms fade and drops 2-3 device px on the frame the fade ends (the meaning first, the audio row 300ms later). The end-of-fade layer hand-back, as the Home rows on 10/2. Cure: `will-change: opacity` on `.res-grown .res-en / .res-audio / .res-note`, the layer from the start. Applies to every exercise's result block, which is why Tom saw it in several.

## v457 (2026-10-19) — the board: a matched tile shows it on its bottom edge
- Tom: the green line under the Spanish read oddly (under the last line only on two-line phrases). Mocks dev/pairs-correct-options.html and -2.html (eight ways; C and D on chapter 1's boards). Pick C: the matched Spanish or sound tile's bottom edge turns green, 3px, like a pressed key's edge; the meaning tile dims as before. One rule, every board (text, sound, numerals, reverse, the settled reveal). The sound tiles, which had no mark at all, now carry one.

## v458 (2026-10-19) — the board tile's press releases with the finger
- Tom's recording 15-17-13 ("an odd shake when selected, and when the right one is selected"), measured: the tapped tile sinks 2pt on the tap and STAYS sunk the whole time it is selected, then pops up on the exact frame the second tile is touched (the match). iPhone keeps :active on a tapped tile until the next touch. The press is now a class set on pointerdown and cleared on pointerup / pointercancel, so the tile rises when the finger lifts. The v457 edge moves nothing (measured: the words' position is identical with and without it).

## v459 (2026-10-19) — The asks · Part 1 live; Part 2 staged (asks-2)
- Part 1 shipped on Tom's word (the "asks-1" key leaves the STAGED map; the data's staged tags stay and read live).
- Part 2 (`asks-2`, Test Lab switch): Necesito, ¿Hay?, ¿Tiene?, ¿A qué hora?, Tengo alergia a; the Part 1 shape (five cards, the words board, Which one do you say? twice per ask, build the sentence, the listening board; 22 steps). Which one shows four answers at most (the ask plus three others). Contexts/hints/situations are Code's drafts, in the ledger for chat; abre flagged as not yet met.

## v460 (2026-10-19) — the board: both tiles of a matched pair wear the green edge
- Tom: the right column too. One rule now: `.pcard.matched` (and settled) carries the 3px green bottom edge; the meaning tile still dims.

## v461 (2026-10-19) — The asks · Part 2 amended: four, all askable
- Tom, on Code's recommendation: Tengo alergia a is a statement (moves to the rooms refit, intake-keyed); ¿A qué hora? waits for Numbermachine; ¿Puedo? (¿Puedo pagar con tarjeta?) takes the seat. Part 2 = Necesito, ¿Hay?, ¿Tiene?, ¿Puedo?. Chapter 2 stays "eight ways to ask". Ledger carries the ruling change and the ¿Puedo? reply-set draft for chat.

## v462 (2026-10-19) — Part 2's situations on the essence test
- Tom's dispositions on the first drafts: every situation now makes the frame unmistakable (need / exists at all / the person who stocks it / permission); ¿Tiene? context = ¿Tiene cambio?; "you used all of your data". Lines in the ledger.

## v463 (2026-10-19) — Learn tab: swipe a session left to reset it (STAGED `learn-reset-swipe`)
- Tom: a quick way to make a session never seen. Drag a Learn row left: a red Reset action appears behind it; tap it and the lesson mark goes, every one of its words returns to zero exposures (machine rooms included), a parked ear/speak mark clears, and the list re-renders with the row as new. The drag swallows the row's own tap; a tap anywhere else closes an open row. Staged: Test Lab users only. Verified in the browser (slide, geometry flush with the list, the reset, the re-render).

## v464 (2026-10-19) — Learn tab: the empty strength ring is visible
- Tom: Words you'll hear had no mark on its row. A started, unfinished session draws the strength ring at zero and its track was `--bg-elevated`, invisible on the dark ground. The track is now `--solid-track` (the progress bar's colour) in both themes.

## v465 (2026-10-20) — the app icon: the corner candle strong and orange (R4)
- Tom wanted more of Home's bottom-left orange on the icon. Round thirteen (dev/app-icon-options-13.html). Pick R4: the candle at two thirds strength, orange carrying past the middle before the gold, reaching far. Everything else as P2. Icon address v=465.

## v466 (2026-10-20) — the app icon: the corner candle strong and quick to fade (S1)
- Tom, after R4: stronger at the corner but dissipating quickly. Round fourteen (dev/app-icon-options-14.html). Pick S1: P2's reach, the corner at twice the strength, a steep falloff. Icon address v=466.

## v467 (2026-10-20) — the app icon: the light from behind the lantern (U5)
- Tom, via T2 (the source at the top edge): the source moved to the lantern itself, strong and quick to fade, gone before the base. Round sixteen (dev/app-icon-options-16.html). Icon address v=467.

## v468 (2026-10-20) — the app icon: U4 (the lantern's light with the longer reach)
- Tom trying U4 after U5: the same light from behind the lantern, reaching further (rx 460 ry 520, a .8). Icon address v=468.

## v469 (2026-10-20) — the app icon SETTLED on U5
- Tom, after U4: back to U5 (the light from behind the lantern, strong and quick to fade, gone before the base). The icon rounds close here (sixteen mocks in dev/app-icon-options*.html). Icon address v=469.

## v470 (2026-10-20) — Learn rows: the strength ring only once a session is done
- Tom, after v464: the empty ring on Words you'll hear still read as a missing graphic. A started, unfinished session now keeps the caret; the ring appears once the session is done.

## v471 (2026-10-20) — v470 withdrawn: the ring from the first play again
- Tom's "nevermind" arrived as v470 went out. The row shows the strength ring from the first play (visible empty track, v464); the caret only before any play.

## v472 (2026-10-20) — the reveal stays clear of the answers; the taxi situation
- Tom's screenshot (Which one, ¿Hay? on the street): the four-line situation plus RESTORED's note ran into the first tile. The reveal is now measured after it is placed: if the top reaches the answers the note goes first (the kicker already says it), and if it still does not fit the reveal drops under the answers. Verified at phone width: the note goes, the reveal sits 26px clear of the tiles.
- ¿Tiene?'s taxi line read as a "can you" request: now "You're paying with a fifty, and the driver may not carry change."

## v473 (2026-10-20) — the tappable hairline is gold before the tap (mock B)
- Tom: the grey line under a Which-one answer's word did not read as tappable. Every tappable hairline (`.hl`: the Which-one answer's glossed words, the Key sound card's example words) is now gold from the start, brighter and thicker when open. The Build-the-sentence hint lines (not tappable) stay grey. Mock dev/hairline-gold-options.html.

## v474 (2026-10-20) — the situation in review (STAGED `ask-review`) and a bank of six situations per ask
- Tom's direction: chapter 2 stays eight frames; the skill of reaching for the right ask is built in review. With the switch on, a due ask is served as "Which one do you say?" with a situation from its bank (the session used the first two; review starts on the third and rotates), the other answers drawn from the asks the learner has met, then its sentence (the asks' build step, now a shared helper). Six situations per ask in curriculum.js (Code's drafts, in the ledger for chat). Verified in the browser: rotation, the met pool, four answers.

## v475 (2026-10-21) — the words behind the tile (STAGED `tile-words`) and Practice straight in (STAGED `review-straight-in`)
- Tom's review of Practice (10/21): the Start card ("CIRCUIT: FADING PHRASES") and the End card ("END CIRCUIT · N REPS") go; the first exercise is the start, the ceremony is the end (the machines' circuit too). Home carries what the card said: the tile's kicker (REVIEW, NEXT SESSION) is a gold pill, the Hint button's part; a tap opens the hint's bubble with the words the tile would open on (the set a review would pick, or the session's words; sounds sessions show the say lines). The card still starts on a tap; a tap anywhere else closes the bubble. Mocks dev/review-drawer-options*.html (four rounds; Tom: the drawer belongs in the Learn tab, the bubble on Home). Verified in the browser.
- Next in this line: the review refit (every review rung in the chapter-1 / asks form: anchored layout, no-repeat reveal, "Build the sentence" for any sentence; "the weld" never shown to the learner).

## v476 (2026-10-22) — the pill toggles; two compare switches for where the due words live; the photo's brightness in the Test Lab
- The tile's pill closes its bubble on a second tap (the outside-tap closer ignored the pill itself).
- COMPARE (opt-in, off by default): `review-row-words` gives the Review row the Learn rows' chevron zone and a drawer under it with the words due; `sheet-words` lists the pick under Recommended in the Review sheet. Both to be judged against the tile's pill (v475).
- Test Lab: "The photo on Home: brightness", As shipped / 70 / 85 / 100 / 115 / 130%. Persists on the device (`sts_photo_bright` → `--atmo-bright`); as shipped is 55% on dark, 82% on light.

## v477 (2026-10-22) — the Review sheet's doors as Learn rows (STAGED `sheet-rows`); the outline toggle; the Review row keeps its arrow
- Tom: the Review button should not carry the chevron; the sheet's Recommended should. The sheet's three doors now take the Learn tab's row form (card, caret circle, title, line); Recommended wears the down caret, opening the words due under it, only when a review is picked. The v476 compare switches (review-row-words, sheet-words) are withdrawn.
- Test Lab: "Spain and the countdown over the photo": a slight dark outline (text shadow ring + a hair of stroke) for the brighter photo settings. Persists on the device.

## v478 (2026-10-22) — the outline toggle is W2
- Tom: the v477 outline leaked into the letters (the stroke sits half inside the glyph) and read heavy. Mock dev/trip-outline-options.html; pick W2: one soft 2px ring at half strength in the shadow, no stroke, both lines.

## v479 (2026-10-22) — the outline toggle is C3
- Tom trying C3 after W2: a light grey 1.5px ring at half strength, no stroke, both lines.

## v480 (2026-10-23) — the chips and the track over the lit photo (STAGED `photo-chips`, mock F1)
- Tom: at 100% brightness the streak, the language chip and the dials' unfilled track blended into the photo. Mocks dev/photo-chips-options.html and -2.html; pick F1: both chips as dark frosted glass (black at 28%, 12px blur, a 22% hairline), the track a light white at 22%. The outline toggle (C3) and the halo mock were set aside.

## v481 (2026-10-23) — the streak is a readout again (photo-chips: G2)
- Tom: the frosted streak read as a button. The language chip keeps F1's glass (it is a control); the streak drops the chip and wears a tight dark ring on the gold number and, by Tom's ask, the same ring on the flame (a drop shadow on the icon, since text shadows do not reach SVG). Mock dev/photo-chips-options-3.html.

## v482 (2026-10-23) — the splash's aura in the icon's orange (STAGED `splash-orange`, mock T2)
- Tom: more of the app's orange on the arrival. Mocks dev/splash-glow-options.html and -2.html; pick T2: the shipped aura's box, centre and soft stops with the gold swapped for the orange of the icon and the candle. On the launch and on the Test Lab's arrival replay.

## v483 (2026-10-23) — LIVE: the chips and the track over the photo; the splash's orange aura
- Tom's word: `photo-chips` and `splash-orange` leave the STAGED map (live for everyone). The photo's brightness (Test Lab percent) and the outline toggle stay lab settings until Tom names the number to lock in.

## v484 (2026-10-23) — LIVE: the photo at 100%, the outline on
- Tom's numbers: the Home photo at full brightness on dark (was 55%), Spain and the countdown with the C3 outline (a light grey ring in the shadow). The Test Lab's percent buttons and outline toggle retire; the device settings they wrote are ignored.

## v486 (2026-10-23) — Test Lab: the brightness, outline and arrival-replay rows leave
- The v484 note said the lab controls retired; the edit had not landed. Gone now, with the arrival replay buttons (Tom: the arrival is settled).

## v487 (2026-10-23) — Test Lab: "Hold the light still" leaves
- A diagnostic from 10/2 (to tell the flame's drift apart from the launch shift Tom was seeing); that investigation closed at v399. The row goes; the CSS hook stays harmless.

## v488 (2026-10-23) — SHIPPED: Sounds you'll say, the three chapter-1 words, The asks · Part 2, Practice straight in, the tile's pill
- Five switches leave the STAGED map on Tom's word: `sounds-1`, `ch1-three-words`, `asks-2`, `review-straight-in`, `tile-words`. Chapter 1 is fifteen sessions; chapter 2 opens with both asks sessions. Still staged: `ask-review`, `sheet-rows` (awaiting play), `learn-reset-swipe` (lab-only by design), `mic-check` (parked).

## v489 (2026-10-23) — Test Lab: "Make the asks due"
- Tom's recording 23-10-18: with ask-review on, the tile kept recommending First words · Part 1. Not a bug: the tile is the recommendation and nothing was due (chapter 1 at 0 of 15 in that state; the asks played today), so it points at the next session; ask-review changes what a REVIEW serves, not when the tile asks for one. A lab button now puts every met ask on the review queue, so Review, Recommended serves them as situations at once. Verified in the browser: with the asks due, Recommended composes eight situations.

## v490 (2026-10-24) — SHIPPED: the situation in review; one line edit
- Tom played the review ("all look great"): `ask-review` leaves the STAGED map. ¿Cuánto cuesta? at the kiosk now reads "The map in the window has no price tag."

## v491 (2026-10-24) — What they say back · Part 1 (STAGED `replies-1`)
- Chapter 2's hearing session, in the chapter-1 form (mock dev/replies-beat-options.html): per ask, the line you said up top (YOU SAID), the reply plays on entry, the three meanings of that ask's set are the answers; the stage gives way to the reply's line and its replay (no-repeat); then the replies on the listening board in two halves. Twelve beats, each reply once, no ask three in a row. The replies are hear items (Un momento is the chapter-1 word); the beat records the answer. No sound: the reply is read instead of played. Sets from chat's 9/25 reply sets; the English meanings are Code's drafts (ledger). The session is whole (noSplit).

## v492 (2026-10-24) — What they say back · Part 1 after Tom's first play
- Tom's dispositions (recording 20-45-57): "No hay" to Quiero un café is not a real reply, now "¿Con leche?"; the price set was a tell ("That's twelve" against bare "Five"/"Twenty") and treated cinco/veinte as new hear words, now Son cinco / Son doce / Son veinte with the meanings Five / Twelve / Twenty; the same ask never twice in a row; a reply already met as a chapter-1 word is that word (one identity, one history: Un momento, Ahora mismo, con leche, a la derecha, todo recto), heard here in its reply form.
- The drop after the reveal (measured: the answers band moves a point 0.4s after the tap): the played line and the anchored answers keep a layer from the start.
- "4 stronger, five pairs": the ledger counts a word whose strength rose as stronger and a word met for the first time as new; a pair of a new word shows under new, not stronger.

## v493 (2026-10-24) — the price replies from met numbers only
- Tom: doce is not met (Numbers · 1 is one to ten and the three bills). The set is Son cinco · Son diez · Son veinte (Five · Ten · Twenty). The standalone session stays (Tom: no folding into review for now).

## v494 (2026-10-24) — What they say back: no price set, no reply twice in a row
- Tom: ¿Cuánto cuesta?'s replies are not worth training now (prices wait for Numbermachine); and Ahora mismo came back to back across two asks. The session is three sets, nine beats; the shuffle forbids the same ask and the same reply in a row. The session's place in chapter 2 is under discussion (Tom: it reads like chapter 1; strengthen it or move it).

## v495 (2026-10-24) — Counter sentences (STAGED `sentences-1`): chapter 2's second half begins
- Tom's direction: chapter 2 = the asks, then the asks filled with chapter 1's words, one place at a time (sentences by place pulled forward from chapter 3). Counter sentences: seven sentences from met words (Hola. Quiero un café con leche. · Quiero dos cañas. · Quiero un cortado para llevar. · ¿Tiene té? · ¿Hay agua sin gas? · Buenos días. ¿Me puede traer un zumo? · ¿Puedo pagar con tarjeta?), a greeting on the two a counter would hear one. Per sentence: build it from tiles with the English as the cue and the Hint pieces, hear it and pick its meaning among the session's, the exchange (you said it, they answer, pick what it meant, two or three replies each), then the board. 22 steps. A sentence the pack already holds is that item (¿Puedo pagar con tarjeta?). `flow.sentences` in curriculum.js; the engine seats them after the asks.
- What they say back · Part 1 stays staged for now; its beat lives inside the sentence sessions. The old rooms retire with the last place session.

## v496 (2026-10-24) — Counter sentences after Tom's first play: the ladder rebuilt
- Tom: the hear-and-pick answers were plainly wrong (no test); too many of them; the board makes no sense for sentences; the ear beat should be production; cold typing belongs in chapter 2. The ladder is now: build it from the English (7) → hear it, build it (7: the sentence plays, no English, the same tiles) → the exchange (7) → hear it, pick it (3, the wrong answers authored near misses around the same word: "Can you make a cortado?" against "I want a cortado to go.") → the cold lap (4 typed from the English, the keyboard in the anchored layout). 28 steps, no board.
- The typed weld now lives in the anchored layout (its field in the answers region); the plain hear beat's hint no longer says "They answer".

## v497 (2026-10-25) — Counter sentences by frame: variability over repeats
- Tom (10/25): seeing ¿Tiene té? three times is low value; test the frame with other taught words; two strays in the banks; ¿Tiene té? too short; ¿Algo más? twice in a row; the typed reveal doubled the sentence and crowded the audio row; the ear build's reveal doubled the audio row. Now: fourteen sentences across five frames (three each for Quiero, Tiene, Hay, Me puede traer; two for Puedo), every word from chapter 1; the ladder spreads a frame's sentences across its beats (build one, hear-and-build another, answer a third, pick one with near misses, type one), so no sentence more than twice and each frame five times. Two strays per bank. The ear build's reveal shows the English, not a second speaker. The typed line is the es on stage, matured to the canonical form on resolve. No reply twice in a row. ¿Tiene té? became ¿Tiene algo sin gluten? and ¿Tiene té con leche?.

## v498 (2026-10-25) — caña means beer
- Tom: caña is the common word for a beer, so the gloss is "beer", not "small draft beer"; the size detail lives in the card's note. The counter sentence reads "I want two beers."

## v499 (2026-10-25) — the typed lap keeps the English in view; no doubled replies
- Tom: with the keyboard up, the typed beat showed only the field. The field now sits in flow right under the English (the phone keeps the cue in view when it scrolls the field up). A reply set never carries two answers that mean the same (Sí, claro and Claro): ¿Puedo pagar en efectivo? answers Sí, claro / Solo tarjeta / Un momento. All sets scanned: no doubled meanings.

## v816 (2027-01-02): SHIPPED `pairs-room`; STAGED `key-green` (entry 4) and `bill-whole` (entry 5); numbers strategy findings for chat
Tom, with screenshots of Tap the bill and of Tap eight: "also the matched pairs spacing is good to go" · "when tapping the numbers
shouldnt the first number button show green if correct? And at least stay green for a little bit. I think it can decay and leave the
last number the one that stays green" · "i see some clipping in the exercise for the top of the answer squares are clipped" · "for
numbers matched pairs, the next number on the left didnt auto select" · "the big thing i want to know is if we are properly teaching
all the numbers, not making it repetitive. Numbers past ten feels repetitive. Why arent we using this exercises for the teens" · "Do
we need to make a dedicate numbers section for practicing?" · "do we think theres a reason to wait to get the AI voice clips?"
- **SHIPPED `pairs-room`** on "the matched pairs spacing is good to go" (his words name the entry and use the ship phrase; taken as the
  ship word). Box renumbered: 1 prices-hour, 2 pairs-hand, 3 hint-still, 4 key-green, 5 bill-whole.
- **STAGED `key-green` (entry 4).** `_keyGreen(key)` in lesson.js: on renderNumPad and renderNumEntry every right tap before the last
  adds `.correct` and takes it off after 650 ms (the key's own 300 ms colour fade does the rest); the last key clears that timer and
  keeps its green. A wrong tap on a key still fading shows red (`.nkey.correct.vwrong`). Not on the runs of three (graded at the last
  tap, with a delete key). Preview: 12,50 lit 1, then 1 and 2, none 0.8 s later; a wrong 9 was red; the last 0 stayed; 44 stayed green.
- **STAGED `bill-whole` (entry 5), a look class, UNPROVEN.** His screenshot, enlarged: about a point is cut flat from the top of all
  five bills, the right one's green line included; the bottoms are whole. The layout holds no clip (checked every ancestor: only
  main's sideways clip) and the preview draws them whole, so it is an iPhone drawing effect. The bills are the only anchored answers
  whose tiles sit exactly on the edges of the `.answers` layer. Fix tried: 3 px of padding above and below on `.answers.atbill`; the
  half-height centring keeps the tiles at the same place (preview: tile 473 to 537 both ways, layer 470 to 540). His phone decides.
- **The numbers board and the hand: NOT a bug found.** On v815 in the preview Numbers past ten's first board opened with its top
  numeral in hand and handed over the next after a match. Asked Tom for the build stamp on his phone before any theory.
- **Numbers, read for his questions (no code changed).** (1) Past ten is built exactly to chat's 11/29 recipe, and 18 of its 20
  exercises are one form, hear it and key it in. (2) The last six are ONE of each sound-alike pair, so on screen they are six more of
  the same; the deck's two lines about them were reworded. (3) The see-the-number, tap-its-word keypad has ten keys, one to ten, and
  no session past ten uses a say side, though the strategy on file (Tom 9/20) is say to 100, understand to 999. (4) His 12/31 ask for
  a place to practise numbers is on the ledger unanswered. All four go to chat in the ledger entry of this build, with Code's proposal.
- **Voice clips, counted for his question:** the whole Spain pack is about 960 distinct spoken lines, about 17,000 characters (old
  chapters included). Prices not looked up (he asked to be asked before a web search).
- Checks: each file and the 30 joined parse; the five entries draw. sw `sts-v816`.

## v815 (2027-01-02): two staged changes from Tom's play: a words board hands you the next tile (`pairs-hand`, entry 3); the underlined answer stops growing (`hint-still`, entry 4); the deck gets a numbers grid
Tom, with a recording and a screenshot of Which one do you say?: "can we also have the non-sound matched pairs auto select the tile next
on the left, but still allow people to select others as well. Will decrease a lot of taps" · "All the answers moved once I selected the
answer. And are we doing the gold underline consistently through the app? Or is it only meant for specific places. We may be missing a
rule here" · "There's also still a lot of microphone choppiness when a voice starts ... I keep trying to record it happening but it has
yet to show up when I record" · and for the deck, "i want to see more of how each numbers session is structured ... more of a grid".
- **STAGED `pairs-hand` (entry 3).** A words board (text, numeral and reverse modes) does what the sound chain does, without a voice:
  the top left tile is in hand at open, after a match the next unmatched left tile is (at once), after a miss the same one stays. Any
  other left tile can still be tapped (the same-side swap that was already there). lesson.js `hand`, `handNext` in renderPairs.
  Preview, six pairs: in hand at open; one tap matched and moved the hand down; a tap on the last left tile took it; a miss gave the
  same tile back after 0.45 s; a clean board is 6 taps where it was 12. Sound boards and a finished lab board are unchanged.
- **STAGED `hint-still` (entry 4), a look class.** Cause, measured in the preview and on his recording: `.hl` carries 5px of
  padding under each word for the hairline, so the right answer grew 51 to 56 pt when it was underlined, and `.answers` is centred
  on its line by half its height, so the tiles above rose 2 pt and the ones below dropped 3. Fix: `margin-bottom: -5px` on
  `.choice.hinted .hl`; the line sits in the tile's own bottom padding. Preview: every tile 51 pt at the same top before and after.
  New lab helper `labAskWhich(part)`: one ask's two situations, straight in.
- **The gold underline, audited (no code changed).** It is the tap-a-word-for-its-English mark. Its rule (Tom 10/5, gold since 10/20)
  lives only in a comment above `_hairlineWords` in lesson.js, not in the design constitution. Drawn in three places: the right answer
  on Which one do you say? (only after a RIGHT pick), the "You said" line on They answer, and the extra words on a Key Sound card.
  Not drawn: the right answer after a wrong pick on the same screen; a built sentence once it stands; the reply's line once it is
  shown. Older screens use a second mark for the same job, a dotted grey underline (cards with pieces, the correction sheet). On the
  chat ledger for a rule.
- **The voice's choppy start: not measured, nothing built.** Recorded in docs/native-app-list.md row 7. What is known: the voice is
  the phone's built-in speech, which a page can start but not prepare; the chimes are separate clips; since v807 a board plays a chord
  0.65 s before the next word. That it never shows while screen recording fits the phone's sound being kept awake by the recording.
  Two causes fit and a test on his phone would tell them apart (the wait between the chord and the word); offered to Tom, not built.
- **The teaching deck** (artifact dde18f95): a new slide after the numbers slide, "Each session, step by step": six columns, one a
  session, its steps top to bottom with their counts, coloured by kind of exercise. Counts read from the engine for a learner who has
  met nothing (17, 18, 21, 15, 12, 15). Eleven slides now.
- Checks: each file and the 30 joined parse; entries 3 and 4 draw in the Test Lab and their buttons open. Not judged: anything on a
  phone. sw `sts-v815`.

## v814 (2027-01-01): SHIPPED the five matched-pairs switches; eight pairs get a six's spacing (STAGED, `pairs-room`, entry 2); Screens to revisit in sections, with Matched pairs
Tom, with screenshots of an eight and a six: "i think we resolved a few entries! my main comment is i think for the 8 pairs we can give
them more spacing right? i think theres room on the final view with the 8 words stronger and the continue button. 6 look better spaced
out. i also like the lowest sound option for the one at the end. since we are removing these from test lab with the checks, can we make
an area in screens to revisit for the matched pairs so i can listen to different lengths later. Also lets better organize screens to
revisit too. just show the section options of the screens and then i can click into those to see the options within". His ticks:
"Good to go (v813): 2. ... [pairs-tune]; 3. ... [pairs-soft]; 4. ... [pairs-fade]; 5. ... [pairs-selfill]; 6. ... [pairs-even]".

- **SHIPPED:** `pairs-tune`, `pairs-soft`, `pairs-fade`, `pairs-selfill`, `pairs-even` (out of STAGED, entries 2 to 6 deleted). The
  ending is his pick, Lowest: `END_PEAK = 0.45`, clips `xx_e_home` / `xx_e_top` (top 0.34); the picker, the Lower level and the
  full-level clips are gone (a board no longer bakes the full clips). `pairsClip` is now one line.
- **NOT SETTLED, asked:** which chord VOICE is everyone's. He ticked entry 2 without naming one; the voice is a pick kept on his phone
  (`sts_pick_pairstune`), which Code cannot read. Shipped as it played: the phone's kept pick, Chords where none is kept. The voice
  picker moved to Screens to revisit.
- **`pairs-room` (staged), measured first:** the old sum sized a seven or eight from the grid's top while playing, but the finished
  view drops the direction line (the grid rises 26 pt) and its closing lines need 47 pt, not the 64 reserved: about 59 pt unused on his
  phone. Now sized from the finished view, with 10 pt between rows when the tiles still come out 50 pt or more (else 6). His phone:
  tiles 56 to 57, gap 6 to 10, 24 pt left above the Continue bar. Seven pairs: 62 pt tiles, gap 10, the same as a six.
  `labBoardN(n, words, solved)`: solved draws the board already matched (the finished view, no playing, no sound).
- **Screens to revisit:** a list of four sections, each opened in place with a way back (`_screensOpen`, remembered while the app is
  open). New section Matched pairs: size 3 to 8, hear the chords, a sound or words board of that size, the voice.
- **Taken out with the entries:** `_pairsBench`, `_chordHear`, the ending picker, `_tuneSeg` (in git at v813). The `.cmp` CSS scoping
  stays, so the next look change can get its Before over After demo the same way.
- **Checked in the preview:** a five plays four quiet chords then `ch_e_home`, an eight ends on `ch_e_top`, no chime, no missing clip;
  peaks 0.45 / 0.34; at his phone's room (393 wide, 759 of usable height) the finished eight is 57 pt tiles, 10 pt gaps, 24 pt above
  the bar, and with the switch off it is as before; the sections open and close; nothing runs off the side. Not judged: sound.

## v813 (2027-01-01): before and after on one pair; every tile one size (STAGED, `pairs-even`, entry 6); the ending lower (inside `pairs-soft`)
Tom: "im having trouble identifying the differences of before and after of entries 3-5. Can we make a better way for me to see all the
before/afters. Maybe it needs to be on a singular match pair or something. I also feel like something thats making the exercise sub par
is the changing sizes of the tiles. i know we cant show the listening ones before but can we play with different font sizes and
streamline the sizes. i still think the ending is rather loud for both exercises".

- **Side-by-side demos (`_pairsBench`, screen-settings.js):** entries 4, 5 and 6 each draw their change on one pair (three for the
  sizes) twice, Before on top and After under it; Match runs the match on both at once. A demo grid is `.pairs.cmp` and wears only its
  own `cmp-<look>`, so the looks' selectors were rescoped to `html.look-x .pairs:not(.cmp) ...`, `.pairs.cmp-x ...`. Entry 3 (sound) gets
  back-to-back buttons (`_chordHear`): one match and the last match, old and new.
- **Tile sizes, measured first (six-pair sound board, 393 wide):** rows start 58 or 62 pt and change as pairs match, to 58 (matched
  meaning drops to 14 pt and one line) or 64 (sound card shows a two-line word). `pairs-even`: 62 pt tiles and 16 pt letters on both
  boards, a matched meaning keeps size and weight, and `_fitCard` steps a too-long text down in half points (floor 11.5); the tile
  never grows. Of 135 deck items one steps down ("Ya he terminado, gracias." on a sound card: 13.5 at 393 wide, 12.5 at 375).
  Seven and eight boards keep `.pairs-fit`'s one-screen height.
- **The ending:** with `pairs-soft` on the last pair plays a lower copy of the full chord. Pick `pairsend`: full (0.95, as it was),
  lower (0.6, the default), lowest (0.45, the quiet matches' level, full ring); the eight's `ch_top` keeps its v812 share (0.45, 0.34).
  `END_PEAK`, `pairsEnd()`, `pairsClip(n, i, kind)` (now the one place a board's clip name is made; the board and `labTune` both use it).
- **Checked in the preview:** six and eight sound boards and a six words board: every tile 62 from first to last match, nothing under
  them moves; the demos draw and match (before 62,58,58 then 64,64,58; after 62 throughout); clip peaks read back 0.6 / 0.45 / 0.45 /
  0.34; a five board plays four quiet chords then `ch_lower_home` and no chime. Not judged: sound, and the half-second green (the
  preview runs no animation clock).

## v812 (2027-01-01): the eight's last chord turned down (inside `pairs-tune`); the held card filled (STAGED, `pairs-selfill`, entry 5)
Tom, with a recording of a five then an eight (soft and fade on): "not sure if the final dings are different between 5 or 8 but 8 felt
pretty loud. Also i think 8 may be too much but i think that would create problems in some of the sessions where we need to include 8
dont we? and im happy to try filled selection again but we chose against it before and im willing to try the next sound plays after a
match though i thought thats what we currently do".

- **The final dings, measured in his recording:** five's last chord (24.15 to 25.33 s) peaks at 19255; eight's (48.08 to 49.30 s) at
  21756, 13 percent more, and it is a different chord (`ch_top`, top note D6). `CHORD_PEAK = { ch_top: 0.72 }`: baked at 0.72, not 0.95.
- **`pairs-selfill`:** `html.look-pairs-selfill .pcard.sel` gets a 22 percent tint of `--secondary` over the solid card. CSS only.
  No record of the earlier ruling against a fill was found; said so to him.
- **Answered, not built:** (a) eight to a board is not needed by any session: the same words can sit on two boards (`boardsOf` already
  splits above eight); the cost is more boards and more Continue beats in a session. His call whether to try a lower cap. (b) "the next
  sound plays after a match" is what the app does today; he is right and the POV was wrong (corrected in the v811 report).

**Checked (preview only, 393 wide):** the eight's last chord reads back at peak 0.72 and 64 percent of home's energy (home and the
others 0.95, untouched). The held card: with the switch on its ground is the blue tint and its outline is as before; with it off the
ground is the plain card. Toggling the class on one and the same card leaves its height unchanged (a first reading of 62 against 58
was two different rows, one with a two-line meaning: measured again on the same card to be sure). Five entries, their rows draw.
Joined check passed.

## v811 (2027-01-01): matched pairs, two tries from the Duolingo comparison (STAGED: `pairs-soft` entry 3, `pairs-fade` entry 4)
Tom sent two recordings (ours: 24 s, an eight-pair sound board in the ringing voice; Duolingo: 125 s of its matching boards) and notes:
"The correct sound is almost disappointing now after doing matched pairs"; "Maybe the chords ringing is way past a whisper now"; "our
matched pairs doesn't feel as simple and smooth as Duolingo's ... make a POV"; parked: "making the sound design almost Zelda like across
the app (a thought for later)". After the POV: "yes lets try 1 and 2".

- **Measured (frames and sound track):** pace about equal, 2.5 s a pair on a first board. Ours: 16 cards at a 62 pt row pitch against
  10 at 88 pt; sound on 55 percent of the time against about 20; our chord at about 1.4 times our own voice's level; a match marked by
  a thin green edge with the sound card lighting up (the board fills) against a green flash then both tiles fading (the board empties).
- **A CORRECTION to the POV as given:** it said each of our pairs costs two taps and proposed "the next sound plays by itself" as try 5.
  That already exists and is live (`pairs-chain`): 650 ms after a match the next sound plays and selects itself. Read from the code
  after the POV was sent; told to Tom in this report. Try 5 is withdrawn.
- **`pairs-soft`:** `ensureChordClips(kind, soft)` bakes a quiet, short copy of a voice (no part rings past 0.4 s, peak 0.45 against
  0.95; a page cannot turn an audio element down on an iPhone, so it is baked). The board plays the soft copy on every match but the
  last; the last pair plays the full chord; `reunite()` no longer plays the plain chime after it. `labTune` follows the switch.
- **`pairs-fade`:** lesson.js holds `.flash` on the matched pair for 520 ms; styles.css (`look-pairs-fade`): green ground and border
  while flashing, then both cards to the dim text colour with a softened green edge, by colour transitions only (no opacity).
  `reunite()`'s inline transition carries the colours too. `labBoardN(n, true)` gives a words board for the lab.

**Checked (preview only, 393 wide, the ringing voice):** the soft clip read back: 0.6 s, peak 0.45, silent by 0.3 s, its loudest moment
half the plain chime's, its whole energy 39 percent of the full chord's. A real five-pair board, matched by clicks, both switches on:
four soft chords then the full home chord, and no chime after it; both off: five full chords then the chime, as live. Cards, first
match: during the flash both are green-grounded with a green border and full-strength words; settled, both words are the dim colour and
the edge a softened green; height 58 and position unchanged through all three states (nothing moves). With the switch off the sound card
stays bright, as live. The words board opens from the lab. Four entries, their rows draw. NOT judged: the fade itself and the sound
(the preview shows neither); the preview's frozen picture of the end shows cards mid-travel, which is the preview, not the app.
Joined check passed.

## v810 (2026-12-31): two voices between Chords and Plucked; Steps and Bounce taken out (STAGED, `pairs-tune`, entry 2)
Tom: "plucked is a little too far. Lets create an option in the middle that uses the decay from plucked and the sound of chords. and
Maybe another option that could use a sound thats in the middle of those two if thats possible".

- **Withdrawn, same build** (Tom, while it was being checked: "u can take out step and bounce"): the Steps and Bounce picks, their
  buttons and their code. `pairsVoice()` reads the pick; an old pick of Steps or Bounce reads as Chords. `pairsTune` keeps only the
  climb, for the lab's compare button. Entry title: "Matched pairs: chords, not a climb".
- **Built:** `CHORD_VOICES` (audio.js) replaces the two special cases: `chords` (ch_, as before), `ring` (rg_: one pure tone a note,
  Plucked's 1.8 s ring, the beep's 20 ms rise and 40 ms strum), `mid` (md_: the ring, Plucked's twin and harmonics at half loudness, a
  12 ms rise, 32 ms strum), `pluck` (pk_, as v809). `ensureChordClips(kind)` bakes any of them, only for its own pick; lesson.js reads
  the voice's prefix. Picker: Before / Chords / Chords, ringing / Halfway / Plucked; the same four on the hear row, with The climb.

**Checked (preview only; the clips' own samples read back, the E minor chord of each voice):** all four at peak 0.95, none clipped.
Still sounding at half a second, as a share of the loudest: Chords 0, Ringing 16, Halfway 10, Plucked 6. Brightness (2nd harmonic of
the low note): Chords 2, Ringing 1, Halfway 17, Plucked 27. Strength in the first 20 ms: 26, 16, 48, 56. So Ringing is the beep's tone
with the long ring, and Halfway sits between on tone and strike. The lab played four pairs in each new voice from its own clips; The
climb still plays the plain chime. An old pick of Steps reads as Chords; a non-chord pick bakes nothing. Picker and rows draw as listed.
How they SOUND is his ear's call. Joined check passed.

## v809 (2026-12-31): Plucked, the chords in a voice nearer the song's instrument (STAGED, a fifth setting of `pairs-tune`, entry 2)
Tom: "also is there a way to make the beeps more similar to the instrument? i guess its giving me metallic guitar or something. I know
we dont want to change the sound completely to that but something closer. and def make this a separate option to compare".

- **Measured** (his second recording, the first chord at 15.3 to 16.8 s): loudness 693 to 2907 within one 20 ms step (a strike); G4
  falls from 152 to about 50 over a second (a long ring, half in roughly half a second); the low notes carry h2 and h3 at 40 to 190
  percent of the fundamental and some h6, h7 (bright, metallic); the mid notes are nearly pure.
- **Built:** `PLUCK_PARTS` (audio.js): each note = the note, a twin 0.3 percent sharp, harmonics 2, 3, 4 quieter and shorter, a brief
  6th; struck in 6 ms (`_renderClip` now takes an optional attack per note, default unchanged), strummed 25 ms apart, clip 1.45 s,
  peak 0.95. Clips `pk_*`, baked only for the pick "pluck" (`ensureChordClips(kind)`). Same `pairsChord` order as Chords.
- Picker: Before / Steps / Bounce / Chords / Plucked; a Plucked button on the "Hear that size" row.

**Checked (preview only; the clips' own samples read back):** eight `pk_` clips, 1.45 s, peak 0.95, none clipped, ending in silence.
Against the beep of the same chord: the strike is there from the first 20 ms (56 percent of its loudest, the beep 28); it still sounds
at 0.5 s (6 to 12 percent, the beep 0) and is gone by 1.2 s; the low note carries a 2nd harmonic at about 27 percent and a 3rd at 20
(the beep 2 and 1). The chime itself is unchanged (0.4 s, same rise). The lab played five as pk_vi pk_IV pk_I pk_V pk_home; Chords
still plays the ch_ set. With another pick no chord clip is made. The entry's rows draw (a Plucked button). Whether it SOUNDS nearer
the instrument is his ear's call. Joined check passed.

## v808 (2026-12-31): Chords follow the song's own order the second time round (still staged, entry 2)
Tom: "Is the 7th note in the match 8 correct or consistent with the song ? I feel like it's odd for it to go down there".

- **Answer:** no. The song loops E minor, C, G, D; its seventh chord is G. v806's rule (after D take C, G, D again) was Code's own,
  made to avoid falling back to the low E minor, and it put D seventh.
- **Now:** `pairsChord`: Em C G D, then Em C G in a higher shape (`ch_vi2` G4 B4 E5, `ch_IV2` C5 E5 G5, and `ch_home` D5 G5 B5 as the
  second G), the last pair home; on eight, where the seventh is already home's shape, the last is `ch_top` (G5 B5 D6). Tops: B4 E5 G5
  D5 | E5 G5 B5 | D6. Three, four and five pairs are as v806.

**Checked (preview only):** eight chord clips made; the three new ones read back G4 B4 E5 / C5 E5 G5 / G5 B5 D6. The lab played six as
Em C G D Em' home, seven as Em C G D Em' C' home, eight as Em C G D Em' C' G(home's shape) top. By the top notes every move goes up
except G to D, at every size from three to eight, and no two neighbours share a top note. His ear on his phone decides. Joined check passed.

## v807 (2026-12-31): the tune entry plays every board size (Test Lab only, entry 2)
Tom: "can u add the ability for me to select all the different amounts of matched pairs we show users. I want to ensure all of them sound
good".

- **Measured** (preview, v806, staging on; all 30 sessions composed as a returning learner and again with an empty record, the record put
  back after): boards of 4 (6 times), 5 (12), 6 (18), 7 (20) and 8 (12) pairs. A review's board is six, or 3 to 5 when a set is short
  (`_boardFill`, the visit's `words.length >= 3`). Nothing above 8 (`boardsOf` splits).
- **Built:** entry 2 has a size row (3 to 8, kept as `sts_pick_tunesize`), one row of tune buttons for that size, and "Play a board"
  for a real board of that size (`labBoardN(n)`, chapter 1's plain words, a lab run). The three fixed rows it replaces are gone.
- Nothing outside the Test Lab changed.

**Checked (preview only, 393 and 375 wide):** the size row shows 3 to 8, keeps the pick and marks it; at each size Chords played the
expected order (3: Em C home ... 8: Em C G D C G D home) and Steps played that many notes; a real board drew at every size with every
card on screen (eight pairs fits at 375 by 812). The entry's rows draw without error. Joined check passed.

## v806 (2026-12-31): Chords re-voiced to the shape Tom hears (still staged inside `pairs-tune`, entry 2)
Tom, with a second recording (v805's chords played in the Test Lab, then ten seconds of the song): "It doesn't sound the same to me a
few of the notes sound the same in succession. Where I feel like it should be 3 chords stepping up then down, then up again".

- **Cause, Code's:** v805's voicings held G5 on top through E minor, C and G (top line G G G F#). Smooth voice leading reads as "the
  same notes" when each chord is a separate ding.
- **Re-measured** (his second recording, 15.2 to 25.2 s, 186 ms windows every 100 ms): the same chords by the bass, E minor 15.4, C 17.3,
  G 19.1, D 21.0, E minor again 23.2.
- **Now:** `CHORD_NOTES` in root-led, all-voices-moving shapes: Em E4 G4 B4, C G4 C5 E5, G B4 D5 G5, D F#4 A4 D5, home D5 G5 B5 (tops B4,
  E5, G5, D5, B5: up, up, down, up). `pairsChord`: Em first, then C, G, D round again (never back down to Em), the last pair home.

**Checked (preview only):** each clip's sound read back: E4 G4 B4 / G4 C5 E5 / B4 D5 G5 / F#4 A4 D5 / D5 G5 B5. Orders by size, with the
direction of each move: 5 = up up down up; 6 = up up down up up; 8 = up up down up up down up; no two neighbours share a top note.
Eight in the lab played Em C G D C G D home. Sound itself cannot be judged in the preview: his ear on his phone decides. Joined check passed.

## v805 (2026-12-31): the board's tune gains Chords (STAGED, inside `pairs-tune`, entry 2, a fourth picker setting)
Tom, with a ten-second screen recording of a pop song's opening: "for the tunes, i was thinking something that was more of a jingle or
like a chord progression. Is it possible to use the beginning of this song's chord progression as an option."

- **Measured** (the recording's sound track, note strengths every 0.1 s, a pure-Python Goertzel over 54 semitones): E minor from 1.9 s,
  C from 3.8, G from 5.7, D from 7.6 (the last the least sure: the sound stops at 8.6). About 1.9 s a chord. The common vi, IV, I, V.
- **Taken:** the ORDER of the chords only. No melody, rhythm or sound of the recording. Voicings are Code's.
- **Built:** `CHORD_NOTES` + `ensureChordClips()` (audio.js): five clips baked with `_renderClip` like the chime (three sine notes,
  strummed 40 ms apart, peak 0.95), only when the pick is "chords". `playSound(kind, { clip })` plays another baked clip in the sound's
  place, the plain one if it is not ready. `pairsChord(n, i)` (lesson.js): Em, C, G, D round again, the last pair `ch_home` (G higher).
  The board's match handler and `labTune` take the pick. Entry 2: picker Before / Steps / Bounce / Chords, and Chords buttons.
- One clip a chord, on the media lane: nothing new is asked of the phone (no two sounds at once).

**Checked (preview only):** with another pick, no chord clip is made (correct, wrong, win only). With Chords: five clips, each 0.6 s at
peak 0.95, and each clip's sound read back note by note: B4 E5 G5 / C5 E5 G5 / B4 D5 G5 / A4 D5 F#5 / D5 G5 B5, as written. Orders:
three pairs Em C home; five Em C G D home; six Em C G D Em home; eight Em C G D Em C G home. A real board of six, matched by clicks,
played exactly that order at rate 1, then the board's usual finishing chime. Steps still plays the plain chime at its six pitches.
Sound itself cannot be judged in the preview: his ear on his phone. Joined check passed.

## v804 (2026-12-31): `review-shapes`, `price-euros`, `price-near` SHIPPED
Tom: "Good to go (v803): 1. Review: by place is a visit, by ask is a drill [review-shapes]; 4. A price says its euros, where it is not already clear [price-euros]; 5. A heard price: the other choices are numbers too [price-near]". The tick did not say which wording for entry 4, so it was asked (one question): "Both".

- **`review-shapes`:** key out of STAGED; a chosen review by place is a visit, by ask a drill, for everyone. Home's ask tiles need three
  met lines (ASK_MIN).
- **`price-euros`:** the words are now in curriculum.js itself (eight replies on six lines: Quiero un café con leche, Quiero esto,
  Quiero dos croissants, and the three Me cobra lines). `applyPriceEuros` and its picker are deleted. `_replyKey` keeps ignoring the
  word, so replies heard before the change stay heard.
- **`price-near`:** key out of STAGED; `_priceChoices` runs for everyone.
- **The box now:** 1 prices-hour, 2 pairs-tune.

**Checked (preview only, 393 wide, staging off):** all three read on; the croissant line plays "Son cuatro euros" and offers Two? Okay /
That's four euros / That's five euros; the two beers offer four / five / two euros; the map line plays "Son tres" and offers three /
five / two with no euros; no reply to a how-much line carries the word; `_replyKey("Son cuatro euros")` is "son cuatro"; a drill by ask
composes (a board, then builds and replies). The pack audit: 0 hard errors. Two entries in the box. Joined check passed.

## v803 (2026-12-31): a heard price is picked from among numbers (STAGED, `price-near`, entry 5)
Tom, two screenshots (That's four euros beside Right away / And the tapa?): "i agree with your logic on where to include the euros like
with charge me for the beers. Though ... when the response is a number and euros its obviously not options like right away and and the
tapa? especially when you are hearing it. we should make it harder. have two? okay is a step in the right direction."

- **Staged:** `_priceChoices(q)` (lesson.js), called before the shuffle at both places a reply's choices are drawn (`renderReplyHear`,
  `_joinReply`). When the played reply is a whole-number price the deck can name: choices = the price + the set's own replies that say
  a number + generated prices ("That's " + the number's gloss + the same tail), ordered: numbers in the learner's own line, n+10, n*10,
  n/10, n-10, n+1, n-1, then nearest. Deck numbers only. Anything it cannot place is left untouched (try/catch, warn).
- His agreement on the Me cobra lines is recorded in entry 4; `price-euros` is NOT shipped (no ship line; Both or English only unpicked).

**Checked (preview only, 393 wide):** every sentence's every reply run through the rule: 373 non-price replies untouched; the
croissant line gives four / Two? Okay / five; the two beers give four / two (the line's own number) / five; coffee with milk gives
two / twenty / three; sets already written as three prices keep their own three (the map: two / three / five). Always three distinct
choices with the right one among them. With price-euros off or on English only the generated prices follow the same wording. With
price-near off the choices are the pack's. NOT covered, left as they are: a price with cents or one the deck cannot name (Me pone una
caña: Small or large? / That's two fifty / Coming right up; Cuánto es; Cuánto es todo). Joined check passed.

## v802 (2026-12-31): `price-euros` narrowed to Tom's rule (still staged, entry 4)
Tom: "to be fair in cuanto es, its in the context that you are asking for how much does it cost and the currency [euros] is inferred.
In the response related to you wanting 2 croissants and the cashier replies thats four euro, the euro in that back and forth is needed".

- `applyPriceEuros()` now reads each reply WITH the line that owns it: a line with "cuánto" is left alone; any other line's
  whole-number price gains its euros (8 replies on 6 lines: the three Quiero lines and, on Code's reading, the three Me cobra lines).
  The stock replies are no longer touched (they are only read as keys). Entry 4 rewritten around his rule, with two lines that change
  and one that does not.

**Checked (preview only, 393 wide):** 8 replies change, on Quiero un café con leche, Quiero esto, Quiero dos croissants and the three
Me cobra lines; every reply to a cuánto line is as in the pack (That's two, That's ten ...); the stock list is untouched. The croissant
line shows "That's four euros", the map line "That's two / three / five". English only and Before behave as labelled. Joined check passed.

## v801 (2026-12-31): a price says its euros (STAGED, `price-euros`, entry 4, a picker)
Tom, after Code's answer on euro against euros: "I'll trust u on euros being the main way to say it in Spain. It also seems it doesn't
even need a good to know for any language that euro is also an option". Ruled: plural "euros" in the English; no Good to know.

- **Staged:** `applyPriceEuros()` (engine.js, called at the top of `rebuildDeck` and from the picker) changes the pack's price replies
  in place while staged: 34 replies of the shape "Son N" / "That's N" with N a whole number, and the two stock replies. Picker
  (`sts_pick_priceeuros`): Both (Son cuatro euros / That's four euros, the default) or English only (Son cuatro / That's four euros).
  Prices with cents are untouched. `_replyKey` ignores the added word, so a heard reply stays heard and the stock set still matches.
  On ship: write the words into curriculum.js and delete the function.
- **Corrected:** the count is 34, not the 19 told to Tom and the ledger at v800 (the grep's lines were tallies; they were not added up).
- **For his eye:** on "How much is it?" one choice can read "That's twelve fifty" beside "That's twenty-three euros". Natural, but mixed.

**Checked (preview only, 393 wide):** staging off: all pairs and stock as in the pack. Staging on: Both and English only each change
the pairs and stock as described, Before restores them; the croissant line shows "That's four euros"; the key of "Son cuatro euros"
equals that of "Son cuatro". Four entries in the box. Joined check passed.

## v800 (2026-12-31): `review-numbers` and `no-autofill` SHIPPED; the autofill test screen deleted
Tom: "Good to go (v799): 3. ... [review-numbers]; 5. ... [no-autofill]" and, on a screenshot of The shop (Quiero dos croissants para
llevar, reply Son cuatro / That's four): "Why is the answer to this question that's four?"

- **Shipped:** `review-numbers` (a number in review is heard and keyed in); `no-autofill` (typing fields marked as a search box; he
  confirmed it on a real typed answer). `autofillProbe` and its `.probe-css` rule are deleted: the question is settled.
- **His question, answered, nothing changed:** "Son cuatro" is the price (four euros), glossed "That's four" with the euros left out;
  after asking for TWO croissants it reads as a count. Thirty-four "Son N" / "That's N" replies in the pack (first written here as nineteen, a miscount, corrected v801); chapter 1 teaches "Son tres
  euros / That's three euros". Copy is chat's: on the ledger with Code's lean (say the euros).
- **The box now:** 1 review-shapes, 2 prices-hour, 3 pairs-tune.

**Checked (preview only):** staging off: a typed field carries the search marking; a number composed by the law is a keypad form;
no test screen; three entries in the box. Joined check passed.

## v799 (2026-12-31): `combo-clear` SHIPPED; the autofill fix that his own test picked (staged, `no-autofill`)
Tom: "Only A has my addresses pop up then I shows just autofill option but the rest don't show any autofill! Good to go (v798): 6. ...
[combo-clear]".

- **Shipped:** `combo-clear` (the marker out of the flow, one speaker, the English just above the Spanish on the listening form).
- **The autofill, round two, MEASURED on his iPhone:** A (live box) shows his address; I (contenteditable) shows the AutoFill option;
  J (form with autocomplete off), K (bare box), L (name/id "search" + role searchbox), M (inputmode search) show NO autofill.
  Note K: a box with no placeholder and no heading is clean, so the phone reads the words in and around the field after all, and
  naming the field a search box overrides them.
- **Built (staged, `no-autofill`, entry 5):** `_noAutofill(input)` is back with box L's marking: `name="search"`, `id="search-N"`,
  `role="searchbox"`, `autocomplete="off"`, an aria-label if none. Applied at the same six typing fields. L was chosen because nothing
  the learner sees changes (M relabels the return key; J wraps each field in a form). The entry has a straight-in typed answer and
  keeps the test boxes until he confirms it on the real field.

**Checked (preview only, 393 wide):** staging on, the typed field carries name search / id search-1 / role searchbox, same size (357 by
59), the typed answer still checks and the combined screen follows (3 choices). Staging off: the field is unmarked; the listening form
reads as shipped (English 330 to 346 over the sentence at 354, marker absolute at 108, top speaker faded, stage 408). Five entries in the
box. Joined check passed. The preview cannot show the phone's keyboard bar: only his phone can say the real field is clean.

## v798 (2026-12-31): `stage-room` SHIPPED; the English by its sentence (inside staged `combo-clear`); the autofill fix WITHDRAWN and a second test; a placement fault found and fixed
Tom: "Good to go (v797): 6. ... [stage-room]"; a screenshot of the listening form with `combo-clear` on: "Shouldn't the translation be
closer to the Spanish words?"; and the autofill test: "c, g, and h have my address show up for autofill contact but all the fields give the
option to press autofill contact".

- **Shipped:** `stage-room`.
- **Inside staged `combo-clear`:** on the joined listening form the English is taken out of the reveal and set as `.join-en`, 8 points
  above the built sentence (330 to 346; the sentence starts 354), fading in there.
- **The autofill, what his letters prove:** AutoFill Contact is offered on ALL eight boxes, including D (no words near the box) and E
  (At the table). So "On the street" is NOT the cause (his guess and mine, both wrong), and none of type=search, a meaningless name,
  an aria-label, one-time-code or a textarea removes it; C, G and H are worse (his address shown outright). WITHDRAWN: v794's
  `_noAutofill` (function, six calls, CSS). The switch `no-autofill` now changes nothing and only holds the test. Round two
  (`autofillProbe` rewritten): A for comparison, I contenteditable, J inside a form with autocomplete off, K a bare box with no words
  at all, L named and marked as a search box, M the search keyboard. Told him the phone's own switch (Settings, Safari, AutoFill, Use
  Contact Info), which fixes it for him only.
- **FOUND while checking, fixed directly (live code, no switch):** `_joinReply`'s `place()` read the built row's foot while the words
  were still growing into the sentence; the row can stand two rows tall for a moment (446 against 392), and the stage placed then stayed
  54 points low (seen in 2 of 3 preview runs, where frozen transitions hold that moment; on a phone the second placement usually
  corrected it, as a jump). It now reads the finished height from a hidden copy in its final shape, as the fuse itself does. Four runs
  after: 408 every time.

**Checked (preview only, 393 wide):** the English at 330 to 346, 8 over the sentence, none left in the reveal; six test boxes A, I to M,
all 58 tall and inside the screen; the stage at 408 and the first choice at 496 on four runs across the listening and built forms, no
copy of the row left behind. Six entries in the box. Joined check passed.

## v797 (2026-12-31): the combined screen cleared: the marker out of the flow, one speaker (staged `combo-clear`, entry 7)
Tom, a screenshot of a drill's Listen, then build it on the combined screen: "We have some clipping going on in this exercise in the
drill. We also need to think which sound icon to keep or the role of both. I imagine we don't need both though". Nothing live changed.

- **The overlap, reproduced in the preview before fixing:** with the switch off the English line sits 344 to 360 and the built sentence
  starts at 354. Cause: the 1 and 2 marker (v792, now live) was inside the top column and pushed the title from 136 to 164; the
  listening form's column is the tallest, so its last line met the sentence pinned at 47%. MY FAULT, shipped at v794.
- **Fix 1:** the marker is positioned 28 points above the column (`top: -28px`) and takes no room. Titles are back at 136.
- **Fix 2, the two speakers:** in `resolveCorrect`, when the second part is coming, the top speaker (the listening build's own) is lifted
  out of the flow where it stands and faded out over 0.2 s. Their speaker replays the whole exchange. The English line is born under
  the title (170 to 186), in its final place.

**Checked (preview only, 393 wide):** with the switch on: marker 108 to 126, title 136, English 170 to 186, sentence 354 to 392, no
overlap, the top speaker at opacity 0 and out of the flow, their stage 408 to 484, first choice 496. With it off: the overlap, as in
his screenshot. Seven entries, no button outside the box. Joined check passed. Not judged: the fade, and the marker's distance from
the top bar on a phone with a notch (the preview has none; by his screenshot's numbers it should clear the bar by about 12 points).

## v796 (2026-12-31): their speaker gets room so its top is not cut (staged `stage-room`, entry 6)
Tom, a screenshot of the typed exchange at the Table: "There's some slight clipping at the top of the Audio button here. And just to
confirm we intentionally don't have the response said again after the right answer is given." Nothing live changed.

- **Read from his screenshot:** the 64-point speaker's top edge is flat for about a quarter of its width (about a point lost). The
  stage (`.join-stage`) was exactly as tall as the speaker and is drawn on its own layer for the fade, so the layer's edge is the
  circle's edge. Code's reading, not measured further; unproven until his phone.
- **Staged `stage-room`** (a look class + `room` in `_joinReply`): the stage is 76 points with 6 above and below the speaker; the two
  spacings that place it give the 6 back.
- **His question, answered yes:** after the pick their line is not said again by itself, on purpose, exactly as on They answer; their
  words appear with a small speaker to replay it.

**Checked (preview only, 393 wide, both forms, the switch on and off):** typed: speaker 379 to 443 and the first choice at 461 either
way; built: 414 to 478 and 496 either way; the stage is 64 tall with it off and 76 with it on, starting 6 higher. Six entries, no
button outside the box. Joined check passed.

## v795 (2026-12-31): the autofill test (Test Lab only): eight boxes, to find the cause before a second fix
Tom: "the autofill contact still shows up under are you free. Im guessing it could be because it says on the street nearby the box".
So v794's `no-autofill` (a search-style field with a meaningless name) did NOT work on his iPhone. Nothing live changed; the switch is
left as it is until his answer.

- A guess had failed, so no second guess: `autofillProbe()` in screen-settings.js draws the same typing box eight ways, each changing one
  thing. A the live box · B the staged box · C "On the street" drawn by the stylesheet, not in the page's text · D no place words ·
  E "At the table" · F a label of its own on the box · G autocomplete one-time-code · H a one-line textarea. He reports the letters where
  the bar offers his contact. A/C/D/E separate "the words near the box" from everything else; F/G/H are three other remedies.
- Entry 5 is reworded as a test and opens it.

**Checked (preview only, 375 wide):** eight fields of the kinds named, all 58 tall and inside the screen; the stylesheet's words draw and
are absent from the element's text; Back returns to Profile. Joined check passed.

## v794 (2026-12-31): TWO SHIPPED on Tom's ticks (the combined exchange, the ¿Qué pasa? note); the contact autofill on typing fields (staged `no-autofill`)
Tom: "Good to go (v793): 3. ... [exchange-one]; 4. ... [quepasa-note]", then "by i like it i meant step + blocks", and: "the type the
answer question is giving my phone the option to autofill my contact (my address). Is that something we can turn off?". He stopped a web
search I had started for the autofill; none was run again.

- **Shipped `exchange-one` as Steps + block** (his word): `_comboLook` returns "block"; the marker-only drawing, the pick `exchangelook`
  and the Test Lab's picker are deleted. Live in every review: a right build keeps its screen and their answer plays there.
- **Shipped `quepasa-note`:** the note is the reply's third field in curriculum.js, on both sentences that hear ¿Qué pasa? (Necesito
  ayuda; Llame a la policía). `STAGED_REPLY_NOTES` is deleted. Chat's pass on the sentence is still owed (ledger).
- **STAGED `no-autofill` (entry 5):** the six typing fields in lesson.js (five `.text-input`, one `.slot-input`) go through
  `_noAutofill`: type search, a random meaningless name, enterkeyhint done, inputmode text; styles.css strips the search field's own
  dressing. From Code's knowledge, NOT looked up and NOT tested: only an iPhone shows the offer. Code's guess at the trigger, unproven:
  the place line "ON THE STREET" right above the field.
- Still staged, box: 1 `review-shapes`, 2 `prices-hour`, 3 `review-numbers`, 4 `pairs-tune`, 5 `no-autofill`.
- A slip on the way: the ship script stopped half-way on a wrong count (two ¿Qué pasa? replies, not one) after config.js and sw.js were
  written; finished by a second pass, and the result checked as a whole below.

**Checked (preview only):** staging off: both shipped switches read on, the five staged read off; a typed exchange shows the marker and
the block; ¿Qué pasa? serves its note; the field is type text. Staging on: the field is type search with a "tf" name, and a text field
and a search field with the app's class compute the same radius, padding, size, border, colours and height (58); a typed answer is still
graded. Five entries, no button outside the box. Joined check passed.

## v793 (2026-12-31): the combined exercise's second half: the large speaker that shows it is playing, and a fade for the choices (inside staged `exchange-one`)
Tom, on v792: "i like it but i think we need the sound icon to be visually showing its playing the response like the other exercises and
should it also be bigger and in the middle like the other exercise too? And they answer on the left of the icon. and we need a way for the
3 buttons to show up more cleanly. I dont know if the right way is if they materialize from the dotted block or materialize where they are
but right now they appear abruptly". Nothing live changed.

- **Their stage** (`_joinReply` rewritten; `.join-stage` in styles.css): the control They answer uses, 64 points, exactly centred (its
  group is `display: contents`, so the speaker is the row's middle column and the speed pill sits beside it), "They answer" at the
  left. It turns to moving bars while their reply plays (`_pulse`, for about the length of their line). A tap replays the exchange.
  After the pick it gives way to their words with a small replay, as on They answer; the holder keeps 64 points, so the choices do
  not move.
- **The arrival:** the tiles and the dotted block fade out over 0.18 s; then the stage and the three choices fade in where they stay,
  over 0.3 s, on kept layers (`will-change: opacity`). I chose "where they are" over "from the block": the block sits low under the
  tiles and the choices sit higher, so growing one into the other would be a move across the screen. A choice cannot be tapped until
  it has arrived.

**Checked (preview only, 393 and 375 wide; the voice stood in by a stub):** built: sentence ends 392, stage 414 to 478, choices 496 to
673, Continue 788; typed: stage 379 to 443, choices 461 to 638; the speaker's centre is the screen's (197 of 393) and it carries the
playing class while their line is out; the voices run you then them; after the pick the stage reads their words and neither it nor the
choices moved; everything inside the screen at 375. Staging off: unchanged. Joined check passed. Not judged: the fades and the bars in
motion, which the preview cannot show.

## v792 (2026-12-31): the combined exercise: Steps kept, one dotted block for what is next (inside staged `exchange-one`)
Tom: "i like the steps design but then for slots i like how we are showing something coming up but the three blocks dont directly indicate
the exercise despite its attempt. I think just one block of dotted lines showing that something is next might be better". Nothing live
changed.

- The plain, title and three-slot drawings are deleted (code, CSS, the row's buttons). Two remain on pick `exchangelook`: `steps` (the
  "1 Your line  2 Their answer" marker) and `block` (the marker, and ONE dashed block reading "2 Their answer", under the tiles at 84% or
  18 under the typed field). `block` is the default, and any older pick reads as it. "Two screens" still turns the switch off.
- The block leaves when the build is right, as their row and the choices arrive; the marker turns 1 green and 2 gold.

**Checked (preview only, 393 wide; the voice stood in by a stub):** on the longest sentence the tiles end 692 and the block runs 716 to
762; after a right build the block is gone, their row and three choices are in, the marker reads done/on; typed: the block is in the top
column, 18 under the field; the row's three buttons set the switch and the pick. Joined check passed.

## v791 (2026-12-31): the combined exercise announces itself: four to compare (inside staged `exchange-one`, pick `exchangelook`)
Tom: "i feel like the combo exercises need to give an idea that they are combo ones. Like we shouldnt surprise someone with the pop up
response. The format is there from the beginning, the title calls it both. Maybe we show the 3 selections to be made later but without
words until the first section is answered. Especially as it seems the response starts before you know the second part of the exercise
exists. build a few options to consider". Nothing live changed; the box is unchanged (six entries).

- **Four on the entry's own row** (`_comboLook`, `_comboDress` in lesson.js): Plain (as v790) · Title ("Build it, then they answer" /
  "Say it, then they answer", the place kept whole on a second line when it wraps) · Steps (a "1 Your line  2 Their answer" marker over
  the title; 1 gold at the start, then 1 green and 2 gold) · Slots (the title, and a "Then they answer" strip of three empty slots under
  the tiles, or under the typed line). "Two screens" on the same row turns the switch off.
- **Why the slots are a strip and not three full blank buttons:** the tiles hold the place where the choices will go; three full-size
  blanks do not fit beside them. The strip sits under the tiles (84% down) and gives way to the real choices.
- **Timing, all four:** their row and the choices now show as soon as the build resolves; their voice still waits for the learner's line
  to end, plus 0.7 s. Before, the second part arrived together with their voice, which is what he noticed.
- The words are Code's drafts (the two titles, "Your line", "Their answer", "Then they answer"); chat's when the form is ruled.

**Checked (preview only, 393 and 375 wide; the voice stood in by a stub that takes 0.4 s):** Slots on the longest sentence in the pack
(three rows of tiles): tiles end 692, strip 716 to 767. Steps: classes on/off at the start and done/on after the build; the voices run
you then them; their row ends 450 and the choices start 472. Typed: "Say it, then they answer", the strip 18 under the field. The row
of five buttons sits in its box at 375 and each one sets the switch and the pick. Staging off: the plain title, no marker, two screens.
Joined check passed. Not judged: motion, sound, and whether the marker reads at a glance.

## v790 (2026-12-31): the one-screen exchange uncrowded; numbers come back on the keypad in review (staged); two pair tunes to hear (staged); the numbers sessions mapped
Tom, two screenshots and four notes: the pair notes going "straight up" (a jingle instead?); "Can I also understand the chapter 2 numbers
format? I don't think we've mapped it out ... more dynamic than it should be in the learning/installing phase ... maybe we need to build
somewhere to work on numbers in different ways"; "The old once exercise was still in the recommended option for entry 3"; "The built and
typed design is clipping into each other". Nothing live changed. The box: 1 `review-shapes`, 2 `prices-hour`, 3 `exchange-one`,
4 `quepasa-note`, 5 `review-numbers`, 6 `pairs-tune`.

- **exchange-one, the crowding (his screenshots):** the choices are centred on a fixed line and their row sat wherever the sentence or the
  reveal ended, so the two met (typed: the reply's words over the first choice; built: the row wedged between the ruled lines and the
  first choice). Now: the joined screen is decided before the reveal is drawn, so the build's own replay row is left out (their row
  replays the whole exchange, as on They answer); the ruled band is hidden once the reply takes the screen; the row takes its place
  22 points under the sentence and `fit()` pushes the choices down by exactly what it needs to leave 18, again after a pick or a note.
- **STAGED `review-numbers`:** in `_lawOther` a number returns one keypad exercise (num_entry plain for chapter 2's numbers, num_pad for
  chapter 1's). Cause of what he saw: "once" is a chapter-2 word session's item, no sentence carries it, so the law gave it the general
  ladder's first rung (the pre-rebuild pick). No return-on-miss for these (the keypad has its own exit).
- **STAGED `pairs-tune`** (pick `pairstune`): `pairsTune(n, kind)`; steps = two up, one back, sol before the top (6: 0 4 2 5 7 12);
  bounce = leaps on the five-note scale (6: 0 7 4 9 7 12). The Test Lab plays each for six and eight pairs (`labTune`). The app cannot set
  a rhythm (a note lands when the learner matches), only the tune's shape. Not judged by Code: sound.
- **The numbers sessions, read from the engine (fresh learner; a slide added to the teaching deck):** Ch 1 Numbers Part 1 = 17 (set, 5
  heard and keyed, numeral board, 5 say-side, 2 bills, 3 in a sentence); Part 2 = 18 (8 runs, 3 bills, 6 in sentences); Ch 2 Numbers past
  ten = 21 (set, 7 tens, board, 5 teens, board, 6 sound-alikes); Prices 1 = 15 (set + 14 heard prices mixing y, con and euros); The hour =
  12 (set, board, 10 heard times); Prices 2 = 15 heard prices. Chapter 2's four = 63 exercises, 59 of them hear-and-key; nothing past ten
  is produced by the learner.

**Checked (preview only, 393 and 375 wide; the voice stood in by a stub):** built: sentence ends 392, their row 414 to 450, choices 472 to
649, Continue at 788, the same after the pick; typed: row 351 to 387, choices from 449; no replay row for the learner's own line in
either; the ruled lines are transparent. once and treinta open the plain keypad in a review run, 1-1 is graded right and Continue
appears; siete and cincuenta open chapter 1's keypad. The tune's notes for 3 to 8 pairs read as designed, and the three-way row flips the
switch and the pick. Six entries, every button inside the box. Staging off: the four new switches read off. Joined check passed.

## v789 (2026-12-31): `rq-clean` SHIPPED; one exchange on one screen, a first cut (staged `exchange-one`); a note for ¿Qué pasa? (staged `quepasa-note`)
Tom: the pasted line "Good to go (v788): 3. ... [rq-clean]", and three notes: (1) a They answer where you type what they said, or type
the translation? (2) "Should we make an exercise that combines answering the first question and then has the response come next? ... it can
feel duplicative when you complete the one exercise and then the sentence is said again ... Think I need to see it built and working to know
for sure"; (3) ¿Qué pasa? is not taught: a Good to know saying it means what happens (what's up, what's going on, what's wrong), or add it
to Help.

- **Shipped:** `rq-clean` (key out of STAGED; the look class stays on).
- **Built, STAGED `exchange-one` (entry 3), a first cut for him to play, not on the design's books:** the three review composers mark a
  build that is followed by its own exchange (`joinNext`). In `resolveCorrect`, a RIGHT such build in a review does not get its
  Continue: `_joinReply` says the line once (`speak` with an end handler; nothing for a listen-and-build), then 0.7 s later says their
  reply, puts its three meanings in the tile bank's place (`.answers` becomes at63) and a "They answer" row with a replay under the built
  sentence (or under the typed line), grades the pick as the exchange's own screen does (recordAnswer in mode reply_hear, the heard list,
  run.wrong, the reply's note), then shows Continue. The next question is flagged `_joinedDone` and `next()` skips it. A wrong build is
  untouched. A 6 s timer shows the choices if the voice never reports its end.
- **Built, STAGED `quepasa-note` (entry 4):** `STAGED_REPLY_NOTES` in config.js; `_replyNoteFor` now serves a reply's note from the pack,
  a lab run, or that staged map. "Word for word: what happens? It can mean what's up, what's going on, or what's wrong." Code's
  sentence from Tom's words; chat's pass owed. Fact: ¿Qué pasa? is heard only (a reply to Necesito ayuda, glossed What's wrong?), no card.
- **(1) is answered, not built** (reply, and the ledger): typing their Spanish tests spelling of lines the app teaches only by ear;
  typing the English cannot be graded fairly. The harder step that already has a seat is the third turn (chapter 2's list).

**Checked (preview only, 393 and 375 wide; the voice stood in by a stub that reports its end):** a tile build and a typed build of
¿Está libre? each stay on screen after a right answer; the voices run you then them; the row sits under the sentence and above the three
choices; a right pick marks the choices, shows the reply's words and Continue; Continue ends the two-question run without serving the
exchange again. The ¿Qué pasa? note draws under the right answer with room to spare. Four entries, every button inside the box, the three
new buttons open lab runs. Staging off: both new switches read off, no note is served, the clean pop-up reads on. Joined check passed.
Not judged: timing, motion and sound on a phone.

## v788 (2026-12-31): Previous sessions recommended, drawn clean (staged `rq-clean`, entry 3)
Tom, with two screenshots of a Memrise sheet: "Can we make the previous sessions recommended pop up look more like this from Memrise? This
looks much cleaner". Nothing live changed. The box: 1 `review-shapes`, 2 `prices-hour`, 3 `rq-clean`.

- A look class only (`html.look-rq-clean`, styles.css); `requiresSheet`'s markup and words are untouched. The banner's box goes; the
  triangle stands alone, centred, 46 px; the title is centred at the scale's 28 in the sheet-title face (Plus Jakarta Sans, checked
  against a real `.sheet-title`), two balanced lines; the sentence (18) and the whisper (13) are centred in a narrower column; the two
  buttons are as they were.
- What was taken from the reference is its arrangement (mark, big centred title, one centred paragraph, one wide button, air), not its
  colours or type.
- Before = the banner he settled on 12/28 (one triangle, big words, left).

**Checked (preview only, 393 and 375 wide):** the class is on with staging on; the title computes to the same face as a sheet title; every
element sits inside the sheet; the sheet is 438 points tall on an 812-point screen; with the switch off the banner, its 17 px title and
left alignment are back, as live; the Test Lab's button opens the picture. Joined check passed.

## v787 (2026-12-31): SEVEN SHIPPED on Tom's ticks: review's law is live
Tom pasted "Good to go (v786)" for `pairs-fill`, `review-law`, `review-board`, `review-miss-back`, `reply-note`, `digame-gloss`,
`listen-anchored`. Shipped exactly those (keys out of STAGED, a SHIPPED line each). Still staged, box renumbered: 1 `review-shapes`,
2 `prices-hour`.

- **Recommended is now the law's:** a board of six first, eight lines each produced once, a reply after every sentence, the last
  exercise a reply; a miss returns once at the end with the hint open.
- **By place and By ask on the live sheet** still hand their lines to the same composer (the visit and the drill are `review-shapes`,
  not ticked), so they too open on a board and play each line once, over that place's or that ask's lines.
- **"Sí, dígame" = "Yes, tell me"** is now in curriculum.js itself (two replies); `applyGlossFixes` and its list are deleted from engine.js.
- **A reply's note** is live as a mechanism; no line carries one until the four Word for word drafts are settled.
- OWED: the teaching deck's recipe slides (done the same hour, see below); housekeeping of the old sides of today's and yesterday's
  switches; chat's answers to the six readings (ledger, v784).

**Checked (preview only, staging OFF):** the seven read on, the two read off; Recommended composes 11 exercises for 8 lines, board of six
first, a reply last, each line once, no hear and pick; a By place pile composes the same way; the pack holds "Yes, tell me" twice and
"Yes, go ahead" nowhere; What did you hear? draws in the pinned layout. Staging on: two entries, every button inside the box.
Joined check passed.

## v786 (2026-12-31): `played-still` WITHDRAWN (a wrong reading); What did you hear? for a word redrawn in today's layout (staged `listen-anchored`, entry 9)
Tom, two more recordings: "Was this once exercise just an old design in general? Why do they selections jump up like that and why doesn't
this one have the pop up vs the other ones we reviewed earlier. Also the slide up does exist in other exercises like this esta libre
listening one so the slide isn't necessarily the problem". Nothing live changed.

**He was right about the slide. MEASURED, both recordings, 60 frames a second:**
- They answer, "No, ocupado" (the layout with pinned answers): the line appears at 1.667 s (top 750), rises to 743 by 1.800 s, and
  stays at 743 to the end. NO step at the end of its transition.
- What did you hear?, "once", a wrong answer this time (the old template): appears 2.700 s (537), rests at 531 from 2.833 s, steps to
  528 at 2.983 s. The same step as the first recording, again 283 ms after it appears.
- Same class, same transition, same kept layer. So v785's rule ("a slide that ends is the swap") was too wide: the step happens in the
  old template only. WHY there is not known. One guess checked and thrown out: the old template's line rests on a whole point (102.0
  in the preview at 393 wide) and the pinned one on a part point (227.55), the opposite of what a rounding cause would need.
- Withdrawn, unshipped: `played-still` (switch, look class, CSS rule, entry). The rise stays everywhere.

**His three questions:**
1. Old design in general? YES. `renderListenChoice` had only the pre-rebuild template, in Words you'll hear and in review alike.
2. Why the choices jump: in that template the speaker row is in the page's flow above the choices; when it gives way to the short
   heard line, everything under it moves up (about 90 points in his recording).
3. Why no pop-up on a wrong answer: by design for the LISTENING exercises (this one and They answer). `q.earReveal`: the word that was
   played is revealed in place with its replay, the right choice turns green, and no sheet opens. Reading and building exercises use
   the sheet. Not a fault, and not tied to the old design.

**Built, STAGED `listen-anchored`:** `renderListenChoice` draws as its sibling for a sentence does (What did you hear? in
`renderReplyHear`): the stage inside `.top`, the choices on the 63% line, the same in-place reveal, the same escape. Expected to remove
the step too, since the pinned layout holds still on his phone; UNPROVEN until he plays it.

**Checked (preview only, 393 wide):** with the switch on the three choices sit at 449, 512 and 575 before and after a right answer and
after a wrong one; the heard line draws inside `.top` and keeps its rise; a wrong answer reveals in place with no sheet; staging off:
the old template, as live. Found: "once" is only in the deck with the staged numbers (`prices-hour`), so the entry's button needs
staging on. Joined check passed.

## v785 (2026-12-31): the heard word fades in where it rests (staged `played-still`, entry 9)
Tom, a recording of What did you hear? on "once": "at 2.2 seconds once shifts up which I think is a bug since it happens after it initially
settles". Nothing live changed.

**MEASURED (the Swift frame tool, 60 frames a second, the word's bright pixels inside x 175-420, y 500-600):**
- 1.883 s: the word appears, top edge at 539 device pixels, and rises as it brightens: 537, 536, 534, 533, 533, 532, 532, 532, 531.
- 2.033 to 2.167 s: it rests at 531 to 564 for eight frames, still brightening a little.
- 2.183 s: it steps to 528 to 561, three device pixels (one point) higher, and stays there to the end of the clip.
- 2.183 s is 300 ms after it appeared: `.played-line`'s own transition (20 ms timeout, then 280 ms of opacity and a 4-point translateY).
  The slide travelled 11 device pixels where 12 were asked, and the last point arrived as one step at the transition's end. The line already
  had `will-change: opacity` (kept layer), so the fade was not the cause: the SLIDE ending was.
- The option "eleven" in the same frames did not move (1158 to 1163 throughout).

**The fix (staged look `played-still`):** `html.look-played-still .played-line { transform: none; transition: opacity 280ms ... }`. No slide;
the line fades in at rest and keeps its layer. The same answer as `reveal-still` (v729). Lost: the 4-point rise. UNPROVEN until his phone.
Test Lab entry 9 opens What did you hear? on "once" twice (`labListen`).

**Seen in the same recording, not asked about and not touched:** when the answer is tapped the three options jump up about 90 points
(the big speaker row gives way to the short line). This is the exercise's pre-rebuild layout, served in a review for a number word.

**Checked (preview only):** with the switch on the line's computed transform is none from its first frame and it transitions opacity
alone; with the class off it starts 4 px low and transitions both, as live. The entry's button sits in its box and opens the lab run.
Joined check passed. The preview shows no animation, so the motion itself is his to judge.

## v784 (2026-12-31): chat's 12/31 build list, STAGED in five switches (review's law, the opening board, the miss that returns, a reply's note, "Yes, tell me")
Tom pasted the whole exchange with chat, both "For Code" blocks included. Nothing live changed. The box is now 1 `review-shapes`,
2 `prices-hour`, 3 `pairs-fill`, 4 `review-law`, 5 `review-board`, 6 `review-miss-back`, 7 `reply-note`, 8 `digame-gloss`.

**Built (lesson.js unless said):**
- `review-law`: `_composeDepth` hands a real review to `_composeLaw` (not a session's rebuild: `scaffoldFirst` and `all` keep the old
  composer). Eight picked lines as before (`_practicePick`). A place sentence: `_lawSentence` (build under 55, typed from 55; the hint
  kept only under 40; note stripped), then `_shapeExchange`. Anything else: `_lawOther`, one form. The last line with a reply is moved to
  the end. The visit and the drill take the same hint and note rules when the switch is on.
- `review-board`: `_lawBoard`: the chapter-1 words the set's sentences carry (not Known, not the thirteen basics), weakest first, six at
  most, filled by `_boardFill`; first in the set; no closing board. Works with the old composer too.
- `review-miss-back`: `finishGrade` calls `lawReturn` on a missed law line: appended once at the end; typed becomes a build, a build
  keeps its tiles, a word becomes its fill in the blank; the hint opens (`hintOpen`, set inside `_attachHint`), the line's note rides it,
  the existing "Second chance, you missed this one" chip shows. A miss on the returned line does not return again.
- `reply-note`: `resolveCorrect` reads a reply's third field (or a lab's `replyNote`) into the Good to know line under the right answer,
  on first hearing (`state.replyNotes`) and after a miss. No reply in the pack carries a note yet.
- `digame-gloss` (engine.js): `applyGlossFixes` sets the pack's two "Sí, dígame" glosses from the switch each time the deck is built.

**Code's readings, put to chat on the ledger:** (1) an ask plays Which one do you say? until it holds, its build after; (2) a holding
word is reviewed inside a met sentence that carries it, and not separately if that sentence is in the set (the sentence's build credits
it); (3) a line outside the rebuilt chapters, and a number, plays the rung its strength carries (a weak number was coming out as a cold
typed answer); (4) a missed REPLY does not bring the line back; (5) a returned line has no second reply, so a review with a miss ends on
the returned line, not on a reply; (6) the drill keeps 12/29's ear build under 40 until chat says.
**For Tom to know:** `review-miss-back` brings back, in review only, the second chance he retired inside a session on 11/4. Own switch.

**Found on the way:** a click in a screen's first moments is swallowed, so a hint cannot be opened by clicking it from code; it is set
directly. (This is also why a test click straight after a render does nothing in the preview.)

**Checked (preview only, made-up record at 90%):** Recommended with all on: a board of six first, 8 lines, 11 exercises (19 or 20 before),
each line once, no hear and pick, the last exercise a reply, the Hint only on lines under 40, no notes. A visit and a drill: a 43 and a
45 line build with no Hint, weak ones with it. A forced miss on a build: one line appended, it draws with the chip and the hint open, a
second miss adds nothing. The Marchando draft note draws under the right answer and fits above the answers. "Sí, dígame" reads Yes,
tell me with the switch on and Yes, go ahead with it off, in both sentences. Eight entries, every button inside the box at 393 and 375,
the three new buttons open lab runs. Staging off: the old composer (19 exercises, rounds, closes on pairs), Yes, go ahead, nothing marked
to return. Joined check passed. Motion and sound were not judged.

## 2026-12-31 (no build): chat's rulings filed; the deck compared with them; the four cards reported
2026-12-31 — Chat: review's law ruled (docs/rulings-1231-review-and-passes.md): one form a line, reply after, board first, written variations only; literal meanings ruled; "Sí, dígame" re-glossed. Tom confirmed the phrasebook, the pass as time, the free taste, and the opening board for Recommended. Open with Tom: whether the visit gets a board. Back from Code: the four cards' current notes. Next: chapter 3's brief.

- Filed: `docs/rulings-1231-review-and-passes.md` (new) and `docs/rulings-1229b-accounts-and-passes.md` (replaced by chat's amended copy; the diff
  is the replay rules out, the phrasebook rule and the pass-as-time section in, as chat described). Five lines added to decisions.md.
- **NOT BUILT YET, and why:** chat's note to Tom says "The For Code blocks from my last two replies still stand as the build instructions".
  Those blocks were not in what Tom pasted. Asked him for them before building §6's five.
- **Tom asked where the teaching deck differs from chat's rulings.** The deck states the app AS BUILT (v782). Against §3's law:
  1. Recommended repeats a line in two or three forms, in rounds. Law: each line produced once.
  2. Recommended serves "What did you hear?" for a sentence under 55 (`_sentenceReviewForms`). Law: never heard and picked in a review.
  3. Recommended ends on a match board made of the chapter-1 words among its eight picks, and only when there are three. Law: it OPENS on
     a board of six built from the words its sentences carry, and ends on a reply.
  4. The hint: the visit and the drill show it on every build under 55. Law: free under 40 only; from 40 it opens after a miss.
  5. A missed line: the law says it returns once at the end, a step easier, hint open. Not built in the visit or the drill as a rule
     (the general requeue is what runs today), and the deck does not mention misses.
  6. A word in Recommended gets two forms. Law: one chapter 1 shape for a weak word; a holding word only inside its sentence.
  7. Open reading for chat: the drill's "Listen, then build it" for a line under 40 (chat's 12/29 table). The law says a sentence is
     built until it holds and the hint is free under 40; it does not say whether the ear build stays.
  The visit's lines, order, one form a word and reply after each sentence already match. The pass rulings are not in the deck.
- Two deck lines were out of date and are corrected: chapter 3's "not decided: where new combinations belong" (ruled: written variations,
  first served in review) and the review slide's "that question is with chat" (ruled).
- **The four candidate lines, as the live pack holds them (chat's §4 asks before any change):**
  - Aquí tiene: a card in Words you'll hear, glossed "Here you go", context "Aquí tiene. Gracias." / "Here you go. Thanks.", NO note.
  - ¿Qué le pongo?: a card in Counter words, glossed "what'll it be?" (not "What can I get you?"), wrong option "anything else?", NO note.
  - Que aproveche: a card in Counter words, glossed "enjoy your meal", wrong option "cheers", NO note.
  - Marchando: NO card in the live pack. It is only heard, as a reply glossed "Coming right up", on eight Counter, Table and Shop
    sentences, and it is one of the eleven stock replies.
  - Beside these: Dígame has its own card in Words you'll hear, glossed "Go ahead / Tell me", context "¿Sí? Dígame." / "Yes? Go ahead.".
    "Sí, dígame" is a reply in two places (Help's Necesito ayuda; the Table's le-pedir line), both glossed "Yes, go ahead".

## v783 (2026-12-31): a record of failed backups (live, beside the Test Lab)
Tom: "yes add a record of failed backups". He had seen "backup FAILED" under Account on Profile and it was gone when he looked again; the
error line is cleared by the next push that succeeds, and nothing kept what had failed or when.

- cloud.js: the push's catch calls `_noteFailedPush(message)` after it sets `cloudLastPushError`. One line per failure: time, the error's
  text (160 characters at most), whether the phone reported being online, the build. The last ten, in localStorage `sts_push_fails`, OUTSIDE
  `sts_state_v1`: nothing is added to the progress record, the push's signature and payload are untouched, and a failure to write the line
  is logged to the console and never thrown. The push's own behaviour (set the error, rethrow) is unchanged.
- Profile, beside the Test Lab under "Your backup:": "Backups that failed on this phone", newest first, or "none recorded (kept from v783 on)".
- Not recorded, as before: a push skipped because the vault could not be read first this session (that is a skip by design, not a failure).

**Checked (preview only):** two made-up failures are kept and read back with time, text and the online flag; the list caps at ten; the
progress record's bytes are identical before and after; with a made-up signed-in account the list draws inside the page at 393 wide, and
reads "none recorded" when empty. The real catch was not exercised (the preview has no account). Joined check passed.

## 2026-12-31 (no build): a page on how the app teaches; two discussions put to chat
Tom: wants "a ppt slide/visual of the differences between chapter 1, chapter 2, and review" (and chapter 3) "showing the exercise sequence
and logic because I feel like I need to be able to rationalize or explain that better"; wants the logic of what a user keeps after payment
ends rethought ("it does seem rather arbitrary"); a Good to know for "Sí, dígame" and Memrise-style literal-meaning notes as an idea; and the
message he saw was on Profile under Account and is gone now.

- **The page:** six slides, made as a deck in his Claude account (https://claude.ai/artifact/UQ8eK4e3nW5chCS24BmgeX, private to him). Every
  count was read from the engine in the preview by composing sessions for a learner who has met nothing: w-counter-1 = 7 present, pairs
  (text), then context_choice and weld alternating (three of the seven by ear), pairs (listening) = 16; sent-counter = 1 present + five
  passes of seven (weld with hint; weld by ear; reply_hear; hear_pick; weld "Say it in Spanish") = 36; w-signs = 23; sent-table = 29;
  sent-paying = 32; asks-1 = 18. Reviews composed on the made-up record: general = 20 exercises for 8 lines, ending on pairs.
- **Facts found for the paywall talk:** the Phrases list draws every lesson in the deck whether played or not, and Read the cards opens for
  every session. So all content is readable and hearable today without playing.
- **The Account message:** the only such line there is "backup FAILED", shown while the last push's error is set and cleared by the next
  push that succeeds (cloud.js). The app keeps no history of failed pushes; offered him a record of them, not built.
- On the ledger for chat: literal-meaning notes, the paywall rethink with Code's POV, the page.

## v782 (2026-12-30): TWO SHIPPED on Tom's ticks; the closing pairs board filled (staged `pairs-fill`)
Tom: the pasted line "Good to go (v781): 2. ... [scenes-rest]; 4. ... [sheet-bloom]", and two notes on a general review.

**Shipped:** `scenes-rest` (the four August scenes are offered nowhere; `scenesOn()` is now always false) and `sheet-bloom`. The Test Lab's
"Scenes: due-mass vs the bar" row is deleted with them. OWED, a quiet build: delete the scene data, the runner and the door code, and the old
sides of the ten switches shipped today.

**His note 2, the pairs board:** "For review I only got libre, ocupado and a la izquierda in matched pairs to finish. This was odd because I
feel like there should be more and was relatively easy because they were from different contexts". Read in `_composeDepth`: the closing
board is made from the chapter-1 words among that review's eight picks, three or more, six at most. Three words came back, so three pairs.
STAGED `pairs-fill` (`_boardFill`): a board under six is filled to six from the same sessions as those words: each word's opposite first
(its card's `wrong`: a la izquierda brings a la derecha), then that session's other met words, weakest first, a session at a time. For his
three words in the preview's record: Libre, Ocupado, a la izquierda, a la derecha, Salida, cerca. Entry 3 has the board straight in
(`labBoard`). A matched pair records as before, so up to three words outside the review's picks are recorded as answered.

**His note 1, "Sí, dígame" glossed "Yes, go ahead":** answered in the reply (a real and very common answer in Spain; the English gloss is
what reads oddly). On the ledger for chat; not changed.

**Still staged, box:** 1 `review-shapes`, 2 `prices-hour`, 3 `pairs-fill`.

**Checked (preview only, 393 wide):** staging on: the board for his three words has six, opens as a lab run, the button sits in its box,
no scenes row in the Test Lab; staging off: the same button gives three (live unchanged), Recommended reads "8 phrases · 8 fading" with no
scene, a tile on the Review sheet holds the sheet (bloom-hold) and lands in its review with no sheet left. Joined check passed.

## v781 (2026-12-30): THREE SHIPPED on Tom's ticks; the row that would not fade (inside staged `sheet-bloom`)
Tom, with two recordings of the staged Review sheet: "paying on review because it wasnt started seems to not be fading down ... the row is
prevalent in the animation"; "for 7. Places i like #2"; and the pasted line "Good to go (v780): 4. ... [mean-anchored]; 6. ... [places-enter];
7. ... [places-words]". He also wrote "for some reason my app is saying my account is backed up also": not acted on; asked him where he saw it
(the app says "backed up" in two places only: the sign-up toast, and the "Your backup:" line beside the Test Lab, shown when an account is
signed in on the phone; his Home in the recordings has no Back up card, which also means an account is signed in).

**Shipped:** `mean-anchored`, `places-enter`, `places-words` as drawing 2 (a small heading "Words and phrases by place" over "Review or go
further in a specific place here."; the other two drawings, the pick `placeshead` and the bar's picker are deleted).

**Still staged, box renumbered:** 1 `review-shapes`, 2 `scenes-rest`, 3 `prices-hour`, 4 `sheet-bloom`.

**Seen in his recordings (21-26-44, By place, a tap on Table; frames every 0.05 s):** Home no longer shows through the sheet (the v780 fix
holds on his phone), and every row fades to nothing from 2.00 s except Paying, which keeps its half strength and stands alone in the light
until 2.20 s. Cause: `.rv-sheet .topic.place-tile[aria-disabled="true"] { opacity: .5 }` (four selectors) outranked
`.sheet-wrap.bloom-hold .sheet > * { opacity: 0 }` (three). The held sheet's rule now carries !important.

**Checked (preview only, 393 wide):** a tile marked not started reads opacity .5 before the tap and 0 in the held sheet, with every other
row; the review still starts and no sheet is left; staging off: the three read on, the heading draws, Tirar in a review draws as a plate,
the place page's Review row runs the transition and lands in its review; `sheet-bloom` reads off. Four entries in the box, no button outside
it. Joined check passed.

## v780 (2026-12-30): three staged from Tom's eight notes; the Review sheet's fade seen in his recording
Tom's notes 12/30 (eight), with a recording of Home's Review sheet. Nothing live changed. Disposition, one line each:
1. scenes-rest left unticked because the Test Lab toast "sounded like the old scene was coming up after review": the toast was mine and
   misleading ("is due but rests"). Reworded to say plainly what Recommended gives with the switch on and off. His tick is still his.
2. Review against sessions, "think through the rationale": POV given in the reply and put to chat on the ledger. Nothing built.
3. Places heading: STAGED `places-words`, three drawings on the screen's bar (pick `placeshead`: a his words as one line, b heading + his
   line, c heading + a shorter line).
4. Adjective screen: the closing line under Neutral takes the hints' style and their 7-point gap (inside staged `intake-short`; words kept).
5. A transition from the Places tab: STAGED `places-enter`. The place page's session rows already bloomed; the Review row and the two buttons
   of Previous sessions recommended started with a cut. Play it anyway has no surface, so the pop-up's card is what grows.
6. The dial behind the Review sheet: STAGED `sheet-bloom` (below).
7. A trip pass and a second trip: POV in the reply, on the ledger for chat (it touches rulings-1229b §2 and §3). Nothing built.
8. Sounds on loading and at a session's start: PINNED. Today the app plays three sounds: correct (24 call sites), wrong (5), win (1).

**The Review sheet, SEEN in the recording** (ScreenRecording 12-30 10-37-29, By place, a tap on Street; frames every 0.05 s):
- 2.95 to 3.10 s: the sheet fades with Home and Home shows THROUGH it: the dial's 18, the Next session tile, the Review row, the tab bar,
  stronger than the sheet's own rows.
- 3.35 s: the session is in, and the top of the By place sheet shows at the foot of the screen (its slide away, visible again once the
  fade class is lifted at 540 ms while the sheet is still leaving until 710 ms).
- Why so clear: `.sheet` is glass (card at 72% over `backdrop-filter`). `.sheet-wrap.bloom-fade` animates the WRAP's opacity, and an
  ancestor with opacity under 1 cuts the blur off from the page behind, so Home shows sharp through the glass.
- The fix (`enterWith` in ui.js): with the switch on, the wrap gets `bloom-hold` in place of `bloom-fade` (only the sheet's children fade;
  the wrap's opacity is never touched), and the sheet is removed whole right after the paint, under the cover.

**Checked (preview only; requestAnimationFrame stood in by a timer so the transition's steps run; motion itself is not visible there):**
the Review row, a By place tile, and both pop-up buttons each run the transition and land in their review or session, with no sheet and no
cover left behind; with the switch on the wrap carries bloom-hold and opacity 1 mid-way; the three headings draw and all four bar buttons
work at 375 and 393; the adjective line matches the two hints (Lato 13, same grey, same left edge, 7 under its pill); seven entries in the
box, every button inside it; staging off: the live line, the live fade, and a live tile still starts its review (this also closes v779's
gap, where the tap could not be played). Joined check passed.

## v779 (2026-12-30): SEVEN SHIPPED on Tom's ticks
Tom pasted the line the Test Lab copies (its first use): "Good to go (v778): 1. Home: the Review sheet, re-cut [review-sheet]; 3. Learn: Sounds
you'll say gets Read the cards [sounds-cards]; 5. Places on Learn, and a place on Stats [places-page]; 6. Learn: the Phrases list, tidied
[phrases-tidy]; 7. Phrases: an open group, drawn plain [phrases-rows]; 9. Which sign?: the signs not picked hold still [plates-still]; 11. Signs:
a voice button after a right answer too [sign-voice]". On the green and red after a wrong pick: "i think its fine then" (no change).

**Shipped (keys out of STAGED, a SHIPPED line each in config.js; code still reads `isStaged`, which is true for a key not in the map):**
`review-sheet`, `sounds-cards`, `places-page`, `phrases-tidy`, `phrases-rows`, `plates-still` (keeps its look class), `sign-voice`.

**NOT ticked, still staged:** `review-shapes`, `scenes-rest`, `prices-hour`, `mean-anchored`. The What changed box is renumbered 1 to 4 in that
order. Consequences on the live build, both as they were before today: (a) a By place or By ask tile on the new sheet starts the ordinary review
of those lines, not a visit or a drill; an ask starts from one met line; (b) Recommended can still name an August scene (in the preview's made-up
record it reads "Scene: Café Paloma · 6 asks"), because `scenes-rest` was not ticked. Asked Tom whether that was meant.

**Checked (preview only, staging OFF, 393 wide):** the seven read on and the four read off; Home's Review opens the new sheet with its three
doors, By place shows seven tiles with a back arrow; Learn's segment says Places and draws seven tiles; an open Phrases group is plain; Sounds
you'll say has nine cards; Read the sign carries the speaker row; the plate class is on; What does this mean? still draws the old way (not
ticked). `startReview` on Table's met lines and on the first ask composes a review with the shapes off. The preview cannot play the tap on a tile
(the opening animation never ends there), so that tap is not proven by me. Staging on: four entries, every button inside the box, and Copy my
ticks reads right. Joined check passed.

**Owed housekeeping (a quiet build):** the old sides of the seven (Topics rows, old place chooser and machine shop chooser, the old Phrases
drawing, the unshaped Stats place list as a first view).

## v778 (2026-12-30): three staged changes from Tom's play of the general review (signs)
Tom 12/30, two recordings and two screenshots of a general review: (1) a wrong answer's sheet has a voice button, a right answer on the same
exercise has none, "Should we change that?"; (2) after a wrong pick "why does the other option show as selecting and is highlighted green and the
red button fades"; (3) "the shaking issue we fixed is happening on the sign exercise too"; (4) "old exercise design within review too for tirar
and cerrado". Nothing live changed.

**Measured first (the Swift frame tools in the scratchpad; 60 frames a second):**
- Which sign? (second recording, tap at 3.20 s): the words on BOTH unpicked plates sat high (top 1501 to 1500, foot 1541 to 1538 device pixels)
  from 3.200 s to 3.383 s, then back. 0.2 s is `.plate`'s own opacity transition. Same cause as v775, and v776's comment had named the plates as
  not covered.
- Read the sign (first recording, Yes / No worded buttons, right answer at 7.95 s): the unpicked "No" did not move by one pixel. dim-still holds.
- The picked button's own press settles 1 pt high for four frames on release in both recordings. Not what Tom reported; not touched.

**Built, all STAGED (three switches, entries 9 to 11 in the What changed box, each with a straight-in button via the new `labSigns`):**
- `plates-still` (a look class): `.choices.plates .plate { will-change: opacity }`. The plate keeps its own layer from the first frame, so the
  fade never swaps page drawing for layer drawing. A plate is drawn with stacked shadows, so dim-still's colour-by-colour fade cannot be copied.
  UNPROVEN until his phone (the preview shows no animation).
- `mean-anchored`: `renderMC` asked whether THIS RUN is a word session; a review never is, so chapter-1 words fell back to the pre-chapter-1
  template (the two screenshots). Now the word's home session decides (`_ch1LessonOf(item)`), plate included.
- `sign-voice`: `renderSignAct` and `renderSignWhich` set `noAudioRow` only when the switch is off, so a right answer's reveal carries the
  speaker and "Tap to hear it again". The timetable exercise keeps none (no Spanish to say).

**Answered, not built (2):** by design since the summer: on a wrong pick the right answer turns green (shown, not selected), the pick turns red
for 0.9 s and then fades so an error is not left glowing; the sheet carries the correction. Offered Tom a staged "red stays until Continue".

**Checked (preview only, 393 and 375 wide, made-up user):** Tirar in a review draws as a plate with choices on the lower line and one reveal;
the speaker row shows after a right answer on both sign exercises and fits above the answers with a three-line situation at 375; plates carry
will-change with the switch on; the three Test Lab buttons sit inside the box and open the right exercises as lab runs; with staging off all
three read off (old template, no speaker row, no class); the joined check passed.

## v777 (2026-12-30): Good to go ticks in the Test Lab (live); a visit says each thing once and never picks by ear (inside staged `review-shapes`)
Tom 12/30: "homes review sheet is good though can we add a way for me to checkmark in the app which one is good to go instead of
typing it out here each time? ALso for review by place, i got two exit sign questions in a row, then two entrada questions which is
very duplicative and easy. Then i got a lot of where is the train station and metro station and pharmacy though i thought we decided
that with a smartphone thats not super necessary? ... are we sure we want to do in the review section the listen to and select the
correct phrase u heard and then do the response directly after it? in review it feels odd, almost duplicative again. it felt better
for at the table when i had to cold produce the full translation and then did the response. but then also at the table i got build
the sentence for a glass of wine then following it i had fill in the blank for a glass of wine (not ideal). Is that something that
needs to differentiate learning a normal session vs review?"
- **Test Lab, live (his tool):** every entry in the What changed box has a "Good to go" tick, kept on his phone
  (`sts_ship_ticks`; a tick for a switch no longer staged is dropped). "Copy my ticks" copies one line naming the ticked entries and
  their switches for him to paste to Code. The app cannot tell Code anything by itself, so a tick ships nothing.
  "homes review sheet is good" was NOT taken as a ship word (the 12/19 rule): he can tick it.
- **Inside `review-shapes`, the visit, on his play:**
  - ONE FORM A WORD. `_composeVisit` pushed every review form of a leading word (two, for a weak word) and, with no turns, they
    landed back to back on the same line: his two exit signs, two entradas, and the glass of wine built then filled in. Now the
    word's last form only, the one that asks most.
  - SAID, NEVER PICKED. A weak sentence got hear and pick and then its exchange: two listen-and-choose beats on one line. A visit's
    sentence is now always produced: the build with the hint under 55, typed from 55. This sets aside the first step of chat's
    12/29 table, on Tom's ear; on the ledger.
  - His question, answered: yes, a session and a review differ. A session brings one line back in several forms on purpose, with
    other lines between. A review should meet each line once. The visit put a word's forms together, which was the composer's fault.
- **The Street lines (where is the station, the metro, the pharmacy):** his memory is right and the record agrees. Trip-notes
  batch 6, "The Street, for a phone in your hand" (notes 1, 23, 28, 29, 30), premise ruled 11/21: three cuts, pointing lines, the
  driver's line, the ride pick-up line. It is NOTED, not built: it stands after the numbers in the queue. The old lines stay until
  then. Nothing changed here.
- Checks (preview, a made-up user): visits to Street, Table and Counter: 8 lines, 14 exercises, each leading word once, no line
  twice running, no hear and pick; on a made-up strong record every sentence is typed. The ticks: 8 entries, 8 ticks, inside the
  box at 375 wide, kept across a redraw, the copied line names the two ticked. Joined check passes.

## v776 (2026-12-29): `dim-still` SHIPPED
Tom 12/29: "yes ship the fix for shake and sounds good on timing thanks for checking". On his phone the fix held ("Great that works
now").
- `dim-still` leaves STAGED; its look stays in LOOK_CLASSES, so the class is on for everyone. Its Test Lab entry and `labTheyAnswer`
  are deleted. The box is 1 to 8.
- **His timing question, answered with no build:** does the reply in They answer always wait the same after the first voice? In the
  code: your line, the voice's end event, a fixed 700 ms, then the reply; one path for sessions, visits and drills. Measured from the
  sound of his second recording, five exchanges: 0.98, 1.01, 0.96, 0.99, 0.97 s of silence between the voices. About one second
  every time; the 0.3 s over the 700 ms is the phone's own.
- Checks: staging OFF after a reload, the class is on <html> and a dimmed option reads opacity 1 with its colours at 40%. Joined
  check passes.

## v775 (2026-12-29): the options not picked fade where they stand (STAGED `dim-still`)
Tom 12/29, a 4 s recording of They answer: "I noticed that when I press the right selection, right after it the other two buttons
shake. Can we fix that".
- **MEASURED before naming a cause** (the recording, 60 frames a second, 1180 x 2556, read frame by frame with a small Swift tool:
  the bounding box and weighted centre of each option's text). Until 1.200 s the three options hold still (text tops 1402, 1595,
  1786). The picked one is pressed from 1.033 (down 3 px). At **1.217** the two others begin to fade (brightness 248 falls to 193)
  and in that same frame their text is **3 px higher** (1399, 1783). It stays 3 px high through the fade and at **1.517** drops back
  to 1402 and 1786. 3 device pixels is one point; 1.217 to 1.517 is 0.300 s.
- **THE CAUSE:** `.choice { transition: ... opacity 300ms ... }` with `.choice.dim { opacity: .4 }`. For exactly as long as the
  opacity is animating, the iPhone draws the button on its own layer, one point off where the page draws it. The iPhone part-point
  rule (12/14), on a fade this time. (The picked button shows the same one point for its 0.12 s press release; he did not raise it
  and it is left alone.)
- **THE FIX, staged `dim-still` (`look-dim-still`):** the element's opacity is never touched. The dimmed button's own colours go to
  40% (text, edge, ground, and its ledge through a new `--shadow-dim`), and the transition list is color, border-color, background,
  box-shadow: all drawn on the page, no layer. Plain worded options in every exercise that uses `.choices .choice`. NOT covered: the
  sign plates and the odd-one-out grid, which hold drawings a text colour cannot fade.
- Test Lab entry 1 with the reason and the measurement, and "Play They answer": three exchanges on met lines as a lab run
  (`labTheyAnswer`). The box is 1 to 9.
- Checks (preview, which cannot show motion or an iPhone's layers): After, the dimmed option reads opacity 1, colours at 40%, no
  opacity in its transition list, no will-change, not moved; Before and After look the same side by side; the lab run plays. Staging
  OFF: no class on <html>, a dimmed option is opacity .4 as live. UNPROVEN until his phone. Joined check passes.

## v774 (2026-12-29): chat's replies applied (inside the staged switches)
2026-12-29 — Chat: v773's four readings passed; the place page's words passed with one change ("1 due" on the tile); the guard stays
one sentence (Tom). Free ceiling noted at 78, which reads Strong: with Tom for when the pass switch is built. The audit report's five
asks closed, no ruling changed. Still owed to chat: nothing. Next: chapter 3's brief. (docs/rulings-1229c-ledger-replies.md)
- The place tile's line reads "13 of 50 met · 1 due" on Learn's Places and on Home's By place list (it said "1 to review").
- The two words that may lead a visit are WEAK ones, under 40 (I had under 55). A word between 40 and 55 is reviewed inside its
  sentence.
- Chat's condition on the daily pick, "one place at a time, in the order picked, not interleaved", is how it was already built:
  the composer takes each place's sentences in turn. Read back: Table then Counter gives every Table line before any Counter line.
- No change from the audit report: the cross-place rows stay struck, no card moves, no row keyed to the profile.
- Checks (preview, a made-up user): the tile line on both screens; a visit's leading words all under 40; a two-place pick in
  order. Joined check passes.

## v773 (2026-12-29): chat's review shapes built (STAGED `review-shapes`, `sounds-cards`); cross-place requirement rows struck; chat's words applied
2026-12-29 — Chat: review shapes ruled (docs/rulings-1229-review-shapes.md): by place as a visit, by ask as a learner's drill, scenes
retired, cross-place requirement rows struck, the guard as advice accepted, voice pass on the review sheet, Stats sheet, guard, and
Profile words, Sounds reference is its cards sheet. With Tom: the account step (now settled by rulings-1229b: optional, "Not now").
Owed to chat: docs/report-1228-requires-audit.md, for its five asks. Back from Code: whether Sounds you'll say has Read the cards.
- **STAGED `review-shapes`** (lesson.js: `_composeVisit`, `_composeAskDrill`, `askDrillPick`, `_composeChosen`; `startReview` takes
  `opts.shape`). BY PLACE, a visit: the engine's pick over the place's met lines; at most two words under 55 first, in chapter 1's
  shapes; then sentences in pack order, each in ONE form by its strength (hear and pick under 40, the build with the hint from 40,
  typed from 55) with its exchange straight after; no turns, no closing board; eight lines. BY ASK, a drill: up to eight met
  sentences on the ask, weakest first, three from one place at most while another has some; the ear build under 40, the build with
  the place named from 40, typed from 55; no hear and pick; exchanges on up to three lines from different places, the last line
  always one of them; an ask with fewer than three met lines shows its count and does not start. The DAILY PICK passes its places in
  the order picked and takes the visit's shape (words first, then the seats shared round the places). Called from Home's sheet (both
  lists), Learn's place page and the daily pick.
  Code's readings, back to chat: "weak" is under 40 and "holds" is 55 and over (the review's own lines); a place with no sentence met
  yet gets the general set over its words (a visit needs a sentence); across several places the two words lead the whole run.
- **STAGED `sounds-cards`**: BACK FROM CODE, the answer is NO: Sounds you'll say was the one session with no Read the cards
  (`_sessionCards` returned nothing for a sounds session). Per chat's "if it does not, it gets one": its drawer ends in Read the
  cards and the sheet has the nine sounds, each with its letters, its example word (the letter in gold) beside a speaker, how it is
  said, its meaning, its rule and its two more words. All from the pack; nothing written.
- **LIVE, pack data (chat §4):** `PACK_REQUIRES` now holds chat's table only. Every AUDIT row naming another place's session is
  struck; Help is Help words alone; Paying keeps its number rows. The shipped guard therefore fires for less.
- **LIVE, chat's words on the shipped guard:** "uses words from N sessions you haven't played" (and "from X, which you haven't
  played"). Chat's second sentence ("The first is ...") is left off, on Tom's 12/28 ear; the button names it.
- **Inside staged `review-sheet`:** Recommended's line reads "8 phrases · 7 fading"; "machine phrase" becomes "sentence".
- **Scenes:** chat retired the four for good. `scenes-rest` stays staged for Tom's word; when it ships, the scene data, the runner,
  the door and the Test Lab's scenes row are to be deleted.
- **The two v708 calls ("both yes") are already how it works:** the tile is the plan's own again once a session is finished after
  the pick (`pickState().done`), and a pick started and left has no finished session, so it is not spent.
- The box is 1 to 8: the Review sheet, the review shapes, the Sounds cards, the scenes, places, Phrases tidied, Phrases plain, numbers.
- A fault my own test caught and I fixed before it went out: an ask with nothing met composed a drill from EVERYTHING (the picker
  reads an empty pile as "no pile"). Both composers now return nothing for an empty pile.
- Checks (preview only, 393x852, a made-up user at 90% whose lines are all weak; no motion seen): a visit to the Table read back:
  two weak words first, six sentences in pack order, one form each, every one answered straight after, ending on an exchange, 16
  exercises, no board; a drill on ¿Tiene ___?: 8 of 12 lines, 3/3/1/1 by place, no hear and pick, three exchanges at three places,
  ending on one, 11 exercises, the place on every build; Necesito (none met) gives nothing and its tile waits; the daily pick on
  two places in the visit's shape; with the switch on Before the same tap gives the general set taking turns (24); a tile on Home's
  sheet starts the shaped run; a lab visit from the box starts and records nothing. The Sounds sheet: nine cards, nine speakers.
  NOT seen: the typed and build forms inside a shape (this record had no line strong enough), and none of it on a phone.
  Staging OFF after a reload: the general set, the old Recommended line, no Sounds sheet; the struck requirements and the guard's
  new sentence are live. Joined check (30 files) passes. Console: only the old errors.

## 2026-12-29 (no build): accounts, passes and the paywall decided in outline
2026-12-29 — Chat with Tom: accounts, passes, and the paywall decided in outline (docs/rulings-1229b-accounts-and-passes.md). Nothing
built; the paywall is not being implemented yet. Passes confirmed (week, trip, year; free trip days). Open: whether the year renews.
Next when called: the pass switch with grants by account, so the free and lapsed states can be played.
- **Changes what Code was holding:** accounts are OPTIONAL (Tom's 12/28 "everyone should have to create an account" is withdrawn):
  asked last in the intake with "Not now", again at the end of chapter 1 and at purchase. So Home's Back up card and Profile's plain
  Account row stay as they are. The account step, its consent box, the dietary consent line, in-app deletion, the policy and a real
  sign-up sender all travel with the intake, which still waits on chapter 3.
- **Measured for chat's open item 3** (the ceiling for a free user), in the preview on a made-up record with every chapter 1 line at
  full strength, nothing else met, place weights on, the number sessions on: Coverage reads **45** (46 with The asks · Part 1). With
  Retention and Recency both perfect that is Readiness **78, Strong**. Tripfluent starts at 85 and needs Coverage of 62.5, as chat
  worked out (the formula is 0.40 coverage + 0.40 retention + 0.20 recency in scoring.js). Everything met reads 97 and 99.
- **Found while reading it:** the app has no account deletion today. Profile's Reset all progress clears this phone and never
  touches the server copy. Compliance item 3 is a real piece of work (a server function as well as a button).
- **NOT RECEIVED:** this file says it supersedes §8 of docs/rulings-1229-review-shapes.md. That file is not on the Desktop and not
  in the repo, so the review shapes (by ask, by place, the scenes) are still unbuilt and unread by Code.

## v772 (2026-12-28): the previous-sessions pop-up SHIPPED; the August scenes rest (STAGED `scenes-rest`)
Tom 12/28: "Recommended is currently recommending some sessions that are old scenes with old exercises and all. Let's remove. Didn't
we build new scenes that should be showing up. The previous sessions recommended pop up is good to go now. We might need to determine
session/exercise structure for review by section. Like by ask, maybe by place too."
- **SHIPPED `requires-guard`** ("good to go", his ship word as on 12/19): out of STAGED; its box entry is deleted; its picture stays
  on the shelf. Live for everyone: a Learn row whose session has unplayed requirements opens the sheet (banner, one sentence with
  the name in bold, the Known whisper, Play <earlier session>, Play it anyway). `PACK_REQUIRES` keeps chat's table plus the AUDIT
  rows, which chat has not yet answered.
- **THE ANSWER ON SCENES:** no new scene was ever built. The pack's four (Café Paloma, Rosa's, The Corner, Toni's Bar) were written
  8/19 to 9/3, before the chapters: old beat kinds (bare-tile welds, overheard times, sign cards) and lines that are mostly not the
  chapters' lines. What was built since is the sentence review (hear and pick, build, the exchange). The 11/21 ruling, "scenes are
  composed visits inside review", has not been written or built.
- **STAGED `scenes-rest`:** `scenesOn()` in lesson.js; `sceneReady()` returns nothing and `startReview()`'s open door skips the scene
  when it is on. One gate answers all three callers: Recommended's line and tap, Home's tile ("Scene: X is ready"), the Review
  button. The scenes' data stays in the pack. The Test Lab's own scenes row still plays one.
- **NOT built, on the ledger for chat:** what a review by ask and a review by place should consist of. Today both are the general
  review over a different pile: up to 8 lines, weakest and most overdue first, each in two or three forms by its strength (hear it
  and pick the meaning while weak; build it with the hint, or typed once it holds; then the exchange), taken in turns.
- The box is 1 to 6: the Review sheet, the scenes, places, Phrases tidied, Phrases plain, the numbers.
- Checks (preview only, 393x852, a made-up user at 90%): a scene made due in memory; Before: `sceneReady()` gives Café Paloma, the
  sheet's line reads "Scene: Café Paloma · 6 asks", the open door starts the scene; After: nothing, "8 items: 8 fading", the open
  door starts a review of 19 exercises. The entry's button reads the record. Staging OFF after a reload: the guard is live (with one
  session unplayed in memory, Table sentences · Part 1 opened the sheet naming Bathroom words; Play it anyway started the tapped
  session; a session with nothing unplayed before it started with no sheet); scenes still offered live; the old Review sheet.
  Joined check passes. Console: only the old errors.

## v771 (2026-12-28): Home's Review sheet re-cut (STAGED `review-sheet`); the banner and the loaf SETTLED; the pop-up's sentence made readable
Tom 12/28: "i like one triangle big words but for some reason the next block of words doesnt really feel super readable after. Should
we be bolding the session names?"; "i like the loaf of bread for the icon"; and of Home's Review: "It still shows machine shop which
is outdated. If we click by place it should be similar to the places tab visuals now. i think we need a back button ... Instead of
machine shop do we want to make a way to review just the asks in different forms? under recommended should it be one option or
multiple kinds recommended. Lets think through that".
- **Settled (picks, not ship words):** the banner is `rq-big` (the pane drawing and the pick `rqlook` deleted); the dietary row's
  mark is `loaf` (`wheat` and the pick `dieticon` deleted).
- **The pop-up's sentence:** one sentence, the session's name in bold and full text colour inside the grey line ("**Table
  sentences · Part 1** uses words taught in 11 sessions you have not played."); the first session needed is named once, on the
  button. Before, three dotted session names ran together in one grey paragraph.
- **FOUND:** the machine shop row has been dead for every learner. `machineShopLessons()` wants a lesson with `machines` or `frame`,
  and the deck holds none (read from the built deck: an empty list), so the row always read "Meet a machine first".
- **STAGED `review-sheet`** (`reviewSheet(view)` in screen-home.js; `practiceChooser` hands over to it): one sheet whose content is
  redrawn in place for three views, so going in and back never slides the sheet away.
  - The doors: Recommended (unchanged: the engine's pick or a ready scene, with its caret to the words due), the label "Or choose",
    By place, By ask. No machine shop.
  - By place: a back arrow; Learn's place tiles (icon, name, "50 of 50 met · 1 to review"; a place with nothing met is dim and does
    nothing; Known says so) and the dietary row with the loaf. A tap reviews what is met there.
  - By ask (new): `reviewAsks()` reads the eight asks from the sessions flagged `asks` and, for each, the sentences whose `frame` is
    that ask, at any place. A tile shows the ask, its English and "12 of 14 met"; a tap reviews the met ones. Met lines only, so it
    sits inside chat's 12/28 rule and needs no new exercise.
- **Code's view, given to Tom:** Recommended stays ONE (a list of recommendations is a menu; the tile is the app's voice and this
  button is the learner's own door, his 10/3 rule). By ask is the honest successor of the machine shop: the same ask across places.
  Scenes stay inside Recommended. Variations wait for the first batch that has one (chat 12/28).
- The box is 1 to 6: the Review sheet, places, the pop-up, Phrases tidied, Phrases plain, the numbers.
- Checks (preview only, 393x852, a made-up user at 90% of the pack): the three views by eye; the sheet element is the same one
  across views; with `startReview` stubbed, ¿Tiene ___? started 12 sentences all of frame `tiene`, Table 50 lines, Your dietary
  lines 9, Recommended the engine's own; a dim ask (Necesito, none met) started nothing; the caret opened 8 words due; Before is the
  live sheet with its machine shop row. The pop-up: `rq-big`, one bold name in full text colour. No button cut in the box or the
  shelf; the three Test Lab buttons open their views. Staging OFF after a reload: the live sheet, unchanged. Joined check passes.
  Console: only the old errors.

## v770 (2026-12-28): the banner in two drawings to compare; a loaf and a wheat ear for the dietary row (STAGED)
Tom 12/28: "Never mind I don't think I like the second caution triangle. I also wanted a banner more similar to what the trip profile
is showing. Regarding icon vs words. Can I see the trip profile like option and the current option with 1 triangle where the words are
larger to fill the rest of the space on that line available for text. And the bread icon almost looks like a t-shirt should we add
some other lines to distinguish it or maybe add a wheat symbol too".
- **Banner, pick `rqlook` (default `pane`):** one caution mark again. `rq-pane`: the mark fills the banner's left end top to bottom
  (a 56 pane, dark on gold), as the flag fills the Trip profile tile; the words at 16 beside it. `rq-big`: the tinted banner with one
  mark and the words at `min(4.6vw, 21px)` on one line. MY SLIP, caught in the check: the first size (5.05vw) ran past the right
  edge at 375 and was cut; I had estimated the words' width. Measured it (15.2 wide per point of size) and set 4.6vw: 262 wide at
  375 with 8 spare beyond the padding. Both drawings are one line at 375 and 393.
- **Dietary row, pick `dieticon` (default `loaf`):** `loaf` (a domed loaf on a flat base with three scored lines) and `wheat` (an
  ear); the slice (`bread`) is deleted. Compared at 84 and 24 beside fork-knife and coffee; on its tile.
- Test Lab: entry 2 has a button for each banner (each sets the pick and opens the picture); entry 1's Show me bar has Loaf / Wheat.
  Each tapped in the preview; no button cut in the box or the bars.
- Joined check passes. Console: only the old errors. Nothing live changed.

## v769 (2026-12-28): the pop-up's banner centred with a caution mark at each end; a slice of bread for the dietary row (STAGED)
Tom 12/28: "For the banner lets center the words and add another caution icon on the right side too. Instead of a carrot can we do a
slice or loaf of bread".
- `.rq-banner`: mark, title, mark; the title takes the middle and is centred. Measured at 375 wide, the narrow case: one line, the
  two marks 13 from each end, the words centred to the point (0 off), 17 clear of each mark. At 393: one line.
- `bread` drawn in ui.js (a slice: a domed top with shoulders over a square body, the 16 stroke of the hand-made icons); `carrot`
  deleted. Compared by eye at 96 and 24 beside fork-knife and coffee, and on its tile under Paying.
- Joined check passes. Console: only the old errors. Nothing live changed.

## v768 (2026-12-28): Phrases SETTLED on Plain; the pop-up as a banner with Play it anyway; a carrot for the dietary row (all STAGED)
Tom 12/28: "i like the plain design for phrases"; "for previous sessions recommended. Can we make that more of a banner with the
caution icon on the left of the banner. THen for the next lines have them left justified"; "are we sure your dietary lines should just
be a bookmark icon? is there an ingredient icon?"; "And yea i guess the not now for previous recommended sessions should be play it
anyway".
- **`phrases-rows` settled on Plain** (a pick, not a ship word): the class is always `pbl-plain`; One card and Compact, the pick
  `pblook` and its buttons are deleted. Entry 4 reads "(settled)".
- **The pop-up (inside `requires-guard`):** a gold banner (`.rq-banner`: the caution mark at its left, then "Previous sessions
  recommended" at 15, one line) and, under it, the sentence and the whisper left-aligned; then Play <earlier session> big and
  **Play it anyway** quiet, which starts the session that was tapped. "Not now" is gone; a tap outside closes the sheet. THE GUARD
  NOW RECOMMENDS AND DOES NOT STOP ANYONE: this is Tom's call over my first cut (no way on) and it loosens chat's 12/28 "going ahead
  only through what must come first" on Journey; on the ledger for chat to note. A place's page still offers only the first session
  in the chain.
- **The dietary row's mark:** there was no ingredient icon in the set, so `carrot` is drawn in ui.js in the outlined hand of the
  hand-made icons beside it (15 stroke on the 256 box, scaled to fill the box as its neighbours do). It replaces the bookmark.
- Checks (preview only, 393x852, a made-up user): the banner's order and alignment read back (mark left of the title, title one line
  19 tall in a 46 banner, sentence and whisper `start`); with `startLesson` stubbed, Play started `w-bathroom`, Play it anyway started
  `sent-table`, a tap outside closed it and started nothing; the shelf's picture starts nothing and saves nothing; Phrases reads
  `pbl-plain` even with an old Compact pick stored; no drawing buttons left; no button cut in the box or the shelf; the carrot by
  eye at 96 and 24 beside fork-knife and coffee, and on its tile. Staging OFF after a reload: Phrases and Topics as live.
  Joined check passes. Console: only the old errors.

## v767 (2026-12-28): Full list on Learn's place page; the pop-up re-laid; the open Phrases group in three drawings (all STAGED)
Tom 12/28, with two screenshots: "we can include the full list within places in the learn tab, that should have been kept at the
bottom. it also works in stats too. Its relevant for both"; "I feel like the design when sessions are open in phrases could be
improved, can u show me some options"; "the previous sessions recommended looks oddly bunched to the left and the whisper should still
be above the button. Please fix".
- **Full list on Learn (inside `places-page`):** the same button at the foot of the place page, opening the same list, with
  `{ noRate: true }` so its top line is "13 of 50 met." and no rate (Learn carries no rates; Stats' copy keeps its rate line).
- **The pop-up (inside `requires-guard`):** the mark sits over the title, everything is centred, the title is one line at 393
  (26 tall), and the order is mark, title, sentence, whisper, Play, Not now. `.rq-sheet`.
- **NEW STAGED `phrases-rows`**, pick `pblook` (class `pbl-card` / `pbl-plain` / `pbl-compact` on `#pb-list`; CSS only, the rows'
  markup is unchanged). In all three: no rail down the left, no card per phrase, thin lines between phrases, the speaker as a plain
  gold mark with its 44 tap box kept. One card: the rows in a card joined under the group's name. Plain: no card. Compact: one
  card, the Spanish and the English on one line where they fit (a words row is 45 tall against 68 live; a long sentence drops its
  English under it). A pick redraws Phrases where it stands.
- The box is 1 to 5: places, the pop-up, the Phrases list tidied, the open group's drawings, the numbers.
- Checks (preview only, 393x852, a made-up user): the three drawings on First words and on Counter sentences, by eye; row heights
  63 / 63 / 45; the speaker's box 44 in each; no sideways scroll; each drawing tapped from the Show me bar with both groups still
  open; Before is the live look (rail 2, dark cards). The pop-up's order and one-line centred title. Full list last on Learn's page,
  117 rows under three heads, "13 of 50 met." with and without answers on record; Stats' copy reads the rate. No button cut in the
  box or the bar. Staging OFF after a reload: Phrases as live (68-tall dark rows, the rail). Joined check passes. Console: only the
  old errors.

## v766 (2026-12-28): Tom's play of v765: Stats gets its own place sheet by session; Learn's place page is learning only; the guard reworded; a standing shelf of screens in the Test Lab (all STAGED but the shelf)
Tom 12/28: "Really like how the new places screens are looking." Then: "i dont think clicking a place on the stats tab should take
you to a learning journey ... shouldnt it first show something like success rate by session and show whats been met that way? And
then below that we can have the what you hear button. Though are we sure it should be labeled what you hear? ... Shouldnt it be
something like full word and phrases list. ideally something simpler"; "Are we sure we should be including the stats under learn >
places too? Im leaning to we shouldnt be blending the use of each tab"; "the title shouldnt be 'First: First words - Part 1'. It
should read something like 'Previous Sessions Recommended' or something with maybe some caution or alert icon"; the Known line "more
of a whisper"; "lets just say at the top 'Not started'"; and the Test Lab: "move the walk the intake test lab into a section that i
can go back to whenever i need to see specific user journeys ... And we should group these too".
- **Stats (inside `places-page`):** a place tile opens `statsPlaceBySession(p)`, a sheet: the place's line, then "By session", one
  row per session (its title, "6 of 6 met", and its rate, Known, Not played, or a dash), then the button Full list ("Every word and
  phrase here"), which opens the list of every line as before. A session's rate is counted from its own plays in `state.sessions`
  (a review cannot be given to one session) and shows from `SESSION_RATE_MIN` = 10 answers. Stats no longer opens Learn's page.
- **Learn's place page:** no rate and no "What you hear" row. Its top line is "Not started", "N of M met", or the Known line.
- **Guard sheet:** title "Previous sessions recommended" beside the `warning` icon in gold; body one sentence ("Table sentences ·
  Part 1 uses words taught in 3 sessions you have not played. The first is Bathroom words." or, for one, "... taught in X, which
  you have not played."); Play big, Not now quiet; the Known line small and centred under the buttons (`.rq-whisper`, 11).
  STILL no "play it anyway": the title now says recommended and the sheet does not let you go on, which do not agree. Asked of Tom.
- **Test Lab, LIVE (not staged; it is his tool):** `screensBox()`, "Screens to revisit", under the What changed box. Journeys: Walk
  the intake, the adjective screen, the chapters page, the goal page at seven distances, the first open after a trip
  (`returnFlow(rec, { preview: true })` on his last trip, or `_madeUpTrip()`). Hints and pop-ups: the Learn slide, the Known screen,
  Previous sessions recommended, BY TODAY on a made-up plan. As someone new: Table, Paying, Help. The box entries for `intake-short`,
  `pace-daily` and `known-reminder` are deleted (settled, waiting for chapter 3); their switches show in the staging list. The box
  is 1 to 4: places, the guard, the Phrases list, the numbers.
- NOT built, answered in words: where Sounds you'll say should live now it is out of the Phrases list (the session is still on
  Journey; a pronunciation section is on the ledger for chat).
- Checks (preview only, 393x852, a made-up user): the Stats sheet for Table (rows, Not played dimmed, Full list opens 117 rows
  under three heads) and for Shop ("Not started"); with two made-up session records in memory, 94% on a session with 18 answers and a
  dash on one with 6, the place's line 96%; Learn's page reads "13 of 50 met" / "Not started", no What you hear; the guard's title,
  icon, sentence, whisper at 11; the shelf: 18 buttons, none cut at 393; the after-trip screens on a made-up trip walk three steps
  and return to Profile; the Known screen, the guard picture, BY TODAY, Help for someone new ("Needed before Help words."), the
  chapters page each open and return; `sts_state_v1` byte-identical after all of it. Staging OFF after a reload: Stats opens the old
  list with the old Not started line, no guard, the shelf is there. Joined check (30 files) passes. Console: only the old errors.

## v765 (2026-12-28): the header and Profile round SHIPPED (six); Places, the place page, the requirements guard and the Phrases list STAGED
2026-12-28 — Chat: going ahead by place ruled (docs/rulings-1228-places.md): the session/review rule ratified, with "new" defined so
variations stay in review (12/22 stands); requirements by one test, as pack data; Topics renamed Places; Phrases list capitalized,
Sounds carriers out. Back from Code: the audit of the requirements table (docs/report-1228-requires-audit.md). With Tom: two draft
lines ("Needed before Table sentences." and the Places intro), Home's Review with no sheet, the shared place page.
Tom 12/28: "Yes ship the header and profile round." "yes i agree with shouldnt mix new lines and met lines unless planned in the
learning journey. Yes aligned with a place page." "i think its okay if someone goes to drill specific topics but i dont want them to
jump into sesions they arent prepared for ... We may need to make popups if people havent completed pre-requisite sessions if we dont
want to restrict them."
- **SHIPPED, six:** `flame-home`, `tab-titles`, `sub-bar`, `back-where`, `profile-sections`, `profile-no-title` leave STAGED (their
  looks stay in LOOK_CLASSES, so what ships is what he played). Their Test Lab entries and the helpers `_profSeg`, `_headSeg` are
  deleted. The old sides of `renderProfile` and the old Topics rows are now dead code, to delete in a quiet build.
- **`PACK_REQUIRES`** (curriculum.js, pack data): chat's table as ruled, plus what the test found beyond it, each marked AUDIT.
  `sessionRequires(l)` (screen-learn.js) follows the chain; `unmetRequires(l)` drops what is played or Known; an id the deck does
  not hold is passed over (the number sessions exist only with prices-hour on).
- **STAGED `places-page`:** the segment reads Places; six tiles with the Stats icon and one line ("13 of 50 met · 1 to review"; no
  percentage, so Learn and Stats stop showing two different numbers for one place); the dietary row drawn the same way under them.
  `renderPlacePage(key)`: back arrow, icon, name; the Stats sheet's own summary line; Review (met lines, with how many are due);
  Go further here: `placeNext(pl)`, one session, the first unplayed in the chain, with "Needed before <session>." when it is not the
  place's own; Sessions here: the place's sessions as Journey's own rows (`_lessonRow`: a tap plays, the caret reads the cards);
  What you hear: a count, the list one tap further. Stats' place tiles open the same page (`statsPlaceSheet`), so the list of every
  line is gone under this switch. `placePageMock(key)` draws it for someone who has played nothing (state swapped in memory only).
- **STAGED `requires-guard`:** a Learn row whose session has unplayed requirements opens `requiresSheet`: "First: <session>", one
  sentence, Play as the big button, Not now. No "play it anyway": the way past is Known. Its own sheet, since confirmSheet makes
  Cancel the big button.
- **STAGED `phrases-tidy`:** capital first letter on the Spanish and the English of every entry (display only), no Sounds you'll say
  group, each phrase once (first session that holds it; groups left empty are not drawn).
- The box is 1 to 7: Places and the page, the guard, the Phrases list, then the intake, BY TODAY, the Known screen, the numbers.
- NOT built: Home's Review with no sheet (Tom has not answered it); the dietary word "gluten" as a requirement for Counter and Shop
  (a fixed table cannot see the profile; reported to chat); required account step (intake).
- Checks (preview only, 393x852, a made-up user with 12 sessions played; no motion seen): the requirement chain for fourteen
  sessions read back; `placeNext` for the six places; the Places tiles; Table's page as that user and as someone new (First words
  offered, "Needed before Table words · Part 1."), state unchanged after the picture; the guard on Table sentences · Part 1 from
  Journey (three sessions named, nothing started, Not now returns), and its Test Lab picture (starts nothing, state byte-identical);
  a place opened from Stats returns to Stats, from Learn to Learn's Places; What you hear opens its list; Phrases: 30 groups to 26,
  no lower-case first letter, no Sounds group; Before / After from the Show me bars. Staging OFF after a reload: the six read
  shipped and the three staged read off; Home keeps its bar, flame and Back up card; Learn has the shrinking name in Plus Jakarta
  Sans on the grey band, the segment still says Topics with the old rows; Stats' place tile opens the old list; Profile is in
  sections with no title; Your trips has no Tripfluent bar and goes back to Profile; a tab opens at its top.
  Joined check (30 files) passes. Console: only the old errors.

## v764 (2026-12-28): the header's band SETTLED on the soft grey (inside `tab-titles`, STAGED)
Tom 12/28: "lets move forward with grey soft". A pick, not a ship word: `tab-titles` stays staged.
- The band behind the name is the tab bar's grey over the ground with a soft lower edge (a mask), rising 20 with the shrinking word.
  Deleted: the black, the grey with a line, the grey lit from below, the grey with its own glow; the classes `tb-*`, `TT_BANDS`,
  `tabTitleBand()`, the pick `ttband` and its buttons. Entry 2 reads "(settled)" and has only Before / After.
- `tab-titles` is now one drawing with nothing left to choose: left name, shrinking over 80 of scroll, soft grey band.
- Checks (preview only, 393x852; no motion seen): with an old `ttband` pick of glow still stored, the band is the grey with the mask
  and no line or glow; the word 33, 25.3, 17.7, 17.7 at 0, 40, 80, 200 and the band up 0, 10, 20, 20; no colour buttons left in the
  box or on the bar; Before / After still flip the live bar. Staging OFF after a reload: Learn and Profile as live.
  Joined check (30 files) passes. Console: only the old errors.
- Where the header / Profile round stands, all staged: 1 flame-home, 2 tab-titles (settled), 3 profile-sections, 4 profile-no-title
  (settled), 5 sub-bar (no answer yet), 6 back-where (his bug; no word yet that it works on his phone). No ship word given for any.

## v763 (2026-12-28): Test Lab fix: a long row of option buttons wraps (two of the five band colours could not be reached)
Tom 12/28: "i think the 2 other selections for grey are cut off to select in the test lab because the line doesnt wrap to a second line".
- Cause: `_optSeg`'s row was `flex:none`, so it could not shrink and its own wrap never happened; five buttons ran past the right
  edge. My miss in v762: I checked that each colour drew, by setting the pick in code, and never checked the buttons could be tapped.
- Fix: the row may shrink (`flex:0 1 auto; min-width:0; max-width:100%`) and wraps. The five names are shortened (Black / Grey, line /
  Grey, soft / Grey, lit / Grey, glow) so they take two rows, and the Show me bar's line is one sentence, so the bar covers less.
- Checks (preview, 393 and 375 wide): every button in the What changed box (53) and on the Show me bar lies inside its box; each of
  the five was tapped on the bar and set its colour; the walk's bar on the goal page is unchanged; no sideways scroll.
  Joined check (30 files) passes. Console: only the old errors.

## v762 (2026-12-28): the header SETTLED on the left name that shrinks, at half the first speed; five band colours to compare (inside `tab-titles`, STAGED)
Tom 12/28: "50% slower with left shrinks is the move! Lets also test out different colors of the shadow bar that pops up on scroll
too. Its very black. Is there a grey color similar to the rest of the app design that we can try. Im also thinking of an option that
may have the glow with it but im unsure if its going to conflict with the bottom corner light source design. Any thoughts there or
options we can try?"
- **Settled (a pick, not a ship word):** `tab-titles` is the left name that shrinks over 80 of scroll (`TT.over`). Deleted: the
  stays-big and first-cut drawings, the classes `tt-*`, the picks `tabtitle` and `ttspeed` and their buttons. One drawing, no picker.
- **The band behind the name**, pick `ttband`, class `tb-*` on <html> (`tabTitleBand()`), five:
  - `black`: as it was, the page colour (#05060d in dark), solid then let go.
  - `grey`: the tab bar's own grey (`--bg-nav` laid over the ground, so the same grey and nothing shows through) with the 1px
    `--border` line the tab bar and the cards have. The band is shorter (60, ending at 44) because a line needs no tail.
  - `greysoft`: the same grey with the black one's soft lower edge (a mask).
  - `lit`: the grey with a little gold on its underside and a gold line. No light of its own.
  - `glow`: the grey with a warm light spilling under its line. A second light source, built so he can see the conflict.
- **Code's view, given to him:** the app has ONE light (his 10/2 ruling: a single candle, bottom-left on Home and under the active
  tab; `.candle-wash` is orange at the source and gold at its far reach). A header that glows is a second lamp at the far end of the
  screen from the first. A header that is LIT, grey with the candle's gold caught on its lower edge, stays inside the rule. Recommend
  `lit` or `grey`; `glow` is there to judge.
- The band now MOVES up with the shrinking word (`--tt-band-y`, a translate; it starts 40 above the screen) instead of being squeezed,
  so a line stays a line.
- Checks (preview only, 393x852, a made-up user; the pane fires no scroll events and runs no fades, so `tabTitleSync()` was called by
  hand and no motion was seen): the five bands on Learn at 140 deep, by eye; `grey` at 14 deep with the word still large inside it;
  `lit` on Stats over the photo; the word 33, 25.3, 17.7, 17.7 at 0, 40, 80, 160; face and weight equal to the page title's; no band
  at the top; the five buttons in the box and on the Show me bar, Before is the live bar. Staging OFF after a reload with `glow`
  stored: Learn and Stats as live, nothing written on the bar. Joined check (30 files) passes. Console: only the old errors.

## v761 (2026-12-28): the header: the bar's word in the titles' own typeface (my mistake fixed); two slower shrink speeds (inside `tab-titles`, STAGED)
Tom 12/28, on Left, shrinks: "i like it but it shrinks too fast, can u include options 25% and 50% slower. Also did we use the wrong
font? its different from the before version. Or did we need to use the other font because it gets smaller?"
- **The font was my mistake, since v759.** The bar's big word was given `--font-display` (Lato); the page's titles get Plus Jakarta
  Sans from the one `--font-title` rule at the end of styles.css. Nothing about shrinking needs another face. Fixed two ways: the CSS
  names `--font-title`, and `tabTitleSync` reads the face, weight and letter spacing (as a share of the size) from the title the word
  stands for, once per tab and drawing, so they cannot drift again. The word also starts where that tab's own title starts (Learn's
  is 4 further in than the others). Measured against the hidden title on Learn, Stats and Profile: same face, weight, left and top.
  Kept on purpose and to tell him: the bar's word is 28 on all three tabs; Profile's own title was 26, the other two 28.
- **Speed:** pick `ttspeed`, the scroll depth the shrink takes: 40 (as it was), 53 (three quarters of the speed), 80 (half the speed).
  Buttons As it was / 25% slower / 50% slower, in entry 2 of the box and on the Show me bar, where they show only while Left, shrinks
  is picked. The band behind the word now shortens with the word (`--tt-band`, a scaleY on the band's kept layer), so a slower shrink
  never leaves a big word on a short band.
- Checks (preview only, 393x852, a made-up user; the pane fires no scroll events, so `tabTitleSync()` was called by hand and no
  motion was seen): the word's height at 0, 20, 40, 53, 80, 200 for each speed (at 40 deep: 17.7, 21.4, 25.3; each ends at 17.7 and
  holds; back to 33 at the top); face and position against the page title on three tabs in both left drawings; the first cut still
  Lato 15 centred; Before and After of Stats' top compared by eye, the same word in the same face; the speed buttons appear on the
  bar with Left, shrinks and leave with the others. Staging OFF after a reload with both picks stored: Learn as live, nothing written
  on the bar. Joined check (30 files) passes. Console: only the old errors.

## v760 (2026-12-28): the header: the centred small drawing deleted, a left name that shrinks added (inside `tab-titles`, STAGED)
Tom 12/28, after playing v759: "i dont think the centered small works by itself, lets ditch that option and replace it with one that
has the big font shrink to the small font size and stays on the left".
- `tt-centre` is deleted (CSS, the pick's value, its button). A stored pick of `centre` falls back to `left`.
- New drawing `shrink` (class `tt-shrink`): as `left`, and over the first 40 of scroll the word goes from the big size to the small
  one (28 to 15) and its middle rises 11, staying at x 20. It is a SCALE of the one drawn word from its left edge, set by
  `tabTitleSync` from the scroll depth itself (`TT_SHRINK`), on a layer the word keeps: no font-size is animated and nothing is timed.
  The pull past the top is clamped at 0, so the word never grows past its size. The band behind it is the small bar's height.
  Not known until his phone: whether the small word looks soft (it is the big word drawn smaller, not the small font drawn fresh),
  and whether the phone's scroll reports keep the shrink in step with the finger.
- The picker reads Left, stays big / Left, shrinks / First cut. Entry 2's note opens with his words.
- Checks (preview only, 393x852, a made-up user; the pane fires no scroll events, so `tabTitleSync()` was called by hand at each
  depth and no motion was seen): the word's box at 0, 2, 10, 20, 30, 40, 60, 300 and back at 0: 33 tall at 16 from the top, then
  29.2, 25.3, 21.5, 17.7 and held, left edge 20 throughout, back to 33 at the top; on Learn and on Stats over the photo; the other two
  drawings unchanged (stays big: no transform; first cut: centred at 197); a pick returns the page to the top; a tab opens big at its
  top. Staging OFF after a reload with `shrink` stored: Learn and Stats as live, no transform written. Joined check (30 files)
  passes. Console: only the old errors.

## v759 (2026-12-28): the header in three drawings on a picker (inside `tab-titles`, STAGED)
Tom 12/28, with a picture of Whoop's centred HEALTH and of Duolingo's left Subscription: "I feel like we are blending two types of
header designs. Can I see one option where the left headers are static at the top and then another where the centered smaller text
starts at the top and stays as one scrolls".
- `tab-titles` now has three drawings, pick `tabtitle` (default `left`), class `tt-left` / `tt-centre` / `tt-blend` on <html>, set by
  `tabTitleStyle()` at the start of `showTabbar` so a tab's first frame is laid out for it:
  - **left**: the big name (the h2's own type, 28) is drawn in the fixed bar at the top left; the page's own name keeps its space but
    is unseen (`visibility: hidden`), so everything under it sits where it did (first Stats tile at 65).
  - **centre**: the small name (Lato 700, 15) centred in the fixed bar from the start; the page's own name is not laid out and the
    page starts at safe-area + 52.
  - **blend**: the first cut (v757), kept to compare.
- In left and centre the word never moves or changes. The veil behind it (`#tabtitle::before`, the page colour, solid then let go) is
  off at the top and fades in once the page has scrolled more than 2, on a layer it keeps. Over Stats' photo, before anything has
  scrolled under, the word is white with the big Stats' own shadow.
- Test Lab entry 2 opens with his words; the three buttons sit in the box and on each Show me bar beside Before / After (they only
  show on After). A pick returns the page to its top and lays it out again in place.
- Checks (preview only, 393x852, a made-up user; the pane fires no scroll events and runs no fades, so `tabTitleSync()` was called by
  hand after each scroll and the veil's fade was NOT seen): left on Stats (word at 20, 16, same spot and type as the h2 it stands for)
  and Learn, at the top and scrolled; centre on Stats, Learn, Profile, at the top and scrolled; blend as v757; light theme on Stats
  (white at rest, dark on the veil); the picker from the box and from the bar; Before is the live bar; a tab opens at its top with the
  veil off; Home and Your trips draw no bar. Staging OFF after a reload with a pick stored: Stats, Learn, Profile exactly as live.
  Joined check (30 files) passes. Console: only the old errors.

## v758 (2026-12-28): Back returns to the tab you came from; the Tripfluent bar off the screens under a tab (both STAGED); Tom's answers on v757
Tom 12/28: "when im in the profile tab and i click into your trips and then click out it takes me to the home tab not back to profile";
"everyone should have to create an account so there shouldnt be a need to prompt to back up progress"; "im aligned with no experience
title at this time but lets not delete the names. Might bring them back later down the line"; "the test lab looks good now separated
from the profile portion"; "not sure how u mean 'old bar', is there another design we have moved to that we should consider?"
- **`back-where`** (STAGED): `cameFrom()` in nav.js reads which tab is on screen before a sub-screen clears the page. `renderTrips`
  goes back there (it was always `renderHome`); `renderAuth` defaults its `backTo` to it (it was always Profile, even from Home's
  card) and keeps it through the sign-up / log-in swap. With the switch off both return to their old answers.
- **`sub-bar`** (STAGED, CSS `look-sub-bar`): where `#app` holds a `.settings` screen that is not the Profile tab, or the trip profile
  editor, the wordmark bar is not drawn and the screen starts at safe-area + 16 (the editor at + 24). Built to answer his question by
  showing it: "old bar" was my word for the live Tripfluent bar; there is no other design. The intake's screens are not touched.
- Inside `profile-sections`: signed out, the row is a plain `Account` / "Create an account or log in" (no gold edge, no plea).
  SETTLED on his word, not shipped: the Test Lab stays on the page under its line; no experience title on Profile, the five names
  and `tiers.js` kept untouched.
- NOT built, a question back to him: making an account REQUIRED. Today it is optional (the intake offers "Have an account? Sign in";
  Home shows a Back up card and Profile a row to anyone signed out). Requiring it is a step in the intake, which is parked on
  chapter 3; where the step goes is his and chat's call.
- The box is 1 to 10: the six header / Profile entries, then the kept four (7 intake, 8 BY TODAY, 9 Known, 10 numbers).
- Checks (preview only, 393x852, a made-up user; no motion seen): Your trips opened from Profile, Home's chip and Stats' chip returns
  to each; Create account from Home's card returns Home, also after the swap to Log in; from Profile returns Profile; switch off:
  Home and Profile, the old answers. Sub-bar on Your trips, Practice reminder, the editor: no bar, titles at 24 / 25 from the top
  (57 before), flips in place from a Show me bar. Staging OFF after a reload: all six read false, Profile's first row is the gold
  Back up prompt, Your trips has the bar and goes back Home, as live. Joined check (30 files) passes. Console: only the old errors.

## v757 (2026-12-28): the header and the Profile tab, first cut (four switches, all STAGED)
Tom 12/28: "lets focus now on the polishing the header design and functionality across the app as well as clean up the profile tab".
His notes: the header looks unnecessary on the profile tab especially; on scroll the Stats header should shrink and centre at the top,
maybe Learn and Profile too; the fire stays on Home; Profile: a user experience section, reset deeper, separate the Test-Lab-adjacent
features (backed up since, sync code), rethink Newcomer and the other titles, Edit trip profile more prominent, most used at the top.
- **`flame-home`** (CSS, `look-flame-home`): the flame shows only where `#app > .home` is on screen. Where the flame is gone and the
  language chip shows (Stats), the chip keeps the right edge.
- **`tab-titles`** (CSS `look-tab-titles` + `tabTitleSync()` in nav.js): on the three tab screens (`#app > .tab-screen`) the wordmark bar
  is not drawn and the screen starts at safe-area + 16 (the title was at 49 from the top in the preview, now 16). `#tabtitle` is one
  fixed bar made once, with the tab's name small (Lato 700, 15) and centred on the page-colour veil; it shows when the big name's bottom
  is above safe-area + 6 and hides when it comes back. Nothing is resized: the big name scrolls away, the small one fades (180 ms) on a
  kept layer (`will-change: opacity`), so no still word changes how it is drawn. Reduced motion: no fade. Inside this switch, `navTo`
  now scrolls to the top before drawing a tab: FOUND that a tab kept the last tab's scroll depth (measured in the preview with staging
  off: Profile scrolled 300, Stats opened at 300), which would open a tab with its header already shrunk. Home keeps its bar. The
  screens under Profile (Your trips, the reminder, sign-in, the reset screen) keep the old bar: not asked, and each needs its own top
  spacing checked. On Stats the bar's veil covers the top of the fixed photo while scrolled.
- **`profile-sections`**: `renderProfile` builds its rows once, then lays them out in the live order or in three labelled groups.
  Your trip: `Trip profile` (a `.trip-full` tile with the flag pane; its line reads destination, date, length) opens the editor, then
  Your trips. Preferences: Practice reminder, Success sounds, Appearance. Account: the account row (email only; a failed backup still
  says so there) or the Back up prompt, Group mode, and `Reset all progress` as a plain row opening `renderResetScreen()` (the red
  button, then the same confirm). The backup's times, the last-restore line and the Sync code row are drawn under a `Test Lab` label,
  after the backup readback row. The sound toggle is now found on its row, not by a page-wide id lookup.
- **`profile-no-title`** (CSS): hides `.profile-status`. Found: the title shows nowhere else (Stats has no tier; only the group score
  bundle and the old migration card read it), and its line "Your trips and status detail live in the Stats tab" is no longer true.
  `tiers.js` is untouched.
- Test Lab: the box is 1 to 8, the new four first, each opening with the reason and a Show me (the bar with Before / After on the
  screen itself); entry 3 also opens the reset screen. A Profile switch redraws Profile and returns to the box.
- Draft words, mine (ledger): the labels Your trip / Preferences / Account, the tile "Trip profile", the row line "Erase everything
  and start again".
- Checks (preview only, 393x852, a made-up user at 40% of the pack; the pane runs no animation clock and fires no scroll events, so
  the bar was driven by calling `tabTitleSync()` after each scroll and the fade itself was NOT seen): each switch alone and together on
  Home, Learn, Stats, Profile and Your trips; the bar off at 0 and 20, on from 44; opens-at-top after a tab change; the reset screen,
  its confirm (cancelled, state byte-identical) and Back; the sound toggle in both layouts; a made-up signed-in account (in memory
  only): Account row shows the email, the backup line and Sync code sit under Test Lab; Before/After from the box and from a Show me
  bar. Staging OFF after a reload: all four read false, no new class on <html>, Profile and Learn exactly as live. Joined check (30
  files) passes. Console: only the two old errors.

## v756 (2026-12-28): `flags-drawn` SHIPPED; the adjective screen's two picks settled and folded into `intake-short`
Tom 12/28: "for adjective screen, lets do 'use -o forms' for the line under each and 'with -o forms' for the buttons and #5 for the
known screen looks good. Yes ship the drawn flags".
- **SHIPPED: `flags-drawn`** ("Yes ship the drawn flags", his answer to the question asked by name). Out of STAGED; `flagMark()` always
  draws; a trip's tile on Your trips always carries the flag filling its left end (`.trip-full`); the Test Lab entry is deleted.
  CLAUDE.md's emoji-flag exception is rewritten: flags are drawn. NOT changed: the live (old) intake still reads `d.flag`, the emoji,
  on its country choice and its ¡Vamos! toast; those leave when `intake-short` ships (its own flags are drawn already).
  Where it shows live: Your trips (the tile) and Profile's Your trips row. The trip-complete line and the finished-trip rows on Stats
  carry it too, but `after-trip` (shipped v705) replaced both screens, so they are not seen in normal use.
- **SETTLED, folded into `intake-short`: the adjective screen** (was the switch `intake-forms-plain`, now deleted). The line under each
  choice: "Men usually use -o forms" / "Women usually use -a forms". The buttons: "-o forms (alérgico, vegetariano)" /
  "-a forms (alérgica, vegetariana)". This is Tom's pick over chat's 12/23 ruling (the words alone); his ear outranks, and it is on the
  ledger for chat to note. The picks `formhint` and `formbtn`, their bar controls and the "say alérgico" / words-alone sides are
  deleted. `formsPlain()` now reads `intakeShort()`. The trip profile editor's line under staging is unchanged
  ("Men usually say alérgico, women alérgica.", passed by chat 12/23).
- **Kept as built: the Known screen** (`known-reminder`; "looks good" is not a ship word, and it goes live with the intake, which
  teaches Known first). Its Test Lab note now says so.
- The box is renumbered 1 to 4: the intake (with a button straight to the adjective screen), BY TODAY, the Known screen, the numbers.
- Checks (preview only, 393x852, a made test profile; the pane shows no motion): staging OFF after a fresh load: `flags-drawn` reads
  shipped, Your trips tile 74 tall with a 72x72 flag pane, no emoji flag and no sideways overflow, Profile's row carries one drawn
  flag, the editor's adjective buttons and line are the live ones (cansado), state unchanged. Staging on after a reload: box 1 to 4;
  the adjective screen shows the three rows with the two lines, pills 50 tall, a pick holds and enables Continue, the bar has nothing
  to flip; the editor shows the settled buttons; BY TODAY's bar reads "2."; the Known screen plays and Continue reaches Home.
  Joined check (30 files) passes. Console: only the two old errors (the wordmark's width "auto").

## v755 (2026-12-23): `three-to-a-tag` SHIPPED; chat's close of the intake loop; Tom's tenth round (the rest staged)
2026-12-23 — Chat: intake loop closed (docs/rulings-1223-intake-close.md): Tom's 12/22 calls recorded; "~4 minutes" stands; two-a-day
closed, no guard; adjective buttons are the words alone; "All 3 chapters" flagged against the 11/20 goal decision and deferred to
chapter 3's brief. Tom aligned on `three-to-a-tag` and on no review guard (12/23). Next: chapter 3's brief, which now gates the intake.
- **SHIPPED: `three-to-a-tag`** (chat wrote Tom's "aligned" as the ship word and told him to strike the item if he did not mean it;
  he pasted it unstruck). Out of STAGED; its Test Lab entry and `_tagLines` deleted. Checked with staging off after a fresh load on a
  profile with three dietary needs and four allergies: no "Necesito un hospital", the hospital keeps two lines, no kind over three
  except the dietary *lleva* (five, all core by chat's 12/22 ruling).
- **`intake-forms-plain` re-cut on Tom's note:** each choice on its own row (`.gr-rows`, `.gr-opt`) with a line under it
  (`grammarHint`), the line under the question gone. Two picks on the screen's bar: the line (`formhint`: use -o forms | say
  alérgico) and the buttons (`formbtn`: words alone, chat's ruling and the default | with -o forms). The editor keeps one line.
- **The Known screen:** "Great work! Every answer right.", Good to know under it, then the sentence, then the swipe drawing.
- **"All 3 chapters" removed** (built v753 on Tom's "prob"; chat: it moves the plan's goal, decided in chapter 3's brief).
- **`pace-daily`: KEPT (Tom: "By today logic and screen looks good").** Not shipped alone: the live plan page says sessions a week.
- **Checked in the preview (393x852, made test profile; no motion seen):** box 1 to 6; the adjective screen in all four
  combinations, Before unchanged, a pick holds and enables Continue, no sideways overflow, the bar clear of the text; the Known
  screen's order and Continue; goal reads "All of Chapters 1 and 2"; staging off reads every staged switch false; joined check passed.
- **Open:** Tom's two picks on the adjective screen; his ship word on `flags-drawn`.

## v754 (2026-12-22): the trip profile editor SHIPPED; chat's second reply; Tom's ninth round (the rest staged)
2026-12-22 — Chat: v752's report answered (docs/rulings-1222b-back-to-code.md): `pace-daily` passed; the two-a-day note stays, no guard
until the row at Tom's right rate; core-first machinery deferred to the first batch with a fourth line under a frame; `three-to-a-tag`
ships as built, hospital stays cut; fourth checkmark back as "Be polite, from the first hello". Back from Code (end of
docs/report-1222-back-to-chat.md): a day on plan on Home is the session alone unless 15 lines wait, then one review set first.
- **SHIPPED on Tom's word ("Yes trip editor is good to ship"): `profile-edit-look`.** `look = true` in `renderProfileEdit`; the editor
  no longer depends on `intake-short`; the questions that change nothing (kind of trip, lodging, getting around, home) are not asked
  there (what was saved stays saved, checked); the "chat" need is never a dietary bubble; the message after Save is "Profile saved",
  or "Profile saved. Lessons updated." when the deck's lines changed. The `look ? :` forks' old sides are dead code, to delete when
  the intake ships.
- **Settled, folded:** adjective pills at Bigger ("not biggest"); the flag on Your trips FILLS the tile's left end (the other two
  drawings and both pickers deleted). `flags-drawn` itself stays staged: a pick, not a ship word.
- **STAGED `intake-forms-plain` (Tom agreed to Code's suggestion):** under the adjective question "Men usually say alérgico, women
  alérgica."; vegetariano for cansado on the buttons (`grammarOptions()`, `FORMS_PLAIN_LINE`); the editor's line follows.
- **`pace-daily`:** Tom: "I cant find the reason why we need to change the by today line. Can u bump that up". Its Test Lab entry now
  opens with the reason and chat's cost (a five-a-week learner is shown behind).
- **Not applied from chat's reply, because Tom's v753 calls cross it:** the Coming tag (off) and "Be polite, from the first hello"
  (the intake waits for chapter 3, so the full line stands). The goal page's minutes stay "~4, one session a day": a day on plan is
  not session plus review every day; chat to rule the words.
- **Checked in the preview (393x852, made test profile):** with staging OFF after a fresh load the editor wears the new look, no
  change saves "Profile saved", a new trip length "Profile saved", a dietary pill "Profile saved. Lessons updated."; saved chat /
  home / lodging answers survive a save; staging on: box 1 to 7, adjective screen Before / After on its bar, pills 50 tall, no
  sideways overflow, Your trips flag pane 72x72 in a 74 tile; staging off reads every switch false, trips keep the emoji; joined
  check passed. An earlier "Lessons updated" on no change was the test's own doing (staging flipped without a reload), rerun clean.
- **Open:** Tom's ship word on `three-to-a-tag` and `flags-drawn`; his play of 2, 4, 5.

## v753 (2026-12-22): Tom's eighth round on the intake; BY TODAY on a made-up plan; the Known reminder as a screen (all staged)
- **Settled by Tom, folded into `intake-short`:** the adjective forms as bubbles (`intake-forms-bubbles` retired; size Bigger, with
  Biggest left on the bar until he confirms which he meant); the goal page's line "Stay on plan and you'll impress yourself at the
  café, the restaurant, the shop, and more." (the four-way pick deleted); "All of Chapters 1 and 2" ("All N chapters" from three);
  the far-trip line; **no Coming tag and four checkmarks again, over chat's ruling** ("Im not going to ship this without it").
- **The minutes are measured:** his readout: 27 timed chapter sessions, middle 3.5 minutes, average 3.8. The goal page reads "~4"
  (`PLAN_MINUTES`; the tilde is his ask). 90% right over 1,217 exercises: the 10% row of the review measure is his.
- **`known-reminder` re-cut (his idea):** the Good to know line left the ceremony (he did not like it there). `knownTipScreen(after)`
  is a screen of its own between the last exercise and the session's end, the intake's Known screen with the swipe (`knownDemo()`,
  now shared). `_sessionEndBookkeeping(rec, facts, first)`: the session is recorded first; the win sound waits for the ceremony.
- **`pace-daily`: a made-up plan to see it on** (`learnMockPlan()` in screen-learn.js, `labByToday()` in screen-settings.js): Learn
  drawn for a learner four weeks out, plan began 14 days ago, 11 sessions played; his own record is swapped in memory only for the
  one synchronous draw and put back; the list cannot be pressed; the bar flips Before / After in place.
- **`profile-edit-look`:** he said the editor looks good (no ship word; it waits with the intake). The message after Save reads
  "Profile saved", and "Profile saved. Lessons updated." only when the deck's lines differ after the rebuild (read, not assumed).
- **Checked in the preview (393x852, a made test profile; the pane shows no motion):** box 1 to 8; chapters page three chapters, no
  tag, four checkmarks; goal page at 10 / 35 / 44 days with ~4 and the Places line; pills 50 tall; made-up plan BY TODAY under 10
  (before) and 14 (after) of 30, record byte-identical after; Known screen: one wrong no, first perfect yes (recorded and saved before
  the screen, sound only after Continue), second perfect no, switch off no; toast five cases; full walk; staging off reads every
  switch false; joined check passed. Nothing seen on his phone.
- **Open:** his pick on the Your trips flag (4), his play of 5 and 6, Bigger or Biggest, whether the editor ships now or with the
  intake; the adjective screen naming masculine / feminine (discussed, not built); chat's question A.

## v752 (2026-12-22): chat's intake rulings applied (docs/rulings-1222-intake.md) and Tom's seventh round (all staged)
2026-12-22 — Chat: the intake's seven asks ruled: far-out trips start now at a session a day; the two-a-day sum confirmed, named by
session title; chapter 3's name and line, marked Coming until built; the voice pass; the perfect-session reminder; Catalan held until
its layer; first play is the core. Back from Code: docs/report-1222-back-to-chat.md.
- **Settled by Tom, folded into `intake-short`:** "For the words slide in lets go with 1.6 and smooth looks great" (`intake-hello-in`
  retired; the speeds, the `left` version and the plain fade deleted).
- **Chat's rulings inside `intake-short`:** the welcome's small line; the dietary line's second sentence; "Celiac already covers
  gluten-free."; the shorter Known line; "in the order you'll need them"; "Order around your dietary needs, and pay"; chapter 3's line
  with a Coming tag, and THREE checkmarks until chapter 3 is built (Tom had settled four: asked chat back); "All of Chapters 1 and 2"
  (reverses Tom's "All of Chapter 2": his ear decides); "about 6 minutes" (six UNCONFIRMED: the Test Lab's new readout reads his record);
  the two a day note names the session by its Learn title (`planChaptersFor().titles`); the far-trip line when the days left exceed the
  goal's sessions by more than 14 ("At one a day you finish in about four weeks...").
- **NEW staged `pace-daily`** (chat §1): Learn's BY TODAY moves one a day (`_planMarks`), where it spread the goal over the plan's days.
- **NEW staged `known-reminder`** (chat §5): the session's end shows one Good to know line, once ever (`state.knownHint`), after the
  first chapter session with every answer right while chapter 1 has sessions not played; never after a review. Code's added rule:
  never for someone who has already marked a session Known.
- **Tom's asks, as picks on the bar:** the goal page's line under the figures, four wordings (`goalline`: his now, chat's "get by",
  the places, "land in Spain Tripfluent"); the adjective pills in three sizes (`formsize`); the flag on Your trips three ways under
  `flags-drawn` (`tripflag`: small beside the name, outside the tile at 52, filling the tile's left end). I read "the flags in the trip
  profile" as the Your trips list and said so; the editor's flag is untouched.
- **Not built, discussed:** whether the adjective screen should say it is about gendered endings, and better example words than
  cansado (vegetariano is in the deck; cansado is not checked).
- **Measured for chat** (docs/report-1222-back-to-chat.md): BY TODAY's sum today; review due per day in week 2 at one and two a day
  (the app's own composer and scheduler under a faked clock, 10 / 20 / 30% wrong: pace doubles the pile, misses drive it; a perfect
  learner has under one set a day due because three right answers in a first session space a word 17 days out); the frames over three
  lines (one for everyone: Help's necesito); review never serves an unmet line, and Coverage counts an unmet line in a finished
  session at the session's baseline. `three-to-a-tag` stays staged: chat's "ship" is "back to chat before ship", and Tom's word is owed.
- The Test Lab box is 1 to 9; a readout under it gives his measured session minutes and right-answer share.
- Checked in the preview at 393x852 on a made test profile (no motion seen; not on his phone): every changed line of copy read back
  from the screen; the goal page at 3, 10, 20, 35, 44, 183 and 365 days; the four goal lines; the pill sizes; both trip flag drawings;
  the reminder's seven cases (shown once after a perfect chapter session; not after a review, a miss, a second perfect one, with the
  switch off, or with a Known session) and its place under the rows; BY TODAY before and after on five made plans; a full walk;
  staging off reads every switch false and the trips list keeps its emoji. Joined check (30 files) passed.

## v751 (2026-12-21): the intake, Tom's sixth round; a handoff for chat (all staged)
- **Settled and folded into `intake-short`:** "The goals words we changed so far are good" (`intake-goal-words` retired).
- **Mexico on the intake** ("When I select Mexico the how Tripfluent is built screen somehow falls back to the old chapter format with
  survival kit. It will follow the Spain form. We dont have to build Mexico to match, lets just make it say so on the intake"): a pack
  with no `flow.chapters` has its two plan pages read from Spain's deck (`planChaptersFor`). OWED before the intake ships to anyone
  choosing Mexico: the pack itself in chapters.
- **`intake-hello-in`:** speeds are 1.6 (default), 2.0, 2.4 s ("def at least 1.6 secs"). His "choppy/jittery at the end": my reading,
  UNSEEN and UNMEASURED, is that `left` can only place the words on whole screen dots, so the slow end of the slide stepped. The words now
  move by transform on a layer they keep for good (will-change, and the last frame holds its transform), so there is no hand-over at the
  end. "As it was" stays on the bar to compare. Unproven until his phone.
- **NEW `intake-forms-bubbles`:** the adjective forms as small round choices ("like the bubbles we have in trip profile").
- **`flags-drawn`:** the trips list's flag is 24 (was 16). Corrected a wrong claim of mine: Stats draws NO flag rows (the medals took
  their place when after-trip shipped), so the live sites are the trips list, Profile's Your trips row and the editor.
- **`docs/handoff-chat-1221-intake.md`**: seven asks for chat, copied to the Desktop as tripfluent-intake-handoff.md.
- The Test Lab box is 1 to 7 (2 welcome, 3 adjective bubbles, 4 editor, 5 flags, 6 prices-hour, 7 three-to-a-tag).
- Checked in the preview at 393x852 on a made test profile (no motion seen; not on his phone): Mexico's chapters page and goal page read
  Spain's three chapters and the app's own deck was put back after; the adjective bubbles pick one and enable Continue; the welcome's
  computed animation name, duration and will-change for each pick, and its resting positions unchanged; the trips flag at 24 with its
  middle within 1.3 of the text's; a full walk choosing Mexico; staging off reads every switch false. Joined check (30 files) passed.

## v750 (2026-12-21): the intake, Tom's fifth round; the trip profile editor and the app's flags follow it (all staged)
- **Settled by Tom and folded into `intake-short`** (switches retired): "I like the bubbles for the allergies page" (`intake-diet-bubbles`;
  the tiles with allergies opening under one are deleted); "Trip length lets keep in the middle" (`intake-len-mid`); "The swipe shown on
  the known screen is good and is the copy" (`intake-known-demo`); "I like the 2 a day note... when its under a month" (`intake-stretch`);
  "How tripfluent is built screen is good too" (the four checkmark lines are his now, no longer draft).
- **Changed on his word:** "If someone has time to finish all the content then we shouldnt say if you get farther even better": the line
  is not drawn when the goal is already all of Chapter 2.
- **`intake-hello-in`:** three speeds on the bar (0.8 s as it was, 1.2 s the default, 1.6 s), by a `--oh-dur` variable; the small line
  and the button follow. Unseen by me (the pane runs no animation clock).
- **NEW `profile-edit-look`** ("Lets adjust the trip profile to adopt the same style as we just made for the intake"): the editor draws
  the drawn flag, the date on its line, the length in the middle, the dietary needs, allergies and adjective forms as small round choices,
  Back at the top left, Save in the bar at the bottom; the tab bar steps aside. The intake and the editor share ONE drawing of the date
  line and the dietary groups (`tripDateLine`, `dietBubbleGroups` in screen-onboarding.js). A tapped choice redraws where the page was.
- **NEW `flags-drawn`** ("Yea lets swap the emoji flags elsewhere"): `flagMark(key)` draws the small round flag beside the name on the
  trip-complete line, the trips list, Profile's Your trips row, the editor's old drawing, and the finished-trip rows on Stats / Progress.
  When this ships, CLAUDE.md's "country flags" emoji exception goes.
- The Test Lab box is 1 to 7.
- Checked in the preview at 393x852 (no motion seen; not on his phone): the editor reads the profile, holds its scroll on a tap (150
  stayed 150), Back saved nothing, Save saved needs, allergies and date and cleared the bar (test profile then restored); the old editor
  with the switch off; the three welcome speeds as computed durations; the goal page at 10, 20, 35 and 183 days (no even better line at
  35 and 183); the trips list's drawn flag at 16 px; a full walk; staging off reads every switch false and flagMark gives the emoji.
  Joined check (30 files) passed.

## v749 (2026-12-21): the intake, Tom's fourth round (all staged; nothing ships until he settles it)
- **Settled by Tom and folded into `intake-short`** (switches and picks retired, losing drawings deleted): "Lets do drawn flags" (the
  letters and emoji fills gone); "Line for the trip date" (`intake-date-look`; the row drawing gone); the dietary line, "lets go with the
  option that pick as many as youd like" (`intake-pick-line`); "I like how the small line of celiac includes gluten free words pops up when
  selected" (`intake-chip-lines`); the allergies on the dietary screen (`intake-allergy-here`); "Im aligned to your known sentence
  suggestion" (the Known screen now ends "To undo it, swipe the session again and tap Remove Known."); "I like even better under the goal".
  On the goal page the "All in Castilian Spanish." sentence is gone and the last line is in the quiet grey.
- **Changed:** `intake-hello-in`: every chunk starts together ("should be all at the same time"). `intake-goal-words`: the second figure
  reads "6 minutes, one session a day" at every distance (his "Probably not" to five days a week).
- **New switches:** `intake-len-mid` (the trip length stepper in the middle). `intake-diet-bubbles` (every dietary choice at once as small
  round choices in two groups, Dietary needs and Allergies; Food allergies is no longer a choice of its own, the saved answer is the same;
  Celiac's line keeps its room so nothing moves when it shows).
- **The bar on the goal page** has a row of trip distances (3 days to 1 year) that move the walk's own date; nothing is saved.
- **Why the two-a-day switch looked dead to him:** it only shows when the two chapters do not fit the days left (under about a month);
  the bar's label and the box's note now say so, and the box's buttons open on dates where it shows.
- **Open, for chat (on the ledger):** what a trip six or twelve months out is told. Today: "26 weeks until Spain", All of Chapter 2,
  29 sessions, 6 minutes one session a day.
- **Not asked, not done:** flags elsewhere in the app are still emoji (asked him).
- Checked in the preview at 393x852 (no motion seen; not on his phone): box lists 1 to 9; the welcome's four chunks share one start;
  drawn flags; the stepper centred (103 to 291 of 393); the bubbles screen with no scroll, the Celiac / Gluten-free pair exclusive,
  answers kept over Continue and Back and read the same by the tiles drawing; the Known sentence; the goal page at all seven distances;
  the last line the same grey as the even better line; a full walk clears the bar and restores the flame; staging off reads every switch
  false and shows the old screen. Joined check (30 files) passed.

## v748 (2026-12-21): the intake, Tom's third round (all staged; nothing ships until he settles it)
- **Settled by Tom and folded into `intake-short`** (their own switches retired): "sets your language and starts the countdown is right"
  (`intake-where-line`); "The button on the bottom is good to go" (`intake-foot`); "yes the learn known slide plays on the top row"
  (`learn-known-peek`); "For the country I like the flags" and centred (`intake-where-look`; the rows drawing and its CSS deleted); "I like
  the open style on the goal page" (the tile deleted). The checkmarks are four (the signs line left; "And more along the way." carries it).
  No flame in the top bar during the intake (it only showed for someone who already has a profile, which is every walk of his).
- **New, each its own switch:** `intake-hello-in` (the welcome's words slide in a little, left then right; moved by `left`, never a
  transform, opacity keeps its layer; UNSEEN by me, the pane runs no animation clock). `intake-date-look` (the trip date without the box:
  Line or Row; the phone's own picker is the same input laid unseen over the row). `intake-allergy-here` (the allergens open under Food
  allergies as small round choices; the allergens screen is passed over). `intake-chip-lines` re-cut (choices one size; the small line
  shows under a picked choice). `intake-goal-words` (All of Chapter 2; "6 minutes, one session a day" or "five days a week"; "Stay on plan
  and you'll impress yourself with how well you can navigate through Spain."; his "Five weeks out." lead left off because the title says it).
  `intake-stretch` (pace option 2: "Two a day reaches Chapter 2, session 4." joined to the even better line, only when the two chapters do
  not fit). Picks with no switch: what fills the flag circle (Drawn / Letters / Emoji; `destFlagSvg`), where "even better" sits.
- **A hole closed under intake-short:** unpicking Food allergies after going Back no longer leaves the allergies named under it saved.
- The Test Lab box is renumbered 1 to 13; the walk's bar carries this round's switches and rides at the top on the welcome.
- **Not built, on purpose:** the Known sentence ("Lets discuss"; my wording is in the reply). Flags elsewhere in the app are still emoji
  (Home's trip-complete kicker, the trips list, Profile's rows, Stats' and Progress' archive rows): his call whether to redo them.
- **Owed before `intake-stretch` ships:** chat's word on the sum; a measure of the review two a day brings.
- Checked in the preview at 393x852 and 393x759 (no motion seen; not on his phone): the where screen in all three flag fills and all
  three date drawings with Spain and the date kept across flips; the dietary choices all 58 tall with Celiac's line and the seven allergy
  choices under Food allergies, no scroll, answers kept over Continue and Back, cleared when unpicked; the goal page for 44, 35, 20 (celiac),
  10 and 3 days; the chapters page with four checkmarks clearing the button by 32 points at 759; the welcome's resting layout identical
  with the slide on and off; a full walk to the end clears the bar and brings the flame back; staging off reads every switch false.
  Joined check (30 files) passed.

## v747 (2026-12-21): the Test Lab's bar rides along with the intake walk; the box cleared of what was decided (still all staged)
Tom: "can we add the feature we had earlier where i can change the view option while in the environment? like how i could press
before/after and hide the test lab. it would be helpful for some of these options. Also can we clean up the test lab and remove what
was decided already".
- **The bar, in the walk** (screen-settings.js `labWalkBar`, called at the end of the intake's `render()` in walk mode): the Show me bar
  of 12/1 only knew tab screens. The walk now draws the same bar on every screen with only the switches that touch that screen
  (`_WALK_ON` by screen, `_WALK_C` the controls). A flip draws the screen again in place with the answers kept. Hide folds it to the
  Test Lab chip and it stays folded from screen to screen; a screen with nothing to flip (the welcome) shows only the chip. Back to the
  Test Lab leaves the walk. The walk's own "Leave the walk" links are gone, so a walked screen is drawn as a real one; Back on a screen
  opened straight in returns to the Test Lab.
- **Switches with more than two faces** (`_optSeg`): the country is Tiles / Rows / Flags in one row (Tiles = the switch off), the goal
  page Open / Tile. The separate picker rows (`_pickRow`) are gone.
- **The box cleared**: `intake-welcome`, `intake-plan`, `intake-back`, `intake-forms-room` are folded into `intake-short` (one switch, "the
  new intake: what is settled"). NOT shipped: his word is that the intake ships whole. The box is renumbered 1 to 11 in the order the
  walk meets things; the bar uses the same numbers.
- Checked in the preview at 393x852 (no motion can be seen there; not on his phone): the box lists 1 to 11; on the where screen the bar
  flips the line, Tiles / Rows / Flags and the bottom button in place with Spain still picked; Hide holds across Continue; the chip
  brings it back; Back keeps the answers; Back to the Test Lab and Start both clear the bar; the goal page flips Open / Tile; entry 1's
  Before shows the old intake; staging off reads every intake switch false. Joined check (30 files) passed.

## v746 (2026-12-21): the intake, Tom's second round of notes (all staged; nothing ships until he settles it)
- **Settled by Tom, pickers and losing drawings removed:** welcome C with "Welcome to" in Lato and "this trip" plain; the line reads "A get-ready-for-this-trip app." (his question on the dashes: a group of words describing the word after it is hyphened all the way through; the gap existed only because the slant set "this trip" apart). The lighthouse and photo welcomes, the list and tiles chapter drawings and their styles are deleted. Chapters page = the path with the checkmarks under it ("It makes sense to show the structure of how your taught and info on what the content is included").
- **Checkmarks:** gained "Read the signs around you" and a quiet last line "And more along the way." (CODE'S DRAFT; his note: "to be fair we do include much more like how to read signs").
- **Goal page (`intake-plan`, pick `goal`: open / tile):** redrawn with no tile: the goal in the biggest words, two figures (sessions, minutes each) between hairlines, chat's pace line, "If you get farther, even better."
- **New `intake-where-line`:** "This sets your language and starts the countdown." (Tom: more languages are planned). **New `intake-where-look`** (pick `where`: rows / flags): the country chosen from an open list or from round flags, no tiles. **New `intake-chip-lines`:** small lines on Celiac ("Includes the gluten-free words.", true to engine.js `glutenAnswer`) and Food allergies ("You'll pick which ones on the next screen."), CODE'S DRAFT.
- **Learn slide:** v745 preferred the row tagged Next when on screen, which for Tom is Numbers Part 1 (his words: "still on numbers part 1"). It is the first row on screen now. Not confirmed on his phone.
- **The pace, discussed, nothing built:** Tom asked for the logic of one session a day against letting people set a goal or challenging them when the trip is close. Options put to him in the v746 report (keep; a stretch line when the content does not fit the days; a pace question). The sum itself is chat's ruling (11/7, 11/20e), so a change to it goes to chat.
- **Checked (preview, 393 x 852, a test profile):** the welcome line and its Lato kicker; rows and flags pick Spain and enable Continue; the dietary chips carry the two small lines; the chapters page ends at 693 with the button at 788; the open goal page for twenty days with celiac; the Lab's Learn replay plays First words Part 1, and Part 2 when Part 1 is marked Known; staging off shows today's line, tiles and chips. Joined check passed. No motion can be seen in the pane.

## v745 (2026-12-20): the intake, Tom's notes on v744 (all staged; nothing ships until he settles it)
- **Tom after playing v744:** "lets wait on shipping the intake until we settle this, we dont have to worry about other users. its just me." Back is good, the adjective spacing is good, he likes welcome C. No switch shipped.
- **Welcome (`intake-welcome`):** "Welcome to" was Plus Jakarta Sans 500 over Lato lines; now Lato (pick `hello_kicker`). The slant on "this trip" was a browser-made slant (fonts.css loads no italic Lato); now bold (pick `hello_em`: bold / plain / italic). The logo itself is two faces by design; every other word on the screen is Lato.
- **Plan (`intake-plan`):** the one-page drawing is deleted ("def way too much"); the chapters always get their own page first. Chapter names and lines are read from the deck, the ones Learn prints (`PLAN_CHAPTER_LINES` deleted: "Lets use the descriptions we have in the learn section"). Chapter 3 is on the page from the pack's new `flow.upcoming` (name = the 11/21 working title, line = CODE'S DRAFT from Tom's words). Two drawings replace the tiles (pick `how`: path / list / tiles kept to compare). The checkmarks are back as one fixed list about the whole app (`PLAN_CHECKS`, CODE'S DRAFT, to workshop; a dietary answer changes only the first line), with a pick for where they sit (`checks`: plan / how / off).
- **New switch `intake-foot`:** the screen's own buttons move into the exercises' bottom bar, so Continue sits at 788 to 836 on every screen (it moved with the page before). The bar is clear on a page that fits and fades the page under it only when the page scrolls.
- **Dietary line (`intake-pick-line`):** "Dietary needs get their own lines in the sessions at the table." (was "safety phrases": Tom, "almost feels like its in a safety section"). True to the deck: the words join Table words, the lines join the Table sessions or make the row Your table lines.
- **Learn slide (`learn-known-peek`):** plays on a row that is ON SCREEN (the next session's row when in view, else the first in view) and is spent only when it actually played. The Lab replay opens Learn at its top: Learn's remembered scroll spot was being restored a frame after the replay began, which is why Tom landed at the bottom.
- **Tom's thought, recorded, no change:** when chapter 3 (or wherever the content ends) exists, reassess how long the content is expected to take and what the goal counts.
- **Checked (preview, 393 x 852, dark and light, a test profile):** the walk runs welcome to plan and back with the button at the same height on all seven screens; a 560-high screen scrolls the allergy list clear of the bar; the chapters page reads Learn's lines plus chapter 3 in path, list and tiles; the goal page shows the checks, and the dietary first line for celiac; the Learn slide played on First words Part 1 at the top from the Lab, on the first row in view when scrolled, once; staging off: all intake switches read off and the public screens are today's. Joined check passed. No motion can be seen in the pane; nothing has been seen on his phone.

## v744 (2026-12-20): the welcome, a third drawing: the Whoop screen Tom sent
- **Tom, minutes after v743:** "this was the whoop screen i meant", with the screenshot: no picture, "Welcome to" over the wordmark, one line, all centred in the middle of the screen on a quiet slanted gradient, one button at the bottom. Neither A (lighthouse) nor B (photo) was that; both were my reading of "like the whoop intro" before I had seen it. A reference is asked for or looked at before it is drawn from.
- **`intake-welcome` gains drawing C, now the default** (`labPick("welcome", "c")`): the words centred a little above the middle, the wordmark at 54, both of today's sentences under it, a slanted wash of the app's blue from the top left corner, the button and the sign-in link at the bottom. A and B stay in the picker for comparison.
- **Checked (preview, 393 x 852, dark and light):** C fills the screen with the top bar gone, Plan my trip goes on to where and when, A and B still open from the picker, the public welcome (staging off) is today's card; joined-files check passed. NOT seen: the fade, and nothing on his phone.

## v743 (2026-12-20): the intake, Tom's notes from his walk: seven more staged switches (the welcome and the plan page in two drawings each)
- **Tom 12/20, after walking v742:** aligned that the intake asks and the app teaches in place ("i dont like tutorials that make you bounce around the app"); Known is taught in all three places (the intake screen, a slide of the row on the first Learn look, a reminder after a session got all right); Known is free; Mexico stays offered ("I plan on building mexico before shipping"). Then eleven notes on the screens. No ship word was given for `intake-short`: asked, not assumed.
- **All STAGED, one switch per numbered line of the Test Lab box (1 is v742's `intake-short`):**
  - 2 `intake-welcome`: the first screen as a ceremony, full screen with no top bar, the button at the bottom, each part fading in. Two drawings, picked in the Lab (`labPick("welcome")`): A the lighthouse and its lantern's light (the chapter door's glow recipe, larger), B a photo of the place (img/es/hero.jpg, Park Güell) fading into the ground. Today's words, placed, with "Welcome to" above the wordmark (Tom's words).
  - 3 `intake-plan`: the plan page redrawn, two drawings (`labPick("plan")`): A one page (the goal, then the chapters), B the chapters on a page of their own first ("How Tripfluent is built"), then the goal. The goal is said in words from the same sum as Learn's FOR THE TRIP line (`planGoal`: one session a day from the later of today and six weeks out, capped at the two chapters): "Chapter 2, session 4", "Chapter 1 and Chapter 2". The chapters and their counts are read from the deck built for the draft's answers (`planChaptersFor`: profile swapped, deck built, read, put back, nothing saved). chat's plan line (`planLine`) is kept verbatim. DRAFT copy (Code's, from Tom's words, chat's pass owed): the two chapter lines, "If you get farther, even better", "Your dietary lines are built in", "How it is built", "Change any of this later in Profile, under Edit trip profile". The old four-line list is not on the redrawn page. Chapter 3 is not drawn (not built).
  - 4 `intake-known-demo`: on Already know some Spanish?, a session row as Learn draws it slides left, Known shows, a tap lands, the row slides back, looping.
  - 5 `learn-known-peek`: on the first Learn look the next session's row slides left by itself to show Known and slides back (`_knownPeek`, `state.knownPeek`); never for someone who already has a Known mark.
  - 6 `intake-back`: Back, top left, on every screen after the welcome; answers are kept.
  - 7 `intake-pick-line`: "Pick as many as you'd like or none." (Tom's line) where it said "Pick any."
  - 8 `intake-forms-room`: 20 points between the adjective question and its choices (was 4).
- **Not built yet:** the reminder after a session got all right (it needs a place on the session's end and words; next), Catalan for Spain (a content question, on the ledger).
- **Checked (preview, 393 x 852, dark and light):** both welcomes fill the screen with the top bar gone and it returns after; the plan page reads Chapter 1 and Chapter 2 at six weeks, Chapter 1 session 10 at ten days, Chapter 2 session 4 with a 14-session chapter 2 and the dietary line at twenty days with celiac; the deck and the profile are identical after the page reads them; the Known drawing at rest and mid-slide; Back keeps the country, date and celiac; the pick line and the 20-point gap Before and After; drawing B walks known, how, plan; the Learn slide opens the NEXT row 96 points with Known at full strength, closes, sets its flag, does not replay, never plays with a Known mark, replays from the Lab, and is silent with the switch off; with staging off all eight switches read off and the welcome, plan and Known screens are today's; joined-files check passed; no new console errors. NOT seen: any of the motion (the pane has no animation clock), and nothing on his phone.

## v742 (2026-12-20): the intake cut to the questions that do something (STAGED intake-short)
- **Tom 12/20:** "I want to cut it down to the questions that do something and remove what doesn't but also revision what the user experiences on the first few screens." The cut is built and staged; the first screens, the how-to-use question, where Known is taught and free or paid are a discussion with Tom first (no drawing yet: the thinking comes before the drawing, his 12/12 note on the after-trip mocks).
- **STAGED `intake-short`** (screen-onboarding.js, screen-settings.js): the kind of trip, where you are staying, how you will get around, where you are from and the "Want to chat with locals" chip are no longer asked, at the first open or in the trip profile editor. First open: 11 screens become 7 at most (6 with no allergy): welcome, where and when, dietary, which allergies, adjective forms, Known, the plan. A returning learner making a new trip: where and when, then the plan. "Food allergies" with none named is dropped at Continue (the plan screen then makes no diet promise). The plan screen says Profile, not Settings (there is no Settings). Saved answers are never erased; the fields simply stop being asked (a new profile gets tripType null, lodging [], transport [], home "").
- **Correction to v741's table:** the adjective-forms question does more than the vegetarian and celiac lines. It also decides the bathroom-door exercise in the signs session (Caballeros / Señoras, "Is this your door?", plays only for -o or -a) and the wording of the allergy note. The v741 comparison looked at deck lines only, and those two are an exercise form and a note. The question stays.
- **Test Lab:** the What changed box has the entry (Before / After, Walk the intake, Open the trip profile editor). The separate "The new user intake" row left the Lab while this is staged (one Walk button, not two).
- **Checked (preview, 393 wide, a test profile):** Before walks 10 screens with no allergy, After 6, After with Food allergies 7; allergies with none named: no diet line on the plan; with Nuts and vegetarian: the diet line shows; the chat chip is gone After; the public (staging off) still gets "What kind of trip is it?" after the date; a real finish After (save and the session start stood in) makes a whole profile and starts First words; the editor After shows five sections, Before nine, and Save keeps the hidden answers; the walk and the editor left the saved copy identical; joined-files check passed; no new console errors. NOT walked on his phone.
- **Not touched:** the plan screen's outcome list (Code's draft, chat's pass owed, on the ledger), Mexico still offered, the Known screen still sits in the intake (its place is one of the open questions).

## v741 (2026-12-19): the new user intake: a walk-through in the Test Lab, and what each answer does today (measured)
Tom: "Right now though I want to pivot to working on the new user intake". (On the first-play question: "Yea B is what I'm thinking
but def want to discuss with chat"; noted on the ledger; three-to-a-tag stays staged.)
- **Built: "Walk the intake"** (Test Lab row, `intakeWalkRow`; `renderOnboarding({ walk: true })`). Every screen as a first open shows
  it, none of this phone's own answers carried in, a Leave link on each screen, and at the end nothing is saved: back to Profile with a
  line saying so. The sign-in link only says where it would go. No change to the real intake.
- **The intake today, eleven screens:** welcome · where and when (Mexico or Spain, the date, the trip's length) · what kind of trip
  (six) · where you are staying (two) · how you will get around (four) · anything to tailor for (six) · which allergies (seven, only if
  Food allergies was picked) · where you are from · which adjective forms (three) · already know some Spanish? · the plan.
- **What each answer changes in Spain's live sessions, MEASURED** in the preview (staging off; the deck rebuilt with one answer changed
  at a time and compared line by line with a plain profile of 25 sessions):
  - Trip type, all three tried (foodie, business, family): 0 sessions, 0 lines. It also multiplies the old category weights, but
    readiness is weighed by place since v623, so nothing reads those either.
  - Where you are staying (hotel, Airbnb): 0 sessions, 0 lines. Its screen says an Airbnb "unlocks host and check-out phrases": the
    session that did (s4-airbnb) is in the old chapters, off since v623.
  - How you will get around (metro, train, ferry): 0 sessions, 0 lines. Its screen says "Each mode adds the phrases for tickets, stops,
    and reading the signs": those four sessions are in the old chapters too.
  - Want to chat with locals: 0 sessions, 0 lines; it adds one promise on the plan screen ("chat with locals and bartenders").
  - Where are you from: no line in the deck uses it ("It fills Soy de ___ later").
  - Adjective forms: nothing for most people; with vegetarian it is Soy vegetariano / vegetariana / (neutral) No como carne ni pescado;
    with celiac Soy celíaco / celíaca. No change for an allergy (Tengo alergia a ... in every form).
  - Dietary: gluten-free +9 lines and a session; celiac +12 and a session; lactose intolerant +6; vegetarian +7 and a session; a named
    allergy (nuts) +6 and a session. Food allergies with no allergen picked: nothing, though the plan screen still promises "order
    food that's safe for your diet".
  - Destination, date and length: real (the pack, the countdown, the plan's pace, the trip's phases).
  - So of nine questions, four change nothing, one changes something for a few, and two screens promise content that is not there.
- **Also seen:** Mexico is offered beside Spain (Mexico is catch-up only); the plan screen's list of what you will be able to do is
  Code's draft with chat's pass still owed, and names taxis and markets; it says "Change anything later in Settings" (there is no
  Settings, it is Profile); the last button reads "Start my first lesson" with an arrow.
Checked in the preview: the walk passes all eleven screens with a Leave link on each, ends on Profile with its line, starts no
session, and the saved copy is identical; the thirty files joined pass; no console errors. NOT walked on his phone.

## v740 (2026-12-19): le-pedir SHIPPED
Tom: "Can I order from you is good to go." One switch, named by its own title: shipped. The Table's line for asking a server is
Perdón, ¿le puedo pedir? / Excuse me, can I order from you? for everyone. Its entry left STAGED, the box and `TRIP_BATCHES`.
He also asked to be reminded what the three-lines item does; answered in chat, nothing changed for it.
Not run in the preview this build: the same change to this same key was checked under v738 (staging off, the deck's Table line read
¿le puedo pedir?), and the thirty files joined in load order pass. Still staged: prices-hour, three-to-a-tag, and the two lab-only.

## v739 (2026-12-19): v738's ship was WRONG and is undone; reply-stays and learn-resume SHIPPED
Tom on v738: "I mean the they answer 3 replies, paused session, and misread #3. Can u put those back in test lab". His "those 3 are
good" meant my three numbered steps as he read them: the reply change and the paused-session sheet. He had not approved the Table
line, the numbers sessions or the three-lines rule. **I read an unclear ship word the wrong way and shipped three content changes on a
guess.** I had even written down that it could be read two ways, and shipped instead of asking. They were live for about half an hour.
- **Back to STAGED, with their Test Lab entries and buttons:** le-pedir, prices-hour, three-to-a-tag. Their STAGED lines, the three
  entries, `_tagLines` and the two `TRIP_BATCHES` lines are restored word for word from v737 (read out of git, commit b066711).
- **SHIPPED on his word:** reply-stays (the reply is only spoken on its own screen, and the voice stops when a session ends or is left)
  and learn-resume (a paused session's row on Learn asks first: "Previous session paused", "N of M done. Continue where you left it, or
  start over?"). Their entries, `startReplyPreview`, `_learnResumeShow` and `_lrKeep` are gone.
- What the half hour did: anyone on the live app with staging off who opened it then saw the number sessions and the new Table line.
  Tom plays with staging on and saw no difference. No saved data is shaped by these switches beyond answers to the sessions played.
Checked in the preview: staging off = the three read off (no number sessions in the deck, the Table line is ¿puedo pedir?, Help has 12
lines), the two read on, and a paused row is offered the sheet; staging on = the three read on (four number sessions, ¿le puedo
pedir?, Help 11), the box lists the three with their eight buttons, five of them pressed and each a lab run; a lab play leaves the
saved copy identical; the thirty files joined pass; no console errors.
**Rule from this:** a ship word that could cover more than one set of switches is asked about, never guessed. Shipping is the direction
that reaches other people.

## v738 (2026-12-19): SHIPPED le-pedir, prices-hour, three-to-a-tag
Tom on v737, of the three entries named last in my list (Table: can I order from you?, Numbers in chapter 2, No more than three lines
of one kind): "those 3 are good". I read "those 3" as those three, not as the three numbered steps; reply-stays and learn-resume
therefore stay staged and I asked him about them.
Live for everyone:
- **le-pedir:** the Table's line is Perdón, ¿le puedo pedir? / Excuse me, can I order from you?
- **prices-hour:** the four keypad sessions of the 11/29 re-cut sit between the places (Numbers past ten before Street, Prices 1 before
  Shop, The hour before Help, Prices 2 before Paying); Paying's own lines carry real prices.
- **three-to-a-tag:** no more than three lines of one kind in a session; Help is eleven lines, without Necesito un hospital, por favor.
The three left STAGED and the Test Lab; `_tagLines` went with its entry; `TRIP_BATCHES` is empty (the mechanism stays for batch 6 on).
`startLessonPreview`, `_deckSeg` and `startBatchPreview` are kept as the tools for the next staged content.
Checked in the preview, staging off, on the pane's test profile (gluten-free): all three read on (with chips-still and card-pair);
reply-stays and learn-resume read off; the deck's order is sent-counter, sent-table (three parts), num-past-ten, sent-street,
num-prices-1, sent-shop, num-hour, sent-help, num-prices-2, sent-paying; the Table line is the le form; Help has 11 lines and not the
hospital-please line; Learn lists the number sessions; the box shows the two that remain; no console errors; the thirty files joined
pass; the saved copy identical. His own deck was not read: he has played these under staging since late November.
Still staged: reply-stays, learn-resume, and the two lab-only switches.

## v737 (2026-12-19): chips-still and card-pair SHIPPED; reply-stays closes its last gap; the pause sheet in Tom's words
Tom on v736: "For the pause copy, can we say 'Previous session paused' instead of 'You paused this one' And should. continue where you
left, or start over. should that have a question mark at the end. / they answer is good between the initial exercises until the end
where it sends back to the test lab and the they response can be still speaking / also number chips, new word card second meaning are
good to go".
- **SHIPPED chips-still** (staged since 11/29) **and card-pair** (staged since 11/23): live for everyone; out of STAGED and the box.
  `startChipsPreview` deleted with its entry.
- **reply-stays, the last gap (still staged):** between two screens the next screen's own voice cuts the reply; at the end of a
  session, or on leaving one, nothing did, so the reply went on over the Test Lab (and would over Home). `_hushAtEnd()` stops the voice
  in `finishLesson`, `finishReview` and `leaveSession`, under the switch.
- **learn-resume, the sheet's words (still staged):** title "Previous session paused" (was "You paused this one"); the line ends on a
  question mark: "N of M done. Continue where you left it, or start over?". My answer to his question: yes, the sheet is asking. Chat
  ruled the old words 11/29; these are Tom's and are on the ledger.
Checked in the preview with a stand-in voice: on the last They answer screen with the reply speaking, ending the run and leaving it
each stop the voice once and land on Profile; with reply-stays on Before the voice is not stopped (the fault as he found it). The sheet
reads the new title and line. Staging off: chips-still and card-pair read on, reply-stays off. The box lists the five that remain. The
thirty files joined in load order pass. The saved copy identical. NOT heard on his phone.
Still staged: reply-stays, learn-resume, le-pedir, prices-hour, three-to-a-tag, and the two lab-only ones.

## v736 (2026-12-19): the Test Lab cleared out; the seven older staged changes each get a way in
Tom: "can we clean up the test lab, remove whats been decided and make the older staged changes have show me buttons". Nothing live
changed; no switch was shipped or retired.
**Removed (each a tool for a question since settled; all in git before this build):** the Sound check of 11/27 and the Sound test of
12/15 (ding-mixed shipped v727); the positions readout (jump work shipped v728 to v729); The first open after a trip, again, and Your
last trip's length (after-trip shipped v705, his dates set v712); Stats as it stood when your trip began (chat ruled 12/11: Stats never
fades); Play the session's end (ground options retired 11/6); Make the asks due and Make the sentences due; the trip batches row (its
two batches now have buttons in the box). `sts_pos_readout` and `sts_stats_asof` are cleared when Profile draws, so neither view can be
left on with no switch. screen-settings.js went from 826 lines to about 600.
**Kept:** the What changed box, the Speed log, Trips in your backup, the staging switch (its list now shows only the two lab-only
switches, mic-check and learn-reset-swipe; the other seven have Before / After in the box), Start over as a fresh learner, the dietary
pretend, the scenes readout, the made-up progress card.
**The seven, in the box, each opening straight in as a lab run (nothing recorded; X and the end return to the Test Lab):**
- card-pair: Open a card (four new word cards). chips-still: Open the number card (the one to ten set card). reply-stays: Play three
  replies (three They answer screens).
- learn-resume: Show me opens Learn with a sample pause of the first session and its sheet. The pause is held in memory only and taken
  back on leaving; the sheet's two buttons are the real ones.
- le-pedir: Play the line. prices-hour: the four sessions whole (Numbers past ten, Prices 1, The hour, Prices 2) and Paying's price
  lines. three-to-a-tag: the Counter, Table and Help lines read from the deck, and Help or Counter sentences whole.
- The last three rewrite the deck, so their Before / After rebuilds it on the spot (`_deckSeg`).
New in lesson.js: `_labStart`, `_deckLesson`, `startLessonPreview`, `startChipsPreview`, `startReplyPreview`.
**A bug caught before it shipped:** my first name for the helper, `_labRun`, already exists in srs.js; the page would not have loaded
lesson.js at all. `node --check` on each file passes that. The preview's console showed it. All thirty files are now also checked
joined in load order, which catches it.
Checked in the preview with a test profile made for the pane (its storage had been cleared; gluten-free, 26 days out): the box lists
the seven; every one of the eleven play buttons opens a lab run of the right kind (present x4; num_set; reply_hear x3; the le line; the
four number sessions at 21, 15, 12 and 15 beats; Paying's six; Help 23; Counter 36) and leaving returns to Profile; the variety clock
is put back. three-to-a-tag flipped: Help 11 lines After, 12 Before, with Necesito un hospital, por favor only in Before. prices-hour
Before takes the four sessions out of the deck and its button says so. le-pedir flips the line both ways. learn-resume: the sheet
shows After, comes down on Before with the Before line in the bar, returns on After, and on leaving the pause is as it was and nothing
of the sample is in the saved copy. Nine removed rows gone, seven kept rows present, no console errors. NOT run on his phone.

## v735 (2026-12-19): SHIPPED tab-quick, tab-pulse (the steady orange), tab-same: the tab bar
Tom on v734, asked whether Orange, always on is the pick and the bounce and the same-tab tap are good: "i like it". Live for everyone:
- **tab-quick:** the gold tab and the light move at the tap; the light is carried on a spring (at the new tab at 0.17 s whatever the
  distance, about a tenth past, settled by 0.48 s), the notch stretching with the hop and the glow swelling, both squashing as they land.
- **tab-pulse, as the steady orange:** the background lantern's orange sits under the active tab at a low level and grows once, then
  settles back, when the light arrives. The other two flares he compared (the gold bloom, the flicker that gutters) are deleted with
  their keyframes, the Test Lab pick and its stored key.
- **tab-same:** a tap on the tab you are on flares the light where it stands, draws nothing again, and returns a scrolled page to its
  top; a screen opened inside a tab still goes back to the tab's first screen.
The three entries left STAGED and the Test Lab (the What changed box is empty again). The two look classes stay on `<html>` for
everyone (`look-tab-quick`, `look-tab-pulse`), as shipped looks do.
Checked in the preview, staging off, the bar driven with stand-in tab screens (the pane has no profile): all three read on; `<html>`
carries both classes; at rest the light is `steady`, the orange at 0.3; Home to Profile moves the light and the gold tab at the tap,
0.48 s on the spring curve, `--hop` 3, `nl-swell` and `nl-notch-go` started; the tab you are on, scrolled 500 down: no draw, no fade,
the flare, the light not moved, one smooth scroll to the top. The pane's animation clock does not run, so the return to rest was read
from the stepped check at v733, not here. NOT re-run on the real screens: his phone on v734 is the evidence for those.
Still staged (older, untouched): chips-still, le-pedir, learn-resume, prices-hour, reply-stays, three-to-a-tag, card-pair, two lab-only.

## v734 (2026-12-16): STAGED tab-same (a tap on the tab you are on: the flare in place, no reload, back to the top)
Tom on v733: "i like how whe i turn the toggle for orange always on the button flickers and stays put. Can we have that happen when u
press the tab you are on? Also when you press the tab you are already on, does it have to reload? is that just how a web app works".
What he saw at the toggle: picking Orange, always on put `.steady` on a light that still carried `.pulse` from his last tap, so the
swell played where the light stood. Not designed, and he likes it.
The reload is ours, not the web's: `navTo` fades the page out and draws it again on every tap of the bar, the current tab included.
- **STAGED `tab-same`** (nav.js `_tabTap`, the bar's click handler; `navTo` itself is untouched, so the app's own calls redraw as they
  always did). A tap on the active tab: `_flareHere()` restarts the picked flare where the light stands (nothing if tab-pulse is off or
  under reduced motion); if the tab's own first screen is showing (`#app > .tab-screen` or `#app > .home`) nothing is drawn again, and a
  page scrolled more than 4 px glides to its top (the phone's habit); if a screen opened inside the tab is showing (renderProfileEdit's
  `.profile-edit`), it goes back to the tab's first screen through `navTo`, as before.
Checked in the preview. The pane holds no profile, so the bar was driven with the four tab renders replaced by stand-ins that draw a
`.tab-screen` and count their calls; the real screens' wrappers were confirmed from the code (each is appended straight into #app).
After, scrolled 600 down, the active tab tapped: 0 draws, no fade, `nl-swell` running, the light not moved, one scrollTo top 0 smooth.
At the top: 0 draws, the flare, no scroll call. With a `.profile-edit` screen showing: 1 draw, back on the first screen. Another tab:
as ever. Before and staging off: 1 draw per tap (the reload). tab-pulse off: 0 draws, no flare. The saved copy identical.
NOT run on the real screens or on his phone: the glide to the top on a long real page, and how the in-place flare feels.

## v733 (2026-12-16): a third flare (a low orange glow, always on, that grows once and settles); the native app list begun
Tom on v732: "can we try an option where it always has the small orange level we have and then the flicker doesnt bounce up. So it
just grows and descends. Also at what stage can we add the liquid glass effects? only when we convert this to a native app? And if so
are we making a running list of what we need to QA, confirm, or edit once we get to the native app stage, like the speaking skill".
- **tab-pulse, a third version (staged):** `.navlight.steady`: the lantern's orange sits under the active tab all the time at a low
  level (opacity 0.3, scale 0.9); when the light arrives it grows once, full at 0.2 s, and comes back down to that level by 0.9 s
  (`@keyframes nl-swell`), with no second rise. `nav.js _flareKind()` puts the pick on the light at every showTabbar, so the glow is
  there from the first paint. The Test Lab pick now has three: Orange, always on / Orange flicker / Gold bloom, kept under a new key
  (`sts_tab_flare`) so the new one is selected first. Before = no flare and no orange. tab-quick unchanged.
- **docs/native-app-list.md, new:** there was no such list; the items were scattered through decisions and STATUS. Fourteen lines in
  three groups: to build once native (the speaking check, the glass tab bar, haptics, native push), to re-test (the ding beside the
  voice, sound on silent, the voice, the strip behind the clock, pixel jumps), to confirm or decide (updates, staging, where progress
  lives, paying, timing). It also sets out the two kinds of native (a shell around the web pages; screens rebuilt in Apple's toolkit)
  and what each does and does not unlock. Rule: a web limit worked around gets a line there the same day.
- His question on glass, answered in chat: the real effect is the phone's own tab bar, so native only; a shell can lay a native tab bar
  over the web pages without rebuilding the screens. Not verified by building one.
Checked in the preview (values, not motion; the pane's saved profile had been cleared, so the bar was driven directly with the tab
renders stubbed): at rest the light is `steady`, the flare at 0.3 and 0.9 scale on the orange gradient; a tap runs `nl-swell`, 900 ms,
opacity 0.3, 0.89, 1, 0.74, 0.47, 0.33, 0.3 at 0 to 899 ms (one rise, one fall), then 0.3 with no animation left; the pick switches to
the flicker (rest 0) and the bloom (rest 0) and back; Before and staging off: no class, opacity 0. NOT judged for feel or for how the
steady orange sits against the gold glow on his phone.

## v732 (2026-12-15): due-plus SHIPPED ("20+ due"); a second flare for the tab bar to compare (the dark orange flicker)
Tom on v731: "i like the 20+. the tab bar looks good but can i see a second option to compare that has a dark orange flicker inside
closer to the background lantern that flickers as the light gets to the tab page like liquid glass does".
- **due-plus SHIPPED:** Home's Review badge reads "20+ due" above twenty, for everyone. Its entry left STAGED and the Test Lab.
- **tab-pulse, a second version (staged):** the first flare is one soft gold bloom. The second is in the background lantern's own
  orange (the candle wash's 201 106 43, a hotter 226 128 52 at its heart) and it flickers: it catches as the light arrives (full at
  0.16 s), then gutters, 0.42, 0.9, 0.3, 0.72, 0.22, 0.4, and is out at 0.82 s (`@keyframes nl-ember`, `.navlight.pulse.ember`). A
  picker under the section's note (`_tabPulsePick`: Orange flicker / Gold bloom, kept in localStorage `sts_tab_pulse`, read by nav.js
  at each tap) chooses which plays; the orange one is the default, being the one to look at. Before = no flare.
- tab-quick is unchanged from v731. Tom: "the tab bar looks good". Not shipped: he is still comparing, and the flare rides on it.
Checked in the preview (values, not motion): with no pick stored the light carries `.ember` and runs `nl-ember`, 820 ms, opacity 1,
0.42, 0.9, 0.3, 0.72, 0.22, 0.39, 0 at 164 to 819 ms, on the orange gradient; picking Gold bloom stores it, lights that button, and the
next tap runs `nl-flare`, 520 ms, on the gold gradient; picking back returns the flicker. Staging off: 101 due reads "20+ due"; the Test
Lab no longer lists the count. A still of the flicker at its fullest, 393 wide: a warm ember under the gold line, inside the bar. The
saved copy identical. NOT judged for feel: the flicker's rhythm and strength are a first guess.

## v731 (2026-12-15): tab-quick re-cut (a spring: there, a little past, settled; stretch and squash); STAGED due-plus (20+ due)
Tom on v730: "the tab bar is better but its mlssing movement, the liquid glass option has bounce and settles. It needs to feel more
organic. And honestly im leaning to 20+ and the todays 8 copy i think exists and is standard anyway. And we dont have to adjust the
learning engine for just a comms issue".
- **tab-quick, second cut (staged):** the light is carried on a spring (a `linear()` curve from a damped spring, damping 0.6): at the
  new tab at 0.17 s whatever the distance, about 9.5 per cent of the hop past it, back at rest by 0.48 s. On the way the notch
  stretches along the hop (`--hop`, 1 to 3: 1.65x for one tab, 2.45x for three) and the glow swells; both squash a little as they land
  (`.navlight.go`, restarted each tap). The light keeps one layer for good under the switch (`will-change: transform`), so nothing is
  swapped from layer to page drawing when a hop ends. Browsers without `linear()` get a plain overshoot curve, 300 ms. Reduced motion:
  none of it. tab-pulse (the flare) is unchanged and still separate.
- **STAGED `due-plus`:** Home's Review badge reads "20+ due" above twenty; twenty or fewer shows the number; under three, no badge, as
  before. One line in screen-home.js `practiceButton`. The queue, the dates and what a review picks are untouched. The re-dating idea is
  dropped on Tom's word (no engine change for a wording matter); the ledger's ruling request is withdrawn and replaced by a wording note.
Checked in the preview (no motion there: values and logic): After = travel 0.48 s on the `linear()` curve, will-change transform,
`--hop` 3 for Home to Profile and 1 for Profile to Stats, notch and glow animations running, the notch 2.45 wide and 0.8 tall at 125 ms
and back to 1 at the end, no animation left over at rest; Before = 0.26 s, no will-change, no animation. Count: 101 and 21 read
"20+ due", 20 reads "20 due", 8 reads "8 due", 2 no badge; Before and staging off read "101 due". The saved copy identical.
NOT judged for feel: the amount of bounce and stretch is a first guess from ESPN's numbers; only his phone says.

## v730 (2026-12-15): STAGED tab-quick (the tab bar answers the tap) and tab-pulse (the light flares as it lands)
Tom, 12/15, with an ESPN recording (20-52-43): he is weighing a bubble tab bar and likes that a far tab is reached as fast as a near
one; "Ours feels slightly delayed when clicking a farther tab". After three drawn options (today / the lantern on touch / a bubble
carrying the lantern): "im aligned with just keeping B's timing though is there any light pulse of the tab bar that we can adopt?"
**Measured from his ESPN recording** (the tab bar strip, frame by frame at 1/30 s): the bubble starts on the touch; one tab away it is
centred in about 0.15 s, four tabs away in about 0.20 s; the dark pill is settled by 0.30 to 0.35 s; it overshoots a little; while
moving it swells into a lens and the whole bar grows slightly. That bar is almost certainly the system's own (a native app gets it; a
page cannot bend light). **Ours, read from nav.js and styles.css, not from a recording:** nothing in the bar moved until the page had
faded out (180 ms), then the light travelled 260 ms: about 0.45 s from tap to landed, the same at any distance.
- **STAGED `tab-quick`:** at the tap the gold tab and the light move (nav.js `_navLightNow`, before the fade), and the light lands in
  200 ms (`html.look-tab-quick .navlight`). The page still fades and is drawn 180 ms later, unchanged. Still on finger-up (click), not
  on touch-down: a touch that slides off the bar should not move the light.
- **STAGED `tab-pulse`:** one soft bloom from the light's own place (`.nl-flare`, a new span inside `.navlight`), rising as the light
  is carried, fullest at 0.2 s as it lands, clear by 0.52 s; held inside the bar by its clip. It is the one light, with nothing added
  to any tab (the one-light law). Kept on its own layer always, so the phone never swaps layer for page drawing on it. Not under
  reduced motion. With tab-quick off, the bloom waits the same 180 ms the light does.
Both have a section in the What changed box (notes only: the bar is under his thumb).
Checked in the preview (it runs no animation frames: logic and values only): both After = at the tap the light's place and the gold
tab have changed, travel 0.2 s, a `nl-flare` animation of 520 ms, opacity 1 at 208 ms and 0 at its end; both Before and staging off =
nothing at the tap or at 120 ms, changed by 420 ms, travel 0.26 s, no flare; pulse alone = flare delayed 180 ms; the same tab tapped
again starts nothing; the saved copy identical; a still of the flare at its peak looks as intended at 393 wide. NOT judged for feel:
only his phone can say whether 0.2 s and the flare's strength are right.
**The Review count ("100 due"):** options given in chat, nothing built. His question, whether a daily share plus spreading the pile
still lets a learner catch up, is answered in chat; the scheduling half needs chat's ruling.

## v729 (2026-12-15): SHIPPED whole-points, reveal-still, pick-paused, where-pill, trip-backup; the What changed box is empty
Tom: "yes those two belong in the batch i approved, yes daily pick, new trip, and trips in medals in my backup are good". Live now:
- **whole-points:** every block of a session screen starts on a whole point (look class kept on `<html>`, `--qtop` exact).
- **reveal-still:** the English line after a right answer fades in where it rests.
- **pick-paused:** on the trip, a session paused today takes Home's tile in front of the daily pick.
- **where-pill:** the Where to next? tile carries the New trip pill.
- **trip-backup:** finished trips, their medals and the after-trip answers ride the synced record; merge down is a union (the vault
  laws); a closed trip whose record was lost is made again from the backup's own figures and marked rebuilt. His readback on 12/13
  matched, one trip both sides.
The five entries left STAGED and the Test Lab; `LOOK_SECTIONS` is empty and the box reads "Nothing to look at right now". The Show me
helpers went with their sections. **Kept on purpose:** the backup readback, now its own Test Lab row ("Trips in your backup": back up
now and read back what the server holds), because a sync feature needs its ground-truth check after the ship as well.
This closes the note in v728: live now has the same set Tom played. Still staged (older, not named today): chips-still, le-pedir,
learn-resume, prices-hour, reply-stays, three-to-a-tag, card-pair, and the two lab-only ones.
Checked in the preview, staging off: all five read on and the older seven read off; `<html>` carries the four look classes; the
between-trips tile has the New trip pill; a session paused today takes the tile on a sample trip day; a build screen's `--qtop` is
"82.000px" and its built line sits at 315; `tripBackupOn()` true; with staging on the box is empty and the backup row and the Sound test
are there; the saved copy identical. Not re-run here: a real backup and readback (the pane has no account), and a real restore.

## v728 (2026-12-15): SHIPPED slide-flat, fuse-steady, opts-whole, ring-digits
Tom, asked about those four by name: "yep those are all good". Live for everyone now:
- **slide-flat:** a session screen slides in by its position, with no layer, so nothing lands a few pixels off when the slide ends.
- **fuse-steady:** the built sentence grows on a line that does not move.
- **opts-whole:** a new word card's two buttons are drawn whole and start on a whole point.
- **ring-digits:** the between-trips ring number in the dial digits.
How: the four entries left STAGED (SHIPPED comments) and the Test Lab; `applyLook` now reads a look whose key has left STAGED as on for
everyone, so the three CSS looks keep the exact class Tom played them with (`look-slide-flat`, `look-opts-whole`, `look-ring-digits`).
`_ringDigitsShow` deleted with its section.
**Still staged, not named in his word, so not shipped:** whole-points, reveal-still, pick-paused, where-pill, trip-backup, and the older
ones. Note: Tom played the four with whole-points and reveal-still also on (staging); live gets the four without those two. That
combination is not one he has looked at; with staging on, his own phone is unchanged from what he approved.
Checked in the preview, staging off: `<html>` carries the three look classes and not look-whole-points; all four switches read on,
whole-points and reveal-still read off; a card arrives with the `qenter-flat` slide, positioned, its buttons' row with the 4px outline
room; staging on: the Test Lab lists whole-points, reveal-still and the Sound test and none of the four; whole-points' Before / After
still flips its class; the saved copy identical. The fuse itself was not re-run (its code is untouched; only its switch now reads on).

## v727 (2026-12-15): ding-mixed SHIPPED: the right-answer ding no longer freezes the page
Tom's word, after playing v726: "I think it's working now", then "i can live with the ding not playing on silent". His Speed log on
v726: no freezes, no slow taps, nine dings in ambient mode at 0.01 to 0.04 s, four of them 0.0 to 0.2 s after the word's end.
Live now: where the browser lets a page choose its sound mode (iPhone), the app asks for the ambient (mixing) mode at load and before
each ding; a right or wrong ding plays the moment the answer is given, over the word, and the voice is not cut for it. If the phone
does not take the mode, and on every browser that has no such choice, the voice is cut before the ding, as before. The STAGED entry
and its Test Lab section are gone; the Sound test and the Speed log stay in the Test Lab.
Changed for him knowingly: with the phone on silent the ding is now expected to be silent too, like the voice (it used to play). Not
measured: he accepted it without trying it. Not heard from him: whether the ding over the word sounds right; he raised no objection.
Checked in the preview, staging off, with stand-ins: an iPhone stand-in gets the mode set to ambient once, the ding 0.6 s into the word,
no cut, the word ending after it; a browser with no sound mode cuts then dings; a phone that refuses the mode cuts then dings; the Test
Lab shows the Sound test and no ding entry; the saved copy identical.
His question, "I'm assuming both won't be an issue when it's not a web app": answered in chat. A native app sets its own sound rules and
the voice and ding would share one channel, so neither the handover nor the split on silent would arise; the same is expected of
recorded voice clips inside the web app (planned once Spain's words are final). Neither is measured.

## v726 (2026-12-15): the ding's freeze measured and its cause found; STAGED ding-mixed (the mixing sound mode); tap-first RETIRED
Tom ran v725's Sound test ("Yes I heard Buenos Dias") and played cards; five screenshots. **His phone's numbers** (seconds inside the
clip's play call; the page could not run for the same length each time):
- playback mode (the app's, since v208): ding alone 0.03, 0.02 · 0.4 s into the word **0.80** (and the word's end was never reported) ·
  voice cut, then ding 0.02 · as the word ends **0.79** · 0.3 / 0.7 / 1.5 s after the word 0.03, 0.02, 0.02 · and again at the end of the
  run, into the word **0.79**.
- ambient mode: into the word 0.02, as the word ends 0.02; words 1.29 and 1.07 s, both ended. transient mode: 0.02 and 0.02; 1.13, 1.08.
- WebAudio: call 0.00, but with its context running the next two words read NOT SPOKEN. Out, as the v207/208 saga found.
- His cards (thirteen dings): every one within 0.0 to 0.2 s of the word's end held the page 0.78 to 0.81 s; 0.8 s after, 0.01; 2.2 s
  after, 0.03. Seven of the slow ones were v723's own held dings ("ding held for the word").
**Cause, as far as measured:** in the playback mode the phone makes the page wait about 0.8 s when the clip starts while the voice is
sounding or has only just stopped; in a mixing mode it does not. Why the phone does that (handing the speaker from the voice to the page)
is my reading, not a measurement. The sporadic slow tap Tom first reported = an answer landing in the fifth of a second after the word.
**tap-first is RETIRED** (never shipped): both cuts assumed the cut was the hold (it costs 0.00 s), and the second moved every ding to the
word's end, the worst place. Its code is out of audio.js; speak() is cut-and-say again.
**STAGED `ding-mixed`:** the page asks for the `ambient` sound mode (`_soundMode()`, at load and before each ding, so the Test Lab's
Before / After takes at the next sound); a grade ding plays at once and the voice is not cut for it. Off / live: `playback`, the voice
cut before a grade ding, unchanged. The Speed log's ding lines now carry the sound mode. The Sound test puts back the mode the app asks for.
Checked in the preview with a stand-in voice and a stand-in sound mode (the pane has neither of the phone's): After = mode set to ambient
once, the ding played 0.6 s into the word, no cut, the word ended after it; Before = mode set to playback, cut, then ding; staging off =
playback never changed, cut, then ding; the saved copy identical; the Test Lab section renders with Open a card; no reference to
tap-first left in the code. NOT PROVEN on his phone in a real card: the two ambient rounds are two samples. NOT KNOWN: whether the ding
is loud enough over the word, and whether it still plays with the phone on silent (an ambient sound normally does not; the clip in
playback mode does, measured 11/29).

**Tom's phone, 8:24 PM, v726 (his Speed log screenshot, "I think it's working now"):** no freezes, no slow taps; nine dings, all in
ambient mode, 0.01 to 0.04 s, among them 0.7 / 0.9 / 1.0 s into the word and 0.0 / 0.1 / 0.1 / 0.2 s after its end (the window that held
the page 0.8 s in playback mode). The freeze is cured on his phone under ding-mixed. Not yet answered: how the ding sounds over the word,
and the ding with the phone on silent. No ship word yet.

## v725 (2026-12-15): the Sound test said nothing on his phone; it now speaks inside the tap; every ding logged with where the voice was
Tom ran v724's Sound test (two screenshots, 8:02). Read off them: all seventeen rounds, call 0.00 to 0.08 s, froze 0.00 to 0.06 s, ding
"yes"; **and every voiced round "word no end"**, round 1 (the word alone) included: the phone reported neither a start nor an end for any
word in 5 s. The sound mode's state read "?" (his phone gives a type and no state). So the test never had the voice and the ding together:
it timed the ding alone seventeen times. What that does show: the clip's play() alone costs 0.02 s on his phone, in every sound mode; the
0.8 s hold on cards needs something the test lacked, and the voice is the thing it lacked.
Why no voice, most likely (not proven, I cannot see his phone): the test said its first word 1.5 s after the tap, on a page that had not
spoken since it was opened, and an iPhone lets a page speak only once it has spoken inside a tap; it drops the request with no event.
The app's cards speak 0.35 s after a tap, which the phone counts as the tap. My test was wrong, not his run of it.
Built (no change to the app, nothing staged or live touched):
- **The Sound test says its first word inside the tap** (both buttons). A word the phone reports nothing for reads NOT SPOKEN, and if
  round 1 is not spoken the test stops and says so, instead of timing dings in silence. Each voiced round now records whether the phone
  says the voice is speaking at the ding. The wait for a silent word is 3.5 s, not 5.
- **The Speed log lists the last twelve dings, each with where the voice was** (audio.js `_voiceNote`: "0.6 s into the word", "the word
  ended 0.1 s before", "ding held for the word", and where the phone's own speaking flag disagrees). This comes from real cards, so it
  answers the six-in-ten question even if the test fails again. Staging only; the app never reads it.
Checked in the preview with a stand-in voice (numbers there say nothing about the phone): a voice that reports nothing stops the test
after round 1 with the message; a voice that reports runs all fourteen and the first speak call happens inside the click; a card answered
with tap-first on logs "the word ended 0.0 s before, ding held for the word"; with it off, "1.0 s into the word"; the saved copy
identical after. NOT run on an iPhone.

## v724 (2026-12-15): the Sound test: the ding, every way, timed on Tom's phone
Tom played v723: "It's still laggy." His Speed log, read off his two screenshots: seven freezes of 0.76 to 0.81 s on cards (one of 0.32);
three slow taps (Please, Hello, Good evening / night: 0.80 to 0.83 s to handle and draw); and the new Sound calls line named the call:
**cut the voice 26 times, longest 0.00 s; start the voice 26 times, longest 0.00 s; play the ding 10 times, longest 0.81 s**, six of the
ten holding the page 0.78 to 0.81 s. So:
- The freeze is inside the clip's `play()`. Cutting the voice never was the hold: my v722 and v723 reasons were both wrong on that point.
- v723's late ding did not cure it: the ding played at the word's end froze the page just the same (7:43:52, a freeze with no tap).
- Four dings of ten were instant. Which four, and why, the log cannot say.
Not known: whether the hold needs the voice to be speaking, just ended, or recently used at all; whether the phone's other sound modes
or WebAudio avoid it. No fix is guessed this time. **Built: a Sound test in the Test Lab** (screen-settings.js `soundBenchRow`, under the
Speed log). Part 1, fourteen rounds with the app's own clip: the word alone; the ding alone, twice; the ding 0.4 s into the word; the voice
cut then the ding (live today); the ding as the word ends and 0.3, 0.7, 1.5 s after it; the same two in `ambient` and in `transient` sound
mode; and back in `playback`. Part 2, in its own tap: the same ding through WebAudio, alone, into the word, at its end. Each round records
the seconds inside the play call, the longest the page could not run, whether the clip reported playing, how long the word took, and the
phone's sound mode and state before and after. The list is kept across reloads. The sound mode is put back to `playback` whenever the
test ends or is left. Nothing in a session changes; nothing staged or live changed in this build.
Checked in the preview with a stand-in voice (the pane has no iPhone sound system, so its numbers mean nothing about the phone): all
seventeen rounds ran and were saved; with the clip made to block 0.30 s whenever the stand-in voice was speaking, rounds 4, 10, 12 and 14
read call 0.30 / froze 0.28 to 0.29 and every other round 0.00; the mode read playback at the end. NOT run on an iPhone.

## v723 (2026-12-15): tap-first re-cut: the voice is never cut; the Speed log times each sound call
- Tom (speed log screenshot and recording 07-29-33, v722): "Here's a screenshot of the speed log and the delay when I press the tile while the word is being said".
- His phone's log: start 0.53 s (page 0.17, 38 files by 0.50). FIVE FREEZES of 0.76 to 0.83 s, all on `session: present`. One slow tap ("Good morning": finger 0.13 s, 0.00 s waiting, 0.81 s to handle and draw) with the voice flag OFF. Eleven ordinary taps at 0.00 to 0.02 s.
- The recording (probe.swift): card 1, Continue at 1.483 and the green at 2.317; card 3, 9.652 and 10.452. So v722's deferral worked as written and did not help: the freeze came one frame later, stalling the 160ms turn to green and every tap. Card 2 (the logged slow tap): Continue and green together at 7.368, the freeze inside the tap, though the phone reported the voice as not speaking.
- So: the freeze is real, about 0.8 s, in a sound call near the voice; WHICH call is not known (cut, start, or the ding), and the phone's "speaking" flag is not a reliable guard.
- `tap-first`, second cut (audio.js): under the switch nothing cuts the voice. `speak()` asked for while a word is being said is HELD (the newest only, with its #qbody) and said when that word's `end` arrives (a 3 s net falls back to cut-and-say); a grade ding asked for while the voice speaks is played at the word's end (1.6 s net), and both are dropped if their screen has gone. The current utterance is kept in `_curU`. Off: as live.
- `_timeAudio(name, fn)` wraps the three calls (cut the voice, start the voice, play the ding); `SPEED.sound` counts each and keeps any over 50 ms; the Speed log row prints the counts, the longest of each, and the slow ones.
- Not covered: the direct cuts in lesson.js (the arrows' hop, leaving a session) and the settings voice test still cut; a ding played just after a word ends may itself hold the page (card 2 suggests it can): the log will say.
- Checked in the preview with a stand-in voice (a cut while speaking holds 400 ms): After, answer during the word = 4 ms, green and Continue set, no cut, the ding only after the word ends; answer then Continue during the word = no cut, the next card's word held and said when the old one ends, the stale ding dropped; Before = 401 ms inside the tap. The row printed "cut the voice 5 times, longest 0.40 s" and the slow call with its screen. Saved copy untouched. NOT PROVEN on an iPhone.

## v722 (2026-12-14): STAGED tap-first (a tap during the voice answers at once); the Speed log
- Tom (v721, slide-flat on: "nothing is shifting"; then recording 21-44-41): tapping the meaning on a card "feels different than before and is a little slow", "It seems sporadic, it happens on cuanto Cuesta here. Is there anything we can use to monitor load times of the app and anything that could be slowing things? Like maybe the test lab getting big is just slowing the app down".
- Measured (probe.swift, 60 a second): ¿Dónde está?: card in by 9.90, the button pressed at 11.950, green with Continue at 12.037 (0.09 s). ¿Cuánto cuesta?: card in by 13.45, pressed at 14.383, green with Continue at 15.220 (0.84 s), the button down throughout, the audio button still animating to 14.87. The 21-07 recording (old slide): 0.12 and 0.15 s, both taps well after the voice. So the slow tap is one made while the voice is speaking, and the slide change is not in it.
- The read (not proven on the phone; the Speed log will say): `playSound("correct")` cuts the voice first (the 8/18 fix for the swallowed ding) and `speechSynthesis.cancel()` holds the page on an iPhone; the green and Continue are set after it returns.
- STAGED `tap-first` (audio.js playSound): a grade ding while the voice is speaking is put off to the next drawn frame (rAF then a zero timer, a 150ms timer as the net), cut and ding together; every caller's result is drawn first. No call site changed.
- THE SPEED LOG (ui.js `SPEED`, staging only; localStorage sts_speed_log; Test Lab row `speedLogRow`): the start (page, files, first screen built, slowest files; `speedBootDone` from app.js), freezes (a 50ms beat more than 150ms late, with the screen and whether the voice was speaking), slow taps (finger down, wait to be handled, time to handle and draw, what was tapped). iPhone's browser has no long-task or event timing a page can read, so it is measured by hand.
- The Test Lab's cost, measured in the preview: the app is 1.53 MB of source, screen-settings.js 64 KB of it (4%), run only when Profile opens; a staged-switch lookup is 0.0005 ms and a card makes 3, a build 2, Home 73; a card renders in 3 ms, Home in 3.3, Profile with the Test Lab in 9. Not a cause.
- Checked in the preview: with a stand-in voice whose cut takes 400ms, Before = the tap's handler takes 401 ms and the cut is inside it; After = 1 ms with green and Continue set, the cut 19 ms later; staging off reads as live. The log recorded a start (0.48 s), a forced 0.4 s freeze with its screen, and a slow tap with the voice flag; the row prints them. Saved copy untouched. NOT PROVEN on an iPhone.

## v721 (2026-12-14): STAGED slide-flat (the slide with no hand-over); the card preview; v720's explanation corrected
- Tom (recording 21-25-17, v720 with whole-points on; two readout screenshots): "Also the tiles are now jumping on exercise load".
- Measured (60 a second): on each load the tile block is drawn at rows 1729-1999 while the screen slides in and at 1734-2004 from the frame the slide ends (5 px; a one-row block 2 px). The ruled lines go 1201 to 1200 on the same frame. Every block was on a whole point (his readout: body 141, top 144, lines 400 by 54, built row 354, answers 577 by 90).
- NOT NEW TONIGHT: his 19-51 recording (v717, before whole-points) has the same 1771 to 1776 on load. And in the 10/28 recording the tiles REST at 1772, the "during the slide" rows: before 11/29 the screen stayed on its layer for good.
- CORRECTION to v720: part-points are real and worth removing, but they are not the whole cause. A block on a whole point still moves at the hand-over (lines 1 px, tiles 5). There are two ways the phone draws a screen, on the slide's layer and with the page, and they disagree by amounts that are not rounding. The jump is the moment one is swapped for the other. That moment was made visible by Code's own staged change of 11/29 (chips-still's `qrest`: the slide lets go at its end). So whole-points did not cause tonight's jump and did not cure it.
- STAGED `slide-flat` (styles.css after `#qbody.leaving`; LOOK_CLASSES look-slide-flat): the slide in and out move #qbody by `left` (a keyframe from 110% and a transition to -110%), not by a transform, so the screen is never on a layer of its own: one way of drawing from first frame to last. Reduced motion keeps its crossfade. Open risk, his to judge: `left` is drawn frame by frame on the main thread, so the travel may be less smooth than a transform.
- `startCardPreview()` (lesson.js): four new word cards as a lab run. The opts-whole row, the slide-flat row and the readout's card button use it; `_cardLesson` is deleted (it opened Tom's next session, which began on a listening exercise: his second screenshot).
- His readout also shows flow screens are on whole points on the phone already (heights 17, 16, 52: WebKit rounds a plain line's height), so v720's "half-point lines" came from the preview and is unconfirmed for the phone. Still no readout of a card.
- Checked in the preview at 393 by 852 (animations stepped by hand; the pane draws no frames): After: animation qenter-flat, no transform at any point, left 187.078 at 60ms where Before's transform is 187.078, every block's top the same mid-slide and at rest, the exit ends at the same place (x -374.7) and the page is not widened; Before: as live. The card preview: four cards with two buttons each, ends on the Test Lab, saved copy and memory identical. NOT PROVEN on an iPhone: that the jump is gone, or that the travel is smooth.

## v720 (2026-12-14): the cause of the jumps named; STAGED whole-points; opts-whole gains the whole-point nudge; a positions readout
- Tom (recording 21-07-22): "The intro card buttons now shift down. Why does this shift keep happening in so many places?"
- Measured (60 a second): on each card the two buttons sit at rows 1164-1307 while the card slides in and at 1166-1309 from the frame the slide ends (2.617, 5.767, 9.167), the whole row at once; every other line of the card moves up 1 on the same frame. The row is 144 tall with its bottom border whole, so opts-whole's outline cured the cut. His 7:34 screenshot (before the outline): buttons drawn from 1167 and cut at 1308, the foot of a 144 box placed at 1164. So the drop is older than v718: the row's layer is placed on the whole point (388), the row's true place is a part-point, and the cut was that offset showing.
- THE CAUSE OF THE CLASS: blocks sit on part-points. Two sources, both measured in the preview at 393 by 852: (a) the anchored layout places blocks at shares of the screen height (top 136.313, built row 354.438, band 400.438 and 53.672 tall, answers 577.453); (b) in flow, small text at 1.5 spacing is half a point tall (15px gives 22.5; the 12/2 type scale made small text 11, 13, 15). An iPhone has 3 pixels to a point and rounds a part-pixel one way for page-painted content and another for a layer; every layer that comes or goes (a slide ending, a fade, a press, a held layer) can move what sits on a part-pixel by 1 to 3 pixels. That is the 10/2, 10/17, 10/28, 11/29, 12/13 and 12/14 faults.
- STAGED `whole-points` (styles.css block after .odd-answers; LOOK_CLASSES look-whole-points; lesson.js _anchor): each anchor is `calc(round(Ndvh, 1px) - var(--qtop))`, the band's height and the row pitch are rounded, the answers' centring is `translate: 0 round(-50%, 1px)` (not atpad or odd-answers), and --qtop is exact (3 decimals) under the switch so the body's own fraction does not leak in. A browser without round() drops the rule and keeps today's place.
- `opts-whole` gains `_wholePoint(opts)`: the row's top is measured on the device and its margin nudged (under half a point) to a whole point, at render, at 420ms and when fonts are ready.
- THE POSITIONS READOUT (`_posReadout`, localStorage sts_pos_readout; a row under the box, `posReadoutRow`): a session screen lists each block's top and height as the device computes them, a star on a part-point. For Tom to screenshot: the preview is not an iPhone.
- Checked in the preview at 393 by 852: a card whose row sat at 393.891 sits at 393.992 with the nudge (the pane's own scaling; 394 intended), 393.891 in Before; six sessions, seventeen kinds of exercise, 47 top-level blocks in the anchored layout: 45 on part-points in Before, 0 in After, largest move 0.742 points; the green line stays 6.5 above the band in both; no errors. Readout on and off. Saved copy untouched. NOT PROVEN on an iPhone: that whole points stop the jumps. Not covered: flow screens other than the card's button row (cards' other lines, pairs boards), the green line's own half point.

## v719 (2026-12-14): the Test Lab's two play buttons open a build straight in (no Review chooser)
- Tom: "can the open review button just take me to a relevant exercise instead of just choose which review".
- `startBuildPreview(listen)` (lesson.js): four place sentences to build (met ones first), as a lab run (`run.lab`: nothing recorded; the X and the end return to the Test Lab; `run.labEnd` is the closing toast, the batch preview keeps its own). "Build a sentence" (fuse-steady row) alternates listen-and-build with the plain build; "Play an answer" (reveal-still row) is four listen-and-builds, the only build whose English line arrives after the answer. With sound off a listen-and-build becomes the plain build, as in a session.
- `_playRow(text, label, open, here)`: here = opens from the Test Lab without going to Home first. "Open a card" is unchanged.
- No staged switch: it is a Test Lab control only. Live sessions are untouched.
- Checked in the preview at 375: each button opens on the first build with no chooser; four played through with the new shape and the held reveal on each; the English line present on every listen-and-build and absent on the plain build; the end and the X (Quit lesson) both land on the Test Lab; the saved copy and the in-memory learn, sessions, stats and session count identical before and after.

## v718 (2026-12-14): STAGED fuse-steady and opts-whole; reveal-still loses the rise (Tom's recording 12/14 19-51 and a screenshot)
- Tom: "At 8.3 seconds the English translation does slightly bump up after materializing. Also around 7.5 the transition from the blocks to the regular text starts to settle low but bumps up to settle on the green line. It makes it feel jumpy. Can we make the words settle straight to where they sit on the green line. Also on the intro cards the two buttons have been clipping at the bottom for some reason".
- Measured (rows.swift, 60 a second, 1180x2556), reveal-still was on (After):
  - The built line's baseline (the word "una", no tails), first build: rows 1143, 1141, 1143, 1140, 1141, 1143, then 1146-1147 for four frames (7.433-7.483), then 1144 from 7.500 and at rest. The second build (15.2 s) does the same. Whole-point steps all through the 450ms growth; start and rest are 1 device px apart. Cause, as read: the fuse animates font-size, and the iPhone rounds a line's metrics to whole points at each size. Not reproducible in the preview (Chrome does not round this way).
  - The English line: shows at rows 983-1019 (8.117), 982-1018 (8.167), 981-1017 (8.267), then still to the clip's end. So the 12/13 drop is cured by the held layer; what is left is the tail of the reveal's 5px rise, seen because the line's fade starts 150ms into it.
  - The two buttons (his screenshot at 4x): the bottom border of both is absent and the corners stop short. `.opts` has been its own layer (translateZ(0)) since v421; in the preview the row sits at a fractional place (393.89 to 457.89).
- STAGED `fuse-steady` (lesson.js fuse, anchored branch; styles.css): at the tap each word's text is wrapped `.wl > .wt`. `.wl` is set at the final face and size (22/600, line 36) from the first frame, so the line's height and baseline are constant; `.wt` carries the tile's own face/size/weight (read at the tap into --t-ff/--t-fs/--t-fw) and grows to 22 with line-height 0. Where the letters sit at the tap and at rest is measured in both shapes (Range rect top, a second hidden clone) and carried as --r0 and --rF on a `top` that eases with the growth. `.word` no longer animates font-size under `.steady`.
- `reveal-still` (same switch): `.res-grown.held` also sets `transform: none`: the reveal fades in where it rests. This takes the 5px rise off everything in the reveal, the Spanish answer line on pick and listen screens included.
- STAGED `opts-whole` (LOOK_CLASSES, class look-opts-whole): the pill-whole cure on `.opts`, an unseen outline (2px, offset 4) that gives the layer room. Why it began lately is not known.
- Box: three rows. `_playRow(text, label, open)` replaces `_revealRow`; `_cardLesson()` finds the first unplayed session that opens on a card with two buttons.
- An error of mine, caught before commit: a replace in screen-settings.js removed `_pickPausedSeg` and `_pickPausedShow` (they sat between the two anchors); the preview's console showed it, restored from HEAD.
- Checked in the preview at 375 (the pane runs no animation frames, so `fused` was added by hand): one sentence built both ways (six words, two rows): every word's text rect and box identical at the tap and at rest, to 0.000 px; the green lines the same widths and places. New shape, letters forced to nine sizes from 17 to 22: baseline 28.000 from the word's top at every size, word 38 tall, row 38. Continue moves on. Before: no wrapper, reveal `translateY(5px)`; After: reveal `transform: none`, will-change kept. `.opts`: outline present in After, absent in Before, box unchanged. Staging off: all three as live. Open a card opened Help words on a NEW WORD card. Saved copy untouched. NOT PROVEN: any of the three on an iPhone.

## v717 (2026-12-14): STAGED ring-digits: the between-trips ring's number in the other dials' digits; the Review count answered, nothing changed
- Tom (his own Home, 17 of 30, Review "101 due"): "Words are showing due for me right now and also are the numbers in the dial Jakarta?"
- The number: it is Plus Jakarta Sans (`.at-ring-c .at-num`, --font-title, 700, 38px) but the rule also set `font-variant-numeric: tabular-nums`, which swaps in the typeface's fixed-width figures: the 1 has a foot and "17" is 45.6 wide against 36.5. `.ring-num` (the readiness dial) has never set it, so the two read as different typefaces.
- STAGED `ring-digits` (the first LOOK_CLASSES entry since v692: class `look-ring-digits` on <html>; styles.css sets the number back to `normal`). Box: a Show me on a sample Home at 17 of 30 with Before/After.
- The due count: no change. It is chat's 12/13 ruling (finishing: Review "shown, with its count"; at rest: no count). The number is real: in yesterday's copy of his backup, 119 of 169 met words were past their date, 45 dated before the trip, 58 inside it (due-cap put them there), 16 since; 95 were last seen in November. Asked Tom whether he wants the count off while finishing too.
- Checked in the preview at 375: After = fixed-width off, 36.5 wide, identical to a `.ring-num` drawn beside it (same face, size, weight, width); Before = tabular, 45.6, the 1 with a foot, as on his screenshot; staging off = Before; Back clears the sample; saved copy untouched. Not checked on a phone.

## v716 (2026-12-13): STAGED pick-paused: on the trip a session paused today takes Home's tile, in front of the daily pick
- Tom: "if i pause a daily pick session it should show me the paused session on home action tile".
- Was: on the trip Home drew the pick tile whenever the day's pick was not spent, so a paused pick session was hidden behind it (the places stayed marked, and Start made a new session). Off the trip a paused session already comes first (heroState, shipped `resume`).
- STAGED `pick-paused` (screen-home.js renderHome): with a session paused today, the tile is heroTile(), which is the Paused tile ("Continue: Review", "2 of 17 done. It picks up where you left off."). Any session paused today, not only the pick's. Finishing it logs a session after the pick's start, which spends the pick as before.
- The tile's words are the paused tile's own, unchanged; it does not name the places picked.
- Box: a Show me on day 3 of a 7 day sample trip with the steps to pause one. Under the sample the pick is not marked, the pause is real.
- Checked in the preview at 375: pick two places, start (17 questions), pause at 2: Home shows Paused / Continue: Review / 2 of 17 done; Before shows the pick tile; resume opens the session at question 2 of 17 and clears the pause. The saved copy was not touched. Not checked on a phone.
- Ship words owed: pick-paused, reveal-still, where-pill, trip-backup.

## v715 (2026-12-13): STAGED reveal-still (the English line drops 2 px after it appears); SHIPPED daily-pick; the where-pill reads New trip
- Tom (with recording ScreenRecording_12-13-2026 21-10-47): "yes i meant new trip. And the daily pick looks good. But i saw that the translation on exercises shifts down after materializing".
- **Measured from his recording** (1180x2556, read at 60 frames a second, scratchpad rows.swift): on Listen and build the sentence, the English line "A cortado, thanks." first shows at 4.035s on rows 982-1016, holds there, and sits on rows 984-1018 from 4.185s on, in one step. The Spanish under it (rows 1095-1144) never moves. 2 device px = two thirds of a point.
- **The timing names the frame:** the line's fade starts 150ms into the reveal's 300ms rise (.res-grown: opacity and translateY 5px), so 150ms after it shows is the end of the rise. The 10/17 finding was the same drop at the end of the line's own fade (cured with will-change: opacity on the line). This one is the parent's hand-back.
- STAGED `reveal-still`: resolveCorrect gives the reveal the class `held` (`will-change: transform, opacity`), so its layer exists from the start and stays. Off: as live.
- **Not proven:** the preview draws no frames and is not an iPhone. Only Tom's phone can say. Suspected trigger, also unproven: chips-still (11/29, staged, on in his phone) took #qbody off its own layer.
- SHIPPED `daily-pick` (his word: "the daily pick looks good"): Home on the trip, places on the tile, the middle size, the arrow strip is Start. Its box section and helpers are removed.
- `where-pill` (still STAGED): the pill reads New trip ("yes i meant new trip"); the Next trip button and `WHERE_PILLS` are gone, the word lives in AT_WORDS.wherePill.
- Checked in the preview at 375: After gives the reveal the class and will-change transform, opacity; Before and staging off do not; the box's Open Review opens the Review sheet; the pill reads New trip in After and is absent in Before; with staging off and a trip two days old, Home shows the pick tile (165, six places). The saved copy was not touched.
- Ship words owed: reveal-still (after he plays it), where-pill, trip-backup.

## v714 (2026-12-13): daily pick tile = the middle size (Tom's pick); the where-pill reads New trip
- Tom: "we are already on the home page so saying go back home is odd. And the tile is literally for the next trip so that actually makes the most sense to me. And i like the middle for the daily pick".
- Daily pick (still STAGED `daily-pick`): the middle size is the tile: 165 tall, both lines, places 34 high, the normal tile's arrow strip is Start (dim until a place is picked). The first build (233, gold Start button) and the 135 one are deleted, with their buttons, `PICK_SIZES`, `pickSize` and `sts_pick_size`.
- `where-pill` (still STAGED): "Back home" and "Trip finished" are gone. The pill reads **New trip**; **Next trip** is a second button, since his words were "the next trip" and the option was "New trip" (Code read it as New trip; asked in the report). Key is now `sts_where_pill2` so an old press cannot point at the wrong word.
- Checked in the preview at 375: the tile is 165, title on one line, six places none cut, a fourth cannot be picked, the strip is off with none picked and starts a review of the three picked (12 items under "Counter, Table, Street"); the pill reads New trip, the button gives Next trip and back; both Show me samples clear on Back. The saved copy was not touched. Not checked: a phone, the strip's press (no motion in the pane).
- Not ship words: both are picks. Ship words owed: daily-pick, trip-backup, where-pill.

## v713 (2026-12-13): STAGED where-pill: a pill on the Where to next? tile, three wordings for Tom's pick
- Tom: "i also think the where to next tile is kinda bare. Should we add a yellow pill saying something in the top left corner ?"
- STAGED `where-pill`: Home at rest between trips, the tile carries the same pill every other Home tile has (heroTile kicker; it was built with none). It is a label, not a button (`plainPill`): the other tiles' pill opens the words behind the tile, this tile has none, so a tap on it is a tap on the tile. Off: no pill, as live.
- Three wordings, all Code's DRAFTS, behind named buttons in the box and the Show me bar (localStorage `sts_where_pill`, this phone only): Back home (first), Trip finished, New trip.
- The Show me draws Home at rest as a sample (betweenSimSet), so it shows on any phone.
- Checked in the preview at 375: the pill sits where the normal tile's does (16 in, 27 down, 22 tall; tile still 135), each button changes the words on the spot, Before removes it, a tap on the pill opens Where to next? once and no words bubble, Back clears the sample, staging off gives no pill. The saved copy was not touched. Not checked on a phone.

## v712 (2026-12-13): SHIPPED record-lines; the staged daily pick's tile in three sizes for Tom's pick
- Tom: "can i see other size options for the daily pick. I think the tile may be too big, like is there an option closer to the normal size tile. And the last two lines in trip record is good".
- SHIPPED `record-lines` (his word on it): "4 days played in Spain" and no full stop on the sessions line are the record's lines for everyone. Its box row, sample counts and switch are removed.
- Daily pick (still STAGED `daily-pick`), three sizes behind named buttons in the box and in the Show me bar, kept in localStorage `sts_pick_size` (this phone only, default a): **As now** 233 tall; **Middle** 165 (both lines, places 34 high, the normal tile's arrow strip is Start, dim until a place is picked); **Normal size** 135, the usual tile's height (title, places 32 high, the strip; the second line "One to three places. About four minutes." goes). The normal tile is 135.
- Beside the strip the title needs 272 wide to stay on one line; a 375 screen leaves 274 (the inner's right padding is 4, the places keep 16). If it ever wraps the tile grows by a line.
- The Show me bar for the pick now sits at the top, so the tile is clear of it.
- Checked in the preview at 375: heights 233 / 165 / 135, title on one line in all three, no place name cut, three picked makes the rest wait and lights Start in each, buttons in the box and the bar change the tile on the spot, Before gives the plan's tile, Back clears the sample; staging off, the record reads the new lines. The saved copy was not touched. Not checked: a phone, the press on the strip (the pane draws no motion).
- Open after his pick: the two sizes not picked are deleted; chat hears if the second line goes (Normal size).

## v711 (2026-12-13): STAGED record-lines: the trip record's days-there line in Tom's words, the sessions line without its full stop
- Tom: "we should just say 1 day played in Spain not you played... and sounds good clicked it down to 15". He set his trip to five days with the v710 row.
- STAGED `record-lines` (after-trip.js AT_WORDS): the days-there line reads "4 days played in Spain" ("1 day played in Spain" for one), in place of chat's "You played on 4 of the 6 days there."; the sessions line loses its full stop ("26 sessions and 212 phrases", "88 sessions"), so the four lines read as one list. Off: chat's sentences, as live.
- Code's call, flagged to Tom: the full stop. He named only the last line; the stop was in the question he answered.
- The line shows only when a day of the trip was played, so Tom's own record does not have it. The What changed box has a Show me that opens a sample record (tripRecordCounts returns rec.counts when a record carries them), with Before/After.
- Checked in the preview at 375: After and Before lines, one day reads "1 day", staging off reads chat's lines, the Show me opens the sample, Before/After flip it in place, Back closes the sheet. Not checked on a phone.

## v710 (2026-12-13): a Test Lab control sets the last trip's real length; the readback says what an answer is; Tom keeps "Spain again, or somewhere new."
- Tom: "my trip was from the 11th to the 15th actually. Also does the backup need to say something for answers. Spain again, or somewhere new works. Also dont know what other two lines you are referring to".
- screen-settings.js tripLengthRow, under the replay row (only when the phone has a finished trip): "Your last trip's length", minus and plus, saved on each press as rec.days (1 to 60); the record's dates, its days-there line and the stopped clock's window read from it. His record reads Nov 11 to 17 until he presses minus twice; from his backup's numbers it will then read: Spain, Nov 11 to 15, 2026, Fair, 42 Trip Readiness, 29 days practiced, 88 sessions. (no days-there line: he played on no day there).
- The readback row writes "0 answers to the after-trip question" in place of "0 answers".
- "Spain again, or somewhere new." is Tom's kept line, no longer a draft.
- Checked in the pane (state put back): no row with no finished trip; with one, 7 days and Nov 11 to 17; two presses gave 5 days and Nov 11 to 15, saved twice, and the record sheet's title followed; it stops at 1 day. NOT checked: his phone.
- OPEN: a learner has no way of their own to correct a trip's length (this is a Test Lab control); with chat as "a past trip's length".
## v709 (2026-12-13): a Test Lab button replays the first open after a trip; the daily pick is on the tile (Tom's pick), the sheet look deleted.
- Tom: "can you add a button in test lab to show the experience again for what happens when i log back in for the first time after the trip. And i like the on the tile for pick what you want sharp today".
- screen-settings.js returnAgainRow, under the What changed box: "The first open after a trip, again", one button, Play it. Between trips it is the real thing: the last trip's record is marked unshown and Home plays the medal, the question and Where to next? as on the return, so an answer that is sent is kept and Plan a trip plans one. With a trip set, or with no finished trip, it plays as a look on the last trip or a sample, and nothing is sent or saved. The row's own line says which.
- daily-pick (still staged): the places sit on the tile. PICK_LOOKS, pickLook, pickSheet, the sheet's CSS, heroTile's plain flag and the sts_pick_look key are deleted. The Show me now flips Before (the plan's tile on a trip day) and After (the pick).
- Checked in the pane (state put back; the saved copy unchanged): the row sits right under the box; on a phone with a trip set it played the sample and a sent answer was not kept; between trips it set shown to 0, Home played the three screens, the sent answer was kept, shown ended at 3 and a further Home draw played nothing; the pick's Show me drew six chips on day 3 of 7 and flipped Before and After. NOT checked: a real phone.
## v708 (2026-12-13): STAGED daily-pick: Home on the trip (chat's ruling 12/11 §4, piece 3 of 4), in two looks for Tom's pick.
- Tom's readback after v707: "it says 1 trip, 0 answers for both". Confirmed on the server: his Spain record (42, Fair, 88 sessions, rebuilt, shown 3). Not a ship word: trip-backup stays staged.
- THE PICK (screen-home.js): on the trip, with a place started and today's pick not spent, the action tile is the day's pick in place of the plan's. One to three of the six places (a place not started is not offered; with three on, the rest wait), then startReview on the union of their met lines, the same composer By place uses. profile.pick = { day, at, keys } is written at Start; the pick is spent once a session has been finished after it, and the tile is the plan's own again; a pick that was left keeps the tile with its places marked. A Test Lab sample writes nothing.
- TWO LOOKS (sts_pick_look, staging only): "tile", the places as six chips on the tile with a Start button (the tile is 233 tall at 375 wide, 135 as live; a picked chip is white; the photo is faint behind); "sheet", the tile as it always is, opening a sheet of six rows and a Start button.
- betweenTrips() yields to the Test Lab's trip sample, so the Show me works on a phone that is between trips (Tom's).
- Already built at v699 and left alone: the header's Day 3 of 7, the held dials, the plan's lines off Learn.
- CALLS CODE MADE, for chat: after the day's pick the tile is the plan's own (the ruling says one pick a day and does not say what the tile then shows); a pick left unfinished is not spent; the set is the depth drill's own size (21 questions for two places of eight lines each in the pane; "About four minutes" is chat's line and unmeasured).
- Checked in the pane (lab learner with lines given in memory; state put back, same): not offered off the trip; on the sample both looks draw; a fourth place cannot be picked; Start is off with nothing picked; Start from the sheet began a review of the two picked places and saved nothing under the sample; on a real trip day Start wrote profile.pick, Home kept the pick with its places marked when the session was left, and showed the plan's tile once a later session was logged; with the switch off the plan's tile. NOT checked: a real phone, the bloom into the session from the tile (the pane draws no frames).
## v707 (2026-12-13): Tom's trip record is gone from his phone; a lost record is rebuilt (inside STAGED trip-backup).
- Tom pressed the v706 button: "it says this server holds 0 trips and 0 answers and the same for this phone".
- X-RAY of his own row (service key, read only, his player id): progress.archive [] and said [] (pushed 21:25 UTC, so the new keys do reach the server); trips.spain.profile has tripDate null and completedTripDate 2026-11-11. completedTripDate is written only when a trip is archived, so the record existed and is gone. The archive was never in the backup: wiping the app's storage took it and a restore could not return it. When it was wiped is not known (a guess: a re-add to the Home Screen during the status bar tests, 11/26 to 11/29).
- CONSEQUENCE, and a wrong line in the v705 report: Code told Tom his Home would open on the medal. With no record his Home is the everyday one ("Set your trip date"), which is also why his screenshots of the live Home never showed the medal.
- trips.js rebuildLostTrip (runs at boot after checkTripCompletion, and at the end of a read from the backup; switch trip-backup): for a profile with completedTripDate, no trip set and no record for that day, the record is made again by the rule that made it: the last daily readiness on or before the departure day, the sessions logged by then. Phrases owned that day cannot be known: left null, and the record's line reads sessions only. No daily readiness on or before the day: nothing is made. The record is marked rebuilt; _mergeArchive lets a real record from a backup replace it in place.
- For Tom the backup's own figures give: 42 Trip Readiness on Nov 11 (Fair, so a bronze coin), 88 sessions by then. His trip has no length kept, so the record reads Nov 11 to 17 and counts his one session on Nov 17 as a day there; he was back on the 16th (the open item: a past trip's length).
- Checked in the pane on a made-up state shaped like his (state put back after): the record is made once and not twice; not with the switch off, not with no daily log up to the day, not with a trip set; a real record merged in replaces it in the same object with the further shown; Home plays the three return screens then rests on the medal; the record sheet reads 42 Trip Readiness and the sessions line with no phrase count. NOT checked: his phone.
## v706 (2026-12-13): STAGED trip-backup: the trip archive and the after-trip answers ride the synced record.
- The first of the two things owed at v705's ship. Tom: "lets move forward"; Code's stated pick was the inbox and the trip backup.
- cloud.js: with the switch on, p_progress also carries archive (state.archive) and said (state.said), and both are in the push signature, so a change to either is pushed once and an unchanged payload never again. No server change: sync_player keeps the progress JSON as sent, get_player returns it to its owner, get_group never returns it.
- Merging down (applyPlayer) is a union. A trip is one record per destination and departure day; where both sides hold it the phone's own record stands, as the same object, and takes the further "shown" mark, so the return screens never play twice and an open screen keeps writing to the saved record. An answer is one record per time and text. state.backupDebug keeps what the read received and what the phone holds after.
- The Test Lab row "Trips and medals, in your backup" has a button that backs up, then reads the server back and writes what it holds beside what the phone holds. It says so when the phone has no backup to write to, or the Test Lab's made-up progress is on (cloudSync is sealed then).
- Checked in the pane against a stand-in server (rpc replaced, no real account, state compared after: same): the push carries 1 trip and 1 answer; a second sync sends nothing; a changed "shown" sends once; a phone with nothing gets the trip (shown 3) and the answer back; a second read doubles nothing; with the trip on both sides the phone's record stays the same object, takes shown 3 and keeps its own figures, and a trip only the server holds is added in date order; with the switch off the push carries neither key and a read leaves the archive alone. NOT checked: the real server, a real reinstall.
- STILL OWED: (1) an answer from someone with no account and no group still reaches nobody: nothing leaves such a phone, by the app's own rule. Tom's call whether that rule bends for this one screen (it needs a new table and SQL he runs). (2) Reading the answers: they sit in each player's progress on the server; no reader tool yet.
## v705 (2026-12-13): SHIPPED after-trip, pill-whole, time-sheet (Tom's ship word). The What changed box is empty.
- Tom, after his screenshot of the pill measured whole (about 66 of 66 device pixels; 63.5 in the recording): "okay all good, im good with whats in the whats changed lets move forward". That is his ship word for everything in the box: after-trip, pill-whole, time-sheet.
- The three keys leave STAGED (an unknown key reads on) with SHIPPED lines in config.js. Their rows and Show me helpers leave screen-settings.js; LOOK_SECTIONS is empty. after-trip.js keeps its Test Lab sample (betweenSim), which no row sets now.
- LIVE NOW, for everyone on the working build: a learner back from a trip with no next trip set meets the medal, the question and Where to next? once, then Home at rest; Stats' Trips row is the medals; the Time sheet is the re-cut; the Low pill carries its unseen outline.
- SHIPPED WITH TWO THINGS OWED (said to Tom before and after): (1) the answer to "What did you want to say and couldn't?" is kept on the phone (state.said) and reaches nobody until a server inbox exists; each entry is kept whole so it can be sent later. (2) The trip archive (state.archive) is not in the synced record: a reinstall loses the trips and their medals. Also open with chat: four bands not five, the draft lines (tile's second line, the pill, "of 30"), "What you learned comes with you.".
- Checked in the pane with staging off (state in memory, compared after: same): the three switches read on; Home carries pill-whole; a learner given a finished trip and no trip date met the three screens in order (shown 1, 2, 3), then Home at rest with "Where to next?" and "Spain again, or somewhere new."; Stats showed the medal and the empty setting; the box reads Nothing to look at right now. NOT checked: a real phone, any motion.
## v704 (2026-12-13): the pill's cut edge: v703's reading was wrong. pill-room deleted; STAGED pill-whole; the pill is 8 from the tile on every Home.
- Tom, with a recording (12-13 15-37): "i like the pill in the before stage but as u can see in the video its clipped before i click the test lab but not while testing in the test lab".
- WRONG IN v703: Code read "clipping with the action tile" as the tile's glow passing over the pill, from layout numbers alone, and moved the tile away (pill-room, 8 to 24). It never zoomed into his screenshot. Zoomed, that screenshot (v702) already shows the fault: the pill's bottom edge is cut off flat.
- MEASURED from the recording (1180 x 2556, 3 device pixels to 1): on his own Home the pill is drawn about 63.5 pixels tall with a flat bottom; under the Test Lab's gold outline it is 66.7 tall and round. So 3 device pixels, 1 CSS px, are cut from the bottom. The cut is there at 8 from the tile and at 24 alike (the first 3 seconds of the recording: After, no outline, cut), so the tile is not what cuts it. The one thing that makes it whole in his recording is the outline the Show me puts on the pill.
- NOT KNOWN: why. The dials row has its own drawing layer since v398 (will-change, to stop the 3-pixel jump at the end of the launch fade) and the pill is the last thing on it; an outline makes a browser draw a larger layer. That fits, and is not proven: this Mac has no iPhone simulator (the tool needs a full Xcode), and the preview's browser draws the pill whole in both.
- STAGED pill-whole: .home.pill-whole #sc-readiness .band-chip carries outline 2px at 1% black, offset 4: the gold outline's size, unseen. Nothing moves. Its Show me puts NO gold outline on the pill (lookShow noRing), since that outline hides the Before.
- pill-room is deleted (switch, CSS, Test Lab section). Between trips the pill and the band name sit 8 from the tile, as on the everyday Home (was 24 in v703): 13.4 to 14 above and 8 below on all four Homes, measured.
- Checked in the pane: the four Homes' spacing; the switch's Before and After (the outline present only in After, no gold outline in the Show me); the box's rows; state unchanged after. NOT checked: whether After makes the pill whole on an iPhone. Only Tom's phone can show that.
## v703 (2026-12-13): STAGED after-trip, round 3: the ring is one look (a dial, closing on the medal); one spacing rule for the pill; "Where to next?"; STAGED pill-room (the everyday Home's pill).
- Tom, after playing v702: "i like the dial for when people are completing the rest of the sessions but when they get to 30 of 30 i like how the medal goes inside the ring and it says all 30 finished. Its very screenshottable. Though i dont like how the spacing around the pill below the dial is all different spacing. It also looks now the low pill for the normal environment is clipping with the action tile." And: "Where to next?" on the page and the tile; "should we say you wont start from zero in the action tile if theres going to be other languages eventually besides spanish".
- THE RING is one look now (after-trip.js ringEl / ringSet). Sessions left: a dial, 172, the number over "of 30", the pill "Sessions finished", the small medal in the header. All finished: the full ring, 196, green, the medal (132) inside, the pill crowned "All 30 finished", no small medal. As now and Marks are deleted, with RING_KINDS, ringKind and the sts_ring key.
- THE LAST SESSION'S END closes the ring in place: it is drawn in the full ring's box at the dial's size (class closing, svg scaled .8776) so nothing under it moves; 700ms in it fills, turns green and grows, the number fades and the medal comes in, and the pill is crowned 1500ms later with its one-time shine. betweenHero writes hero.dataset.settle (350 still, 1700 a step, 3000 a close) and Home's ceremony waits that long before the session's list writes.
- MEASURED (440 wide, the size of Tom's phone): the everyday Home's pill stood 13.6 under the readiness ring's drawn edge and 8 from the tile. Between trips v702 had about 18.5 and 28 (dial) and 18 and 26.5 (medal). The tile's gold glow reaches 44 (34 blur + 10 spread), so on the everyday Home it passed over the pill; that is as old as the glow (9/24) and the 8 dates from v676. v701 and v702 did not touch it (their CSS was 78 added lines, no changed ones).
- ONE RULE: 14 from the ring's drawn edge to the pill, 24 from the pill to the tile, on every Home. Between trips: .at-ring margin-bottom 16 + the tile's own 8; .at-ring-u margin-top 7 (dial) or 6 (full ring); the band name under the medal at rest keeps the same 24. Measured after: 13.4 to 14 above and 24 below in all four (everyday, rest, finishing, finished).
- STAGED pill-room (a new switch, the everyday Home is live for everyone): .home.pill-room .hero-tile margin-top 24 in place of 8. The tile and everything under it sit 16 lower. Its Show me draws the everyday Home even when the phone is between trips (betweenSim mode "off").
- WORDS: "Where to next?" everywhere (the screen, the tile, the rows, the Test Lab). The tile's second line at rest is a Code draft, "Spain again, or somewhere new.", in place of chat's "You won't start from zero." (Tom's doubt: another language would start from zero). The screen's own line "What you learned comes with you." has the same weakness and is on the ledger, unchanged.
- Test Lab: the four ring buttons are gone; the two session-end rows carry Play again; the changed things are the first rows of the box.
- Checked in the pane (lab learner, save stubbed, state compared after: same): the four Homes' spacing; the closing ring's states at 0, 900, 2400 and 4200ms (closing, full, crowned pill, hero bottom steady after the min-height fix); every Show me in the box pressed; the pill's Before 8 and After 24, also from a phone between trips; Where to next? on the tile, the row, the screen. NOT checked: any motion (the pane draws no frames), a real phone.
## v702 (2026-12-13): STAGED after-trip, round 2: the coin; Tom's words; four looks of the ring to pick; the ring moves at a session's end; the Test Lab bar hides.
- Tom: "lets do the coins"; the line under the question becomes "help us improve the tripfluent experience"; the record says "84 Trip Readiness, 29 days practiced"; "if someone finishes all the sessions should there be more ceremony then all 30 in a complete blue circle? should it be more similar to landing tripfluent"; "the spacing may look off with the big circle since it does have the readiness low pill below it"; "i cant really see the full homescreen with the test lab bubble over it".
- The ribbon and the enamel are deleted; medalSVG draws the coin only.
- FOUND AND FIXED (staged code only): a session finished between trips ran the old three-dial ceremony and left Home on the dials. Now Home is drawn in its between form under the ceremony; the ring starts at the count Home last showed (profile.between.seen) and moves to today's 700ms in; the list writes after. sessionEndCeremony takes data.quick and data.factsAt.
- The ring in four looks (sts_ring, staging only; As now until Tom picks): As now; Dial (number inside, a pill under, green and the crowned pill when full, with the one-time sheen when the last session closes it); Marks (the dial as one mark per session); Medal (the coin inside the ring, the count on the pill, no small medal in the header).
- lookShow: a Hide button folds the bar into a small Test Lab chip in the top corner and drops the gold outline; a tap brings both back.
- CHECKED in the preview: the four looks at 14 of 29 and at 29 of 29 drew as described; sample ceremony 28 to 29 crowned with the sheen class, list wrote, Continue returned to Home all finished; a real between-trips state went 13 to 14 with no dials on screen and seen updated; at rest the medal stayed under the ceremony; record lines and the question's line read as Tom wrote them; Hide and the chip worked; the lab learner's saved state unchanged.
- NOT CHECKED: motion of any kind (the pane draws no frames): the ring's sweep, the sheen, the ceremony's dissolve. A real session played to its end on a phone between trips.

## v701 (2026-12-13): STAGED after-trip: chat's 12/13 ruling built whole, behind one switch. Three medal drawings for Tom to pick.
- Chat: after the trip ruled with Tom (docs/rulings-1213-after-the-trip.md): the medal, the three return screens and their words, Home's three between-trip states, the head start defined, Stats' medals row, the record sheet. Not ruled: pricing. The daily pick on the trip is unaffected.
- New file after-trip.js (in the loader and the offline list). Home (screen-home.js): between trips the header, the centre, the tile and its rows come from it; heroTile and practiceButton take a handed-in state. Stats: the Trips row is the medals. trips.js: a new return starts Home's marks again.
- The medal: one drawing function, three kinds (Coin: all metal, reeded edge. Ribbon: the coin on the place's colours, beaded rim. Enamel: eight sides, the app's colours, the rim lit in the lantern's light). Finish by band, rim lit to the departure number out of a hundred marks. The pick is kept on the phone (sts_medal), staging only; Coin until Tom picks.
- The head start: readinessScore() for a destination with no trip set; another destination's is read by standing its fields and deck in for a moment, nothing saved. Mexico shows none (DECK_CURRENT).
- CHECKED in the preview (dates and a session log in memory, save stubbed, state restored): head start 23 on Where next?, Home's first dial 23 after the date was set the way the profile editor sets it; read from Mexico it was 23, Mexico's own none, and Spain's state came back identical. The three screens show in order, one per visit when closed, none twice (shown 1, 2, 3). Send keeps the text; Send is off while the field is empty. At rest: no dials, no countdown, tile Where next?, Keep going with 15, Review with no count. Keep going moves to finishing: ring 14 of 29, tile the next session, Where next? row, small medal. All finished: All 28, tile Review, no Review row. Record: Nov 11 to 16, 2026, left at 84, prepared on 31 days, 26 sessions and 212 phrases, played on 4 of the 6 days. Stats: two medals oldest first and one empty setting. Switch off: Home and Stats as live. Every Show me ran; none changed the saved profile, archive, or answers.
- NOT CHECKED: any motion (the pane draws no frames); a real phone; a real return day; the question screen with the keyboard up.
- OWED BEFORE SHIP: (1) the answer to the question stays on the phone; the synced record does not carry it, so a server inbox is needed for the line under the field to be true. (2) The trip archive is not in the synced record either (found while reading cloud.js): a reinstall loses the trips and so the medals. (3) Chat's answers to the ledger entry.

## v700 (2026-12-13): FIXED live: the gold line under Nov 1 on the Time sheet. The staged Time sheet takes Tom's pick, Minutes big.
- Tom, with a screenshot: "I like minutes big but here's a screenshot of what's happening to November 1st".
- **Nov 1, found from the screenshot.** A day before the first timed day carried the class `blank`. styles.css has an older `.blank` rule (line 862) for the empty slot of a fill-in exercise: a 3px gold line under it, a 60px minimum width, gold text. The day picked up all three. His first timed day is Nov 2, so Nov 1 was the only such day on screen; my test data on 12/13 started in October, which is why I did not see it. The class is `pre` now. A bug, so fixed for everyone, not staged. Checked with his dates in memory: Nov 1 has no border and the grey of the other days, with the switch on and off.
- **My guess of v699 was wrong and is taken back:** the `format-detection` line is removed from index.html.
- **time-sheet (still staged):** the four-way trial is removed; a played day shows its minutes as the figure with the date small in the corner (his pick). `TIME_CELLS` and `sts_time_cell` are gone.

## v699 (2026-12-13): SHIPPED trip-length, hero-gold, quickest-line, trends-kinds, trends-sheet (Tom: "I'm good with everything else in the what changed tab"). STAGED the Time sheet re-cut (time-sheet), with four ways to write a day's minutes.
- Tom (pasted): "after the trip should switch to completionist. People are there to finish. Then likely use the dynamic review or go back to specific sessions if they continue with the app" / on the Time sheet: "back to your first day is obvious. Let's remove that. Also I think say you here is odd to. It should jut be 'minutes in sessions', right? Also there's some days highlighted without any minutes listed. Not sure why. Also not sure why November 1st has an underline of a button and others don't. Is there also a way to show weight for the minutes across the month? ... like 30 is better than 1 min. I also think the current smaller min number under the date number isn't an ideal style, lets think of other options" / "I only see the new trend data points when I click stats as it stood when my trip began but it looks good" / "I'm good with everything else in the what changed tab".
- **Shipped (his ship word for the box):** the five switches leave STAGED. hero-gold's rules lose their `html.hero-one` prefix (LOOK_CLASSES is empty again). The trip-length section, its Retention note and its day-3 sample leave the box; `tripSimSet` stays in trips.js for the next piece. Checked with staging off: number gold, bars and the three figures white; "35s under average."; five Trends rows as buttons; `tripLenOn()` true; a board counts as `match`.
- **time-sheet (staged), `statsMonthSheet` in screen-stats.js.**
  - The line: "Minutes in sessions." (his words).
  - Lit with no minutes, found: a day's cell is lit when it has any time, and its minutes were `Math.round(ms / 60000)`, so a day with under 30 seconds rounded to 0 and 0 was not written. Reproduced with a 20 second day. Now a played day reads at least 1.
  - Weight: a played day is shaded in four steps of the page's blue on a fixed scale (1 to 4 min, 5 to 14, 15 to 29, 30 and up). The gold squares go: blue is activity on this page, as on the Time tile.
  - A tap on a played day reads it out beside the month's total ("Dec 2: 31 min"; "under 1 min"). Today is a dot in the corner; the ring is the tapped day.
  - Four ways to write a day's minutes (`TIME_CELLS`, `sts_time_cell`, staging only): Date over minutes (as now, the small figure 11 in place of 9.5), Shade only, Minutes big (the date small in the corner), A bar (no shade; a bar under the date, full at 30).
  - The Show me opens the sheet on the learner's latest month with minutes (`statsMonthSheet(d, { ym })`), or a labelled sample month; its bar sits at the top of the screen (`lookShow` `top: true`) since a sheet fills the bottom.
- **Nov 1's underline: not found.** Nothing in the stylesheet underlines or edges one day, and the preview draws Nov 1 like any other day. A guess, not a finding: an iPhone can turn a run of numbers into a link and underline it. index.html now carries `format-detection` off for telephone, date, address and email, which rules that out. If it is still there, a screenshot is needed.
- **Trends empty today, answered:** a Trends row needs an answer of that kind in the last 14 days; Tom has none, so the rows only draw in the view as of the trip's first day.
- **After the trip: Tom's direction, logged for the session, nothing built:** completionist.

## v698 (2026-12-12): STAGED the trip's length and the stopped clock (trip-length, piece 1 of chat's 12/11 ruling). STAGED two Stats look changes: only the top number gold (hero-gold), the Quickest line (quickest-line).
- Tom: "For the hero let's do gold number only and make sessions in white too. For the quickest tile it says 37 s over your usual but s is the line below 37. 37 and s should be together on the same line right? Like 37s. We also say usual here. Should it just be average? Or avg. I like how the trends row now opens. Is matching just not currently showing because there's no data? And sounds good let's build the trips length and stopped clock stage".
- **trip-length (staged).** All in trips.js unless named.
  - A trip has `profile.tripDays` (1 to 60; a week when absent, which covers every trip made before this). Day 1 is the departure day; the days there are departure .. departure + length - 1; the return day is departure + length. Setup asks it under the date (`tripDaysStepper`, label "Trip length", figure "7 days": Code's drafts); the trip profile editor has the same row.
  - `checkTripCompletion()`: on or after the departure day it keeps `profile.leftAt` once (the readiness you left with: today's figure while there, since the clock is stopped; else the last daily snapshot up to the departure day); it archives on the return day, with `days` on the record. Off: archives on the departure day, as live.
  - The stopped clock is one function, `tripDaysIn(a, b)`: the days already lived inside a trip window of the active destination (archived trips and the live one), after day a and up to day b. Taken away from: a word's fade (`itemStrength`), a due date (`dueOf(s)`, read in srs.js, screen-home.js and lesson.js in place of `s.due`), a session's age (`_sessAge` in scoring.js: Momentum's two windows and recency), and the flame's gap (`_streakGap` in engine.js; `registerActivity` and `streakRunning` use it). So nothing comes due, fades or ages while there, and those days never count afterwards.
  - On the trip: the dials are held from below (`profile.tripHold` in `computeScores`: a session can raise one, a miss cannot lower one); a right answer's due date is no longer capped at the trip date; cram is off; the plan's two lines leave Learn; Home's subline reads "Day 3 of 7" (chat's words). Home's tile is unchanged (the daily pick is piece 3). After the trip nothing changes yet (on hold for Tom's session).
  - Tom's own trip (archived 11/11, no length) counts as Nov 11 to 17 with the switch on, so seven days stop counting against his words. He was back on the 16th: a past trip's length cannot be edited yet (asked in the ledger).
  - Test Lab: the What changed box shows Retention with and without the stopped clock on his own numbers (`_tripClockNote`), a Show me for the length row, and a Show me that draws Home on day 3 of a 7 day trip from a sample held in memory (`tripSimSet`; nothing saved, the dial floor is not written).
  - Checked in the preview with dates put in memory and saving stubbed: a trip of no length 20 days ago takes 7, 3, 0 and 3 days out of four spans; a word last right 25 days ago on a 10 day interval reads 11.02 with the clock stopped and 5.47 without (both as computed by hand); a due date inside the trip moves to the seventh non-trip day; on day 3 nothing is archived, leftAt is kept, an overdue word is not due; day 7 of 7 is still there; on the return day the record is written with days 7 and the kept readiness, and the hold is dropped; a run last played two days before departure is still running on day 3 and the next session makes 7 from 6, while one more missed day makes 0; recency 87 held against 56; with sessions removed the dials stay at the hold; switch off archives on the departure day and takes no days out. The stepper: 1 to 60, saved with the profile; present on the new-trip setup screen.
  - Not checked: a real trip lived day by day on a phone; two devices syncing mid-trip.
- **hero-gold (staged; `html.hero-one`).** The fourteen bars, Right and Sessions are white; the number stays gold. The three-way trial of v697 is removed. Checked: colours before and after; the sheet's bars follow.
- **quickest-line (staged).** `_stDur` writes 37s and 4 min 41s with no-break spaces; "under average." / "over average." in place of "your usual". The sheet behind follows. Checked at 375 wide: "Oct 30. 23 of 23 right, 35s under average.", same three lines and tile height as before.
- Tom's question, answered: Matching shows no row because a row needs an answer of that kind in the last 14 days, and boards are only counted as Matching from the moment the switch is on.
- "I like how the trends row now opens" is taken as a pick, not the ship word: trends-sheet and trends-kinds stay staged.

## v697 (2026-12-12): SHIPPED Places as a record and the Trends line. STAGED Multiple choice and Matching apart (trends-kinds) and a Trends row that opens (trends-sheet). Three colourings of the Stats top tile on trial. The after-trip drawings removed; after the trip waits for its own session.
- Tom: "I think all the yellow in the top of the hero on stats is giving AI as well. Let's think through other options there. Aligned with separating out multiple choice and matching. Okay if it only tracks moving forward. I also feel like trends should be clickable so let's think through what it would show. The after trip drawings look like after thoughts. We prob need to do a whole session on what are the expectations of a user and all. It should feel more like a medal at the end. ... Also does this include the piece of asking people what couldn't they answer? Also I'm aligned with places on stats and the stats the line under trends".
- **Shipped (his word on the two sections by name):** `places-record` and `trends-line` leave STAGED. The old Trends line is deleted; the places-record checks stay in the code and read true.
- **trends-kinds (staged).** stats.js: a `pairs` board is kind `match` when the switch is on (`statKind`), "Picking" is named "Multiple choice" (`statKindName`). Forward only: the record kept the kind, not the exercise. Matching is the boards only; the sign wall, the week in order and the sign tables stay multiple choice. Off: a board is a pick again and Stats folds stored `match` answers back into Picking (`_stFoldKind`). A session's expected time uses the Picking mean for a board until twenty boards are counted on their own, so Quickest does not lose sessions that hold a board.
  - Checked: on, a board is `match`; off, `pick`. With three boards stored: on shows Listening, Multiple choice, Matching, Building, Typing; off shows four rows with Picking holding the boards. "Multiple choice" is 93px wide in a 99px slot at 375 wide: one line, row height unchanged (37).
- **trends-sheet (staged).** A Trends row is a button and opens `statsKindSheet`: the two windows the arrow compares, side by side (Right, Answers, Time per answer; Listening also Right with no replay, from the first-hear count kept since 11/5), then the last ten weeks, a row each. Only what `state.stats` already holds. It cannot name the words missed in a kind: the record does not keep them.
  - Checked with a record put in memory: Listening 92% / 83%, 108 / 456, 5.2 s, ten week rows; nothing overflows at 375 wide after the columns were narrowed (72 and 96); off, the rows are plain and open nothing; a Test Lab preview row says it is a preview.
- **The top tile's colour (a trial, no switch).** Today the number, the fourteen bars and the Right figure are gold. `statsHeroTone()` puts one of three classes on the page, staging on only, kept in `sts_hero_tone` on the device: `hero-one` (number gold, the rest white), `hero-blue` (number white, bars the Time tile's blue), `hero-plain` (no colour). Four buttons in the What changed box and in the Show me bar. Checked: each class draws; staging off draws today's whatever is stored.
- **After the trip.** `_mockAfterTrip` and its section are deleted. The brief for the session Tom asked for is in docs/chat-ledger.md (12/12). His question, answered: the 12/11 ruling does include "What did you want to say and couldn't?" as a one-time screen after the return; the drawings only drew Home, so it was not in them. On hold: the after-trip card, tile, row and "no dials". Not on hold: trip length, the stopped clock, Home on the trip.

## v696 (2026-12-11): Places bar: the sentence about the scale is gone, the two ends are written once under the bars. STAGED a plainer line under Trends (trends-line).
- Tom: '"Each bar runs from 75% to 100%" sounds AI. Let's just figure out a way to label the bars without having the numbers on every row.' Built (inside places-record, staged): one row under the list in the rows' own columns, "75%" under the bars' left end and "100%" under their right end (`.sx-axis`), like the bottom of a chart. Measured at 375 wide: the two labels' edges match the bars' edges exactly (161 and 284).
- Tom: '"The last 14 days against your own average" also sounds AI. It needs to be more matter of a fact.' That line is live, so the new one is staged as `trends-line`: "Last 14 days vs. the 8 weeks before." It says exactly what the arrows compare (statsData: the 14-day window against the eight weeks before it). One line at 375 wide, same height as before. A Show me row in the What changed box.
- Tom's question, answered in the report, nothing built: Trends has four kinds (stats.js STAT_KIND_OF): Listening (hear it, then answer: 14 exercise types incl. the reply exchange and the number keypads), Picking (choose from what is shown: multiple choice AND the matching boards, sign and day sets; 17 types), Building (word tiles into a sentence), Typing. A kind shows only if it was answered in the last 14 days. Code's suggestion, his call: rename Picking to "Multiple choice" and count "Matching" on its own from here on (the past cannot be split: the record keeps the kind, not the exercise).

## v695 (2026-12-11): the staged Places label reads "success rate, all time" (Tom's question; was chat's "right, all time").
- Tom: 'Should places say "success rate" not just "right, all time" ?' Yes, with "all time" kept so it is not read as the top tile's 14 days. The place sheet's top line follows: "90% success rate, all time: 52 of 58 answers right. 25 of 25 met." Still inside places-record (staged). At 375 wide the label sits on one line with 125px to spare beside the title.

## v694 (2026-12-11): SHIPPED the flame at 0 (live for everyone). Places bar re-cut to 75 to 100 (still staged). A drawing of Home after a trip, two ways, in the What changed box.
- Tom: "i dont like the bar being for met. Thats almost like just a progress bar that doesnt mean much. the bar with rate is better but i agree that its probably going to be only high for everyone. Should it be like from 75% to 100%? i think we should try to aim for the average be in the middle of the bar, flame looks good. and yea lets do a mock of after trip home".
- **flame-zero shipped** ("flame looks good", after the Show me). `liveStreak()` no longer asks a switch; the sample hook is removed.
- **places-record, the bar (still staged).** The met bar is gone (Tom overturned chat's ruling on it, as the ruling allows: "Tom's eye decides the bar"). The bar marks the rate on a scale from 75 to 100 (`PLACE_BAR_LO/HI`; `_stRange(score, lo, hi)`), so the middle is 87.5 and a rate under 75 sits at the left end. A line under the list says so: "Each bar runs from 75% to 100%." (Code's draft). Where the middle should sit can only be judged from one learner's numbers today (Tom's all-time rate is about 90); the scale is two constants. The choice between two bars and its three-way control are removed; the section is Before / After again.
  - Checked: sample rates 93, 91, 94, 88, 90 mark at 72, 64, 76, 52, 60 percent along the bar (they were 88 to 94 percent along on 0 to 100); 87.5 marks the middle; 60 and 75 sit at the left end, 100 at the right; rows keep their height; Before draws the fading score on 0 to 100 as live.
  - To know, with chat: the bar's ten steps keep the three colours they had for the fading score (four gold, three grey, three green).
- **Home after a trip, a drawing** (`_mockAfterTrip` in screen-settings.js; a `mock: true` section in the What changed box, no switch). Drawn on the real Home with the app's own parts, sample numbers, nothing saved, buttons dead. Header "Spain / Nov 11 to 16"; then one of two: As words (a dark glass card: YOUR TRIP / You left at 84. / You played on 4 of the 6 days there.) or The dial you left with (the one Readiness dial held at 84, a chip "When you left", the played line under it); then the tile "Plan your next trip" and the quieter row "Keep it warm / A short review, whenever you like." The words are chat's (ruling §5) except YOUR TRIP and When you left, which are Code's. The second version is Code's addition, for Tom's worry that Home is empty without dials. Removed when the real piece is built.
- Next: Tom's pick between the two drawings (or neither), his word on Places, then the trip's length and the stopped clock.

## v693 (2026-12-11): chat's ruling on Stats and the trip is in (docs/rulings-1211-trip-phases.md). STAGED its second piece first, for Tom's eye: Places on Stats as a record (places-record).
- 2026-12-11, chat: Stats and the trip ruled: Stats never fades; Places becomes right rate plus met, with the bar on met; a trip gains a length and a stopped clock; Home in three phases with a daily pick on the trip; the after-trip card and Trips row written. Build in four staged pieces (length and clock; Places; Home on the trip; after the trip).
- Tom on the proposal (12/11): likes calls 1 to 3. Call 4 (no dials after the trip): not sure what Home would show otherwise; answered in the report with chat's card and tile, his to overturn on play. The bar: "still am leaning to the bars retaining 0 - 100". The after-trip question screen: yes ("people would love to give that feedback and feel heard"). The flame: his 12/9 call stands (grey, 0); chat withdrew its claim.
- **places-record STAGED.** Places drawn first because it is the piece Tom has to judge (ruling §1: "Tom's eye decides the bar") and his own trip is already over, so the clock piece changes nothing he can see yet.
  - `statsPlaceRate(p)`: a place's rate counted back from `state.sessions`. A session whose id is the place's own (w-table, sent-table-2, w-bathroom under Table...) counts whole (phrases, correct). A session with no place (a review) counts through a per-place tally it carries from this build: stats.js `recordStat` counts each graded answer to its item's place (`statsPlaceOf`), and `statSessionEnd` writes `places: { table: [answers, right] }` on the session record. Older reviews cannot be split and are left out. Under twenty answers: no rate. The tally is recorded only while the switch is on (Tom's play), so the public's session records are untouched until ship.
  - The tile: name, "N of M met" under it, the bar, the rate as the figure. Key: "right, all time". States Not started and Known only; "N fading", "All strong", and the lit Solid row leave. Rows are exactly as tall as before (48.3 / 49.3).
  - The bar is Tom's to pick, both drawn behind one control in the What changed box (Before / Bar: met / Bar: rate; localStorage `sts_places_bar`): met fills from empty to full (chat's ruling); rate marks the rate on the 0 to 100 steps (Tom's lean).
  - The place sheet (`statsPlaceRecordSheet`): one line with the rate and the answers behind it ("90% right, all time: 52 of 58 answers. 25 of 25 met."), then every sentence and word as Met or Not yet, then What you hear as before. No strength numbers.
  - The review-by-place picker still reads the fading score (`statsPlace().score` is unchanged).
- Checked in the preview with sessions put in memory: Counter (27+22 of 30+24 from its own sessions, plus 3 of 4 from a tallied review) reads 90% of 58; Table 93% of 60 (three ids, one a part, one the bathroom words); Street with 18 answers shows no rate; an old review with no tally is left out; a new review's tally writes `{table:[2,1]}`. At 375 wide nothing wraps or is cut. Before / Bar: met / Bar: rate flip in place and keep the ring.
- Code's draft words, for chat: "N of M met"; Met / Not yet in the sheet; the sheet's top line.
- Not built yet: the trip's length and the stopped clock (next), Home on the trip, after the trip, the top number's fallback, the Trips row, the after-trip question.

## v692 (2026-12-09): SHIPPED the redrawn Stats (tiles). Live for everyone. STAGED the flame at 0. The trip-day view moved up where Tom looks.
- Tom, after playing: "For stats, redrawn that section is good to me. But i still want to resolve what we discussed so ill hand the ledger to chat". Taken as his ship word for the section (it matches his standing one). The open questions (what Places shows if it must not fade, the trip's start and end, the daily intake) stay with chat; nothing of theirs is built.
- **stats-tiles shipped.** `renderStats` draws the tiles for everyone. The squares layout it replaced is removed from screen-stats.js (the old branch of `renderStats`, the info-mark form of `_stHead`, `statsInfoSheet`). The words on the tiles are still Code's drafts, with chat.
- **stats-look retired.** Tom: "Stats, tidied doesnt seem to show anything". Measured: every Show me in that section looked for a part of the squares layout (`.st-headwrap` with a mark, `.st-grid`, the By exercise list), which the tiles do not draw, so nothing was ringed and Before / After changed nothing on the page. What it did still change while he played: the zero-state line (12.5 to 13) and, in the sheets, the grey line and the rows of Best sessions and the month line. Those rules are kept, without the `html.sc-stats` prefix; the rules for the squares went. `LOOK_CLASSES` is empty.
- Checked like for like (the live stylesheet with the class on against the new one with no class): zero differences in computed styles and sizes across Stats at four states (four weeks, one week, zero, a real learner with a past trip), the four sheets (fortnight, best sessions, month, place), and Profile. With staging off, Stats draws the tiles.
- **flame-zero STAGED** (Tom: "for the streak flame it should go grey to 0 if theres no streak and count up with your current daily streak"). `liveStreak()` in engine.js: the stored count while a streak is running (a session today or yesterday), else 0; ui.js `renderTopbar` shows it and puts `.out` on the readout (grey: `--text-dim`, and #b9bcc8 over Home's photo). The stored `state.streak` is untouched, so the cloud and the tier code read what they always did; `registerActivity` already restarts a broken run at 1. What changed box: "The flame, with no streak", with a Show me that draws a lapsed day as a sample (`window._flameSample`, only while the Show me bar is on screen; nothing saved) and Before / After. Checked: played today 6 gold; played yesterday 6 gold; missed a day 0 grey on Home and on Learn; the next session 1 gold; the switch off or staging off, as live today. The grey itself is for Tom's eye on his phone (the preview pane's screenshots were stale).
- **The trip-day view moved** (Tom: "I dont see the stats preview buttons in the test lab"). Measured: the buttons were there, in the Test lab card about 3,600 pixels down Profile, under the dietary and scenes rows; Tom's Test Lab is the What changed box near the top. The row "Stats, as it stood when your trip began" now sits directly under that box (`statsAsOfRow()`), says the trip's day and whether it is on, and the line at the top of Stats has its own "Show today" button. The Zero / One week / Four weeks buttons stay in the Test lab card at the foot of the page.
- Ledger: ASK 5 (the flame) is answered by Tom; the tiles' draft words stay with chat.

## v691 (2026-12-09): a Test Lab view: Stats as it stood on the day the trip began. A lab tool; nothing changes for anyone else.
- Tom: "One solve right now for stats can be in the test lab have a toggle to make my numbers back to when my trip began". His numbers faded toward zero after the trip, which makes the staged Stats hard to judge.
- Test Lab, under the Stats preview buttons: "On, and show me Stats" / "Off" (localStorage `sts_stats_asof`), with the trip's first day beside it (`statsTripStart()`: the last finished trip to this destination in `state.archive`, else `profile.completedTripDate`; "no finished trip found" if neither).
- With it on, `statsData()` counts every window back from that day (the 14 days, the fortnight before, the week's bars, Trends' windows), leaves out sessions and answers after it, and reads each place's strengths with the clock stopped there: `itemStrength(s, asOf)` and `_daysAgo(dateStr, asOf)` in srs.js take an optional day and are unchanged without it. A line at the top of Stats says it is a Test Lab view and which day.
- Only what Stats draws changes. Nothing is saved, Home's dials are untouched, and playing a session records as normal.
- Limit, said to Tom: a word practised after that day shows as fresh, because its record has moved on. Words untouched since are exact.
- Checked in the preview with a finished trip put in memory 25 days back: a word last right 30 days ago with a 6-day interval reads 0.4 today and 23.7 as of the trip's first day (the formula gives 23.7); the 14-day figures, the week, and the session count all shift to the earlier window; the line shows in both layouts; the two buttons set and clear the switch.

## v690 (2026-12-09): SHIPPED Mix: Lato for most things, Jakarta for the biggest words. Live for everyone. Also the order line's echo cut.
- Tom: "Let's move forward with mix." Asked about the one file it needed, he chose "Download, ship Mix now".
- Downloaded with his OK into an empty scratch folder, checked (woff2 signature, 184,076 bytes as announced): lato-semibold.woff2 from cdn.jsdelivr.net (npm lato-font 3.0.0, Lato 2, OFL). Trimmed with fontTools to the Latin range the other two Lato files cover: fonts/lato-600.woff2, 32,908 bytes, 534 glyphs, weight class 600, has ¿ ñ á − · €.
- fonts.css declares 'Lato Head' (400-500, 600, 700-900) from the app's own three files, drawn 5% larger with Jakarta's line box. styles.css: `--font-display` is Lato Head, new `--font-title` is Plus Jakarta Sans, and ONE rule at the end of the file gives `--font-title` to the headline words (the list from the trial, about 45 selectors) and the dial numbers. index.html preloads lato-600; sw.js precaches it.
- The trial is gone: `text-face`, `textFace()`, `data-text-face`, the Test Lab section, the remote font rules. Nothing loads from an outside font service.
- Proof it matches what Tom approved: in one page, the approved stylesheet with the Mix setting on against the new one, every element's family, size, weight, line height, margins, padding, and height, on Home, Learn (Journey, Topics, Phrases), Stats (as live and the full sample), Profile, and a session card. Zero style differences (the only mismatches were an entrance class and the speaker's playing state, both timing).
- The smaller figures (quick figures, row scores, change figures) are Lato; Tom was asked twice and did not ask for Jakarta there.
- Small text at 600 still draws bold ('Lato' 600-900 is the bold file) while buttons and names at 600 now draw true semi-bold ('Lato Head' 600). Left as approved; one line to Tom.
- Rule for new work: a new big line of words must be added to the `--font-title` rule or it draws in Lato.
- Also live: grammar-reshow's line above the note is just "Only the order was off." Tom: the second half ("With está, lejos comes first.") said what the note under it says. The hay version had the same echo and went with it. Chat told.
- Rulebook: the constitution's Type split is rewritten (two typefaces by how big the words are); the old law is in the graveyard, dated; design-system line updated; context pack refreshed. Chat to confirm.

## v689 (2026-12-09): SHIPPED delta-centred. Live for everyone.
- Tom, after flipping it on the sample: "It's good". The change figure under a side dial on Home centres on its digits; the minus or plus sign hangs to the left. The two rules lost their `html.dc` prefix; the switch, its class, its Test Lab section, and the sample helper are gone (`lookShow`'s `prep` hook stays for the next one that needs a sample).

## v688 (2026-12-09): delta-centred's Show me draws a sample figure. Still STAGED.
- Tom: "There's nothing to show right now so I can't see, can u put a toggle that makes a dummy -19". His dials showed no change figure, so the Show me had nothing to ring.
- `lookShow()` takes an optional `prep` step, run before it rings. For delta-centred it is `_sampleDeltas()`: it draws −19 under Momentum and +4 under Retention on the screen only (marked `data-sample`; nothing saved; gone on leaving Home). The Show me rings the Momentum dial.
- Checked in the preview from the Test Lab: Before, the 19's middle is at 68.3 against the dial's 64; After, 64 against 64 (and 333.3 to 329 for the +4).
- Pattern to keep: when a Show me depends on a state the user may not be in, give it a sample.

## v687 (2026-12-09): the change figure under a dial centres on its digits. STAGED as delta-centred.
- Tom: "should the -19 in momentum be more centered so the - doesn't make the 19 off center?" Yes. Measured with "−19" and "+4" put under the two side dials: the digits' middle sat 4px right of the dial's middle (68 against 64; 333 against 329), because the sign counted toward the width.
- `_dialDelta()` in screen-home.js now wraps the sign in `<span class="sg">` (no visible change by itself). With the switch on (`html.dc`), the sign is taken out of the flow and hangs to the left, so the digits centre under the dial: 64 against 64 and 329 against 329. The same idea already centres the big dial's number while its % hangs outside.
- Heights and positions otherwise unchanged (the line's top, the card's height).
- Test Lab box: "The change figure under a dial", Before / After and one Show me (it rings a figure when a side dial shows one).

## v686 (2026-12-08): Mix keeps the dial numbers in Jakarta. STAGED.
- Tom: "did the dial number font change to Lato in mix? it should remain as jakarta". It had (v685 left all numbers Lato and said so). Now in Mix the dial numbers are Jakarta wherever a dial is drawn (`.ring-num`, `.rd-num`, `.rv-num`), and so are the one big headline number on Stats (`.st-n`, `.sx-big`) and at a session's end (`.complete .big`), as the same kind of number. The labels under the dials, the small change figures, the quick figures, and scores in rows stay Lato.
- Checked in the preview: all three dial numbers and the percent sign are Jakarta, Momentum / Retention and the +4 are Lato; heights as before.

## v685 (2026-12-08): the typeface trial gains Mix: Lato for most things, Jakarta for the biggest words. STAGED.
- Tom after All Lato: "i do like using lato for most things like the buttons, retention and momentum on the home screen, and even the tab names. however, i like jakarta for the biggest words in the app: tab headers, bring back todays 8, Spain, the descriptions of the chapter (the words that get you by)".
- Trial is now Today / All Lato / Mix. Mix sets `--font-display` to Lato Head as All Lato does, then one rule gives Jakarta back (`--font-title`) to the headline words: every h1 to h3, a screen's title, the place name, the Next session title, the chapter's name, a tile's or sheet's title, the chapter door's "Chapter 1", and inside a session the big phrase and the prompt (a list of 40 selectors, built from every rule that sets text at 18px or more and is words, not figures).
- Lato in Mix: buttons, capital labels (Momentum, Retention, Next session), tab names, the Journey / Topics control, session names, and all numbers. Tom did not name the numbers; left as Lato and said so.
- Checked in the preview: on Home, Learn, Stats (tiles), and Profile each named element is in the face intended; heights equal today's (trip 55, tile 135, Learn rows 62.5, Learn head 87.5, Stats tiles unchanged); no session name is cut. On a new-word card the big word is Jakarta, its buttons and labels Lato. Sessions have many screen types and only the first card was looked at: a big line in the wrong face there is possible.
- If Mix is picked for good: the constitution's Type split changes shape (display splits into titles and controls), Lato Semibold has to be hosted (ask first), and the selector list becomes a proper token in the base rules.

## v684 (2026-12-08): SHIPPED Lato as the small text. Live for everyone.
- Tom, asked whether to download the two files and when Lato should go live: "Download, ship now".
- Downloaded with his OK, into an empty scratch folder first, checked (woff2 signature, sizes as announced), then copied in: fonts/lato-400.woff2 (13,980 bytes) and fonts/lato-700.woff2 (14,168 bytes), from fonts.gstatic.com (Lato v25, latin; SIL Open Font License).
- fonts.css declares 'Lato' twice (regular answers for 400-500, bold for 600-900) with `size-adjust: 104.1%` and ascent / descent / line-gap overrides, so its lowercase letters stand as tall as Schibsted Grotesk's did and its line box is the same. `--font-text` in styles.css names Lato. index.html preloads lato-400; sw.js precaches both and drops Schibsted, which stays declared in fonts.css for artifacts drawn with it.
- Checked in the preview with staging off: the small text is Lato from the app's own files (no outside request); a 13px line's x-height is 6.85px (Schibsted's was 6.86); Home's tile 135, Learn rows 62.5, the trip block 55, all as before.
- Known and said: Lato has two weights, so the app's semi-bold small words (like "7 new") draw bold. On a Safari older than 17 Lato draws 4% smaller, since size-adjust is not understood there.
- The trial that remains is All Lato (Today / All Lato in the Test Lab box): titles, buttons, and numbers in Lato too. Its semi-bold weight still loads from jsDelivr while the trial is on.
- Rulebook: the constitution's Type split line now names Lato; Schibsted went to the graveyard, dated; the design system doc's line is updated; the context pack is refreshed. Chat to confirm the wording.

## v683 (2026-12-08): the trial gains All Lato; Stats says "Down 20%". STAGED.
- Tom: "yes lets go with lato, tho can i also see a toggle where the jakarta turns to lato too? Also for the stats tab i think it should say down 20% not down 20".
- Stats (stats-tiles): the line reads "Up 3% from the two weeks prior." / "Down 3% from the two weeks prior." His wording. Strictly the figure is a difference in percentage points (91% against 88%); noted for chat.
- The trial is now Today / Lato / All Lato (Cabin dropped). All Lato sets `--font-display` to a second set-up of the same Lato ("Lato Head": drawn 5% larger to match Jakarta's letter height, with Jakarta's line box). Jakarta is used mostly at semi-bold, which Google's Lato lacks, so that weight comes from the Lato 2 family on jsDelivr (184 KB, fetched only while All Lato is on).
- Measured in the preview across Home, Learn, Stats (the tiles), and Profile for the three settings: Learn rows 62.5 in all three, Home's tile 135, every Stats tile the same; two header blocks differ by half a pixel under All Lato. No name is cut off, nothing wraps. The wordmark is a drawing and does not change.
- Lato for the small text is Tom's pick. Making it the app's own needs two files downloaded and hosted; asked for his OK (names, source, sizes).

## v682 (2026-12-08): text-face trial: Lato and Cabin drawn to today's letter height. Still a trial, off until picked.
- Tom: "i like Lato but it seems smaller than the other texts, do we need to bump it up in size to be more similar to the other ones for comparison?" Yes. Measured: a lowercase x stands 0.527 of the size in Schibsted Grotesk, 0.506 in Lato, 0.490 in Cabin.
- The trial faces are now the app's own `@font-face` rules ("Lato Fit", "Cabin Fit") pointing at the same files on Google's font service, with `size-adjust` 104.1% and 107.6%. At 13px all three now measure 6.85 to 6.86px of x-height. The injected Google stylesheet link is gone; the files are fetched only when a rule uses the names, which is only while a trial is on.
- Drawn larger, a line also stood a hair taller (a Learn row went 62.5 to 63). The faces carry ascent / descent overrides so the line box equals Schibsted's: with Lato, Learn rows 62.5, Home's tile 135, Stats' page length, all as today.
- Needs Safari 17 or later for `size-adjust` (Tom's phone is on iOS 27).
- If Lato is picked for good, the same numbers go into its hosted `@font-face`, so the whole app keeps its sizes.

## v681 (2026-12-08): a trial of the small text in a typeface after the Delta app. Off until Tom picks one. STAGED.
- Tom sent a screenshot of the Fly Delta app (the airline) and asked to see the app's small text in its typeface in place of Schibsted Grotesk.
- Delta's face is not named by Delta. From the screenshot it reads as Whitney (Hoefler&Co, a paid typeface): compact, humanist, one-storey g, a J that drops under the line. Not confirmed; Code's read.
- Matched by measurement, not by eye: eight lines of the screenshot, each line's width against the height of a capital in it, compared with fifteen free typefaces at fixed weights. Closest: Cabin 0.9% off on average, PT Sans 1.4%, Lato 1.5%. Schibsted Grotesk runs 9.6% wider; Open Sans and Noto Sans about 7%. By shape Lato is the nearest (Cabin draws darker and rounder).
- Trial `text-face` (an opt-in switch, so nothing changes until picked): Today / Lato / Cabin in the Test Lab box, kept in `sts_text_face`. `applyLook()` sets `data-text-face` on <html>, two rules swap `--font-text`, and the two faces load from Google's font service only while one is on trial (the offline worker ignores outside requests; no file was downloaded into the app).
- Limits said to Tom: Lato there has only regular and bold, so the app's 600 draws bold and 500 regular; both faces have a lower x-height than Schibsted (0.70 against 0.75 of the capital), so the 11px lines read a touch smaller.
- Checked in the preview: off at start; Lato and Cabin apply to the small grey lines only (titles stay Jakarta); Home's tile keeps its height; nothing wraps on Learn.
- If he picks one: ask before downloading its file (name, source, size), host it in fonts/, add it to sw.js ASSETS and fonts.css, amend the constitution's Type split line, tell chat.

## v680 (2026-12-08): stats-tiles: Tom picked the top tile, new wording, the tile opens. Still STAGED.
- Tom: "i like 2 but down on the two weeks before is odd phrasing. Should it be down 20 from the two weeks prior or something." The line is now "Up 3 from the two weeks prior." / "Down 3 from the two weeks prior." / "Level with the two weeks prior." (his wording; chat's pass still owed).
- Top tile 2 is the only one now: shapes 1 and 3, `statsHero()`, `sts_stats_hero`, the dial's styles, and the Before / 1 / 2 / 3 control are gone. The Test Lab section is a plain Before / After with two Show me rows (`_redrawSeg(f)` replaces the two one-off redraw helpers).
- Tom: "should the trended bar chart in the hero be clickable". Yes: the Time bars beside it open the month, so bars that open nothing would read as broken. The top tile is now a button (role, tab stop, Enter and Space) with the arrow other opening tiles carry; `statsFortnightSheet(d)` shows the fourteen bars larger with the first date and Today under them, then each day played, newest first ("Tue, Dec 8 · 61 of 67 right · 91%"). With no answers in the window the tile does not open.
- Found on the way: the sheet's bars were invisible because the tile colours were scoped to the page and sheets hang off body. The colours now also sit on `.st-sheet`.
- Tom also asked what typeface "the delta app" uses for its small text, to try it in place of Schibsted Grotesk. Not confirmed from public sources: Delta Air Lines' brand pages name no typeface (reports of the 2025 redesign mention a new custom one); Delta by eToro's press page names none either. Asked Tom which app and for a screenshot; a trial waits on that.

## v679 (2026-12-05): Stats redrawn in tiles, STAGED as stats-tiles, with three trial top tiles. Nothing changes with staging off.
- Tom on the three drawn directions: "i like C as well, i think we just need to hero up the top section". Built for real behind a switch so he judges it with his own numbers; the top tile comes in three shapes to flip between (Before / 1 / 2 / 3 in the Test Lab box; `sts_stats_hero`, default 2).
- `_statsTiles(wrap, d, preview)` in screen-stats.js takes over after the title when the switch is on. Nothing new is measured; `statsData()` gained `days14` (answers per day for the fortnight), `prevRate` (the fortnight before, null under 20 answers), `tot` (the totals as figures), and `hero.ok`.
  - Top tile, "Last 14 days". 1: the 64px number and three quick figures (Right 417/458, Sessions, All time). 2: the number beside the fortnight day by day, one line ("Up 3 on the two weeks before."), then the quick figures. 3: a 148px dial with a figure on each side.
  - Places: one tile, a row per place (icon, name, "2 fading" / "All strong" / "Not started" / "Known", a ten-step bar from 0 to 100 with a mark at the score, the score). A row opens the place's sheet as the squares did.
  - Trends: an arrow chip, a name, a figure per kind of exercise (By exercise's data); up is green, down and steady are grey.
  - Time (this week's total and seven bars, opens the month) beside Quickest (the best session; opens a sheet with the five, `statsBestSheet`).
  - All time: sessions, exercises, right as three figures, with one line saying since when (ends the sentence that broke in two).
- Colours follow Home's dials: gold a score, blue activity, green strength. Gold is now on the hero and the fading counts only.
- Sizes: 11 13 15 18 22 28 and the hero's 64 (38 in the dial). Styles are the `.sx-*` block at the end of styles.css.
- Checked in the preview with the Test Lab's zero, first-week, and full states, all three top tiles, at 393 and 375 wide: nothing overflows or wraps; the flip redraws Stats in place; Back clears the ring. Not checked: the light theme, and Tom's real numbers.
- All wording in the tiles is Code's draft (`STATS_TILE_WORDS`), listed for chat in the ledger.
- stats-look (the tidy-up of today's layout) stays staged beside it, labelled "the layout it has today"; it retires if the tiles ship.

## 2026-12-05 (no build): three directions for Stats, drawn. Nothing built.
- Tom confirmed the Jakarta change in stats-look ("yes that jakarta change looks good"); stats-look stays STAGED and unshipped while Stats is redrawn.
- His references: Whoop's Whoop Age page (a range bar with a mark for now and a mark for the average, and at the right what each row is worth to the headline number) and Apple Fitness' Summary (tiles of different sizes, quick figures beside the picture, Trends as arrow + name + figure).
- Page: "Tripfluent Stats Directions", https://claude.ai/artifact/Mu5s3wu9sSgsDWM9c4pBcH (generator in tools/stats-directions/). A = ranges, Stats explains Readiness (needs chat's ruling on how points add up, per-place history recorded from now, and a call on Home's readiness sheet). B = tiles, the same facts (nothing new measured). C = tiles with ranges inside Places and the fading count per place (all computable today). Code's pick: C now, A's question to chat.
- Checked against the code before drawing: readiness = 0.40 coverage + 0.40 retention + 0.20 recency (scoring.js); scoreHistory keeps daily readiness, momentum, retention, coverage, recency for 120 days but no per-place scores; By exercise already has 14 days against the eight weeks before; place weights exist.
- Colours in the drawings follow Home's dials: gold readiness and scores, blue activity, green strength; down is grey.

## v678 (2026-12-05): stats-look: Places and Time in Plus Jakarta Sans. Still STAGED.
- Tom: "I don't like the font for places and time, can we switch in Jakarta sans there?" Read both ways and both done, inside stats-look: (1) the section titles, the hero's capital line, and a sheet's small heads take the app's capital-label style (Jakarta 600, .06em; were Schibsted 700, .5px); (2) the words inside the Places squares and the Time card (a square's name, Not yet / Known, the days, the week line, The month) are Jakarta. Both tiles are pressable, where the type split already asks for Jakarta; they were Schibsted beside Jakarta numbers.
- Heights unchanged (squares 106, Time card 131); the week line stays on one line at 393 and 375.
- By exercise and Best sessions rows, the hero's grey line, and Totals are still Schibsted: not asked.
- A fourth Show me row rings the squares for this.
- Tom also asked for Stats references because the tab "still looks rather vibe coded". Answered in chat with apps to look at and a read of what makes it look generated (everything is the same dark card, gold on every number, a capital label over each box, numbers with no sentence). Next step offered: he picks one or two references, Code mocks two or three directions for Stats before building anything.

## v677 (2026-12-04): Stats tidied, STAGED as stats-look. Nothing changes with staging off.
- Tom 12/4: "lets keep group mode for now, i still think it could be valuable but we need to improve stats before making that decision. And yes lets go to stats" (yes to one staged version covering the sizes and the blurbs together).
- The blurbs: with the switch on, `_stHead()` in screen-stats.js draws a small info mark beside a section's title in place of the grey line under it; `statsInfoSheet(title, text)` opens the same words (STATS_LINES, unchanged) in a sheet at body size. New `info` icon in ui.js (own drawing). The mark is a 36px place to tap that adds nothing to the header's height. The page is about 118px shorter with four sections.
- Sizes (`sc-stats`, block at the end of styles.css): title 26 to 28; percent sign 30 to 28; the hero's capital line 12 to 11; place names 12.5 to 13, scores 21 to 22, Not yet / Known 12 to 13; days under the bars 10.5 to 11; the week line 12.5 to 13; a row's name 14 to 15, its figure 17 to 18, up / down 12 to 13 (its column 52 to 56); a best session's small line 11.5 to 11. Stats shows 11 13 15 18 22 28 and the hero's 64 (thirteen sizes before).
- Tom's rule from Learn applied and measured: where a size grows its line height is pinned, so squares are 106 (were 106.1), exercise rows 44 (44.5), best rows 56 (56), the Time card 131 (131). The hero card is 4px shorter.
- Left alone on purpose: the hero's 64 (a display size above the scale); the Totals sentence at 12.5 (at 13 it breaks in two: it wants another shape, not another size); card paddings of 14; the sheets a square or the month opens.
- Tested with the Test Lab's full preview state plus the longest real lines put in: "Prices you'll hear · Part 1" beside "4 min 41 s under", "down 12", at 393 and 375 wide. A best session's name can no longer wrap (ellipsis, as on Learn).
- Test Lab box: "Stats, tidied" with Before / After and three Show me rows. A flip redraws Stats where it stands and rings the thing again (`_statsSeg`, `_lookCur`).
- Found on the way: the preview server had stopped and the pane was showing a cached copy of the old build. Check the build stamp before trusting a measurement.
- Group mode: kept. Its Profile row still says "In the Progress tab" and opens Stats, which has no group section; left as is until Stats is improved (Tom's call).

## v676 (2026-12-02): SHIPPED home-scales and learn-scales. Live for everyone.
- Tom, after the row was put back and the proof was written up: "okay whats in the what changed, to look at is good with me now". Both switches left the STAGED list.
- Live: the type scale `--type-1`..`--type-7` (11 13 15 18 22 28 38) on Home's resting face and on Learn's Journey and Topics lists. Home: twelve text sizes to seven. Learn: the title 28 (was 24); NEXT, BY TODAY, FOR THE TRIP 11 (were 9.5); the chapter's kicker, count, and blurb on the scale; a session row as before but for 1px of gap (grey line 11, the gold tag inside it 9.5 = `--type-1-caps`).
- How: the two blocks moved to the END of styles.css with the `html.sc-home` / `html.sc-learn` prefixes removed, so they win by order over the older rules for the same elements. `LOOK_CLASSES` and `LOOK_SECTIONS` are empty again; the Test Lab box reads "Nothing to look at right now."
- Proof it matches what Tom approved: in one page, every element under main, the top bar, and the tab bar was measured (font, line, margins, padding, gaps, corner, height) under the approved stylesheet with the classes on, then under the new one. Zero differences on Home (100 elements), Journey (489), Topics (123), Stats (140), Profile (257).
- Titles: the tabs are now Home 28, Learn 28, Stats 26, Profile 26. Stats and Profile are the next passes.
- Chat: the Type scale line for the rulebook is now due (ledger).

## v675 (2026-12-02): learn-scales: the session row goes back to how it is live. Still STAGED.
- Tom, from his phone (screenshot): "What was the rationale on increasing the size of the session tiles? Also I don't like how the gold lettering wraps to two lines now". There was no rationale for taller tiles: it was a side effect of v674's grey line at 13. And "7 words · BEST WITH SOUND · 7 to review" wrapped on his phone.
- My miss: the wrap check ran on a made-up learner whose row said "7 new". His real row says "7 to review". Check a row with its longest real line before staging.
- Outcome: the row is as live. Grey line 11, gold tag inside it 9.5 (`--type-1-caps`, the one size off the scale, with the measurement in its comment: capitals at 9.5 stand 7.1px, level with the 11 line's tall letters). Rows are 62.5 (61.5 live; the 1px is the 3 to 4 gap). Topics' second line is 11.
- Still staged in learn-scales: the title 24 to 28; NEXT, BY TODAY, FOR THE TRIP 9.5 to 11; the chapter's small lines; the gaps.
- Checked in the preview with "7 to review" put into the Best with sound row: one line at 393 and at 375 wide.
- The audit page's tag section and docs/unslop-audit-2026-11-30.md now tell this outcome.

## v674 (2026-12-02): learn-scales: the grey line beside a gold tag grows with it; the case for one scale written into the look audit. Still STAGED.
- Tom: "isnt it odd that thats just bigger and not the other words next to it on the line?" Measured in the app's typefaces (canvas, cap and digit heights): the old 9.5 tag's capitals stood 7.1px against the 11px grey line's digits at 7.7; at 11 the capitals stand 8.2, taller than everything beside them. He was right.
- Fix, staged in learn-scales: `.lmeta` and `.tsub` go to `--type-2` (13); the tag stays 11. Capitals 8.2 against digits 9.1, the old balance. Rule of thumb now in the block's comment: 11 is for capital labels only, no sentence-case line under 13. Rows 65 tall (were 61.5 live), all 29 equal; the widest second line is 213 of 231px; nothing wraps.
- Tom also asked for the proof behind one scale and same-size titles, with sources and what big apps do. Written into the look audit: a new section in docs/unslop-audit-2026-11-30.md and on the audit page (tools/unslop-page/scale.html, built in by build.py). Sources fetched and read on 12/2: Apple's Typography guideline (text styles 34 28 22 20 17 17 16 15 13 12 11; iOS minimum 11pt), NN/g on visual hierarchy, learnui.design's iOS measurements, unslop's SKILL.md. Not found: Duolingo's, Spotify's, or Airbnb's own published scales (said so on the page); Google's M3 size table would not load.
- Stated limits: no study shows seven sizes beat twelve; the half-pixel moves are housekeeping; a smaller version (floor and titles only) is a fair call. The alternative for titles (Spain 28, the other three tabs 22) is named, not staged.

## v673 (2026-12-02): Tom picked scale B. Home locked to it, Learn staged on it. Both STAGED; nothing changes with staging off.
- Tom, after flipping the three on Home: "i like b". A pick, not the ship word: home-scales stays staged.
- The type scale is now named in styles.css: `--type-1` to `--type-7` (11 13 15 18 22 28 38), with a role beside each. The old `--text-*` names stay until the six rules that read them have had their screen's pass.
- home-scales: trial A and the three-way are gone (`scaleTrial()`, `data-scale`, `_scaleSeg` removed); the switch is a plain Before / After on B. Home: twelve sizes to seven.
- NEW learn-scales (`sc-learn`): the Journey and Topics lists. Nine sizes (9.5, 10.5, 11, 12, 12.5, 13, 15, 18, 24) to five (11, 13, 15, 18, 28). The title goes 24 to 28, the screen-title step, to match Home's place name (Stats and Profile are 26 today). The gold tags (NEXT, BY TODAY, FOR THE TRIP, Best said out loud, the bonus tag) go 9.5 to 11 with a tight line, so all 29 rows keep one height (62.5; they were 61.5). Gaps: 14 to 16 under the head, 3 to 4 in three places, 7 to 8 in two.
- Not covered on Learn: the Phrases list, the sheets a row opens, the rows' own padding (12/14, left alone because the swipe and peek layouts sit on it).
- The Test Lab box has two sections now, three Show me rows.
- Checked in the preview: Home after = 11 13 15 18 22 28 38; Learn after = 11 13 15 18 28, Topics after = 11 13 15 28; no row or line wraps or overflows; Show me rings the title and a gold tag, Before / After flip, Back clears.

## v672 (2026-12-02): Home on one scale, STAGED as home-scales, a three-way (Before / A / B). Nothing changes with staging off.
- The look audit's step 3, Home first. Measured at phone size: Home's resting face shows twelve text sizes (10, 10.5, 11.5, 12, 13, 14, 15, 16, 18, 21, 28, 38).
- Finding: the app follows two scales. The written one in styles.css (`--text-xs` to `--text-3xl`: 12 14 16 20 25 31 39) matches 101 of the stylesheet's 401 literal sizes exactly. An unwritten one (11 13 15 18 22 28 38, each step about 1.2 times the last) matches 166. The type scale is not in the constitution or the design system doc, only in styles.css.
- Trial A, the written scale: 28, 18, and 13 fall between steps. The larger step wraps the tile (20 puts "Prices you'll hear · Part 1" on two lines, 14 puts the second line on two), so they go down: place name 25, tile title 16, second line 12. Home ends on eight sizes (the button's 15 is a global control, left alone).
- Trial B, the app's own scale: place name, tile title, second line, button, and the big number already sit on it. Only small labels and grey lines move, by a pixel. Home ends on exactly seven sizes. Code's pick, and the default.
- Both: gaps go to the 4-point scale (under the title 20 to 24, tile margins 6/10 to 8/12, the presence line 18 to 16, and so on; nothing more than 4px).
- How: `LOOK_CLASSES["home-scales"] = "sc-home"`; `scaleTrial()` reads localStorage `sts_scale_trial` (a or b) onto `<html data-scale>`; the rules sit in one block in styles.css before the display-face block. The Test Lab box has a "Home on one scale" section with Before / A / B and one Show me (rings the Next session tile, keeps the three buttons on screen).
- Not covered: the sheets Home opens (readiness, practice options, the peek), the top bar and the tab bar (the shell gets its own pass).
- Checked in the preview: the three states' sizes and block positions, a long title stays on one line in A and B, the box and the Show me bar flip all three, Back clears the ring.
- If Tom picks B, the scale itself changes: the tokens in styles.css get the new steps, and the rule goes to chat for the rulebook.

## v671 (2026-12-02): SHIPPED look-accidents and press-no-bounce. Live for everyone.
- Tom, after playing the Test Lab box: "im good with everything in the what changed, to look at box". Both switches left the STAGED list.
- Live now: text inside buttons and fields takes the app's typeface (`button, input, select, textarea { font-family: inherit }`, element selectors, so class rules still win); Stats' By exercise percentages share one column and the speed round's clock and score use one-width digits; the toast and the toggle name the two properties they move.
- Live now: no bounce. `--press-ease` is cubic-bezier(.34,1,.64,1) and `--bar-ease` is cubic-bezier(.34,1,.5,1) in :root (the five presses and the session's gold bar). The 8.3 spring on the bar (design/correct-feedback.html) is retired: note sent to chat.
- Two reworded lines are live as Code's drafts, chat's voice pass owed: Profile "Your trips and status detail live in the Stats tab."; the plan screen "handle taxis and the bill".
- The `look-acc` and `calm-press` classes are gone. `applyLook()` stays as an empty table (`LOOK_CLASSES` in config.js) and the Test Lab box stays as an empty frame (`LOOK_SECTIONS` in screen-settings.js; it reads "Nothing to look at right now."), ready for the next staged look change.
- Checked in the preview with staging off: both curves read the calm values, the Home tile's second line is Schibsted Grotesk, Profile says the Stats tab, no leftover classes.
- Still open, Tom's call: Profile's Group mode row says "In the Progress tab" and opens Stats, where there is no group section.

## v670 (2026-12-01): a "What changed, to look at" box in the Test Lab; the progress bar joins press-no-bounce. Still STAGED.
- Tom: he did not know where to look for the two switches, and asked for buttons that show what changed "instead of combing through the app". New box at the top of the Test Lab's staging area (`lookFixesBox()` in screen-settings.js), shown with staging on:
  - Small fixes, with Before / After (the look-accidents switch): Show me for the Home tile's second line and for Stats' By exercise column. Show me goes to that tab, rings the thing in gold, and keeps a small bar on screen with Before / After and Back to the Test Lab (`lookShow()`; the bar lives on <body>, outside #app). A sample trip date field and the two reworded lines sit in the box.
  - The bounce, with Before / After (press-no-bounce): a pad of the five real controls to press (answer, matching tile, word tile, number chip, keypad key) and a gold bar with a Grow the bar button.
- The session's gold progress bar now reads `--bar-ease` and loses its overshoot under press-no-bounce (Tom: "lets not have it bounce"). It was the 8.3 spring from design/correct-feedback.html: if this ships, that artifact's bar is superseded (note for chat on ship).
- Checked in the preview: Before/After flip the classes and the curves; Show me on Home rings "Seven words on every shop door." and Before/After flip it between Arial and Schibsted Grotesk; Back returns to the box and clears the ring. Motion itself cannot be seen in the preview.
- Pattern to keep: small scattered look changes get a Show me row here, not a paragraph in the staging list.

## v669 (2026-12-01): the look audit's plain accidents, STAGED as two switches. Nothing changes with staging off.
- `look-accidents` (class `look-acc` on <html>, set by config.js `applyLook()`):
  - Typeface gaps: buttons and fields do not inherit a typeface, so text no rule named fell back to the phone's own. One `:where()` rule makes them inherit, weaker than every class rule. Measured across Home, Learn, Stats, Profile: exactly one learner-facing line changes (the Home tile's second line, Arial to Schibsted Grotesk), plus the trip date field and the Test Lab's own buttons. No control that names its typeface changed.
  - Stats, By exercise: the audit said "numbers do not line up". The cause was not the digits: `.st-dl.none` gave up the change column, so a row with no change label put its percentage 52px further right than a row with one (Tom's screenshot: 69% against 100%, 0%, 40%). The column is kept when any row uses it; digits there are one width. A list where no row has a change is unchanged.
  - The speed round's clock and score use one-width digits (both typefaces have them; measured).
  - The toast and the toggle name what they animate (opacity + transform; left + background). No visible change.
  - Two stale lines as Code's drafts (ledger A): Profile "live in the Stats tab" (was Progress); the plan screen "handle taxis and the bill" (was hotel check-in, which has no session since 11/21).
- `press-no-bounce` (class `calm-press`): the five presses read `--press-ease`; the switch swaps cubic-bezier(.34,1.56,.64,1) for (.34,1,.64,1), same 120ms, no overshoot. The preview cannot play it: Tom's phone decides. The progress bar's spring is a ruled artifact and is untouched.
- Found, not changed: Profile's Group mode row still says "In the Progress tab, share a code" and opens Stats, where there is no group section any more. A question for Tom (is Group mode still a feature?), not a wording fix.
- Not done from the audit's accident list: rows of uneven height (onboarding trip type, Profile). That needs a content call, not a fix.

## v668 (2026-12-01): SHIPPED the typeface and the 700 weight. Live for everyone.
- Tom: "ship both the typeface and the weight". The small text is Schibsted Grotesk where it was Inter (translations, notes, hints, counts, descriptions, a few labels); Plus Jakarta Sans is unchanged for everything large or pressable. Headings and numbers are 700 where they were 800 (65 rules through `--w-head`); labels under 12px, the door badge's "Trip", and the chapter numeral keep 800.
- The two switches (`type-text`, `headings-700`) and `applyType()` are gone: `--font-text` and `--w-head` are set in :root. fonts/schibsted-grotesk.woff2 is preloaded (index.html) and precached (sw.js ASSETS) in Inter's place. Inter is still declared in fonts.css, because the approved artifacts in design/ name it, but the app no longer loads it. The two old single-weight Schibsted files are removed.
- Rulebook: the constitution's Type split line now names Schibsted Grotesk, the old line is in the graveyard (dated), and the context pack is refreshed. Chat to confirm the wording (ledger 12/1).
- Checked in the preview with staging off: welcome and a new-word card are Jakarta + Schibsted, `--w-head` is 700, Inter is not requested, no new console errors. Not seen on a phone by Code.
- Still STAGED and untouched: chips-still, le-pedir, learn-resume, prices-hour, reply-stays, three-to-a-tag, card-pair (+ two lab-only).
- Next on the look audit, in order: the plain accidents (the Home tile's second line in no app typeface, the date field, numbers that do not line up, the two catch-all transitions, the bounce), then sizes and spacing onto the scales screen by screen. Open calls on the list: Stats' blurbs behind an info mark, the audio hint, the top bar over scrolling text, the new-word card's answer buttons.

## v667 (2026-12-01): Tom picked the typeface. STAGED as type-text, waiting on his ship word.
- Tom: "i vote for big stays, small changes". Plus Jakarta Sans stays for everything large or pressable; Schibsted Grotesk takes Inter's place in the small text. The all-Schibsted option and the three-way Type trial box are retired.
- Now one ordinary staged switch, `type-text` (on with staging on): config.js `applyType()` sets `data-type="mix"` on <html>, styles.css swaps `--font-text`. `headings-700` stays its own staged switch. Checked in the preview: staging off is Inter and 800 as before (an old trial setting left on a phone is ignored); staging on is Schibsted in the small text and 700.
- ON SHIP (not done): set `--font-text` in :root, add fonts/schibsted-grotesk.woff2 to sw.js ASSETS and a preload in index.html, drop the two old single-weight Schibsted files and Inter if nothing else uses it, rewrite the constitution's type-split line with chat (ledger 11/30 and 12/1).
- Also 12/1: an outside read of the new-word card was checked against the app (docs/unslop-audit-2026-11-30.md, "Added 2026-12-01"): the field's contrast behind the grey lines measures 6.7 to 1 at worst; one new open item, the audio hint sits beside the button it is not about. Tom: the card is not to be centred on the screen; if the empty lower half is ever addressed, the answer buttons move down to where Continue sits (mock first, after the font).

## v666 (2026-11-30): the type trial and headings at 700, both STAGED. Nothing changes for anyone else.
- Tom, after three rounds of the type options page (https://claude.ai/artifact/UmRPney26ZSGeCwD9a5aqG): capital labels stay (Whoop uses them); headings and numbers go to 700; his two picks are "Big stays, small changes" (Plus Jakarta Sans stays, Schibsted Grotesk takes Inter's place) and Schibsted Grotesk for everything. Four far directions (condensed, slab titles, ticket-printer labels, a pen-drawn sans) were shown and not picked.
- Measured split today: Jakarta sets everything large or pressable and most capital labels; Inter sets the small grey lines and a few labels (Good to know, Stats' section labels and place names, Profile's row headers).
- TYPE TRIAL (Test Lab box, needs staging on): three buttons, Today / Big stays, small changes / Schibsted Grotesk. config.js `typeTrial()` + `applyType()` set `data-type` on <html>; styles.css swaps `--font-text` (mix) or both font variables (schibsted). localStorage `sts_type_trial`. The door badge's "Trip" is pinned to Jakarta (it is the wordmark).
- fonts/schibsted-grotesk.woff2: one file, every weight 400 to 900, latin, 47 KB, from Google Fonts with Tom's permission (SIL Open Font License). Declared in fonts.css; NOT in sw.js ASSETS, so only a phone that turns the trial on fetches it (the worker then keeps it for offline). On ship it joins ASSETS and the two old single-weight files can go.
- HEADINGS-700 (staged switch): 65 rules that said `font-weight: 800` now read `var(--w-head)`; the variable is 800, and 700 when `html.w700` is set by the switch. Kept at a plain 800: five labels under 12px (.rec-tag .cn-label .soon .pb-kw-n .info-btn), the door badge's "Trip", and the chapter numeral (Tom 9/22). Staging off was checked in the preview: same typefaces, same 800.
- Not done, on purpose: the audit's accidents (the tile's second line in no app typeface, the date field, tabular numbers, the bounce) and the scales. Next after Tom's pick.

## 2026-11-30: the "does it look AI-made" audit (docs/unslop-audit-2026-11-30.md). Nothing in the app changed.
- Tom paused the learning journey to look at the app against https://github.com/heydamir/unslop (Damir Sokolovsky, CC BY 4.0). Code's advice: use it as a checklist, not as an automatic redesign. Tom: run the audit.
- Eleven screens at phone size, dark theme, measured by script (typeface, size, weight, capitals, colour, corner, shadow, gradient, animation, spacing), plus a count of the whole stylesheet. Screenshots in docs/unslop-audit/.
- Verdict: the look is designed; the system under it is loose. Largest finding: the app's own scales are almost unused (36 text sizes, the type scale used 6 of 401 times; the spacing scale used 3 times; 23 raw radii; 69 durations; 14 easing curves).
- Against our own rulebook: headings at 800 (law: 700), a bounce on five press rules (law: no overshoot), the Next session tile's looping pulse (law: never loops; Tom tuned it 9/25).
- Plain accidents: text in some buttons and the date field in no app typeface, numbers not aligned, two catch-all transitions, uneven rows, "the Progress tab" twice in Profile, "hotel check-in" on the onboarding plan screen.
- Eight calls listed for Tom and chat (typefaces, heading weight, capital labels, the pulse, gold on Stats, onboarding, Home's small marks, arrows and periods).
- Not covered: the light theme, motion, a real phone, Phrases and Topics, the account screens.
- Next: Tom reads it and picks; Code's proposed order is accidents first (staged), then type mocks, then the scales screen by screen.

## v665 (2026-11-29): the numbers re-cut built staged (docs/rulings-1129b-numbers-recut.md); chips-still confirmed on Tom's phone
- Chat (2026-11-29): the numbers re-cut on Tom's play: a plain session, Numbers past ten, before two price parts that carry no new words; set cards, rep recipes, row lines, and seats written. Code's euros line on the Part 1 card passed.
- TOM ON v664: "it didn't move! I didn't need to turn on chip press flat." So the read held: #qbody left pinned by its slide-in was what the phone re-placed under a pressed chip. `chip-press-flat` is retired (switch, class, style). `chips-still` stays staged for his ship word.
- Committed chat's copies: rulings-1129b-numbers-recut.md (new), rulings-1123c-numbers.md (pointer added), chapter-framework-1121.md (rows now right).
- BUILT under `prices-hour` (curriculum.js, lesson.js `_composePriceHour`, engine.js `isEarLesson`):
  - **Numbers past ten** (`num-past-ten`, `numbers: "past"`, before Street sentences): the eleven new words live here now. 21 screens: the set card (the eight tens in two columns, eleven to fifteen in one row of five, chat's title and line) · the tens one at a time (sesenta and setenta back to back; cuarenta beside cincuenta) · a board of the eight tens · the five teens · a board of the teens with treinta, cuarenta, cincuenta · six reps, one of each pair that sounds alike, never the same number twice running. Row: 11 words.
  - **Prices you'll hear · Part 1** (before Shop sentences): the intro card is its three examples alone, titled "How a price is built." 14 reps: four joined with y · three with con · treinta y cinco then treinta con cincuenta, always both, in that order · two in the full form with euros · three that mix y and con. Euros on two of the five whole prices.
  - **Prices you'll hear · Part 2** (before Paying sentences): no intro card. 15 reps as ruled; each of eleven to fifteen once (three whole, two with cents). Euros on three of eight whole prices, the full form twice. New row line.
  - **The hour** (before Help sentences): untouched. Once and doce come from Numbers past ten now.
- ONE CALL OF CODE'S, with chat (ledger): Numbers past ten uses chapter 2's entry screen (the readout starts empty), not chapter 1's dashes. Dashes would show one place for dos and two for doce, and give the sound-alike pairs away. No corner key and no euro sign on it; the line above the pad reads "Tap the number".
- Also: a price is never heard twice in one sitting in two forms (the repeat check is on the price now, not on the words); only the con-left-out pair repeats, on purpose.
- Checked: nine profiles, staging off, every session identical to v663. Staging on: the order is Table · Part 2 > Numbers past ten > Street > Prices · Part 1 > Shop > The hour > Help > Prices · Part 2 > Paying. In the pane at 393 by 793: the set card (the five-chip row fits, nothing clipped, 233pt spare), a plain rep tapped through, the eight-row board on one screen, Part 1's card, Part 2 opening on a rep. Forty plays of Part 1: fourteen reps every time.
- Not checked: any of it by ear, or on a phone.
- For Tom's phone: Prices · Part 1 was already played there, so its new intro card only shows after a Reset of that row on Learn (swipe the row).

## v664 (2026-11-29): the card moves while a chip is pressed: measured, one fix staged, one compare switch
- Tom's second recording (v663, 22s): the rows no longer stay shifted (v663's fix holds), but "the whole screen is shifting up and down briefly with every click."
- MEASURED (tools/slit.swift, new: one column of every frame at 60 a second, matched against the first frame, by region):
  - Chapter 1's card: the label, the title, the chips, and the line sit 2 device pixels lower (two thirds of a point) from the frame the finger lands to the frame the chip turns gold, about 0.23s, three taps of three.
  - Prices · Part 1's card: the same, 1 device pixel higher.
  - The progress bar, the arrows, and Continue do not move. Pressing the X moves nothing.
  - The first recording (before v663) shows the same press movement, so it is not new.
  - Chromium, 393 by 793: adding the press class changes no element's position, and nothing scrolls. So it is not layout.
- WHAT MOVES IS EXACTLY #qbody: the element the slide-in leaves pinned (the qenter animation's fill holds a transform on it forever; styles.css already says so by the exit slide).
- THE READ, NOT PROVEN (it cannot be reproduced off the phone): the phone keeps #qbody on its own layer because of that pin and re-places the layer when a chip inside it starts its 2px press travel.
- STAGED under `chips-still`: #qbody takes `qrest`, which ends the slide-in's hold when the slide ends (fill backwards; the slide's last frame is the card's own resting place). Checked in the pane: the class and the fill are on with staging on and absent with it off. The pane cannot show whether the movement is gone.
- COMPARE SWITCH `chip-press-flat` (off by default): a chip's press without the 2px travel (its shadow still collapses). For Tom to turn on only if the card still moves.
- Possible side effect to watch: every session screen's slide-in now lets go at its end. If the phone re-places the card at that moment, it would show as a one-time settle as the slide lands.

## v663 (2026-11-29): Tom's three notes after playing v662: the chips hold still (staged), euros called out on the intro card (draft, staged), plain numbers first (with chat)
- NOTE 2, THE INTRO CARDS SHIFT (his recording, 24s, read at two frames a second): each tapped number sits lower than its neighbour and every row under it moves down; chapter 1's card and Prices · Part 1's both.
- MEASURED (the pane): a tapped chip gets the class `heard`. A general `.heard` rule written 10/6 for the line under the mic also matches it: margin-top 8px, min-height 20px, another typeface, a dimmer colour. Rows with a tapped chip moved 7 to 8px. It has been so since 10/6 on chapter 1's Numbers and Days cards.
- FIXED under STAGED `chips-still` (`_chipHeard` in lesson.js adds `still`; styles.css resets the margin and the minimum height on `.num-chip.heard.still`): four chips tapped on each of the three cards, no chip moves, no height changes. Without the class, eleven of eleven moved.
- LEFT AS IT IS: the same rule also dims a tapped chip's word and swaps its typeface. Tom asked about the shift only; said so in the report.
- NOTE 1, SAY WHERE EUROS GOES BEFORE IT IS MET: Prices · Part 1's intro card gains a third example chip (3,50 · tres euros con cincuenta) and its line gains "Euros, when you hear it, comes before con." Both are Code's draft, staged inside `prices-hour`, with chat (ledger). The card fits a 393 by 793 screen with about 100pt to spare.
- NOTE 3, PLAIN NUMBERS BEFORE PRICES: Tom has not learned the tens and Part 1 builds prices on them four screens in. He proposes one session of plain numbers (the tens, the teens, and the numbers they are mistaken for), then the paying numbers. Not built: it re-cuts chat's 11/23 sessions (the sets, the lean pairs, the lines). In the ledger with Code's proposed cut.
- Staging off: every session of nine profiles identical to v662.

## v662 (2026-11-29): chat's 11/29 rulings built staged (docs/rulings-1129-hour.md)
- Chat (2026-11-29): the two ¿A qué hora ___? Shop lines cut on Tom's word; the frame moves to batch 6 as the pick-up time, three drafts given; "¿le puedo pedir?" written; v654's five passed with y media tracked; the paused sheet, never-stuck, and the euros recipe ruled.
- Committed chat's copies: rulings-1129-hour.md (new), rulings-1123c-numbers.md and chapter-framework-1121.md (resent). The framework's resent copy carried stale statuses on rows 2 and 3 of chapter 2's list; the repo's were kept (batch 5 shipped v653; numbers staged v654).
- (A) `prices-hour`: the Shop's ¿A qué hora ___? card and both lines are out of the pack (never shipped). The Shop is ten sentences again. The hour's line is "The hours and the half hours, as you will be told them." Nothing existed to withdraw for the which-one situations (they were never built).
- (B) NEW switch `le-pedir`: the live Table line reads "Perdón, ¿le puedo pedir?" / "Excuse me, can I order from you?" with the four-piece hint and the new note while the switch is on. New in engine.js: a swap may carry `es`, `en`, and `hint` (`reword`); the item keeps the id its old words gave it (spain:perdon-puedo-pedir), so a learner's history with the line carries over. Replies and near misses stand.
- (C) y media is an item of The hour (`half: true`, 13 words on the row); a half-hour rep records against it. Its English, "half past", is Code's draft (ledger). The board's closing line is "Every time, matched to how it is said." (`boardEnd`).
- (D) The paused sheet's body is "N of M done. Continue where you left it, or start over." Never stuck now runs on chapter 1's keypad too, under `prices-hour`: a digit fills in dim; a one-tap answer (a word key, a bill) lights its own key and the rep ends as a miss. The three-in-a-row runs are untouched (every tap goes in there, so nobody is stuck).
- "euros": Part 1 says it on three of its nine whole prices and speaks the full form twice (tres euros con cincuenta; one mixed price). Part 2: four of eleven whole prices, the full form twice. Never after the cents, never on the dropped-con pair. Checked over six plays of each part.
- Test Lab batch buttons: "Table · can I order from you?" (the one build screen) and "Numbers · Paying's prices" (six screens).
- Checked: nine learner profiles, every session, v661 against this build (node, the app's own code). Staging off: identical but for one internal mark (`tid`) the batch button reads. Staging on: only the ruled differences. In the pane: the line, the build screen with le as a tile, the Shop at ten, the three-wrong fill on a two-digit number, a word key, and a bill, the sheet's body.
- Not checked: how "le" sounds in the phone's voice; any of it on a phone.

## v661 (2026-11-29): a Test Lab batch button for the numbers lines
- Tom asked whether buttons show what is new to review. There were none: the batch list emptied when batch 5 shipped, and the numbers went in without a line.
- Added one `TRIP_BATCHES` line for `prices-hour`. The button plays the fifteen beats the batch added or changed inside existing sessions: the ¿A qué hora ___? card and its two Shop sentences with their six replies, and Paying's two ¿Cuánto es? lines with their four new prices. Nothing is recorded. Checked in the pane.
- Not on the button: the three number sessions (Prices you'll hear · Part 1 and Part 2, The hour). They are whole sessions and play from Learn.
- The other staged switches (learn-resume, reply-stays, three-to-a-tag, card-pair) are behaviours, not lines, so there is nothing for a button to play.

## v660 (2026-11-29): the voice and the silent switch, measured; silent-sound retired
- Tom ran the Sound check box on his phone (iOS 27, switch on silent): he heard the chime on buttons 1 and 6 and nothing else. The voice was silent on all five voice buttons.
- So, measured: recorded clips ignore the silent switch; the phone's speech engine obeys it. Asking for media sound inside the tap, a silent clip under the voice, and letting the phone choose the sound kind all failed. Nothing the page asks for changes it.
- Not known: whether Apple means it or will change it in a later update. No screenshot of the readout came with the result, so whether the phone reports the line as spoken is also not known (it does not change the conclusion).
- Retired: STAGED `silent-sound` (the code in audio.js and its switch). It was the same ask as button 3. A comment in audio.js records what was tried.
- Kept: the Sound check box, as the re-test after any iOS update.
- Sized, not built: recorded voice. The Spain pack holds about 560 taught lines and at most about 1,500 spoken strings with replies, parts, and context lines (about 24,000 characters), plus the generated numbers and prices. Open choices for Tom: which voice and where it is rendered, how clips reach a phone that is offline, and the slow replay.
- Tom's call (11/29): he turns silent off himself for now; no ringer hint is built. Recorded voice is paid for once Spain's words are final (docs/decisions.md).

## v659 (2026-11-27): a Sound check box in the Test Lab (measuring only)
- Tom on v658, phone on silent: the right/wrong chime plays, the voice does not, and he could not find the "Sound session" line (it was one dim line at the foot of the staging box).
- What that tells us: the chime is an audio clip and the voice is the phone's speech engine. After iOS 27 the clip still ignores the silent switch and the speech engine obeys it. Whether any page-side ask changes that is not known yet.
- Built: Profile > Test Lab > "Sound check" box, titled with the build number. Six buttons (the chime; the voice as today; the voice asking for media sound in the tap; the voice with a silent clip under it; the voice with the phone choosing the sound kind; the chime then the voice). Under them, what the phone reported for each: started, ended, and the sound session at that moment. The old dim line moved to the top of that readout.
- Nothing in a session changed. Button 4's silent clip exists only in this box (audio.js still forbids a keeper in sessions, v211).
- Next, by result: if a button is heard on silent, that way of speaking gets staged for sessions. If none is, the voice cannot be made to play on silent from a web page on iOS 27, and the choices are recorded voice clips (the lane the chime uses) or a line telling the learner to turn the ringer on. That is Tom's call, not built.

## v658 (2026-11-26) — the paused sheet comes before the launch (learn-resume, staged); STAGED "silent-sound", a try at the voice on a silenced iPhone after iOS 27
- TOM'S RECORDING (8s, read as 33 frames): the row's gold launch played (1.5 to 1.75s), the Learn list came back with the sheet on it (2.0s), and after Continue the session opened with no launch at all (4.25s).
- NOW (still staged, learn-resume): a Learn row with a pause from today opens the sheet at once, no launch. The launch plays from the button picked (Continue or Start over), the way the Practice sheet's options launch; a second tap on the button does nothing. A row with no pause launches as before. `pausedDue(lesson)` is the one test, used by the row and by startLesson.
- TOM'S SECOND REPORT: since iOS 27 the app is silent unless the ringer is on. Not measured on a device. What is known: audio.js has not changed since 11/4 (v589); it speaks with the phone's speech engine and has asked for the "playback" sound lane at load since v208; Tom's 11/24 screenshot shows the silent bell on during a session he was playing by ear. So the app did not change; the phone or the fresh re-add did. Nothing found online names an iOS 27 change.
- STAGED silent-sound (a try, not a known fix): the app asks for the playback lane again inside every tap. Test Lab shows a "Sound session" line: what the phone says now, what it answered at load, and what it answered in a tap. Tom plays with the switch on silent and reports sound or no sound, with that line.
- Checked in the pane (animation frames stubbed so the launch could run): row tap gives the sheet and no cover; Continue gives one cover, then the same screen it paused on; Start over gives one cover, then screen one; a row without a pause and the switch-off path launch as live. The pane has no sound session, so the readout says so; the sound change itself is untested until Tom's phone.

## v657 (2026-11-26) — iOS 27 top bar: both test pages came back, and the answer is no (docs and the test pages' wording only)
- THE ICON IS CONFIRMED FIXED on Tom's phone (remove and re-add, v656).
- BOTH TEST PAGES printed YES and BOTH PICTURES SHOW NO. The pages judged by the top inset (59), which was the wrong test. Measured from the two screenshots: the first colour under the strip is (209,130,42), which is the gold band's colour 60pt down from its own top, and the orange peak sits where it would if the band began at the screen's top edge. So the page IS laid out from the top of the screen (inset 59, as before iOS 27), and the phone paints an opaque flat strip (#05060d, the page's ground) over the top 59pt. Page height reads 793 on an 852 screen; fixed-bottom elements still sit at the true bottom (Home's tab bar measures 18pt up, its CSS says 17).
- CORRECTS v656: the app's top inset is not 0. The logo's position fits either reading; the test pages settle it.
- NEITHER LEAD WORKS: manifest display "fullscreen" (A) and no manifest (B) both get the same strip. Three other projects' fixes were read (hermes-webui 8365, vanyaOS 138, javis-os 1180): all gave up edge to edge and took an opaque bar. No page-side way to show art behind the clock on iOS 27 is known. WebKit bug 325807 is the one cited to wait for (unverified).
- NOTHING CHANGED IN THE APP. The test pages now say "Look behind the clock" instead of a verdict.

## v656 (2026-11-26) — iOS 27: the Home Screen icon as a PNG (live, cannot be staged); the top bar measured, two test pages for Tom's phone
- TOM'S REPORT: after iOS 27 the header was "broken", and a fresh Add to Home Screen gave a letter T for the icon.
- THE ICON: the app had no apple-touch-icon, only the manifest's SVG (which iOS 26 accepted on 10/20). Added apple-touch-icon.png (180), icon-192.png, icon-512.png: the settled v469 icon rendered from icon.svg with both rounded rects made square (opaque; iOS cuts its own corners), a link tag in index.html, and the two PNGs ahead of the SVG in the manifest. A head tag is read when the icon is added, so this cannot ride a staged switch; it shipped live. NOT YET CONFIRMED on iOS 27: Tom removes and re-adds.
- THE TOP BAR, MEASURED from Tom's screenshot against his 11/24 one: on 11/24 the art ran to the top edge behind the clock. Now the top 59pt is one flat colour (#05070d, the dark ground; zero variation, hard edge), the page starts under it, and the logo sits 18pt below the strip, which is the topbar's 14px padding with a top inset of 0. So iOS 27 no longer draws this Home Screen app under the status bar; nothing is overlapped or cut off. A 4pt strip of the same colour sits at the very bottom. Other developers report the same on iOS 26.1 and 27 (WebKit bugs 301994, 317153 cited; unverified). No page-side fix is proven.
- TWO TEST PAGES (dev/bartest-a.html: manifest display "fullscreen"; dev/bartest-b.html: no manifest, Apple tags only): each says YES or NO on screen and prints the insets. Tom adds each to the Home Screen and reports. Nothing in the app changes until one says YES.

## v655 (2026-11-26) — Tom's three play notes on v654: STAGED "learn-resume"; never stuck on a price (inside "prices-hour"); the euros question answered
- STAGED learn-resume: a paused session opened from its row (Learn, or anywhere a session starts) asks first: "You paused this one. N of M done. Continue where you left off, or start it over." Continue / Start over; a tap outside closes it and changes nothing. Start over drops the paused copy. Live today (and with the switch off): the row starts the session over without a word and the paused copy stays on Home's tile. The pause still ends with the day (11/4); a pause from an earlier day is dropped and the session starts fresh. Copy is Code's draft (ledger).
- NEVER STUCK (inside prices-hour, staged): on the price and hour screens, three wrong taps on one spot and the app fills that spot in, dim, after a short beat (600ms; taps wait). The count starts again on the next spot. If it was the last spot the rep finishes. The rep was already a miss from the first wrong tap, so the record does not change. Chapter 1's Numbers are untouched (live).
- THE EUROS QUESTION (Tom): intentional. Chat's ruling: "euros" may be heard after a whole price, never after con, never needed for the entry. Code's recipe says it once per price session (one joined number in Part 1, the twenty in Part 2). To the ledger: is once enough, and should "tres euros con cincuenta" (the form chat's own sources print) ever be heard.
- Checked in the pane at phone size: three wrong taps fill the spot (first spot, last spot); taps during the beat are ignored; Continue resumes on the same screen with the same prices; Start over starts at screen one; another session is not asked; yesterday's pause is dropped; switch off behaves as live.

## v654 (2026-11-25) — STAGED "prices-hour": numbers in chapter 2 (chat's rulings-1123c; Tom's two picks: a key like the others, the readout starts empty)
- THREE SESSIONS, staged, seated among the places: Prices you'll hear · Part 1 (before Street sentences; 17 screens), Prices you'll hear · Part 2 and The hour (before Shop sentences; 18 and 12). The plan's goal is 28 with the switch on (25 live).
- ONE REP SHAPE (new screen, `num_entry`): a price or a time is said once and tapped in on the same pad. The corner key sits in the pad's empty bottom-left corner: a comma in the price sessions, a colon in The hour. A wrong tap does not go in; the last right tap finishes it; the words and the number show together. The readout starts empty (a dim euro sign on a price, nothing on a time). Sound off: the words flash once in one spot, Show it again is a supported rep.
- The set cards are the pack's: the eight tens with two worked examples and "Y joins a number. Con starts the cents."; eleven to fifteen; the twelve hours with y media and "Doors print 17:00. People say a las cinco." The hour opens with a six-pair board (the printed time against the said one), which records nothing.
- New words: treinta, cuarenta, sesenta, setenta, ochenta, noventa, once, doce, trece, catorce, quince (marked `price`, so chapter 1's Numbers never draw them). Heard only, never on a card and never recorded: dieciséis to diecinueve, veintidós to veintinueve, ciento. How numbers join is pack data (flow.numberSpeech). A price never ends in one euro.
- The two Good to knows (con dropped; ciento) show once each, under the answer of the first rep that carries them. On a short phone the keypad steps aside for the note.
- Shop sentences: the ¿A qué hora ___? card (pair: How much is ___?) and two lines (cierra; abre la farmacia), twelve sentences. Paying: the two total lines speak real prices. Numbers · 2's line is "Three numbers in a row, at the speed they are said."; its old first sentence opens Prices · Part 1.
- CHECKED: staging off, every profile's deck is identical to v653. Staging on: only the ruled differences. Each session composed three times and read line by line against chat's rules; each played start to finish in the pane at phone size; a second play skips the set card; no stray records. Shop and Paying still play every line on a first play.
- CODE'S, in the ledger for chat: the order and count of reps in each session, three small labels (Tap a time to hear it · The hour · Match each time to how it is said), y media as untracked, and what was left out (bills, the which-one situations).
- NEXT: Tom plays the three sessions with staging on.

## v653 (2026-11-24) — SHIPPED trip batch 5, the end of the meal (Tom: "third falta line is good. So's the traigo sentence, good to ship batch 5")
- LIVE for everyone: postre (Table words · Part 2, its line now "from the plate to the dessert"); in Table sentences · Part 2 the third Falta line (una copa de vino), the Ya he terminado card and its line (the dessert-menu question heard on the first play); the dessert line for gluten and lactose learners; the waiter's side on the Queremos and ¿Me puede traer? cards. A lactose-only learner's two own lines sit inside Table sentences (a row needs three).
- HOW: `trip-table-end` out of STAGED and TRIP_BATCHES (the Test Lab's batch list is empty); six item marks removed, the two note swaps and the Table words line folded into their lines.
- Checked: 23 profiles. Staging on, before and after: identical. Staging off: gains exactly batch 5 (twenty differences, all listed above), nothing else.
- STILL STAGED, not named by Tom: `card-pair`, `three-to-a-tag` (with the ¿Lleva? cap), `reply-stays`; lab-only `mic-check`, `learn-reset-swipe`.
- NEXT: Tom's two picks on the corner-key mock, then the numbers build (rulings-1123c); Tom names the other switches.

## v652 (2026-11-24) — STAGED `reply-stays`: a reply no longer speaks over the next screen; the Test Lab plays an ask as an ask
- Tom, playing batch 5: "The autoplay sound for ya he terminado card said ya he terminado then said tinto o blanco too", and a build exercise for ¿Me puede traer ___? that "looks like an old version".
- MEASURED (speak() logged in the pane, staging off = live): in They answer, your line is spoken with an end handler that speaks the reply 700ms later. The handler also fires when the line is CUT. Move on before your line finishes and the next screen's autoplay cuts it: at 855ms the card says "Ya he terminado", at 1557ms "¿Tinto o blanco?" is queued behind it. LIVE since exchange-voices shipped (v607), for every learner who answers before their own line ends (easy on a line's third reply, known by elimination).
- FIX, STAGED `reply-stays` (lesson.js, the hear closure): the reply speaks only if its beat is still on screen and only for the latest tap. Checked with the switch on: move on early = the card alone speaks; stay = line, then reply at 3.1s, as before. Switch off = unchanged.
- THE BUILD: Test Lab only, never in a session. The batch preview sent every non-sentence item through the word rung, and an ask (first one ever in a batch, via the v650 note swap) fell to that rung's fallback form, which shows the slot as a tile. The preview now plays an ask in the asks' own shape (`_askBuild`, its sentence) when the ask is new, and the card alone when only its note changed.
- NEXT: Tom plays batch 5; ships what he names.

## v651 (2026-11-24) — Falta stays (Tom) and gains a third line, STAGED; the register is re-scoped to sentence structures
- Chat: docs/rulings-1124b-register.md (the ¿Lleva? cap for mixed learners waved through; the register graded) and docs/rulings-1124c-falta.md, which replaces 1124b's section 2 on Tom's two rulings. The framework file is committed as resent: NEW SENTENCE STRUCTURES, seven rows.
- Tom: "being able to clarify something is missing from an order is important vs ordering a new one... The intention of the rule was more so for sentence structure. Not specific verbs/adjectives."
- BUILT under `trip-table-end`: "Perdón, falta una copa de vino." (frame falta, Part 2, after the knife line). The falta tag holds three; Table sentences · Part 2 holds twelve sentences and three cards. Nothing cut. The ¿Lleva? cap stays as built.
- Checked: 23 profiles, staging off identical to v650; staging on adds the one line. Composer: every Part 2 line plays on a first play.
- NEXT: Tom plays batch 5 (the new Falta line and the ¿Me puede traer? note are his to keep or cut) and names what ships; the corner-key picks; numbers build.

## v650 (2026-11-24) — chat's 11/24 rulings BUILT STAGED: a card for Ya he terminado, two tying sentences, a row needs three, ¿Lleva? capped; the one-off forms register
- Chat: docs/rulings-1124-forms.md; the framework file resent with ONE-OFF FORMS (a register, not a debt, on Tom's clarification) and committed as sent, then extended.
- BUILT under `trip-table-end`: (a) the Ya he terminado card (frame `terminado`, pair "I'm ready to order") leading its one line; the line's note moved to the card. (b) Queremos card note gains the waiter's side (¿Quiere? / ¿Quieren?), as a staged swap on a live card. (c) ¿Me puede traer? card note gains traigo, as a staged swap; the asks mapping in engine.js now reads `swap.note` (it read no swaps before).
- BUILT: `dietPart.min` 2 to 3 for the Table (no live learner has exactly two own lines, so nothing changes with staging off; with batch 5 on, the lactose learner's two lines stay woven: the carta line in Part 1, the dessert line in Part 2 right after the done line).
- BUILT under `three-to-a-tag`: the ¿Lleva ___? template takes `cap: { staged, n: 3 }`; engine.js fills the first three allergies only.
- Checked: 23 profiles, staging off identical to v649; staging on shows only the ruled differences. Composer: every line plays on a first play in the four changed sessions, the dessert-menu reply is heard. Pair audit: 96 written, 48 fallback, none missing. The card seen in the pane at phone size.
- OPEN, with chat (ledger): mixed learners still pass three under `lleva` (a celiac vegetarian with two allergies holds four; the cap covers allergies only, as written). The register's fifteen added rows need chat's "why".
- NEXT: Tom plays batch 5 and names what ships; the corner-key picks; numbers build.

## v649 (2026-11-24) — `note-spanish` REMOVED on Tom's word; three batch 5 questions answered and sent to chat
- Tom: "let's remove the italics from the Spanish in the good to knows, I don't think we need it after all."
- REMOVED, not switched off: the STAGED entry, `noteHtml()` (ui.js), `.note-es` (styles.css), the four call sites (lesson.js x3, screen-learn.js), and the [[ ]] marks on the postre note. Those four files are byte-identical to before v647. Kept: "complete answer" on the postre note (staged with batch 5). The constitution's amendment is withdrawn; design/note-spanish-options.html stays as the record.
- Checked: all 23 profiles, staging off identical to v648 live; staging on differs by the postre note's marks only.
- Tom's three questions on batch 5 (a card for Ya he terminado; quieren; le traigo; do later chapters build on these forms): measured and answered in chat, asks in docs/chat-ledger.md. Finding: Ya he terminado is the only said line in chapters 1-2 with no frame and no card, while every other fixed line that brings new words has a card (¿Me cobra?, ¿Pago aquí?, Está bien así., Falta un vaso). Nothing built on it: a card is chat's to rule.
- NEXT: chat on the card and on a forms-owed list; Tom plays batch 5; the corner-key picks; numbers build.

## v648 (2026-11-23) — `note-spanish` is now italic in the note's grey (Tom's pick, mock B), still STAGED, postre card only
- Tom: "if we use italics here in addition to stories its fine, im thinking B."
- `.note-es { font-style: italic }` and nothing else: the note's colour and weight are inherited. The constitution's NARRATIVE IS ITALIC law carries Tom's amendment; decisions.md has the line.
- OPEN: fonts.css has no italic Inter, so the browser slants the regular face and the gap after a phrase is tight ("gracias is"). A true italic needs a font file brought into fonts/ (asked of Tom; nothing downloaded).
- Checked in the pane on the postre card at phone width: both phrases italic, same grey (rgb 167 164 148) and weight 400 as the sentence around them.
- Next on Tom's word: the font file; then the other thirty-one notes marked, staged under the same switch.

## 2026-11-23 — MOCK for Tom: six treatments for the Spanish inside a Good to know (design/note-spanish-options.html), no app change
- Tom on v647's postre card: "the bold white is speaking too loudly"; asked for options, naming italic in the regular grey and single quotation marks.
- Six, each on three real notes (the postre card, one Spanish word, several phrases), in the live label and note classes: A bold and bright (v647) · B italic, same grey · C single quotation marks · D same grey at weight 600 (Code's pick) · E the text colour at normal weight · F a 40% mix at weight 500.
- TO KNOW on B: the constitution keeps italic for narrative and Spanish upright (2026-08-31), and fonts.css carries no italic Inter, so the mock shows the browser's slant. Both said on the mock.
- The app still shows A on the postre card (staged) until Tom picks. Both mocks now load fonts.css so they render in the app's own faces.

## v647 (2026-11-23) — STAGED `note-spanish`: the Spanish inside a Good to know stands out (Tom, reading the postre card)
- Tom: should "No, gracias" carry quotation marks in the postre note, should "full answer" be "complete answer", and are the notes consistent?
- MEASURED FIRST (scratch notes.js, chapters 1 and 2, four profiles): 49 notes, 32 with Spanish, 31 of those bare; the one pair of quotation marks is around English ("how was it"). The rule today is no quotes. The postre note blurs because its phrase holds a comma.
- Tom chose a style over quotes, to try inside batch 5. BUILT: a note marks its Spanish with [[double brackets]]; `noteHtml()` (ui.js) renders them as `.note-es` (the full text colour, weight 600, upright) while `note-spanish` is on and drops the marks while it is off. Called at the three places a note shows: the intro card, the answer's Good to know, and Learn's cards sheet.
- THE POSTRE NOTE (staged with batch 5): "You will hear this more than you say it. [[No, gracias]] is a complete answer. The dessert menu is [[la carta de postres]]." "Complete" for "full" is Tom's; with chat.
- Only the postre note is marked. If Tom keeps it, the other thirty-one are marked next (a content pass, staged under the same switch).
- Checked in the pane at phone width on the postre card: both phrases render bold in the label's colour; with staging off the same note reads plain with no brackets. Decks: staging off identical to v646; staging on, the one note.

## 2026-11-23 — MOCK for Tom: the corner key (design/numbers-corner-key.html), no app change
- Chat's rulings-1123c C and D: one separator key in the pad's empty bottom-left corner, a comma for prices and a colon for the hour. The mock uses the live styles.css keys and readout; both pads take taps (12,50 and 8:30).
- The corner is free on every number screen today (digits, word keys, runs with delete).
- TWO CHOICES FOR TOM: (A) the key like the others (Code's pick) or in gold; (B) the readout empty with the euro sign (Code's pick) or the dashes the number screens show today. Code's reason on B: dashes show the answer's shape, and on a price that gives away the comma, which is the thing listened for (y against con). With chat (ledger).
- Checked in the pane at phone width: both pads complete, a wrong tap does not enter, no sideways scroll.
- Next: Tom picks; then the staged numbers build (three sessions, the Shop's ¿A qué hora? card and two lines, Paying's two reply sets, four session lines).

## v646 (2026-11-23) — STAGED: trip batch 5, the end of the meal (`trip-table-end`); chat's v644 answers (`three-to-a-tag`, `card-pair`); the numbers ruling filed
- Chat (2026-11-23): trip batch 5 ruled and written (docs/rulings-1123b-table-end.md): postre (word), "Ya he terminado, gracias." (one line, owed dessert-menu reply), two dietary dessert lines in Your table lines; Part 2 words at six to nine, Part 2 sentences at eleven.
- Chat (2026-11-23): numbers in chapter 2 ruled (docs/rulings-1123c-numbers.md): three sessions (Prices · Part 1 and · Part 2, The hour), the comma / colon key, the number sets and confusable pairs, ¿A qué hora ___? in the Shop (card, two lines), two Paying reply sets rewritten, four session lines. The kitchen line is out (Tom did not meet a closed kitchen). Next: Code mocks the corner key for Tom, then builds staged.
- Chat (2026-11-23): v644 answered (docs/rulings-1123d-v644.md): dietary lines get their own composer tags at the Counter and in Your table lines; one Help line cut; eight pairs passed; four fallback pairs written.
- BATCH 5 (curriculum.js, `staged: "trip-table-end"`): postre in Table words (part 2, `wrong: "the check"`); `parts.line2` carries Part 2's new line while the switch is on (engine.js); Ya he terminado, gracias. after the falta lines, no frame (the composer keys it by its own words), `owe` the dessert-menu question; the two dessert lines after ¿Tiene pan sin gluten? so they close the row, `ctag: "postre"`. TRIP_BATCHES: "5 · The end of the meal".
- CTAG (new, engine.js + lesson.js): a composer-only tag. The composer groups by `ctag || frame || the line's words`; everything else (review, the which-one bank, the row's order) still reads `frame`. Live lines take it through `swap: { staged: "three-to-a-tag", ctag }`: the Counter's five dietary ¿Tiene? lines ("tiene gluten", "tiene lactosa", "tiene vegetariano") and ¿Hay contaminación cruzada? ("freidora"). Necesito un hospital, por favor. carries `until: "three-to-a-tag"`.
- PAIRS (ride card-pair): mesa / the bar, todo recto / to the left, el metro / the bus, la llave / the door. 95 written, 48 on the fallback.
- Checked in node (the app's own code, 23 deck profiles, 31 audit profiles): staging off identical to v645; staging on, fifteen distinct differences, all the ruled ones; the dessert lines close the row in every profile; a first play of the Counter, Table · Part 2, Your table lines, Table words · Part 2, and Help reaches every line for four profiles; the owed reply is heard. Not looked at on a screen.
- WITH CHAT (ledger): the Counter grows about five beats per dietary answer (31 / 36 / 43); a lactose learner's row of two is four beats; Table words · Part 2 reaches eleven for a many-answer learner; `lleva` passes three at four or more allergies; the Counter holds 18 lines for a learner with every answer.
- Next: Tom plays batch 5 and ships it, three-to-a-tag, and card-pair on his word. Numbers: the corner-key mock, then the staged build. Seating read against the live order (Counter, Table 1, Table 2, Street, Shop, Help, Paying): chat's three constraints hold.

## v645 (2026-11-23) — SHIPPED on Tom's word: trip batch 4, asking for another, and the Table in two (`trip-table-another`)
- Tom, after playing v644 with staging on: "Batch 4 looks great to me!"
- LIVE: Table words in two by sense (vaso, botella, tenedor, cuchillo in Part 2); Table sentences in two along the meal (the otro card and three lines, the menu again, the Falta un vaso card and two lines, the wine list); the plan's goal counted from the deck; "· N new" on a done row and unmet lines first; the five reply changes of 11/23 (Vale, ya le traigo otro; four bare Vales varied).
- Collapsed: fifteen `staged` marks, both `parts.staged`, two reply swaps. The code-side isStaged("trip-table-another") reads stay and read true.
- Checked: staging off at v645 is byte-identical to staging on at v644 over all 23 profiles; staging on unchanged.
- STILL STAGED: `card-pair` (Tom named batch 4, not the card fix; it also gains four pairs from chat's 1123d before he has seen them).

## v644 (2026-11-23) — chat's card-pair ruling applied (docs/rulings-1123-card-pairs.md), still STAGED `card-pair` and `trip-table-another`
- Chat (2026-11-23): the card pairs reviewed: the rule, eighteen of Code's nineteen passed, forty-eight neighbour picks written; "Vale, uno limpio" replaced; four bare Vales varied; the carta otra vez line retagged; the three-per-tag rule with an audit asked of Code.
- THE PACK (curriculum.js): forty-eight `wrong` values written as chat's table B2; ¿Lleva carne? takes "Do you have meat?" and the gluten and allergy ¿Lleva ___? cards take "Do you have ___?" with their own word (the allergy card's `wrong` is a template, filled like its English).
- REPLIES: otro tenedor "Vale, ya le traigo otro"; otra botella "Vale, enseguida"; falta un cuchillo "Vale, perdón" (staged lines, edited in place). ¿Hay pan para la mesa? "Vale, ya lo traigo" and Queremos agua sin gas "Vale, perfecto" are LIVE lines, so each rides `swap: { staged: "trip-table-another", replies }` until Tom ships.
- D1: ¿Me puede traer la carta otra vez? is back under frame "me puede traer". Part 2 holds three under otro and three under the ask.
- D2 AUDIT (scratch audit644.js, twenty Spain profiles): tags over three today: Help `necesito` 4; Counter `tiene` 4 with one gluten or lactose answer, up to 7 with three answers; Your table lines `hay` 4 with three answers. With chat (ledger).
- FOUND IN THE AUDIT, CODE'S: a dietary word's neighbour depends on the profile (dairy alone fell to "knife"; cuchillo fell to "gluten-free" for a celiac). Eight written: cuchillo / fork (the pick chat passed, pinned), frutos secos / dried fruit, lácteos / egg, cacahuetes / almonds, huevo / dairy, soja / peanuts, carne / fish, vegetariano / vegan. DRAFTS, with chat.
- Checked: 142 distinct cards over twenty profiles, 90 written, 52 on the fallback, none varies by profile, none equals the right answer. Decks: staging off identical to v643 on all 23 profiles; staging on, exactly six differences (five replies, one tag).
- docs: card-pairs-changes-review-2026-11-23.md (Was/Now for Tom); intro-card-pairs-review-2026-11-23.md regenerated; constitution (a card's second option; three to a tag); decisions.
- Next: Tom plays and ships batch 4 and the card fix; the batch 5 handoff and the numbers brief go to chat (chat has not received them).

## v643 (2026-11-23) — intro cards: one fixed, related second option, STAGED `card-pair` (Tom, playing batch 4)
- Tom: "for the intro cards the other option [should be] somewhat related. Also not sure why it's dynamic. We should just have one similar option to the correct answer. Like another vs Wednesday... it takes you out of the experience."
- MEASURED FIRST (the pane, 118 cards): the wrong option was sampled at random on every showing from same-shape English. 102 cards drew from their own session; 16 had no same-shape sibling and drew from the whole course (otro, Queremos, Para compartir, esto, Falta un vaso, Buenas noches, Dígame, cortado...). It could also all but repeat the right answer ("Will you charge me, please?" beside "Will you charge me?").
- BUILT under `card-pair` (`_pairedDistractor`, `_homeLesson` in lesson.js): one option per card, the same every time: the pack's own `wrong` where written; else the nearest item of its own session of the same kind and shape (after, before, two after...), never a near-twin of the right answer; else the old pick. A Test Lab batch uses the card's own session, so the preview shows what the session shows.
- THE PACK: nineteen cards carry `wrong`, CODE'S DRAFTS for chat (the sixteen with no relative, ¿Lleva carne?, and Caballeros / Señoras against each other). The engine carries `wrong` onto sentence-session cards.
- Checked in the pane over five dietary profiles (131 cards): every card has exactly one option, the same in the lab preview, none equal to the right answer, none left without a relative. With the switch off the live behaviour is untouched (122 of 133 cards still vary). Decks identical to v642 with staging off and on.
- docs/intro-card-pairs-review-2026-11-23.md: every pair, the nineteen drafts first, then the neighbours worth a second look.
- ALSO FROM TOM'S PLAY, to chat (ledger): "Vale, uno limpio / Okay, a clean one" wants checking; bare "Vale" is now six replies and wants more variety.
- Next: Tom plays with staging on; chat passes or rewrites the drafts; ship `card-pair` and `trip-table-another` on his word.

## v642 (2026-11-23) — Test Lab: the batch preview's session label hangs under the progress bar
- Tom's screenshot: "FROM TABLE WORDS · PART 2" sat on top of the exercise's first line ("BUILD THE SENTENCE"). Cause: the label was in the flow above the exercise, but an anchored exercise's first line is placed from the screen (16dvh), not from what is above it, so on a phone the two met. It did not show in the pane at desktop height.
- Fix: the label is out of the flow, centred under the progress bar, placed from the bar's own box (13px under it), 10px type, taps pass through it. Its CSS selector has to outrank the field rule `.runner > *:not(.facet-bg) { position: relative }`, which had silently kept a first attempt in the flow.
- Checked at phone size (375x812) on all 38 beats of batch 4 (present, build, hear-the-reply): no overlap with any exercise text, the ring, the close button, the test arrows, or the Stronger whisper; at least 17px clear above the exercise's first line.
- Lab runs only; nothing a learner sees changed. `trip-table-another` is still staged.

## v641 (2026-11-21) — rulings-1120e received: the plan counted from the deck, "N new" on a done row (both ride `trip-table-another`); the otro lines get their own composer tag
- 2026-11-20 — Chat: the chapter test ruled (docs/rulings-1120e-chapters.md): chapter 2 is need, batch 5 splits on it, places stay chapter 2, plan goal derived from the deck, "· 1 new" on done rows, v640's three flags passed. Proposed and with Tom: scenes become composed visits inside review (roles, no cast); chapter 3 answering what you are asked, chapter 4 making it yours. Next: Tom plays and ships batch 4; batch 5's handoff can be written; the chapter 3 brief waits on Tom's answer to Part B.
- The file reached Code on 11/21, after the framework that replaces its Part B and amends Part A (the hotel desk). Part A built:
- THE PLAN'S GOAL IS THE DECK (A3): `planSessions()` counts the chapter 1 and 2 sessions the learner is served; Learn's FOR THE TRIP line and the intake's pace read it. PLAN_SESSIONS (23) remains only as the value while the switch is off or no deck exists. With the switch on: 25 sessions, six weeks reads "five sessions a week" (was four), four weeks "seven" (was six).
- "N NEW" ON A DONE ROW (A3): `lessonNewCount(l)`: a played, not-Known session with sentences or words the learner has never been shown says "· N new" after its count, in the row's gold. Tapping replays it with those lines' beats first (`_newFirst`).
- FOUND WHILE TESTING, and fixed under the switch: **a place session plays at most three sentences of one composer tag per play.** (a) The four otro lines sat under the ask's own tag with the plate and check lines, six in all, so three went unplayed each play and the otro card could lead the plate line. They now carry a composer-only tag "otro" (as pago and falta do): the card leads an otro line every time (40 of 40 compositions), one of the four waits. (b) A play now takes a tag's UNMET sentences first, so the line that waited, or arrived since, is in the next play (40 of 40). The row's "1 new" is what tells the learner it is there.
- CONSEQUENCE TO KNOW: the mark is true for any done row with an unshown line, not only lines a batch added. Help sentences has four lines under one tag, so one has always waited after a first play; at ship its row will say "1 new" for learners in that state.
- A1: the 9/25 blurbs for chapters 3 and 4 are blanked in the pack (not shown anyway while the old chapters are off the deck). A2: the three v640 flags passed; nothing to change.
- The constitution's pointer under THE FOUR CHAPTERS now cites the file; the scenes' cast is in the graveyard, the scene craft laws stand.
- Checked: every session of 23 profiles against v640: staging off identical; staging on differs only in Table sentences · Part 2 (the tag). In the pane: rows read "12 phrases · 1 new"; a Known row shows no mark.
- Next: Tom plays batch 4 (now with the plan at 25 and the mark) and ships; chat answers the batch 5 handoff and the numbers brief.

## 2026-11-21 — the chapter framework filed (docs/chapter-framework-1121.md); the batch 5 handoff and the numbers brief written
- 2026-11-21 — Chat: the chapter framework settled with Tom (docs/chapter-framework-1121.md): four chapters with one unit and one test each, scenes as review, chapter 2's remaining work as a nine-row list with Numbers moved to third. Open with Tom: the two repair lines for chapter 2; which chapter 4 tasks he actually met. Next: Tom ships batch 4; Code writes the batch 5 handoff and a numbers brief (what the keypad and the thirteen cover today).
- FILED: the framework in docs; its five decisions in decisions.md; its law in the constitution (THE FOUR CHAPTERS, with the tests in order). No code changed; the build is still v640.
- **NOT RECEIVED at the time (it arrived later on 11/21, see v641): tripfluent-rulings-1120e-chapters.md.** The framework replaces that file's Part B and amends one line of its Part A, and it cites two 11/20 rulings Code has not seen: scenes as composed visits with no cast, and the plan's goal "derived from the deck". Neither is built or merged. The constitution's older scenes sections (THE FIRST BUILD: THE SCENES; TWO TRACKS) are left standing with a pointer, not retired, until that file arrives. It may also answer the batch 4 asks still open in the ledger (the Table words lines, the 25 sessions, the done row with an unmet line).
- The tracker re-cut to the framework: batch 5 is chapter 2's part only; Numbers is its own row, third; the ride pick-up line joins the Street batch; sin azúcar and sin leche leave the small-words batch; notes 9 and 24 and the colourful half of 15 go to chapter 3.
- WRITTEN for chat: docs/chat-handoff-2026-11-21-table-end.md (batch 5, six asks; the hinge is how a waiter's question is met when every place session runs learner-asks-first) and docs/chat-brief-2026-11-21-numbers.md (the thirteen, the two sessions' shapes, what the keypad cannot enter, every number heard or said in chapter 2 today, five asks).
- Chapters 3 and 4's shipped blurbs ("The café, the taxi, the hotel desk..."; "Longer exchanges, and the scenes...") now disagree with the framework. They are not shown (the old chapters are off the deck); left until chat names the chapters.
- Next: Tom plays and ships batch 4; chat answers the two documents; Tom sends 1120e.

## v640 (2026-11-20) — trip batch 4, asking for another and the Table in two, STAGED `trip-table-another` (docs/rulings-1120d-table-another.md)
- 2026-11-20 — Chat: trip batch 4 ruled and written (docs/rulings-1120d-table-another.md): the otro card, four Table words and the words split, seven sentences including the two falta lines (Tom's reading of note 10), the Table's split with every line assigned, lines and examples for both parts, done-state for existing learners. Next: Code stages `trip-table-another`; Tom plays; then batch 5 (the end of the meal).
- BUILT as written (the final file, falta in): Table words gains vaso (with its note), botella, tenedor, cuchillo; the otro card and four lines; the Falta un vaso card and two lines; ¿Tiene carta de vinos?.
- TWO SPLITS, both by a mark on the line (`part: 2`) and a session-level `parts`, read only while the switch is on:
  - words (`_splitKit`): Table words · Part 1 (six, id `w-table` kept) and Part 2 (five, then the learner's dietary words; id `w-table-2`).
  - sentences (`partSplit`, after `dietSplit`): Table sentences · Part 1 (twelve, cards Para mí, Para compartir, Queremos; id `sent-table` kept) and Part 2 (ten, cards otro and Falta un vaso; id `sent-table-p2`, since `sent-table-2` is Your table lines). Order on Learn: Part 1, Part 2, Your table lines.
- DONE-STATE as ruled: Part 1 of each keeps the id, so a learner who finished the Table keeps it done; Part 2 of each is new, old lines keeping their records. Checked in the pane.
- CODE'S OWN, flagged to chat: the two lines for the Table words parts (chat named the senses, wrote no lines); vaso glossed "glass (for water)"; the otro card carries the ask's frame tag and sits before the plate line so it leads an otro line.
- SIDE EFFECTS, flagged: the deck is 25 sessions (26 with an own row) and PLAN_SESSIONS is still 23; ¿Tiene carta de vinos? lands in a Part 1 that shows done, with no mark on the row; a learner who had the old over-ten words split (ids w-table-1 and w-table-2) is a rare unhandled case.
- Checked: every session of 23 profiles against v639: staging off identical; staging on differs only in the Table's word and sentence sessions. Lactose's woven line is Part 1's thirteenth. In the pane: the batch button plays 38 beats labelled by session; Part 2 opens on its two cards, then an otro line.
- docs/table-another-changes-review-2026-11-20.md: the Was/Now page for Tom.
- ALSO OPEN (Tom, 11/20): what chapters 3 and 4 are for, so the trip batches do not leak into them. Logged for chat with Code's read (ledger).
- Next: Tom plays "4 · Asking for another"; ship; then batch 5 (the end of the meal), which the chapter question touches (declining dessert).

## 2026-11-20 (later) — handoff to chat: trip batch 4, asking for another, and the Table's split (docs/chat-handoff-2026-11-20-table-another.md)
- Six asks from Tom's notes 2, 3, 10, 19, 20 on the rulings already standing (sixteen, the split along the meal, vale before Ahora mismo). Engine work it will need: a sentence session split by a mark on its lines. Nothing built.
- Next: chat's reply (and Tom's word on note 10); build STAGED `trip-table-another`; Tom plays it.

## v639 (2026-11-20) — SHIPPED on Tom's word: `trip-table-order` (trip batch 3, ordering for the table); the batch preview names each line's session
- Tom, after playing v638: "I like the batch lets ship it".
- config.js: `trip-table-order` leaves STAGED (SHIPPED line); TRIP_BATCHES is empty until batch 4 is built. Still staged: `mic-check`, `learn-reset-swipe` (lab-only).
- curriculum.js collapsed: seven `staged` marks dropped; the Table's line and examples are the new ones; `dietPart: { min: 2, title: "Your table lines", line }`; the three vale reply swaps (bread, menu, Help's police line) are those lines' replies; the three `until` seats left (Quiero agua sin gas para la mesa, Quiero una tapa para dos, Necesito un taxi). "Sí, ahora" and "Vale, ahora" are nowhere in the pack.
- engine.js: the dietary row's name and number are read straight from the pack (`dietPart.title`, `dietPart.min`); the staged `named` form is gone. `lineSwap` may still carry `examples` for a later batch.
- THE BATCH PREVIEW NAMES THE SESSION (Tom 11/20: the police line came up in the Table's batch): each beat of a Test Lab batch shows "From <session>" under the progress bar (lesson.js `labFrom`, styles.css `.lab-from`). Lab runs only. Checked in the pane on batch 3 before the collapse: "From Table sentences", "From Help sentences".
- CHECKED: every session of 23 profiles: with staging off the deck now equals what Tom played with staging on at v638; with staging on, unchanged.
- LIVE NOW for everyone on Spain: Table sentences at fifteen with three cards (Para mí, Para compartir, Queremos); Your table lines for a learner with two or more Table lines of their own (was Table sentences · Part 2, at four or more); vale replies on the bread, menu, and police lines.
- Next: the handoff for trip batch 4, Table: asking for another, which carries the Table's split along the meal.

## v638 (2026-11-20) — batch 3 before it ships: chat's three answers applied (docs/rulings-1120c-batch3-before-ship.md), under `trip-table-order`
- 2026-11-20 — Chat: batch 3's three pre-ship asks answered (docs/rulings-1120c-batch3-before-ship.md): the row rule (two or more own Table lines), Sí, ahora replaced by vale forms on four lines, ¿De la casa? replaced by ¿Rioja o Ribera?. Next: Code applies; Tom plays and ships `trip-table-order`; then batch 4 (asking for another) with the Table's split.
- THE ROW RULE: two or more own Table lines earn "Your table lines" (the pack's `dietPart.named.min: 2`, read by the engine while the name's switch is on; four stands off the switch). Vegetarian: Table 15 and a three-line row with the ¿Lleva carne? card. Lactose: woven, 16. Everyone else as before.
- VALE FOR AHORA: staged reply swaps on three LIVE lines (¿Hay pan para la mesa? → Vale; ¿Me puede traer la carta, por favor? → Vale, un segundo; Help's Llame a la policía, por favor. → Vale, ya llamo), and the staged Queremos water line reads ¿Una o dos? · Vale · Marchando. They change for everyone at ship. stockReplies untouched; Ahora mismo untouched.
- THE WINE LINE: ¿Tinto o blanco? · ¿Rioja o Ribera? · Muy bien, with the note; ¿De la casa? gone.
- The price rule entered the constitution in chat's words. Paying at thirteen confirmed by chat.
- Checked: every session of 23 profiles against v637: staging off identical; staging on differs only in the Table session, the dietary row, and Help sentences.
- Next: Tom plays "3 · Ordering for the table" (it now also plays the bread, menu, and police lines) and ships; then batch 4.

## v637 (2026-11-20) — trip batch 3, ordering for the table, STAGED `trip-table-order` (docs/rulings-1120-table-ordering.md)
- 2026-11-20 — Chat: trip batch 3 ruled and written (docs/rulings-1120-table-ordering.md): the Para compartir card and two sentences, Queremos (card, two converted lines), ¿Puedo pedir?, the size rule (sixteen), the dietary row renamed "Your table lines", new line and examples. The Table's taxi line is cut. Next: Code stages `trip-table-order`; Tom plays; then batch 4 (asking for another) with the Table's split.
- BUILT as written (the final file: ¿Media o entera? kept on Tom's word, Croquetas no quedan out, the taxi line cut): the Para compartir card and its two sentences; the Queremos card and two lines, the Table's two Quiero lines carrying `until`; Perdón, ¿puedo pedir? under puedo; Necesito un taxi carrying `until`; the session's line and examples through `lineSwap` (which now carries `examples` too). Fifteen sentences, three cards.
- The Queremos agua line keeps its SHIPPED reply set (¿Una o dos? · Sí, ahora · Marchando), as the ruling says where the sets differ; chat's ¿Grande o pequeña? and ¿Fría o del tiempo? are not used.
- The two new cards carry the composer's frame tags (para compartir, queremos), as the pago card did, so each leads its sentences.
- THE DIETARY ROW'S NAME: the pack names it (`dietPart.named: { staged, title }`); under the switch the session keeps the title Table sentences and the learner's own row is Your table lines, after it. Its id (sent-table-2), line, and examples stand. tools/dietary-lines-review.js finds the row by id now, not by "Part 2".
- FLAG FOR CHAT BEFORE SHIP: the sixteen ceiling is broken for one learner. A vegetarian's three Table lines stay woven (under the four a row needs), so their Table is EIGHTEEN (sixteen today). Lactose is sixteen exactly; everyone else fifteen. Built as ruled, not worked around.
- Checked: every session of 23 profiles against v636: staging off identical (the live app is untouched); staging on differs only in the Table session and the dietary row's title. In the pane: the batch button plays the two cards and five sentences (22 beats), the Para compartir card shows its note, Learn's rows read Table sentences and Your table lines with the new line and examples.
- docs/table-ordering-changes-review-2026-11-20.md: the Was/Now page for Tom.
- Next: Tom plays "3 · Ordering for the table"; chat rules the vegetarian eighteen; ship; then batch 4 (asking for another) with the Table's split along the meal.

## 2026-11-20 (later) — handoff to chat: trip batch 3, ordering for the table (docs/chat-handoff-2026-11-20-table-ordering.md)
- Six asks on the ruled premise P2 (Para ___, with compartir; Queremos under Quiero; "Can I order from you?" under ¿Puedo?), plus the Table's size across the three Table batches and the Part 2 title the dietary row now holds. Nothing built.
- Next: chat's reply; build STAGED `trip-table-order`; Tom plays it.

## v636 (2026-11-20) — SHIPPED on Tom's word: `trip-paying` (trip batch 1, Paying)
- Tom, after playing v635: "its great lets ship it".
- config.js: `trip-paying` leaves STAGED (SHIPPED line); TRIP_BATCHES is empty until batch 3 is built (the Test Lab row hides itself). Still staged: `mic-check` and `learn-reset-swipe`, both lab-only.
- curriculum.js collapsed: five `staged` marks dropped; the session's line is the new one; the copy reply (¿Quiere copia?), its note, and its owed mark sit on the card sentence itself; the two menu-price lines (¿Cuánto cuesta la copa de vino?, ¿Cuánto cuesta la tapa?) are gone from Paying. A learner's history on those two phrases stays in their state, unused.
- engine.js: a sentence's owed reply is read from the item (`d.owe`) as well as from a staged swap.
- CHECKED: every session of 23 profiles: with staging off the deck now equals what Tom played with staging on at v635; with staging on, unchanged. In the pane with staging off: Paying's thirteen sentences in order, the new line.
- Batches 1, 2, and 2b of the trip notes are live. Next: the handoff for batch 3, Table: ordering for the table.

## v635 (2026-11-20) — Paying revised before it ships (docs/rulings-1120-paying.md), under `trip-paying`
- 2026-11-20 — Chat: Paying revised before ship (docs/rulings-1120-paying.md): caja said and barra heard, the card's note and context, new near misses, the two ¿Cuánto cuesta? lines swapped for the total. Next: Code rebuilds under `trip-paying`; Tom plays and ships.
- BUILT as written: the ¿Pago aquí? card (context ¿Pago aquí o en caja?; the note says what aquí carries); ¿Pago aquí? (near misses "Do I pay now?", "Do I pay at the register?"; En la barra now a reply); the second sentence is ¿Pago aquí o en caja?; ¿Cuánto cuesta la copa de vino? and ¿Cuánto cuesta la tapa? carry `until: "trip-paying"` and give their seats to ¿Cuánto es? and ¿Cuánto es todo, por favor? (frame tag "cuanto es", composer-only, no card, one note).
- DEVIATION, chat to know: Paying is THIRTEEN sentences, not fourteen. Chat counted ¿Puedo? ×2; the session holds one (¿Puedo pagar la cuenta con tarjeta?). Nothing ruled is missing.
- Checked: every session of 23 profiles against v634: with staging off the deck is identical (the live app is untouched); with staging on only Paying differs. The batch preview plays the card, both pago sentences, the copy sentence, and the two total sentences (19 beats), and the card shows the new context and note in the pane.
- docs/paying-changes-review-2026-11-20.md: the Was/Now page for Tom.
- Next: Tom plays "1 · Paying" and says ship or sends notes; then the Table ordering handoff.

## 2026-11-20 (later) — handoff to chat: Paying, before it ships (docs/chat-handoff-2026-11-20-paying.md)
- Tom played batch 1 and asked: is "at the bar" the front register (no: la barra is the bar counter, la caja the register); does aquí mean the table (it is wherever you are); and the older line ¿Cuánto cuesta la tapa? is odd (prices are on the menu). Four asks to chat with Code's drafts; nothing built. `trip-paying` stays staged.
- Next: chat's reply; build under `trip-paying`; Tom plays it; then the Table ordering handoff.

## v634 (2026-11-20) — SHIPPED on Tom's word: `trip-celiac` (trip batches 2 and 2b, the dietary lines); `dietary-variants` DECLINED and removed
- Tom, after the changes-only list and the two near-miss swaps: "i think we are good to go here now". Read as the dietary lines (the thread he was in). **`trip-paying` stays STAGED: his word did not name it; asked.**
- config.js: `trip-celiac` leaves STAGED (SHIPPED line), `dietary-variants` leaves as DECLINED, TRIP_BATCHES holds Paying only.
- curriculum.js collapsed: 26 `staged: "trip-celiac"` marks dropped; the two staged reply swaps (¿Tiene algo sin gluten?, ¿Hay algo sin gluten en la carta?) became those lines' replies; the three `until` seats left (lactosa as the dairy allergy's word, ¿Hay tapas sin carne?, ¿Tiene chocolate sin gluten?); the three gluten carriers' `dietary: {...}` mark (the declined variants' data) became `keyed: "gluten"`; the `dietarySlots` table removed.
- engine.js: the variant generator and its plumbing removed; `keyedOut` and `dietMark` read `keyed`. The engine's other `isStaged("trip-celiac")` reads stay, as with every shipped switch (an unknown key reads true).
- MEXICO KEPT WHOLE (Code's call, found in the ship check): under the switch the generated Your Allergies and Your Dietary Needs sessions were retired for every pack, which would have taken them from a Mexico learner with nothing in their place. They are now retired only for a pack that writes its own lines (one with `allergySlots`: Spain). Mexico's live deck is unchanged by this ship. Catch-up, not now: Mexico's intake shows the Celiac and Lactose intolerant chips, which give a Mexico learner no lines.
- CHECKED: every item of every session for 23 profiles (19 Spain, 4 Mexico), before and after: Spain with staging on is identical; Spain with staging OFF now equals what staging on showed, apart from Paying (still staged); Mexico is identical with staging on or off. In the pane with staging off: celiac gets Table sentences Part 1 (13) and Part 2 (6), a fish allergy Part 2 (5), no answer one Table session (13), the intake chips as ruled.
- The list regenerated at v634 (same lines as v633). CLAUDE.md's module map updated.
- Next: Tom's word on `trip-paying`; then the handoff for trip batch 3, Table: ordering for the table.

## v633 (2026-11-20) — two near misses swapped (chat, on Tom's ask), under `trip-celiac`
- Tom, reading the changes-only list: the fryer sentence's wrong answer "Is the kitchen shared?" reads as an untenable demand (nobody asks for a separate kitchen). Chat agreed and found the same flaw in its own line.
- ¿La freidora es compartida?: "Is the kitchen shared?" becomes "Is the grill shared?". ¿Hay contaminación cruzada?: "Is there a separate kitchen?" becomes "Is there a separate fryer?". Copy only; no engine change.
- RULE (chat, into the constitution and decisions): a near miss must still be something a diner could plausibly ask.
- NO PREP LINE: the cross-contamination question covers it, and Tom does not ask for a dish to be made apart (he says the allergy, asks about the fryer, and cross-contamination comes up in talk). If one is ever wanted, the sourced form is ¿Me lo pueden hacer aparte? (the Madrid celiac association's verb is hacer), not Code's preparar draft.
- The list regenerated (docs/dietary-lines-review-2026-11-20.md) and the changes-only doc gained a section 4. Chat's reply recorded in docs/rulings-1120b-near-misses.md.
- Next: Tom's ship or decline on trip-paying and trip-celiac; then the Table ordering handoff.

## v632 (2026-11-20) — the dietary notes re-vetted, the fryer line in Tom's form, the Table's Part 2 (docs/rulings-1120-good-to-knows.md), under `trip-celiac`
- 2026-11-20 — Chat: dietary Good to knows vetted against Tom's test (docs/rulings-1120-good-to-knows.md): the rule, four rewrites, three small fixes among the ten that pass, the fryer sentence changed to ¿La freidora es compartida? with sources, the Table split rule (Part 2 for four or more keyed lines). Next: Code applies under `trip-celiac`; Tom reviews the regenerated list and ships batches 1 and 2 together or separately.
- THE FRYER: ¿La freidora es compartida? replaces ¿Tiene freidora aparte? for celiac, fish, and shellfish (compartida is the form Spanish celiac guides use and the way Tom asks; exclusiva and aparte are heard in the reply and named in the note). Sí is now the warning on all three kitchen questions.
- NOTES: cross-contamination ("the set phrase in Spain..."), egg (alioli, ensaladilla), milk (sin lactosa is not dairy-free; look for sin lácteos or sin leche; Code's unsourced draft not used), the ¿Lleva ___? card note ends "asks if the dish has ___." (the plural slots read "nuts is in it"), beer ("usually comes in a bottle, so ask for cerveza"), vegetarian (jamón and atún by name; the unsourced "carne means red meat" cut). The rule is in the constitution.
- THE TABLE'S PART 2 (`dietSplit` in engine.js; the pack marks Table sentences `dietPart: { min: 4, line }`): a learner with four or more of their own keyed Table sentences gets them as Table sentences · Part 2, alone, with their cards opening it and the four moves' order inside; Part 1 keeps the session's id (history, Stats, the place weights) and is everyone's thirteen; fewer stay woven (vegetarian's three, lactose's one). Part 2's examples come from the items' own `ex` words. Counter and Shop lines stay woven.
- THE LIST: tools/dietary-lines-review.js now prints each sentence's hint and near misses (chat asked to read the ones Code derived) and each Part 2 row's line and examples; regenerated as docs/dietary-lines-review-2026-11-20.md.
- The patch ran all-or-nothing this time (every assertion before any write), after the 11/19 half-apply.
- Checked from the engine (thirteen sections) and in the pane: celiac 13 + 6, gluten-free 13 + 4, an allergy 13 + 4 or 5, vegetarian woven at 16, lactose woven at 14, none 13, the switch off unchanged; a learner who had finished the Table keeps Part 1 done and meets Part 2 new; Stats and the Table's weight see both parts; no errors.

## 2026-11-19 (later) — handoff to chat: the dietary Good to knows vetted; the fryer line to verify (docs/chat-handoff-2026-11-19b-good-to-knows.md)
- Tom's test for a dietary note: a double click into Spain, never the learner's own condition explained to them. As a rule: it teaches a Spanish word, a fact particular to Spain, or vouches for the phrase. Four of fourteen fail (cross-contamination, the fryer, egg, milk), each with a Code draft; ten pass. Tom asks whether ¿Tiene freidora aparte? is the accepted form (he asks whether it is shared): three candidates (aparte, exclusiva, compartida), chat to verify with a source. Nothing built.

## v631 (2026-11-19) — the dietary lines RE-CUT answer by answer (docs/rulings-1119-dietary.md), under `trip-celiac`
- 2026-11-19 — Chat: the dietary lines re-ruled answer by answer (docs/rulings-1119-dietary.md): two groups by one rule, the who-gets-what table, pruned carriers with slot-proof replies, five new or changed sentence blocks (allergen menu, shared kitchen question, fryer, lactose-free milk, gluten-free beer), galletas, vegetariano, the card notes, seven menu-word notes, intake labels. Trazas plate and dessert carrier parked for later batches. Next: Code rebuilds under `trip-celiac`; Tom reviews the regenerated list. (Amended the same day: sesame withdrawn, the list stays at seven; four fixes from the generated list.)
- THE RULE: a "sin ___" line exists only where Spain labels food that way (sin gluten, sin lactosa, vegetariano). The four moves: say it, ask the dish, ask for the document, ask the kitchen.
- BUILT. Carriers are WRITTEN per form, never slot-swapped: under the switch the 10/28 variant machinery is off (`variantsOn = !celiacOn && ...`), the old `dietary` carriers are the gluten learner's own lines with new replies by `swap`, lactose and vegetarian have their own written lines (Counter: algo sin lactosa, algo vegetariano, tapas vegetarianas; Table: en la carta in both; Shop: galletas sin gluten / sin lactosa), the meat-free tapas line and chocolate give up their seats (`until`). Allergies have NO carriers and gain ¿Tiene carta de alérgenos?. ¿Hay contaminación cruzada? is one shared sentence for celiac and every allergy; ¿Tiene freidora aparte? for celiac, fish, shellfish. Counter gains ¿Tiene leche sin lactosa? and ¿Tiene cerveza sin gluten?. No puedo comer gluten is gluten-free's declaring line only; the allergy No puedo comer and trazas templates are gone. The Tengo alergia card shows the first allergy; its sentence names all.
- NOTES: the ¿Lleva ___? card note rewritten (the example follows the learner's word); the Tengo alergia card's note (the blank filled with the learner's allergen); where it hides rides the ¿Lleva ___? SENTENCE (`hide` on allergySlots; gluten and vegetarian written on their lines; none for peanuts, soy, lactose).
- THE FOUR FIXES: agreementForms pairs now name only words describing the learner (Soy vegetariano), so "Tenemos platos vegetarianos" stands in every form; a learner with a sweep answer and an allergy gets the sweep answer's carriers (by construction); the card shows one allergy; lactose's English is "lactose-free".
- ENGINE: `fitsProfile` (an item is for any of its keys: `allergies` and `needs` as a key or a list, `anyAllergy`); `realAllergies` (gluten is never one under the switch). INTAKE: "Gluten-free, not celiac", "Lactose intolerant", "Milk allergy"; the two pairs are exclusive (`dietExclusive`, intake and profile editor).
- PACK ORDER: each learner's lines sit in the four moves' order (the allergy's declaring line and ¿Lleva? before the shared document and kitchen lines).
- CODE'S OWN, flagged to chat: the hints and near misses of the lactose and vegetarian carrier forms (derived from the gluten line's).
- TO DECIDE AT SHIP: `dietary-variants` is superseded by this ruling and should be declined, its code removed, when `trip-celiac` ships. The Table session is now 17 to 22 sentences for a dietary learner (13 for a learner with none), before the three Table batches.
- Checked from the engine (the regenerated list, thirteen sections against chat's table) and in the pane (labels, exclusive pairs, compositions, the preview, the Topics row, the switch off unchanged, no errors).

## 2026-11-19 — brief for chat: the dietary lines, allergy by allergy (docs/chat-brief-2026-11-19-dietary-by-allergy.md)
- Tom, reading the generated list: the trazas note's "label" is ambiguous; "only with meat" answers a dairy question; do we need "tapas without peanuts" at all; is "traces of fish" a real question. The root: one set of sin ___ carriers written for gluten takes every answer's word. Code's reasoning by answer (to verify): three tiers (sweeping: gluten, celiac, vegetarian; one sweeping line: shellfish, fish, dairy; specific only: eggs, nuts, peanuts, soy); one sweeping ask real for all (the allergen menu); replies per line; where each allergen hides as its card's note (romesco and picada for nuts in Catalonia); the kitchen question by cluster (trazas for nuts and peanuts, the shared oil for fish and shellfish, cross-contamination for gluten); the trazas note reworded as packaging, voluntary; leche sin lactosa and cerveza sin gluten. Seven rulings wanted. Replaces asks 8 and 9 of the 11/18 follow-ups note. Nothing built.

## 2026-11-18 (later) — handoff to chat: five dietary follow-ups (docs/chat-handoff-2026-11-18b-dietary-followups.md)
- From Tom's review of the generated list: the ¿Lleva ___? card note's wording; a shared-fryer line for celiac. From the build: confirm the Tengo alergia card; the Lactose-free and Dairy labels; the Topics row's name. Nothing built.

## 2026-11-18 — the dietary lines review for Tom (docs/dietary-lines-review-2026-11-18.md)
- Tom asked for every phrase by allergy with its description and Good to know, to review at once. Generated from the real engine (tools/dietary-lines-review.js: loads the modules in a node sandbox, sets one dietary answer at a time, reads the deck), so it is what each learner is served: thirteen sections (Gluten-free, Celiac with its -a and neutral forms, Lactose-free, Vegetarian with forms, the seven allergies, three allergies together, celiac with an allergy), each with the chapter-1 word, the cards, the sentences with all three replies, the notes, and the sin lines by session. Rerun the tool after any copy change.

## v630 (2026-11-18) — the Lactose-free chip CONFIRMED by Tom (no behaviour change)
- Tom: yes, lactose intolerance gets its own chip. It stays as built in v628 under `trip-celiac`: the need `lactose_free` beside Gluten-free and Celiac (the word lactosa, the sin lactosa sentences); a dairy ALLERGY is Dairy under Food allergies and says lácteos. Tom's concern, a learner ticking the wrong one, goes to chat as a labels ask (ledger): the chip and the allergy entry should say which is which.

## v629 (2026-11-18) — Table words stays whole up to ten words (Tom), under `trip-celiac`
- Tom saw Table words · Part 2 with four words, two of them dietary, and asked whether a learner with no allergy would get a two-word session. MEASURED: no. A learner with no dietary answer has one session of seven words; the kit rule (ruling 4, September) cuts any word session over eight in half, so one dietary word made nine and a 5 and 4 split down the middle. Not new: a shellfish learner always had it, switch on or off.
- FIX (`_splitKit` in engine.js; the pack marks Table words `splitOver: 10`): the session stays whole up to ten words, as Street words does at ten (Tom 9/20). Past ten, Part 1 is the table's own words and Part 2 the learner's dietary words. Checked: no need 7 whole; gluten-free 8; gluten-free with shellfish 9 whole; vegetarian 9 whole; celiac with one allergy 10 whole; celiac with two allergies 7 and 4 (the four are all dietary); the switch off unchanged; other word sessions untouched.

## v628 (2026-11-18) — trip batch 2b: allergies and vegetarian in chapter 2's shape; dairy corrected; the dietary row on Topics (all under `trip-celiac`)
- 2026-11-18 — Chat: batch 2b ruled and written (docs/rulings-1118-allergies.md): allergy and vegetarian lines in the sentence shape, slot table with the alergia forms, dairy corrected to lácteos, several-allergies rule, reply sets (what carries over from celiac and what does not). Open for Tom: the Lactose-free chip. Next: Code builds under `trip-celiac`; then the Table ordering handoff.
- Tom on the ruling: woven in is right (the dedicated-session alternative withdrawn); he wants all his cards in one place.
- BUILT: the generated Your Allergies and Your Dietary Needs sessions return nothing under the switch (every learner). The allergy lines are six TEMPLATES in Table sentences (`allergy: "each" | "all" | "first"`, placeholders {es} {a} {en} {other} {allA} {allEn}) filled by the engine from the pack's `allergySlots` for the learner's own allergies in the order they chose them: ¿Lleva ___? per allergen, the declaring line naming all (y; commas then y; English Oxford comma), No puedo comer and the trazas line for the first. One ¿Lleva ___? card per learner (`llevaCard`: gluten, then vegetarian, then the first allergy). Vegetarian: a ¿Lleva carne? card and two sentences, forms by the adjective answer (neutral drops Soy vegetariano).
- DEVIATION, Code's error corrected: chat ruled no card for Tengo alergia at the Table because Code's handoff said The asks, Part 2 teaches it. It does not (the pack's own comment: moved out 10/19). The declaring line has a card at the Table.
- DAIRY (chat's safety correction): lácteos everywhere for the allergy (the Table word via an `until`, `dietarySlotsTrip` for the variants, the templates); sin lactosa's Good to know rides the dairy learner's ¿Lleva lácteos? card and sentence. LACTOSE-FREE chip built (the need `lactose_free`: the word lactosa, the sin lactosa variants riding dairy's forms), Tom to confirm.
- FOUND AND FIXED: (1) the dietary variants' English put the slot before the noun ("Do you have without dairy bread?") for every dairy, nut, egg, and soy learner's bread and chocolate lines; the noun now goes first, prepositions excepted. (2) A filled template merged with the old pack's line of the same phrase and kept its old English; templates are their own items (`fresh`).
- TOPICS: a row, Your dietary lines, for a learner with a dietary answer: the count, the mean strength of those met, a tap opens every line in the cards sheet with Review these once any is met (`it.diet` set by the engine on keyed words, carriers, forms items, and filled templates). Words are Code's draft.
- LAB: the batch preview matches by `tid` (a template may be several deck items); the readout reads the diet mark; the pretend row gains Lactose-free.
- Checked: shellfish, dairy, three allergies, two allergies in full (hints, near misses, replies, ids), celiac with shellfish (one ¿Lleva? card), vegetarian in -a and neutral, lactose-free, no need, the switch off (the old session stands), the preview (22 beats for two allergies), the Topics row and sheet, no errors.

## 2026-11-18 — handoff to chat: batch 2b, the allergy and vegetarian lines in chapter 2's shape (docs/chat-handoff-2026-11-18-allergies.md)
- Tom: the allergy session plays like chapter 1 and should be mainly chapter 2. Measured: the generated Your Allergies session (last row of chapter 2) has no session flags and its items no hints, near misses, or replies, so it composes the words shape (three cards, a text board, build, phrase fill, build, a listening board: eight steps) where a place session runs thirty-odd. Proposal to chat: retire it as batch 2 did for gluten and seat the lines in Table sentences, keyed, with the allergen as a slot. Five asks. Nothing built.

## v627 (2026-11-18) — "I have an allergy" dropped (Tom); the lab's dietary pretend shows what it changed
- Tom: nobody says "I have an allergy" as a sentence; the session should be just the allergy the learner has. Under `trip-celiac` the generated Your Allergies session no longer opens with Tengo una alergia: it is Tengo alergia a (yours), ¿Esto lleva (yours)?, Sin (yours), por favor. Off the switch the old lines stand.
- Tom: "only the shellfish button is working." NOT REPRODUCED: on a profile like his (gluten-free, no allergy, staging on) Shellfish, Nuts, Dairy, Eggs, and Fish each change the profile, the allergy session's lines, the keyed Table word, and the dietary sentences' form; no errors. Not guessed at. Instead the row now carries a READOUT read from the deck after every tap (generated sessions and their lines; what Table words adds; the dietary sentences and their form), so what a button did is on the screen. Asked Tom which screen showed the difference.

## v626 (2026-11-18) — the lab's dietary pretend fixed (Tom); the allergy session names the learner's own allergen; gluten out of the allergy picker (under `trip-celiac`)
- Tom: "when I click one of the allergies the dietary needs session disappears." Reproduced before fixing. CAUSE (mine, v624): the rebuilt pretend row treated a selection as one thing, so an allergy button cleared the gluten-free need; the old row had kept it. FIX: two axes. A need button sets the need and leaves the allergy; an allergy button sets the allergy and leaves the need; "No allergy" and "None" clear; "Mine" restores; the row's label says what is on.
- FOUND WHILE REPRODUCING, a content bug live since the lesson was written: `buildAllergyLesson` appended "¿Esto lleva frutos secos?" and "Sin frutos secos, por favor" for EVERY learner, so a shellfish learner was taught to ask about nuts. Under the switch the two lines are built from the learner's own allergens (marisco, lácteos, huevo...; one pair per allergen). Off the switch the old lines stand until Tom ships.
- Chat's rule 4 (gluten never fills the Tengo alergia a ___ slot), which I had marked as already true: the allergy picker offered gluten. Under the switch gluten leaves the picker (`allergenList()`) and the slot; a learner who had chosen gluten there counts as gluten-free (`needsEff`) and gets the gluten lines; a gluten-only allergy leaves no allergy session.
- Checked: shellfish, dairy, nuts with eggs, gluten only, gluten with shellfish, gluten-free, no need, each with the switch on; gluten only with it off (unchanged).

## v625 (2026-11-17) — sin gluten is for those who need it (Tom), under `trip-celiac`
- Tom, on seeing batch 2: the word sin gluten and the gluten sentences should not reach every learner now that gluten is keyed; fine as long as no session gets thin. Counted first: without the dietary carrier lines a learner with no dietary answer has Counter 12, Table 13, Shop 10 sentences; the shipped sessions sit at 11 to 12 (Street 11, Paying 11, Help 12), and the three Table batches add more. The thinnest (Shop, 10) still composes a 20-beat ladder.
- RULE (engine.js, `keyedOut` / `ownForm` / `baseOwn`, only while trip-celiac is on): a dietary carrier line (marked `dietary`, the sentences the variants ride) shows only in a form that is the learner's own: its base form to the learner it was written for (gluten-free or celiac; the one sin carne line, marked `base: "vegetarian"` in the pack, to a vegetarian), or the slot form when the dietary variants are on and one applies to their answer. The word sin gluten (`keyed: "gluten"`) reaches only gluten-free and celiac learners. Sin itself still reaches everyone through sin gas.
- Found on the way and closed by the same rule: a shellfish or vegetarian learner was served ¿Tiene chocolate sin gluten? (no form for their answer), and gluten learners were served ¿Hay tapas sin carne?.
- This overrides one line of chat's 11/17 ruling ("the base sin gluten lines everyone already has stay where they are"); Tom's call, in the ledger as a to-know with the counts.

## v624 (2026-11-17) — trip batch 2, celiac, STAGED `trip-celiac` (docs/rulings-1117-celiac.md)
- 2026-11-17 — Chat: trip notes batch 2 (celiac) ruled and written (docs/rulings-1117-celiac.md): the Celiac chip, the forms by adjective answer, two Table words items, one card and four Table sentences, the generated session retired for gluten learners, the slot rule, vegetarian left. Next: Code stages `trip-celiac`; then the Table ordering handoff.
- BUILT: the Celiac chip beside Gluten-free (`NEEDS_ALL` + `needsList()`, intake and profile editor; shown while the switch is on). Table words gains Soy celíaco for celiac learners with its Good to know. Table sentences gains the ¿Lleva gluten? card and four profile-keyed sentences after the Para mí builds (two for both groups, two celiac only, the contaminación cruzada note). The generated Your Dietary Needs session drops its gluten lines (only vegetarian keeps it). Table words' line reads "the words that keep you safe" for gluten and celiac learners.
- ENGINE: `fits` takes a need as one key or a list, and now gates sentences as well as words; `form` rewrites an item marked `forms: "<set>"` from the pack's `agreementForms` table by the adjective answer (-o as written; -a celíaca; neutral or unset Tengo celiaquía / ¿Es alergia?), every string of the item including hints, replies, and the unaccented variants the typed judge accepts. The pack object is assembled field by field in engine.js line 5: a new pack-level table must be registered there (the first run silently had no forms).
- LAB: the dietary pretend row gains Gluten-free and Celiac, keeps your own selection on the first press, and "Mine" puts it back. Trip batches gains "2 · Celiac"; the preview matches rewritten items by their mark and seat, and searches a session's parts.
- DEVIATION for chat: sin gluten is already a Table word for everyone ("Sin gluten, por favor."), so it was not added again as a keyed item; chat's "Pan sin gluten, por favor." context is not applied.
- Checked: gluten-free (card + two sentences, no celiac lines), celiac in -o, -a, neutral, and unset, no needs (nothing), vegetarian with gluten-free (the generated session keeps only its vegetarian lines), staging off (unchanged, no chip). No puedo comer gluten keeps its id and history.

## 2026-11-17 — handoff to chat: trip batch 2, celiac (docs/chat-handoff-2026-11-17-celiac.md)
- Written ahead of batch 1's ship (chat may write one batch ahead; nothing is built until Tom ships or declines Paying). Five asks: the line and its card; where it sits (today the generated session Your Dietary Needs is the last row of chapter 2); the shape; whether the gluten-free need fills the allergy ask's slot; vegetarian with it or later.

## v623 (2026-11-17) — SIXTEEN SWITCHES SHIPPED on Tom's word; the Test Lab's batch preview
- SHIPPED (the config comment lines): due-cap, old-chapters-off, place-weights, lapse-rungs, retention-entry, board-split, cards-sheet, ceremony-glow, ceremony-still, readiness-arc, intake-known, sentence-review, sheet-rows, grammar-reshow, the-plan, and reply-sets TRIMMED first: the Al hotel taxi card and its two a-lines are deleted (chat retired them 11/16, P1), the two other `staged: "reply-sets"` marks collapsed. Old chapters 3 and 4 are off the deck, not deleted: every line stays in curriculum.js as reference for chapter 3, and learners' history on their words keeps.
- STILL STAGED (four): trip-paying (awaiting Tom's play), dietary-variants (ships with the celiac batch), mic-check and learn-reset-swipe (lab only).
- THE BATCH PREVIEW (Tom: see a batch's new and edited screens in succession, not in situ): `TRIP_BATCHES` in config.js (one line per trip batch); a Test Lab row with a button per batch; `startBatchPreview(key)` in lesson.js walks the pack for `staged: key` and `swap.staged: key` and plays only those: a new card, each new sentence built once and each of its replies heard once, a changed sentence built once (the new note rides it) and each added reply heard once. `run.lab` records nothing: guards in recordAnswer, recordExposure, the heard and reviewed marks, the stats record; finish and quit return to Profile; never paused.
- Lab: the "Show the intake's Known screen" button retired with its switch.
- Verified as a non-staging user: two chapters (15 + 8), chat's reply sets live, the Street without taxi lines, Paying unchanged, seven Coverage groups, the plan mark on a future date, Read the cards, four tabs without errors. Preview: eleven beats for batch 1; learn, lessons, and sessions byte-identical after.

## v622 (2026-11-16) — chat's trip-notes rulings (docs/rulings-1116.md); batch 1 STAGED `trip-paying`
- 2026-11-16 — Chat: the trip-notes brief ruled (docs/rulings-1116.md): three premises (phone in hand; Para ___ with compartir, queremos as a plural ask; Catalan as a read-and-heard layer keyed to "Where in Spain?"), the batch order (celiac moved to second, the Table batches run together), batch 1 written (¿Pago aquí?, ¿Quiere copia?), the two open 11/07 asks answered. Next: Code stages batch 1; Tom plays and ships; then the celiac handoff.
- BATCH 1, STAGED `trip-paying`: Paying sentences gains the ¿Pago aquí? card (frame tag pago, so it leads its two sentences) and ¿Pago aquí? / ¿Pago aquí o en la barra?, seated after the ¿Me cobra? builds; the card sentence's third reply becomes "Sí. ¿Quiere copia?" with its note, owed on the first play; the session line updated. New engine shapes, reusable by later batches: an item's `swap: { staged, replies, note, owe }` and a session's `lineSwap: { staged, line }` (engine.js sentences map); `it.owe` in `_pickReply` (served until heard once).
- The 11/07 asks: Coverage stays the whole deck on every trip length (no change). Known extends the goal: `_planMarks` adds the count of Known sessions to the days (capped at 23), under the-plan.
- Premises go into the constitution now (the map in hand; the Table's frame is Para ___ and an ask may be said for the table; Catalan is a layer); their content follows in batches 3, 6, and 8. Tracker updated: premises RULED, batch 1 STAGED, the order as chat ruled.

## 2026-11-16 — Tom back from Barcelona: thirty trip notes triaged, batched, and packaged for chat (no build)
- docs/trip-notes-2026-11.md is the tracker: every note numbered, checked against the pack at v621, and placed in one of nine batches (Paying; the Street for a phone in your hand; Table x3: ordering for the table, the end of the meal, asking for another; small words; celiac; Catalan; offering help), two parked. Status per batch: NOTED to WITH CHAT to RULED to STAGED to SHIPPED.
- docs/chat-brief-2026-11-16-trip-notes.md is the handoff: three premises to rule (the Street assumes a phone map; ordering for the table and the one-frame law; how much Catalan), the batch order, and batch 1 (two Paying lines) to write. Later batches get their own short handoff, one at a time, each shipped or declined before the next is built (Tom's rule).
- Findings worth keeping: 14 of 30 notes are at a table; the Street's three far/near sentences and the taxi card are the wrong lines for a traveler with a phone; gluten-free is an intake need, not an allergy, so the allergy ask never offers gluten.

## v621 (2026-11-07) — the plan drawn on Learn (STAGED `the-plan`): two hairlines, Tom's T1 after six rounds of mocks
- Six rounds (dev/learn-plan-options.html through -6.html): B (the label on the line) → a mark in the line → diamonds → two of B3's sparkles → the pair drifting, the right one reaching the run's far end → the pair meeting in the middle with a spark; Tom's pick T1: a soft bloom at the touch. Fixes along the way: the run sized to the label (the right sparkle stopped short), nth-of-type skipping the sparkles, the spark painting under the sparkles' boxes, T2's X rebuilt as a burst.
- Built per chat's R1: `_planMarks()` in screen-learn.js (plan start = later of `profile.dateSetAt` and 42 days out; goal = first min(23, N) non-bonus sessions of the deck in order; pace = floor(goal × elapsed / days), capped; BY TODAY under the pace's session when 1 ≤ pace < goal, FOR THE TRIP under the goal's last; both gone once the trip has passed); `_planMark()`, `_sizePlanMarks()` (the run ends where the label begins; sized on setTimeout and fonts.ready, not rAF); `.plan-mark` CSS with the T1 motion, reduced motion still. `dateSetAt` written at intake and when the profile's date changes. No solid boxes (the ground is a gradient): the sparkles wear a thin halo in the ground colour.
- Tom's questions, answered and two put to chat (ledger): ahead of BY TODAY is as ruled (the line above the last played row); work beyond the goal counts fully and the goal line stays; ASK: does Coverage measure the goal or the whole deck when the goal is short of everything (Code: the whole deck, the trip is the trip); ASK: a Known session costs no day, so should the goal extend one session per Known (Code: yes).

## v620 (2026-11-07) — chat's 11/07 rulings applied (docs/rulings-1107.md); the Learn hairlines MOCKED, not built
- 2026-11-07 — Chat: the Readiness brief ruled (docs/rulings-1107.md): the plan said at intake and on Learn (goal = first min(23, N) sessions; two hairlines), the lapse rule confirmed with a two-in-a-row guard (stage now), the weights re-mapped to seven groups, projection declined with the numbers. Copy: the ¿Está? card's line, the Domingo note and re-show. Next for Code: apply; the push lines wait for the §6 brief, which should carry the band names.
- COPY: the ¿Está ___? card's last line ("They answer with the word alone: Sí, lejos. No, cerca."); the Domingo plate's Good to know; the re-show "Only el was missing." above the same note when a typed or built answer's only miss is the el before a day (`_dayArticleNote`, under grammar-reshow).
- STAGED `lapse-rungs` (srs.js): a miss divides the spacing by five when the word is past seven days (85 to 17), the fade counting from the miss (`lapseRef`); two misses in a row, or a short word, go to one day. Sandbox: an owned word 94 to 77 on the first miss, 17 on the second.
- STAGED `place-weights` (weights.js PLACE_WEIGHTS + PLACE_LESSONS, scoring.js coverageCats/coverageScore): seven groups, the Stats mapping, renormalizing. Sandbox on Tom's state: Everywhere 42%, the places 21 to 39%, Coverage 35, Readiness 45.
- STAGED `the-plan` (screen-onboarding.js `planLine`): the intake's date screen says the line by days out (numbers under ten in words; chat's "Eighteen days out" example reads "18 days out" under chat's own rule). The Learn hairlines are MOCKED (dev/learn-plan-options.html, Desktop copy): A chat's ruling as written (the micro-caps label above the line at the right), B the label on the line breaking it, C the label left, D a dashed line. Tom picks, then the build goes under the same switch.
- Constitution: the plan's rule and the Learn-row line added under "How six weeks moves a person". Decisions: chat's five lines.

## 2026-11-07 — handoff to chat (docs/chat-handoff-2026-11-07.md) + the Readiness brief (docs/chat-brief-2026-11-07-readiness.md)
- Four asks (the ¿Está? card's last line; the missed-el Good to know; the demand weights re-map; the brief's four rulings: the plan said at intake and as a goal mark on Learn, the lapse rule, the weights, Readiness as a projection), seven to-knows. The brief carries the strength ladder, Tom's three journeys (steady / momentum then drop-off / lagging then cram) tested against the mechanics, and the gaps.

## v619 (2026-11-06) — Readiness, diagnosed and repaired: the lab press, the old chapters, the trip cap
- Tom: "the bottom is falling out on my readiness." Measured on his synced state with the real scoring code in a node sandbox (scratchpad xray.js, nothing in the repo): Readiness 37 = Coverage 12, Retention 33, Recency 97. Three causes, none of them words decaying wrongly on their own.
- (1) THE LAB PRESS: 42 records carried the "Make the sentences due" fingerprint (last answered 2026-10-31 on a two-day interval, no session that day), 38 of them place sentences at strength 0-2; Retention fell 53 to 33 on 11/5, the day of the press. FIXED: both lab buttons now set only the due date. REPAIRED: `repairLabDue1105()` (scoring.js, at boot, once) moves exactly that fingerprint to answered 11/5, interval 3, due 11/8 (Tom's call; a guess, the true values are gone). Sandbox: 38 moved, Retention 33 to 38.
- (2) THE OLD CHAPTERS: 183 of the deck's 403 items are the old curriculum shown as chapters 3-4 (Where's the loo, Taxi!, Dinner at Rosa's), 24 met, and the demand weights put 28% on Food & Drink and 16% on Transport, categories that are almost entirely that old content. STAGED `old-chapters-off`: passes 2+ leave the deck. Sandbox: Coverage 12 to 37, Readiness 37 to 47.
- (3) THE TRIP CAP: the trip is 2026-11-11 (real). recordAnswer capped the interval at the days left, and itemStrength's maturity reads the interval, so every word's strength sank with the calendar (five days out a perfect answer maxed at 50; the day before, 17), all at the same rate. STAGED `due-cap`: the interval grows freely, only the due date stays inside the trip. Sandbox: a correct answer on té at interval 7 goes to 17 (due still 11/11), strength 77 instead of 58.
- All three staged or one-time; Tom plays with staging on. For chat (ledger): the demand weights are built for the old curriculum's categories; chapters 1-2 land in Core and Basics at 12% each; a re-map to the places is chat's ruling. To know: Retention/Readiness's inputs changed under the two switches.

## v618 (2026-11-06) — "No, hoy no" glossed "No, not today" (Tom); two copy asks to the ledger
- Tom's three notes, triaged. FIXED: the reply "No, hoy no" (two sentences, under `reply-sets`) was glossed "Not today", which is "Hoy no"; now "No, not today", so the build from English keeps the No. FOR CHAT: (1) the ¿Está ___? card's note ends "The answer comes back as the same word", which Tom could not read (it means the reply is the adjective itself: Sí, lejos. No, cerca.); Code's draft in the ledger. (2) Domingo bare or with el: on the sign it is Domingo; in a sentence about when it takes el (Cerrado el domingo; ¿Está abierto el domingo?), and the app's lines already do that; Code's draft of a Good to know for the plate in the ledger, chat to say whether it earns one.

## v617 (2026-11-06) — frame-cards-once SHIPPED; boards of eight at most and the tune that fits the board, STAGED `board-split`
- SHIPPED on Tom's word: `frame-cards-once` (the comment line in config.js; the isStaged call stays).
- Tom (Street words' ten-pair board): too much to match, and the tune's last notes repeated (the whole-tone tune reached the octave on the seventh match and held it). Both halves of one fix, staged: `boardsOf(items)` in lesson.js splits a pool past eight pairs into two boards (first half, second half, the pack's order) for the kit's words board and listening board and the asks' boards; in renderPairs the tune climbs the major scale spread over the board's length, so the last match lands the octave whatever the size (five: do mi sol la do; eight: the whole scale). Off the switch nothing changes. Checked: a Street words replay composes text 5, text 5, listen 5, listen 5 (10 and 10 off the switch); a five-pair board's dings sit at 0, 4, 7, 9, 12 semitones.

## v616 (2026-11-06) — word or phrase: the Spanish decides (Tom amends 10/3)
- Tom: cortado is one word whatever the definition needs; papel glossed toilet paper is a word; a phrase is more an action. The reading now counts the Spanish side only (`cardKind(item, lesson)` in lesson.js: one content word is a Word, more a Phrase, a plated session's cards Signs; articles do not count), shared by the intro card's label and the cards sheet's grouping. Checked: Counter words Part 1 is six words and con leche; Part 2 vino, agua, tapa, then para llevar, ¿qué le pongo?, que aproveche; Bathroom words five words, then al fondo, solo clientes, fuera de servicio. The intro card for cortado now says NEW WORD.
- TO KNOW: the rule is still a count. con leche and al fondo sit under Phrases because they are two words, not because they are actions; Tom's "a phrase is an action" would need a per-item mark to go further.

## v615 (2026-11-06) — the cards sheet's gold label once per kind (Tom's pick E)
- The per-card Word / Phrase label is gone; the sheet groups its cards under one gold label per kind, Words, then Phrases, then Signs, the pack's order inside each (`groups()` in `openCardsSheet`; `.cs-sec`). Checked: Counter words Part 1 (four words, three phrases), Street sentences (Phrases: ¿Está ___?, Al hotel), Signs you'll read (Signs).
- TO KNOW: the kind is the intro card's reading (one content word in both languages = a word), so cortado and copa sit under Phrases because their glosses carry a parenthesis. In the ledger for chat: a one-word gloss there, or count the Spanish side only.

## v614 (2026-11-06) — the gold box off the headword; a short sheet no longer scrolls the list behind it; the gold's home MOCKED
- Tom: the gold square off the headword (done; the per-card label stays until he picks); the Word / Phrase label separates the cards but repeats, so other homes for the gold are mocked: dev/cards-sheet-gold-options.html (Desktop copy): A the headword in gold, B a gold rail at the card's left, C one gold label for the list and gold-tinted dividers, D the app's gold speaker glyph beside each headword (Code's pick: gold says tap to hear), E the label once per kind with the cards grouped.
- BUG (Tom): a sheet with two cards does not scroll, and a drag on it scrolled the Learn list behind. Fix at the shared sheet rules, so every sheet gets it: `.sheet { overscroll-behavior: contain }` and `.sheet-backdrop { touch-action: none }`. Checked in the pane: a wheel over the short sheet and over the backdrop leaves the page's scroll where it was.

## v613 (2026-11-06) — the cards sheet in the intro card's colour; the met line dropped
- Tom: no "The cards, as you met them." (just the list; the Known line stays, it says something), and the cards should look more like the intro cards. Each card now wears the intro card's gold label on top (Word, Phrase, or Sign: the present card's own reading, without NEW) and its headword in the gold box the new piece wears; the Good to know label in full text colour as on the card. Note: the reading is the card's, so cortado and copa say Phrase (their glosses carry a parenthesis), as their intro cards did.

## v612 (2026-11-06) — the cards' home on Learn, Tom's pick C, STAGED `cards-sheet`
- The session's drawer (the caret's) ends in one row, Read the cards, which opens a read-only sheet: title the session's name, the line "The cards, as you met them." (Known: "The cards. Marked Known, so they are not taught or reviewed."), then each card in the present card's dress, smaller: headword, gloss, context with the English under it, the Good to know note. The Spanish (headword or context) plays on tap. A word session's cards are its words; a sentence session's are its frame cards only; a sounds session has no foot. `_sessionCards`, `openCardsSheet` in screen-learn.js; `.peek-foot`, `.cs-*` in styles.css.
- Checked in the pane: Counter words Part 1 (seven cards, one note), Counter sentences (¿Me pone ___? only), Paying sentences marked Known (two cards, the Known line), Sounds you'll say (no foot); the foot never starts the session.
- For chat (ledger): the door is the drawer's foot, not the ring (chat's geometry had the ring at the right edge; it is at the left, and the right edge is the drawer's caret).

## v611 (2026-11-06) — chat's 11/06 rulings: the taxi example line and the once rule applied; the cards' home MOCKED
- 2026-11-06 — Chat: the 11/06 handoff answered (docs/rulings-1106.md): the taxi card's example line, the cards' home on Learn (the ring opens the session's cards sheet) with frame cards following the once rule, the door plates' key confirmed. Next for Code: apply; Tom ships by switch.
- Applied: the taxi card's example line is "A la estación, por favor. / To the train station, please." (under `reply-sets`, as the card is). Frame cards once on replay, STAGED `frame-cards-once` (composeSentences: a done session shows only cards whose frame has no met sentence; the card still leads its frame). The door plates' key stands as built.
- MOCKED, not built: dev/cards-home-options.html (Desktop copy cards-home-options.html). Chat placed the ring at the row's right edge; in the app the ring is at the LEFT and the right edge is the drawer's caret. A: the ring as the door (chat's ruling on the real row, an invisible third zone). B: the drawer grows into the cards (one door, no sheet). C: the drawer keeps its gist and ends in "Read the cards", opening chat's sheet (Code's pick). The sheet in two states (met; Known). Tom picks, then the build goes STAGED.
- Decisions line added.

## 2026-11-06 — handoff to chat (docs/chat-handoff-2026-11-06.md): short
- Two asks (the taxi card's example line; where the intro cards live after the first meeting, two rulings), one confirmation (the door plates' act keyed to the intake's adjective-forms question), four to-knows (v607 ships and the still-staged list; the carded-frame fix; the ceremony's ground; the 11/05b rulings applied). Sent early and short per Tom's 11/5 cadence rule.

## v610 (2026-11-06) — the ceremony's ground stays the flat navy: A/B/C retired
- Tom played the v609 options and Current still wins: the ground under the dials holds the flat navy for the whole ceremony, the top glow the light source, the corner candle waiting for Continue.
- Removed: the `.cer-ambient` layer and its CSS, the `amb-a/b/c` and `lit` classes and timers in `sessionEndCeremony`, the `sts_cer_ground` key (cleared on the next lab play). The Test Lab row is now a single "Play the session's end" button with the pretend result (4 new, 6 stronger, 1 restored).
- Ruling recorded in docs/decisions.md.

## v609 (2026-11-05) — the ceremony's ground, read right: the ambient tone, not the photo
- Tom's clarification of v608: not the photo. On Home the candle wash reaches the whole screen, so even away from the glow the ground is the navy warmed by a little gold; in the ceremony the candle is off and the ground is the flat navy. He wants the lower screen to move from that black to Home's ambient tone as the dials land, with the top glow staying the light source.
- Built: a `.cer-ambient` fill under the tint, filling in over 2.2s once the ceremony is lit (as readiness begins to tick), draining over 2.2s on Continue as the candle breathes in. Three strengths from the Test Lab: A the wash's far tail (5% gold), B its middle (9%), C nearer the glow (14%); the top glow holds in all three; the photo and the corner candle stay off until Continue. The v608 photo variants are retired (their CSS and body classes gone).
- Test Lab: Play the session's end, Current / A / B / C; the pick applies to the next real session's end too. Checked in the pane with transitions disabled: each state's end values right for all four, through the return.

## v608 (2026-11-05) — the ceremony's ground lightens: two options, played from the Test Lab
- Tom's thought: the dark could thin during the ceremony so it ends on Home's own ground, without the bottom-left light. Built as a saved choice (`sts_cer_ground`, Current by default) the ceremony reads, with three Test Lab buttons that play a fabricated session end on click (and the choice applies to the next real session's end until changed).
- **A:** as readiness begins to tick (700ms in; 300ms in the still ceremony), the photo comes back over 2.2s and the top glow fades with the dark, so the dials land on Home's ground. **B:** the same, but the glow holds at the top until Continue and drains as it does today. Both: the kicker and the facts gain a soft shadow over the photo; the corner candle still waits for Continue; the return keeps the photo up (the formation never takes it down and back). Current: unchanged.
- Checked in the pane with transitions disabled (the pane never advances motion): each state's end values are right for A, B, and Current, through the return to Home. The motion itself is for Tom's recording.

## v607 (2026-11-05) — SHIPPED on Tom's word: seven switches (eight flags)
- Tom's list: review by place (`review-places`), the exchange (`exchange-voices`), no door (`replay`), Learn tab Known (`learn-known`), chapter 2's Street, Shop, Help, and Paying (`sentences-3`, the four lessons' `staged` marks collapsed), the Stats tab (`stats` and `stats-record`, since the tab reads the record), pause and resume (`resume`).
- Checked as a non-staging user in the pane: the tab reads Stats with the hero and six place squares; all six place sessions in the deck and the rooms gone; By place on the Review sheet, By scenario retired; the Known swipe on Learn; Pause on the X sheet; the two-voice exchange.
- Still staged, Tom to call: reply-sets (chat's rewrite of every reply set, the four new sentences, the taxi card and its lines: the public Street is twelve items without them), dietary-variants, sentence-review, sheet-rows, readiness-arc, intake-known, retention-entry, grammar-reshow, ceremony-glow, ceremony-still; learn-reset-swipe and mic-check are lab-only by design.
- The public's stats record starts today: the Stats hero and totals show "Counting from Nov 5. Give it a week." until it fills.

## v606 (2026-11-05) — Test Lab cleaned; the door plates' act keyed to the intake's forms question
- **Lab rows retired (Tom: the settled ones):** the Stats hero ground buttons (solid, like the squares, is the only hero now; the `sts_hero_ground` override and `setHeroGround` are gone), the Home wash options (None / Halo / B / C, mocked 10/29, never picked; the `sts_home_wash` override and its CSS are gone), the old "measured exercise times" readout (the stats record readout is the one that matters; `state.telem` itself untouched).
- **Kept:** the staging switch and its per-feature list, fresh learner, make the asks due, make the sentences due, pretend a dietary selection, the intake's Known screen (while staged), the scenes readout with Play and Make ready (the only door to a scene), the journey simulator, the stats record readout and Clear, the Stats previews (Zero / One week / Four weeks), reset a lesson to never-seen.
- **Correction to v605:** the intake does ask a gender, as the adjective-forms question (-o forms / -a forms / neutral). The door plates' act is now keyed to it: -o plays Caballeros's act, -a plays Señoras's, neutral or unset plays neither (the plate, need, and wall still play). Checked in the pane: with -a, Señoras serves its act and Caballeros falls to its need question; the act's turn in a plate's rotation (`pf[k % pf.length]`) is why a given play may not show it.

## v605 (2026-11-05) — chat's evening rulings applied (docs/rulings-1105b.md)
- **Paying:** ¿Todo bien? glossed "How was everything?" (replies are glossed by speech act). The Está bien así card's note says "hand over the money"; the sentence's own note dropped, so it shows once.
- **Street:** the taxi card (Al hotel) leads its two a-lines, under `reply-sets` with them. The constitution's one-frame rule gains the taxi exception until chapter 3's transport session.
- **The carded frame leads, for real:** the v601 rule never held. The ¿Está ___? card's key kept the slot's underscores, so it matched no frame, and the builds were shuffled after the ordering anyway. Now the slot and its punctuation drop from the key, a card may name its frame outright (`frame: "a"`), and the carded frames' builds are pulled to the front after the shuffle, in card order. Checked on all six place sessions: card(s), then that frame's build.
- **Bathroom words:** aseos "restrooms" (Restrooms, to the right); servicios stays "bathrooms"; papel "toilet paper" with the context "No hay papel. / There's no toilet paper." and the tightened note.
- **Signs you'll read:** Caballeros and Señoras are full plates (place line, wall, need, note, act). The act is keyed to a gender on the profile (`act.gender`, m / f) and skipped when the profile has none. **The intake asks no gender today**, so the act is dormant for every learner until it does; noted for chat in the ledger.
- Chat's STATUS line (verbatim): 2026-11-05 (evening) — Chat: three asks and three confirmations answered (docs/rulings-1105b.md): the ¿Todo bien? gloss, the taxi card (block included), bathrooms/restrooms, the Está bien así card's note, the two door plates written, papel as toilet paper. Next for Code: apply; then Tom plays and ships by switch.

## v604 (2026-11-05) — Holding on the dial (option C)
- Tom's pick of the four placements: when no dial moved, the readiness dial's band chip reads Holding for the ceremony, in the chip's own dress but dim, and returns to its band (Fair, Low) on Continue. The ledger row "Holding." retires.

## v603 (2026-11-05) — a session opened again is the full rundown; the note comes back on repeated misses
- Tom opened Bathroom words after it gained five words and got four exercises over the three he had met: the chapter-1 replay drilled met words only, and the session composer itself taught only the new words. Now a chapter-one session opened again composes as the whole session in its own shapes: cards only for the words it gained since, every word on the board and at its rung, the listening board to close (`composeKitInterleaved` with `all`). Chapter 2 sessions already replayed whole. Practice keeps the depth drill.
- A sentence's Good to know shows again when the word has been missed twice in a row, and on every second miss after (`missRun`), on top of the first showing.

## v602 (2026-11-05) — Tom's play of the 11/05 run: six fixes
- **Paying:** "Está bien así." gets a card beside ¿Me cobra?'s, shown first, the sentence still in the ladder (Quédese con la vuelta rides the card's note). "Son dos con cincuenta" is glossed "That's two fifty" like its siblings.
- **Two right answers never sit together.** A pick whose unseen side matches the answer's (servicios and aseos, both "bathrooms") is skipped, in the meaning picks and in the fill's choices.
- **The frame just introduced on a card leads the ladder** (the ¿Está? card was followed by the taxi line "Al hotel" and read as a jump).
- **The sentence's Good to know rides a review build too,** the first time the learner meets it, then retires for that word (`noteShown`). Tom met the Street sentences in review and never saw the está note.
- **papel** is glossed "paper (toilet paper)" with a note.
- For chat (ledger): "¿Todo bien?" as the reply to asking for the check; a card for the taxi lines' frame (A ___, por favor); the Bathroom glosses; the Holding placement mocked for Tom.

## v601 (2026-11-05) — chat's 11/05 rulings, part three: the grammar note again (STAGED `grammar-reshow`)
- The two Street sentences carry their GOOD TO KNOW (v599). Now, when a build's only wrong taps are the adverb, or a typed answer's only fault is that one moved word, and the word is lejos or cerca, the reveal shows the note again with chat's line above it: "Only the order was off. With está, lejos comes first." / "With hay, cerca comes last." Any other miss leaves the reveal as it was.

## v600 (2026-11-05) — chat's 11/05 rulings, part two: Known as a flag, Retention's entry, the ear's hearings
- **Known writes no history.** Marking Known sets the session's flag and nothing else; Remove Known clears it. Scoring reads the flag: full Coverage credit, out of Retention (`knownItemIds` in engine.js), never reviewed (`_practicePick`), out of a place's Stats score. The first Known's fabricated records (four seens, a streak of three, a year's interval, pinned) are cleaned once at boot: a record that was nothing but that goes; a real record loses the pin and comes due. `itemStrength` no longer has a pinned rule.
- **A word enters Retention at its first review** (STAGED `retention-entry`): a review answer marks the word `reviewed`; until then it counts for Coverage only. Words met before the switch arrived enter as reviewed (one-time migration). Misses stay in. The Readiness dip after a session of new words goes away.
- **The ear's hearings, counted silently:** every play of a listening beat's speaker counts (`run.slotPlays`); the stats record keeps, per day, first-hear right answers (`fh`) and replays beyond the first play (`rp`). Nothing on screen; the weighting (first-hear full step, replay half) waits on chat's "when you are ready."
- The constitution gains the listening line under THE METHOD.

## v599 (2026-11-05) — chat's 11/05 rulings, part one: the words and the data
- Chat answered the eighteen-item handoff (docs/rulings-1105.md). Applied here: the tip line "El cambio, para la propina." retired as unattested, replaced by "Está bien así." (frame esta, note on la vuelta vs cambio, three replies); the old pack's "¿Me cobra, por favor?" glossed "Will you charge me, please?"; the está and hay GOOD TO KNOW notes on the Street's ¿Está lejos la estación? and ¿Hay una farmacia cerca?; Bathroom words rebuilt to chat's table (servicios with its note, aseos, baño, al fondo as the heard answer, la llave, papel with "Papel, por favor." since hay is unmet in chapter 1, solo clientes, fuera de servicio), Caballeros and Señoras seated in Signs you'll read as door plates (the line says ten signs); Stats: "pulling it down", "No sessions in the last 14 days.", the Solid line under the sheet title, and the hero and TOTALS now count answers from the stats record (never the word cards), with the dated totals line; the place sheet's rows "23 words and sentences" and "Known"; the X's sheet Keep going / Pause / Quit with chat's body; the tile's "It picks up where you left off."; By scenario retires with By place; the still ceremony says "Holding."
- Deviations for chat: ocupado and libre are NOT repeated in Bathroom words (Signs you'll read has held Libre and Ocupado with their plates since 9/20; the ids would collide), so the session is eight items, not ten; Caballeros and Señoras were not in Signs you'll read before, they are now.
- Still to apply (part two): Known as a flag, Retention's entry at first review, the silent speaker-tap count; (part three) the grammar re-show on a misplaced adverb.

2026-11-05 — Chat: eighteen items from the 11/05 handoff ruled and written (docs/rulings-1105.md): Known as a flag out of Retention; Retention entry at first review; Momentum stands; one answer per beat and done-by-play confirmed; listening's purpose (no falling blocks, first-hear weighting later); "Holding."; the está/hay notes; ¿Me cobra? = Will you charge me?; the tip line replaced by Está bien así; Stats lines (average); review-by-place and pause words; Tap; Bathroom words to ten; mappings confirmed; the hero counts answers only.

## v598 (2026-11-05) — the still ceremony (STAGED `ceremony-still`)
- Tom's recording: Bathroom words ended with all three dials up at once, Street words with the full performance. The difference was the July rule: when no dial's rounded number changed, the ceremony skipped Act 1 (a delta on a still dial reads as a contradiction). Bathroom words is five words, four of them signs, so nothing moved a point. Staged: the entrance runs the same either way; the ticks and deltas still wait for a change. The brisker dissolve for a still session stays.
- For chat: a line for the still case ("Holding." or the like) under the facts, if the voice wants one; and Bathroom words reads thin (five items, four read-only signs): fold the four signs into Signs you'll read and seat El baño with the Table words?

## v597 (2026-11-05) — the ceremony's light from the top only
- Tom: no light from the bottom-left corner. The candle stays hidden during the ceremony again; the icon's light at the top is the only light. The ground beneath is the tabs' navy (`--bg`), checked against the Learn tab.

## v596 (2026-11-05) — the ceremony's glow (STAGED `ceremony-glow`): the icon's candle, on the tabs' ground
- Tom's pick from the mocks: C, the app icon's own light at the top of the ceremony (the splash and the icon share it). With it, the ground fix Tom asked for: the candle beneath stays lit during the ceremony, so it sits on the same ground as the tabs instead of near black. Light theme gets the candle at half strength. Dark-theme tint rules took a specificity bump so the staged class wins.

## v595 (2026-11-05) — the bubble's fade lifts at the end of the scroll
- Tom: at the bottom of the list the fade still said "more below". The bubble watches its own scroll and drops the fade once the last row is fully in view.

## v594 (2026-11-04) — the words bubble shows it scrolls (option D)
- When the list overflows, the bubble's bottom fades over its last line and its height is set so the last visible row is cut mid-way; a short list is untouched. Tom's pick of the two mocks.

## v593 (2026-11-04) — the played Sounds row wears Known's gold check
- Tom: not a green check used once; the gold disc Known uses, without the tint or the K. The one-off green disc retired.

## v592 (2026-11-04) — the tile's words bubble stops above the tab bar and scrolls inside
- Tom, on the bubble mocks: keep the bubble, never let it run under the tab bar, scroll inside it. The bubble's height is capped at the gap between its top and the tab bar (12px clear) and it scrolls inside; words and sentences alike.

## v591 (2026-11-04) — Tom's evening notes: eight fixes
- **The exchange's breath.** 700 ms between your line and their reply, so two people are heard.
- **Second chance retired** (STAGED replay): a miss is never re-served in the session; it comes back through review a day sooner (the SRS already sets a missed word's interval to one day).
- **The month and the week count a session on the local day it was played.** Session stamps are UTC, so a 7 pm session landed on tomorrow's cell.
- **A chapter session is done only by being played** (STAGED replay): words met in sentences or review no longer mark Counter words 2 or Words you'll hear as done, so the tile stops skipping them.
- **The typed answer shows in full.** An input cannot wrap; on reveal a wrapping twin takes its place and its state.
- **The English cue never names the Spanish answer.** "A caña, please." over "Una ___, por favor." now reads "A beer, please." (the word's own English stands in).
- **The number chips** take the press class instead of :active (iOS kept :active until the next touch, so the grid shifted on every tap).
- **Sounds you'll say** wears a done check on its Learn row once played. **The keypad's direction** reads Tap, not Say (nothing is spoken; chat's word to confirm).

## v590 (2026-11-04) — review by place (STAGED `review-places`) and pause-and-resume (STAGED `resume`)
- **By place.** The Review sheet gains a By place row above By scenario; its sheet lists the six places with the Stats score and how many words and sentences there are to draw from; a place not met waits dim. The Learn tab's Topics view becomes the same six places as rows (the topic row dress, score bar, Not yet / Known / Strong / Fair / Low), each a review door. A tap runs the depth drill over the place's met items, weakest first. Copy is Code's draft for chat.
- **Pause and resume.** The X's sheet, mid-session, now reads "Leave the session?" with Keep going, Pause (come back later), and Quit. Pause keeps the session's beats with their items as ids (`_serializeQs`), revived from the index on resume (`_reviveQs`), so it picks up at the same beat with the same forms. Home's tile puts a paused session first, "Continue: Counter sentences", "12 of 31 done", until the day ends; a new day drops it. Quit still starts fresh.

## v589 (2026-11-04) — the exchange, heard (STAGED `exchange-voices`)
- Tom: in They answer nobody reads the written question once the reply plays. Staged: your line is spoken first in your voice, then their reply in a second Spanish voice; slow slows the reply only; the replay plays the exchange again; after the answer, the played line replays their reply in their voice. The written YOU SAID line stays.
- audio.js `voiceFor(lang, who)`: the learner's voice prefers Mónica / Paulina / Jorge, never Apple's novelty voices (Eddy, Flo, Grandma, Grandpa, Reed and kin, which sit first in the list on a Mac and exist on iOS 17); "them" prefers the other gender in the same accent, then any other Spanish voice, else the same voice at a lower pitch.

## v588 (2026-11-04) — four small fixes and one set a day
- The YOU SAID line's question mark no longer wraps alone: a hairline mark keeps the punctuation glued to it (¿ before, ?!., after).
- A review never serves the same reply twice in one play: the exchange's "heard" memory is now one per review composition (it was one per sentence, so Ahora mismo came up twice running).
- No ligatures anywhere (the joined f and i in "fifty").
- The destination's clock line keeps the same distance from the Review row whether or not a whisper sits between.
- ONE SET A DAY (STAGED `replay`, Tom): once a review has run today (`state.reviewSetDay`), the "Bring back today's 8" tile gives way to the next recommendation; Practice still serves another set; a queue of thirty earns a second set. Verified in the pane.

## v587 (2026-11-03) — the rooms retire; no "The weld" in review; the review bubble wraps
- Tom met "THE WELD · The waiter passes close · SAY IT IN SPANISH" in a review: a machine weld over a ROOM item (room-asking-1, the old chapter-2 rooms, still seated after the places and still on Learn). The 10/24 ruling said the rooms retire with the last place; Paying exists (sentences-3), so the rooms now leave chapter 2 and the deck when sentences-3 is on (engine.js `_chapterFlowDeck`). Their phrases live on as place sentences; their history stays harmlessly on the records.
- A framed phrase that still reaches review (the old chapters 3 and 4 carry frames) comes back as the sentence built from its English, anchored, typed once climbed (STAGED replay); the machine weld and its header are no longer served in review. The machine_drill renderer keeps its header for a machine session, if one is ever played.
- Home's review tile: the words bubble wrapped nothing (the hint bubble's nowrap), so long sentences ran off the phone's edge. The tile's bubble now wraps, the English dropping to its own line at the right when it must.

## v586 (2026-11-03) — the replay is the whole session (STAGED `replay`)
- Tom: a second pass should be the full session, with its variants for chapter 2, not the eight weakest. The depth picker takes `all` (no cap, weakest first); a chapter-1 word session replays every met word in chapter one's shapes (two forms each, the board to close), scaffolded first when mostly faded. A chapter-2 session (asks, places, replies) replays through its own composer: the whole session, no primer, the exchange's replies rotating (the heard list first), a dietary line in its variant. The lap is no longer the all-holding case.

## v585 (2026-11-03) — the countdown retires as a tile mode (STAGED `replay`)
- Tom still saw "8 days out. Drill your essentials." after v584: it fired because he had words due, which was the mode's rule (one due word inside 14 days = two weeks of that tile, over everything else). Now, staged, the tile inside 14 days follows the same priority as any other day (a scene, a divergence, a backlog of fifteen, a momentum dip, the next session, the speed round); the trip header above it already counts the days. The old mode stays on the off-switch. Verified in the pane: eight days out with six words due, the tile reads "Start: First words"; with staging off, the old line.

## v584 (2026-11-03) — NO DOOR (STAGED `replay`): the replay straight in, chapter-1 words in chapter-1 shapes, the countdown on the review's pick
- Tom: the second pass of a session and the final-weeks countdown were old content. Both ran the generic depth-drill forms over chapter-1 words (a meaning pick, a typed translation, a fill), the shapes from before the chapter rebuild; the return door was a screen in front of that. Tom: no door; and the rehearsal idea (a scripted place a day inside 14 days) withdrawn: the review reads the learner.
- `startLesson` on a completed session → `startReplay`: all holding → the lap; some slipping → the depth drill over the session's met words, weakest first; most faded → scaffolded first. The door stays in the code off-switch.
- `_ch1ReviewForms`: a plain chapter-1 word comes back through `kitRungFor` (finish the sentence while weak, listen and build, build the sentence, typed once climbed); once solid (≥55) and a met place sentence carries it, the sentence's build from English serves first with the word CREDITED (`q.credit`, graded in finishGrade), then the ear build on its own (chat's refit step two, 10/28). `_composeDepth` closes with the listening board over the words that came back. Asks and sentences keep their own review forms.
- The countdown (Home, ≤14 days): the tile serves the backlog only; with nothing due it reads the learner as on any other day. The "everything seen" heap is gone.

## v583 (2026-11-02) — the Stats hero card ships solid, like the squares
- Tom's pick from the seven lab settings: the card takes the squares' own ground and border over the photo, no glass. The default is 100 (the lab buttons stay for now); a phone that chose another setting keeps it until it picks again.

## v582 (2026-11-02) — the Test Lab's hero row wraps
- Tom could not see "Solid, like the squares": `.lab-btns` never wrapped, so the seventh button sat past the phone's right edge (and 18% at it). That row now wraps, three to a line, the solid button on a line of its own.

## v581 (2026-11-02) — the Learn photo retired; a "Solid, like the squares" setting for the hero card
- Tom, after one look: the photo does not suit Learn. The mount, the `learn-photo` switch, and its CSS are gone (noted as RETIRED in config.js). The tab order stays: the photo marks the two tabs that look at the trip from above, Home and Stats.
- Test Lab: a seventh hero button, "Solid, like the squares" (100%): the card drops its glass and takes the squares' own ground and border, the caption and line back in the page's dim colour. Kept in localStorage with the rest.

## v580 (2026-11-02) — Learn under the photo (STAGED `learn-photo`); the hero card's ground tunable in the Test Lab
- Tom, on the live capture: ship the photo for Learn and see. `renderLearn` mounts Home's atmosphere when staged; the Learn title goes white with Home's shadow; the Journey / Topics / Phrases bar frosts (dark glass, blur). nav.js tears the photo down off-tab as before.
- The Stats hero card's ground is now `--st-hero-ground` (42% shipped). Test Lab: 70 / 55 / 42 / 30 / 18 / 0 percent buttons, kept in localStorage, applied at load; each tap shows the four-weeks preview so the card reads over the photo at once.

## v579 (2026-11-02) — every sheet drags down; no pause; the Stats hero card more see-through
- Tom: the Stats sheets paused on a drag down, and the Review sheet (Home's Practice chooser) could not be dragged at all. The drag moves to ui.js as one document-level handler for any `.sheet-wrap .sheet` (the Stats sheets, the Review chooser, the dial sheets, the quit sheet): starts only when the sheet's own scroll is at the top and the finger moves down; follows the finger; past 90px it slides the rest of the way out from where the finger left it (the pause was the sheet holding its dragged position while the scrim faded) and the wrap is removed; else it snaps back. The Stats sheets keep their scrim touch-close.
- The hero card over the photo: the card's ground drops from 78% to 42% with a lighter blur; the caption and the small line go white with a shadow so they read on the photo.

## v578 (2026-11-02) — Stats under Spain's photo (Tom's colour B)
- Tom wanted more colour on Stats; of the two mocks (the photo inside the hero card, or behind the top of the page as on Home) he chose B. `renderStats` mounts Home's own atmosphere (`setHomeAtmo`: the hero photo crowning the top, masked into the ground, the lit topbar); nav.js already tears it down off-tab. The page title goes white with Home's text shadow; the hero card frosts over the photo (the card's ground at 78% with a blur). Nothing else on the page changes.

## v577 (2026-11-02) — the Stats sheets close by a drag down and by a touch on the scrim
- Tom: the place sheet and the month sheet did not come down on a drag or a tap outside. The app's sheets never had a drag-to-close (Home's dials close on the scrim's click only); chat's §6 assumed one. `_stSheetClose` (screen-stats.js): the scrim closes on click and on touchend; a touch drag down on the sheet follows the finger when the sheet's own scroll is at the top (a long sheet still scrolls) and closes past 90px, else snaps back. Verified in the pane with synthetic touches. Offered for the app's other sheets in the ledger.

## v576 (2026-11-02) — THE STATS TAB (STAGED `stats`): the page on the record
- New module screen-stats.js (index.html + sw.js); `renderProgress` dispatches to it when staged, the tab bar says Stats. Order: the hero in a card (the rate over the last 14 days from the session records, the all-time rate and the window's counts under it; a dash and "Your first session sets this." at zero) · PLACES (six squares, Phosphor coffee / fork-knife / signpost / shopping-bag / first-aid-kit / credit-card now in ui.js PH; the score = the mean strength of every met item the place carries: chapter-1 words from the sessions named for it (Counter words 1+2, Table words + Bathroom words, Street words + Signs, Help words, Paying words) plus its chapter-2 sentences; Not yet; Known when every session of the place is marked Known; the Solid light (B7) when every session carries `solid`, the state not yet built) · TIME (seven bars of session minutes, today last, the month sheet behind: a grid paged back to the first timed day, blank before it, today outlined) · BY EXERCISE (rate per kind over 14 days, the change in points against the 56 days before the window when the window holds 20 and the usual 50; steady = 2 or fewer) · BEST SESSIONS (perfect, timed sessions with an expected time, top five by time under: "35 s under", "8 s over"; the columns right count bold, time, date) · TOTALS · TRIPS · the zero line.
- The place sheet (tap a square): sentences low first with their strength, words low first, What you hear (the place's replies, Heard or Not yet; no strength until the reply record). Rows under the fade line in the warm colour. A Known or Not yet place says so.
- While nothing qualifies, BY EXERCISE and BEST SESSIONS show "Counting from {the record's first day}. Give it a week."; a window with no answers but a record behind it says "Nothing in the last 14 days." (Code's line).
- Review: a sentence missed three times running (`missRun` on the learn record, srs.js) goes first in its next review, silently (`_practicePick`).
- Test Lab: Zero · One week · Four weeks previews (chat's scripted numbers; squares and the time block say they are previews). Verified in the pane: the real page at zero, the Counter sheet, the month, the three previews, dark and light.
- For chat (ledger): the hero's exercise counts come from the session records, which count every beat including the word cards, so rates run high; the What you hear rows carry Heard / Not yet rather than a strength; the Solid tag on the sheet title is Code's.

## v575 (2026-11-02) — the stats record counts the typed rung as Typing
- Tom's first readout showed Listening and Building but no Typing: the typed rung of a sentence session is a weld answered by typing (`inputForm: "typed"`, or climbed at render by `_inputClimbed`), so it was counted as Building. `statKind` now mirrors the renderer's rule: a weld is Listening when it followed its audio, Typing when it is typed, Building otherwise. Machine-drill cues keep Building whatever their input (the drill decides per cue; the old rooms).

## v574 (2026-11-02) — THE STATS RECORD (STAGED `stats-record`): the data under the Stats tab
- Chat's 11/2 rulings (docs/handoff-stats-1102.md) and Tom's calls (Stats; the card hero; TIME under PLACES; the Solid mark = the icon's light with the gold ring; the best line = columns, right count bold; guard b) are recorded. The page is mocked (dev/stats-options.html) and waits on this record.
- New module stats.js (index.html + sw.js): every graded answer → `state.stats[day][kind]` {n, ok, ms}; kinds Listening / Picking / Building / Typing from `q.type` (the ear build counts as Listening; present, encore, say_it, the sound cards are not answers). `_recordSlotTime(q, ok)` now carries the result at all eight call sites. Each finished session gains `ms` (duration, from `run.t0`) and `exp` (the expected time: the learner's own mean per kind, fixed as the session starts, summed over the session's answers; only when every kind played had 20 answers before). `stats` joins DEST_FIELDS (trip snapshot/restore defaults) and `mergeTrip` (union by day; a day on both sides keeps the fuller kind count per kind, never summed).
- The guard (Tom, b): fabricated progress (simMode) and lab-launched runs (`run.lab`) never write; staged play does. Test Lab: the record's readout and "Clear my stats record" (wipes the record and the sessions' ms/exp).
- Verified in the pane: the kinds, the ignored types, the expected time (26 picks at a 2.0 s mean → a two-pick session expects 4.1 s), the merge, the readout, the clear. Next: the Stats page (STAGED `stats`) on this record; chat checks the kind mapping and the chapter-1 session-to-place mapping (in the handoff).

## v573 (2026-11-01) — the readiness arc under its dial (STAGED `readiness-arc`); the Progress brief
- Tom: the readiness chart did not exist after tapping the Trip Readiness dial. The dial's sheet now ends with the score's 30-day arc (the existing `trendBlock`, as Momentum and Retention's sheets already have), under the driver bars and the moves line; Progress will stop repeating Home's number. Files: screen-home.js, config.js.
- The Progress tab's role settled (Tom 11/1) and a brief written for chat: docs/chat-brief-2026-11-01-progress.md. Nothing on the tab changes until chat rules and Tom reviews the mocks.

## v572 (2026-11-01) — chat's reply sets, the floor, the Known screen (STAGED `reply-sets`, `intake-known`)
- Chat's handoff docs/handoff-reply-sets-1101.md built. DATA (`replies2` on 60 sentences, read when `reply-sets` is on; four new sentences carry `staged: "reply-sets"`): every set to the rule (three meanings, two the sentence's own, one stock at most); the Table's "Necesito un taxi, por favor." (re-homed), the Street's driver lines "Al hotel, por favor." and "A la estación, por favor." (frame `a`), the Shop's "¿Puedo pagar con tarjeta aquí?"; chocolate's variants for dairy, nuts, peanuts, eggs, soy; la estación = "the train station" in chapter 1 too (live). The pack lists its eleven `stockReplies` (registered on CONTENT.spain).
- ENGINE, the floor (`_pickReply` in lesson.js): rarest-first stands; a stock reply owed to a place (never heard through any of its sentences) is heard once, commonest first; a play spends at most half its exchanges on owed stock replies (Code's deviation: a place carries up to seven and has five to seven exchanges, so the whole floor cannot fit one play; the rest come through review, whose exchange may spend one); no reply twice in one play; a sentence's own replies rotate (its `heard` keys first). The reply heard rides the sentence's learn record as `heard` (finishGrade), the floor's memory, and the seed for the reply record later.
- THE INTAKE (`intake-known`): after the grammar question, "Already know some Spanish?" with chat's line and Got it, in the level quiz's place; Test Lab button "Show the intake's Known screen" renders it and returns to Profile.
- Verified in the pane: a fresh Counter play hears three stock and three own replies across six exchanges; with every stock reply already heard, five plays pick own replies only, none twice; a due ¿Puedo pagar con tarjeta? review hears its owed Sí, claro; the Known screen's copy and its return. Files: curriculum.js, engine.js, lesson.js, screen-onboarding.js, screen-settings.js, config.js, docs.

## v571 (2026-10-31) — the known tap's full line, lower-case known
- Tom meant the lower-case k, not a shorter line: the tap reads "Marked known. Swipe left to remove it." again. File: screen-learn.js.

## v570 (2026-10-31) — the known tap says "Marked known"; toasts centred
- Tom: the known row's tap line is just "Marked known"; every toast's text is centred (the pill was centred on the screen, a wrapped second line was not). Files: screen-learn.js, styles.css.

## v569 (2026-10-31) — Remove Known; a known row does not start
- Tom: the K is capital (Remove Known; toast "Known removed"). A known row no longer starts its session on a tap (the learner said not to teach it): the tap shows "Marked Known. Swipe left to remove it.", the row does not press, the peek arrow and the swipe still work. Files: screen-learn.js, styles.css.

## v568 (2026-10-31) — Remove known; the intake's auto-seeding retired
- Tom: the swipe's undo reads Remove known (toast: "known removed"). The intake's level quiz no longer seeds two or three stages as played (`seedPlacement` removed from engine.js and the onboarding's finish): everyone starts at zero and marks what they know on the Learn tab. Records seeded before today keep their `seeded` flag and stay as they are (a deletion would not survive the cloud union). For chat (ledger): intake copy on how Known works, and the earned "settled" state (same check, a whisper at the review's close, the ceremony kept for a chapter). Files: screen-learn.js, screen-onboarding.js, engine.js, CLAUDE.md, docs.

## v567 (2026-10-31) — Known survived the session, not the app close
- Tom: a Known mark reset every time the app closed. Cause: the boot pull's `_mergeLessons` rebuilt every session record as `{stars, at}` only, so `known` (and the intake's `seeded`) fell off while the items stayed pinned. The merge now keeps the fresher record's other fields (tie → this device). File: cloud.js.

## v566 (2026-10-30) — the KNOWN row wears F2
- Tom chose F2 of dev/known-row-options-3.html: the card tinted gold (a 10% wash, a 45% gold edge), the strength ring replaced by a gold disc with a check, a small square K (20px) beside the title, the meta line plain; the KNOWN pill is gone. A check glyph joins the icon set. Files: screen-learn.js, styles.css, ui.js.

## v565 (2026-10-30) — Known's undo is "Add back"
- Tom: Forget was the wrong word; the session goes back into the deck. The swipe's undo now reads Add back (toast: "added back"). The row's look is still being chosen (mocks dev/known-row-options-2/3.html). File: screen-learn.js.

## v564 (2026-10-29) — the halo, lighter
- Tom: the dark halo read as a cloud. Both lab halos are now a mid grey at a fraction of the reach: Halo 3px at 75% and 9px at 40%, Halo wider 4px at 85% and 12px at 50%, the least shading that lifts the letters. File: styles.css.

## v563 (2026-10-29) — KNOWN (STAGED `learn-known`): mark a session known from the Learn swipe
- Tom: ship the mark-sessions-known tool. Swipe a Learn row left and the first action is Known (gold): the session counts as done, every word in it is pinned at full strength (`pinned` on the learn record, `itemStrength` returns 100, `_practicePick` skips it) and never reviewed, and the row wears a KNOWN tag. Swipe a known row and the action reads Forget: the pin comes off, the words return to the review queue due today with their history, and a done-mark that Known created is removed. Per session, never per word. Reset stays beside it when the lab's swipe switch is on. Files: screen-learn.js, srs.js, lesson.js, styles.css, config.js.
- **Entry points, Tom's question:** the intake's quick check still seeds "some" → chapter 1 met and "confident" → chapters 1 and 2; Code's recommendation is to retire that seeding once Known ships, start everyone at zero, and let Known be the only way to skip (a refresh learner plays the whole course; a learner who already owns a session marks it). Decision pending.

## v562 (2026-10-29) — the dark halo on Spain and the countdown
- Tom: not a stripe or a block; what the wordmark wears in white, a glow that follows the letters, but dark. Lab options are now Halo (two black drop-shadows, 6px and 16px, on the trip block; the outline and soft text shadow step back) and Halo, wider (8/22/40px), with B and C kept for comparison; A and A stronger retired. Files: styles.css, screen-settings.js, screen-home.js.

## v561 (2026-10-29) — the wash only behind Spain and the countdown
- Tom: a wash only behind the left block, darker right behind it, blending into no wash. Lab option A is now that (a tight ellipse on the left, 48% at the heart, nothing by its edge), with "A, stronger" (62%) beside it; B and C stay for comparison. Files: styles.css, screen-settings.js, screen-home.js.

## v560 (2026-10-29) — the exchange hears the sentence's own reply first
- Tom: Un momento, Ahora mismo, and the like answer every session after the asks. Counted: Un momento on 18 of chapter 2's sentences, Ahora mismo on 16 (Help carries both on half its lines). The exchange now picks each sentence's RAREST reply across the pack's sentences (the one only that ask gets), falling to a stock answer only where a sentence has nothing of its own; the no-twins pass prefers the rarest unused alternative too; review's exchange does the same. The writing side (chat): reply sets with at most one stock answer and two of the sentence's own, logged. File: lesson.js.

## v559 (2026-10-29) — the ceremony holds one light; the return is the arrival
- Tom's recording (20-57): two glows on THAT'S THE SESSION, the tint's at the top and the candle's in the bottom-left corner. The candle (the app's one light, a fixed layer) was never in the ceremony's hidden set; it is now, fading with the world. On Continue, Home comes back through the launch's own formation (twilight, breathing: everything rises together, the dials never dim, the tile's pulse as the corner light leaves its apex, the candle breathing in from the bottom left last) instead of the one-breath fade of 10/8. The formation is now a function (`runHomeFormation` in ui.js) the splash and the ceremony share. Files: ui.js, screen-home.js, styles.css.

## v558 (2026-10-29) — the ceremony's stray top bar; the photo's wash in the Test Lab
- **The bug** (Tom's screenshot, "occasionally"): the top bar, the flame, and the language chip showed over the dials during THAT'S THE SESSION. The top bar, the atmo, and the tab bar persist between renders, and the previous ceremony's return had left `cer-back` on them; under `in-ceremony` that class means "visible". The ceremony now strips every `cer-back` as it begins. screen-home.js.
- **Test Lab:** "Home: the photo's wash", None / A / B / C from mock dev/trip-block-options-2.html (A a soft wash behind the trip block only; B the photo settling into a translucent wash from the block down, Oura's; C the same lighter). The choice is a lab preference (localStorage `sts_home_wash`), applied as a body class on every Home render; the wash is the Home's own ::before under its content. Files: screen-home.js, screen-settings.js, styles.css.

## v557 (2026-10-29) — the correction sheet: accents unmarked, a word out of place named as such
- Tom's screenshots: "estacion", "donde", "esta" were underlined (accent slips, which pass in silence in the reveal since v529 but were still marked on the sheet), and "la metro entrada" against "la entrada del metro" reported metro as missing when it was typed in the wrong place. The sheet no longer marks an accent slip. A word that is both extra and missing is a word out of place: it wears a dotted line where typed, its right place shows in red, and the line under the phrase says "Out of place: metro." with only the truly missing words under "Missing". Files: lesson.js, styles.css.

## v556 (2026-10-29) — one fuse for every sentence; the green sized before it draws
- Tom's recording (19-49): the green drew at the stage's full width and then jumped back to the row's width (the width was set at 550ms, after the draw had begun at 350ms), and "Quiero una tapa para dos." fused in a blink while "Para mí, pan con tomate." grew (the v554 snap for a fuse that would re-wrap). Now: every build animates the same way, no snap; the finished layout is read from the hidden clone at the tap and each row's green is sized from it before it starts to draw; the settled row is read once more at 600ms as a safety. A sentence whose tiles wrap but whose words do not will move its last word up a row once, during the growth, as the approved 19-33 fuse would. File: lesson.js.

## v555 (2026-10-29) — the growth is back
- Tom's recording (07-49), measured against 19-33: the approved fuse grows over about 0.35s (the text's left edge walks in, the letters grow); v554 jumped in one frame. Cause: v554 measured the final row count by toggling the fused classes on the live row, which started the transitions from the fused state, so nothing was left to animate. The measurement now happens on a hidden clone; the live row only ever gets `fused` once, from the tile state, and the growth plays as approved. The snap for a fuse that would re-wrap is unchanged. File: lesson.js.

## v554 (2026-10-28) — no word changes rows twice at the fuse
- Tom's recording (22-30), measured: on ¿Me pone un cortado para llevar? "llevar" moved up at +0.25s as the gap closed, then back down at +0.55s when the dressed, wider words arrived. Now the words dress AT the tap (final widths from the first frame), and the final layout is measured before anything moves: if closing the gap would change the row count, the row snaps to its final shape at the tap (the chrome still dissolves, nothing slides through a re-wrap); if the rows hold, the gap closes as approved in the 19-33 recording. Files: lesson.js, styles.css.

## v553 (2026-10-28) — the shaped wrong option, finished
- v552 excluded the asks from the pool and held a slot frame to the same word count, so a frame like Call ___ found no match and fell back to a random meaning. The asks are in the pool and a frame with a slot takes any other frame with a slot of the same kind (question or not). Checked: ¿Me pone? → Do you have ___? / Could you bring me ___?; Llame a → I need ___ / I want ___; ¿Está? → Is there ___? / Can I ___?; Para mí → I need ___; esto → bread / the change; ¿Me cobra? → Can I pay, please?. File: lesson.js.

## v552 (2026-10-28) — the card's wrong option has the same shape
- Tom (the esto card: "this" against "Chicken or pasta?"): the meaning check's other option is now another item's English of the same kind: a word against a word, a frame with a slot against a frame with a slot, a question against a question, within a word of the same length; the session's own items first, then the pack. An ask's wrong option stays another ask; chunked cards keep their gloss distractor. `_shapedDistractor` in lesson.js. Also answered: esto is not met before the Shop in the live chapters (it lives only in the old chapter 3 rooms), so its card stays.

## v551 (2026-10-28) — the Street's two taxi asks leave
- Tom: who do you say "I need a taxi, please" to? Nobody on the street: it is said to a receptionist, a waiter, or the person at a rank, people who can call one. Both Necesito taxi lines leave the Street (eleven sentences, five frames). The driver's own lines stay: ¿Está libre? and ¿Cuánto cuesta el taxi al hotel?. For chat: "Necesito un taxi, por favor." belongs where someone can call one (the Table, after the meal, or a hotel-desk session), and the Street may want the driver's "Al hotel, por favor." File: curriculum.js.

## v550 (2026-10-28) — the green line "too wide": the first-row line under a one-row sentence
- Tom: not too long, too wide. Cause: the second-row line was decided at the tap from the padded tiles' height, and the tiles wrapped to two rows where the fused sentence fits on one (¿Cuánto cuesta el taxi al hotel?); the first-row line then sat flush under the single row, right against the main line, a 5px band. The second-row line is now decided once the words have dressed, from the fused rows themselves, and removed if the sentence settled on one row. File: lesson.js.

## v549 (2026-10-28) — Tom's Street play: the exit, the station, libre, the long green line
- **The green line "bigger than normal"** on ¿Cuánto cuesta el taxi al hotel?: the sentence wraps with one word on the second row, and the row's sweep ran the stage's full width under that one word; the reveal also appended a second full-width sweep on top of the fuse's. Each row's green now runs the width of that row's words (fitted at the fuse and again when the words dress), and the reveal adds no second sweep when one exists. lesson.js.
- **"¿Dónde está la salida?" leaves the Street** (Tom: not a street question; Salida is a sign you read inside). Street is thirteen sentences.
- **la estación is "the train station"** in the Street's English, hints, near misses, and Help's reply, so a learner never takes it for the metro (el metro is its own word). Chapter 1's card still says "the station"; flagged for chat.
- **¿Está libre?** is "Are you free?" (to a taxi driver), hint "Are you / está · free? / libre", near misses "Are you taken?" and "Is it far?" ("Is it open?" was as right as the answer, and "Is it free?" read as no cost). Files: curriculum.js, lesson.js.

## v548 (2026-10-28) — the dietary slot table reaches the engine
- v547's generator read the slot words from the registered pack, which copies named fields from the curriculum and did not carry `dietarySlots`; it does now. Checked in the pane with pretend selections: shellfish gives ¿Tiene algo sin marisco? / ¿Hay tapas sin marisco? / ¿Hay algo sin marisco en la carta? / ¿Tiene tapas sin marisco? (the pan line's swap), vegetarian gives the sin carne forms with the base tapas line unchanged, nuts gives frutos secos in all four. File: engine.js.

## v547 (2026-10-28) — STREET, SHOP, HELP, PAYING (STAGED `sentences-3`) + the dietary variants (STAGED `dietary-variants`)
- Chat's handoff (tripfluent-place-sentences-1028.md) built: four place sessions in the Table's shape, each with its place frame's card: ¿Está ___? (Street; reused by Shop and Paying), esto (Shop), Llame a ___ (Help), ¿Me cobra? (Paying). Counts: Street 14, Shop 10, Help 12, Paying 11 sentences. Code's deviation: ¿Puedo pagar con tarjeta? (Shop) and ¿Puedo pagar en efectivo? (Paying) are out, since the Counter already owns both lines and an item lives in one session (one phrase, one id, one history; a second seat would re-home the Counter's). Flagged for chat.
- **The dietary variants:** a base line marked `dietary` (the Counter's ¿Tiene algo sin gluten? and ¿Hay tapas sin carne?, the Table's ¿Hay algo sin gluten en la carta? and ¿Tiene pan sin gluten?) is served, to a learner with a matching allergy or need (the first of the intake's selections that applies), as the same sentence with the slot word in place; es, en, hint pieces, and near misses are swapped by the engine (`variant` in `_chapterFlowDeck`), replies stay; a near miss that would equal the variant's own English flips to "with"; the pan line swaps to ¿Tiene tapas sin ___? for shellfish, fish, peanuts, and vegetarian. The slot words are pack data (`dietarySlots`). The variant is its own item. Everyone else gets the base line.
- **Test Lab:** "Pretend a dietary selection" (None / Shellfish / Nuts / Dairy / Eggs / Fish / Vegetarian; rebuilds the deck) and "Make the sentences due" (Tom's catch: the sentence-review switch changes the FORM of a review, not whether a sentence is due; a sentence played today is not due for days). Files: curriculum.js, engine.js, config.js, screen-settings.js.

## v546 (2026-10-28) — the review refit, step one: a place sentence comes back as itself (STAGED `sentence-review`)
- A due sentence from a place session (its item carries `sentence: true` and its `place` from the engine) is reviewed in the forms it was met in, with its place named: a near-miss meaning pick while weak (strength under 55), then the build from its English with the HINT, or the cold typed lap once it is solid (40 and up), then the exchange (you said it, they answer, pick what it meant). Never a translation card or a word exercise. `_sentenceReviewForms` in lesson.js, hooked in `_practiceForms` behind the switch; Practice's line no longer counts a place sentence as a machine phrase. Next step of the refit: a solid chapter-1 word reviewed inside a met sentence that carries it. Also: the brief for chat (docs/chat-brief-2026-10-28.md) for Street, Shop, Help, Paying, and the dietary variants. Files: lesson.js, engine.js, config.js.

## v545 (2026-10-28) — TABLE SENTENCES + the Counter amendment SHIPPED
- Tom: "table and counter is good". `sentences-2` leaves the STAGED map; the Table and the Counter's ¿Me pone? lines are live for everyone; the two outgoing Counter lines are deleted; the Counter's examples are Quiero · ¿Me pone? · ¿Tiene? · café · caña · tapas. STAGED now: mic-check (parked), learn-reset-swipe (lab), sheet-rows. Files: curriculum.js, config.js, docs/app-today.md.

## v544 (2026-10-28) — the fuse as Tom approved it; the splash wordmark back to the pale fills
- Tom's two recordings compared frame by frame: 19-33 (the approved look) keeps the tiles in their rows, dissolves the chrome and closes the gap in place, then dresses the words; 20-12 (the ghosts) carried a whole second row up into the first when the sentence fit one line, and read as a different design. The in-place fuse is restored (the one-run and ghost versions are retired); a wrapped sentence gets a second green sweep under its first row; the row keeps a layer from the start (the rise cure). The splash wordmark is back to the pale fills (Tom: never mind). Files: lesson.js, styles.css.

## v543 (2026-10-28) — the splash's wordmark in Home's colours
- Tom: the splash's wordmark should match the one at Home's top left. The splash had the pale dark-theme fills (#c8d2f5 / #7aa6db); Home over the lit photo wears the brand's navy and blue (#1c275e Trip, #4a7fc1 fluent). The splash now wears those. File: styles.css.

## v542 (2026-10-28) — the ghosts land to the pixel
- The ghost's 1px border, transparent at the end, still inset its text a pixel from the run's glyphs; its width now goes to 0 on the way. Measured: every ghost's text ends exactly on its word in the run (seven words, two rows). File: styles.css.

## v541 (2026-10-28) — the fuse's crossing is back; What they say back retires
- Tom: v539 lost the tiles-grow-into-the-words transition. Now the final run is laid out at once (so no hop), kept invisible for 450ms while a GHOST of each tile, on a fixed layer over the stage, travels from where the tile stood to where its word sits in the run, shedding the tile's chrome and growing to the line's size on the way; then the run shows, the ghosts go, the green draws. The ghosts' end boxes are the run's own per-word glyph boxes (measured from the text), so the swap is invisible.
- **What they say back · Part 1 retired** (never live): its beat is the exchange inside each place session. Coverage check: every reply it taught is heard in a Counter or Table exchange except ¿Con leche?, which rides chapter 1's con leche card. The `replies-1` entry and flag are gone; `composeReplies` stays as dead code for now. Files: lesson.js, styles.css, curriculum.js, config.js.

## v540 (2026-10-28) — the one-point rise after the fuse
- Tom's second recording (19-49), measured frame by frame with a Swift tracker (no ffmpeg on this Mac): the hop v539 fixed was real and gone (the wrap no longer changes), but a second, smaller one remained: 0.7s after the fuse every row of text rose 3 video px (1pt) and at 1.0s dropped back, in both examples (frames 482/524/543 and 1008/1050/1069). Those times are the reveal's fade (the grown's 300ms transform and opacity transition, two frames after the 700ms resolve). The fused row sat at a fractional offset (half the band's pitch minus 19px), so the re-raster snapped it a pixel and handed it back: the layer-handoff hop of 10/2 and 10/17 again. Cure: the offset rounded to whole pixels (`round(nearest, …, 1px)`) and `will-change: transform` on the fused row, so it keeps a layer from the start. File: styles.css. Tool: scratchpad track.swift (per-frame bands of bright rows in a y range).

## v539 (2026-10-28) — the sentence fuses once; splash-mark SHIPPED; no ¿Puedo? at the Table
- **The hop in Tom's recording** (words shifting as the green came in): measured in the pane. The fused flex row (gap 5px, lowercase tiles) wrapped "fuera" onto line one; the dressed run of text (spaces, capitals) wrapped it onto line two; the swap at 550ms moved it. On the ruled band the sentence now takes its final form at the tap: tiles out, the dressed run in its final place, the green drawing under each line 350ms later. One layout, once. The gaps-close choreography is retired for band builds (the scenes keep the old fuse).
- **splash-mark SHIPPED** on Tom's word: the splash's lighthouse wears the icon's colours for everyone.
- **No ¿Puedo? at the Table** (Tom: in Spain the terminal comes to the table; nobody asks). The Table is fourteen sentences in six frames. Files: lesson.js, styles.css, config.js, curriculum.js.

## v538 (2026-10-28) — the splash's lighthouse in the icon's colours (STAGED `splash-mark`); Progress thoughts logged
- Tom: match the splash's lighthouse to the app icon. `lighthouse(h, { icon: true })` draws the icon's mark (blues swapped: light tower, dark bands; beams and lantern in #e6c62a at full strength); the splash uses it under the switch, every other lighthouse keeps the shipped mark. Mock: dev/splash-mark-options.html (the icon beside the splash as shipped and with the icon's mark). Tom's Progress-tab thoughts logged in the ledger for a later discussion. Files: ui.js, config.js.

## v537 (2026-10-28) — chapter 2 is "The sentences that get things done"
- Tom: chapter 2's name on Learn and its door is "The sentences that get things done" (was "Your first sentences"); its line "The primary ways to ask for what you need, built on the words you learned in chapter 1." The asks keep their name (Quiero and Necesito are requests). Chapters 3 and 4 keep their old names until their own redraw. Files: curriculum.js, engine.js, docs.

## v536 (2026-10-28) — the Quiero register note moves to the ask's card
- Tom asked whether the Table's "Quiero is not rude" note is needed. It is a register note, the kind the rule keeps, but it belongs where Quiero is first met: the Quiero card in The asks · Part 1 (live), which had no note. Moved there; the Table sentence carries none. File: curriculum.js.

## v535 (2026-10-28) — no twin replies back to back
- Tom (the Table): "Sí, claro" and "Claro" came back to back in the exchanges. A reply's core is the reply without its yes or no (Sí, claro / Claro; Sí, hay / No hay; Un momento / Sí, un momento are one core each). Each sentence now prefers a reply no other exchange in the session is using, and the order never puts the same core twice in a row. 300 test compositions of the Table: no adjacent twins, one repeated core in total. The Counter and the underline are good on Tom's word. File: lesson.js.

## v534 (2026-10-27) — one green line per row
- Tom (the phone): the per-word strips still showed gaps. The fused sentence on the ruled band is now ONE run of text in one span (spaces inside it), and the green is a text underline on that span: one unbroken line per row, through every space, drawing in by colour. Files: lesson.js, styles.css.

## v533 (2026-10-27) — the ¿Me pone? card, shorter
- Tom: the pone/pones sentence is cut. The card's GOOD TO KNOW is "An ask built for the bar. The barman asks you ¿Qué le pongo?, and ¿Me pone? is your side of the same verb." (The tú form is not shown anywhere now; the usted-mouth / tú-ear rule stays in the constitution for a place where it earns a line.) File: curriculum.js.

## v532 (2026-10-27) — the Para mí card in Tom's words
- "The Spain way to order in a restaurant. When the waiter comes round, each person says Para mí and then the dish, no verb." File: curriculum.js.

## v531 (2026-10-27) — the Para mí card
- Tom: the Table's place frame gets an intro card, like ¿Me pone? at the Counter: "Para mí, ___ / For me, ___", the context line "Para mí, una copa de vino.", and the GOOD TO KNOW on why it matters at a restaurant ("The table's way to order. When the waiter comes round, each person says Para mí and then the dish, no verb. It is how a table orders in Spain, and it is what the waiter is waiting to hear."). The pan con tomate sentence's note is removed (the card says it once). Rule now general: a place frame opens its session with a card. File: curriculum.js.

## v530 (2026-10-27) — the green under each line, done properly
- v529's underline broke between words: Chrome paints no text decoration over a space at the end of an inline box, and the tile's 10px radius clipped a background strip's ends into tapers. Now the fused words carry no spaces (a <wbr> between them keeps the line breaking), each word's right padding is the gap, the green is a background strip on the word's box with no radius, so it runs unbroken through the gaps, and it draws in from the left. The Browser pane was hidden for the last checks, so the final look is confirmed by geometry, not by a screenshot: Tom's phone is the judge. File: lesson.js, styles.css.

## v529 (2026-10-27) — Tom's Table play: the place on every sentence rung, the green under each line, the hairline bug, fewer tidbits
- **The place on every sentence rung.** A sentence item now carries its session's `place` (engine `own`, new and reused objects alike), and the build, ear build, and typed rungs put it in the direction in the accent colour ("BUILD THE SENTENCE · AT THE TABLE"), as the exchange already did. In review the same rung shows the same place, since it rides the item. Tom's catch: some rungs had the context and others did not.
- **The green under each line.** On the ruled band a wrapped sentence had its green line under the second row only. Once dressed, the fused row becomes lines of text (the space inside each word, so the underline runs through it), sitting on the band's lines (line-height = the band's pitch, nudged to keep the text in place), and the green is an underline every line carries, drawing in by colour. The scenes' builds keep the sweep. Measured: line one on the band's first rule, line two on its second.
- **The hairline bug** (Tom's screenshot: raw `pan class="hl"…` in the YOU SAID line): the marks were inserted one by one into the HTML, so "pan" matched inside its own `<span>`. The marks are now found on the plain text and the HTML built once.
- **Accent slips pass in silence**; only a letter slip is named in the Spelling line (Tom: mí typed mi is not a misspelling).
- **Fewer tidbits.** The Table's terrace, side-plate, and English-menu notes are gone (Tom: not necessary, and opinion); Quiero's por-favor note and Para mí's note stay, since they teach language. "¿Puedo pagar en la mesa?" (odd at the table) is now "¿Puedo pagar aquí?" (Can I pay here?), aquí heard in Aquí tiene. Idea parked for chat: a small icon for a tidbit worth keeping, instead of a line. Files: lesson.js, engine.js, styles.css, curriculum.js.

## v528 (2026-10-27) — the ¿Me pone? sentence carries no note
- Tom: the card says it once; the sentence's short note is removed. Rule: a place frame's register note lives on its card only. File: curriculum.js.

## v527 (2026-10-27) — the ¿Me pone? card in plain English; chapter 2's line
- Tom: the card's GOOD TO KNOW now reads "An ask built for the bar. The barman asks you ¿Qué le pongo?, and ¿Me pone? is your side of the same verb. Say pone, not pones: pones is the casual form for a friend, and pone is the polite one, always right with a stranger." ("Both directions" and "nobody minds" are gone; pones is the tú form, not a plural.) The first ¿Me pone? sentence's note is the short form of the same. Chapter 2's line on Learn: "The primary ways to ask, built on the words you learned in chapter 1." Files: curriculum.js, docs/chapter2-cues.md.

## v526 (2026-10-27) — typed answers judged word by word; the ¿Me pone? card
- Tom's screenshots: "beunos dias. me puede traer un zumo" and "hola. queiro cafe con leche" were struck through whole. (1) A typed sentence is now judged a WORD at a time (`judgeWords` in srs.js): a word may slip (an accent, one letter, two letters swapped; short words must be exact) and the answer counts; a wrong, extra, or missing word fails. (2) The slip is called out: a correct answer with slips shows a Spelling line in the reveal, the typed word struck and the right one beside it (beunos → Buenos, dias → días). (3) The correction sheet marks the attempt word by word: a slipped word underlined, an extra word struck, a missing word in red (the first screenshot is still a miss, "un" was missing, and now says "One word missing: un."). `gradeTyped` → `finishGrade(…, words)` → `showCorrection(…, words)` / `resolveCorrect(…, { slips })`.
- The Counter session (with sentences-2) opens on an intro card for ¿Me pone ___? (`card: true` item: the frame, its English, ¿Me pone una caña? as the context line, the usted/tú GOOD TO KNOW). A card is never a sentence of the ladder, never counted on the Learn row, never recorded for review. The sentence's own note is trimmed to the mirror of ¿Qué le pongo?. Files: srs.js, lesson.js, screen-learn.js, curriculum.js, styles.css.

## v525 (2026-10-27) — TABLE SENTENCES (STAGED `sentences-2`) + the Counter amendment; the warm white glow is the arrival's light
- Chat's handoff (tripfluent-handoff-table-1027.md, Tom-passed) built in full. **Table sentences** (`sent-table`, staged `sentences-2`): fifteen sentences in seven frames (¿Hay? ×3, ¿Me puede traer? ×3, Quiero ×2, Para mí ×2, ¿Tiene? ×3, ¿Puedo? ×1, ¿Dónde está? ×1; chat's handoff said fourteen, the block holds fifteen), the line "How to get a table, order, and ask for what you need at the table.", six examples, four GOOD TO KNOW notes. Para mí is the table's own place frame. Deviation, per chat's own flag: pescado is profile-keyed (allergies: fish), so "Quiero una tapa de pescado." is "Quiero una tapa para dos." and "Para mí, el pescado." is "Para mí, pan con tomate." (tomate a cognate; chat's note kept, reworded "For me, then the dish").
- **The Counter amendment rides the same flag:** ¿Me pone un cortado para llevar? and ¿Me pone una caña, por favor? (frame `me pone`, `staged: "sentences-2"`, the usted/tú GOOD TO KNOW on the first) come in; "Quiero un cortado para llevar." and "¿Me puede traer la cuenta?" carry `until: "sentences-2"`, so they leave when the flag is live. The Counter's examples change to Quiero · ¿Me pone? · ¿Tiene? · café · caña · tapas at ship time (an item field cannot be flag-aware without engine work; noted). Croissant's note now ends "which is how it sounds" (live).
- **Engine:** a frame with ONE sentence runs build + exchange only (no ear build, no near-miss pick, no typed lap), so the Table's single-sentence frames do not run one line five times. `composeSentences`.
- **Pack rules** in the context pack: tools/export-pack-state.mjs writes a "Pack rules" block (place frames; Spain's poner; Mexico's ¿Me da? / ¿Qué le doy?; never-taught forms) at the top of each pack-state file. decisions.md carries chat's three entries. The constitution gains the place-frames law under the item's journey.
- **The arrival's light:** Tom chose E, the warm white glow. The shipped flood is now E's recipe (a warm white heart to a deep brown rim, the swell to 48 times so the screen is covered with the gradient on it). The Test Lab's flood row and the F/G recipes are retired; the mocks stay in dev/. Files: curriculum.js, lesson.js, config.js, styles.css, screen-settings.js, tools/export-pack-state.mjs, docs.

2026-10-27 — Chat: Table sentences written (sentences-2 to stage) + Counter amended with the bar's own frame (¿Me pone?) + place-frame ruling + Spain/Mexico poner rule. Next from chat, in order: Paying (with ¿Me cobra?; prices wait for Numbermachine), Street, Shop, Help.

## v524 (2026-10-26) — Counter sentences SHIPPED
- Tom: "counter sentences is good". `sentences-1` leaves the STAGED map; the session is live for everyone. The ledger closes with a handoff section (what is live, the rulings since the last pull, the writing wanted: Table first) and goes to chat now. Files: config.js, docs/app-today.md, docs/chat-ledger.md.

## v523 (2026-10-26) — the tapas reply
- Tom: "Dentro, sí" was no answer to ¿Hay tapas sin carne? (a slip copied from the table line). Now "Solo con carne" (Only with meat), the counter's real negative, met words. File: curriculum.js.

## v522 (2026-10-26) — the glows reach the corners
- Tom, twice: the glows still did not cover the screen. The real cause: the flood is a 34px circle, so its disc reaches only 17px x scale from the centre; at 32 times that is 544px, short of a tall phone's far corner (~700px). v521's opaque rim could not help what the disc never reached. The swell now goes to 48 times (E, F) or 44 (G), past every corner, and the gradient's stops are compressed so the deep brown arrives by the screen's edge. File: styles.css.

## v521 (2026-10-26) — the glows fill the screen at the end
- Tom: none of E/F/G filled the screen at the end. The rims faded to transparent over the black ground, so the corners stayed black. Every stop is now opaque and the rim a deep brown (E #2a1a0a, F #241408, G #1a1008); at 32 and 28 times the disc reaches past the far corner, so the screen is covered edge to edge with the gradient still on it when the daybreak takes over. File: styles.css.

## v520 (2026-10-26) — the flood as a glow with a real gradient: three new recipes in the lab
- Tom: not the orange; the glow shape yes; the warm white and amber read as one colour at the peak, wants dark parts in the white and light and dark parts in the amber. The flood's recipes now carry five stops from a bright heart to a dark rim and the swell stops at 32 or 28 times: E warm white glow, F amber glow with a light heart, G amber glow, deep. The lab row is As shipped / E / F / G; A-D retired. Files: styles.css, screen-settings.js.

## v519 (2026-10-26) — Test Lab: the flood of light in five colours
- Tom: buttons to try the flood recipes. Test Lab gains a row, "The arrival's flood of light", with As shipped / A warm white / B orange full / C orange glow / D amber glow; each replays the whole arrival with the flood in that recipe (`devReplayArrival(null, key)` adds `flood-<key>` to the splash; C and D swell to 38 times instead of 85 via `arr-flood-glow`). Nothing in the shipped arrival changes. Files: styles.css, ui.js, screen-settings.js.

## v518 (2026-10-26) — the way back to sound
- Tom: a clearer button to turn sound back on, and the escape should return when sound does. With sound off, every ear rung now carries "Turn sound back on" in the escape's own slot (the whisper above Continue); a tap restores the rung's ear form (the type or the listen-and-build it had before the swap, remembered at swap time) and re-renders it with "I can't listen right now" back. The session menu's button does the same. The exchange (They answer) now carries the escape too; it had none. The swapnote points at the line under the exercise instead of the session menu. File: lesson.js.

## v517 (2026-10-26) — chapter 2's line: the words you already know
- Tom: "The words you already know go in them." (was "already own"). Files: curriculum.js, docs/chapter2-cues.md.

## v516 (2026-10-26) — the silent exchange is a dialogue
- Tom chose A of dev/silent-reply-options.html: with sound off, the reply sits under YOU SAID as a second labelled line, THEY SAY, in the same dress (hear_pick's silent form labels the sentence THE LINE). The bare centred played-line is gone from this rung. The ¿Me trae? reminder stays as written (Tom). Files: lesson.js, styles.css.

## v515 (2026-10-25) — the table-inside reply says no first
- Tom: "Fuera, sí" (Outside, yes) is an odd answer to ¿Hay mesa dentro? A real one says no and then offers outside. Now "Dentro no, fuera sí" (Not inside. Outside, yes), all met words (pero is not met, so "No, pero fuera sí" waits). File: curriculum.js.

## v514 (2026-10-25) — "I can't listen right now" on a Counter ear build
- Tom: the escape on Counter sentences left no exercise. Cause: a sound-off ear build routed to the context-choice form (fill the blank in the word's context line), and a sentence has no context line, so the renderer threw on an undefined string and the screen stayed blank. Now a sound-off ear build of an item without a context line becomes the plain build from its English (cue, Hint, tiles); items with a context line keep the fill-the-blank form. File: lesson.js.

## v513 (2026-10-25) — the note under the second line; the session's note wins over a reused phrase's
- Tom's screenshot: the Counter's ¿Me puede traer la cuenta? showed an old note ("Me trae...? is the shorter version of the same ask. Both are right.") and it ran across the stage's second ruled line. Two causes. (1) The engine reuses a pack phrase the learner already holds as the same object, and carried only replies/hint/near/frame from the session; the old chapter 3 phrase's `note` showed. `own` now carries `note` too. (2) The GOOD TO KNOW line was placed from the built row's bottom, inside the ruled band. It now sits 14px under the band's second line (`#qbody.anchored .lines`), or under the row if that is lower. Files: engine.js, lesson.js.

## v512 (2026-10-25) — the card says it first, so it keeps "Keep in mind"
- The card is the first place the app says puede is the polite part, so "Remember" would be wrong there (Tom). The clash of two keeps is fixed on the first sentence: "...¿Me trae...?, so listen for it. Keep in mind that puede adds the politeness." The Counter reminder, which comes later, is where "remember" belongs; its line is Tom's call. File: curriculum.js.

## v511 (2026-10-25) — GOOD TO KNOW wears B2
- Tom chose B2 of dev/card-note-options-2.html: the label in full text colour, the line in the whisper grey, on cards and under built sentences alike. File: styles.css.

## v510 (2026-10-25) — the Counter reminder's last words
- Tom: "Keep an ear out for it." on the three ¿Me puede traer? reminders at the Counter. File: curriculum.js.

## v509 (2026-10-25) — the card line ends at the politeness
- Tom: the blurb ends "...puede adds the politeness." The over-polite tourist clause is cut. File: curriculum.js.

## v508 (2026-10-25) — GOOD TO KNOW: the aside's one dress
- Tom chose B of dev/card-note-options.html: a small label, GOOD TO KNOW, over the line in full text colour, no more secondary blue. Applied to a card's note (`.present-note`) and to a sentence's note in the reveal (`.res-note.gtk`, in the grown or under the built row). RESTORED's own note is untouched. The card's line now ends "Keep in mind that puede adds the politeness, and a slightly over-polite tourist is the best kind." Files: curriculum.js, lesson.js, styles.css.

## v507 (2026-10-25) — the ¿Me trae? note in Tom's words, and a reminder at the Counter
- The ask card's note is now Tom's: "You will also hear Spaniards say the shortened version, ¿Me trae...?, so keep an ear out for it. Though puede adds the politeness, and a slightly over-polite tourist is the best kind." The Counter's three ¿Me puede traer? sentences carry a one-line reminder ("Shortened on the street to ¿Me trae...? Keep an ear out.") under the built row. A sentence's note now rides the first build only, not the ear build or the typed lap, so a note shows once a session (croissant's too). Files: curriculum.js, lesson.js.

## v506 (2026-10-25) — ¿Me puede traer? tells you about ¿Me trae?
- Tom: the short form is what people say, so the learner should hear about it. The ask's intro card (asks-1, live) carries a note: "Spaniards often shorten this to ¿Me trae...? You will hear it. ¿Me puede traer...? is always safe to say." The ask itself stays the polite form (puede is the learner's politeness word across three asks; the bare form is a new verb shape they cannot build). Later: ¿Me trae la cuenta? as something heard in an exchange. File: curriculum.js.

## v505 (2026-10-25) — the exchange's replay sits clear of the gold lines
- Tom's screenshot: after the pick, the reply's speaker and line sat 4px under the YOU SAID line's hairlines. The played line under a YOU SAID line now has an 18px top margin (`.you-said + .played-line`); other listening rungs unchanged. File: styles.css.

## v504 (2026-10-25) — the sentence's note sits under the built row
- v503 put croissant's spelling note in the reveal above the built row; with the three-line hint open it ran into the sentence (the fit check measures the reveal against the answers, not the mid-screen row). On an anchored build with a `.build-answer` row, a sentence's note (`q.resNote`) now leaves the reveal and sits as its own line under the row (absolute, placed from the row's bottom, re-placed once the fuse's gap settles), fading in last. The row's sweep stays under the words. Files: lesson.js, styles.css.

## v503 (2026-10-25) — the croissant at the Counter (a cognate needs no card)
- Tom: croissant works in chapter 2 without a chapter 1 introduction, the word is the same. Ruling: a cognate is a met word; the sentence's hint carries it, the reveal's note gives the Spanish spelling. The third Hay line is now ¿Hay croissants de chocolate? (hint: Are there / hay · chocolate / de chocolate · croissants? / croissants; note: "Also spelled cruasán, and said the French way."; replies Sí, claro · No, solo normales · Un momento). ¿Hay pan para la mesa? is out of the Counter, kept for the Table session.
- Engine: `_sentenceBuild` carries an item's `note` as the reveal's note (`resNote`), on every build rung of that sentence; the reveal's fit check drops it when it does not fit.

## v502 (2026-10-25) — the preview's label is Examples; six words
- Tom: "Examples", not "For example", and six words, four felt light. Counter now previews Quiero · ¿Tiene? · ¿Puedo? · café · agua · tapas. Open with Tom: ¿Hay pan para la mesa? reads as a Table sentence (pan is a Table word); Code's proposed swap is ¿Hay café para llevar? at the Counter, pan carried to Table. No pastry word is met in chapter 1 (croissant and pasteles live in the old Coffee shop room), so adding one is a chapter 1 edit for chat.

## v501 (2026-10-25) — a sentence session's preview is the gist, not the list; the Oxford comma
- Tom (10/25): the Counter drawer and the Home bubble listed fourteen sentences, too long; mock C1 chosen (the pills of C2 are not tappable and look like controls). A sentence session (`sentences: true`) now previews as its summary line plus four example words: Learn drawer = ABOUT THIS SESSION, the line, FOR EXAMPLE, the words (label on its own line so no word orphans at phone width); Home bubble = FOR EXAMPLE and the words only, since the tile's sub already carries the line. Data: `line` + `examples` on sent-counter in curriculum.js ("How to order, listen, and respond at the counter." · Quiero, ¿Puedo?, café, agua).
- The Oxford comma is the app's rule from here (Tom): the summary line carries it; a scan of rendered strings found no other three-item list without it.
- Staged with `sentences-1`. Files: curriculum.js, screen-learn.js, screen-home.js, styles.css.

## v500 (2026-10-25) — the exchange's line wears the hint mark; two slim sentences lengthened
- Tom: ¿Hay pan? and ¿Hay tapas? too slim, now ¿Hay pan para la mesa? and ¿Hay tapas sin carne?; a hint on the exchange: the line you said wears the gold hairline on each piece (tap = its English), the app's hint mark, matched case-insensitively so the line keeps its own casing. The session preview for sentence sessions (purpose, frames, the beats, not every sentence) is under discussion.
