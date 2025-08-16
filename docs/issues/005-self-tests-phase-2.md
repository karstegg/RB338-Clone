# Issue: Phase‑2 Self‑Tests

## Summary
Expand self‑tests to cover legato/slide, no‑slide retrigger, accent energy, and REST/TIE behaviors. Tests run inside the demo and write results to the page console and a small status panel.

## Acceptance Criteria
- Failing tests visibly marked; CI smoke job checks presence of test section.
- Legato slide test passes for slide steps (no retrigger) and fails for non‑slide.
- Accent energy test shows statistically higher RMS/crest for accented notes.
- REST produces near‑silence; TIE continuity holds.

## Tasks
- Add a simple test runner to `index.html` guarded by a query flag (e.g., `?test=1`).
- Implement audio probes (RMS, zero‑crossings, envelope peak trackers).
- Add tests for each Phase‑2 behavior and aggregate pass/fail.
- Document how to run tests in `docs/TESTS.md`.
