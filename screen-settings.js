/* ============================== PROFILE TAB (settings + account, §3.1) ============================== */
function renderSettings() { return renderProfile(); }   // gear removed; settings folded into the Profile tab
function renderProfile() {
  showTabbar("profile");
  clearFooter();
  const app = $("#app"); app.innerHTML = "";
  const wrap = el(`<div class="screen tab-screen settings"></div>`);
  wrap.appendChild(el(`<div class="screen-head"><h2>Profile</h2></div>`));

  // status tier stamp (§2.3) — full tier + nearest condition + archive live in Progress (§3.1)
  const tier = (typeof currentTier === "function") ? currentTier() : "Newcomer";
  wrap.appendChild(el(`<div class="profile-status">
    <div class="tier-name">${tier}</div>
    <div class="tier-sub">Your trips and status detail live in the Stats tab.</div>
  </div>`));

  // account
  if (state.account) {
    // truthful backup line: shows the LAST SUCCESSFUL push (or the error), never a promise
    const pushAgo = state.cloudLastPush ? (() => { const m = Math.round((Date.now() - state.cloudLastPush) / 60000);
      return m < 1 ? "just now" : m < 60 ? m + " min ago" : Math.round(m / 60) + " h ago"; })() : null;
    const pullAgo = state.cloudLastPull ? (() => { const m = Math.round((Date.now() - state.cloudLastPull) / 60000);
      return m < 1 ? "just now" : m < 60 ? m + " min ago" : Math.round(m / 60) + " h ago"; })() : null;
    const backupLine = (state.cloudLastPushError ? "backup FAILED: " + state.cloudLastPushError
      : pushAgo ? "backed up " + pushAgo : "no backup yet this session")
      + (pullAgo ? " · restored " + pullAgo : " · NOT RESTORED this session");
    const acct = el(`<div class="set-row"><div><div class="set-t">Account</div><div class="set-d">${state.account.email} · ${backupLine}</div></div>
      <button class="btn grey" id="logout" style="width:auto;padding:8px 14px;box-shadow:none">Log out</button></div>`);
    wrap.appendChild(acct);
    if (state.restoreDebug) {
      const rd = state.restoreDebug;
      const mins = Math.round((Date.now() - rd.at) / 60000);
      wrap.appendChild(el(`<div class="set-d" style="margin:2px 0 8px;font-size:11px">last restore ${mins < 1 ? "just now" : mins + " min ago"}: received ${rd.got} phrase records (${rd.gotKeys || "none"}), kept ${rd.kept}, ${rd.lessons} lessons</div>`));
    }
    // debugging + device-carry: the sync code was gated behind Groups; a signed-in user
    // can now copy it directly (it IS the vault address — keep private)
    if (state.cloud && state.cloud.playerId && state.cloud.secret) {
      const syncRow = el(`<div class="set-row" style="cursor:pointer"><div><div class="set-t">Sync code</div><div class="set-d">Copy to move or inspect your backup. Keep it private.</div></div><span class="chev">${icon('caret-right',20)}</span></div>`);
      syncRow.addEventListener("click", () => { const code = state.cloud.playerId + "." + state.cloud.secret;
        if (navigator.clipboard) navigator.clipboard.writeText(code); toast("Sync code copied"); });
      wrap.appendChild(syncRow);
    }
    acct.querySelector("#logout").addEventListener("click", () => confirmSheet({ title: "Log out?", body: "Your progress stays on this device and in your account.", confirmLabel: "Log out", cancelLabel: "Stay signed in", onConfirm: () => { doLogout(); renderProfile(); } }));
  } else {
    const acct = el(`<div class="set-row" style="cursor:pointer;border-color:var(--accent-2)"><div><div class="set-t">Back up your progress</div><div class="set-d">Create an account so a reinstall never wipes your progress</div></div>
      <span class="chev">${icon('caret-right',20)}</span></div>`);
    acct.addEventListener("click", () => renderAuth("signup"));
    wrap.appendChild(acct);
  }

  const theme = state.theme || "system";
  const themeRow = el(`<div class="set-row"><div><div class="set-t">Appearance</div><div class="set-d">Theme</div></div>
    <div class="seg-toggle" id="theme-seg">
      ${["system", "light", "dark"].map(t => `<button class="seg ${theme === t ? "on" : ""}" data-t="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join("")}
    </div></div>`);
  wrap.appendChild(themeRow);
  themeRow.querySelectorAll(".seg").forEach(b => b.addEventListener("click", () => {
    state.theme = b.dataset.t; save(); applyTheme();
    themeRow.querySelectorAll(".seg").forEach(x => x.classList.toggle("on", x === b));
  }));

  const sound = el(`<div class="set-row"><div><div class="set-t">Success sounds</div><div class="set-d">Play a chime on correct answers</div></div>
    <button class="toggle ${state.sound ? "on" : ""}" id="snd"><i></i></button></div>`);
  wrap.appendChild(sound);

  const remRow = el(`<div class="set-row" style="cursor:pointer"><div><div class="set-t">Practice reminder</div><div class="set-d">${state.reminders.enabled ? `On · ${minToHHMM(state.reminders.morning)}` : "Honest nudges at a time you set"}</div></div>
    <span class="chev">${icon('caret-right',20)}</span></div>`);
  remRow.addEventListener("click", renderReminders);
  wrap.appendChild(remRow);
  const d2 = destInfo(state.profile && state.profile.destination);
  const tripsRow = el(`<div class="set-row" style="cursor:pointer"><div><div class="set-t">Your trips</div><div class="set-d">Active: ${d2.flag} ${d2.label} · switch destinations</div></div>
    <span class="chev">${icon('caret-right',20)}</span></div>`);
  tripsRow.addEventListener("click", renderTrips);
  wrap.appendChild(tripsRow);

  const grpRow = el(`<div class="set-row" style="cursor:pointer"><div><div class="set-t">Group mode</div><div class="set-d">${state.cloud && state.cloud.group ? "In group " + state.cloud.group : "In the Progress tab, share a code, compare strengths"}</div></div>
    <span class="chev">${icon('caret-right',20)}</span></div>`);
  grpRow.addEventListener("click", () => navTo("progress"));
  wrap.appendChild(grpRow);

  const editP = el(`<button class="btn grey" style="margin-top:20px">Edit trip profile</button>`);
  editP.addEventListener("click", renderProfileEdit);   // one screen, every selection, never the intake again (Tom 9/7-9)
  wrap.appendChild(editP);

  const reset = el(`<button class="btn btn--danger" style="margin-top:12px">Reset all progress</button>`);
  reset.addEventListener("click", () => confirmSheet({
    title: "Erase everything?", body: "All progress and your profile will be deleted. This can't be undone.",
    confirmLabel: "Erase everything", cancelLabel: "Cancel", danger: true,
    onConfirm: () => { state = Object.assign({}, DEFAULT_STATE); save(); rebuildDeck(); renderOnboarding(); }
  }));
  wrap.appendChild(reset);

  const ver = el(`<div class="app-version" id="app-version">Tripfluent</div>`);
    // THE SCENES (dev entry until the tilt wires the real one): play a scene with real state
  // STAGING (process change 9/8): unshipped increments live behind this switch until Tom's word
  const stg = el(`<div class="lab-row" style="border:1px solid var(--accent-2);border-radius:10px;padding:8px 10px;display:block"><label style="display:flex;justify-content:space-between;align-items:center"><span>Staging: play unshipped increments</span><input type="checkbox" id="lab-staging" ${stagingOn() ? "checked" : ""}></label><div id="lab-staged-list" style="margin-top:6px"></div></div>`);
  stg.querySelector("#lab-staging").addEventListener("change", e => { try { localStorage.setItem("sts_staging", e.target.checked ? "1" : "0"); } catch (_) {} toast(e.target.checked ? "Staging on: unshipped increments are live for you" : "Staging off"); applyLook(); renderProfile(); });
  // each staged feature has its own switch, so two shapes can be compared one at a time
  if (!Object.keys(STAGED).length) stg.querySelector("#lab-staged-list").appendChild(el(`<div class="set-d" style="margin-top:4px">Nothing staged right now.</div>`));
  Object.keys(STAGED).forEach(f => {
    const optIn = STAGED_OPT_IN.includes(f);
    const row = el(`<label class="set-d" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:4px"><span>${STAGED[f]}${optIn ? " (compare: off by default)" : ""}</span><input type="checkbox" ${isStaged(f) ? "checked" : ""} ${stagingOn() ? "" : "disabled"}></label>`);
    row.querySelector("input").addEventListener("change", e => { if (optIn) setStagedOn(f, e.target.checked); else setStagedOff(f, !e.target.checked); toast(`${f}: ${e.target.checked ? "on" : "off"}`); applyLook(); });
    stg.querySelector("#lab-staged-list").appendChild(row);
  });
  wrap.appendChild(lookFixesBox());   // what changed, each with a place to see it (Tom 12/1)
  wrap.appendChild(speedLogRow());   // the start, the freezes and the slow taps, as this phone measured them (Tom 12/14)
  wrap.appendChild(soundBenchRow());   // the ding, every way, timed on his phone (Tom 12/15: the Speed log named the ding)
  wrap.appendChild(posReadoutRow());   // where the phone itself puts each block of a session screen (Tom 12/14)
  wrap.appendChild(returnAgainRow());   // the return screens, again (Tom 12/13)
  { const tl = tripLengthRow(); if (tl) wrap.appendChild(tl); }   // the last trip's real length (Tom 12/13)
  wrap.appendChild(statsAsOfRow());   // Stats as it stood on the day the trip began; up here, where Tom looks (12/9: he never found it at the foot of the page)
  wrap.appendChild(stg);
  // SOUND CHECK (Tom 11/27): on iOS 27, with the silent switch on, the chime plays and the voice does not. Six buttons, each one way of
  // making a sound, and under them what the phone answered. A measuring tool for Tom's phone: it changes nothing in a session.
  {
    const as = navigator.audioSession, ss = window._sndSess, hasV = "speechSynthesis" in window;
    const sess = () => as ? `${as.type}${as.state ? "/" + as.state : ""}` : "no session";
    const sc = el(`<div class="lab-row" style="border:1px solid var(--accent-2);border-radius:10px;padding:8px 10px;display:block;margin-top:8px"><div style="font-weight:700">Sound check · ${APP_BUILD}</div>
      <div class="set-d" style="margin-top:4px">Put the phone on silent. Tap each button, wait for it to finish, and note which ones you hear. Then screenshot this box.</div>
      <div id="sc-btns" style="margin-top:6px"></div>
      <div class="set-d" id="sc-log" style="margin-top:6px">Sound session: ${as ? `now ${sess()} · at load ${ss && ss.load || "none"}` : "this browser does not offer it"}</div></div>`);
    const log = sc.querySelector("#sc-log");
    const row = n => { const d = el(`<div></div>`); log.appendChild(d); return t => { d.textContent = `${n}: ${t}`; }; };
    // one spoken line, with what the phone reports about it: whether it started, when it ended, and the sound session at each point
    const sayIt = (n, before, after) => {
      const put = row(n), t0 = performance.now(), sec = () => ((performance.now() - t0) / 1000).toFixed(1) + "s", parts = [];
      const add = t => { parts.push(t); put(parts.join(" · ")); };
      if (!hasV) return add("this browser has no voice");
      try { if (before) before(); } catch (e) { add("refused: " + (e && e.message)); }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance("Una mesa para dos, por favor."), lang = (typeof activePack === "function" ? activePack().tts : "es-ES"), v = voiceFor(lang);
      u.lang = lang; if (v) u.voice = v; u.rate = 0.9;
      let done = false; const end = t => { if (done) return; done = true; add(t); if (after) { try { after(); } catch (e) {} } };
      u.onstart = () => add(`started ${sec()}, ${sess()}`);
      u.onend = () => end(`ended ${sec()}`);
      u.onerror = e => end(`error ${e && e.error} at ${sec()}`);
      add(`asked, ${sess()}`);
      speechSynthesis.speak(u);
      setTimeout(() => end("no end reported after 8s"), 8000);
    };
    // the clip for button 4: two seconds of a 20Hz tone far below hearing, looped. Rendered here, never in a session (audio.js forbids a keeper there)
    let under = null;
    try { _renderClip([[20, 0, 1.9, "sine", 0.001]], 2).then(a => { a.loop = true; under = a; }); } catch (e) {}
    const tests = [
      ["1 · The chime", () => { const put = row(1), c = _clips.correct; if (!c) return put("no clip"); c.currentTime = 0; c.play().then(() => put(`played, ${sess()}`)).catch(e => put("refused: " + (e && e.message))); }],
      ["2 · The voice, as the app says it today", () => sayIt(2)],
      ["3 · The voice, asking for media sound in this tap", () => sayIt(3, () => { if (as) as.type = "playback"; })],
      ["4 · The voice, with a silent clip playing under it", () => sayIt(4, () => { if (as) as.type = "playback"; if (under) under.play().catch(() => {}); }, () => { if (under) { under.pause(); under.currentTime = 0; } })],
      ["5 · The voice, the phone choosing the kind of sound", () => sayIt(5, () => { if (as) as.type = "auto"; }, () => { if (as) as.type = "playback"; })],
      ["6 · The chime, then the voice", () => { const c = _clips.correct; if (c) { c.currentTime = 0; c.play().catch(() => {}); } setTimeout(() => sayIt(6), 600); }]
    ];
    tests.forEach(([label, fn]) => { const b = el(`<button class="btn-quiet" style="display:block;margin:4px 0;text-align:left">${label}</button>`); b.addEventListener("click", fn); sc.querySelector("#sc-btns").appendChild(b); });
    wrap.appendChild(sc);
  }
  // the session's end, played with a fabricated result (Tom 11/5; the v609 ground options retired 11/6, Current won)
  const cerBtn = el(`<button class="btn-quiet" style="margin:6px 0 10px">Play the session's end (a pretend result: 4 new, 6 stronger, 1 restored)</button>`);
  cerBtn.addEventListener("click", () => {
    try { localStorage.removeItem("sts_cer_ground"); } catch (e) {}   // the retired v609 pick, cleared if it is still there
    const s = state.scoresCache || computeScores();
    const before = { readiness: Math.max(0, (s.readiness || 0) - 3), momentum: Math.max(0, (s.momentum || 0) - 6), retention: s.retention };
    renderHome({ ceremony: { before, after: { readiness: s.readiness, momentum: s.momentum, retention: s.retention }, facts: { newN: 4, stronger: 6, restored: 1, soloed: 0 } } });
  });
  wrap.appendChild(cerBtn);
  // THE TRIP BATCHES (Tom 11/17): play one batch by itself, only what it added or changed, nothing recorded
  if (typeof TRIP_BATCHES !== "undefined" && TRIP_BATCHES.length) {
    const tb = el(`<div class="lab-row" style="display:block;margin:6px 0 10px"><div class="lab-lbl" style="margin-bottom:6px">Trip batches: play only what a batch added or changed, back to back. Nothing is recorded. A batch still on its switch needs staging on.</div><div style="display:flex;flex-wrap:wrap;gap:6px"></div></div>`);
    TRIP_BATCHES.forEach(b => {
      const live = isStaged(b.key), waiting = (b.key in STAGED);
      const btn = el(`<button class="btn-quiet" style="margin:0${live ? "" : ";opacity:.5"}">${b.label}${waiting ? "" : " (shipped)"}</button>`);
      btn.addEventListener("click", () => startBatchPreview(b.key));
      tb.lastElementChild.appendChild(btn);
    });
    wrap.appendChild(tb);
  }
  const fresh = el(`<button class="btn-quiet" style="margin:6px 0 10px">Start over as a fresh learner (keeps your profile)</button>`);
  fresh.addEventListener("click", () => { state.learn = {}; state.lessons = {}; state.chapterDoors = []; save(); rebuildDeck(); toast("Fresh learner: nothing met, nothing done"); renderProfile(); });
  wrap.appendChild(fresh);
  // the asks, made due (Tom 10/23): the situation-in-review switch only shows when an ask is DUE, and a freshly played ask is not; this
  // puts every met ask on the review queue so Practice's Recommended serves it now
  const dueAsks = el(`<button class="btn-quiet" style="margin:0 0 10px">Make the asks due (to see them come back as situations)</button>`);
  dueAsks.addEventListener("click", () => {
    const asks = (DECK ? DECK.stages : []).flatMap(st => st.lessons).filter(l => l.asks).flatMap(l => l.items || []);
    let n = 0;
    // the DUE date only (Tom 11/6): the old form also rewrote lastSeen, lastCorrect, and the interval, which is what strength reads, so one press
    // sank every ask to nothing and Retention with it
    asks.forEach(it => { if (!it.id) return; const st = state.learn[it.id]; if (!st || !st.exposures) return; st.due = daysAgoStr(1); n++; });
    save(); toast(n ? `${n} asks are due: open Review, Recommended` : "No asks met yet: play The asks first"); renderProfile();
  });
  wrap.appendChild(dueAsks);
  // the place sentences, made due (Tom 10/28): a sentence played today is not due for days; this puts every met Counter/Table sentence on the review queue
  const dueSent = el(`<button class="btn-quiet" style="margin:0 0 10px">Make the sentences due (to see a place sentence come back in review)</button>`);
  dueSent.addEventListener("click", () => {
    const sents = (ALL_ITEMS || []).filter(it => it.sentence && it.id);
    let n = 0;
    sents.forEach(it => { const st = state.learn[it.id]; if (!st || !st.exposures) return; st.due = daysAgoStr(1); n++; });   // the DUE date only (Tom 11/6; see the asks button)
    save(); toast(n ? `${n} sentences are due: open Practice` : "No place sentence met yet: play the Counter or the Table first"); renderProfile();
  });
  wrap.appendChild(dueSent);
  // pretend a dietary selection (Tom 10/28): to see the dietary variants without re-onboarding
  const dietRow = el(`<div class="lab-row" style="display:block;margin:0 0 10px"><div class="lab-lbl" style="margin-bottom:6px">Pretend a dietary selection (rebuilds the deck)</div><div style="display:flex;flex-wrap:wrap;gap:6px"></div></div>`);
  // the pretend writes the real profile, so the first press keeps your own selection and "Mine" puts it back (Tom's own gluten-free must survive a look at Celiac)
  const DIET_NEEDS = ["vegetarian", "gluten_free", "celiac", "lactose_free"];
  const dietMine = () => { try { return JSON.parse(localStorage.getItem("sts_lab_diet") || "null"); } catch (e) { return null; } };
  // TWO AXES (Tom 11/18: an allergy button cleared his gluten-free and the dietary session vanished): a need button sets the dietary need and
  // leaves the allergy; an allergy button sets the allergy and leaves the need; None clears both; Mine puts your own back. The label says what is on.
  const dietNow = () => { const p = state.profile || {}; const n = (p.needs || []).filter(x => DIET_NEEDS.includes(x)).map(x => x.replace("_", "-")), al = (p.allergies || []); return n.concat(al).join(" + ") || "no dietary selection"; };
  dietRow.querySelector(".lab-lbl").textContent = `Pretend a dietary selection (rebuilds the deck). Now: ${dietNow()}${dietMine() ? " (pretending; Mine puts yours back)" : ""}`;
  [["mine", "Mine"], ["", "None"], ["gluten_free", "Gluten-free"], ["celiac", "Celiac"], ["lactose_free", "Lactose-free"], ["vegetarian", "Vegetarian"], ["no_allergy", "No allergy"], ["shellfish", "Shellfish"], ["nuts", "Nuts"], ["dairy", "Dairy"], ["eggs", "Eggs"], ["fish", "Fish"]].forEach(([k, label]) => {
    const b = el(`<button class="btn-quiet" style="margin:0">${label}</button>`);
    b.addEventListener("click", () => {
      state.profile = state.profile || {};
      const p = state.profile, others = (p.needs || []).filter(n => !DIET_NEEDS.includes(n));
      if (k === "mine") { const m = dietMine(); if (m) { p.allergies = m.allergies; p.needs = m.needs; try { localStorage.removeItem("sts_lab_diet"); } catch (e) {} } save(); rebuildDeck(); toast(m ? "Back to your own selection" : "Already your own selection"); return renderProfile(); }
      if (!dietMine()) { try { localStorage.setItem("sts_lab_diet", JSON.stringify({ allergies: p.allergies || [], needs: p.needs || [] })); } catch (e) {} }
      if (k === "") { p.allergies = []; p.needs = others; }
      else if (DIET_NEEDS.includes(k)) p.needs = others.concat([k]);            // the need changes; the allergy stays
      else if (k === "no_allergy") p.allergies = [];
      else p.allergies = [k];                                                   // the allergy changes; the need stays
      save(); rebuildDeck(); toast(`Pretending: ${dietNow()}. Mine puts yours back.`); renderProfile();
    });
    dietRow.lastElementChild.appendChild(b);
  });
  // WHAT THE SELECTION DOES, READ FROM THE DECK (never trust a toast: Tom 11/18 saw only one button "working"): the allergy session's own lines,
  // the Table word it adds, and how many dietary sentences the place sessions carry and in which form
  (() => {
    const all = (DECK ? DECK.stages : []).flatMap(st => st.lessons);
    const gen = all.filter(l => /^personal-/.test(l.id)).map(l => `${l.title}: ${l.items.map(x => x.es).join(" \u00b7 ")}`);
    const tw = all.filter(l => l.id === "w-table" || l.id.startsWith("w-table-")).flatMap(l => l.items || []).filter(i => i.diet).map(i => i.es);
    const diet = all.filter(l => l.sentences).flatMap(l => l.items || []).filter(i => !i.card && i.diet).map(i => i.es);
    const line = (k, v) => `<div style="margin-top:4px"><b>${k}</b> ${v}</div>`;
    dietRow.appendChild(el(`<div class="lab-lbl" style="margin-top:8px;line-height:1.45">${line("Generated sessions:", gen.length ? gen.join("<br>") : "none")}${line("Table words adds:", tw.length ? tw.join(", ") : "nothing")}${line(`Dietary sentences (${diet.length}):`, diet.length ? diet.join(" \u00b7 ") : "none")}</div>`));
  })();
  wrap.appendChild(dietRow);
  // scene readiness readout (never trust self-reported success): each scene's due-mass vs the
  // bar it must clear today, plus a "Make ready" that puts its phrases due so the door can show
  const scRow = el(`<div class="lab-row"><div class="lab-lbl">Scenes: due-mass vs the bar (${sceneMassMin().toFixed(1)} today, tilt ${tiltShare().toFixed(2)}, staging ${stagingOn() ? "ON" : "off"})</div><div id="lab-scenes"></div></div>`);
  (typeof sceneList === "function" ? sceneList() : []).forEach(sc => {
    const mass = sceneDueMass(sc);
    const known = (sc.dueMass || []).filter(es => { const it = (ALL_ITEMS || []).find(x => norm(x.es) === norm(es)); return it && exposuresOf(it) >= 1; }).length;
    const line = el(`<div style="display:flex;align-items:center;gap:8px;margin-top:6px;flex-wrap:wrap"><span class="set-d" style="flex:1">${sc.title}: ${mass.toFixed(1)} ${mass >= sceneMassMin() ? "READY" : "not ready"} · ${known} of ${(sc.dueMass || []).length} phrases known</span></div>`);
    const play = el(`<button class="btn-quiet">Play</button>`);
    play.addEventListener("click", () => startScene(sc));
    const ready = el(`<button class="btn-quiet">Make ready</button>`);
    ready.addEventListener("click", () => {
      // the scene's phrases become seen, weak, and overdue - the honest way a scene earns the tile
      (sc.dueMass || []).forEach(es => {
        const it = (ALL_ITEMS || []).find(x => norm(x.es) === norm(es)); if (!it) return;
        state.learn[it.id] = Object.assign(state.learn[it.id] || { exposures: 0, streak: 0, lapses: 0 }, { exposures: Math.max(3, (state.learn[it.id] || {}).exposures || 0), interval: 2, lastSeen: daysAgoStr(7), lastCorrect: daysAgoStr(7), due: daysAgoStr(4) });
      });
      save(); toast(`${sc.title} is ready: its phrases are due`); renderProfile();
    });
    line.appendChild(play); line.appendChild(ready);
    scRow.querySelector("#lab-scenes").appendChild(line);
  });
  wrap.appendChild(scRow);
  wrap.appendChild(ver);
  // build version — the SW cache name (sts-vNN) is the single source of truth, read at runtime
  if (window.caches && caches.keys) {
    caches.keys().then(keys => {
      const c = keys.find(k => /^sts-v\d+/.test(k));
      if (c) ver.textContent = "Tripfluent " + c.replace(/^sts-/, "");
    }).catch(() => {});
  }

  _labCard(wrap);                                      // THE TEST LAB (Tom, 2026-08-05)
  app.appendChild(wrap);
  $("#snd").addEventListener("click", e => {
    state.sound = !state.sound; save();
    e.currentTarget.classList.toggle("on", state.sound);
    if (state.sound) playSound("correct");
  });
}

/* ===== THE TEST LAB (Tom, 2026-08-05): a parameterized journey simulator. Four static
   profiles don't scale - this fabricates ANY user: position in the pack, days to trip,
   streak, due pile, cadence. SAFETY RAILS: the first Apply snapshots the REAL state to a
   separate localStorage slot; every cloud sync path is sealed while simming (the vault
   never learns about fabricated progress); a fixed TEST LAB chip labels every screen;
   Restore brings the real state back wholesale and reboots clean (bootSync then re-pulls
   the untouched vault). ===== */
function _labCard(wrap) {
  const hasBackup = !!localStorage.getItem("sts_lab_backup");
  const lab = el(`<div class="lab-card">
    <div class="set-h">Test lab</div>
    <div class="set-d">Fabricate a user and walk the app as them. Your real progress is snapshotted on first apply, and cloud backup pauses until you restore.</div>
    ${state.simMode ? `<div class="lab-active">TEST LAB ACTIVE: this is fabricated progress</div>` : ""}
    <label class="lab-row">Journey through the pack<span class="lab-val" id="lab-pct-v">40%</span></label>
    <input type="range" id="lab-pct" min="0" max="100" step="5" value="40" class="lab-slider">
    <label class="lab-row">Days to trip<input type="number" id="lab-days" value="30" min="0" max="365"></label>
    <label class="lab-row">Streak<input type="number" id="lab-streak" value="6" min="0" max="365"></label>
    <label class="lab-row">Phrases due now<input type="number" id="lab-due" value="8" min="0" max="60"></label>
    <label class="lab-row">Sessions per week<input type="number" id="lab-wk" value="4" min="0" max="14"></label>
    <label class="lab-row">Weeks active<input type="number" id="lab-weeks" value="3" min="1" max="12"></label>
    <div class="lab-btns">
      <button class="btn" id="lab-apply">Apply</button>
      <button class="btn grey" id="lab-restore" ${hasBackup ? "" : "disabled"}>Restore my real progress</button>
    </div>
    ${isStaged("stats-record") ? `<div class="set-d" style="margin-top:14px">The stats record (answers per day per kind, with their times):</div>
    <div class="lab-telem">${typeof statLabLine === "function" ? statLabLine() : ""}</div>
    <div class="lab-btns"><button class="btn grey" id="lab-stats-clear">Clear my stats record</button></div>` : ""}
    ${isStaged("stats") ? `<div class="set-d" style="margin-top:14px">Show the Stats tab at a scripted state (a preview; your numbers are untouched):</div>
    <div class="lab-btns"><button class="btn grey" data-stats="zero">Zero</button><button class="btn grey" data-stats="week1">One week</button><button class="btn grey" data-stats="week4">Four weeks</button></div>` : ""}
    <div class="set-d" style="margin-top:14px">Make one lesson brand new again (primer + full first-pass arc on next entry):</div>
    <div class="lab-btns">
      <select id="lab-lesson" class="lab-select"></select>
      <button class="btn grey" id="lab-fresh">Reset to never-seen</button>
    </div>
  </div>`);
  wrap.appendChild(lab);
  lab.querySelector("#lab-pct").addEventListener("input", e => { lab.querySelector("#lab-pct-v").textContent = e.target.value + "%"; });
  const clearBtn = lab.querySelector("#lab-stats-clear");
  if (clearBtn) clearBtn.addEventListener("click", () => { clearStats(); toast("Stats record cleared"); renderProfile(); });
  lab.querySelectorAll("[data-stats]").forEach(btn => btn.addEventListener("click", () => renderStats({ preview: btn.dataset.stats })));
  lab.querySelector("#lab-apply").addEventListener("click", () => {
    labApply({
      pct: +lab.querySelector("#lab-pct").value,
      daysOut: +lab.querySelector("#lab-days").value,
      streak: +lab.querySelector("#lab-streak").value,
      dueN: +lab.querySelector("#lab-due").value,
      perWeek: +lab.querySelector("#lab-wk").value,
      weeks: +lab.querySelector("#lab-weeks").value
    });
    toast("Lab user applied");
    renderProfile();
  });
  lab.querySelector("#lab-restore").addEventListener("click", labRestore);
  // per-lesson freshness (Tom, 2026-08-05): experience any primer again without a full re-journey
  const lsel = lab.querySelector("#lab-lesson");
  DECK.stages.flatMap(st => st.lessons).filter(l => (l.items || []).length).forEach(l => {
    lsel.appendChild(el(`<option value="${l.id}">${l.title || l.id}</option>`));
  });
  lab.querySelector("#lab-fresh").addEventListener("click", () => {
    const l = DECK.stages.flatMap(st => st.lessons).find(x => x.id === lsel.value);
    if (!l) return;
    if (!localStorage.getItem("sts_lab_backup")) localStorage.setItem("sts_lab_backup", JSON.stringify(state));
    state.simMode = true;
    delete state.lessons[l.id];
    (l.items || []).forEach(it => { delete state.learn[it.id]; });
    state.scoresCache = computeScores();
    save(); renderTopbar();
    toast(`"${l.title || l.id}" is new again`);
  });
}
function labApply(p) {
  if (!localStorage.getItem("sts_lab_backup")) localStorage.setItem("sts_lab_backup", JSON.stringify(state));   // FIRST apply keeps the real snapshot; re-applies never overwrite it
  state.simMode = true;
  state.profile = state.profile || { destination: "spain", tripType: "leisure", needs: [], allergies: [], level: "some", lodging: ["hotel"], transport: ["walk"] };
  const d = new Date(); d.setDate(d.getDate() + p.daysOut);
  state.profile.tripDate = d.toISOString().slice(0, 10);
  state.streak = p.streak;
  state.lastActive = todayStr();
  const lessons = DECK.stages.flatMap(st => st.lessons).filter(l => (l.items || []).length && !l.chain);
  const K = Math.round(lessons.length * p.pct / 100);
  const span = Math.max(2, p.weeks * 7);
  state.lessons = {}; state.learn = {};
  lessons.slice(0, K).forEach((l, li) => {
    const age = Math.max(1, Math.round(span * (K - li) / Math.max(1, K)));   // earliest lessons furthest back
    state.lessons[l.id] = { stars: 2 + (Math.random() < 0.6 ? 1 : 0), at: new Date(Date.now() - age * 864e5).toISOString() };
    (l.items || []).forEach(it => {
      const seen = Math.max(1, Math.min(age, 1 + Math.floor(Math.random() * age)));
      state.learn[it.id] = {
        exposures: 3 + Math.floor(Math.random() * 5), streak: 1 + Math.floor(Math.random() * 3),
        lapses: Math.random() < 0.3 ? 1 : 0, interval: 3 + Math.floor(Math.random() * 9),
        ease: 2.2 + Math.random() * 0.4,
        lastSeen: daysAgoStr(seen), lastCorrect: daysAgoStr(seen), due: daysAgoStr(-(2 + Math.floor(Math.random() * 12))),   // future: the Due dial owns the count exactly
        axes: { production: Math.random() < 0.75, cold: Math.random() < 0.45, native: Math.random() < 0.35, chained: Math.random() < 0.2 }
      };
    });
  });
  const ids = Object.keys(state.learn);
  shuffle(ids.slice()).slice(0, Math.min(p.dueN, ids.length)).forEach(id => {
    const r = state.learn[id]; r.lastSeen = daysAgoStr(9); r.lastCorrect = daysAgoStr(9); r.due = daysAgoStr(1);
  });
  state.sessions = [];
  for (let w = p.weeks; w >= 1; w--) for (let sn = 0; sn < p.perWeek; sn++) {
    const ago = (w - 1) * 7 + Math.min(6, Math.floor(sn * 7 / Math.max(1, p.perWeek)));
    state.sessions.push({ at: new Date(Date.now() - ago * 864e5).toISOString(), lessonId: "__lab__", category: "Review", phrases: 12, correct: 10 });
  }
  const sc = computeScores();
  state.scoreHistory = [];
  for (let a = span; a >= 1; a -= 2) {
    const f = 1 - a / span;
    state.scoreHistory.push({ date: daysAgoStr(a),
      readiness: Math.max(2, Math.round(sc.readiness * (0.35 + 0.65 * f))),
      momentum: Math.max(2, Math.round(sc.momentum * (0.5 + 0.5 * f))),
      retention: Math.max(2, Math.round(sc.retention * (0.6 + 0.4 * f))) });
  }
  state.scoresCache = computeScores();
  save();
  renderTopbar();                                       // the TEST LAB chip appears immediately
}
function labRestore() {
  const b = localStorage.getItem("sts_lab_backup");
  if (!b) { toast("No snapshot to restore"); return; }
  localStorage.setItem(STORE_KEY, b);                  // real state back, wholesale
  localStorage.removeItem("sts_lab_backup");
  location.reload();                                    // clean boot; bootSync re-pulls the untouched vault
}


/* THE PROFILE EDIT (intake fix, 2026-09-08): one screen that shows every intake selection
   and lets any one change in place - never re-runs the questionnaire. Saving rebuilds the
   deck (gated lessons appear/disappear, the allergy lesson follows the allergies). */
function renderProfileEdit() {
  const app = $("#app"); clearFooter(); showTabbar("profile");
  document.body.classList.remove("in-runner");
  app.innerHTML = "";
  const p = Object.assign({ needs: [], allergies: [], lodging: [], transport: [] }, state.profile || {});
  const d = _peDraft ? (function (x) { _peDraft = null; return x; })(_peDraft) : { tripDate: p.tripDate || "", tripDays: tripDaysOf(p), tripType: p.tripType || null, lodging: (p.lodging || []).slice(), transport: (p.transport || []).slice(),
    needs: (p.needs || []).slice(), allergies: (p.allergies || []).slice(), home: p.home || "", grammar: p.grammar || "neutral" };
  const wrap = el(`<div class="screen profile-edit"></div>`);
  wrap.appendChild(el(`<h2>Your trip profile</h2>`));
  wrap.appendChild(el(`<p class="onb-dim">Change anything here. Your lessons follow your answers.</p>`));
  const di = destInfo(p.destination);
  const section = (title, sub) => { const sec = el(`<div class="pe-section"><div class="pe-t">${title}</div>${sub ? `<div class="pe-s">${sub}</div>` : ""}</div>`); wrap.appendChild(sec); return sec; };
  const chipRow = (sec, opts, arr, single, onOn) => {   // onOn(key): after a chip is switched on (the dietary pairs are exclusive, chat 11/19)
    const chips = el(`<div class="chips"></div>`);
    opts.forEach(o => {
      const on = single ? arr.value === o.key : arr.includes(o.key);
      const chip = el(`<button class="chip ${on ? "on" : ""}"><span class="chip-l">${o.label}</span></button>`);
      chip.addEventListener("click", () => {
        if (single) arr.value = o.key; else { const i = arr.indexOf(o.key); if (i >= 0) arr.splice(i, 1); else { arr.push(o.key); if (onOn) onOn(o.key); } }
        renderProfileEditFrom(d);
      });
      chips.appendChild(chip);
    });
    sec.appendChild(chips);
  };
  const destSec = section("Destination", `${di ? di.flag + " " + di.label : "Not set"} · switch destinations under Your trips`);
  const dateSec = section("Trip date");
  const date = el(`<input class="text-input" type="date" value="${d.tripDate}">`);
  date.addEventListener("change", () => { d.tripDate = date.value; });
  dateSec.appendChild(date);
  if (tripLenOn()) section(TRIP_LEN_WORDS.label).appendChild(tripDaysStepper(() => d.tripDays, v => { d.tripDays = v; }));   // STAGED "trip-length"
  const bind = k => ({ get value() { return d[k]; }, set value(v) { d[k] = v; } });   // single-selects live IN the draft, so re-renders keep them
  const tt = bind("tripType");
  chipRow(section("Kind of trip"), TRIP_TYPES.map(t => ({ key: t[0], label: t[1] })), tt, true);
  chipRow(section("Where you're staying", "Unlocks the host and check-out phrases you'll actually need."), LODGING_OPTIONS, d.lodging);
  chipRow(section("Getting around"), TRANSPORT_OPTIONS, d.transport);
  chipRow(section("Anything to tailor for?"), needsList().map(n => ({ key: n[0], label: n[1] })), d.needs, false, k => dietExclusive(d.needs, d.allergies, k, false));
  if (d.needs.includes("allergies")) chipRow(section("Which allergies?", "Your allergy lesson and the scenes' allergy beat follow this."), allergenList().map(a => ({ key: a.key, label: allergenLabel(a) })), d.allergies, false, k => dietExclusive(d.needs, d.allergies, k, true));
  const homeSec = section("Where you're from", "Fills \"Soy de ___\" the way you'd say it to a stranger.");
  const home = el(`<input class="text-input" type="text" autocomplete="off" placeholder="New York" value="${d.home}">`);
  home.addEventListener("input", () => { d.home = home.value; });
  homeSec.appendChild(home);
  const gr = bind("grammar");
  chipRow(section("Spanish adjectives change with the speaker. Which forms should we teach you?", "This only affects how a few phrases are worded. Neutral forms are understood everywhere."), GRAMMAR_OPTIONS, gr, true);
  const saveBtn = el(`<button class="btn" style="margin-top:22px">Save</button>`);
  saveBtn.addEventListener("click", () => {
    if (!d.needs.includes("allergies")) d.allergies = [];
    const dateChanged = d.tripDate !== (state.profile || {}).tripDate;
    if (dateChanged && state.profile) { delete state.profile.leftAt; delete state.profile.tripHold; }   // a new date is a new departure
    if (tripLenOn()) { state.profile = Object.assign({}, state.profile || {}, { tripDays: d.tripDays }); tripWindowsReset(); }
    state.profile = Object.assign({}, state.profile || {}, { tripDate: d.tripDate, tripType: d.tripType, lodging: d.lodging, transport: d.transport,
      needs: d.needs, allergies: d.allergies, home: d.home.trim(), grammar: d.grammar }, dateChanged ? { dateSetAt: todayStr() } : {});   // the plan starts at the later of the date set and 42 days out (chat 11/7)
    save(); rebuildDeck(); save();
    toast("Profile saved. Your lessons follow it.");
    renderProfile();
  });
  wrap.appendChild(saveBtn);
  const back = el(`<button class="btn-quiet" style="margin-top:10px">Back</button>`);
  back.addEventListener("click", renderProfile);
  wrap.appendChild(back);
  app.appendChild(wrap);
  window.scrollTo(0, 0);
  // re-render in place keeps the draft (chip toggles rebuild the screen from the same draft)
  function renderProfileEditFrom(draft) { _peDraft = draft; renderProfileEdit._from = draft; renderProfileEdit(); }
}
let _peDraft = null;

/* WHAT CHANGED, TO LOOK AT (Tom 12/1: "are we able to make buttons for me to click and see what changed instead of combing through
   the app"). The look fixes are small and scattered, so each one gets a place to see it and a Before / After pair. Before and After
   flip the same staged switches as the staging list. Show me goes to the screen, rings the thing, and keeps Before / After on screen. */
// the box's own buttons, styled inline (the Test Lab's plain buttons have no style of their own)
const _LOOK_BTN = "font:600 13px var(--font-display);padding:8px 12px;border-radius:10px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);cursor:pointer;margin:0";
const _LOOK_HOT = "font:600 13px var(--font-display);padding:8px 12px;border-radius:10px;border:1px solid var(--accent);background:var(--accent);color:#1a1600;cursor:pointer;margin:0";
function _lookSet(f, on) { setStagedOff(f, !on); applyLook(); }
function _lookSeg(f, after) {
  const on = isStaged(f);
  const seg = el(`<span style="display:inline-flex;gap:6px;flex:none"><button style="${on ? _LOOK_BTN : _LOOK_HOT}">Before</button><button style="${on ? _LOOK_HOT : _LOOK_BTN}">After</button></span>`);
  seg.children[0].addEventListener("click", () => { _lookSet(f, false); after(); });
  seg.children[1].addEventListener("click", () => { _lookSet(f, true); after(); });
  return seg;
}
let _lookCur = null;   // the Show me on screen now: a flip that redraws its screen rings the thing again
function _lookBack() {
  if (_lookCur && _lookCur.done) { const d = _lookCur.done; _lookCur = null; d(); }   // a Show me that drew a sample takes it away
  _lookCur = null;
  const bar = document.getElementById("look-bar"); if (bar) bar.remove();
  const chip = document.getElementById("look-chip"); if (chip) chip.remove();
  document.querySelectorAll("[data-look-ring]").forEach(e => { e.style.outline = ""; e.style.outlineOffset = ""; e.removeAttribute("data-look-ring"); });
}
function lookShow(o) {   // o: { tab, find, say, f }
  _lookBack();
  const bar = el(`<div id="look-bar" style="position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom, 0px) + 104px);z-index:400;background:#14182e;border:1px solid var(--accent);border-radius:14px;padding:10px 12px;box-shadow:0 8px 24px rgba(0,0,0,.5);font-family:var(--font-text);font-size:13px;line-height:1.4;color:#f6f4ea"><div></div><div id="look-bar-row" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;align-items:center"></div></div>`);
  bar.firstElementChild.textContent = o.say;
  if (o.top) { bar.style.bottom = "auto"; bar.style.top = "calc(env(safe-area-inset-top, 0px) + 12px)"; }   // over a sheet, which fills the bottom of the screen
  const ring = still => {
    if (o.prep) o.prep();   // a Show me may first draw a sample of the thing, when the real screen has none to show
    const t = document.querySelector(o.find);
    if (!t) { bar.firstElementChild.textContent = o.missing || o.say; return; }
    bar.firstElementChild.textContent = o.say;
    if (!o.noRing) { t.setAttribute("data-look-ring", "1"); t.style.outline = "2px solid var(--accent)"; t.style.outlineOffset = "4px"; }   // noRing: the gold outline would change what is being looked at (the pill's cut edge)
    if (!still) t.scrollIntoView({ block: "center" });
  };
  _lookCur = { ring, done: o.done };
  const draw = () => {
    const row = bar.querySelector("#look-bar-row"); row.innerHTML = "";
    row.appendChild(o.seg ? o.seg(draw) : _lookSeg(o.f, draw));
    // HIDE (Tom 12/13: the bar covered the screen it was showing): the bar folds into a small chip in the corner and the gold outline
    // goes with it; a tap on the chip brings both back
    const hide = el(`<button style="${_LOOK_BTN};margin-left:auto">Hide</button>`);
    hide.addEventListener("click", () => {
      bar.style.display = "none";
      document.querySelectorAll("[data-look-ring]").forEach(e => { e.style.outline = ""; });
      const chip = el(`<button id="look-chip" style="position:fixed;right:10px;top:calc(env(safe-area-inset-top, 0px) + 8px);z-index:400;font:600 12px var(--font-display);padding:7px 11px;border-radius:99px;border:1px solid var(--accent);background:#14182e;color:#f6f4ea;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.45)">Test Lab</button>`);
      chip.addEventListener("click", () => { chip.remove(); bar.style.display = ""; document.querySelectorAll("[data-look-ring]").forEach(e => { e.style.outline = "2px solid var(--accent)"; }); });
      document.body.appendChild(chip);
    });
    row.appendChild(hide);
    const back = el(`<button style="${_LOOK_BTN}">Back to the Test Lab</button>`);
    back.addEventListener("click", () => { _lookBack(); navTo("profile"); setTimeout(() => { const b = document.getElementById("look-box"); if (b) { b.scrollIntoView({ block: "start" }); window.scrollBy(0, -72); } }, 420); });
    row.appendChild(back);
  };
  draw(); document.body.appendChild(bar);
  navTo(o.tab); setTimeout(ring, 480);
}
function lookFixesBox() {
  const box = el(`<div class="lab-row" id="look-box" style="border:1px solid var(--accent);border-radius:10px;padding:10px;display:block;margin-bottom:8px"></div>`);
  const head = t => el(`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px"><span style="font-weight:700">${t}</span></div>`);
  const line = t => el(`<div class="set-d" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px"><span>${t}</span></div>`);
  // one entry per staged look change: { f: its switch, title, rows(add) }. add.show(text, {tab, find, say, missing}) is a Show me row,
  // add.note(text) a plain line, add.node(element) anything else. Empty since v671 (look-accidents and press-no-bounce shipped).
  const sections = LOOK_SECTIONS.filter(s => s.mock || s.f in STAGED);   // a mock is a drawing with no switch of its own
  const draw = () => {
    box.innerHTML = "";
    box.appendChild(el(`<div style="font-weight:700">What changed, to look at · ${APP_BUILD}</div>`));
    if (!sections.length) { box.appendChild(el(`<div class="set-d" style="margin-top:4px">Nothing to look at right now.</div>`)); return; }
    if (!stagingOn()) { box.appendChild(el(`<div class="set-d" style="margin-top:4px">Turn staging on, just below, and the changes show here.</div>`)); return; }
    box.appendChild(el(`<div class="set-d" style="margin-top:4px">Each change has a place to see it. Before and After flip it on the spot.</div>`));
    sections.forEach(sec => {
      const h = head(sec.title); h.appendChild(sec.seg ? sec.seg(draw) : _lookSeg(sec.f, draw)); box.appendChild(h);
      sec.rows({
        show: (t, o) => { const r = line(t), b = el(`<button style="${_LOOK_BTN};flex:none">Show me</button>`); b.addEventListener("click", () => lookShow(Object.assign({ f: sec.f, seg: sec.seg }, o))); r.appendChild(b); box.appendChild(r); },
        note: t => box.appendChild(el(`<div class="set-d" style="margin-top:8px">${t}</div>`)),
        node: n => box.appendChild(n),
      });
    });
  };
  draw();
  return box;
}
/* STATS AS IT STOOD ON THE DAY THE TRIP BEGAN (Tom 12/9: "in the test lab have a toggle to make my numbers back to when my trip began").
   A view, not a change: screen-stats.js statsData() counts back from that day while the switch is on. It sits under the What changed box. */
/* THE FIRST OPEN AFTER A TRIP, AGAIN (Tom 12/13: "add a button in test lab to show the experience again for what happens when i log back
   in for the first time after the trip"). On a phone that is between trips it is the real thing: the trip's record is marked as not yet
   shown and Home plays the three screens as it did on the return, so an answer that is sent is kept. With a trip set, or no finished trip,
   the screens play as a look (the last trip, or a sample) and nothing is sent or saved. */
function returnAgainRow() {
  const rec = typeof lastTripRecord === "function" ? lastTripRecord() : null;
  const real = !!rec && typeof betweenTrips === "function" && betweenTrips() === rec;
  const say = real ? "Plays the three screens as they came up when you got back: the medal, the question, Where to next? It is the real thing: an answer you send is kept, and Plan a trip plans one."
    : rec ? "A trip is set, so this plays as a look, on your last trip: the medal, the question, Where to next? Nothing is sent or saved."
    : "No finished trip on this phone, so it plays on a sample trip: the medal, the question, Where to next? Nothing is sent or saved.";
  const row = el(`<div class="lab-row" id="return-again-row" style="border:1px solid var(--border);border-radius:10px;padding:10px;display:block;margin-bottom:8px">
    <div style="font-weight:700">The first open after a trip, again</div>
    <div class="set-d" style="margin-top:4px">${say}</div>
    <div style="display:flex;gap:6px;margin-top:8px"><button style="${_LOOK_HOT}">Play it</button></div></div>`);
  row.querySelector("button").addEventListener("click", () => {
    if (typeof returnFlow !== "function") return;
    if (real) { rec.shown = 0; save(); navTo("home"); return; }   // Home's own check finds the record unshown and plays the screens
    navTo("home");
    setTimeout(() => returnFlow(rec || MEDAL_SAMPLE, { preview: true, from: 0 }), 500);
  });
  return row;
}
/* THE LAST TRIP'S LENGTH (Tom 12/13: "my trip was from the 11th to the 15th actually"). A trip made before the app asked for a length
   counts as a week, and a rebuilt record has no length at all, so his read Nov 11 to 17. Minus and plus set the real number of days on the
   record (rec.days) and save at once; the record's dates, its days-there line and the stopped clock's window all read from it. */
function tripLengthRow() {
  const rec = typeof lastTripRecord === "function" ? lastTripRecord() : null;
  if (!rec || typeof tripRange !== "function") return null;
  const row = el(`<div class="lab-row" id="trip-length-row" style="border:1px solid var(--border);border-radius:10px;padding:10px;display:block;margin-bottom:8px">
    <div style="font-weight:700">Your last trip's length</div>
    <div class="set-d" style="margin-top:4px"></div>
    <div style="display:flex;gap:6px;margin-top:8px;align-items:center"><button style="${_LOOK_BTN};min-width:44px" aria-label="One day shorter">\u2212</button><span style="font:700 14px var(--font-display);min-width:64px;text-align:center"></span><button style="${_LOOK_BTN};min-width:44px" aria-label="One day longer">+</button></div></div>`);
  const line = row.querySelector(".set-d"), num = row.querySelector("span"), [less, more] = row.querySelectorAll("button");
  const draw = () => { const n = tripDaysOf(rec); line.textContent = `${destInfo(rec.destination).label} \u00b7 ${tripRange(rec)}. Saved as you press. The trip's record reads from it.`; num.textContent = `${n} day${n === 1 ? "" : "s"}`; };
  const set = d => { const n = Math.max(1, Math.min(TRIP_DAYS_MAX, tripDaysOf(rec) + d)); if (n === tripDaysOf(rec) && rec.days === n) return; rec.days = n; save(); tripWindowsReset(); draw(); };
  less.addEventListener("click", () => set(-1)); more.addEventListener("click", () => set(1));
  draw();
  return row;
}
// THE SPEED LOG (Tom 12/14: "Is there anything we can use to monitor load times of the app and anything that could be slowing things?").
// ui.js SPEED measures; this row reads it out in plain lines. Kept across reloads, cleared by its button.
function speedLogRow() {
  const S = typeof SPEED !== "undefined" ? SPEED : null;
  const clock = ms => new Date(ms).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" });
  const secs = ms => (ms / 1000).toFixed(ms < 10000 ? 2 : 1) + " s";
  const row = el(`<div class="lab-row" style="border:1px solid var(--border);border-radius:10px;padding:10px;display:block;margin-bottom:8px"><div style="font-weight:700">Speed log</div></div>`);
  const line = (html, dim) => row.appendChild(el(`<div class="set-d" style="margin-top:5px${dim ? ";opacity:.75" : ""}">${html}</div>`));
  if (!S || !S.on) { line("Turn staging on and reopen the app: the log runs only then."); return row; }
  const b = S.boot || (S.boots || [])[S.boots.length - 1];
  if (b) {
    line(`<b>Last start</b> (${clock(b.at)}, ${b.build}): the first screen was ready <b>${secs(b.screen)}</b> after the app was opened. The page itself arrived in ${secs(b.page)}; all ${b.files} files were in by ${secs(b.filesMs)}.${(b.slow || []).length ? " Slowest files: " + b.slow.map(x => `${x.f} ${secs(x.ms)}`).join(", ") + "." : ""}`);
    const older = (S.boots || []).slice(-6, -1).map(x => secs(x.screen)); if (older.length) line(`The starts before it: ${older.join(", ")}.`, true);
  } else line("No start measured yet: close the app and open it again.");
  const stalls = (S.stalls || []).slice(-8).reverse(), taps = (S.taps || []).slice(-8).reverse();
  line(`<b>Freezes</b> (the app could not run for over 0.15 s): ${(S.stalls || []).length ? "" : "none recorded."}`);
  stalls.forEach(x => line(`${clock(x.at)} · ${secs(x.ms)} · ${x.where}${x.voice ? " · the voice was speaking" : ""}`, true));
  line(`<b>Slow taps</b> (over 0.15 s from lifting your finger to the screen changing): ${(S.taps || []).length ? "" : "none recorded."}`);
  taps.forEach(x => line(`${clock(x.at)} · "${String(x.what).replace(/</g, "&lt;")}" · ${x.where} · finger down ${x.held == null ? "?" : secs(x.held)}, then ${secs(x.wait + x.drawn)} before the screen changed (${secs(x.wait)} waiting to be handled, ${secs(x.drawn)} to handle and draw)${x.voice ? " · the voice was speaking" : ""}`, true));
  const calls = Object.keys(S.calls || {});
  line(`<b>Sound calls</b> since the app was opened: ${calls.length ? calls.map(k => `${k} ${S.calls[k].n} times, longest ${secs(S.calls[k].max)}`).join("; ") + "." : "none yet."}`);
  (S.audio || []).slice(-6).reverse().forEach(x => line(`${clock(x.at)} · ${x.what} held the page ${secs(x.ms)} · ${x.where}${x.note ? " · " + x.note : ""}`, true));
  if ((S.dings || []).length) { line(`<b>The last dings</b>, each with where the voice was:`); S.dings.slice().reverse().forEach(x => line(`${clock(x.at)} · ${secs(x.ms)} · ${x.note || "no note"}`, true)); }
  const fast = (S.lastTaps || []).filter(x => x.wait + x.drawn <= 150);
  if (fast.length) line(`Your last ${fast.length} ordinary taps took ${fast.map(x => secs(x.wait + x.drawn)).join(", ")}.`, true);
  const bar = el(`<div style="display:flex;gap:6px;margin-top:8px"><button style="${_LOOK_BTN}">Refresh</button><button style="${_LOOK_BTN}">Clear</button></div>`);
  bar.children[0].addEventListener("click", () => renderProfile());
  bar.children[1].addEventListener("click", () => { S.stalls = []; S.taps = []; S.lastTaps = []; S.audio = []; S.dings = []; S.calls = {}; S.boots = S.boot ? [S.boot] : []; if (S.keep) S.keep(); toast("Speed log cleared"); renderProfile(); });
  row.appendChild(bar);
  return row;
}
// THE SOUND TEST (Tom 12/15, "It's still laggy"; his Speed log: cut the voice 26 times, longest 0.00 s; start the voice 26, 0.00 s; play the
// ding 10 times, six of them holding the page 0.78 to 0.81 s). So the hold is inside the clip's play(), and only sometimes. Which times, the
// page cannot tell from the desk: this runs the ding every plausible way on HIS phone and times each. A measuring tool: it plays sounds and
// writes one list; nothing in a session changes. Part 1 is the app's own clip (alone, during the word, after a cut, at the word's end and
// 0.3 / 0.7 / 1.5 s after it, then in the phone's two mixing sound modes); part 2 is the same ding through WebAudio, in its own tap.
function soundBenchRow() {
  let res = null; try { res = JSON.parse(localStorage.getItem("sts_sound_bench") || "null"); } catch (_) {}
  const row = el(`<div class="lab-row" style="border:1px solid var(--accent-2);border-radius:10px;padding:10px;display:block;margin-bottom:8px">
    <div style="font-weight:700">Sound test, for Code</div>
    <div class="set-d" style="margin-top:4px">Your log says the ding is what freezes the page, but only some of the time. This finds out when. Sound on and not on silent, as when you play. Press Run and leave the phone alone for about a minute: it says Buenos días and plays the ding in fourteen rounds, each a different way. You should hear Buenos días in every round but 2 and 3; round 1 has no ding on purpose. If a round has no word, no ding, or a word cut short, note its number. Then press Run part 2 (three more rounds), and screenshot the list.</div>
    <div id="sb-now" style="font-weight:700;font-size:18px;margin-top:8px;min-height:24px"></div>
    <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap"><button style="${_LOOK_HOT}">Run the sound test</button><button style="${_LOOK_BTN}">Run part 2</button></div>
    <div id="sb-out" style="margin-top:8px;font:11px/1.45 ui-monospace,Menlo,monospace;white-space:pre-wrap"></div></div>`);
  const now = row.querySelector("#sb-now"), out = row.querySelector("#sb-out"), [b1, b2] = row.querySelectorAll("button");
  const as = navigator.audioSession, sess = () => as ? `${({ playback: "pb", ambient: "amb", transient: "tr" })[as.type] || as.type}/${({ active: "on", inactive: "off", interrupted: "INT" })[as.state] || as.state || "?"}` : "none";
  const wait = ms => new Promise(r => setTimeout(r, ms)), s2 = ms => (ms / 1000).toFixed(2);
  const keep = () => { try { localStorage.setItem("sts_sound_bench", JSON.stringify(res)); } catch (_) {} };
  const draw = () => {
    if (!res) { out.textContent = ""; return; }
    out.textContent = [`${res.build} · ${new Date(res.at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })} · seconds. call = inside the play call, froze = longest the page could not run, word = how long the word took, last = the phone's sound mode`]
      .concat((res.notes || []), (res.rows || []).map(r => `${r.n} ${r.name}\n${r.hold == null ? "no ding" : `call ${s2(r.hold)} ding ${r.ding}`} froze ${s2(r.froze)}${r.word ? ` word ${r.word}` : ""}${r.set != null ? ` set ${s2(r.set)}` : ""}${r.cutMs != null ? ` cut ${s2(r.cutMs)}` : ""}${r.sp ? ` voice ${r.sp}` : ""} ${r.s0}${r.s1 && r.s1 !== r.s0 ? ">" + r.s1 : ""}`)).join("\n");
  };
  draw();
  let hbLast = 0, hbMax = 0, running = false;
  const sayWord = () => {   // the word, with its start and its end as the phone reports them (nets: a voice that reports neither)
    const u = new SpeechSynthesisUtterance("Buenos días"), lang = (typeof activePack === "function" ? activePack().tts : "es-ES"), v = voiceFor(lang);
    u.lang = lang; if (v) u.voice = v; u.rate = 0.9; window._sbU = u;
    const o = { t0: performance.now(), startAt: 0, endAt: 0, err: "" };
    o.started = new Promise(r => { u.onstart = () => { o.startAt = performance.now(); r(); }; setTimeout(r, 700); });
    o.ended = new Promise(r => { const fin = e => { if (!o.endAt) { o.endAt = performance.now(); o.err = e && e.type === "error" ? (e.error || "error") : ""; } r(); }; u.onend = fin; u.onerror = fin; setTimeout(r, 3500); });
    speechSynthesis.speak(u); return o;
  };
  const clipDing = () => new Promise(done => {   // the app's own clip, played exactly as playSound plays it
    const c = _clips.correct, o = { hold: 0, played: "no clip" }; if (!c) return done(o);
    let fin = false; const end = v => { if (fin) return; fin = true; c.removeEventListener("ended", onEnd); o.played = v; done(o); };
    const onEnd = () => { c.currentTime = 0; end("yes"); }; c.addEventListener("ended", onEnd);
    const t = performance.now(); let p;
    try { p = c.play(); } catch (e) { o.hold = performance.now() - t; return end("threw"); }
    o.hold = performance.now() - t;
    if (p && p.catch) p.catch(() => end("refused"));
    setTimeout(() => { const late = !c.paused && c.currentTime > 0.05; if (!late) { try { c.pause(); c.currentTime = 0; } catch (_) {} } end(late ? "late" : "no"); }, 1500);
  });
  const round = async (n, of, name, o) => {
    if (!document.body.contains(row)) throw new Error("left");
    now.textContent = `Round ${n} of ${of}`;
    const r = { n, name, hold: null, froze: 0, ding: "", word: "", s0: "", s1: "" };
    if (o.type && as) { const t = performance.now(); try { as.type = o.type; } catch (e) { r.name += " (mode refused)"; } r.set = performance.now() - t; await wait(400); }
    hbMax = 0; hbLast = performance.now();
    let w = null;
    if (o.voice) { w = o.w || sayWord(); await w.started; if (o.at === "in") await wait(400); else { await w.ended; await wait(o.gap || 0); } }
    if (o.cut) { const t = performance.now(); speechSynthesis.cancel(); r.cutMs = performance.now() - t; }
    r.s0 = sess(); if (o.voice) { let sp = false; try { sp = speechSynthesis.speaking; } catch (_) {} r.sp = sp ? "on" : "off"; }
    if (o.ding) { const d = await o.ding(); r.hold = d.hold; r.ding = d.played; r.s1 = sess(); }
    if (w) { await w.ended; r.word = w.endAt ? s2(w.endAt - (w.startAt || w.t0)) + (w.err ? " " + w.err : "") : w.startAt ? "began, no end" : "NOT SPOKEN"; }
    await wait(300); r.froze = hbMax;
    res.rows.push(r); keep(); draw();
    await wait(1500);
    return r;
  };
  const go = async (part) => {
    if (running) return; running = true;
    const hb = setInterval(() => { const t = performance.now(); if (hbLast && t - hbLast - 25 > hbMax) hbMax = t - hbLast - 25; hbLast = t; }, 25);
    let ctx = null;
    // THE FIRST WORD IS SAID INSIDE THE TAP (v725). v724 said its first word 1.5 s after the tap, on a page that had not spoken yet: an iPhone
    // drops that without a word or an event, so every round read "no end" and the ding was only ever timed alone. Said here, in the tap, the
    // page may speak from then on. If the phone still reports no voice, the test stops and says so instead of timing dings in silence.
    const first = sayWord();
    try {
      if (part === 1) {
        res = { at: Date.now(), build: APP_BUILD, rows: [], notes: [] }; keep(); draw();
        const D = clipDing, T = 14;
        const r1 = await round(1, T, "the word alone", { voice: true, at: "end", w: first });
        if (r1.word === "NOT SPOKEN") throw new Error("the phone reported no voice. Play one new word card, come back and run it again. If you did hear Buenos d\u00edas, tell Code.");
        await round(2, T, "the ding alone", { ding: D });
        await round(3, T, "the ding alone, again", { ding: D });
        await round(4, T, "ding 0.4 s into the word", { voice: true, at: "in", ding: D });
        await round(5, T, "voice cut, then ding (the app today)", { voice: true, at: "in", cut: true, ding: D });
        await round(6, T, "ding as the word ends", { voice: true, at: "end", ding: D });
        await round(7, T, "ding 0.3 s after the word", { voice: true, at: "end", gap: 300, ding: D });
        await round(8, T, "ding 0.7 s after the word", { voice: true, at: "end", gap: 700, ding: D });
        await round(9, T, "ding 1.5 s after the word", { voice: true, at: "end", gap: 1500, ding: D });
        await round(10, T, "ambient mode: ding into the word", { type: "ambient", voice: true, at: "in", ding: D });
        await round(11, T, "ambient mode: ding as the word ends", { voice: true, at: "end", ding: D });
        await round(12, T, "transient mode: ding into the word", { type: "transient", voice: true, at: "in", ding: D });
        await round(13, T, "transient mode: ding as the word ends", { voice: true, at: "end", ding: D });
        await round(14, T, "back to today's mode: ding into the word", { type: "playback", voice: true, at: "in", ding: D });
        now.textContent = "Part 1 done. Now press Run part 2.";
      } else {
        if (!res) res = { at: Date.now(), build: APP_BUILD, rows: [], notes: [] };
        res.rows = (res.rows || []).filter(r => r.n < 15); res.notes = [];
        const AC = window.AudioContext || window.webkitAudioContext, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        if (!AC || !OAC) { res.notes.push("part 2: this browser has no WebAudio"); keep(); draw(); return; }
        const t = performance.now(); ctx = new AC(); const made = performance.now() - t;
        await first.ended;
        try { await Promise.race([ctx.resume(), wait(800)]); } catch (_) {}
        const off = new OAC(1, Math.ceil(44100 * 0.4), 44100);
        for (const [f, st, du] of [[659.25, 0, 0.12], [987.77, 0.09, 0.16]]) {
          const os = off.createOscillator(), g = off.createGain(); os.frequency.value = f;
          g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(0.6, st + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, st + du);
          os.connect(g).connect(off.destination); os.start(st); os.stop(st + du + 0.03);
        }
        const buf = await off.startRendering();
        res.notes.push(`part 2: WebAudio made in ${s2(made)}, ${ctx.state}`); keep(); draw();
        const W = () => new Promise(done => {
          const o = { hold: 0, played: "no" }, src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination);
          let fin = false; const end = v => { if (fin) return; fin = true; o.played = v; done(o); };
          src.onended = () => end("yes");
          const t = performance.now(); try { src.start(); } catch (e) { o.hold = performance.now() - t; return end("threw"); }
          o.hold = performance.now() - t; setTimeout(() => end(`no (${ctx.state})`), 1500);
        });
        await wait(1200);
        await round(15, 17, "WebAudio: the ding alone", { ding: W });
        await round(16, 17, "WebAudio: ding into the word", { voice: true, at: "in", ding: W });
        await round(17, 17, "WebAudio: ding as the word ends", { voice: true, at: "end", ding: W });
        now.textContent = "Done. Please screenshot the list.";
      }
    } catch (e) { if (document.body.contains(row)) now.textContent = e && e.message === "left" ? "" : "Stopped: " + (e && e.message); }
    finally {
      clearInterval(hb); running = false;
      try { if (typeof _soundMode === "function") _soundMode(); else if (as && as.type !== "playback") as.type = "playback"; } catch (_) {}   // never leave the phone in a test mode: back to the mode the app asks for
      try { if (ctx) ctx.close(); } catch (_) {}
    }
  };
  b1.addEventListener("click", () => go(1)); b2.addEventListener("click", () => go(2));
  return row;
}
// THE POSITIONS READOUT (Tom 12/14, "Why does this shift keep happening in so many places?"): lesson.js _posReadout. On, every session screen
// lists where this phone puts each block. He screenshots a card and a built sentence; Code reads the part-points off them.
function posReadoutRow() {
  let on = false; try { on = localStorage.getItem("sts_pos_readout") === "1"; } catch (_) {}
  const row = el(`<div class="lab-row" style="border:1px solid var(--border);border-radius:10px;padding:10px;display:block;margin-bottom:8px">
    <div style="font-weight:700">Positions readout, for Code</div>
    <div class="set-d" style="margin-top:4px">On: a session screen shows a small dark box of numbers, where your phone puts each block. Please screenshot one new word card and one built sentence with it on, then turn it off. Nothing is saved. Now: <b>${on ? "on" : "off"}</b>.</div>
    <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap"><button style="${_LOOK_BTN}">On, and open a card</button><button style="${_LOOK_BTN}">On, and build a sentence</button><button style="${on ? _LOOK_BTN : _LOOK_HOT}">Off</button></div></div>`);
  const [bCard, bBuild, bOff] = row.querySelectorAll("button");
  const set = v => { try { localStorage.setItem("sts_pos_readout", v ? "1" : "0"); } catch (_) {} };
  bCard.addEventListener("click", () => { set(true); startCardPreview(); });
  bBuild.addEventListener("click", () => { set(true); startBuildPreview(false); });
  bOff.addEventListener("click", () => { set(false); const pr = document.getElementById("pos-readout"); if (pr) pr.remove(); toast("Readout off"); renderProfile(); });
  return row;
}
function statsAsOfRow() {
  const t = typeof statsTripStart === "function" ? statsTripStart() : null;
  let on = false; try { on = localStorage.getItem("sts_stats_asof") === "1"; } catch (_) {}
  const day = t ? new Date(t + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : null;
  const row = el(`<div class="lab-row" id="asof-row" style="border:1px solid var(--border);border-radius:10px;padding:10px;display:block;margin-bottom:8px">
    <div style="font-weight:700">Stats, as it stood when your trip began</div>
    <div class="set-d" style="margin-top:4px">${day ? `Your trip began ${day}. On: Stats draws your numbers as they were that day, before they faded. Nothing is saved and Home is untouched. Now: <b>${on ? "on" : "off"}</b>.` : "No finished trip found for this destination, so there is no day to go back to."}</div>
    <div style="display:flex;gap:6px;margin-top:8px"><button style="${on ? _LOOK_HOT : _LOOK_BTN}">On, and show me Stats</button><button style="${on ? _LOOK_BTN : _LOOK_HOT}">Off</button></div></div>`);
  const [bOn, bOff] = row.querySelectorAll("button");
  bOn.addEventListener("click", () => { if (!t) { toast("No finished trip found for this destination"); return; } try { localStorage.setItem("sts_stats_asof", "1"); } catch (_) {} navTo("progress"); });
  bOff.addEventListener("click", () => { try { localStorage.setItem("sts_stats_asof", "0"); } catch (_) {} toast("Stats shows today again"); renderProfile(); });
  return row;
}
// a look switch that changes what Stats draws: a flip redraws Stats where it stands and rings the thing again
function _redrawSeg(f) {
  return after => _lookSeg(f, () => {
    if (document.querySelector(".stats-screen")) { const sc = document.scrollingElement, y = sc ? sc.scrollTop : 0; renderStats(); if (sc) sc.scrollTop = y; if (_lookCur) _lookCur.ring(true); }
    after();
  });
}
/* (The rows for after-trip, pill-whole and time-sheet left the box at v705: Tom's ship word 12/13, "im good with whats in the whats
   changed lets move forward". Their Show me helpers went with them. A Show me for a drawing fault carries no gold outline: lookShow noRing.) */
/* Trips in the backup (STAGED "trip-backup"). Nothing to look at on a screen, so the row reads the server back: what it holds after a
   backup, beside what this phone holds. Ground truth, not a toast. */
function _backupRow() {
  const row = el(`<div style="margin-top:10px"><button style="${_LOOK_HOT}">Back up now and read it back</button><div class="set-d" style="margin-top:8px"></div></div>`);
  const out = row.lastElementChild, say = t => { out.textContent = t; };
  const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
  const trips = a => { a = a || []; return n(a.length, "trip", "trips") + (a.length ? " (" + a.map(r => `${destInfo(r.destination).label} ${tripMonthYear(r, true)}`).join(", ") + ")" : ""); };
  const ans = k => n(k, "answer", "answers") + " to the after-trip question";   // Tom 12/13: "does the backup need to say something for answers": say what an answer is
  const here = () => `This phone: ${trips(state.archive)}, ${ans((state.said || []).length)}.`;
  say(here());
  row.firstElementChild.addEventListener("click", async () => {
    if (!tripBackupOn()) { say("Set this change to After first."); return; }
    if (state.simMode) { say("The Test Lab's made-up progress is on, and nothing is backed up while it is. Leave it first."); return; }
    if (!state.cloud || !state.cloud.optedIn || !state.cloud.playerId) { say("This phone has no backup to write to: no account and no group."); return; }
    say("Backing up...");
    try {
      await cloudSync();
      const r = await rpc("get_player", { p_id: state.cloud.playerId, p_secret: state.cloud.secret });
      const pr = (r && r.progress) || {};
      say(`The server holds: ${Array.isArray(pr.archive) ? trips(pr.archive) : "no trips"}, ${Array.isArray(pr.said) ? ans(pr.said.length) : "no answers"}. ${here()}`);
    } catch (e) { say("It failed: " + ((e && e.message) || e)); }
  });
  return row;
}
function _whereSeg(after) { return _lookSeg("where-pill", () => { if (_lookCur) _lookCur.ring(true); after(); }); }
function _whereShow() {
  return { tab: "home", noRing: true, top: true, seg: _whereSeg, find: ".home .hero-where",
    prep: () => { betweenSimSet({ mode: "rest", rec: (typeof lastTripRecord === "function" && lastTripRecord()) || MEDAL_SAMPLE, done: 26, total: 30 }); renderHome(); },
    done: () => betweenSimSet(null),
    say: "Home at rest between trips, a sample. After: a pill in the tile's top left corner, New trip. Hide puts this box away." };
}
function _ringDigitsShow() {
  return { tab: "home", noRing: true, find: ".home .at-ring",
    prep: () => { betweenSimSet({ mode: "finishing", rec: (typeof lastTripRecord === "function" && lastTripRecord()) || MEDAL_SAMPLE, done: 17, total: 30 }); renderHome(); },
    done: () => betweenSimSet(null),
    say: "Home between trips, a sample at 17 of 30. Flip Before and After and watch the 1." };
}
// A change with no one screen to point at (it shows after an answer, or on a card): a line and a button that opens the quickest way to it.
function _playRow(text, label, open, here) {   // here: the thing opens from the Test Lab and comes back to it (a lab run); otherwise from Home
  const row = el(`<div class="set-d" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px"><span>${text}</span><button style="${_LOOK_BTN};flex:none">${label}</button></div>`);
  row.querySelector("button").addEventListener("click", () => { if (here) return open(); navTo("home"); setTimeout(open, 450); });
  return row;
}
// Home on day 3 of a 7 day trip, a sample (trips.js tripSim; the pick itself is not marked under a sample, a pause is real)
function _pickPausedSeg(after) { return _lookSeg("pick-paused", () => { if (_lookCur) _lookCur.ring(true); after(); }); }
function _pickPausedShow() {
  return { tab: "home", noRing: true, top: true, seg: _pickPausedSeg, find: ".home .hero-tile",
    prep: () => { tripSimSet({ day: 3, days: 7 }); renderHome(); },
    done: () => tripSimSet(null),
    say: "Home on day 3 of a 7 day trip, a sample. Press Hide, pick a place, press the arrow, answer one or two, then leave with the X and pause. After: Home's tile is the paused session. Before: the pick tile again." };
}
const LOOK_SECTIONS = [
  { f: "ding-mixed", title: "The right-answer ding froze the page", rows: add => {
    add.note("<b>New in v726, from your sound test.</b> Your phone's numbers: the ding alone takes 0.02 seconds. Played 0.4 seconds into the word it stopped the whole page for 0.80 seconds, and as the word ended, 0.79. From 0.3 seconds after the word it is 0.03 again. Your cards say the same: every slow ding came within 0.2 seconds of the word ending. The app asks the phone for a sound mode that takes the speaker over, so the phone makes the page wait while it hands the speaker across. In the phone's mixing mode the same two rounds took 0.02 seconds and the word ran to its end.");
    add.note("<b>After:</b> the mixing mode. The ding plays the moment you answer, over the word, and the word finishes instead of being cut. <b>Before:</b> as live. The v723 change (the ding waiting for the word) is withdrawn: it put every ding exactly where the phone freezes.");
    add.note("Only your phone can tell two things: whether the ding is loud enough over the word, and whether it still plays with the phone on silent. In the mixing mode it very likely will not, the same as the voice.");
    add.node(_playRow("Four new word cards, straight in. Tap the meaning while the word is being said, and just as it ends.", "Open a card", () => startCardPreview(), true));
  } },
  { f: "slide-flat", title: "Screens that jump as they arrive", rows: add => {
    add.note("Your recordings 12/14 (21:07 and 21:25), measured: while a screen slides in, the tiles are drawn 5 pixels higher than their true place (2 for a single row) and a card's two buttons 2 pixels higher, and they land on the frame the slide ends. The same jump is in your 19:51 recording, from before tonight's changes, so the whole-point rounding did not cause it, and it did not cure it either. It began on 11/29, when I changed the slide to let go at its end (the fix for the card moving under a pressed number). After: the slide moves the screen in a way that never needs letting go, so everything is in its true place from the first frame. Please watch two things: that nothing jumps as a screen arrives, and that the slide itself is as smooth as before. I cannot see either in my preview.");
    add.node(_playRow("Four sentences to build, straight in. Watch the tiles as each one arrives.", "Build a sentence", () => startBuildPreview(false), true));
    add.node(_playRow("Four new word cards, straight in. Watch the two buttons as each one arrives.", "Open a card", () => startCardPreview(), true));
  } },
  { f: "whole-points", title: "Why things jump: every block on a whole point", rows: add => {
    add.note("Your question 12/14. The sentence screens place things at shares of the screen's height (the built line at 47 per cent, the tiles at 73). A share of the screen is almost never a whole pixel: at your phone's screen size the built line comes out at 354.44 points in my preview. The phone has to round that, and it rounds one way for things painted with the page and another for things that are sliding, fading or pressed. So each time something near a part-pixel starts or stops moving, it can hop a pixel or two. That is the drop after a right answer, the bump in the built line, the card that moved under a pressed chip, the cut pill and the cut buttons: one cause, fixed one place at a time until now. After: every one of those places is rounded to a whole point first. Nothing moves by as much as one point, so there is nothing to see except that things hold still. The readout under this box shows the numbers on your phone: a star marks a block still on a part-point.");
    add.node(_playRow("Four sentences to build, straight in. Nothing is recorded.", "Build a sentence", () => startBuildPreview(false), true));
  } },
  { f: "fuse-steady", title: "The built sentence, as the tiles become words", rows: add => {
    add.note("Your recording 12/14, measured frame by frame on both sentences in it: while the words grow, the line steps up and down a point several times, sits a point low for four frames near the end, then jumps up to rest (the bump you saw at 7.5 seconds). An iPhone rounds a line to whole points each time its text size changes. After: the line's place is fixed from the first frame and only the letters grow, so there is nothing to round. It starts and rests where it does today. My preview does not round this way, so only your phone can say.");
    add.node(_playRow("Four sentences to build, straight in. Nothing is recorded. Then flip Before and play them again.", "Build a sentence", () => startBuildPreview(false), true));
  } },
  { f: "opts-whole", title: "The two buttons on a new word card", rows: add => {
    add.note("<b>Changed in v720.</b> Your recording 12/14 (21:07): the buttons are whole now, but the whole row drops 2 pixels on the frame the card stops sliding. Your screenshot from before shows the same offset: the buttons drawn 3 pixels lower than their layer, which is what cut them. Cause, as measured: the row's true place is a part-point (the card's small lines are half a point tall), and the phone puts the row's layer on the whole point. After: the row is nudged, by under half a point, to start on a whole point, so the two agree. It cannot be seen in my preview.");
    add.node(_playRow("Four new word cards, straight in. Nothing is recorded.", "Open a card", () => startCardPreview(), true));
  } },
  { f: "ring-digits", title: "The number inside the ring", rows: add => {
    add.note("You asked if the ring's number is Jakarta. It is, but it was set in the typeface's fixed-width digits: the 1 has a foot and the figures sit wider, so it looks like a different typeface from the other dial numbers. After: the same digits as the readiness dial. Look at the 1.");
    add.show("Home between trips: the ring.", _ringDigitsShow());
  } },
  { f: "pick-paused", title: "A paused daily pick, on Home", seg: _pickPausedSeg, rows: add => {
    add.note("You paused a daily pick session and Home still showed the pick tile. After: a session paused today takes the tile (Paused, Continue: Review, how far you got), as it does off the trip. Finishing it spends the day's pick. The pause is a real one: it stays on Home's tile today until you finish it.");
    add.show("Home, day 3 of 7: pause a pick.", _pickPausedShow());
  } },
  { f: "reveal-still", title: "The English line after a right answer", rows: add => {
    add.note("<b>Changed in v718.</b> Your recording 12/14, with After on: the drop at the end is gone (the line rests and stays). What you saw at 8.3 seconds is the line creeping up 2 pixels over 150 ms while it fades in: it appears halfway through the reveal's small rise. After now has no rise: the line fades in where it rests. That also takes the 5 pixel rise off the Spanish answer line on screens where it appears with the English. Before is as live: the rise, then the drop.");
    add.node(_playRow("Four listen-and-builds, straight in: the English line arrives after each. Nothing is recorded. Then flip Before and play them again.", "Play an answer", () => startBuildPreview(true), true));
  } },
  { f: "where-pill", title: "Where to next? tile: a pill", rows: add => {
    add.note("The tile had no pill in its corner; every other Home tile has one. After: it reads New trip (your words 12/13). It is a label, not a button: a tap on it opens Where to next? like the rest of the tile.");
    add.show("Home at rest: the tile.", _whereShow());
  } },
  { f: "trip-backup", title: "Trips and medals, in your backup", rows: add => {
    add.note("Until now a finished trip, its medal and its record lived on this phone only, so a reinstall lost them; and an answer to What did you want to say and couldn't? reached nobody. After: both are kept in your backup with the rest of your progress, and come back on a restore. Nothing on any screen changes. The button reads the server back, so you see what it holds. <b>New in v707:</b> a trip that was closed but whose record is gone (yours: Spain, Nov 11) is made again when the app opens, from your daily readiness log and your session log.");
    add.node(_backupRow());
  } },
];
