# Issue: Sequencer REST and TIE (Phase‑2)

## Summary
Add REST and TIE step types to the 16‑step sequencer. REST silences the step; TIE extends the previous step across the tie (no retrigger). TIE and Slide are mutually exclusive.

## Acceptance Criteria
- REST mutes a step regardless of Gate/Accent/Slide.
- TIE extends previous note across the tied step; no env retrigger.
- Slide and TIE cannot both be ON for the same step (UI enforces; engine respects).
- Playback cursor and LED states clearly indicate REST/TIE.
- Self‑tests verify REST silence and TIE continuity.

## Tasks
- Data model: add `rest` and `tie` flags per step.
- UI: add rows for REST and TIE; enforce mutual exclusion with Slide at edit time.
- Engine: playback logic honoring REST/TIE with proper gating.
- Tests: REST silence (RMS near 0), TIE continuity (no retrigger markers).

## Notes
- When TIE is set, pitch comes from the originating note unless Slide is also set on the origin.
