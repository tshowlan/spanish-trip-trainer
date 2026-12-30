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

  /* PROFILE IN SECTIONS (Tom 12/28, STAGED "profile-sections"): "Make the user experience section. Make reset all progress deeper in the
     settings. Separate out the other test lab adjacent features: Account backed up since, Sync code. Make edit trip profile more
     prominent, def at least near within the same section of the other tiles in the tab. I imagine we want to put the settings used most
     or changed the most at the top". The rows are built once below, then laid out in the old order or the new one. */
  const tidy = isStaged("profile-sections");
  const acctRows = [], labAcct = [];   // labAcct: the backup's times, the last restore and the sync code, shown beside the Test Lab's tools when tidy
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
    // tidy: the row names the account; a failed backup still says so here, because that is the one line a person must not miss
    const acct = el(`<div class="set-row"><div><div class="set-t">Account</div><div class="set-d">${state.account.email}${tidy ? (state.cloudLastPushError ? " · backup FAILED" : "") : " · " + backupLine}</div></div>
      <button class="btn grey" id="logout" style="width:auto;padding:8px 14px;box-shadow:none">Log out</button></div>`);
    acctRows.push(acct);
    const detail = tidy ? labAcct : acctRows;
    if (tidy) { const bl = el(`<div class="set-d" style="margin:2px 0 8px"></div>`); bl.textContent = "Your backup: " + backupLine; labAcct.push(bl); }
    if (state.restoreDebug) {
      const rd = state.restoreDebug;
      const mins = Math.round((Date.now() - rd.at) / 60000);
      detail.push(el(`<div class="set-d" style="margin:2px 0 8px;font-size:11px">last restore ${mins < 1 ? "just now" : mins + " min ago"}: received ${rd.got} phrase records (${rd.gotKeys || "none"}), kept ${rd.kept}, ${rd.lessons} lessons</div>`));
    }
    // debugging + device-carry: the sync code was gated behind Groups; a signed-in user
    // can now copy it directly (it IS the vault address — keep private)
    if (state.cloud && state.cloud.playerId && state.cloud.secret) {
      const syncRow = el(`<div class="set-row" style="cursor:pointer"><div><div class="set-t">Sync code</div><div class="set-d">Copy to move or inspect your backup. Keep it private.</div></div><span class="chev">${icon('caret-right',20)}</span></div>`);
      syncRow.addEventListener("click", () => { const code = state.cloud.playerId + "." + state.cloud.secret;
        if (navigator.clipboard) navigator.clipboard.writeText(code); toast("Sync code copied"); });
      detail.push(syncRow);
    }
    acct.querySelector("#logout").addEventListener("click", () => confirmSheet({ title: "Log out?", body: "Your progress stays on this device and in your account.", confirmLabel: "Log out", cancelLabel: "Stay signed in", onConfirm: () => { doLogout(); renderProfile(); } }));
  } else {
    // tidy: a plain Account row, no gold edge and no plea (Tom 12/28: "everyone should have to create an account so there shouldnt be a need to prompt to back up progress")
    const acct = tidy ? el(`<div class="set-row" style="cursor:pointer"><div><div class="set-t">Account</div><div class="set-d">Create an account or log in</div></div>
      <span class="chev">${icon('caret-right',20)}</span></div>`) : el(`<div class="set-row" style="cursor:pointer;border-color:var(--accent-2)"><div><div class="set-t">Back up your progress</div><div class="set-d">Create an account so a reinstall never wipes your progress</div></div>
      <span class="chev">${icon('caret-right',20)}</span></div>`);
    acct.addEventListener("click", () => renderAuth("signup"));
    acctRows.push(acct);
  }

  const theme = state.theme || "system";
  const themeRow = el(`<div class="set-row"><div><div class="set-t">Appearance</div><div class="set-d">Theme</div></div>
    <div class="seg-toggle" id="theme-seg">
      ${["system", "light", "dark"].map(t => `<button class="seg ${theme === t ? "on" : ""}" data-t="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join("")}
    </div></div>`);
  themeRow.querySelectorAll(".seg").forEach(b => b.addEventListener("click", () => {
    state.theme = b.dataset.t; save(); applyTheme();
    themeRow.querySelectorAll(".seg").forEach(x => x.classList.toggle("on", x === b));
  }));

  const sound = el(`<div class="set-row"><div><div class="set-t">Success sounds</div><div class="set-d">Play a chime on correct answers</div></div>
    <button class="toggle ${state.sound ? "on" : ""}" id="snd"><i></i></button></div>`);

  const remRow = el(`<div class="set-row" style="cursor:pointer"><div><div class="set-t">Practice reminder</div><div class="set-d">${state.reminders.enabled ? `On · ${minToHHMM(state.reminders.morning)}` : "Honest nudges at a time you set"}</div></div>
    <span class="chev">${icon('caret-right',20)}</span></div>`);
  remRow.addEventListener("click", renderReminders);
  const d2 = destInfo(state.profile && state.profile.destination);
  const tripsRow = el(`<div class="set-row" style="cursor:pointer"><div><div class="set-t">Your trips</div><div class="set-d">Active: ${flagMark(d2.key, 13)} ${d2.label} · switch destinations</div></div>
    <span class="chev">${icon('caret-right',20)}</span></div>`);
  tripsRow.addEventListener("click", renderTrips);

  const grpRow = el(`<div class="set-row" style="cursor:pointer"><div><div class="set-t">Group mode</div><div class="set-d">${state.cloud && state.cloud.group ? "In group " + state.cloud.group : "In the Progress tab, share a code, compare strengths"}</div></div>
    <span class="chev">${icon('caret-right',20)}</span></div>`);
  grpRow.addEventListener("click", () => navTo("progress"));

  const editP = el(`<button class="btn grey" style="margin-top:20px">Edit trip profile</button>`);
  editP.addEventListener("click", renderProfileEdit);   // one screen, every selection, never the intake again (Tom 9/7-9)

  const reset = el(`<button class="btn btn--danger" style="margin-top:12px">Reset all progress</button>`);
  reset.addEventListener("click", () => confirmSheet({
    title: "Erase everything?", body: "All progress and your profile will be deleted. This can't be undone.",
    confirmLabel: "Erase everything", cancelLabel: "Cancel", danger: true,
    onConfirm: () => { state = Object.assign({}, DEFAULT_STATE); save(); rebuildDeck(); renderOnboarding(); }
  }));
  if (tidy) {
    const sec = label => { const k = el(`<div class="pl-k pf-k"></div>`); k.textContent = label; return k; };
    const pr = state.profile || {};
    const when = pr.tripDate ? new Date(pr.tripDate + "T00:00:00") : null;
    const bits = [d2.label, when && !isNaN(when) ? when.toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "", pr.tripDays ? pr.tripDays + (pr.tripDays === 1 ? " day" : " days") : ""].filter(Boolean).join(" \u00b7 ");
    // the trip profile leads the tab, drawn as a trip's tile is on Your trips (the flag fills its left end)
    const tripTile = el(`<div class="set-row trip-full pf-trip" style="cursor:pointer"><span class="trip-pane">${destFlagSvg(d2.key, 64).replace('class="flag-art"', 'class="flag-fill" preserveAspectRatio="xMidYMid slice"')}</span>
      <div class="trip-words"><div class="set-t">Trip profile</div><div class="set-d"></div></div><span class="chev">${icon('caret-right',20)}</span></div>`);
    tripTile.querySelector(".set-d").textContent = bits;
    tripTile.addEventListener("click", renderProfileEdit);
    // the reset is a row here and a button one screen down: three deliberate taps where there was one loud button
    const resetRow = el(`<div class="set-row" style="cursor:pointer"><div><div class="set-t">Reset all progress</div><div class="set-d">Erase everything and start again</div></div><span class="chev">${icon('caret-right',20)}</span></div>`);
    resetRow.addEventListener("click", renderResetScreen);
    [sec("Your trip"), tripTile, tripsRow, sec("Preferences"), remRow, sound, themeRow, sec("Account")].concat(acctRows, [grpRow, resetRow, sec("Test Lab")]).forEach(n => wrap.appendChild(n));
    wrap.lastElementChild.classList.add("pf-lab");
  } else {
    acctRows.concat([themeRow, sound, remRow, tripsRow, grpRow, editP, reset]).forEach(n => wrap.appendChild(n));
  }

  const ver = el(`<div class="app-version" id="app-version">Tripfluent</div>`);
    // THE SCENES (dev entry until the tilt wires the real one): play a scene with real state
  // STAGING (process change 9/8): unshipped increments live behind this switch until Tom's word
  const stg = el(`<div class="lab-row" style="border:1px solid var(--accent-2);border-radius:10px;padding:8px 10px;display:block"><label style="display:flex;justify-content:space-between;align-items:center"><span>Staging: play unshipped increments</span><input type="checkbox" id="lab-staging" ${stagingOn() ? "checked" : ""}></label><div id="lab-staged-list" style="margin-top:6px"></div></div>`);
  stg.querySelector("#lab-staging").addEventListener("change", e => { try { localStorage.setItem("sts_staging", e.target.checked ? "1" : "0"); } catch (_) {} toast(e.target.checked ? "Staging on: unshipped increments are live for you" : "Staging off"); applyLook(); renderProfile(); });
  // each staged feature has its own switch, so two shapes can be compared one at a time
  if (!Object.keys(STAGED).length) stg.querySelector("#lab-staged-list").appendChild(el(`<div class="set-d" style="margin-top:4px">Nothing staged right now.</div>`));
  Object.keys(STAGED).filter(f => !LOOK_SECTIONS.some(sec => sec.f === f)).forEach(f => {   // the rest have Before / After in the What changed box
    const optIn = STAGED_OPT_IN.includes(f);
    const row = el(`<label class="set-d" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:4px"><span>${STAGED[f]}${optIn ? " (compare: off by default)" : ""}</span><input type="checkbox" ${isStaged(f) ? "checked" : ""} ${stagingOn() ? "" : "disabled"}></label>`);
    row.querySelector("input").addEventListener("change", e => { if (optIn) setStagedOn(f, e.target.checked); else setStagedOff(f, !e.target.checked); toast(`${f}: ${e.target.checked ? "on" : "off"}`); applyLook(); });
    stg.querySelector("#lab-staged-list").appendChild(row);
  });
  wrap.appendChild(lookFixesBox());   // what changed, each with a place to see it (Tom 12/1)
  wrap.appendChild(screensBox());     // any screen, whenever he wants it again (Tom 12/28)
  if (stagingOn()) wrap.appendChild(sessionMinutesRow());   // the measured session length, for the goal page's figure (chat 12/22)
  wrap.appendChild(speedLogRow());   // the start, the freezes and the slow taps, as this phone measured them (Tom 12/14)
  wrap.appendChild(backupReadRow());   // the backup read back from the server (kept from trip-backup's ship, v729)
  labAcct.forEach(n => wrap.appendChild(n));   // profile-sections: the backup's times and the sync code sit here, with the tools
  // two Test Lab views that were switched on from rows now removed must not stay on with no way to turn them off
  try { localStorage.removeItem("sts_pos_readout"); localStorage.removeItem("sts_stats_asof"); } catch (_) {}
  { const pr = document.getElementById("pos-readout"); if (pr) pr.remove(); }
  wrap.appendChild(stg);
  const fresh = el(`<button class="btn-quiet" style="margin:6px 0 10px">Start over as a fresh learner (keeps your profile)</button>`);
  fresh.addEventListener("click", () => { state.learn = {}; state.lessons = {}; state.chapterDoors = []; save(); rebuildDeck(); toast("Fresh learner: nothing met, nothing done"); renderProfile(); });
  wrap.appendChild(fresh);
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
  sound.querySelector("#snd").addEventListener("click", e => {
    state.sound = !state.sound; save();
    e.currentTarget.classList.toggle("on", state.sound);
    if (state.sound) playSound("correct");
  });
}

/* RESET, ONE SCREEN DOWN (Tom 12/28, STAGED "profile-sections": "Make reset all progress deeper in the settings"). The row on Profile opens
   this screen; the red button here opens the same confirm as before. The sentence is the confirm's own, so no new words are made. */
function renderResetScreen() {
  hideTabbar(); clearFooter();
  const app = $("#app"); app.innerHTML = ""; window.scrollTo(0, 0);
  const wrap = el(`<div class="settings"></div>`);
  wrap.appendChild(el(`<div class="set-head"><button class="close-btn" id="back">${icon('caret-left',26)}</button><h2>Reset all progress</h2></div>`));
  wrap.appendChild(el(`<p class="pf-reset-s">All progress and your profile will be deleted. This can't be undone.</p>`));
  const reset = el(`<button class="btn btn--danger">Reset all progress</button>`);
  reset.addEventListener("click", () => confirmSheet({
    title: "Erase everything?", body: "All progress and your profile will be deleted. This can't be undone.",
    confirmLabel: "Erase everything", cancelLabel: "Cancel", danger: true,
    onConfirm: () => { state = Object.assign({}, DEFAULT_STATE); save(); rebuildDeck(); renderOnboarding(); }
  }));
  wrap.appendChild(reset);
  app.appendChild(wrap);
  wrap.querySelector("#back").addEventListener("click", renderProfile);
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
  /* THE EDITOR IN THE INTAKE'S STYLE (Tom 12/21; SHIPPED v754, 12/22). The `look ? :` forks below are dead on their old side since then.
     Was STAGED "profile-edit-look": "Lets adjust the trip profile to adopt the same style as we just
     made for the intake". The same drawings, not copies: the drawn flag, the date on its line and the length in the middle (tripDateLine),
     the dietary choices and allergies as small round choices (dietBubbleGroups), Back at the top left and Save in the bar at the bottom of
     the screen as the intake's Continue is. The tab bar steps aside while the editor is open, as it does for the intake. */
  const look = true;   // SHIPPED v754 (Tom 12/22: "Yes trip editor is good to ship"); the old drawing below is kept until the intake ships, then deleted with it
  const app = $("#app"); clearFooter(); if (look) hideTabbar(); else showTabbar("profile");
  document.body.classList.remove("in-runner");
  app.innerHTML = "";
  const p = Object.assign({ needs: [], allergies: [], lodging: [], transport: [] }, state.profile || {});
  const d = _peDraft ? (function (x) { _peDraft = null; return x; })(_peDraft) : { tripDate: p.tripDate || "", tripDays: tripDaysOf(p), tripType: p.tripType || null, lodging: (p.lodging || []).slice(), transport: (p.transport || []).slice(),
    needs: (p.needs || []).slice(), allergies: (p.allergies || []).slice(), home: p.home || "", grammar: p.grammar || "neutral" };
  const wrap = el(`<div class="screen profile-edit${look ? " pe-look" : ""}"></div>`);
  if (look) { const top = el(`<div class="onb-top"><button class="onb-back" aria-label="Back">${icon("caret-left", 16)}<span>Back</span></button></div>`); top.firstElementChild.addEventListener("click", () => { clearFooter(); renderProfile(); }); wrap.appendChild(top); }
  wrap.appendChild(el(look ? `<div class="onb-q">Your trip profile</div>` : `<h2>Your trip profile</h2>`));
  wrap.appendChild(el(look ? `<div class="onb-sub">Change anything here. Your lessons follow your answers.</div>` : `<p class="onb-dim">Change anything here. Your lessons follow your answers.</p>`));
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
  if (look) {
    wrap.appendChild(el(`<div class="pe-dest">${di ? destFlagSvg(di.key, 44) : ""}<div><div class="pe-dest-n">${di ? di.label : "Not set"}</div><div class="pe-dest-s">Switch destinations under Your trips</div></div></div>`));
    const when = el(`<div class="wh-when wh-line"></div>`);
    when.appendChild(tripDateLine(() => d.tripDate, v => { d.tripDate = v; }));
    if (tripLenOn()) { const r2 = el(`<div class="wh-w wh-mid"><span class="wh-wl">${TRIP_LEN_WORDS.label}</span></div>`); r2.appendChild(tripDaysStepper(() => d.tripDays, v => { d.tripDays = v; })); when.appendChild(r2); }
    wrap.appendChild(when);
  } else {
  const destSec = section("Destination", `${di ? flagMark(di.key, 13) + " " + di.label : "Not set"} · switch destinations under Your trips`);
  const dateSec = section("Trip date");
  const date = el(`<input class="text-input" type="date" value="${d.tripDate}">`);
  date.addEventListener("change", () => { d.tripDate = date.value; });
  dateSec.appendChild(date);
  if (tripLenOn()) section(TRIP_LEN_WORDS.label).appendChild(tripDaysStepper(() => d.tripDays, v => { d.tripDays = v; }));   // STAGED "trip-length"
  }
  const bind = k => ({ get value() { return d[k]; }, set value(v) { d[k] = v; } });   // single-selects live IN the draft, so re-renders keep them
  const tt = bind("tripType");
  const short = look || (typeof intakeShort === "function" && intakeShort());   // the questions that change nothing are not asked here (Tom 12/20); shipped with the editor as he saw it, v754. What was saved stays saved
  if (!short) {
    chipRow(section("Kind of trip"), TRIP_TYPES.map(t => ({ key: t[0], label: t[1] })), tt, true);
    chipRow(section("Where you're staying", "Unlocks the host and check-out phrases you'll actually need."), LODGING_OPTIONS, d.lodging);
    chipRow(section("Getting around"), TRANSPORT_OPTIONS, d.transport);
  }
  if (look) dietBubbleGroups(d.needs, d.allergies, () => renderProfileEditFrom(d)).forEach(grp => wrap.appendChild(grp));
  else chipRow(section("Anything to tailor for?"), needsList().map(n => ({ key: n[0], label: n[1] })), d.needs, false, k => dietExclusive(d.needs, d.allergies, k, false));
  if (!look && d.needs.includes("allergies")) chipRow(section("Which allergies?", "Your allergy lesson and the scenes' allergy beat follow this."), allergenList().map(a => ({ key: a.key, label: allergenLabel(a) })), d.allergies, false, k => dietExclusive(d.needs, d.allergies, k, true));
  if (!short) {
    const homeSec = section("Where you're from", "Fills \"Soy de ___\" the way you'd say it to a stranger.");
    const home = el(`<input class="text-input" type="text" autocomplete="off" placeholder="New York" value="${d.home}">`);
    home.addEventListener("input", () => { d.home = home.value; });
    homeSec.appendChild(home);
  }
  const gr = bind("grammar");
  if (look) { const gs = el(`<div class="dn-group pe-forms"><div class="pl-k">Adjective forms</div><div class="pe-forms-s">${formsPlain() ? FORMS_PLAIN_LINE : "Spanish adjectives change with the speaker."} This only affects how a few phrases are worded.</div><div class="al-pills"></div></div>`); grammarOptions().forEach(o => { const b = el(`<button class="al-pill${d.grammar === o.key ? " on" : ""}"></button>`); b.textContent = o.label; b.addEventListener("click", () => { d.grammar = o.key; renderProfileEditFrom(d); }); gs.lastElementChild.appendChild(b); }); wrap.appendChild(gs); }
  else chipRow(section("Spanish adjectives change with the speaker. Which forms should we teach you?", "This only affects how a few phrases are worded. Neutral forms are understood everywhere."), GRAMMAR_OPTIONS, gr, true);
  const saveBtn = el(`<button class="btn" style="margin-top:22px">Save</button>`);
  saveBtn.addEventListener("click", () => {
    if (!d.needs.includes("allergies")) d.allergies = [];
    const dateChanged = d.tripDate !== (state.profile || {}).tripDate;
    if (dateChanged && state.profile) { delete state.profile.leftAt; delete state.profile.tripHold; }   // a new date is a new departure
    if (tripLenOn()) { state.profile = Object.assign({}, state.profile || {}, { tripDays: d.tripDays }); tripWindowsReset(); }
    state.profile = Object.assign({}, state.profile || {}, { tripDate: d.tripDate, tripType: d.tripType, lodging: d.lodging, transport: d.transport,
      needs: d.needs, allergies: d.allergies, home: d.home.trim(), grammar: d.grammar }, dateChanged ? { dateSetAt: todayStr() } : {});   // the plan starts at the later of the date set and 42 days out (chat 11/7)
    // THE TOAST SAYS WHAT HAPPENED (Tom 12/22: "Can we change it to just say Profile Saved. Unless the lessons actually changed. Then we say
    // Profile Saved. Lessons Updated"): the deck is read before and after the rebuild, session by session and line by line.
    const deckSig = () => (DECK ? DECK.stages : []).flatMap(st => st.lessons).map(l => l.id + ":" + (l.items || []).map(i => i.es).join("|")).join("\n");
    const was = deckSig();
    save(); rebuildDeck(); save();
    toast(deckSig() !== was ? "Profile saved. Lessons updated." : "Profile saved");
    clearFooter(); renderProfile();
  });
  if (!look) {
  wrap.appendChild(saveBtn);
  const back = el(`<button class="btn-quiet" style="margin-top:10px">Back</button>`);
  back.addEventListener("click", renderProfile);
  wrap.appendChild(back);
  }
  app.appendChild(wrap);
  if (look) {   // Save in the bar at the bottom, the page fading under it only when it scrolls (as the intake's Continue)
    const keepY = renderProfileEdit._y || 0; renderProfileEdit._y = 0;
    const f = footer(""); f.classList.add("onb-foot"); saveBtn.style.marginTop = ""; f.appendChild(saveBtn);
    wrap.style.paddingBottom = (f.offsetHeight + 20) + "px";
    if (document.documentElement.scrollHeight > window.innerHeight + 2) { f.classList.add("over"); wrap.style.paddingBottom = (f.offsetHeight + 20) + "px"; }
    window.scrollTo(0, keepY); return;
  }
  window.scrollTo(0, 0);
  // re-render in place keeps the draft (chip toggles rebuild the screen from the same draft)
  function renderProfileEditFrom(draft) { _peDraft = draft; renderProfileEdit._from = draft; renderProfileEdit._y = window.scrollY; renderProfileEdit(); }   // a tapped choice redraws the page where it was, never back at the top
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
/* SCREENS TO REVISIT (Tom 12/28: "can we move the walk the intake test lab into a section that i can go back to whenever i need to see
   specific user journeys like seeing the first screen after your trip is over would be in that too ... And we should group these too, we
   can put like some of the pop ups or screems that are for hints like for known and for when someone needs to complete previous
   sessions. Of which im assuming the first perfect session is good to remove from test lab too"). A standing shelf under the What
   changed box: nothing here waits for a decision, so it is never renumbered or cleared. Each button opens its screen straight in, on
   made-up answers where his own record would not show it, and saves nothing. The settled changes that wait for chapter 3 (the new
   intake, BY TODAY at one a day, the Known screen) left the What changed box for here; their switches are in the staging list. */
function _madeUpTrip() {   // a finished trip for the after-trip screens, when the record has none
  const d = new Date(Date.now() - 12 * 864e5), iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  return { destination: (state.profile && state.profile.destination) || "spain", tripDate: iso, tripDays: 5, readinessAtDeparture: 42, sessionsCompleted: 20, shown: 0 };
}
// the previous-sessions pop-up as someone who has played nothing gets it on Table sentences; its buttons start nothing
function labGuardPicture() { const all = DECK.stages.flatMap(st => st.lessons), l = all.find(x => x.id === "sent-table") || all.find(x => (x.items || []).some(i => i.sentence)); const need = l ? sessionRequires(l) : []; if (!l || !need.length) return toast("Nothing is needed before that session in this deck."); requiresSheet(l, need, true); }
function screensBox() {
  const box = el(`<div class="lab-row" id="screens-box" style="border:1px solid var(--border);border-radius:10px;padding:10px;display:block;margin-bottom:8px"></div>`);
  box.appendChild(el(`<div style="font-weight:700">Screens to revisit</div>`));
  box.appendChild(el(`<div class="set-d" style="margin-top:4px">Any screen, whenever you want to see it again. Each opens straight in and saves nothing. With staging on you see the staged version.</div>`));
  const group = (title, rows) => { box.appendChild(el(`<div style="font-weight:700;margin-top:14px">${title}</div>`)); rows.forEach(([text, btns]) => box.appendChild(_btnRow(text, btns))); };
  const knownPlay = () => { const sc = state.scoresCache || computeScores(); const same = { readiness: sc.readiness, momentum: sc.momentum, retention: sc.retention }; knownTipScreen(() => renderHome({ ceremony: { before: same, after: same, facts: { newN: 7, stronger: 0, restored: 0, soloed: 0 } } })); };
  const guardPlay = labGuardPicture;
  group("Journeys", [
    ["A new person's first minutes. A small bar rides along with the switches for the screen you are on.", [["Walk the intake", () => renderOnboarding({ walk: true })], ["The adjective screen", _walkAt("grammar", { destination: "spain", date: _inDays(30) })], ["The chapters page", _walkAt("how", { destination: "spain", date: _inDays(30) })]]],
    ["The goal page, by how far off the trip is.", _TRIP_IN.map(([n, label]) => [label, _walkAt("plan", { destination: "spain", date: _inDays(n) })])],
    ["Coming home: the screens on the first open after a trip ends. Yours if you have a finished trip, a made-up one if not.", [["The first open after a trip", () => { if (typeof returnFlow !== "function") return toast("Not in this build."); const rec = (typeof lastTripRecord === "function" && lastTripRecord()) || _madeUpTrip(); returnFlow(rec, { preview: true, from: 0, done: () => { showTabbar("profile"); renderProfile(); } }); }]]],
  ]);
  group("Hints and pop-ups", [
    ["Known, shown where it lives: on Learn the first row slides once.", [["The Learn slide", () => { window._knownPeekAgain = true; navTo("learn"); }]]],
    ["Known, after a first session with every answer right. Then a session's end with made-up rows.", [["The Known screen", knownPlay]]],
    ["A session that needs earlier ones first, as someone who has played nothing gets it on Table sentences. Neither button starts anything here.", [["Previous sessions recommended", guardPlay]]],
    ["BY TODAY on Learn, on a made-up plan: a trip four weeks off, the plan begun 14 days ago, 11 sessions played.", [["BY TODAY", () => labByToday()]]],
  ]);
  group("As someone new", [
    ["A place's page for someone who has played nothing: that is where \u201cNeeded before \u2026\u201d shows. Only the back arrow works.", [["Table", () => placePageMock("table")], ["Paying", () => placePageMock("paying")], ["Help", () => placePageMock("help")]]],
  ]);
  box.appendChild(el(`<div class="set-d" style="margin-top:14px">Settled and waiting for chapter 3, so no longer in the box above: the new intake, BY TODAY at one session a day, and the Known screen. Their switches are in the staging list near the bottom of this page.</div>`));
  return box;
}
/* GOOD TO GO, TICKED IN THE APP (Tom 12/30: "can we add a way for me to checkmark in the app which one is good to go instead of typing it
   out here each time?"). Every entry in the What changed box has a tick. The ticks are kept on this phone only: the app has no way to
   tell Code by itself, so the box has one button that copies the ticked list as a line to paste. A tick ships nothing; it is his word,
   written down. A tick for a switch that has since shipped or gone is dropped. */
const _TICK_KEY = "sts_ship_ticks";
function shipTicks() { let t = {}; try { t = JSON.parse(localStorage.getItem(_TICK_KEY) || "{}") || {}; } catch (e) { t = {}; } Object.keys(t).forEach(k => { if (!(k in STAGED)) delete t[k]; }); return t; }
function shipTickSet(k, on) { const t = shipTicks(); if (on) t[k] = true; else delete t[k]; try { localStorage.setItem(_TICK_KEY, JSON.stringify(t)); } catch (e) { console.warn("tick not kept", e); } }
function shipTickLine() {
  const t = shipTicks(), secs = LOOK_SECTIONS.filter(sec => sec.f in STAGED && t[sec.f]);
  return secs.length ? `Good to go (${APP_BUILD}): ` + secs.map(sec => `${sec.title.replace(/\s*\(settled\)\s*$/, "")} [${sec.f}]`).join("; ") : "";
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
    box.appendChild(el(`<div class="set-d" style="margin-top:4px">Each change has a place to see it. Before and After flip it on the spot. Tick Good to go on the ones you want shipped, then copy your ticks and paste them to Code.</div>`));
    const ticks = shipTicks(), copyRow = el(`<div class="set-d" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;flex-wrap:wrap"><span id="tick-count"></span><button style="${_LOOK_BTN};flex:none">Copy my ticks</button></div>`);
    const count = () => { const n = Object.keys(shipTicks()).length; copyRow.firstElementChild.textContent = n ? `${n} ticked good to go` : "Nothing ticked yet"; };
    copyRow.lastElementChild.addEventListener("click", () => { const line = shipTickLine(); if (!line) return toast("Tick an entry first."); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(line).then(() => toast("Copied. Paste it to Code."), () => toast("Could not copy. " + line)); else toast(line); });
    count(); box.appendChild(copyRow);
    sections.forEach(sec => {
      const h = head(sec.title); h.appendChild(sec.seg ? sec.seg(draw) : _lookSeg(sec.f, draw)); box.appendChild(h);
      if (sec.f in STAGED) { const tk = el(`<label class="set-d" style="display:flex;align-items:center;gap:8px;margin-top:6px;cursor:pointer;min-height:32px"><input type="checkbox" style="width:20px;height:20px;flex:none;accent-color:var(--accent)" ${ticks[sec.f] ? "checked" : ""}><span>Good to go</span></label>`); tk.firstElementChild.addEventListener("change", e => { shipTickSet(sec.f, e.target.checked); count(); }); box.appendChild(tk); }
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
/* THE TEST LAB, CLEARED OUT (Tom 12/19: "clean up the test lab, remove whats been decided"). Gone, each a tool for a question since
   settled: Stats as it stood when the trip began (chat ruled 12/11: Stats never fades), the first open after a trip again and the last
   trip's length (after-trip shipped v705, his dates set v712), the Sound check of 11/27 and the Sound test of 12/15 (ding-mixed shipped
   v727), the positions readout (the jump work shipped v728 to v729), Play the session's end (its ground options retired 11/6), Make
   the asks due and Make the sentences due (both features long live), and the trip batches row (its two batches have buttons in the What
   changed box now). All of it is in git before v736. Kept: the Speed log, the backup readback, staging, a fresh learner, the dietary
   pretend, the scenes readout, and the made-up progress card. */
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
/* (The rows for after-trip, pill-whole and time-sheet left the box at v705: Tom's ship word 12/13, "im good with whats in the whats
   changed lets move forward". Their Show me helpers went with them. A Show me for a drawing fault carries no gold outline: lookShow noRing.) */
/* Trips in the backup (trip-backup, SHIPPED v729). Nothing to look at on a screen, so the row reads the server back: what it holds after a
   backup, beside what this phone holds. Ground truth, not a toast. Kept in the Test Lab after the ship (backupReadRow), as the check. */
// THE NEW USER INTAKE, WALKED (Tom 12/19: "I want to pivot to working on the new user intake"). He cannot see the intake without wiping
// the app, so this plays every screen as a first open would, with none of his own answers carried in, and saves nothing at the end.
// (v742: the row left the Lab while intake-short is staged; that entry in the What changed box carries the Walk button. The row returns if the
// intake work goes on after the ship.)
// HOW LONG A SESSION TAKES, FROM THE RECORD (chat 12/22: the goal page may say "About 6 minutes" only if six is the measured average; Tom's
// records are on his phone, so the Test Lab reads them out). Chapter sessions only, each between half a minute and half an hour (a session
// left open is not a session's length). Leaves the Lab once the figure is settled.
function sessionMinutesRow() {
  const row = el(`<div class="lab-row" style="border:1px solid var(--border);border-radius:10px;padding:10px;display:block;margin-bottom:8px"><div style="font-weight:700">How long a session takes, from your record</div></div>`);
  const line = t => row.appendChild(el(`<div class="set-d" style="margin-top:5px">${t}</div>`));
  const all = (state.sessions || []).filter(s => s && s.ms), fit = s => s.ms >= 30000 && s.ms <= 1800000;
  const stat = list => { const v = list.filter(fit).map(s => s.ms / 60000).sort((a, b) => a - b); if (!v.length) return null; const q = p => v[Math.min(v.length - 1, Math.floor(p * v.length))]; return { n: v.length, mean: v.reduce((a, b) => a + b, 0) / v.length, med: q(.5), lo: q(.25), hi: q(.75), out: list.length - v.length }; };
  const say = (name, st) => st ? line(`<b>${name}:</b> ${st.n} timed. Middle one <b>${st.med.toFixed(1)} minutes</b>, average ${st.mean.toFixed(1)}. Half of them fall between ${st.lo.toFixed(1)} and ${st.hi.toFixed(1)}.${st.out ? ` ${st.out} left out (under half a minute or over half an hour).` : ""}`) : line(`<b>${name}:</b> none timed yet.`);
  say("Chapter sessions", stat(all.filter(s => s.lessonId && s.lessonId !== "__review__")));
  say("Reviews", stat(all.filter(s => s.lessonId === "__review__")));
  const ch = (state.sessions || []).filter(s => s && s.lessonId && s.lessonId !== "__review__" && s.phrases), tot = ch.reduce((t, s) => t + s.phrases, 0), ok = ch.reduce((t, s) => t + (s.correct || 0), 0);
  line(tot ? `<b>Right answers in chapter sessions:</b> ${Math.round(ok / tot * 100)}% of ${tot} exercises over ${ch.length} sessions. (This picks which line of the two a day measure is yours.)` : "<b>Right answers:</b> no chapter sessions recorded yet.");
  line("The goal page says ~4 minutes, set from this record on 12/22 (middle session 3.5, average 3.8).");
  return row;
}
function intakeWalkRow() {
  const row = el(`<div class="lab-row" style="border:1px solid var(--border);border-radius:10px;padding:10px;display:block;margin-bottom:8px"><div style="font-weight:700">The new user intake</div><div class="set-d" style="margin-top:4px">Every screen a new person sees, from the welcome to the plan. None of your own answers are carried in and nothing is saved: your progress and your trip are untouched.</div><div style="display:flex;gap:6px;margin-top:8px"><button style="${_LOOK_HOT}">Walk the intake</button></div></div>`);
  row.querySelector("button").addEventListener("click", () => renderOnboarding({ walk: true }));
  return row;
}
function backupReadRow() {
  const row = el(`<div class="lab-row" style="border:1px solid var(--border);border-radius:10px;padding:10px;display:block;margin-bottom:8px"><div style="font-weight:700">Trips in your backup</div><div class="set-d" style="margin-top:4px">Your finished trips, their medals and your after-trip answers are kept in your backup. This backs up now and reads back what the server holds.</div></div>`);
  row.appendChild(_backupRow());
  return row;
}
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
// A change with no one screen to point at (it shows after an answer, or on a card): a line and a button that opens the quickest way to it.
function _playRow(text, label, open, here) {   // here: the thing opens from the Test Lab and comes back to it (a lab run); otherwise from Home
  const row = el(`<div class="set-d" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px"><span>${text}</span><button style="${_LOOK_BTN};flex:none">${label}</button></div>`);
  row.querySelector("button").addEventListener("click", () => { if (here) return open(); navTo("home"); setTimeout(open, 450); });
  return row;
}
/* THE OLDER STAGED CHANGES, EACH WITH A WAY IN (Tom 12/19). Until now these seven had only a tick in the staging list and had to be hunted
   for in a real session. A change that rewrites the deck (a line swapped, a session added, a cap) is read when the deck is built, so its
   Before / After rebuilds the deck on the spot (_deckSeg). */
function _deckSeg(f) { return after => _lookSeg(f, () => { try { rebuildDeck(); } catch (e) { console.warn("rebuild failed", e); } after(); }); }
function _btnRow(text, btns) {   // one line, then one button per thing to open; each opens straight in
  const row = el(`<div class="set-d" style="margin-top:8px"><div></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"></div></div>`);
  row.firstElementChild.textContent = text;
  btns.forEach(([label, open]) => { const b = el(`<button style="${_LOOK_BTN}"></button>`); b.textContent = label; b.addEventListener("click", open); row.lastElementChild.appendChild(b); });
  return row;
}
const _walkAt = (screen, seed) => () => renderOnboarding({ walk: true, screen, seed });
const _inDays = n => { const d = new Date(Date.now() + n * 864e5); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
/* THE WALK'S OWN BAR (Tom 12/21: "can we add the feature we had earlier where i can change the view option while in the environment? like
   how i could press before/after and hide the test lab. it would be helpful for some of these options"). The Show me bar of 12/1 only knew
   the tab screens; the intake is none of them. So the walk draws the same bar itself, on every screen, holding only the switches that touch
   that screen. A flip draws the screen again in place, answers kept. Hide folds it into the Test Lab chip and it stays folded from screen
   to screen until the chip is tapped. A screen with nothing to flip shows only the chip. */
// a switch with more than two faces (the drawings of one change), as one row of buttons
function _optSeg(get, set, options) {
  return after => {
    const cur = get(), seg = el(`<span style="display:inline-flex;gap:6px;flex:0 1 auto;min-width:0;max-width:100%;flex-wrap:wrap;justify-content:flex-end"></span>`);   // may shrink, so a long row wraps (v763: with flex:none five buttons ran off the edge and two could not be reached, Tom 12/28)
    options.forEach(([v, label]) => { const b = el(`<button style="${cur === v ? _LOOK_HOT : _LOOK_BTN}"></button>`); b.textContent = label; b.addEventListener("click", () => { set(v); after(); }); seg.appendChild(b); });
    return seg;
  };
}
const _keepPick = (k, v) => { try { localStorage.setItem("sts_pick_" + k, v); } catch (e) { console.warn("pick not kept", e); } };
// THE TRIP'S DISTANCE, ON THE GOAL PAGE'S BAR (Tom 12/21: "add the different trip length options to the goals test lab bubble so I can compare").
// It moves the walk's own trip date and draws the page again; nothing is saved. A year out is there because he asked what a far trip is told.
const _TRIP_IN = [[3, "3 days"], [10, "10 days"], [20, "20 days"], [35, "5 weeks"], [44, "6 weeks"], [183, "6 months"], [365, "1 year"]];
const _tripSeg = (after, ctx) => {
  const cur = ctx && ctx.days ? ctx.days() : null, seg = el(`<span style="display:flex;gap:6px;flex-wrap:wrap;flex:1 1 100%"></span>`);
  _TRIP_IN.forEach(([n, label]) => { const b = el(`<button style="${cur === n ? _LOOK_HOT : _LOOK_BTN}"></button>`); b.textContent = label; b.addEventListener("click", () => { if (ctx && ctx.setDate) ctx.setDate(_inDays(n)); }); seg.appendChild(b); });
  return seg;
};
// picks with no switch of their own (Tom 12/22): the size of the adjective pills, the goal page's line, the flag on a trip's row
const _segRow = (text, seg, after) => { const r = el(`<div class="set-d" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap"><span></span></div>`); r.firstElementChild.textContent = text; const put = () => { if (r.children[1]) r.children[1].remove(); r.appendChild(seg(() => { put(); if (after) after(); })); }; put(); return r; };
const _WALK_C = {
  trip:  { n: "The trip is in", seg: _tripSeg, wrap: true },
  pace:  { n: "BY TODAY at one a day", f: "pace-daily" },
  plan:  { n: "", seg: (after, ctx) => { const s = el(`<span style="flex:1 1 100%;color:#b9bdd6"></span>`); s.textContent = ctx && ctx.note ? ctx.note() : ""; return s; }, wrap: true },
};
const _WALK_ON = { plan: ["trip"], bytoday: ["pace", "plan"] };
/* BY TODAY ON A MADE-UP PLAN (Tom 12/22): Learn drawn by learnMockPlan, with the walk's bar over it. A flip draws it again in place. */
function labByToday() {
  let m = null;
  const leave = () => { labWalkBarOff(); showTabbar("profile"); renderProfile(); };
  const draw = () => {
    m = learnMockPlan();
    labWalkBar("bytoday", draw, leave, { note: () => m ? `A made-up plan: the trip is 4 weeks off, the plan began 14 days ago, 11 sessions are played. BY TODAY sits under session ${m.paceN} of ${m.goalN}. A picture: it cannot be pressed.` : "No plan lines were drawn." });
  };
  draw();
}
const _WALK_TOP = { welcome: true };   // the welcome's words and button sit low: its bar rides at the top
let _walkHid = false;   // Hide holds from screen to screen
function labWalkBarOff() { _walkHid = false; _lookBack(); }
function labWalkBar(screen, rerender, leave, ctx) {
  _lookBack();
  const list = (_WALK_ON[screen] || []).map(k => _WALK_C[k]);
  const bar = el(`<div id="look-bar" style="position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom, 0px) + 104px);z-index:400;background:#14182e;border:1px solid var(--accent);border-radius:14px;padding:10px 12px;box-shadow:0 8px 24px rgba(0,0,0,.5);font-family:var(--font-text);font-size:13px;line-height:1.4;color:#f6f4ea"></div>`);
  if (_WALK_TOP[screen]) { bar.style.bottom = "auto"; bar.style.top = "calc(env(safe-area-inset-top, 0px) + 12px)"; }
  if (!list.length) bar.appendChild(el(`<div>Nothing to flip on this screen.</div>`));
  list.forEach((c, i) => {
    const r = el(`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:${i ? 8 : 0}px${c.wrap ? ";flex-wrap:wrap" : ""}"><span></span></div>`);
    r.firstElementChild.textContent = c.n;
    r.appendChild(c.seg ? c.seg(rerender, ctx) : _lookSeg(c.f, rerender));
    bar.appendChild(r);
  });
  const row = el(`<div style="display:flex;gap:6px;margin-top:10px"><button style="${_LOOK_BTN};margin-left:auto">Hide</button><button style="${_LOOK_BTN}">Back to the Test Lab</button></div>`);
  const fold = () => {
    bar.style.display = "none";
    const chip = el(`<button id="look-chip" style="position:fixed;right:10px;top:calc(env(safe-area-inset-top, 0px) + 8px);z-index:400;font:600 12px var(--font-display);padding:7px 11px;border-radius:99px;border:1px solid var(--accent);background:#14182e;color:#f6f4ea;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.45)">Test Lab</button>`);
    chip.addEventListener("click", () => { _walkHid = false; chip.remove(); bar.style.display = ""; });
    document.body.appendChild(chip);
  };
  row.children[0].addEventListener("click", () => { _walkHid = true; fold(); });
  row.children[1].addEventListener("click", () => { leave(); setTimeout(() => { const b = document.getElementById("look-box"); if (b) { b.scrollIntoView({ block: "start" }); window.scrollBy(0, -72); } }, 120); });
  bar.appendChild(row);
  document.body.appendChild(bar);
  if (_walkHid || !list.length) fold();   // nothing to flip: only the chip, so the screen is seen whole
}
/* THE BOX, CLEARED OF WHAT WAS DECIDED (Tom 12/21: "clean up the test lab and remove what was decided already"). Settled parts are folded
   into intake-short, one switch, staged until he ships the whole intake ("lets wait on shipping the intake until we settle this"). v752 folded
   in the welcome's slide ("lets go with 1.6 and smooth looks great") and applied chat's 12/22 rulings inside it. */
// Learn's middle view (Places) for a Show me: the segment is set, then Learn is drawn
const _toPlaces = () => { if (typeof _learnView !== "undefined") { _learnView = "topics"; renderLearn(); } };
const _toPhrases = () => { if (typeof _learnView !== "undefined") { _learnView = "phrases"; renderLearn(); } };
const _learnSeg = (f, redraw) => after => _lookSeg(f, () => { redraw(); if (_lookCur) _lookCur.ring(true); after(); });
const LOOK_SECTIONS = [
  { f: "review-sheet", title: "1. Home: the Review sheet, re-cut", rows: add => {
    add.note("Why: your notes on the sheet behind Home's Review button. It \u201cstill shows machine shop which is outdated\u201d; By place \u201cshould be similar to the places tab visuals\u201d; \u201ci think we need a back button\u201d; and \u201cdo we want to make a way to review just the asks in different forms?\u201d. After: Recommended, still one; then Or choose, with By place (the six tiles with their icons, as on Learn, and your dietary lines) and By ask (the eight asks, each reviewing the sentences you have met on it, at any place). Both lists have a back arrow. The machine shop row is gone: the pack has no machines left, so it could never open. Before: the sheet as it is live.");
    add.node(_btnRow("The sheet, straight in. A tile starts a real review, as it does from Home.", [["Open the Review sheet", () => practiceChooser()], ["By place", () => { practiceChooser(); if (isStaged("review-sheet")) reviewSheet("place"); }], ["By ask", () => { practiceChooser(); if (isStaged("review-sheet")) reviewSheet("ask"); }]]));
  } },
  { f: "review-shapes", title: "2. Review: by place is a visit, by ask is a drill", rows: add => {
    add.note("Why: your note, \u201cWe might need to determine session/exercise structure for review by section. Like by ask, maybe by place too\u201d, and chat's ruling of 12/29. Before: both were the general review over a different pile, the lines taking turns. After, by place: a visit. Up to two words that are slipping come first, once each, then that place's sentences in the order a visit runs; you build or type each one and the answer follows straight after. Changed on your play of 12/30: a word no longer comes twice in a row, and a sentence is never the listen-and-pick kind, since that sat oddly right before the answer. After, by ask: a drill. Up to eight sentences on one ask from different places (never more than three from one place while another has some), built or typed, never the pick-the-meaning kind; three of them are answered, and it ends on an answer. An ask needs three met lines to start; under that its tile shows the count and waits. The app never recommends a drill: it is your own door. The daily pick on a trip takes the visit's shape too.");
    add.node(_btnRow("A visit, straight in, on your own record. Nothing is recorded.", (typeof STATS_PLACES !== "undefined" ? STATS_PLACES : []).map(pl => [pl.name, () => { const met = statsPlace(pl).met.map(m => m.it); if (!met.length) return toast("Nothing is met there yet."); labReviewShape(met, { shape: "place" }, "That is the visit. Nothing was recorded."); }])));
    add.node(_btnRow("A drill, straight in, on your own record. Nothing is recorded.", reviewAsks().map(a => [a.es, () => labReviewShape(a.met, { shape: "ask" }, "That is the drill. Nothing was recorded.")])));
  } },
  { f: "sounds-cards", title: "3. Learn: Sounds you'll say gets Read the cards", rows: add => {
    add.note("Why: your question when the nine sounds left the Phrases list, \u201cShould that live somewhere else? or should we have a more elaborate pronunciation section too\u201d. Chat's answer: no new section; the place for them is that session's own cards, like every other session. I checked, and Sounds you'll say was the one session with no cards sheet. After: its drawer ends in Read the cards, and the sheet has the nine sounds, each with its example word and a speaker, how it is said, its rule, and two more words. Before: no Read the cards on that session.");
    add.node(_btnRow("The sheet, straight in.", [["The Sounds cards", () => { const l = DECK.stages.flatMap(st => st.lessons).find(x => x.sounds); if (!l || !_sessionCards(l).length) return toast("Set this change to After first."); openCardsSheet(l); }]]));
  } },
  { f: "scenes-rest", title: "4. Review: the old scenes are no longer offered", rows: add => {
    add.note("Why: your note, \u201cRecommended is currently recommending some sessions that are old scenes with old exercises and all. Let's remove\u201d. What they are: four scenes written in August, before the chapters (Caf\u00e9 Paloma, Rosa's, The Corner, Toni's Bar), with the old exercise kinds and lines the chapters do not teach. No newer scene was ever built: what was built since is the sentence review (hear it, build it, hear the reply). After: nothing offers a scene. Recommended, Home's tile and the Review button all serve lines to review. Before: a scene is offered when enough of its lines are due, as it is live. Chat ruled on 12/29 that the four are retired for good and not rewritten: review by place, as a visit, is the scene. The Test Lab's own scenes row, lower on this page, can still play one until this ships.");
    add.node(_btnRow("What Recommended would serve right now, read from your record.", [["What is Recommended?", () => { const sc = (typeof sceneReady === "function") ? sceneReady() : null, raw = (typeof pickSceneForReview === "function") ? pickSceneForReview() : null, due = raw && sceneDueMass(raw) >= sceneMassMin(); toast(sc ? `A scene: ${sc.title}` : due ? `Lines to review (the scene ${raw.title} is due but rests)` : "Lines to review (no scene is due anyway)"); }]]));
  } },
  { f: "places-page", title: "5. Places on Learn, and a place on Stats", rows: add => {
    add.note("Why this changed: you liked the new Places screens, and said three things. One, Stats should not open a learning page: \u201cshouldnt it first show something like success rate by session and show whats been met that way?\u201d, with the full list under it, not named for one side (\u201cWhat you hear\u201d). Two, Learn should not carry the stats: \u201cwe shouldnt be blending the use of each tab\u201d. Three, a place not begun should just say Not started. After, on Learn: a place's page shows how much is met, Review, the next session and its sessions; no rates, no list of replies. After, on Stats: a place opens a sheet of its own, with the place's line, each session with its success rate and how much of it is met, and Full list at the bottom for every word and phrase. A session's rate shows once it has ten answers of its own. Since v767 Full list is at the foot of Learn's place page too (\u201cIts relevant for both\u201d), there without the rate line.");
    add.note("The dietary row's icon is the loaf (your pick, 12/28).");
    add.show("Learn, Places.", { tab: "learn", prep: () => { if (!document.querySelector(".place-tile, .topic")) _toPlaces(); }, find: ".topics-intro", noRing: true, seg: _learnSeg("places-page", _toPlaces), say: "After: six tiles with icons; tap one for its page. Before: the six rows with a score, as it is live." });
    add.show("Stats: tap a place there.", { tab: "progress", find: ".screen-head", noRing: true, say: "After: a place opens a sheet by session, with Full list at the bottom. Before: the list of every line, as it is live." });
  } },
  { f: "phrases-tidy", title: "6. Learn: the Phrases list, tidied", rows: add => {
    add.note("Why: your note that some words start with a capital and some do not (\u201cgracias\u201d was there both ways). Chat ruled 12/28: in this list only, every entry starts with a capital; the practice words from Sounds you'll say leave the list; and each phrase shows once (the numbers were listed in three sessions). The sessions themselves are untouched.");
    add.show("Learn, Phrases.", { tab: "learn", prep: () => { if (!document.querySelector("#pb-list")) _toPhrases(); }, find: ".pb-seg", noRing: true, seg: _learnSeg("phrases-tidy", _toPhrases), say: "After: every entry starts with a capital, no Sounds you'll say group, no repeats. Before: the list as it is live. Open a words group to see it." });
  } },
  { f: "phrases-rows", title: "7. Phrases: an open group, drawn plain (settled)", rows: add => {
    add.note("Settled on your pick, not shipped: \u201ci like the plain design for phrases\u201d. An open group has no line down the left and no dark card around each phrase; thin lines separate the phrases and the speaker is a plain gold mark. The other two drawings and their buttons are deleted. Before: as it is live.");
    add.show("Learn, Phrases, with two groups open.", { tab: "learn", prep: () => { if (typeof _pbOpen !== "undefined") { _pbOpen.add("sp0-first-words-1"); _pbOpen.add("sent-counter"); } if (!document.querySelector("#pb-list")) _toPhrases(); }, find: ".pb-seg", noRing: true, seg: _learnSeg("phrases-rows", () => { const y = window.scrollY; _toPhrases(); window.scrollTo(0, y); }), say: "After: the plain drawing. Before: the dark cards, as it is live." });
  } },
  { f: "prices-hour", title: "8. Numbers in chapter 2: four sessions", seg: _deckSeg("prices-hour"), rows: add => {
    add.note("Staged since 11/29, the re-cut after your play. Four keypad sessions, one between two places: Numbers past ten, Prices part 1, The hour, Prices part 2. A price or a time is said once and tapped in. Paying's own lines carry real prices.");
    add.node(_btnRow("Each session whole, straight in. Nothing is recorded.", [["Numbers past ten", () => startLessonPreview("num-past-ten")], ["Prices 1", () => startLessonPreview("num-prices-1")], ["The hour", () => startLessonPreview("num-hour")], ["Prices 2", () => startLessonPreview("num-prices-2")]]));
    add.node(_btnRow("Only the lines this changed inside Paying.", [["Paying's price lines", () => startBatchPreview("prices-hour")]]));
  } },
  { f: "plates-still", title: "9. Which sign?: the signs not picked hold still", rows: add => {
    add.note("Why: your recording, \u201cthe shaking issue we fixed is happening on the sign exercise too\u201d. Measured from it: the words on the two signs you did not pick sat one point high for the 0.2 seconds their fade ran, then dropped back. The earlier fix covered worded buttons only (your Yes and No in the same recording did not move). After: a sign keeps its own drawing layer from the start, so nothing swaps when the fade runs. The look is the same. Not proven until your phone: this only shows on an iPhone.");
    add.node(_btnRow("Three Which sign? in a row, straight in. Pick the right one and watch the other two. Nothing is recorded.", [["Which sign?", () => labSigns([["sign_which", "Salida"], ["sign_which", "Entrada"], ["sign_which", "Abierto"]])]]));
  } },
  { f: "mean-anchored", title: "10. Review: What does this mean? in today's design", rows: add => {
    add.note("Why: your two screenshots, \u201cI also got some old exercise design within review too for tirar and cerrado\u201d. The cause: this exercise drew the new way only inside a word session, and a review is never one, so it fell back to the design from before chapter 1 was rebuilt. After: a chapter 1 word draws in a review as it does in its own session: the sign as a plate, the speaker under it, the choices on the lower line, and one reveal (no second Tirar and Pull under the buttons).");
    add.node(_btnRow("Tirar and Cerrado as a review serves them, straight in. Nothing is recorded.", [["Tirar, Cerrado", () => labSigns([["mc_es2en", "Tirar"], ["mc_es2en", "Cerrado"]])]]));
  } },
  { f: "sign-voice", title: "11. Signs: a voice button after a right answer too", rows: add => {
    add.note("Why: your note, \u201cwhen i got something wrong i got a pop up ... the voice button was there ... though if they get it right they cant press any voice button. Should we change that?\u201d. I think yes: the sign exercises (Read the sign, Which sign?) were the only ones with no speaker anywhere after a right answer. After: the speaker and Tap to hear it again sit with the reveal. Only shows after a RIGHT answer on those two exercises. When the screen is short of room the grey note (This one was fading) gives way first.");
    add.node(_btnRow("One of each, straight in. Answer right to see it. Nothing is recorded.", [["Read the sign, Which sign?", () => labSigns([["sign_act", "Tirar"], ["sign_which", "Salida"], ["sign_act", "Cerrado"]])]]));
  } },
];
