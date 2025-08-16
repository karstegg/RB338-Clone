# Issue: True Legato Slide (Phase‑2)

## Summary
Implement true legato slide so that Slide steps keep gate high into the next gated step without retriggering envelopes. Add `slideShape` curvature and per‑step `slideActive` so glide only happens when Slide is ON.

## Acceptance Criteria
- Slide+next gated step does NOT retrigger amp/VCF envelopes.
- Non‑slide adjacent gated steps DO retrigger envelopes.
- Glide transitions smoothly using a one‑pole with configurable `slideShape`.
- Per‑step `slideActive` honored by engine; no hidden global glide.
- Self‑tests cover legato and no‑slide retrigger cases.

## Tasks
- Engine: add `slideActive` in sequencer step model and processor state.
- Engine: gate handling—keep gate high across slide steps; suppress env retrigger.
- Engine: frequency smoothing constant + `slideShape` curve mapping.
- UI: expose `slideShape` in an Advanced section (0..1, default 0.5).
- Tests: add legato/no‑legato self‑tests with simple RMS/zero‑cross heuristics.

## Notes
- Keep outer script ES5; worklet code is a template string.
- Shape idea: warp blend factor or exponentiate `(1‑aSlide)` for expo/log feel.
