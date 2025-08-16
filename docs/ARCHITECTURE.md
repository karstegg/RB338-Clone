# Architecture & Codebase

This document explains how the RB-338 codebase is structured and why, plus the rules that keep it robust and easy to iterate on.

## Core principles

1. **Single-file first**: Phase-1 ships as one HTML file to lower friction and eliminate bundling errors.  
2. **Worklet-as-template**: The AudioWorklet is generated from a single template string via `buildWorkletCode()` to avoid stray commas/quotes and source-mapping pitfalls.  
3. **Chrome/Edge first**: Focus on stable behavior on modern Chromium; Firefox is secondary.  
4. **Deterministic self-tests**: Any new feature must have a test, preferably measurable (RMS, timestamps, DOM counts).

## Runtime blocks

- **UI (outer page, ES5)**: vanilla DOM; sequencer grid; control panel; keyboard shortcuts; self-tests panel.  
- **Engine (AudioWorklet)**: oscillators (polyBLEP saw/square), 3-pole TPT LPF, pre/post drive, decay envs; parameter automation via `AudioParamMap`.  
- **Scheduler**: simple setTimeout-based with swing compensation (Phase-1), migrating to an **AudioContext-time** look-ahead queue.

## Audio path & parameters

```
Osc (polyBLEP) → PreDrive → TPT LPF (18 dB) → PostDrive (soft clip) → VCA → Output
```

Key params: `cutoff`, `resonance`, `envMod`, `decay`, `slide`, `amp`, `tune`, `wave`, `accentAmount`, plus Phase‑2: `accentDecayTrim`, `accentDriveTrim`, `slideShape`.

**Accent behavior (P2):**
- VCA level ↑
- VCF env depth ↑
- Amp decay slightly ↓

**Legato/Slide (P2):**
- If Slide + next step gated ⇒ **keep gate high**, **no env retrigger**.  
- Frequency glides with exponential feel set by Slide time and `slideShape` (0..1 curve).

## Sequencer logic

- 16 steps with Gate/Accent/Slide/Pitch; add **REST** (mute step) and **TIE** (hold gate) in Phase‑2.  
- **Mutual exclusivity:** TIE and Slide are exclusive toggles at edit-time; runtime uses a `slideActive` flag to decide whether to glide.

## Data & persistence (P3)

- Pattern banks (4×8), tempo/swing stored in JSON.  
- Import/Export `.rb338.json`.  
- localStorage cache of last session.

## Error-proofing rules

- Clear `#seq.innerHTML` before rebuilding.  
- Bind keyboard handlers once.  
- Self-tests run after Start Audio; RMS must go > 0.01 when Drone is ON.  
- Never concatenate the worklet code using `array.join(',')`. Keep it one template string.
