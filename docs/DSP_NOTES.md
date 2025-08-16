# DSP Notes

These notes summarize the audio building blocks used by the RB‑338/TB‑303 clone and the Phase‑2 intentions.

## Oscillators (polyBLEP)
- Saw and square are generated band‑limited using the polyBLEP correction around discontinuities to reduce aliasing.
- Square is derived from phase < 0.5 (±1) plus polyBLEP at both edges; a slight duty micro‑offset vs frequency can be introduced in Phase‑2 to mimic 303 character.
- Crossfade: `osc = (1-wave)*saw + wave*square` where `wave∈[0,1]`.

PolyBLEP (concept):
- For normalized phase `t∈[0,1)` and `dt = f / sr`, add small correction near edges:
  - At rising edge: `polyBLEP(t,dt) = t/dt + t/dt - (t/dt)^2 - 1` when `t < dt`.
  - At falling edge: use shifted `t` near `1-dt`.

## Filter (TPT 3‑pole LPF)
- Topology‑Preserving Transform (TPT) with bilinear transform per pole; stable and time‑continuous mapping.
- Common mapping: `g = tan(π·fc/sr)`, then each pole uses the trapezoidal integration form.
- Resonance factor `k` maps UI `resonance∈[0,1]` to a practical range, e.g. `k = 2.4*resonance`.
- Phase‑1 implements 3 cascaded one‑poles with feedback from the 3rd stage: `x - k*y3`.

## Drive & gain compensation
- Phase‑1 uses a gentle post‑filter tanh soft‑clip: `y = tanh(drive*y3)/tanh(drive)` for `drive>0`.
- Phase‑2 adds a pre‑filter clip/drive (subtle) to excite harmonics before resonance, plus output gain‑comp to avoid loudness jumps at high drive or accent.
- Simple gain‑comp: match perceived gain by normalizing with `1/tanh(g)` or a small lookup vs `drive`.

## Envelopes (decay only)
- Amp and filter envs are exponential decays updated per sample:
  - `a = exp(-1/(τ·sr))`, then `env *= a`.
- On gate rising edge (unless legato slide is active), envs are reset to 1.0.
- Cutoff env contribution: compute a unit‑domain lift then map to Hz and clamp to Nyquist fraction.

## Accent coupling (Phase‑2)
- Accent boosts:
  - VCA level: multiply by `(1 + vcaBoost*accentAmt)`.
  - VCF env depth: multiply by `(1 + envBoost*accentAmt)`.
- Amp decay trim on accent: slightly shorter amp decay when accented (reduce `τ_amp` or increase `aAmp`).

## Slide / Legato (Phase‑2)
- No envelope retrigger when sliding into another gated step; gate stays high.
- Frequency glide uses one‑pole smoothing:
  - `f_now = aSlide*f_now + (1-aSlide)*f_target` where `aSlide = exp(-1/(τ_slide·sr))`.
- Shape control `slideShape∈[0,1]` can warp the interpolation toward expo/log feel (e.g., raise `(1-aSlide)` or apply a curve to the blend factor).

## Parameter mappings
- Cutoff UI `[0,1]` → Hz via log mapping: `fc = min(0.45·sr, f_min·(f_max/f_min)^(pow(u,γ)))` (γ≈0.8 for musical feel).
- Tune in semitones: `tuneMul = 2^(tune/12)`.
