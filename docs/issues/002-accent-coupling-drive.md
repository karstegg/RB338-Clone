# Issue: Accent Coupling + Drive (Phase‑2)

## Summary
Enhance accent behavior by trimming amp decay on accented notes and coupling both VCA and VCF amounts. Add a subtle pre‑filter drive stage with output gain compensation. Optionally add square duty micro‑offset for character.

## Acceptance Criteria
- Accent increases perceived loudness and brightness without clipping jumps.
- Accented notes have slightly shorter amp decay by default (~10–20%).
- Pre‑filter drive excites the filter; output level remains controlled via gain‑comp.
- Parameters available: `accentDecayTrim`, `accentDriveTrim`, `drive`.
- Self‑tests approximate accent energy increase vs non‑accent.

## Tasks
- Engine: implement `accentDecayTrim` (reduce τ_amp on accent) and `accentDriveTrim`.
- Engine: pre‑filter soft clip (tanh or cubic) + output gain compensation.
- Engine: square duty micro‑offset (small, freq‑dependent) toggleable.
- UI: expose trims under Advanced.
- Tests: energy comparison of accent vs non‑accent; no DC bias increase.

## Notes
- Keep drive taste in RB‑338 feel rather than strict OG‑303.
