# Coding Standards

- **Outer page:** ES5 only (use `var`, `function`; no classes/arrow funcs).  
- **Worklet:** build source from a **single template string** inside `buildWorkletCode()`.  
- **UI rebuild:** always `#seq.innerHTML = ''` before redrawing.  
- **Handlers:** guard keyboard bindings to avoid duplicates.  
- **Timing:** prefer AudioContext time for scheduling; keep Gate% & Swing compensated.  
- **Tests:** never weaken existing tests unless they are objectively wrong; add new ones for new features.
