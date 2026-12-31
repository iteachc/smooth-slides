---
name: chemistry-video-slides
description: Build HTML teaching slides that a teacher records a lesson over. One big picture per slide, one short takeaway per click, phone-size type. Use when a teacher asks for lesson slides, teaching slides or a video lesson on a chemistry topic.
---

# Video slides

The teacher talks; the slide shows.

## Rules
1. The picture teaches and the voice explains. Never put the spoken explanation on the slide.
2. One new thing per click, with at most one takeaway line under the picture (2 to 7 words). The next takeaway replaces the last.
3. Phone-size type. The stage is 1280 x 720: takeaways 46 px, labels 34 px or more.
4. Draw every bond, electron, arrow and count the voice will mention.
5. Plain words and question headings. If the teacher has to stop and think about what a slide means, a student will be lost: fix the slide.
6. Extra material goes on a "Good to know" slide (last argument of `slide` = true). One per lesson at most. Leave out anything that pulls away from the point.

## Flow of a lesson
A hook a beginner can look at and guess; three short goals; the idea in small steps, with the reason before the rule; two or three examples; one tempting wrong case; a "Your turn"; back to the opening question; a short summary. 9 to 19 slides, about 10 minutes.

## Chemistry checks
- Curved arrows start at an electron pair or bond and end at the atom that gets it. Half arrows only for single electrons.
- Every atom ends with a legal number of bonds. Charges and equations balance.
- If the caption talks about the ion, draw the ion.
- Test every "always", "never" and "only". Drop the claim or add its condition.
- "More stable" needs "than what?". On an energy diagram write what is added and what is released.
- Name every molecule the teacher will say aloud, the starting one above all. If only the product is labelled, the teacher reads out the product's name by mistake (this happened: cyclohexane said for cyclohexene).
- Tell the teacher which facts you are unsure of. They must check the chemistry before recording.

## Mistakes we already made
- Show how one picture becomes the next. No sudden steps: break the bond, move the atom, then show the product.
- Reactions the way students meet them: reactant, arrow, reagent and conditions over the arrow, product.
- A lone pair pushed into a bond needs a second arrow, or an atom ends up with too many bonds.
- When two groups leave, the pi bond forms in the same step.
- A true rule with its condition dropped is wrong: "alcohols boil higher than alkanes" needs "of similar mass".
- The right result with the wrong reason. If you are unsure of the reason, show only what happens.
- A caption stays until the next one replaces it. Give every step of a moving picture its own caption.
- Every click changes something. No empty last click.
- A comparison goes in a small table with one short reason each. Bring the rows in one at a time.
- If the lesson opens with a puzzle, return to it at the end and answer it.
- When the teacher corrects something, add it to this file as a short rule.

## Build
Paths below start from the folder that holds this file. If you installed it as a plugin, save lessons in the teacher's own folder instead of `my-lessons`.

1. Write `my-lessons/<name>.lesson.js`. Copy the shape of `my-lessons/start-here.lesson.js`; `example/` has a full lesson. It sets `TITLE` and `CH`, calls `slide(...)`, and ends with `mount()`.
2. `python tool/build.py "my-lessons/<name>.lesson.js"` writes one offline HTML file.
3. `node tool/check.mjs "my-lessons/<name>.html" shots` clicks through forward and back, and lists clipped (EDGE) or overlapping (HIT) text. A charge beside its atom is reported as HIT; that is fine.
4. `python tool/sheet.py shots` makes one contact sheet. Look at it, fix, rebuild.

Helpers in `tool/kit.js`: `cap`, `T`, `lab`, `G(click, drawing, leavesAt)`, `mol` (molecules), `poly` / `ring` / `dbl` (rings), `scene` / `flat` / `view` (p orbitals and the pi cloud), `arrow`, `curve` (electron arrows), `rx` (reaction arrow), `lp` (lone pair), `newman`, `sawhorse`, `sim` (moving pictures), `goals`, `summary`, `checks`.
Colours: `P` blue, `E` yellow (electrons), `HOT` orange (look here), `OK` green, `LAV` lavender, `INK` white.
