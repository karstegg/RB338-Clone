# Tests

## Existing (Phase‑1)
- Environment: AudioContext + AudioWorklet present.
- Worklet string builds; module loads; params map.
- Sequencer draws exactly 4 rows (Gate/Accent/Slide/Pitch).
- RMS > 0.01 with Drone ON.

## Added (Phase‑2)
- **Legato/Slide:** Two gated steps with Slide ON ⇒ no gate‑low; frequency glides (assert via scheduled messages & timestamps).
- **No Slide Retrigger:** Slide OFF ⇒ gate‑off occurs before next gate‑on.
- **Accent Energy:** Accent ON yields higher RMS (within tolerance) vs OFF.
- **REST:** Gate stays low; no sound.
- **TIE:** Gate stays high across tied steps; if Slide OFF, no pitch glide; if Slide ON, glide.

## Added (Phase‑3)
- **Pattern round‑trip:** Export → Import reproduces arrays 1:1.
- **Banks persist:** localStorage and chain length honored.

## How to run tests
- Open the demo from a local server.
- Click **Start Audio**, then **Self‑tests**. Inspect results in the on‑page panel and devtools console.
