# Issue: Scheduler on AudioContext Time (Phase‑2)

## Summary
Migrate the step scheduler from `setTimeout` to an AudioContext‑time look‑ahead queue for lower jitter. Maintain swing with accurate subdivision scheduling.

## Acceptance Criteria
- Uses `audioContext.currentTime` with ~25ms look‑ahead and ~5–10ms tick.
- Average step onset jitter < 1.5ms (measured internally or by log delta stats).
- Swing preserved within ±1ms of target offsets.
- No missed steps under normal CPU load.

## Tasks
- Implement a priority queue of scheduled steps with target times.
- Map BPM to seconds/step; apply swing to alternating steps.
- Use `setInterval`/`requestAnimationFrame` only to fill the queue, not to trigger.
- Optional: allow WebAudio `setValueAtTime` for envelope resets.
- Add debug logs and a simple jitter histogram.
