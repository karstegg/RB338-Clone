# Spec & Phase Details

This document compiles the working spec and phase details. For the authoritative Phase‑2 scope and tests, see below.

## Phases

- **Phase 1** – Single-file demo (done).
- **Phase 2** – Sound & Sequencer parity: legato slide, accent coupling (VCA/VCF + decay trim), pre‑filter drive, REST & TIE, timing polish, tests.
- **Phase 3** – Patterns & Banks, chain, export/import, localStorage.
- **Phase 4** – RB‑338 skin & accessibility.
- **Phase 5** – Interop: MIDI note/clock, offline render.

---

## Phase‑2 acceptance

- Slide ON between two gated steps ⇒ no envelope retrigger; audible glide ~20–150 ms via Slide knob & `slideShape`.
- Accent boosts loudness + brightness and trims amp decay; no clipping spikes (gain‑comp around drive).
- REST mutes; TIE holds gate; TIE alone does **not** glide; Slide+TIE **does** glide.
- Self‑tests for legato/slide, retrigger behavior, accent energy, REST/TIE pass.
- Internal scheduler jitter within a few ms on long runs.

---

## Full Phase‑2 spec (verbatim import on 2025-08-16)

Below is the imported content from your working Phase‑2 spec file.

---

# Phase 2 — Spec + Sound/Seq parity

## A) 303/RB-338 behavior (engine)

**Goals**

- True **legato slide**: if `Slide=ON` and the next step is gated, envelopes don’t retrigger; pitch glides with the classic curve.
    
- **Accent** coupling: boosts VCF env depth + VCA level, and slightly shortens amp decay (303 vibe).
    
- More accurate **waveforms**: 303 saw is slightly band-limited; square not exactly 50% at all freqs.
    
- Filter feel: keep 18dB TPT but tune **resonance/drive** to match RB-338 (clip stage pre/post).
    
- Envelope shapes: tweak **VCF/AMP decay law** (expo-ish, different constants).
    

**Code changes (worklet)**

- Add params: `accentDecayTrim`, `accentDriveTrim`, `slideShape` (0..1).
    
- Gate handling: on slide steps keep `gate=1`, don’t reset envs; interpolate `freqNow` with time-constant derived from **Slide** and a slight **velocity on second step** (RB-338 quirk).
    
- Pre-filter soft clip, post-filter tanh gain-comp.
    
- Square duty micro-offset vs frequency.
    

**Self-tests to add**

- “Slide keeps gate high”: trigger two steps with Slide=ON, assert we never send `gate:0` between them (logic-level test).
    
- “Accent raises energy”: RMS with Accent ON is > RMS with Accent OFF at same cutoff/amp (± tolerance).
    
- “Gate retrigger when Slide=OFF”: ensure a note-off is scheduled between steps.
    

## B) Sequencer completeness

**Goals**

- Step **REST** toggle, **TIE** (alt to Slide when you want legato without glide).
    
- **Per-step transpose** range ±12 we already have, keep it.
    
- **Pattern ops**: copy/paste/clear, randomize (musical), 4 banks × 8 patterns, **chain**.
    
- **Tap write** + **shift** left/right.
    

**Code/UI**

- Add a REST column (checkbox), TIE column (mutually exclusive with Slide).
    
- Pattern store in memory; add export/import **JSON**.
    

**Self-tests**

- “No sound on REST”: gate low over REST steps.
    
- “TIE joins gates”: gate stays high; no pitch glide unless Slide also ON.
    

## C) Timing & sync

**Goals**

- Solid internal clock (AudioContext time) with our swing implementation.
    
- Optional **WebMIDI clock** in/out; start/stop; ppqn 24.
    
- Optional Ableton Link later.
    

**Self-tests**

- Jitter check: schedule 64 steps, compute timing deltas in JS (target jitter < a few ms).
    
- Clock follow: basic simulation (if MIDI not available) behind a flag.
    

## D) UI/UX fidelity (RB-338 look)

**Goals**

- Panel skin with the **RB-338** 303 module layout (knobs order/labels: TUNE, CUTOFF, RESO, ENV MOD, DECAY, ACCENT).
    
- Step editor mirroring their 16-LED grid and mode buttons (Pitch, Step, Back, Clear, etc.).
    
- Keyboard/shortcut parity.
    

**Tasks**

- Move to a skinnable CSS layer; SVG assets for knob caps; LED palette.
    
- Accessibility: focus rings, keyboard nav.
    

**Self-tests**

- DOM presence of required controls in expected order (no dupes).
    
- Visual “smoke” test: computed styles for LED/knob classes exist.
    

## E) Persistence & sharing

**Goals**

- Pattern save to **localStorage** (banks).
    
- Export/import **.rb338.json** (includes tempo, swing, pattern bank).
    

**Self-tests**

- Round-trip: export → import reproduces the same pattern arrays.
    

## F) Interop (optional but nice)

- **MIDI input** for notes/accents (key-on with velocity>100 → accent).
    
- **Audio Recorder**: render 2 bars to WAV (OfflineAudioContext).
    

---

## Phase‑2 defaults — confirmed (2025‑08‑16)

- **Legato rule**: Non‑slide steps retrigger; Slide between two gated steps keeps gate high and does not retrigger envelopes.
- **Accent behavior**: Accent boosts VCA level and VCF env depth and slightly shortens amp decay by default (~10–20%).
- **Drive target**: Match RB‑338 feel with pre‑filter and post‑filter drive plus output gain compensation.
- **UI fidelity now**: Keep neutral skin for Phase‑2; RB‑338 labels/skin deferred to Phase‑4.
- **Sync scope**: WebMIDI clock I/O deferred to Phase‑5.

Next implementation order: **A) engine behavior** with slide/accent, then **B) REST/TIE & banks**, later **D) RB‑338 skin**.