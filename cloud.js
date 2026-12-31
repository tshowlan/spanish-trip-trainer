/* ============================== CLOUD (group + sync) ============================== */
function categoryOf(topic) {
  const t = topic.toLowerCase();
  if (t.includes("core")) return "Core";                     // Stage-0 kit + machines (universal)
  if (t.includes("restaurant") || t.includes("coffee") || t.includes("allerg")) return "Food & Drink";
  if (t.includes("transport") || t.includes("airport") || t.includes("taxi") || t.includes("plane")) return "Transport";
  if (t.includes("walking") || t.includes("direction")) return "Directions";
  if (t.includes("hotel") || t.includes("airbnb")) return "Lodging";
  if (t.includes("landmark") || t.includes("sight")) return "Sights";
  if (t.includes("number") || t.includes("time")) return "Numbers & Time";
  if (t.includes("advanced")) return "Advanced";
  return "Basics";
}
const cloudHeaders = () => ({ apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" });
async function rpc(fn, body, opts) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: "POST", headers: cloudHeaders(), body: JSON.stringify(body),
    keepalive: !!(opts && opts.keepalive)     // let a background/close flush outlive the page
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error((data && data.message) || ("HTTP " + res.status));
  return data;
}
function ensureIdentity() {
  if (!state.cloud) state.cloud = {};
  if (!state.cloud.playerId) {
    state.cloud.playerId = crypto.randomUUID();
    state.cloud.secret = (crypto.randomUUID() + crypto.randomUUID()).replace(/-/g, "");
    save();
  }
}
/* Boot-time sync: PULL-MERGE-THEN-PUSH. A blind push at app open overwrites any server
   progress this device hasn't seen (the 2026-07-26 ambush: every vault repair was clobbered
   the moment the app opened, before the user could sign in to receive it). The pull is
   best-effort; the push only follows it. */
let _cloudHydrated = false;   // THE INVARIANT: no successful pull this session -> no push, ever
async function bootSync() {
  if (state.simMode) return;   // TEST LAB: fabricated progress never touches the vault (no pull, no push)
  if (!state.cloud || !state.cloud.optedIn || !state.cloud.playerId) return;
  await _hydrate();
  if (_cloudHydrated) await cloudSync();
}
async function _hydrate() {
  if (_cloudHydrated) return true;
  try {
    const p = await rpc("get_player", { p_id: state.cloud.playerId, p_secret: state.cloud.secret });
    if (p) { applyPlayer(p); save(); }
    _cloudHydrated = true;                                  // a definitive read (even an empty row) licenses writes
    state.cloudLastPull = Date.now(); save();
    return true;
  } catch (_) { return false; }                             // network not ready: stay read-only, retry on next sync
}
async function cloudSync(opts) {
  if (state.simMode) return;   // TEST LAB seal
  if (!state.cloud || !state.cloud.optedIn) return;          // nothing leaves the device until you join a group
  if (!_cloudHydrated && state.cloud.playerId) {             // never push over a vault you haven't read this session
    const ok = await _hydrate();
    if (!ok) return;                                         // still unreachable: skip this push, never clobber
  }
  ensureIdentity();
  snapshotActive();                                          // make sure the active trip is current in state.trips
  // §3 group rework: with XP gone, the `xp` column is repurposed to carry Trip Readiness so the
  // existing `get_group ... order by xp desc` sorts members by Readiness with zero schema change.
  // Tier + weekly Momentum ride inside the stats JSON under a reserved __score key.
  const sc = state.scoresCache || (typeof computeScores === "function" ? computeScores() : {});
  const scoreBundle = { tier: (typeof currentTier === "function" ? currentTier() : (state.tier || "Newcomer")),
    readiness: sc.readiness || 0, momentum: sc.momentum || 0, sessions7: sc.sessions7 || 0 };
  // AN INSTANCE NEVER RE-PUSHES WHAT IT ALREADY PUSHED (2026-07-26): the farewell push
  // at close was re-sending boot-time state, overwriting anything the server gained while
  // this instance sat idle — the final clobber mechanism. Unchanged state = no-op push.
  const tb = tripBackupOn();   // the trips and the after-trip answers ride the record (STAGED trip-backup): a change to either is a change to push
  const sig = JSON.stringify([state.lessons, state.learn, state.history, state.sessions, state.streak, tb ? state.archive || [] : 0, tb ? state.said || [] : 0]);
  if (sig === _lastPushSig) return;
  try {
    await _syncPlayerRpc(opts, sc, scoreBundle);
    _lastPushSig = sig;
    state.cloudLastPush = Date.now(); state.cloudLastPushError = null; save();
  } catch (e) {
    state.cloudLastPushError = (e && e.message) || "push failed"; save();
    _noteFailedPush(state.cloudLastPushError);
    throw e;
  }
}
let _lastPushSig = null;
/* A RECORD OF FAILED BACKUPS (Tom 12/31: he saw "backup FAILED" under Account on Profile, it was gone the next time he looked, and
   nothing could say what had failed or when: the error line is cleared by the next push that succeeds). Each failed push now leaves a
   line on THIS PHONE: when, what the error said, and whether the phone reported being online. The last ten, in their own storage key,
   outside the progress record, so it adds nothing to what is backed up and can never change a push. Read beside the Test Lab on Profile. */
const _PUSH_FAILS_KEY = "sts_push_fails";
function failedPushes() { try { const a = JSON.parse(localStorage.getItem(_PUSH_FAILS_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { console.warn("failed backups: the record could not be read", e); return []; } }
function _noteFailedPush(msg) {
  try {
    const a = failedPushes();
    a.push({ t: Date.now(), m: String(msg || "push failed").slice(0, 160), on: !(typeof navigator !== "undefined" && navigator.onLine === false), b: (typeof APP_BUILD !== "undefined" ? APP_BUILD : "") });
    localStorage.setItem(_PUSH_FAILS_KEY, JSON.stringify(a.slice(-10)));
  } catch (e) { console.warn("failed backups: this one could not be recorded", e); }
}
async function _syncPlayerRpc(opts, sc, scoreBundle) {
  await rpc("sync_player", {
    p_id: state.cloud.playerId, p_secret: state.cloud.secret,
    p_name: state.cloud.name || "Traveler", p_group: state.cloud.group || null,
    p_xp: Math.round(sc.readiness || 0), p_streak: state.streak,
    p_stats: Object.assign({ __score: scoreBundle }, state.topicStats || {}),
    // notif = the honest score snapshot the (server-side) notification engine cites; stored in the
    // existing progress JSON so no backend schema change is needed to start collecting it.
    p_progress: Object.assign({ history: state.history, scoreHistory: state.scoreHistory || [], trips: state.trips, active: state.active, notif: notifSnapshot() },
      tripBackupOn() ? { archive: state.archive || [], said: state.said || [] } : {})
  }, opts);
}
function genCode() {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 5 }, () => a[Math.floor(Math.random() * a.length)]).join("");
}
function strengths(stats) {
  const cats = Object.entries(stats || {}).filter(([, v]) => v && v.total >= 4)
    .map(([k, v]) => ({ k, acc: v.correct / v.total }));
  if (!cats.length) return null;
  cats.sort((a, b) => b.acc - a.acc);
  return { best: cats[0], worst: cats[cats.length - 1] };
}

function renderGroup() {
  hideTabbar();
  clearFooter();
  const app = $("#app"); app.innerHTML = "";
  const wrap = el(`<div class="settings"></div>`);
  wrap.appendChild(el(`<div class="set-head"><button class="close-btn" id="back">${icon('caret-left',26)}</button><h2>Group</h2></div>`));
  app.appendChild(wrap);
  $("#back").addEventListener("click", renderHome);
  (state.cloud && state.cloud.group) ? renderGroupView(wrap, renderGroup) : renderGroupJoin(wrap, renderGroup);
}

function renderGroupJoin(wrap, rerender = renderGroup) {
  wrap.appendChild(el(`<p class="onb-dim" style="margin-top:0">Learn together. Create a group, share the code with your travel buddies, and see who's best, and worst, at what.</p>`));
  wrap.appendChild(el(`<div class="set-t" style="margin:10px 0 6px">Your name</div>`));
  const name = el(`<input class="text-input" placeholder="Your name" value="${(state.cloud && state.cloud.name) || ""}">`);
  wrap.appendChild(name);
  const createBtn = el(`<button class="btn" style="margin-top:16px">Create a new group</button>`);
  wrap.appendChild(createBtn);
  wrap.appendChild(el(`<div class="set-t" style="margin:22px 0 6px">Have a code?</div>`));
  const codeInput = el(`<input class="text-input" placeholder="Enter group code" style="text-transform:uppercase">`);
  const joinBtn = el(`<button class="btn grey" style="margin-top:10px">Join group</button>`);
  wrap.appendChild(codeInput); wrap.appendChild(joinBtn);

  async function enter(code) {
    ensureIdentity();
    state.cloud.name = name.value.trim() || "Traveler";
    state.cloud.group = code; state.cloud.optedIn = true; save();
    try { await cloudSync(); toast("You're in! Code: " + code); rerender(); }
    catch (e) { state.cloud.group = null; save(); toast("Couldn't connect: " + e.message); }
  }
  createBtn.addEventListener("click", () => enter(genCode()));
  joinBtn.addEventListener("click", () => {
    const c = codeInput.value.trim().toUpperCase();
    c ? enter(c) : toast("Enter a code first");
  });
}

function renderGroupView(wrap, rerender = renderGroup) {
  const code = state.cloud.group;
  wrap.appendChild(el(`<div class="group-code">Group code <b>${code}</b><button class="copy" id="copy">Copy</button></div>`));
  const list = el(`<div id="members"><p class="onb-dim">Loading…</p></div>`);
  wrap.appendChild(list);
  const refresh = el(`<button class="btn grey" style="margin-top:14px">Refresh</button>`);
  const leave = el(`<button class="btn" style="margin-top:10px;background:var(--bg-elevated);color:var(--text-dim)">Leave group</button>`);
  wrap.appendChild(refresh); wrap.appendChild(leave);

  wrap.appendChild(el(`<div class="set-t" style="margin-top:28px">Use on another device</div>`));
  wrap.appendChild(el(`<p class="onb-dim" style="margin-top:4px">Paste this into the app on another phone to carry over your progress. Keep it private.</p>`));
  const sync = `${state.cloud.playerId}.${state.cloud.secret}`;
  const copySync = el(`<button class="btn grey" style="margin-top:6px">Copy my sync code</button>`);
  const restore = el(`<input class="text-input" placeholder="Paste a sync code to restore" style="margin-top:14px;font-size:12px">`);
  const restoreBtn = el(`<button class="btn grey" style="margin-top:8px">Restore from code</button>`);
  wrap.appendChild(copySync); wrap.appendChild(restore); wrap.appendChild(restoreBtn);

  $("#copy").addEventListener("click", () => { navigator.clipboard && navigator.clipboard.writeText(code); toast("Code copied"); });
  copySync.addEventListener("click", () => { navigator.clipboard && navigator.clipboard.writeText(sync); toast("Sync code copied"); });
  refresh.addEventListener("click", () => loadMembers(list, code));
  leave.addEventListener("click", () => {
    confirmSheet({ title: "Leave this group?", body: "You can rejoin anytime with the code.", confirmLabel: "Leave group", cancelLabel: "Stay", onConfirm: () => { state.cloud.group = null; save(); cloudSync().catch(() => {}); rerender(); } });
  });
  restoreBtn.addEventListener("click", () => doRestore(restore.value.trim()));
  loadMembers(list, code);
}

// §3 group view: members compared by Trip Readiness (server sorts by the repurposed xp column desc).
// Warm, comparative, no ranks/podium — the sort order is the ranking.
async function loadMembers(list, code) {
  list.innerHTML = `<p class="onb-dim">Loading…</p>`;
  try {
    const rows = await rpc("get_group", { p_group: code });
    if (!rows || !rows.length) { list.innerHTML = `<p class="onb-dim">No members yet, share the code!</p>`; return; }
    const read = m => { const sc = (m.stats && m.stats.__score) || {}; return Math.max(0, Math.min(100, sc.readiness != null ? sc.readiness : (m.xp || 0))); };
    const wk = m => ((m.stats && m.stats.__score) || {}).sessions7 || 0;
    const rows2 = rows.slice().sort((a, b) => read(b) - read(a));   // defend the sort client-side too
    list.innerHTML = "";
    // §3.1.3 weekly pulse strip
    const top = rows2.reduce((a, m) => (wk(m) > wk(a) ? m : a), rows2[0]);
    if (wk(top) > 0) list.appendChild(el(`<div class="pulse-strip">${icon('lightning', 14)} Most sessions this week: <b>${top.name}</b> (${wk(top)})</div>`));
    rows2.forEach(m => {
      const sc = (m.stats && m.stats.__score) || {};
      const r = read(m), band = readinessBand(r), tier = sc.tier || "Newcomer";
      const sessions = wk(m);
      const stale = m.updated_at && (Date.now() - new Date(m.updated_at).getTime()) / 864e5 > 3;   // §3.2 staleness
      const you = m.name === (state.cloud.name || "") ? ` <span class="you">you</span>` : "";
      list.appendChild(el(`
        <div class="member">
          <div class="m-main">
            <div class="m-name">${m.name}${you} <span class="m-tier">${tier}</span></div>
            <div class="m-stats">${sessions} session${sessions === 1 ? "" : "s"} this week</div>
          </div>
          <div class="m-readiness ${band.cls} ${stale ? "stale" : ""}" title="${stale ? "Not updated in a while" : band.label}">${r}<span class="pct">%</span></div>
        </div>`));
    });
  } catch (e) { list.innerHTML = `<p class="onb-dim">Couldn't load: ${e.message}</p>`; }
}

/* ---- non-destructive merge helpers ----
   A login/restore pulls the server copy DOWN onto whatever is on this device. It must never
   roll progress back: for every lesson and phrase we keep the *more-advanced* of the two sides,
   and we union anything that exists on only one side. (Fixes the reinstall-then-login rollback.) */
function _laterISO(a, b) { return (a || "") >= (b || "") ? (a || b || "") : (b || ""); }
function _mergeLessons(a, b) {
  a = a || {}; b = b || {}; const out = {};
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(id => {
    const x = a[id], y = b[id];
    if (!x || !y) { out[id] = x || y; return; }
    const later = _laterISO(x.at, y.at), base = later === (x.at || "") ? x : y;   // the fresher record's other fields (known, seeded) ride along; tie → local
    out[id] = Object.assign({}, base, { stars: Math.max(x.stars || 0, y.stars || 0), at: later });
  });
  return out;
}
function _mergeLearn(a, b) {
  a = a || {}; b = b || {}; const out = {};
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(id => {
    const x = a[id], y = b[id];
    if (!x || !y) { out[id] = x || y; return; }
    const xr = x.exposures || 0, yr = y.exposures || 0;        // more work done wins; tie → most recently seen
    out[id] = xr !== yr ? (xr > yr ? x : y) : (_laterISO(x.lastSeen, y.lastSeen) === (x.lastSeen || "") ? x : y);
  });
  return out;
}
function _mergeStats(a, b) {
  a = a || {}; b = b || {}; const out = {};
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => {
    const x = a[k], y = b[k];
    out[k] = !x ? y : !y ? x : ((x.total || 0) >= (y.total || 0) ? x : y);   // fuller record; don't double-count
  });
  return out;
}
// the stats record (stats.js): union by day; a day on both sides keeps, per kind, the fuller count (never summed)
function _mergeStatRec(a, b) {
  a = a || {}; b = b || {}; const out = {};
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(day => {
    const x = a[day], y = b[day];
    if (!x || !y) { out[day] = x || y; return; }
    const d = {};
    new Set([...Object.keys(x), ...Object.keys(y)]).forEach(k => { const p = x[k], q = y[k]; d[k] = !p ? q : !q ? p : ((p.n || 0) >= (q.n || 0) ? p : q); });
    out[day] = d;
  });
  return out;
}
function _mergeSessions(a, b) {
  const seen = new Set(), out = [];
  [...(a || []), ...(b || [])].forEach(s => {
    const k = (s.at || "") + "|" + (s.lessonId || "");
    if (!seen.has(k)) { seen.add(k); out.push(s); }
  });
  return out.sort((p, q) => (p.at || "") < (q.at || "") ? -1 : 1);
}
// scoreHistory: one snapshot per day. Union by date (local wins on same-day — it's this device's
// freshest view), sorted ascending, capped to the newest 120 days. Server fills back dates a device lost.
function _mergeHistory(local, server) {
  const by = new Map();
  [...(server || []), ...(local || [])].forEach(r => { if (r && r.date) by.set(r.date, r); });
  return [...by.values()].sort((a, b) => (a.date < b.date ? -1 : 1)).slice(-120);
}
/* THE TRIP ARCHIVE AND THE AFTER-TRIP ANSWERS IN THE SYNCED RECORD (STAGED trip-backup, 12/13). Until now a finished trip (state.archive:
   its medal, its record) and an answer to "What did you want to say and couldn't?" (state.said) lived on the phone only: a reinstall lost
   the trips, and the answers reached nobody. The server keeps the progress JSON as it is sent (no schema change) and get_group never
   returns it, so nothing here is shown to a group.
   Merging down follows the laws: a union, never a replacement. A trip is one record per destination and departure day; where both sides
   hold it this phone's record stands (the same object, so a screen holding it keeps writing to the saved one) and takes the further
   "shown" mark, so the return screens never play twice. An answer is one record per time and text. */
function tripBackupOn() { return typeof isStaged === "function" && isStaged("trip-backup"); }
function _mergeArchive(local, server) {
  const out = (local || []).slice(), by = new Map();
  out.forEach(r => { if (r && r.destination && r.tripDate) by.set(r.destination + "|" + r.tripDate, r); });
  (server || []).forEach(r => {
    if (!r || !r.destination || !r.tripDate) return;
    const k = r.destination + "|" + r.tripDate, mine = by.get(k);
    if (!mine) { by.set(k, r); out.push(r); }
    else {
      const shown = Math.max(r.shown || 0, mine.shown || 0);
      if (mine.rebuilt && !r.rebuilt) { Object.keys(mine).forEach(f => delete mine[f]); Object.assign(mine, r); }   // the record as it was made beats one made again (trips.js rebuildLostTrip)
      if (shown) mine.shown = shown;
    }
  });
  return out.sort((a, b) => ((a && a.tripDate) || "") < ((b && b.tripDate) || "") ? -1 : ((a && a.tripDate) || "") > ((b && b.tripDate) || "") ? 1 : 0);
}
function _mergeSaid(local, server) {
  const out = (local || []).slice(), seen = new Set(out.map(r => (r.at || "") + "|" + (r.text || "")));
  (server || []).forEach(r => { if (!r || !r.text) return; const k = (r.at || "") + "|" + r.text; if (!seen.has(k)) { seen.add(k); out.push(r); } });
  return out.sort((a, b) => (a.at || "") < (b.at || "") ? -1 : (a.at || "") > (b.at || "") ? 1 : 0);
}
function mergeTrip(local, server) {
  local = local || {}; server = server || {};
  return {
    profile: local.profile || server.profile || null,
    lessons: _mergeLessons(local.lessons, server.lessons),
    topicStats: _mergeStats(local.topicStats, server.topicStats),
    sessions: _mergeSessions(local.sessions, server.sessions),
    learn: _mergeLearn(_remapLearnKeys(local.learn), _remapLearnKeys(server.learn)),   // normalize old ids on either side
    stats: _mergeStatRec(local.stats, server.stats)
  };
}

// Merge a remote player record down onto this device (never overwrites newer local progress).
function applyPlayer(r) {
  if (!r) return;
  state.streak = Math.max(state.streak, r.streak || 0);      // streak is global
  if (state.cloud) { if (r.name) state.cloud.name = r.name; state.cloud.group = r.group_code || state.cloud.group; }
  if (r.progress) {
    if (r.progress.history) state.history = [...new Set([...(state.history || []), ...r.progress.history])];
    if (r.progress.scoreHistory) state.scoreHistory = _mergeHistory(state.scoreHistory, r.progress.scoreHistory);   // trend log is now durable
    if (tripBackupOn()) {
      const gotT = Array.isArray(r.progress.archive) ? r.progress.archive.length : null, gotS = Array.isArray(r.progress.said) ? r.progress.said.length : null;
      if (gotT != null) state.archive = _mergeArchive(state.archive, r.progress.archive);
      if (gotS != null) state.said = _mergeSaid(state.said, r.progress.said);
      state.backupDebug = { at: Date.now(), gotTrips: gotT, keptTrips: (state.archive || []).length, gotSaid: gotS, keptSaid: (state.said || []).length };   // what this read received and what the phone holds after it
    }
    if (r.progress.trips) {                                  // per-destination restore
      snapshotActive();                                     // fold live top-level progress into its trip first
      Object.keys(r.progress.trips).forEach(k => {
        state.trips[k] = mergeTrip(state.trips[k], r.progress.trips[k]);   // keep the better of local vs server
      });
      if (r.progress.active && !state.active) state.active = r.progress.active;   // respect this device's active trip
      if (state.active) applyTrip(state.active);             // re-mirror the merged active trip to top level
      // X-RAY (2026-07-26): record what THIS restore actually received and kept — shown in
      // Settings so a failing device testifies instead of being inferred from wreckage
      try {
        const st = (r.progress.trips[state.active] || {});
        state.restoreDebug = { at: Date.now(),
          got: Object.keys(st.learn || {}).length,
          gotKeys: Object.keys(st.learn || {}).slice(0, 2).join(","),
          kept: Object.keys(state.learn || {}).length,
          lessons: Object.keys(state.lessons || {}).length };
      } catch (_) {}
    } else {                                                 // legacy single-trip backup
      if (r.progress.lessons) state.lessons = _mergeLessons(state.lessons, r.progress.lessons);
      if (r.progress.profile && !state.profile) state.profile = r.progress.profile;
      state.topicStats = _mergeStats(state.topicStats, r.stats);
    }
    // a closed trip that neither this phone nor the backup holds a record of is made again, once the merge above is done (trips.js);
    // the caller saves, as for the rest of the read
    if (tripBackupOn() && typeof rebuildLostTrip === "function" && rebuildLostTrip(true) && state.backupDebug) state.backupDebug.keptTrips = (state.archive || []).length;
  }
}

async function doRestore(codeStr) {
  const dot = (codeStr || "").indexOf(".");
  const id = dot > 0 ? codeStr.slice(0, dot) : "", secret = dot > 0 ? codeStr.slice(dot + 1) : "";
  if (!id || !secret) { toast("That doesn't look like a sync code"); return; }
  try {
    const r = await rpc("get_player", { p_id: id, p_secret: secret });
    if (!r) { toast("No match for that sync code"); return; }
    state.cloud = Object.assign({}, state.cloud, { playerId: id, secret, optedIn: true });
    _cloudHydrated = true;                                   // a code restore IS a successful read
    applyPlayer(r);
    save(); rebuildDeck(); toast("Synced! Welcome back."); renderGroup();
  } catch (e) { toast("Restore failed: " + e.message); }
}
