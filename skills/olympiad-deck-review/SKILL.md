---
name: olympiad-deck-review
description: Review and verify Olympiad or practice-test slide decks (.pptx), interactive HTML lessons and lecture screenshots. Use for checking answer keys, finding errors or contradictions across questions and solution slides, writing a Review and Fixes Log for the deck's creators, applying content fixes to a copy of the deck, writing verified solutions for teaching, or running a second blind review with Gemini (Antigravity) and merging it.
---

# Olympiad Deck Review

Workflow for reviewing practice-test decks and producing correction feedback or teaching material.
This skill is the short version. Everything else lives in this skill's own folder; read files from there as needed:

- `PLAYBOOK.md`: the full manual. Read it before the first review in a session.
- `GOTCHAS.md`: mistakes that bite everyone once. Read it before extracting or fixing.
- `templates/`: Review, Fixes Log, Verified Solutions, Review 2 brief.
- `tools/`: python-pptx and Google Slides helpers (see below).

## Start with the content

Apply [the shared content checks](content-checks.md) to every format. For HTML, use the rendered browser states and identify each finding by screen, reveal and control value. For screenshots, review only the visible evidence. Use the reporting templates below as needed. Skip PowerPoint extraction, patching and packaging for these formats. For mixed material compare corresponding states across both formats.

## Ask first

Ask which document is wanted, and the scope (whole deck or one section):

- **Review** (for the creator): what is wrong, with evidence
- **Fixes Log** (for the creator): what was changed, after fixing
- **Verified Solutions** (for a teacher): to teach from
- **Discussion scripts** (optional, for the board)

Never merge audiences into one file.

## Pipeline

```
1. EXTRACT   text, tables, images, italics, hidden slides, shape positions
2. RENDER    PDF, then images, for any slide whose content is a picture
3. SOLVE     every question from scratch, BEFORE reading the answer key
4. AUDIT     compare with the key; classify defects by severity
5. WRITE UP  the requested document(s)
6. REVIEW 2  a second model (Gemini in Antigravity, or similar) reviews blind; merge
7. FIX       edit a NEW copy of the deck; render-check every changed slide
```

Step 3 matters most. Reading the key first anchors you and you will rationalise its mistakes.

## Cardinal rules

1. Solve every question before looking at the key.
2. Derive answer keys from the **rendered slides**, never from a text export (option letters come out in layer order, not on-screen order).
3. Identify figures from the figure, never from the answer text. Zoom in.
4. Cross-check questions against each other for contradictions.
5. Recompute every number shown on solution slides, not just the boxed answer.
6. Re-derive the deck's structure from the file; do not assume it matches the last deck.
7. Check hidden slides. LibreOffice leaves them out of the PDF: `pdf_page = slide_number - hidden slides before it`.

## Severity

| Level | Meaning |
|---|---|
| Red: content error | Question wrong, ambiguous, or no correct option. Fix before the test |
| Orange: solution-slide error | Key right, working shown to students wrong. Fix before teaching |
| Yellow: cosmetic | Typos, layout, leftover scaffolding. Batch for next revision |

## Fix principles

- Minimum diff: one bad word means one word changed.
- Never fix a cheap question by leaking a higher-mark question's answer.
- Preserve working distractors and say what each tests.
- Only fix content errors. Call out every fix, including image fixes, with an honest "best effort" note where it applies.
- Never overwrite the original. Save versioned copies: `Deck (reviewed v1 - content fixes).pptx`.
- Keep the creator's animations. Add shapes *with* an existing click instead of creating new clicks.
- Do not rebuild picture-plus-black-mask reveal animations as text.
- Arrows and tick marks need an Arial run (other fonts may show empty boxes).

## Review 2: a second model, blind

Review 1 is this skill run by Claude. Review 2 is the same review by a model from another
company, usually Gemini in Antigravity (free for most people). Different vendors make different
mistakes, so the second pass catches what the first one rationalised. It also works the other
way round: if Review 1 was done in Antigravity, Claude does Review 2 from the same brief.

After writing the Review (step 5), tell the user in one line: "Review 1 done. Review 2 can run
now in Antigravity." Then build the share folder yourself:

```
<deck> - review2/
  AGENT.md          templates/review2-agent.md, blanks filled in
  MAP.md            Q number -> question slides, answer/solution slides
  slides/slide-NN.png   every slide by SLIDE number (render hidden slides too)
  deck.pdf, deck.pptx
  out/              empty; the second model writes here
```

Rules for the folder:

- Nothing from Review 1 goes in: no answers, no defects, no Review file. Blind or it is worthless.
- Name images by slide number, not PDF page, so both reviews cite the same slides. Unhide a copy
  of the deck before rendering, or re-number from the hidden-slide offset.
- Do not put it in a git repo or anywhere public: it holds the creator's deck.

User's steps (give them exactly these): open Antigravity, File > Open Folder, pick the
`review2` folder, type "Follow AGENT.md", wait for "done". No Antigravity? Upload `deck.pdf`
and paste `AGENT.md` into Gemini (web) and save its replies into `out/`.

**Merge** (when `out/` is filled):

1. Compare `out/answers.md` with your own keys, question by question.
2. Both agree with the deck key: done. Any disagreement: re-solve that question from the slide
   once more, from scratch, then decide with evidence. The file decides, not either model.
3. A defect only Review 2 found: confirm it from the slide before it enters the Review. Drop it
   if the slide does not show it, and say so.
4. Update the Review's **Method** line honestly: "Two independent reviews: Claude (Review 1) and
   Gemini via Antigravity (Review 2), each solving every question before reading the key.
   <a>/<Q> keys agreed; <k> disagreements resolved below." Count only questions Review 2
   actually answered. Do not credit a second reviewer for what it skipped.
5. Add a short "Review 2 disagreements" table: Q, Review 1, Review 2, deck key, resolution.

## Review write-up: five parts per defect, in order

1. Evidence table, slides quoted verbatim.
2. Consequence for a student (walk all options if "no correct option").
3. Recommended fix, smallest possible change, and what it does not touch.
4. An alternative considered and rejected (usually because it leaks another answer).
5. Cross-deck warning if the question appears in another file.

Tone: colleague, not adversary. Say what is wrong, show it, propose the fix. Leave out teaching scripts.

## Tools in this skill's folder

- `tools/pptx_fixer/`: `dump_deck.py` (extract), `pptx_fixer.py` (safe text replace, move, clone, animate, replace image), `example_fix.py`.
- `tools/gslides_builder/`: build Google Slides API requests, for small connector-based edits.
- `templates/`: Review, Fixes Log, Verified Solutions, `review2-agent.md` (brief for the second model).

## Checklist

```
[ ] Ask: which document(s)? scope? depth?
[ ] Dump text/tables/images; check hidden slides; note PDF page offset
[ ] Convert to PDF; compare page count with slide count; render image-only slides
[ ] Solve all questions from scratch, key unread
[ ] Compare with the key; classify red / orange / yellow
[ ] Cross-check questions; recompute arithmetic on solution slides
[ ] Write the Review (and Fixes Log after fixing)
[ ] Review 2: build the share folder, give the user the Antigravity steps, merge out/ when back
[ ] Fix a NEW copy; render-check every touched slide
```
