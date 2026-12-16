/* ---------- audio: TTS (per-country accent) + synthesized success sounds ---------- */
if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => {};
const _NOVELTY = /^(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Bells|Bubbles|Jester|Organ|Trinoids|Whisper|Zarvox|Bad News|Good News|Cellos|Boing|Wobble|Albert|Fred|Junior|Kathy|Ralph)\b/i;   // Apple's novelty and legacy voices: never a Spaniard
function voiceFor(lang, who) {
  const vs = speechSynthesis.getVoices().filter(v => !_NOVELTY.test(v.name)), L = lang.toLowerCase(), tag = v => v.lang.replace("_", "-").toLowerCase();
  const same = vs.filter(v => tag(v) === L), any = vs.filter(v => /^es/i.test(v.lang));
  const prefer = (list, names) => names.map(n => list.find(v => v.name.startsWith(n))).find(Boolean);
  const mine = prefer(same, ["M\u00f3nica", "Monica", "Paulina", "Jorge", "Juan"]) || same[0] || any[0] || null;   // exact (es-MX), else any Spanish
  if (who !== "them" || !mine) return mine;
  // THE OTHER VOICE (STAGED exchange-voices, Tom 11/4): the reply in a second Spanish voice, the other gender if the phone has it, the same
  // accent only; a phone with one voice in that accent falls back to the same voice at a lower pitch (speak() handles that)
  const others = same.filter(v => v !== mine);   // the same accent only: a Spain learner never hears a Mexican reply; one voice → the same voice, lower (speak())
  return prefer(others, ["Jorge", "Juan", "Diego", "Carlos", "Enrique", "M\u00f3nica", "Monica", "Paulina"]) || others[0] || mine;
}
// NO onend hook, on purpose (Sprint 2 ruling 1): the voice finishing gates NOTHING —
// advance-on-TTS is the graveyarded auto-advance, and removing the socket keeps it dead.
/* THE VOICE IS NOT CUT (STAGED tap-first, second cut 12/15; Tom's speed log and recording 12/15 07-29). His phone logged five freezes of
   0.76 to 0.83 s on cards, each when an answer met the voice: the page cannot run at all for that long, so the button's turn to green
   stalls and nothing can be tapped. The first cut of this switch (v722) only moved the freeze to one frame after the tap: Continue showed
   at once, the green 0.8 s later (his recording: 1.483 and 2.317). The freeze is the phone's, in a sound call: cutting the voice, starting
   a new word over one still being said, or the ding beside the voice; which one is now timed (_timeAudio, the Speed log names it).
   So under the switch nothing cuts the voice: an answer's ding waits for the word to end, and a new word asked for while one is being said
   is held (the newest only) and said when that one ends. Both are dropped if their screen has gone. Off: as live, cut and say. */
let _curU = null, _held = null, _heldNet = 0; const _afterVoice = [];
function _voiceBusy() { try { return "speechSynthesis" in window && (speechSynthesis.speaking || speechSynthesis.pending); } catch (_) { return false; } }
function _voiceSteady() { return typeof isStaged === "function" && isStaged("tap-first"); }
function _timeAudio(name, fn, note) {
  const t = performance.now();
  try { return fn(); } finally { try { if (typeof SPEED !== "undefined" && SPEED.sound) SPEED.sound(name, performance.now() - t, note); } catch (_) {} }
}
/* WHERE THE VOICE WAS WHEN A DING WAS ASKED FOR (v725, the Speed log only). Tom's log: the ding's play() holds the page 0.8 s six times in ten,
   and the Sound test timed it at 0.02 s alone. What separates the six from the four is the voice, so each ding is logged with it. */
let _sayAt = 0, _wordU = null, _wordStart = 0, _wordEnd = 0;
function _voiceNote() {
  const t = performance.now(), ago = ms => ((t - ms) / 1000).toFixed(1) + " s";
  let sp = false; try { sp = speechSynthesis.speaking; } catch (_) {}
  if (!_sayAt) return "no word said yet";
  if (_wordEnd) return `the word ended ${ago(_wordEnd)} before${sp ? ", phone says speaking" : ""}`;
  if (_wordStart) return `${ago(_wordStart)} into the word${sp ? "" : ", phone says quiet"}`;
  return `the word asked for ${ago(_sayAt)} before, not begun${sp ? ", phone says speaking" : ""}`;
}
function _voiceFree() {   // the word being said has ended: the ding that waited, then the word that waited
  const dings = _afterVoice.splice(0), h = _held; _held = null; clearTimeout(_heldNet);
  dings.forEach(f => { try { f(); } catch (_) {} });
  if (h && document.getElementById("qbody") === h.node) setTimeout(() => speak(h.text, h.rate, h.opts), dings.length ? 320 : 0);
}
function speak(text, rate, opts) {
  if (!("speechSynthesis" in window)) return;
  const steady = _voiceSteady();
  // opts.queue lets rapid-fire surfaces (the conveyor) FINISH each phrase instead of
  // beheading it (Tom: "agua wasn't finished before otra cana came in") - utterances
  // queue naturally when we skip the cancel; everything else keeps cancel-and-speak
  if (!(opts && opts.queue)) {
    if (steady && _voiceBusy() && !(opts && opts._now)) {   // held, not cut: the newest request waits for the word being said
      _held = { text, rate, opts, node: document.getElementById("qbody") };
      clearTimeout(_heldNet); _heldNet = setTimeout(() => { const h = _held; _held = null; if (h && document.getElementById("qbody") === h.node) speak(h.text, h.rate, Object.assign({}, h.opts || {}, { _now: true })); }, 3000);   // the net: a voice that never reports its end
      return;
    }
    _timeAudio("cut the voice", () => speechSynthesis.cancel());
  }
  const lang = (typeof activePack === "function" ? activePack().tts : "es-ES");
  const u = new SpeechSynthesisUtterance(String(text).replace(/_+/g, " "));   // an ask's slot ("Quiero ___") is silence, not "underscore"
  const who = opts && opts.who;
  u.lang = lang; const v = voiceFor(lang, who); if (v) u.voice = v; u.rate = rate || 0.9;
  if (who === "them" && v && v === voiceFor(lang)) u.pitch = 0.8;   // one Spanish voice on this phone: they speak lower
  if (opts && opts.onend) { u.onend = opts.onend; u.onerror = opts.onend; }   // the line's end, for surfaces that wait for it (the hear-first card)
  if (typeof SPEED !== "undefined" && SPEED.on) {   // the Speed log's note of where the voice is (never read by the app itself)
    _sayAt = performance.now(); _wordU = u; _wordStart = 0; _wordEnd = 0;
    u.addEventListener("start", () => { if (_wordU === u) _wordStart = performance.now(); });
    const fin = () => { if (_wordU === u) _wordEnd = performance.now(); }; u.addEventListener("end", fin); u.addEventListener("error", fin);
  }
  if (steady) { _curU = u; const fin = () => { if (_curU === u) { _curU = null; _voiceFree(); } }; u.addEventListener("end", fin); u.addEventListener("error", fin); }   // kept in _curU: an utterance nobody holds can lose its end event
  _timeAudio("start the voice", () => speechSynthesis.speak(u));
}

/* The dings, as media clips. Live WebAudio on iOS is muted by the silent switch and its
   clock is interrupted by TTS/lock/calls — notes scheduled there vanish silently (the
   v207/v208 saga). TTS never fails because it rides the MEDIA lane. So each sound is
   synthesized ONCE (offline render → WAV blob) and played through an <audio> element:
   the same lane as the voice, by construction. */
function _renderClip(notes, seconds, normTo) {
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const ctx = new OAC(1, Math.ceil(44100 * seconds), 44100);
  for (const [freq, start, dur, type, gain] of notes) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(gain || 0.18, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    o.connect(g).connect(ctx.destination); o.start(start); o.stop(start + dur + 0.03);
  }
  return ctx.startRendering().then(buf => {
    const pcm = buf.getChannelData(0), n = pcm.length;
    // normTo: scale the finished waveform so its true peak lands at normTo of full scale -
    // the loudest this clip can be with zero clipping, independent of how partials sum
    if (normTo) {
      let peak = 0;
      for (let i = 0; i < n; i++) { const a = Math.abs(pcm[i]); if (a > peak) peak = a; }
      if (peak > 0.0001) { const k = normTo / peak; for (let i = 0; i < n; i++) pcm[i] *= k; }
    }
    const v = new DataView(new ArrayBuffer(44 + n * 2));
    const tag = (off, s) => { for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); };
    tag(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); tag(8, "WAVEfmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 44100, true); v.setUint32(28, 88200, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    tag(36, "data"); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, pcm[i])) * 32767, true);
    const el = new Audio(URL.createObjectURL(new Blob([v.buffer], { type: "audio/wav" })));
    el.setAttribute("playsinline", ""); el.preload = "auto";
    return el;
  });
}
const _clips = {};
try {
  if (navigator.audioSession) navigator.audioSession.type = "playback";
  window._sndSess = { load: navigator.audioSession ? navigator.audioSession.type : null };   // what the phone answered, for the Test Lab's readout
  // gains re-leveled 8/19 (Tom: the ding sat well under the voice): correct/win bake at
  // 0.45/0.4 peak (~+8dB over the old 0.18, still clip-safe with note overlap); wrong stays
  // deliberately soft - errors never blare.
  // Correct: the ORIGINAL two-note chime, untouched - no added partials (Tom, 8/19: "I
  // liked the original sound I just wanted it to be louder") - normalized to 0.95 true
  // peak. Same waveform as day one, scaled to the loudest clean level.
  _renderClip([[659.25, 0, 0.12], [987.77, 0.09, 0.16]], 0.4, 0.95).then(el => _clips.correct = el);   // E5 + B5
  _renderClip([523.25, 659.25, 783.99, 1046.5].map((f, i) => [f, i * 0.11, 0.22, "sine", 0.4]), 0.8).then(el => _clips.win = el);
  _renderClip([[196, 0, 0.22, "triangle", 0.18]], 0.4).then(el => _clips.wrong = el);
} catch (e) { /* no offline audio: dings degrade to silence, the app is unaffected */ }
// NO background keeper loop here, ever: a playing media element stomps on iOS
// speechSynthesis, and the voice outranks the ding (learned v210, reverted v211).
// THE VOICE AND THE SILENT SWITCH (iOS 27, measured on Tom's phone 11/29 with the Test Lab's Sound check): the clips above play with the
// switch on silent, speechSynthesis does not. Re-asking for the playback session inside a tap (STAGED silent-sound, v658), a silent clip
// under the voice, and the "auto" session were all tried and none was heard. Nothing a page asks for changes it. silent-sound retired v660.
// iOS lets an <audio> element play programmatically only after it has once played inside a
// user gesture — prime each clip (muted play/pause) on taps until all three are unlocked.
document.addEventListener("pointerdown", () => {
  for (const k in _clips) {
    const el = _clips[k];
    if (el._primed) continue;
    el.muted = true;
    el.play().then(() => { el.pause(); el.currentTime = 0; el.muted = false; el._primed = true; })
      .catch(() => { el.muted = false; });
  }
}, { capture: true, passive: true });
function playSound(kind, opts) {
  if (!state.sound) return;
  const el = _clips[kind]; if (!el) return;
  // iOS swallows the clip when it lands too close to active/ending TTS (Tom, 8/18: ding
  // plays if he waits, dies if he answers near the voice's end). A GRADE ding always means
  // the exercise is answered, so the phrase has done its job: cancel speech first, freeing
  // the audio session. Grade dings only - the conveyor's queued speech must never be cut.
  // THE DING WAITS FOR THE WORD (STAGED tap-first, see speak): live, the voice is cut here so the ding is not swallowed; under the switch the
  // voice is never cut, and a grade ding asked for while it speaks is played when the word ends (or after 1.6 s if the end is never
  // reported), unless its screen has gone by then.
  const _grade = kind === "correct" || kind === "wrong";
  const _talking = _voiceBusy(), _steady = _voiceSteady();
  const _note = (typeof SPEED !== "undefined" && SPEED.on) ? _voiceNote() + (opts && opts._late ? ", ding held for the word" : "") : "";
  if (_grade && _talking && _steady && !(opts && opts._late)) {
    const node = document.getElementById("qbody"); let done = false;
    const go = () => { if (done) return; done = true; if (document.getElementById("qbody") === node) playSound(kind, Object.assign({}, opts || {}, { _late: true })); };
    _afterVoice.push(go); setTimeout(go, 1600);
    return;
  }
  if (_grade && _talking && !_steady) _timeAudio("cut the voice", () => speechSynthesis.cancel());
  // opts.rate re-pitches the baked clip (preservesPitch off, so rate IS pitch) - the pairs
  // board climbs a chord as matches land [tune]; everything else plays at 1
  try { el.preservesPitch = false; el.webkitPreservesPitch = false; } catch (e) {}
  el.playbackRate = (opts && opts.rate) || 1;
  // one imperceptible retry: right at TTS teardown iOS can reject the first play()
  _timeAudio("play the ding", () => el.play(), _note).catch(() => { setTimeout(() => { try { el.play().catch(() => {}); } catch (_) {} }, 60); });
  // rewind AFTER (and on ended), not before: a pre-play seek adds latency to the next ding
  el.onended = () => { el.currentTime = 0; };
  if (!el.paused && el.currentTime > 0.03) { el.currentTime = 0; }   // rapid re-fire: restart mid-clip
}

/* §8.2 haptic map — one event, one haptic, always. Uses Capacitor Haptics when the app is
   packaged natively; falls back to navigator.vibrate on the web (iOS Safari ignores it, so it
   simply no-ops there). Haptics are an enhancement — never required for correctness. */
const _VIBE = {
  press: [8],                       // card press — light impact
  correct: [16],                    // crisp success tick
  wrong: [22, 45, 22],              // soft double-thud, never a buzzer
  milestone: [12, 26, 12],          // progress-bar 25/50/75% notch
  restored: [30],                   // fading phrase brought back (§8.4) — distinct medium tap
  complete: [20, 45, 20, 45, 35]    // session complete — one reserved pattern, used nowhere else
};
function haptic(evt) {
  if (state && state.haptics === false) return;
  const pat = _VIBE[evt]; if (!pat) return;
  try {
    const H = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Haptics;
    if (H) {                                                    // native (Capacitor Haptics plugin)
      if (evt === "correct" || evt === "complete") H.notification({ type: "SUCCESS" });
      else if (evt === "wrong") H.notification({ type: "WARNING" });
      else if (evt === "press") H.impact({ style: "LIGHT" });
      else H.impact({ style: "MEDIUM" });                       // milestone / restored
      return;
    }
    if (navigator.vibrate) navigator.vibrate(pat);              // web fallback
  } catch (e) { /* haptics are best-effort */ }
}
