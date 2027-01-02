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
/* THE DING AND THE VOICE, MEASURED ON TOM'S PHONE (12/15, the Test Lab's Sound test, v725; iOS 27, his iPhone).
   The clip's play() alone: 0.02 s. In the "playback" sound mode (set since v208): 0.4 s into a word 0.80 s, as the word ends 0.79 s, and
   from 0.3 s after the word 0.03 s again; his cards agree (every ding within 0.2 s of a word's end held the page 0.78 to 0.81 s; 0.8 and
   2.2 s after, 0.01 and 0.03). The whole page stops for that long: the green stalls and nothing can be tapped. In the "ambient" and the
   "transient" modes the same two rounds took 0.02 s, and the word ran to its end. Cutting the voice costs 0.00 s and never was the hold;
   a running WebAudio context kept the voice from speaking at all (rounds 16 and 17: NOT SPOKEN).
   So (ding-mixed, SHIPPED v727 on Tom's word 12/15: his Speed log on v726 read no freezes, nine dings at 0.01 to 0.04 s, and "I can live
   with the ding not playing on silent"): where the browser lets a page choose its sound mode (iPhone), the page asks for the ambient
   (mixing) mode, a grade ding plays at once and the voice is not cut for it. An ambient sound obeys the silent switch, as the voice does.
   Where the page cannot choose (every other browser), nothing changes: the voice is cut before a grade ding, as before.
   RETIRED v726: tap-first (v722: draw first, cut a frame later; v723: the ding and the next word wait for the word's end). Both were
   built on the cut being the hold. It was not, and v723 put every ding exactly at the word's end, the one place that always freezes. */
function _voiceBusy() { try { return "speechSynthesis" in window && (speechSynthesis.speaking || speechSynthesis.pending); } catch (_) { return false; } }
function _soundMode() {   // ask for the mixing mode, only when the phone holds another (the Test Lab's sound tools change it; the next sound puts it back)
  try { const as = navigator.audioSession; if (as && as.type !== "ambient") as.type = "ambient"; } catch (_) {}
}
function _dingMixed() { try { return !!navigator.audioSession && navigator.audioSession.type === "ambient"; } catch (_) { return false; } }   // the phone took the mixing mode
function _timeAudio(name, fn, note) {
  const t = performance.now();
  try { return fn(); } finally { try { if (typeof SPEED !== "undefined" && SPEED.sound) SPEED.sound(name, performance.now() - t, note); } catch (_) {} }
}
/* WHERE THE VOICE WAS WHEN A DING WAS ASKED FOR (v725, the Speed log only): each ding is logged with it, and with the sound mode. */
let _sayAt = 0, _wordU = null, _wordStart = 0, _wordEnd = 0;
function _voiceNote() {
  const t = performance.now(), ago = ms => ((t - ms) / 1000).toFixed(1) + " s";
  let sp = false; try { sp = speechSynthesis.speaking; } catch (_) {}
  let mode = ""; try { if (navigator.audioSession) mode = ", " + navigator.audioSession.type + " mode"; } catch (_) {}
  if (!_sayAt) return "no word said yet" + mode;
  if (_wordEnd) return `the word ended ${ago(_wordEnd)} before${sp ? ", phone says speaking" : ""}` + mode;
  if (_wordStart) return `${ago(_wordStart)} into the word${sp ? "" : ", phone says quiet"}` + mode;
  return `the word asked for ${ago(_sayAt)} before, not begun${sp ? ", phone says speaking" : ""}` + mode;
}
function speak(text, rate, opts) {
  if (!("speechSynthesis" in window)) return;
  // opts.queue lets rapid-fire surfaces (the conveyor) FINISH each phrase instead of
  // beheading it (Tom: "agua wasn't finished before otra cana came in") - utterances
  // queue naturally when we skip the cancel; everything else keeps cancel-and-speak
  if (!(opts && opts.queue)) _timeAudio("cut the voice", () => speechSynthesis.cancel());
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
  for (const [freq, start, dur, type, gain, atk] of notes) {   // atk: seconds to full loudness (0.02 unless given; a pluck is quicker)
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(gain || 0.18, start + (atk || 0.02));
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
  _soundMode();   // "ambient" since v727 ("playback" from v208 until then; see THE DING AND THE VOICE, above)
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
/* THE BOARD'S CHORDS (STAGED "pairs-tune", pick "chords"). Tom 12/31, with a ten-second recording of a pop song's opening: "i was thinking
   something that was more of a jingle or like a chord progression. Is it possible to use the beginning of this song's chord
   progression as an option". Measured from his recording (note strengths every tenth of a second): E minor, C, G, then D, about 1.9 s
   each, the fourth the least sure as the recording stops a second into it. That is the common four-chord loop (vi, IV, I, V in G), free
   to anyone; ONLY the order of the chords is taken. No melody, rhythm or sound of the recording is used: the voicings below are Code's.
   Each chord is baked once as its own clip, like the chime (three sine notes, strummed low to high 40 ms apart, the chime's loudness), so
   a chord is ONE clip on the media lane and needs nothing new of the phone. "home" is G again, voiced higher, for the board's last pair.
   Baked only when the pick asks for them, so nothing is added for anyone else. */
/* RE-VOICED v806. Tom, on hearing v805: "It doesn't sound the same to me a few of the notes sound the same in succession. Where I feel
   like it should be 3 chords stepping up then down, then up again". v805 kept the top note on G through three chords (smooth on paper,
   and exactly the sameness he heard). Now EVERY note of a chord moves, and the whole chord moves the way he hears it: E minor, up to C,
   up to G, down to D, up to home. Top notes: B4, E5, G5, D5, then B5. (His second recording, ten seconds of the song, re-measured in
   50 ms steps: the same four chords, E minor 15.4 s, C 17.3, G 19.1, D 21.0, E minor again 23.2.) */
const CHORD_NOTES = {
  ch_vi:   [329.63, 392.00, 493.88],   // E minor:  E4 G4 B4   (the start, lowest)
  ch_IV:   [392.00, 523.25, 659.25],   // C:        G4 C5 E5   (up)
  ch_I:    [493.88, 587.33, 783.99],   // G:        B4 D5 G5   (up)
  ch_V:    [369.99, 440.00, 587.33],   // D:        F#4 A4 D5  (down)
  ch_home: [587.33, 783.99, 987.77],   // G, higher: D5 G5 B5  (up: the chime's own top note)
  // THE SECOND TIME ROUND (v808). Tom, on eight pairs: "Is the 7th note in the match 8 correct or consistent with the song? I feel like
  // it's odd for it to go down there". It was not: v806 put D seventh (Code's rule, to avoid dropping back to E minor), where the song
  // has G. The order is now the song's own, E minor C G D, E minor C G, and the second time round each chord sits one shape higher, so
  // it keeps climbing after the D: E minor again is a step UP from D, and the seventh (G) goes up into home.
  ch_vi2:  [392.00, 493.88, 659.25],   // E minor, higher: G4 B4 E5
  ch_IV2:  [523.25, 659.25, 783.99],   // C, higher:       C5 E5 G5
  ch_top:  [783.99, 987.77, 1174.66],  // G, highest:      G5 B5 D6  (only the last pair of an eight, whose seventh is already ch_home)
};
/* THE SAME CHORDS, PLUCKED (pick "pluck", v809). Tom 12/31: "is there a way to make the beeps more similar to the instrument? i guess its
   giving me metallic guitar or something. I know we dont want to change the sound completely to that but something closer. and def make
   this a separate option to compare". Measured from his recording's first chord: the sound is at full strength inside 20 ms (a strike,
   not a swell); it rings on, about half as loud after half a second; and it is bright, the low notes carrying a second and third
   harmonic nearly as strong as the note itself, with some sixth and seventh on top (the metallic edge). A plain beep has none of that.
   So each note here is built from parts, as a plucked string is: the note; a twin a hair sharp (the shimmer); its 2nd, 3rd and 4th
   harmonics, each quieter and dying sooner; a short glint of the 6th. Struck in 6 ms, strummed 25 ms apart, ringing about a second (first cut rang 1.3; the recording's rings longer, so 1.8).
   Same chords, same order as "chords"; only the voice differs. Not a copy of the instrument: a beep moved toward it. */
/* FOUR VOICES FOR THE SAME CHORDS (v810). Tom, on Plucked: "plucked is a little too far. Lets create an option in the middle that uses the
   decay from plucked and the sound of chords. and Maybe another option that could use a sound thats in the middle of those two if thats
   possible". So, from plain to plucked, each its own pick and its own set of baked clips:
     chords  the beep: one pure tone a note, gone in a third of a second                          (clips ch_*)
     ring    the beep's pure tone, with Plucked's long ring: the sound of Chords, the decay of Plucked  (rg_*)
     mid     halfway in tone as well: the long ring, and Plucked's brightness and shimmer at half strength, a strike halfway  (md_*)
     pluck   the full plucked string                                                             (pk_*)
   A part is [times the note, loudness, seconds it rings]; atk = seconds to full loudness; strum = seconds between a chord's notes. */
const CHORD_VOICES = {
  chords: { pre: "ch_", len: 0.6,  atk: 0.02,  strum: 0.04,  parts: [[1, 0.30, 0.36]] },
  ring:   { pre: "rg_", len: 1.45, atk: 0.02,  strum: 0.04,  parts: [[1, 0.30, 1.80]] },
  mid:    { pre: "md_", len: 1.45, atk: 0.012, strum: 0.032, parts: [[1, 0.30, 1.80], [1.003, 0.06, 1.80], [2, 0.075, 0.95], [3, 0.04, 0.55], [4, 0.022, 0.32], [6, 0.015, 0.14]] },
  pluck:  { pre: "pk_", len: 1.45, atk: 0.006, strum: 0.025, parts: [[1, 0.30, 1.80], [1.003, 0.12, 1.80], [2, 0.15, 0.95], [3, 0.08, 0.55], [4, 0.045, 0.32], [6, 0.03, 0.14]] },
};
/* A SOFT, SHORT COPY OF A VOICE (STAGED "pairs-soft", v811). Tom 1/1, after a day of the ringing chords: "the correct sound is almost
   disappointing now after doing matched pairs" and "Maybe the chords ringing is way past a whisper now". Measured in his recording of
   an eight-pair board: sound was playing for 55 percent of it (a word, then a chord ringing over a second, into the next word), and the
   chord stood about 1.4 times our own voice's level. A phone will not let a page turn one clip down (an audio element's volume is fixed
   there), so the quiet has to be baked: the same voice, no part ringing past 0.4 s, and the whole clip at less than half the level
   (peak 0.45 against 0.95). Clips are named with an extra s_ (rg_s_vi). The full clip is kept for a board's last pair. */
const SOFT_PEAK = 0.45, SOFT_RING = 0.4;
/* THE LAST CHORD OF AN EIGHT, TURNED DOWN (v812). Tom 1/1, a recording of a five then an eight: "not sure if the final dings are different
   between 5 or 8 but 8 felt pretty loud". They are different chords: five ends on ch_home, eight on ch_top, the same G a shape higher
   (its top note D6, 1175 Hz). Both were baked to the same peak, but measured in his recording the eight's last chord came out 13 percent
   stronger (21756 against 19255), and it sits higher, where an ear and a phone's speaker are both keener. So ch_top is baked lower. */
const CHORD_PEAK = { ch_top: 0.72 };
/* THE ENDING, LOWER (v813, inside STAGED "pairs-soft"). Tom 1/1, after v812 turned the eight's last chord down: "i still think the ending
   is rather loud for both exercises". The last pair's chord was still the full clip (peak 0.95; the eight's 0.72) after a run of quiet
   ones at 0.45, and Code cannot hear it, so the level is his to pick (lab pick "pairsend"): "full" as it was, "lower" 0.6, "lowest" 0.45,
   which is the quiet matches' own level with the full ring. The eight's higher chord keeps its v812 share of each (times 0.72 / 0.95).
   Baked beside the soft copies, two clips a level (home, top), named xx_lower_home and so on. */
const END_PEAK = { lower: 0.6, lowest: 0.45 };
const _chordsAsked = {};
function ensureChordClips(kind, soft) {   // bakes one voice's eight clips, once (soft: its quiet, short copies); nothing for a pick that is not a chord voice
  const v = CHORD_VOICES[kind], key = kind + (soft ? ":soft" : ""); if (!v || _chordsAsked[key]) return; _chordsAsked[key] = true;
  try {
    Object.keys(CHORD_NOTES).forEach(k => {
      const name = k.replace("ch_", v.pre + (soft ? "s_" : ""));
      const notes = CHORD_NOTES[k].flatMap((f, i) => v.parts.map(([mul, gain, ring]) => [f * mul, i * v.strum, soft ? Math.min(ring, SOFT_RING) : ring, "sine", gain, v.atk]));
      _renderClip(notes, soft ? 0.6 : v.len, soft ? SOFT_PEAK : (CHORD_PEAK[k] || 0.95)).then(el => { _clips[name] = el; }).catch(e => console.warn("chord clip not made", name, e));
    });
    if (soft) Object.keys(END_PEAK).forEach(lv => ["ch_home", "ch_top"].forEach(k => {   // the ending's lower copies: the full ring, a lower level
      const name = k.replace("ch_", v.pre + lv + "_");
      const notes = CHORD_NOTES[k].flatMap((f, i) => v.parts.map(([mul, gain, ring]) => [f * mul, i * v.strum, ring, "sine", gain, v.atk]));
      _renderClip(notes, v.len, END_PEAK[lv] * (CHORD_PEAK[k] || 0.95) / 0.95).then(el => { _clips[name] = el; }).catch(e => console.warn("chord clip not made", name, e));
    }));
  } catch (e) { console.warn("chord clips not made", e); }
}
// a learner whose pick is one of the chord voices has them baked shortly after the app opens, so the first match of a board already plays a chord
setTimeout(() => { try { if (typeof isStaged === "function" && isStaged("pairs-tune") && typeof labPick === "function") { const k = typeof pairsVoice === "function" ? pairsVoice() : labPick("pairstune", "chords"); ensureChordClips(k); if (isStaged("pairs-soft")) ensureChordClips(k, true); } } catch (e) { console.warn("chord clips not asked for", e); } }, 1500);
// NO background keeper loop here, ever: a playing media element stomps on iOS
// speechSynthesis, and the voice outranks the ding (learned v210, reverted v211).
// SINCE v727 the page asks for the ambient mode, so what follows describes the playback mode it used until then; in the ambient mode the
// clips are expected to fall silent with the switch too (not measured; Tom accepted it 12/15).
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
  const el = (opts && opts.clip && _clips[opts.clip]) || _clips[kind]; if (!el) return;   // opts.clip: another baked clip in this sound's place (the board's chords); the plain one if it is not ready
  // iOS swallows the clip when it lands too close to active/ending TTS (Tom, 8/18: ding
  // plays if he waits, dies if he answers near the voice's end). A GRADE ding always means
  // the exercise is answered, so the phrase has done its job: cancel speech first, freeing
  // the audio session. Grade dings only - the conveyor's queued speech must never be cut.
  // In the mixing sound mode the ding plays over the word at once and the voice is left alone (measured 12/15: 0.02 s, against 0.80 s in
  // the playback mode). Where the phone has no such mode, the cut first, as ever.
  const _grade = kind === "correct" || kind === "wrong";
  _soundMode(); const _mixed = _dingMixed();
  const _note = (typeof SPEED !== "undefined" && SPEED.on) ? _voiceNote() : "";
  if (_grade && _voiceBusy() && !_mixed) _timeAudio("cut the voice", () => speechSynthesis.cancel());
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
