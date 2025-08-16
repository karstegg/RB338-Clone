# UI Guide (RB‑338 Skin)

This document outlines the intended RB‑338 panel look and UI behaviors to target in later phases.

## Panel layout
- Knob row order and labels (left → right):
  - TUNE, CUTOFF, RESO, ENV MOD, DECAY, ACCENT
- Secondary controls (below/adjacent):
  - WAVE (Saw/Square), AMP, SLIDE, DRIVE (Phase‑2+), ACCENT AMT
- Transport & timing:
  - BPM, Gate %, Swing %, Play/Stop

## Step editor
- 16‑step LED‑style grid.
- Rows: Gate, Accent, Slide, REST, TIE, Pitch (±12 semitones).
- Edit‑time rules:
  - TIE and Slide are mutually exclusive toggles.
  - REST forces the step silent (ignores Gate/Accent/Slide/TIE for that step).

## Visual language
- LED palette for step states (on/off/accent/slide/tie) with clear contrast.
- Knobs as SVG with tick marks and value bubbles on focus/drag.
- Playhead highlight spanning the column.

## Accessibility
- Keyboard navigation for all controls; focus rings visible.
- Labels associated with inputs; ARIA roles for grid.
- Prefer large touch targets on mobile; no hover‑only affordances.

## Implementation notes
- Keep the outer page ES5; skin via CSS classes and inline SVG.
- Rebuild sequencer grid by clearing `#seq.innerHTML` first to avoid duplicates.
- Bind keyboard handlers once (guard boolean).
