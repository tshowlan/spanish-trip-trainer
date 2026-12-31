/* ---------- helpers ---------- */
const $ = sel => document.querySelector(sel);
const el = (html) => { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; };
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const sample = (arr, n) => shuffle(arr).slice(0, n);
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/[¿?¡!.,;:]/g, "").replace(/\s+/g, " ").trim();

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._tmo); t._tmo = setTimeout(() => t.classList.remove("show"), 2600);
}
/* EVERY SHEET CLOSES BY A DRAG DOWN (Tom 11/2; chat's Stats §6 assumed it): one document-level handler for any .sheet-wrap .sheet.
   The drag starts only when the sheet's own scroll is at the top and the finger moves down, so a long sheet still scrolls; the
   sheet follows the finger; past 90px it slides the rest of the way out and the wrap is removed (no pause), else it snaps back. */
(function sheetDrag() {
  let sheet = null, wrap = null, y0 = 0, dy = 0, dragging = false;
  const move = e => {
    if (!sheet) return;
    dy = e.touches[0].clientY - y0;
    if (!dragging) {
      if (dy > 8 && sheet.scrollTop <= 0) { dragging = true; sheet.style.transition = "none"; }
      else if (dy < 0 || sheet.scrollTop > 0) { stop(); return; }
    }
    if (dragging) { e.preventDefault(); sheet.style.transform = `translateY(${Math.max(0, dy)}px)`; }
  };
  const end = () => {
    const s = sheet, w = wrap, d = dy, was = dragging; stop();
    if (!s || !was) return;
    if (d > 90) {
      s.style.transition = "transform 220ms cubic-bezier(.3,.7,.3,1)"; s.style.transform = "translateY(110%)";   // out the rest of the way, from where the finger left it
      w.classList.remove("show"); setTimeout(() => w.remove(), 240);
    } else { s.style.transition = ""; s.style.transform = ""; }
  };
  const stop = () => { if (sheet) { sheet.removeEventListener("touchmove", move); sheet.removeEventListener("touchend", end); sheet.removeEventListener("touchcancel", end); } sheet = null; wrap = null; dragging = false; };
  document.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) return;
    const s = e.target.closest && e.target.closest(".sheet-wrap .sheet"); if (!s) return;
    stop(); sheet = s; wrap = s.closest(".sheet-wrap"); y0 = e.touches[0].clientY; dy = 0; dragging = false;
    s.addEventListener("touchmove", move, { passive: false }); s.addEventListener("touchend", end); s.addEventListener("touchcancel", end);
  }, { passive: true });
})();
// §3.3 bottom-sheet confirm — replaces the banned confirm(). Primary button is the safe/stay
// action; the destructive choice is the quiet ghost below it. Scrim-tap or the safe button cancels.
function confirmSheet({ title, body, confirmLabel, cancelLabel, danger, onConfirm }) {
  document.querySelectorAll(".sheet-wrap").forEach(n => n.remove());
  const wrap = el(`<div class="sheet-wrap">
    <div class="sheet-backdrop"></div>
    <div class="sheet">
      <div class="sheet-grab"></div>
      <div class="sheet-title">${title}</div>
      ${body ? `<div class="confirm-body">${body}</div>` : ""}
      <button class="btn" id="cs-cancel">${cancelLabel || "Cancel"}</button>
      <button class="confirm-ghost ${danger ? "danger" : ""}" id="cs-ok">${confirmLabel || "Confirm"}</button>
    </div></div>`);
  const close = () => { wrap.classList.remove("show"); setTimeout(() => wrap.remove(), 260); };
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("show"));
  wrap.querySelector(".sheet-backdrop").addEventListener("click", close);
  wrap.querySelector("#cs-cancel").addEventListener("click", close);
  wrap.querySelector("#cs-ok").addEventListener("click", () => { close(); onConfirm && onConfirm(); });
}
// theme: "system" follows the OS (prefers-color-scheme); "light"/"dark" force it.
function applyTheme() {
  const root = document.documentElement;
  const t = state.theme || "system";
  if (t === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", t);
  const bg = getComputedStyle(root).getPropertyValue("--bg").trim();
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta && bg) meta.setAttribute("content", bg);
}
let _flameSwelled = false;
function renderTopbar() {
  const streakNow = typeof liveStreak === "function" ? liveStreak() : state.streak;   // 0 when no streak is running (Tom 12/9)
  $("#stat-streak").textContent = streakNow;
  // no flame on the intake: a brand-new user has no streak to show (backlog 7/26-2)
  const streakEl = document.querySelector(".stat.streak");
  if (streakEl) streakEl.style.display = state.profile ? "" : "none";
  if (streakEl) streakEl.classList.toggle("out", !streakNow);   // grey
  // TEST LAB indicator: rides the header beside the wordmark (Tom: the floating chip
  // overlapped Continue). Runners hide the header; the Profile banner still labels the state.
  const labChip = document.getElementById("lab-chip");
  const brandEl = document.getElementById("topbar-brand");
  if (state.simMode && !labChip && brandEl) brandEl.appendChild(el(`<span id="lab-chip">TEST LAB</span>`));
  if (!state.simMode && labChip) labChip.remove();
  // the flame swells once per open (Tom, 2026-08-02): a greeting, not a metronome
  if (streakEl && state.profile && streakNow > 0 && !_flameSwelled) {
    _flameSwelled = true;
    streakEl.classList.add("swell");
    setTimeout(() => streakEl.classList.remove("swell"), 1900);
  }
  const brand = $("#topbar-brand");
  if (brand) brand.innerHTML = wordmark(22);
  const flag = $("#lang-flag");
  // §3.2 lang chip "ES · ES" (language · destination), matching design/home.html .lang (was the flag emoji)
  if (flag) flag.textContent = "ES · " + (((state.profile && state.profile.destination) === "mexico") ? "MX" : "ES");
}

/* ---------- Phosphor icons (inline SVG, one consistent family) ---------- */
const PH = {
  "coffee": "M80,56V24a8,8,0,0,1,16,0V56a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V24a8,8,0,0,0-16,0V56A8,8,0,0,0,120,64Zm32,0a8,8,0,0,0,8-8V24a8,8,0,0,0-16,0V56A8,8,0,0,0,152,64Zm96,56v8a40,40,0,0,1-37.51,39.91,96.59,96.59,0,0,1-27,40.09H208a8,8,0,0,1,0,16H32a8,8,0,0,1,0-16H56.54A96.3,96.3,0,0,1,24,136V88a8,8,0,0,1,8-8H208A40,40,0,0,1,248,120ZM200,96H40v40a80.27,80.27,0,0,0,45.12,72h69.76A80.27,80.27,0,0,0,200,136Zm32,24a24,24,0,0,0-16-22.62V136a95.78,95.78,0,0,1-1.2,15A24,24,0,0,0,232,128Z",   // Stats: the places (chat 11/2, Phosphor 2.1 regular)
  "fork-knife": "M72,88V40a8,8,0,0,1,16,0V88a8,8,0,0,1-16,0ZM216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40ZM200,53.9c-32.17,24.57-38.47,84.42-39.7,106.1H200ZM119.89,38.69a8,8,0,1,0-15.78,2.63L112,88.63a32,32,0,0,1-64,0l7.88-47.31a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z",   // Stats: the places (chat 11/2, Phosphor 2.1 regular)
  "signpost": "M246,106.65,212.33,69.3A16,16,0,0,0,200.44,64H136V32a8,8,0,0,0-16,0V64H40A16,16,0,0,0,24,80v64a16,16,0,0,0,16,16h80v64a8,8,0,0,0,16,0V160h64.44a16,16,0,0,0,11.89-5.3L246,117.35A8,8,0,0,0,246,106.65ZM200.44,144H40V80H200.44l28.8,32Z",   // Stats: the places (chat 11/2, Phosphor 2.1 regular)
  "shopping-bag": "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM176,88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z",   // Stats: the places (chat 11/2, Phosphor 2.1 regular)
  "first-aid-kit": "M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,200H40V72H216V200Zm-56-64a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V144H104a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,136Z",   // Stats: the places (chat 11/2, Phosphor 2.1 regular)
  "credit-card": "M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,16V88H32V64Zm0,128H32V104H224v88Zm-16-24a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h32A8,8,0,0,1,208,168Zm-64,0a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h16A8,8,0,0,1,144,168Z",   // Stats: the places (chat 11/2, Phosphor 2.1 regular)
  "bed": "M216,72H32V48a8,8,0,0,0-16,0V208a8,8,0,0,0,16,0V176H240v32a8,8,0,0,0,16,0V112A40,40,0,0,0,216,72ZM32,88h72v72H32Zm88,72V88h96a24,24,0,0,1,24,24v48Z",   // Stats: the places (chat 11/2, Phosphor 2.1 regular)
  "train": "M184,24H72A32,32,0,0,0,40,56V184a32,32,0,0,0,32,32h8L65.6,235.2a8,8,0,1,0,12.8,9.6L100,216h56l21.6,28.8a8,8,0,1,0,12.8-9.6L176,216h8a32,32,0,0,0,32-32V56A32,32,0,0,0,184,24ZM56,120V80h64v40Zm80-40h64v40H136ZM72,40H184a16,16,0,0,1,16,16v8H56V56A16,16,0,0,1,72,40ZM184,200H72a16,16,0,0,1-16-16V136H200v48A16,16,0,0,1,184,200ZM96,172a12,12,0,1,1-12-12A12,12,0,0,1,96,172Zm88,0a12,12,0,1,1-12-12A12,12,0,0,1,184,172Z",   // Stats: the places (chat 11/2, Phosphor 2.1 regular)
  "gear": "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z",
  "users-three": "M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1-7.37-4.89,8,8,0,0,1,0-6.22A8,8,0,0,1,192,112a24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.84,8,57,57,0,0,0-98.16,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z",
  "x": "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z",
  "check": "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z",   /* the KNOWN row's disc (10/30) */
  "caret-left": "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z",
  "caret-right": "M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z",
  "house": "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z",
  "arrows-clockwise": "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,0,1,16,0Z",
  "warning": "M240.26,186.1,152.81,34.23h0a28.74,28.74,0,0,0-49.62,0L15.74,186.1a27.45,27.45,0,0,0,0,27.71A28.31,28.31,0,0,0,40.55,228h174.9a28.31,28.31,0,0,0,24.79-14.19A27.45,27.45,0,0,0,240.26,186.1ZM120,104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,128,192Z",
  "lightning": "M96,240a16,16,0,0,1-15.31-20.56l14.32-47.75-30.62-11.48A16.05,16.05,0,0,1,58,133.06L152.06,20.86A16,16,0,0,1,180,31.36V88h32.06a16,16,0,0,1,12.27,26.24l-.09.11L127.94,235.14A16,16,0,0,1,96,240Z",
  "trophy": "M232,64H208V48a8,8,0,0,0-8-8H56a8,8,0,0,0-8,8V64H24A16,16,0,0,0,8,80V96a40,40,0,0,0,40,40h3.65A80.13,80.13,0,0,0,120,191.61V216H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V191.58c31.94-3.23,58.44-25.64,68.08-55.58H208a40,40,0,0,0,40-40V80A16,16,0,0,0,232,64ZM48,120A24,24,0,0,1,24,96V80H48v32q0,4,.39,8Zm144-8.9c0,35.52-29,64.64-64,64.9a64,64,0,0,1-64-64V56H192ZM232,96a24,24,0,0,1-24,24h-.5a81.81,81.81,0,0,0,.5-8.9V80h24Z",
  "book-open": "M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z",
  "chart-line-up": "M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V156.69l50.34-50.35a8,8,0,0,1,11.32,0L128,132.69,180.69,80H160a8,8,0,0,1,0-16h40a8,8,0,0,1,8,8v40a8,8,0,0,1-16,0V91.31l-58.34,58.35a8,8,0,0,1-11.32,0L96,123.31l-56,56V200H224A8,8,0,0,1,232,208Z",
  "bookmark": "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z",
  "microphone": "M128,176a48.05,48.05,0,0,0,48-48V64a48,48,0,0,0-96,0v64A48.05,48.05,0,0,0,128,176ZM96,64a32,32,0,0,1,64,0v64a32,32,0,0,1-64,0Zm40,143.6V232a8,8,0,0,1-16,0V207.6A80.11,80.11,0,0,1,48,128a8,8,0,0,1,16,0,64,64,0,0,0,128,0,8,8,0,0,1,16,0A80.11,80.11,0,0,1,136,207.6Z",
  // ---- multi-element icons (value starts with "<" → injected as-is; replaces emoji, §feedback #4) ----
  "speaker": `<polygon points="120,56 76,96 40,96 40,160 76,160 120,200"/><path d="M156 100 a44 44 0 0 1 0 56" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round"/><path d="M184 80 a80 80 0 0 1 0 96" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round"/>`,
  "bulb": `<path d="M128 36 a64 64 0 0 0 -40 114 v10 a10 10 0 0 0 10 10 h60 a10 10 0 0 0 10 -10 v-10 a64 64 0 0 0 -40 -114 Z"/><rect x="104" y="186" width="48" height="12" rx="6"/><rect x="110" y="204" width="36" height="10" rx="5"/>`,
  "pencil": `<polygon points="172,44 212,84 100,196 60,196 60,156"/>`,
  "flame": `<path d="M128 28 C 176 84 184 112 184 148 a56 56 0 0 1 -112 0 C 72 108 96 72 128 28 Z"/>`,
  // the dietary row's mark, drawn here in the outlined hand of the icons around it. v768 a carrot (Tom: "is there an ingredient icon?"); v769
  // a slice of bread ("Instead of a carrot can we do a slice or loaf of bread"); v770 the slice read as a t-shirt ("should we add some other
  // lines to distinguish it or maybe add a wheat symbol too"), so a LOAF, domed on a flat base with three scored lines, and a WHEAT ear, to compare; v771 the loaf ("i like the loaf of bread for the icon").
  "loaf": `<g fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M36 152 C 36 104 78 80 128 80 C 178 80 220 104 220 152 L 220 172 Q 220 190 202 190 L 54 190 Q 36 190 36 172 Z"/><line x1="96" y1="108" x2="86" y2="142"/><line x1="134" y1="102" x2="124" y2="138"/><line x1="172" y1="108" x2="162" y2="142"/></g>`,
  "lock": `<rect x="52" y="112" width="152" height="108" rx="16"/><path d="M88 112 V84 a40 40 0 0 1 80 0 v28" fill="none" stroke="currentColor" stroke-width="16"/>`,
  "info": `<circle cx="128" cy="128" r="96" fill="none" stroke="currentColor" stroke-width="16"/><line x1="128" y1="120" x2="128" y2="176" stroke="currentColor" stroke-width="16" stroke-linecap="round"/><circle cx="128" cy="84" r="12"/>`,
  "clock": `<circle cx="128" cy="128" r="88" fill="none" stroke="currentColor" stroke-width="16"/><line x1="128" y1="128" x2="128" y2="76" stroke="currentColor" stroke-width="16" stroke-linecap="round"/><line x1="128" y1="128" x2="164" y2="148" stroke="currentColor" stroke-width="16" stroke-linecap="round"/>`,
  "mobile": `<rect x="72" y="28" width="112" height="200" rx="18" fill="none" stroke="currentColor" stroke-width="16"/><line x1="112" y1="196" x2="144" y2="196" stroke="currentColor" stroke-width="14" stroke-linecap="round"/>`,
  "user": "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"
};
function icon(name, size = 22) {
  const v = PH[name];
  const inner = !v ? "" : (v[0] === "<" ? v : `<path d="${v}"/>`);
  return `<svg class="ph" viewBox="0 0 256 256" width="${size}" height="${size}" fill="currentColor" aria-hidden="true">${inner}</svg>`;
}
/* ---------- AudioControl (§3.2) — one component, three variants (built to design/audio-control.html).
   All glyphs gold (--accent-2); the speaker swaps to animated gold bars only while audio actually plays;
   tapping restarts (no pause — clips are 1-4s). audioControl(play, {speed}) → variant A (inline speaker)
   or A2 (+ speed pill, listening exercises only). play(slow) is the caller's speak hook; `slow` is true
   while the speed pill is engaged. The returned node exposes _fire() (play + pulse) for autoplay. ---------- */
function acSpeakerGlyph() {
  return `<svg class="ac-glyph" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;
}
function audioControl(play, opts) {
  opts = opts || {};
  const wrap = el(`<span class="ac-group"></span>`);
  const speaker = el(`<button class="ac-speaker" aria-label="Play audio">${acSpeakerGlyph()}<span class="ac-bars" aria-hidden="true"><span></span><span></span><span></span><span></span></span></button>`);
  wrap.appendChild(speaker);
  let slow = false, t;
  const pulse = ms => { speaker.classList.add("playing"); clearTimeout(t); t = setTimeout(() => speaker.classList.remove("playing"), ms || 1600); };
  const fire = () => { pulse(); play(slow); };
  speaker.addEventListener("click", () => { haptic("press"); if (typeof run !== "undefined" && run) run.slotPlays = (run.slotPlays || 0) + 1; fire(); });   // a replay the learner asked for counts (the stats record); the autoplay does not
  if (opts.speed) {
    // A2: speed pill — 1x → 0.75x, gold while slowed, resets per item (a fresh control each render)
    const pill = el(`<button class="ac-speed" aria-label="Playback speed">1×</button>`);
    pill.addEventListener("click", () => {
      slow = pill.classList.toggle("slowed");
      pill.textContent = slow ? "0.75×" : "1×";
      haptic("press"); fire();
    });
    wrap.appendChild(pill);
  }
  wrap._fire = fire; wrap._pulse = pulse; wrap._speaker = speaker;
  return wrap;
}

/* ---------- lighthouse mark (geometric, brand palette) ---------- */
let _lhId = 0;
function lighthouse(h = 40, opts) {
  const id = "lh-" + (++_lhId);
  // THE ICON'S MARK (Tom 10/28, STAGED "splash-mark"): the app icon's palette on the splash's lighthouse: the blues swapped (a light tower,
  // dark bands), the beams and the lantern in the icon's gold at full strength. Every other lighthouse in the app keeps the shipped mark.
  if (opts && opts.icon) return `<svg class="lighthouse" viewBox="0 0 100 130" height="${h}" role="img" aria-label="lighthouse" style="display:block">
    <defs><clipPath id="${id}"><polygon points="35,102 65,102 60,44 40,44"/></clipPath></defs>
    <polygon points="43,23 43,33 6,26 11,10" fill="#e6c62a"/>
    <polygon points="57,23 57,33 94,26 89,10" fill="#e6c62a"/>
    <rect x="18" y="110" width="64" height="6" fill="#4a7fc1"/>
    <rect x="28" y="102" width="44" height="9" fill="#4a7fc1"/>
    <polygon points="35,102 65,102 60,44 40,44" fill="#4a7fc1"/>
    <rect x="0" y="60" width="100" height="9" fill="#1c275e" clip-path="url(#${id})"/>
    <rect x="0" y="79" width="100" height="9" fill="#1c275e" clip-path="url(#${id})"/>
    <rect x="37" y="39" width="26" height="6" fill="#4a7fc1"/>
    <rect x="37" y="44" width="26" height="2" fill="#1c275e"/>
    <rect x="43" y="22" width="14" height="18" fill="#4a7fc1"/>
    <rect x="44.5" y="23.5" width="11" height="15" fill="#e6c62a"/>
    <polygon points="41,22 59,22 50,13" fill="#4a7fc1"/>
  </svg>`;
  return `<svg class="lighthouse" viewBox="0 0 100 130" height="${h}" role="img" aria-label="lighthouse" style="display:block">
    <defs><clipPath id="${id}"><polygon points="35,102 65,102 60,44 40,44"/></clipPath></defs>
    <polygon points="43,23 43,33 6,26 11,10" fill="#d8b713" opacity="0.82"/>
    <polygon points="57,23 57,33 94,26 89,10" fill="#d8b713" opacity="0.82"/>
    <rect x="18" y="110" width="64" height="6" fill="#1c275e"/>
    <rect x="28" y="102" width="44" height="9" fill="#1c275e"/>
    <polygon points="35,102 65,102 60,44 40,44" fill="#1c275e"/>
    <rect x="0" y="60" width="100" height="9" fill="#4a7fc1" clip-path="url(#${id})"/>
    <rect x="0" y="79" width="100" height="9" fill="#4a7fc1" clip-path="url(#${id})"/>
    <rect x="37" y="39" width="26" height="6" fill="#1c275e"/>
    <rect x="37" y="44" width="26" height="2" fill="#4a7fc1"/>
    <rect x="43" y="22" width="14" height="18" fill="#1c275e"/>
    <rect x="44.5" y="23.5" width="11" height="15" fill="#d8b713"/>
    <polygon points="41,22 59,22 50,13" fill="#1c275e"/>
  </svg>`;
}

/* ---------- splash ----------
   SPLASH_STYLE: "arrival" = THE ARRIVAL (design/splash-arrival.html): black + lighthouse
                 tinted by its own light, eclipse from behind the lantern, daybreak to the
                 theme's ground, then the formation in session-end's meter + the candle.
                 "zoom" = dormant alternate (lockup shrinks into its home spot). */
const SPLASH_STYLE = "arrival";

function splashMarkup() {
  if (SPLASH_STYLE === "zoom")
    return `<div class="hero-mark">${wordmark(56)}${lighthouse(70)}</div>`;
  // marks verbatim (recomposed, never redrawn); daybreak = the theme-aware clearing layer
  return `<div class="daybreak"></div><div class="splash-flood"></div>
    <div class="splash-stack">
      <div class="splash-lh">${lighthouse(110, { icon: typeof isStaged === "function" && isStaged("splash-mark") })}</div>
      <div class="splash-wm">${wordmark(34)}</div>
    </div>`;
}
function initSplash() {
  const s = document.getElementById("splash");
  if (!s) return;
  s.classList.add(SPLASH_STYLE);
  if (typeof isStaged === "function" && isStaged("splash-orange")) s.classList.add("splash-orange");   // the aura in the icon's orange (staged, Tom 10/23, mock T2)
  // the formation's hidden states must be on BEFORE home paints beneath the splash
  if (SPLASH_STYLE === "arrival") document.body.classList.add("arriving");
  s.innerHTML = splashMarkup();
  // THE LAUNCH SETTLE (Tom's recording, 2026-09-22): on iOS a home-screen app's web view starts a little SHORT and grows to the
  // full screen ~0.5s in; a splash sized to the viewport then drops everything placed by percentage or from the bottom (the stack,
  // the version) by ~58pt in one frame. So the splash takes the PHYSICAL screen's height at birth and holds it.
  try {
    const standalone = (navigator.standalone === true) || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
    const H = standalone ? screen.height : window.innerHeight;
    if (H > 0) { s.style.height = H + "px"; s.style.bottom = "auto"; }
    if (standalone) document.body.classList.add("standalone-launch");
  } catch (_) {}
  // small build marker — the SW cache name (sts-vNN) is the source of truth; also handy for spotting stale caches
  const ver = el(`<div class="splash-ver" id="splash-ver"></div>`);
  s.appendChild(ver);
  // truthful version: ask the CONTROLLING worker (cache keys show the incoming
  // version mid-update while the old worker still serves the page)
  const showVer = v => { if (v) ver.textContent = (typeof APP_BUILD !== "undefined" ? APP_BUILD + " · " : "") + String(v).replace(/^sts-/, ""); };
  if (navigator.serviceWorker && navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener("message", e => { if (e.data && e.data.version) showVer(e.data.version); });
    try { navigator.serviceWorker.controller.postMessage("version"); } catch (_) {}
  } else if (window.caches && caches.keys) {
    caches.keys().then(keys => showVer(keys.find(k => /^sts-v\d+/.test(k)))).catch(() => {});
  }
}
/* TEST LAB (Tom 9/29): replay the whole arrival, the splash and then Home's formation, in the shipped form or one of two
   candidates: "dark" (the candle's light spreads from the corner and reveals a finished Home) and "twilight" (everything
   materializes together as the candle comes on). Nothing here touches the shipped arrival. */
function devReplayArrival(variant, flood) {   // flood: "a".."d", the flood of light in another recipe (Test Lab, Tom 10/26)
  document.querySelectorAll("#splash").forEach(n => n.remove());
  document.body.classList.remove("arriving", "arr-twilight", "arr-twilight3", "arr-classic", "pulse-go");
  document.querySelectorAll(".tab-candle.arr-in").forEach(n => n.classList.remove("arr-in"));   // the one candle persists across replays
  const s = el(`<div id="splash" class="arrival${(typeof isStaged === "function" && isStaged("splash-orange")) ? " splash-orange" : ""}"></div>`);
  document.body.appendChild(s);
  document.body.classList.add("arriving"); if (variant && variant !== "calm") document.body.classList.add("arr-" + variant);
  if (variant === "calm") s.classList.add("calm");   // Test Lab (Tom 10/5): no flood of light; the lighthouse holds, then hands straight to twilight
  if (flood) s.classList.add("flood-" + flood);
  s.innerHTML = splashMarkup();
  if (typeof showTabbar === "function") showTabbar("home");
  renderHome();
  runSplashArrival(s, Promise.resolve());
}
function runSplash() {
  const splash = document.getElementById("splash");
  if (!splash) return;
  // the door's serif is used nowhere before the door, so a browser fetched it on first use and showed Georgia for a frame (Tom 10/3).
  // Warm every face the door and the wordmark wear while the splash is up; the splash waits for them (capped: a slow network never holds it)
  const warm = (document.fonts && document.fonts.load) ? Promise.race([
    Promise.all(["600 28px 'Source Serif 4'", "400 18px 'Source Serif 4'", "italic 500 20px 'Playfair Display'"].map(f => document.fonts.load(f))).catch(() => {}),
    new Promise(r => setTimeout(r, 1500))]) : Promise.resolve();
  const ready = warm.then(() => (document.fonts && document.fonts.ready) ? document.fonts.ready : null);
  (SPLASH_STYLE === "zoom" ? runSplashZoom : runSplashArrival)(splash, ready);
}
/* THE ARRIVAL: black + lighthouse (0-1.4s) -> eclipse (1.45-2.25) -> daybreak (2.2-2.65)
   -> the formation (session-end's meter) -> the candle. Tap-to-skip at any moment snaps
   to the finished home (skips lose waiting, never information). [tune]: hold, cadence. */
const HOME_FORMATION_ORDER = [                           // [selector list, delay from formation t0]
  [[".home-atmo .atmo-photo"], 0],                       // the photo: 600ms fade, the establishing beat
  [[".tab-candle"], 1800],                               // THE CANDLE [tune]: last thing that moves is the gentlest (the app's one light, 10/2)
  [[".scores", ".empty-hero"], 650],                     // the anchor arrives at the photo's completion
  [[".hero-tile"], 800],
  [[".practice"], 950],
  [[".topbar", ".trip", ".home-diverge"], 1100],         // the lines, one step
  [["#tabbar"], 1250],                                   // nav
  [[".whisper", ".presence"], 1550]                      // whisper last
];
/* THE LAUNCH'S FORMATION, callable (Tom 10/29): twilight, breathing: everything rises together at twilight's pace, the candle with it,
   the tile's pulse as the corner light leaves its apex. The splash calls it at launch; the session's end calls it on the way back to
   Home, so the return IS the arrival (and the corner glow breathes in from the bottom left, as it does at launch). */
let _formationTimers = [];
function runHomeFormation(done) {
  _formationTimers.forEach(clearTimeout); _formationTimers = [];
  const applyAll = () => HOME_FORMATION_ORDER.forEach(step => step[0].forEach(sel => document.querySelectorAll(sel).forEach(n => n.classList.add("arr-in"))));
  const finish = () => { document.body.classList.remove("arriving", "arr-twilight", "arr-twilight3", "arr-classic", "pulse-go", "cer-return"); done && done(); };
  _formationTimers.push(setTimeout(applyAll, 60));
  _formationTimers.push(setTimeout(() => document.body.classList.add("pulse-go"), 1660));   // the tile begins as the corner light leaves its apex (Tom 9/29)
  _formationTimers.push(setTimeout(finish, 3200));
}
function runSplashArrival(splash, ready) {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // the formation applies only when home booted beneath; any other screen just gets the door
  const homeBelow = !!document.querySelector(".home");
  const ORDER = HOME_FORMATION_ORDER;
  let timers = [];
  // THE LAUNCH (Tom 9/29): twilight, breathing, is the arrival. The old formation lives on under body.arr-classic (Test Lab); plain twilight too.
  const variant = document.body.classList.contains("arr-classic") ? "classic" : document.body.classList.contains("arr-twilight") ? "twilight" : "twilight3";   // Test Lab replays only (Tom 9/29); "from darkness" and the slow candle retired 9/29
  const buildup = instant => {
    timers.forEach(clearTimeout); timers = [];
    const done = () => document.body.classList.remove("arriving", "arr-twilight", "arr-twilight3", "arr-classic", "pulse-go");   // the candle breathed in itself: nothing to hand off (10/2)
    const applyAll = exceptCandle => ORDER.forEach(step => step[0].forEach(sel => { if (exceptCandle && sel === ".tab-candle") return; document.querySelectorAll(sel).forEach(n => n.classList.add("arr-in")); }));
    if (variant === "twilight" && !instant && !reduced) {
      // TWILIGHT: everything materializes together as the candle comes on; one long breath, no order
      timers.push(setTimeout(() => applyAll(false), 60));
      timers.push(setTimeout(done, 2100));
      return;
    }
    if (variant === "twilight3" && !instant && !reduced) {
      // TWILIGHT, BREATHING (Tom 9/29): everything rises together at twilight's pace, the candle with it; the candle grows in one smooth
      // motion to a touch past its resting size and brightness (1.4s), then breathes back down to where twilight leaves it (0.9s)
      runHomeFormation(null);
      return;
    }
    ORDER.forEach(step => {
      const apply = () => step[0].forEach(sel => document.querySelectorAll(sel).forEach(n => n.classList.add("arr-in")));
      if (instant || reduced) apply(); else timers.push(setTimeout(apply, step[1]));
    });
    if (instant || reduced) done(); else timers.push(setTimeout(done, 3750));
  };
  let finished = false;
  const finish = skip => {
    if (finished) return; finished = true;
    splash.classList.add("out");
    setTimeout(() => splash.remove(), skip ? 120 : 500);
    if (homeBelow) buildup(!!skip);
    else document.body.classList.remove("arriving");
  };
  splash.addEventListener("pointerdown", () => finish(true));
  ready.then(() => setTimeout(() => finish(false), reduced ? 450 : splash.classList.contains("calm") ? 1700 : 2600));   // calm: no eclipse to wait for
}
function runSplashBeacon(splash, ready) {
  ready.then(() => {                                    // hold on the lighthouse, then flood + reveal
    setTimeout(() => splash.classList.add("out"), 2900);
    setTimeout(() => splash.remove(), 3500);
  });
}
function runSplashZoom(splash, ready) {
  const sw = splash.querySelector(".hero-mark");
  ready.then(() => setTimeout(() => {
    const target = document.querySelector(".hero .hero-mark") || document.querySelector(".onb-card .hero-mark");
    if (target && sw) {
      const t = target.getBoundingClientRect(), s = sw.getBoundingClientRect();
      if (s.height && t.height) {
        const scale = t.height / s.height;
        const dx = (t.left + t.width / 2) - (s.left + s.width / 2);
        const dy = (t.top + t.height / 2) - (s.top + s.height / 2);
        sw.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
      }
    }
    splash.classList.add("out");
    setTimeout(() => splash.remove(), 800);
  }, 550));
}

/* ---------- wordmark (Trip = Plus Jakarta 800 navy, fluent = Playfair italic blue) ---------- */
function wordmark(h = 30) {
  // vectorized wordmark from design/home.html (font-independent); fills use --wordmark-1/-2 tokens
  return `<svg class="wordmark" viewBox="-4.9 -85.5 450.4 111.5" height="${h}" width="auto" role="img" aria-label="Tripfluent" style="display:block"><g transform="scale(0.1,-0.1)"><g transform="translate(0.0,0)"><path d="M200 0V610H11V745H541V610H355V0Z" fill="var(--wordmark-1)"/></g><g transform="translate(532.0,0)"><path d="M55 0V546H195V415L185 434Q203 503 244.5 527.5Q286 552 343 552H375V422H328Q273 422 239.0 388.5Q205 355 205 294V0Z" fill="var(--wordmark-1)"/></g><g transform="translate(898.0,0)"><path d="M55 0V546H205V0ZM55 595V745H205V595Z" fill="var(--wordmark-1)"/></g><g transform="translate(1138.0,0)"><path d="M55 -200V546H195V442L182 472Q209 513 255.5 535.5Q302 558 362 558Q440 558 503.0 520.0Q566 482 603.0 417.5Q640 353 640 273Q640 194 603.5 129.0Q567 64 504.0 26.0Q441 -12 361 -12Q305 -12 257.5 8.5Q210 29 181 69L205 100V-200ZM343 123Q385 123 417.0 142.0Q449 161 467.0 195.0Q485 229 485 273Q485 317 467.0 350.5Q449 384 417.0 403.5Q385 423 343 423Q303 423 271.5 404.0Q240 385 222.5 351.0Q205 317 205 273Q205 229 222.5 195.0Q240 161 271.5 142.0Q303 123 343 123Z" fill="var(--wordmark-1)"/></g><g transform="translate(1791.0,0)"><path d="M63 495 69 515H376L370 495ZM399 766Q381 766 367.5 759.0Q354 752 343 742Q327 727 314.5 696.5Q302 666 291.0 626.5Q280 587 269 541L77 -174Q47 -175 20.0 -178.0Q-7 -181 -32 -188L156 513Q177 594 202.5 647.5Q228 701 263 733Q288 756 322.5 769.0Q357 782 394 782Q445 782 473.0 759.5Q501 737 501 703Q501 685 491.0 667.5Q481 650 464.5 639.0Q448 628 426 628Q403 628 390.0 638.5Q377 649 378 668Q378 696 395.5 716.5Q413 737 441 746Q440 753 428.5 759.5Q417 766 399 766Z" fill="var(--wordmark-2)"/></g><g transform="translate(2119.0,0)"><path d="M115 85Q108 57 111.5 42.0Q115 27 132 27Q149 27 166.0 47.0Q183 67 202 121L217 162H236L211 89Q198 50 178.0 27.5Q158 5 135.0 -4.5Q112 -14 87 -14Q54 -14 37.0 -2.0Q20 10 14.5 31.5Q9 53 12.5 79.0Q16 105 24 132L185 667Q195 701 183.0 717.0Q171 733 122 733L129 754Q189 755 235.5 765.5Q282 776 325 795Z" fill="var(--wordmark-2)"/></g><g transform="translate(2404.0,0)"><path d="M396 348Q359 244 326.0 174.5Q293 105 260.5 63.5Q228 22 194.0 4.0Q160 -14 124 -14Q80 -14 59.5 5.5Q39 25 38.0 59.0Q37 93 51 137L148 430Q158 460 154.5 474.0Q151 488 133 488Q116 488 98.5 469.0Q81 450 61 394L46 353H27L52 426Q67 468 88.5 490.0Q110 512 133.5 520.5Q157 529 178 529Q222 529 239.0 509.0Q256 489 254.5 455.5Q253 422 239 383L146 102Q120 24 164 24Q186 24 212.0 46.5Q238 69 265.5 111.0Q293 153 320.0 210.0Q347 267 372.0 336.0Q397 405 417 482ZM410 85Q403 59 403.5 43.0Q404 27 423 27Q444 27 461.5 48.5Q479 70 496 121L511 163H530L505 89Q491 48 470.0 26.0Q449 4 425.5 -5.0Q402 -14 379 -14Q360 -14 344.5 -6.5Q329 1 321 15Q312 33 314.0 59.0Q316 85 326 126L425 515Q456 516 483.5 519.0Q511 522 534 529Z" fill="var(--wordmark-2)"/></g><g transform="translate(2981.0,0)"><path d="M100 224Q151 242 193.5 261.0Q236 280 263 302Q300 333 321.5 375.5Q343 418 343 469Q343 495 339.0 502.5Q335 510 327 510Q303 510 275.5 488.0Q248 466 221.0 427.5Q194 389 171.5 340.5Q149 292 135.5 237.5Q122 183 122 130Q122 78 141.5 56.0Q161 34 193 34Q226 34 266.0 54.5Q306 75 345 128L361 120Q341 87 309.0 56.0Q277 25 236.5 5.5Q196 -14 149 -14Q108 -14 76.0 2.0Q44 18 26.5 49.5Q9 81 9 127Q9 173 25.5 227.5Q42 282 72.5 335.0Q103 388 145.0 432.5Q187 477 239.0 503.0Q291 529 349 529Q385 529 409.0 511.5Q433 494 433 459Q433 419 410.5 384.5Q388 350 350.0 322.0Q312 294 267.5 272.0Q223 250 178.5 234.0Q134 218 99 208Z" fill="var(--wordmark-2)"/></g><g transform="translate(3423.0,0)"><path d="M134 0H29L149 430Q153 443 155.5 456.5Q158 470 154.0 479.0Q150 488 135 488Q115 488 98.5 468.0Q82 448 63 394L48 352H29L54 426Q76 487 108.5 508.0Q141 529 177 529Q209 529 224.0 516.0Q239 503 242.5 482.5Q246 462 242.5 437.5Q239 413 233 389ZM175 195Q211 291 244.5 355.5Q278 420 310.0 458.0Q342 496 375.5 512.5Q409 529 446 529Q494 529 512.5 507.0Q531 485 529.5 450.5Q528 416 516 378L419 85Q409 58 412.0 42.5Q415 27 434 27Q451 27 468.5 46.0Q486 65 506 121L521 162H540L515 89Q501 47 479.5 25.0Q458 3 434.5 -5.5Q411 -14 389 -14Q364 -14 347.0 -6.0Q330 2 321 16Q309 35 312.0 64.5Q315 94 328 132L421 413Q426 428 429.0 446.0Q432 464 428.0 477.5Q424 491 403 491Q381 491 355.0 469.0Q329 447 300.5 406.5Q272 366 245.0 311.0Q218 256 193.0 191.5Q168 127 147 55Z" fill="var(--wordmark-2)"/></g><g transform="translate(4011.0,0)"><path d="M384 515 381 495H58L63 515ZM135 85Q127 54 139.0 40.5Q151 27 171 27Q193 27 215.0 46.5Q237 66 257 122L271 162H290L269 101Q248 37 212.0 11.5Q176 -14 128 -14Q85 -14 62.5 4.5Q40 23 36.0 56.5Q32 90 44 132L197 666Q227 667 254.5 670.0Q282 673 305 680Z" fill="var(--wordmark-2)"/></g></g></svg>`;
}


/* THE BLOOM, second cut (Tom 2026-09-22, from his Duolingo recording; STAGED "enter-bloom"): the TILE is what grows.
   On the tap it breathes up a little with a light tight around its edge (170ms); then the tile itself expands to fill the
   screen, the light growing with it, while the page behind fades (160ms); a short dark hold (150ms) during which the next
   screen paints underneath; then the cover fades away (300ms). One mechanic, three doors: the Home tile, a Practice option,
   a Learn row. Reduced motion: straight in. [tune] every duration. */
function enterWith(fromEl, go) {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!(typeof isStaged === "function" && isStaged("enter-bloom")) || reduced || !fromEl) return go();
  const r = fromEl.getBoundingClientRect();
  // the cover IS the tile: a clone, contents and all, so what grows is the thing you tapped (Tom 9/22)
  const clone = fromEl.cloneNode(true); clone.removeAttribute("id"); clone.classList.add("bloom-tile");
  const white = isStaged("bloom-white");
  const cover = el(`<div class="bloom-cover${white ? " white" : ""}" aria-hidden="true"><div class="bloom-aura"></div><div class="bloom-light"></div>${white ? `<div class="bloom-day"></div>` : ""}</div>`);   // "bloom-white" (compare): the gold blooms first, THEN the daybreak's white takes over, as the loading page does   // the aura (soft, the breathe) and the light (bright, takes over as the tile grows)
  cover.appendChild(clone);
  cover.style.left = r.left + "px"; cover.style.top = r.top + "px"; cover.style.width = r.width + "px"; cover.style.height = r.height + "px";
  cover.style.borderRadius = getComputedStyle(fromEl).borderRadius;
  document.body.appendChild(cover);
  fromEl.style.visibility = "hidden";                                  // the original steps aside; the clone stands in its place
  const app = document.getElementById("app");
  const sheet = document.querySelector(".sheet-wrap");
  // STAGED sheet-bloom (Tom's recording 12/30): a sheet that faded with the page let Home show THROUGH it (the dial, the session tile and
  // the tab bar read more strongly than the sheet's own rows for 0.15 s), and its slide away then showed at the foot of the session. Now
  // the sheet's card stays solid while its contents let go, and the sheet is taken away whole at the paint, under the cover.
  const hold = !!(sheet && typeof isStaged === "function" && isStaged("sheet-bloom"));
  let went = false;
  const paint = () => { if (went) return; went = true; try { go(); } catch (e) { console.error(e); } if (hold) sheet.remove(); };
  const cx0 = r.left + r.width / 2, cy0 = r.top + r.height / 2;
  const s0 = Math.max((2 * Math.max(cx0, innerWidth - cx0)) / r.width, (2 * Math.max(cy0, innerHeight - cy0)) / r.height) * 1.12;
  const reach0 = Math.hypot(Math.max(cx0, innerWidth - cx0), Math.max(cy0, innerHeight - cy0));
  const lightEl = cover.querySelector(".bloom-light"); const d0 = (reach0 * 2.3) / s0;
  lightEl.style.width = lightEl.style.height = d0 + "px";               // small behind the tile now; the cover's scale grows it into the oblong
  requestAnimationFrame(() => requestAnimationFrame(() => {
    cover.classList.add("breathe");                                    // 1. the tile breathes; the aura lights behind it
    setTimeout(() => {                                                 // 2. the tile grows to the screen; the aura grows with it; the page fades
      cover.classList.remove("breathe"); cover.classList.add("fill");
      // the tile comes TOWARD you: a uniform scale about its own center, never a reshape (Tom 9/22). Big enough that every
      // edge leaves the screen, whichever corner the tile sits nearest.
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const s = Math.max((2 * Math.max(cx, innerWidth - cx)) / r.width, (2 * Math.max(cy, innerHeight - cy)) / r.height) * 1.12;
      cover.style.transform = `scale(${s.toFixed(2)})`;
      // the light is the first cut's (v306, Tom's recording): a circle from the tile's center that reaches the farthest corner and
      // no further, so the edges stay grey. It rides the cover's scale, so its resting size is the reach divided by that scale.
      // the light was sized before the breathe; it rides this scale (centered by the stylesheet, never by left/top: Safari dropped those)
      if (app) app.classList.add("bloom-fade"); if (sheet) sheet.classList.add(hold ? "bloom-hold" : "bloom-fade");
      document.querySelectorAll("#tabbar, .topbar, .home-atmo, .tab-candle").forEach(n => n.classList.add("bloom-fade"));   // the bars and the home photo go too: the screen greys to the bare ground
    }, 190);
    if (white) setTimeout(() => cover.classList.add("day"), 360);      // white: once the gold has bloomed, the daybreak comes up over it (as the splash: lantern, then day)
    setTimeout(paint, 450);                                            // 3. the hold: the next screen paints under the cover (it covers by ~420ms)
    setTimeout(() => { if (app) app.classList.remove("bloom-fade"); document.querySelectorAll(".bloom-fade").forEach(n => n.classList.remove("bloom-fade")); cover.classList.add("clear"); }, 540);   // 4. the cover fades away
    setTimeout(() => { cover.remove(); fromEl.style.visibility = ""; }, 900);
  }));
}


/* PORTRAIT ONLY (Tom 2026-09-22). The manifest asks for portrait; Android honors it and the lock below makes sure. iOS ignores
   both for home-screen web apps and offers no API, so on a phone turned sideways we show a small upright card over the app
   (the layout beneath is left alone) and lift it the moment the phone turns back. Tablets and desktops are untouched. */
function initPortraitOnly() {
  try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("portrait").catch(() => {}); } catch (_) {}
  // the card exists on the page ONLY while the app has measured a settled sideways phone (a phone-sized touch screen, wider than
  // tall, held for 400ms, not while typing); it is removed the moment the phone turns back. Nothing about its visibility depends
  // on a stylesheet rule: on Tom's iPhone a dropped rule left it sitting at the foot of Home (9/24).
  let t = null, card = null;
  const check = () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
      const typing = document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
      const sideways = coarse && window.innerWidth > window.innerHeight && window.innerHeight <= 500 && !typing;
      if (sideways && !card) {
        card = el(`<div class="turn-upright" aria-hidden="true" style="display:flex;position:fixed;top:0;left:0;right:0;bottom:0;z-index:5000"><div class="tu-mark">${lighthouse(64)}</div><div class="tu-line">Tripfluent works upright.</div><div class="tu-sub">Turn your phone back.</div></div>`);
        document.body.appendChild(card);
      } else if (!sideways && card) { card.remove(); card = null; }
    }, 400);
  };
  window.addEventListener("resize", check); window.addEventListener("orientationchange", check); check();
}


/* small words never dangle at a line's end (Tom 9/24: "...you will say a / hundred times a day"): an article or a short
   joiner is tied to the word after it with a no-break space, so the break falls before it */
function tidyBreaks(s) {
  return String(s || "").replace(/(^|\s)(a|an|the|of|to|and|or|in|on|at)\s(?=\S)/gi, (m, pre, w) => `${pre}${w}\u00a0`);
}

/* THE SPEED LOG (Tom 12/14: "Is there anything we can use to monitor load times of the app and anything that could be slowing things?").
   Runs only with staging on (his phone). Three things, kept for the Test Lab to show and across reloads (localStorage sts_speed_log):
   - the start: how long the page, the scripts and the first screen took, and the slowest files;
   - freezes: a beat every 50ms; a beat that comes more than 150ms late means the page could not run for that long. Logged with the
     screen it happened on and whether the voice was speaking;
   - taps: for each tap, how long the finger was down, how long before the page began to handle it, and how long until the next frame was
     drawn. The slow ones (over 150ms from lift to drawn) are kept, with what was tapped and whether the voice was speaking.
   An iPhone has no built-in record of these that a page can read (no long-task or event timing in its browser), so they are measured here. */
const SPEED = { on: false, boot: null, stalls: [], taps: [], lastTaps: [], audio: [], calls: {} };
(function () {
  try { SPEED.on = localStorage.getItem("sts_staging") === "1"; } catch (_) {}
  try { const o = JSON.parse(localStorage.getItem("sts_speed_log") || "{}"); SPEED.stalls = o.stalls || []; SPEED.taps = o.taps || []; SPEED.boots = o.boots || []; SPEED.audio = o.audio || []; SPEED.dings = o.dings || []; } catch (_) { SPEED.boots = []; }
  if (!SPEED.boots) SPEED.boots = [];
  if (!SPEED.on) return;
  const now = () => performance.now();
  const keep = () => { try { localStorage.setItem("sts_speed_log", JSON.stringify({ boots: SPEED.boots.slice(-6), stalls: SPEED.stalls.slice(-40), taps: SPEED.taps.slice(-40), audio: SPEED.audio.slice(-40), dings: (SPEED.dings || []).slice(-12) })); } catch (_) {} };
  const voice = () => { try { return !!(window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)); } catch (_) { return false; } };
  const where = () => { try { if (typeof run !== "undefined" && run && run.qs && run.qs[run.idx]) return "session: " + (run.qs[run.idx].type || "?"); const t = document.querySelector(".tab.active, .tabbar .active"); return t ? (t.textContent || "").trim() : "app"; } catch (_) { return "app"; } };
  SPEED.keep = keep; SPEED.where = where;
  // sound calls (audio.js _timeAudio): how long the page was held inside each call that cuts the voice, starts it, or plays a ding
  SPEED.sound = (name, ms, note) => {
    if (name === "play the ding") { SPEED.dings = (SPEED.dings || []).concat({ at: Date.now(), ms: Math.round(ms), note: note || "", where: where() }).slice(-12); keep(); }
    const c = SPEED.calls[name] || (SPEED.calls[name] = { n: 0, max: 0, slow: 0 }); c.n++; if (ms > c.max) c.max = Math.round(ms);
    if (ms > 50) { c.slow++; SPEED.audio.push({ at: Date.now(), what: name, ms: Math.round(ms), where: where(), note: note || "" }); if (SPEED.audio.length > 60) SPEED.audio.splice(0, 20); keep(); }
  };
  // freezes
  let last = now(), quietUntil = now() + 1500;   // the start is its own line; a page coming back from the background is not a freeze
  document.addEventListener("visibilitychange", () => { quietUntil = now() + 1500; last = now(); });
  setInterval(() => {
    const t = now(), late = t - last - 50; last = t;
    if (late > 150 && t > quietUntil && !document.hidden) { SPEED.stalls.push({ at: Date.now(), ms: Math.round(late), where: where(), voice: voice() }); if (SPEED.stalls.length > 60) SPEED.stalls.splice(0, 20); keep(); }
  }, 50);
  // taps
  let down = 0;
  addEventListener("touchstart", e => { down = e.timeStamp; }, { capture: true, passive: true });
  addEventListener("click", e => {
    const t0 = now(), held = down ? Math.round(e.timeStamp - down) : null, wait = Math.max(0, Math.round(t0 - e.timeStamp)), v = voice(), scr = where();
    const el0 = e.target && e.target.closest ? (e.target.closest("button, [role=button], .word, .opt, .choice, .lesson, .tab") || e.target) : e.target;
    const what = ((el0 && (el0.getAttribute && el0.getAttribute("aria-label")) || (el0 && el0.textContent) || "").trim().replace(/\s+/g, " ").slice(0, 28)) || (el0 && el0.className ? String(el0.className).slice(0, 28) : "?");
    down = 0;
    let noted = false;
    const note = () => {
      if (noted) return; noted = true;
      const drawn = Math.round(now() - t0), rec = { at: Date.now(), what, where: scr, held, wait, drawn, voice: v };
      SPEED.lastTaps.push(rec); if (SPEED.lastTaps.length > 12) SPEED.lastTaps.shift();
      if (wait + drawn > 150) { SPEED.taps.push(rec); if (SPEED.taps.length > 60) SPEED.taps.splice(0, 20); keep(); }
    };
    requestAnimationFrame(() => setTimeout(note, 0)); setTimeout(note, 1500);   // the timer is the net for a frame that never comes
  }, true);
})();
// the start, called once by app.js when the first screen has been built
function speedBootDone() {
  if (!SPEED.on || SPEED.boot) return;
  try {
    const nav = (performance.getEntriesByType("navigation") || [])[0] || {};
    const files = (performance.getEntriesByType("resource") || []).filter(r => /\.(js|css|woff2)(\?|$)/.test(r.name));
    const slow = files.slice().sort((a, b) => b.duration - a.duration).slice(0, 3).map(r => ({ f: r.name.split("/").pop().split("?")[0], ms: Math.round(r.duration) }));
    SPEED.boot = { at: Date.now(), build: typeof APP_BUILD !== "undefined" ? APP_BUILD : "", page: Math.round(nav.responseEnd || 0), scripts: Math.round(nav.domContentLoadedEventEnd || nav.domInteractive || 0), screen: Math.round(performance.now()), files: files.length, filesMs: Math.round(files.reduce((m, r) => Math.max(m, r.responseEnd), 0)), slow };
    SPEED.boots.push(SPEED.boot); if (SPEED.keep) SPEED.keep();
  } catch (_) {}
}
