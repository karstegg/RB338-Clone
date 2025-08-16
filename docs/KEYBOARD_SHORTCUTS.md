# Keyboard Shortcuts

This documents the keyboard controls used by the Phase‑1 single‑file demo at `demos/phase-1-singlefile/index.html`.

- Z S X D C V G B H N J M , → chromatic keys (12 semitones) starting at C3 (MIDI 48)
- Space → Gate on/off (hold when pressed)
- Shift → Accent on while held
- Arrow Up/Down → Increment/decrement base note (MIDI)
- R → Retrigger (momentary gate low then high)

Notes
- Handlers are bound once and guarded by `kbHandlersBound` to avoid duplication.
- The base note is clamped to MIDI 36..84.
- When multiple letter keys are held, the most recently pressed key becomes active; releasing it falls back to the last pressed key until none are held.
- Shortcuts are implemented in the outer ES5 script inside `index.html`.
