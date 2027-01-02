# The native app list

A running list of what to build, re-test, confirm or change when Tripfluent becomes a native iPhone app.
Started 2026-12-16 at Tom's ask ("are we making a running list of what we need to QA, confirm, or edit once we get
to the native app stage, like the speaking skill"). Until then the app stays a web app (decisions: "Stay a web PWA").

**How to use it:** when a web limit is hit and worked around, add a line here on the same day, with the date and where
the evidence is. Nothing on this list is built now.

**Two kinds of "native", and they unlock different things:**
- **A native shell around the same web pages** (for example Capacitor). Gives: the App Store, real haptics, native
  push, control of the sound session, a native tab bar drawn by the phone. Keeps: the web drawing engine, so every
  drawing fault we fixed on the web stays possible and every fix stays needed.
- **Screens rebuilt in Apple's own toolkit.** Gives everything above plus the phone's own look and motion everywhere.
  Costs a rewrite of each screen and ends the fast edit, push, live loop.

## To build once native

| # | What | Why it waits | Evidence |
|---|---|---|---|
| 1 | **The speaking check** (Say it: listen after the word, the ring, the match). Built and parked behind the `mic-check` switch. | On iPhone, web speech recognition moves playback to the quiet earpiece and it does not come back for the session; a web page cannot ask for the loudspeaker. A native app owns the audio route. | decisions 2026-10-08; mocks in dev/say-it-win-options.html |
| 2 | **The glass tab bar** (the system's Liquid Glass bar: the bubble that bends what is under it). | It is the phone's own tab bar, given to native apps. A page can copy the timing and the bounce (done: tab-quick) but cannot bend light. A shell can put a real native tab bar over the web pages; decide then whether the lantern survives inside it. | Tom's ESPN recording 12/15, STATUS v730 |
| 3 | **Haptics.** The map is written (audio.js `_VIBE`: press, correct, wrong, milestone, restored, complete). | iPhone Safari ignores the web vibration call, so today they do nothing on his phone. | CLAUDE.md, audio.js |
| 4 | **Native push.** | Web push only reaches an app added to the Home Screen; the server engine is still pending either way. | STATUS, project notes on notifications |

## To re-test once native (works today by a workaround)

| # | What | Today's workaround | What to check | Evidence |
|---|---|---|---|---|
| 5 | **The ding beside the voice.** | The page asks for the "ambient" sound mode so the ding does not freeze the page for 0.8 s when it meets the voice. | With the app owning one sound session, the freeze should not exist. Re-run the Test Lab's Sound test; then decide again between the ding over the word and a cut. | STATUS v726, v727; the Sound test in the Test Lab |
| 6 | **Sound with the phone on silent.** | Voice and ding are both silent on silent (the ding since v727). Before that the ding played and the voice did not, and nothing a page asked for changed it. | Native apps choose. Decide: does a lesson speak when the phone is on silent? (Most language apps do.) | STATUS v660, v727 |
| 7 | **The voice itself.** | The phone's built-in speech voice. A first word asked for outside a tap is dropped silently. | Recorded voice clips are planned once Spain's words are final (Tom 11/29); that is not tied to native, but a native app can also ship a better built-in voice. Re-check the first-word rule. 1/2: Tom hears choppiness as a voice starts, on and off, most on matching boards, sometimes mid-board; it has never shown while he screen records. Not measured yet. | STATUS v660, v725 |
| 8 | **The strip behind the clock** (iOS 27 paints an opaque band over the top 59 points of a Home Screen web app). | None; left as is. | A native app draws under the clock itself. Check the top bar and Home's photo. | decisions 2026-11-26 |
| 9 | **Pixel jumps** (layer drawing swapped for page drawing; part-points). | slide-flat, whole-points, fuse-steady, opts-whole, reveal-still, pill-whole. | In a shell these stay as they are (same drawing engine): re-watch a card, a build and Home's pills on the first native build. In rebuilt screens they do not apply. | STATUS v718 to v729 |

## To confirm or decide before the App Store

| # | What | Note |
|---|---|---|
| 10 | **How updates reach people.** | Today: push to main, bump the cache name, live in minutes. In the App Store each change is a release. Decide whether the shell loads the pages from the web (fast, as now) or carries them inside (reviewed each time). |
| 11 | **Staging and the Test Lab.** | Today a switch in Profile. For testers the App Store has TestFlight; decide whether the Test Lab stays in the build or moves to a separate test build. |
| 12 | **Where progress lives.** | Today one saved object in the browser's storage plus the Supabase backup. Confirm the move keeps a person's progress on the day they switch from the web app to the native one (same account, pull before push: the sync laws). |
| 13 | **Paying.** | Not designed yet (chat's view 12/13: a pass per trip). Apple's own payment rules apply to anything sold inside the app; confirm before any price is built. |
| 14 | **Timing.** | The App Store waits for chapter 3 (beta plan). |
