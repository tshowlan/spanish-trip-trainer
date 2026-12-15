/* app.js — entry point: boots the app and wires top-level routing.
   Engine, screens, content, and cloud live in their own files (see index.html load order). */

/* ============================== boot ============================== */
applyTheme();
initSplash();
if (typeof initPortraitOnly === "function") initPortraitOnly();   // portrait only (Tom 9/22)
migrateTrips();
migrateScoring();
migrateItemIds();     // remap SRS keys to lesson-independent ids (pack:slug) — before deck/scores read them
rebuildDeck();
if (typeof cleanKnownHistory === "function") cleanKnownHistory();   // Known is a flag (chat 11/5): the first Known's fabricated records go
if (typeof migrateRetentionEntry === "function") migrateRetentionEntry();   // retention-entry: words met before today enter as reviewed
if (typeof repairLabDue1105 === "function") repairLabDue1105();             // one-time: the 11/5 lab press that sank the place sentences (Tom 11/6)
migrateXpToFloor();   // one-time XP→legacy-tier-floor grandfather (§4.1); no-op once migrated
checkTripCompletion();// §5.1: archive a trip whose date has passed (also runs tier eval)
if (typeof rebuildLostTrip === "function") rebuildLostTrip();   // a closed trip whose record went with the phone's storage (STAGED trip-backup)
applyTierUpdate();    // evaluate status tier on app open (§2.2)
initTabbar();
const _lf = $("#lang-flag"); if (_lf) _lf.addEventListener("click", renderTrips);   // §3.2 header language switcher
// Robust boot: a render/auth error must NEVER strand the user on the splash. runSplash() always
// runs (even on throw), so worst case they still land on a usable screen. This defends against
// mid-deploy version skew (new index.html + a stale cached script) bricking startup.
function _bootRender(handled) {
  try { if (!handled) { if (!state.profile) renderOnboarding(); else renderHome(); } }
  catch (e) { console.error("Tripfluent: boot render failed", e); try { renderOnboarding(); } catch (_) {} }
  if (typeof speedBootDone === "function") speedBootDone();   // the speed log's start line: the first screen is built (Test Lab)
}
handleAuthRedirect()
  .then(handled => { _bootRender(handled); })
  .catch(e => { console.error("Tripfluent: auth redirect failed", e); _bootRender(false); })
  .finally(() => { runSplash(); bootSync().catch(() => {}); });   // pull-merge-push: boot never blind-pushes
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js")
    .then(reg => { try { reg.update(); } catch (_) {} })    // force an update check every boot — waiting workers stop waiting
    .catch(() => {});
}

// Flush progress to the cloud when the app is backgrounded or closed, so recent work is never
// stranded only on-device (e.g. before a reinstall). keepalive lets the request outlive the page.
// No-op unless opted in. visibilitychange fires on mobile app-switch; pagehide on tab/app close.
addEventListener("visibilitychange", () => { if (document.hidden) cloudSync({ keepalive: true }).catch(() => {}); });
addEventListener("pagehide", () => { cloudSync({ keepalive: true }).catch(() => {}); });
