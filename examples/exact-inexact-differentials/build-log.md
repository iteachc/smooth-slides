# Smooth Slides Case Study — Building *Exact & Inexact Differentials* (Pre-Recording Log)

A chronological log of the iterations, educator feedback, and technical fixes used to go from a topic brief to a recording-ready Smooth Slides HTML teaching deck.

---

## Starting Inputs
- **Goal:** A tight, Class 11–12 / JEE & NEET focused *show-first, then-tell* HTML teaching page on **Exact & Inexact Differentials**, styled for a 10–15 minute recorded video.
- **Template:** `show-tell-teaching-page` dark chalkboard layout (`#1b1d22` board, `1280×720` stage, MathML equations, click-by-click `data-o="n"` reveals, pastel colour-blind-safe inks, built-in pen overlay).
- **Pedagogy & pacing targets:** One line/step per click, real prediction pauses before revealing rules, concrete numerical `P–V` path comparison, and a structured closing summary card.

---

## Iteration Log (v1 → v5)

### v1 — Initial 7-Slide Build
- Built 7 slides: Title, Two Paths (`P–V` diagram with toggle buttons), Why `dq/dw` Are Wrong (closed-loop rectangle), One Piston (Chem vs Phys sign slider), `P_ext` vs `P_int` Trap (vacuum slider), Quick Check MCQ + table, One-Screen Recap.
- **Visual QA (headless Edge at `1280×720`):** Caught and fixed label overlap on `B (1 bar, 4 L)` vs dashed path, `F_ext`/`ds` cylinder-wall collisions on the piston SVG, and an orphaned `w.` wrap.

### Educator Feedback on v1 → v2 (8 Slides)
1. **Don't spoil the graph at step 0 (Slide 2):** Showing all paths and toggle buttons immediately distracted students from listening.
   - *Fix:* Split into **two slides**. Slide 2 starts **bare** with only `A (4 bar, 1 L)` and `B (1 bar, 4 L)`, defines **Path 1** (`P_ext = 4 bar`, irreversible) and **Path 2** (`P_ext = 1 bar`, irreversible) physically *before* asking the quick guess, and draws each path/area only when its step arrives.
2. **Unpack jargon and derive formulas (Slide 3):** Dropping `−4 ln 4` without defining *isothermal* or showing `P = 4/V` jumped too fast.
   - *Fix:* Dedicated **Path 3: reversible isothermal** slide defining *isothermal* + *reversible*, showing `PV = 4 ⇒ P = 4/V ⇒ −∫(4/V) dV = −4 ln(4/1) ≈ −5.55 bar·L ≈ −555 J` (1 bar·L = 100 J), then unlocking the compare buttons.
3. **Explain the physical "why" (Slide 4):**
   - *Fix:* Explicitly explained why thin `P_ext·dV` strips give area under `P–V`; replaced *"no heat content"* with **"heat is transient energy"**; clarified `q` and `w` are **scalars** (signs track direction, not vectors); reserved `d` for state functions, `δ`/`đ` for path functions, and `∂` for partial derivatives.
4. **Visual hierarchy & SVG subscripts (Slide 5 — Piston):**
   - *Fix:* Balanced the left column vertically (eliminated dead space); promoted `w_chem` and `w_phys` to a **large high-contrast banner above the diagram**; replaced literal `F_ext` / `P_ext` / `P_int` SVG strings with real SVG `<tspan>` subscripts.
5. **Drop idiosyncratic misconceptions (Slide 6 — `P_ext`):**
   - *Fix:* Removed a one-off student sign-error equation (`∫P_int dV = −∫P_ext dV`) to avoid planting confusion; kept the positive rule (*always start with `P_ext`; use `P_int` only if reversible*) and the interactive vacuum slider (`P_ext = 0 ⇒ w = 0`).
6. **Subject-specific check & screen utilization (Slides 7–8):**
   - *Fix:* Framed the MCQ explicitly in **Chemistry** (`ΔU = q + w ⇒ q = −w`), added a note contrasting Physics (`Q = +W`), enlarged the Exact vs Inexact comparison table, and expanded the 4 recap cards to fill almost the entire `1280×720` screen.

### Addition → v3 (9 Slides)
- Added **Slide 5 (Bonus · Extra Info):** Orange-highlighted **`T–S` diagram** showing the mirror picture for heat (`δq_rev = T dS`, reversible loop between `600 K` and `300 K`, `ΔS = 3 J/K` ⇒ `q_in = +1800 J`, `q_out = −900 J`, enclosed area `= +900 J`), plus a watch-out noting that overall equal endpoint temperatures (`ΔU = 0`) do *not* require individual intermediate steps to be isothermal.

### Recording-Prep Polish → v4
- Wrapped `(ΔS = 3 J/K)` with `white-space: nowrap` so `ΔS` and `=` never split across lines.
- Replaced slide-number wording (*"back to Slide 2's rectangle"*) with viewer-friendly phrasing (*"our earlier P–V rectangle"*).
- **Hid the bottom `#nav` bar** (`display: none`) so zero UI chrome appears in screen recordings (all keyboard/clicker shortcuts still work: `→`/`Space`/`PageDown`, `←`/`PageUp`, `F` fullscreen, `P` pen).

### Line-Break Audit → v5 (Final Recorded Deck)
- Audited all 9 slides visually in headless Edge and fixed the last two awkward wraps:
  - Slide 4: split `Heat in (+) / out (−)` and `Chem work: compression (+) / expansion (−).` onto clean separate lines (no orphaned `(−).`).
  - Slide 8: kept `non-zero.` together with `white-space: nowrap`.

### Companion Prompter Workflow (Two-Monitor Recording)
- **Lesson learned:** A click-through HTML teleprompter on Monitor 2 forces the educator to click in *two* windows while recording.
- **Working solution:** A **compact 2-column landscape PDF prompter (2 pages, minimal scroll)** with:
  - Bold shaded banner headers per slide (deep blue for core slides, amber for Bonus)
  - Verbatim spoken English for **every math symbol** (e.g. `closed loop integral of d U`, `small delta w`, `big delta U equals q plus w`) so zero mental translation is needed live.
- **Voice calibration lesson:** Rewrite scripts from actual transcripts of the educator's own videos rather than guessing tone; lead with a 10-second positive hook (*teach what's right*, not dwelling on errors).

---

## Hardware Bugs Found During Pre-Recording Test (Worth Upstreaming to `smooth-slides`)
1. **Tablet / S Pen strokes breaking off mid-line:**
   - *Cause:* `#ink` canvas was missing `touch-action: none`, so tablet browsers interpreted pen drags as scroll/pan gestures and fired `pointercancel`.
   - *Fix:*
     - Add `touch-action: none; user-select: none; -webkit-user-select: none;` to `#ink`.
     - Add `{ passive: false }` and `e.preventDefault()` on `pointerdown`, `pointermove`, `touchstart`, and `touchmove`.
     - Track `activeId = e.pointerId` so stray palm touches cannot cancel an active stylus stroke.
     - Clean up active state on `pointercancel` and `lostpointercapture`.
     - Use `e.getCoalescedEvents()` when available for smooth fast curves.
2. **Default pen colour:**
   - Added a single `DEFAULT_PEN_INDEX = 3` constant (butter yellow `#f2e7a0`) so pressing `P` lands directly on a high-contrast board colour without picking a swatch first.
