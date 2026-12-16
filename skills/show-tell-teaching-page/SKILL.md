---
name: show-tell-teaching-page
description: Create and teach interactive offline HTML lessons from a topic, lecture screenshots, notes, or existing PowerPoint. Use for teaching presentations with format open, PPT to HTML conversion, click-by-click explanations, visual lecture feedback and screen recording preparation.
---

# Teach with an interactive page

Use HTML for new teaching presentations when the educator leaves the format open. Honour explicit format requests. For editable PowerPoint use deck-builder. For review alone use olympiad-deck-review. Read [the shared content checks](../olympiad-deck-review/content-checks.md) before releasing a lesson.

## Plan the lesson
- Identify the learner, prerequisite, one observable goal and what the learner should be able to explain at the end. Infer them from the material where possible. For a lesson without academic content, preserve the original message and adapt the visual sequence to the audience.
- For a new lesson, start with a concrete example. Invite a prediction, change one variable, explain the result and state the rule. Follow a worked example with a guided attempt and an independent check. Include a likely misconception and a hint in the teacher notes.
- For a lecture or screenshot, match each observation to its source frame. Preserve the question, method, sequence and teacher's language. Distinguish transcription uncertainty from a content error. Flag gaps instead of inventing missing steps. Give feedback only when requested.
- For PowerPoint, follow [the conversion guide](conversion.md). Keep the original and create a separate HTML file.

## Build from the working example

Open [template.html](template.html) locally. It is a complete quadratics lesson. Copy it to the output folder. Replace the title and slide sections. Keep the stage, scaling, step navigation and ink layer. Each section uses class `slide`. Remove unused graph initialisers together with their markup, including the two `trap1` calls and the parameter graph function referencing `g4`. Give each new widget unique IDs. Keep content editable and scripts, fonts and assets offline.

Choose an interaction only if it helps the learner answer a question. For chemistry, let a learner change a coefficient and compare atom counts. For physics, link a velocity graph to a moving point. For a text lesson, reveal supporting evidence after the prediction. Provide a labelled readout, a keyboard alternative for drags and an easy reset. Keep answers hidden until the intended reveal.

## How the page teaches
- **Show first, then tell.** The example and the picture come first; the rule (the teacher's own revision card)
  comes after. Interleave: each card line appears right after the step that shows it.
- **One line per click.** Group steps with `data-o="n"` (same n = appear together; the graph can share a step's n).
- **For original lessons, show intermediate steps.** Write the full working, for example `D = b² − 4ac = (2)² − 4(1)(3) = 4 − 12 = −8`, then the
  quadratic formula, then the roots. No vague words like "Pause".
- **Graph on the same screen** as the step that needs it (e.g. "D < 0: never touches the x-axis").
- Revision card on the right, in the teacher's words.

## Layout and look (template already does this)
- 1280x720 stage scaled to the window; left column 610px steps, right column `minmax(0, 1fr)` with the graph
  (`svg` width 100% + viewBox) and the card. Check the right edge keeps a 40px margin (the box once ran off screen).
- Dark board `#1b1d22`; pastel, colour-blind-safe inks: sky blue `#9ccff2`, peach `#f5c38e`, butter yellow `#f2e7a0`,
  lavender `#cdb9f2`, mint `#a8e6c1`, text `#ececec`. Never red or dark blue on dark. Blue + peach is the safest pair;
  add a dashed line or label so colour is never the only clue.
- **Maths in MathML** with `math { math-style: normal; }` so fractions are full size: the quadratic formula with 2a
  below, `−11/5` as a stacked fraction, intervals wrapped in `<mo>(</mo> ... <mo>)</mo>` so brackets stretch.
- MCQ options in a 2x2 grid (`.opts`).

## Interactive graphs
- Place changing function values in a dedicated readout below the plot, matching the marker colour. Keep labels clear of curves and handles. Test the full range, including points near the edges.
- Draggable parabola (`trap1('gX')` in the template): blue dot = vertex, lavender dot on the x-axis reads f(x) with
  its sign ("f(1) < 0: below the x-axis"); readout shows y = ..., D, roots (real, or p ± q i with √ form); Reset.
- Parameter graphs: a slider (e.g. `a`) redraws the curve, marks α and β, and reports f(k) and whether k lies
  between the roots. Snap drags to 0.25 so exact values are easy to hit.
- Sliders and buttons blur on pointerup so the presenter clicker keeps working.

## Controls the tutor uses
- Right arrow / Space / PageDown / clicker: next step; left arrow: back; F: full screen.
- Pen: pencil button at the top right opens the palette (6 pastel colours, Eraser, Clear, Undo); click it again to
  close (needed before dragging a graph). Keys also work: P, 1-6, E, C, Ctrl+Z. Ink is kept per slide.
- Include a short control guide with the lesson.

## Feedback write-up
- Read the docx with `zipfile` (word/document.xml + word/media/*); save screenshots as `screenshotN.png`, view them
  small. Tie every note to its screenshot in `feedback vN.md`; record the tutor's video links there.
- Check the content in each screenshot (answer keys, orders, formulas) and note accuracy points gently, as
  "a small accuracy point" (e.g. a statement true only with real coefficients).
- HTML: "What already works well" box first, then numbered points, each: screenshot, one short paragraph,
  "Try this instead" box. A4 print: `msedge --headless --no-pdf-header-footer --print-to-pdf=...`; check the
  pages at small size (avoid near-empty pages).


## Review, rehearse and hand over

Run the shared content checks. Open the saved file offline. Walk forwards and backwards at 1280×720 and a smaller window. Check equations, grouping, margins, contrast, reset, pen and clicker. Record issues by screen and reveal, correct a copy and retest.

For a screen recording, provide a separate cue sheet with the opening question, pauses, clicks, expected answers and closing check. Hide notifications and private tabs. Rehearse the hardest interaction, play back a short capture to check legibility and audio, then reset the lesson. Keep speaker prompts and solutions out of the learner's starting view. If requested, prepare a printable static summary for learners without a browser. Report tests performed and any remaining limitations. Never claim to have recorded or distributed a lesson without doing so.
