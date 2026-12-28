/* ---------- floating bottom tab bar ---------- */
// §3.1 tab map: Home = state + action; Learn = content library + Phrases (folded in as a view);
// Progress = reflection (trends, archive, tier); Profile = settings/reminder/account. Quests and
// Phrases both dissolved as tabs (Phrases lives on inside Learn).
const TABS = [
  { id: "home",     label: "Home",     icon: "house",         render: () => renderHome() },
  { id: "learn",    label: "Learn",    icon: "book-open",     render: () => renderLearn() },
  { id: "progress", label: (typeof isStaged === "function" && isStaged("stats")) ? "Stats" : "Progress", icon: "chart-line-up", render: () => renderProgress() },
  { id: "profile",  label: "Profile",  icon: "user",          render: () => renderProfile() }
];
function initTabbar() {
  const bar = document.getElementById("tabbar");
  if (!bar) return;
  // the light is ONE element that travels (decisions 2026-07-17), never per-tab decoration that swaps
  bar.innerHTML = `<div class="navlight"><span class="nl-glow"></span><span class="nl-flare"></span><span class="nl-notch"></span></div>`
    + TABS.map(t => `<button class="tab" data-tab="${t.id}">${icon(t.icon, 23)}<span>${t.label}</span></button>`).join("");
  bar.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => _tabTap(b.dataset.tab)));
}
const _reduceMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
// slide the nav light onto the active tab; returns that tab's centre in VIEWPORT x (the bloom's anchor)
function _positionNavLight(active) {
  const bar = document.getElementById("tabbar"); if (!bar) return null;
  const light = bar.querySelector(".navlight"), btn = bar.querySelector(`.tab[data-tab="${active}"]`);
  if (!light || !btn) return null;
  const barR = bar.getBoundingClientRect(), btnR = btn.getBoundingClientRect(), cs = getComputedStyle(bar);
  // left:0 sits at the PADDING BOX edge, which is inset by the border only (the padding is inside it) —
  // adding paddingLeft here shifted the whole light one padding-width to the left.
  const originX = barR.left + (parseFloat(cs.borderLeftWidth) || 0);
  const centre = btnR.left + btnR.width / 2;
  light.style.transform = `translateX(${(centre - originX - light.offsetWidth / 2).toFixed(1)}px)`;
  return centre;
}
/* THE ONE LIGHT (Tom 2026-10-02): the app has a single candle. Its source sits in the bottom-left corner on Home and under the active
   tab everywhere else, and when the tab changes it GLIDES to its new place a beat behind the nav line, the flame following the candle
   as someone walks with it. It is two layers: a broad WASH that never moves on its own, and a small CORE at the source that breathes
   and flickers, so the flame lives at the source and the page's background holds still. (It replaces July's .bloom and the 9/29
   stationary corner candle.) */
function _setBloom(active, anchorX) {
  const old = document.querySelector(".bloom"); if (old) old.remove();
  ensureCandle();
  const c = document.querySelector(".tab-candle"), pos = c && c.querySelector(".candle-pos"); if (!pos) return;
  const r = c.getBoundingClientRect(); if (!r.width) return;
  const a = active === "home" ? -0.14 * r.width : (anchorX != null ? anchorX - r.left : r.width / 2);   // Home: the corner, as its ground always was
  const tx = (a - r.width / 2).toFixed(1) + "px";
  if (!c.dataset.placed) { pos.style.transition = "none"; pos.style.setProperty("--tx", tx); void pos.offsetWidth; pos.style.transition = ""; c.dataset.placed = "1"; }   // no glide on first paint
  else pos.style.setProperty("--tx", tx);
}
/* THE LIGHT ANSWERS THE TAP (tab-quick, SHIPPED v735; Tom 12/15: "Ours feels slightly delayed when clicking a farther tab"; his ESPN recording,
   measured: its bubble starts on the touch and lands in 0.15 to 0.20 s, one tab away or four). Ours did nothing in the bar until the page
   had faded out (180 ms), then travelled 260 ms: about 0.45 s from tap to landed. Under the switch the gold tab and the light move at the
   tap; the light is carried on a spring, there at 0.17 s at any distance, a little past, and settled by 0.48 s, stretching on the way
   and squashing as it lands (styles.css; his second look 12/15: "missing movement ... bounce and settles ... more organic"). The page
   still fades and is drawn as before, 180 ms later.
   THE LIGHT FLARES AS IT IS CARRIED (tab-pulse, SHIPPED v735 as the steady orange, see _flareKind; his ask 12/15: "is there any light pulse of the tab bar that we can adopt?"): one
   soft bloom from the light's own place, rising as it travels, at its fullest as it lands, gone by half a second. It rides the one light
   (the one-light law): no per-tab decoration. */
// The light's orange (tab-pulse, shipped v735): the low orange glow is on the light whenever the bar shows; styles.css does the rest.
function _flareKind() {
  const light = document.querySelector("#tabbar .navlight"); if (!light) return;
  light.classList.toggle("steady", isStaged("tab-pulse"));
}
function _navLightNow(tabId) {
  const bar = document.getElementById("tabbar"); if (!bar || !bar.classList.contains("show")) return;
  const was = bar.querySelector(".tab.active"); if (was && was.dataset.tab === tabId) return;
  if (isStaged("tab-quick")) {
    const ids = TABS.map(t => t.id), hop = Math.max(1, Math.abs(ids.indexOf(tabId) - ids.indexOf(was ? was.dataset.tab : tabId)));
    bar.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
    const light = bar.querySelector(".navlight");
    if (light && !_reduceMotion()) { light.style.setProperty("--hop", hop); light.classList.remove("go"); void light.offsetWidth; light.classList.add("go"); }   // the stretch and the squash, longer for a longer hop
    _setBloom(tabId, _positionNavLight(tabId));
  }
  if (isStaged("tab-pulse") && !_reduceMotion()) {
    const light = bar.querySelector(".navlight"); if (!light) return;
    light.style.setProperty("--pulse-wait", isStaged("tab-quick") ? "0ms" : "180ms");          // without tab-quick the light leaves 180 ms later: the bloom waits with it
    _flareKind();
    light.classList.remove("pulse"); void light.offsetWidth; light.classList.add("pulse");   // restart the one flare
  }
}
/* THE TAB YOU ARE ON, TAPPED (tab-same, SHIPPED v735; Tom 12/16: "when you press the tab you are already on, does it have to reload? is that
   just how a web app works", and, of the flare starting when he picked it in the Test Lab: "the button flickers and stays put. Can we
   have that happen when u press the tab you are on?"). It did reload, and only because navTo fades and redraws on every tap. Under the
   switch a tap on the tab you are on: the light flares where it stands (whichever flare is picked; nothing if tab-pulse is off); if the
   tab's own first screen is showing, nothing is drawn again, and a page scrolled down goes back to its top (the phone's own habit); if a
   screen opened inside the tab is showing (the trip profile under Profile), it goes back to the tab's first screen, as before.
   Only a finger on the bar comes here: the app's own navTo calls redraw as they always did. */
function _flareHere() {
  const light = document.querySelector("#tabbar .navlight"); if (!light || !isStaged("tab-pulse") || _reduceMotion()) return;
  _flareKind(); light.style.setProperty("--pulse-wait", "0ms");
  light.classList.remove("pulse"); void light.offsetWidth; light.classList.add("pulse");
}
function _tabTap(tabId) {
  const bar = document.getElementById("tabbar"), act = bar && bar.querySelector(".tab.active");
  if (!isStaged("tab-same") || !act || act.dataset.tab !== tabId) return navTo(tabId);
  _flareHere();
  const app = document.getElementById("app");
  if (!app || !app.querySelector(":scope > .tab-screen, :scope > .home")) return navTo(tabId);   // a screen opened inside the tab: back to its first screen
  const sc = document.scrollingElement || document.documentElement;
  if (sc.scrollTop > 4) sc.scrollTo({ top: 0, behavior: _reduceMotion() ? "auto" : "smooth" });
}
function navTo(tabId) {
  const tab = TABS.find(t => t.id === tabId) || TABS[0];
  const app = document.getElementById("app");
  _navLightNow(tab.id);
  // A TAB OPENS AT ITS TOP (inside "tab-titles", found 12/28): the page kept the last tab's scroll depth, so a tab could open part-way down,
  // and its header would open already shrunk. The move happens while the old content is faded out. Learn's own return-to-place runs after.
  const top = () => { if (typeof isStaged === "function" && isStaged("tab-titles")) window.scrollTo(0, 0); };
  if (!app || _reduceMotion()) { top(); return tab.render(); }
  app.classList.add("tab-fade");                       // content crossfades while the light glides
  setTimeout(() => { top(); tab.render(); app.classList.remove("tab-fade"); }, 180);
}
function showTabbar(active) {
  document.body.classList.remove("in-runner");   // every tab surface restores the rail
  tabTitleStyle();                               // the header's drawing, before the tab lays out
  const bar = document.getElementById("tabbar");
  if (active !== "home" && typeof clearHomeAtmo === "function") clearHomeAtmo();   // tear down the home photo/glow off-home
  ensureCandle();                                                                  // ONE corner light under every tab, made once, never restarted (Tom 9/29)
  if (!bar) return;
  bar.classList.add("show");
  _flareKind();   // the steady orange glow is there from the first paint, not only after a tap
  bar.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === active));
  // measure a frame later: rects taken in the same tick the bar becomes visible are stale,
  // which anchored the bloom to garbage x on first paint (light landing off-column)
  const place = () => _setBloom(active, _positionNavLight(active));   // the nav line and the one light take their places
  requestAnimationFrame(place); setTimeout(place, 80);                  // the timer is the fallback when frames are not running (a backgrounded tab); placing twice is harmless
  setTimeout(tabTitleSync, 0); setTimeout(tabTitleSync, 120);           // the tab's own name on the top bar, once its screen is drawn
}
/* THE TAB'S NAME IS THE HEADER (Tom 12/28, STAGED "tab-titles"). First cut: the big name scrolled away and the same word showed small and
   centred on a bar. Tom, with a picture of each: "I feel like we are blending two types of header designs. Can I see one option where the
   left headers are static at the top and then another where the centered smaller text starts at the top and stays as one scrolls".
   So the bar has three drawings, picked in the Test Lab (pick "tabtitle"):
     left   the big name at the left, fixed at the top; the page scrolls under it
     shrink the same, and the word shrinks to the small size over the first 40 of scroll and stays at the left (Tom, after playing the
            centred small one: "I dont think the centered small works by itself, lets ditch that option and replace it with one that
            has the big font shrink to the small font size and stays on the left")
     blend  the first cut, kept to compare
   One fixed bar, made once. The veil behind the word fades in once the page has scrolled, on a layer it keeps (the iPhone part-point
   rule). No font-size is ever animated: the shrink is a scale of the one drawn word, on a layer it also keeps, tied to the scroll
   depth itself (not a timed animation), and it ends on whole points. */
const TAB_TITLE_STYLES = ["left", "shrink", "blend"];
const TT_SHRINK = { over: 40, scale: 15 / 28, up: 11, band: 20 };   // scroll depth it takes; small size over big size; how far the word's middle rises; how much shorter the band behind it gets
// HOW FAST IT SHRINKS (Tom 12/28: "i like it but it shrinks too fast, can u include options 25% and 50% slower"): the scroll depth the shrink
// takes. 40 was the first; three quarters of that speed is 53, half of it is 80. Pick "ttspeed", read on each scroll.
const TT_SPEEDS = { "40": 40, "53": 53, "80": 80 };
function ttShrinkOver() { const v = typeof labPick === "function" ? labPick("ttspeed", "40") : "40"; return TT_SPEEDS[v] || TT_SHRINK.over; }
function tabTitleStyle() {   // the drawing's class on <html>, set before a tab draws so its first frame is already laid out for it
  const s = (typeof labPick === "function" && labPick("tabtitle", "left")) || "left", cl = document.documentElement.classList;
  TAB_TITLE_STYLES.forEach(k => cl.toggle("tt-" + k, k === (TAB_TITLE_STYLES.includes(s) ? s : "left")));
  return TAB_TITLE_STYLES.includes(s) ? s : "left";
}
function tabTitleSync() {
  let bar = document.getElementById("tabtitle");
  if (!bar) { bar = el(`<div id="tabtitle" aria-hidden="true"><span></span></div>`); document.body.appendChild(bar); }
  const style = tabTitleStyle();
  const h = document.querySelector("#app > .tab-screen > .screen-head h2, #app > .tab-screen > .learn-head .learn-title");
  if (!h || !(typeof isStaged === "function" && isStaged("tab-titles"))) { bar.classList.remove("on", "veil"); return; }
  if (bar.firstChild.textContent !== h.textContent) bar.firstChild.textContent = h.textContent;
  /* THE WORD WEARS THE PAGE TITLE'S OWN TYPE (Tom 12/28: "did we use the wrong font? its different from the before version"). It was my
     mistake: v759 gave the bar's big word --font-display (Lato), and the page's titles are Plus Jakarta Sans. Now the face, weight and
     letter spacing are read from the title the word stands for, so they cannot drift apart again. Read once per tab and drawing. */
  const key = style + "|" + h.textContent + "|" + (h.closest(".tab-screen") || {}).className;
  if (bar.dataset.k !== key) {
    bar.dataset.k = key;
    const f = bar.firstChild.style;
    f.marginLeft = "";
    if (style === "blend") { f.fontFamily = f.fontWeight = f.letterSpacing = ""; }
    else {
      const cs = getComputedStyle(h), ls = parseFloat(cs.letterSpacing) / (parseFloat(cs.fontSize) || 1);
      f.fontFamily = cs.fontFamily; f.fontWeight = cs.fontWeight; f.letterSpacing = isFinite(ls) ? ls.toFixed(4) + "em" : "";   // as a share of the size: Profile's own title is 26, the bar's word is 28 on every tab
      const dx = Math.round(h.getBoundingClientRect().left - (bar.firstChild.style.transform = "", bar.firstChild.getBoundingClientRect().left));   // and it starts where that tab's title starts (Learn's sits 4 further in)
      if (dx) f.marginLeft = dx + "px";
    }
  }
  const sp = bar.firstChild, y = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);   // never below 0: the pull past the top does not grow the word
  if (style === "shrink") {
    const p = Math.min(1, y / ttShrinkOver()), H = bar.offsetHeight || 78;
    sp.style.transform = `translate3d(0, ${(-TT_SHRINK.up * p).toFixed(2)}px, 0) scale(${(1 - (1 - TT_SHRINK.scale) * p).toFixed(4)})`;
    bar.style.setProperty("--tt-band", ((H - TT_SHRINK.band * p) / H).toFixed(4));   // the band behind the word gets shorter with it, so a slower shrink never leaves a big word on a short band
  } else { if (sp.style.transform) sp.style.transform = ""; bar.style.removeProperty("--tt-band"); }
  if (style === "blend") {
    const safe = parseFloat(getComputedStyle(bar).paddingTop) || 0;
    bar.classList.toggle("on", h.getBoundingClientRect().bottom < safe + 6);   // the big name has gone under the top edge
    bar.classList.remove("veil");
  } else {
    bar.classList.remove("on");
    bar.classList.toggle("veil", y > 2);   // something is under the bar now
  }
}
window.addEventListener("scroll", tabTitleSync, { passive: true });
/* BACK RETURNS TO WHERE YOU WERE (Tom 12/28, STAGED "back-where"): a screen opened from a tab reads, before it clears the page, which tab
   is on screen, and its back arrow draws that tab again. Null when no tab is on screen (opened from another such screen, or the intake). */
function cameFrom() {
  const a = document.getElementById("app");
  if (!a || !(typeof isStaged === "function" && isStaged("back-where"))) return null;
  return a.querySelector(":scope > .home") ? renderHome : a.querySelector(":scope > .tab-screen.learn") ? renderLearn
    : a.querySelector(":scope > .tab-screen.stats-screen") ? renderProgress : a.querySelector(":scope > .tab-screen.settings") ? renderProfile : null;
}
function ensureCandle() {
  if (document.querySelector(".tab-candle")) return;
  const c = document.createElement("div"); c.className = "tab-candle"; c.setAttribute("aria-hidden", "true");
  c.innerHTML = '<div class="candle-pos"><div class="candle-wash"></div></div>';   // one glow, Home's ground as it always was (the 10/2 "core" is gone: Tom did not ask for a different light)
  document.body.insertBefore(c, document.body.firstChild);
}
function hideTabbar() {
  if (typeof clearHomeAtmo === "function") clearHomeAtmo();
  const bar = document.getElementById("tabbar"); if (bar) bar.classList.remove("show");
}
