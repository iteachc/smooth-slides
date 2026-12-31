# Smooth Slides

Turn a screen grab, a topic or an existing PowerPoint into a lesson you can teach, check and record. Start with a browser lesson for live teaching, or keep an editable PowerPoint when your team needs it.

## [Try the interactive quadratics demo](https://iteachc.github.io/smooth-slides/)

Open it in a browser without downloading anything or signing in. A laptop or desktop works best. Use Next or the right arrow to reveal steps, drag the graph handles and move the slider. Press P to annotate and P again to return to the graph.

For offline teaching, [open the HTML source](skills/show-tell-teaching-page/template.html) and choose **Download raw file**.

## New: chemistry video slides

[![Slides from the aromaticity lesson](skills/chemistry-video-slides/example/preview.png)](https://iteachc.github.io/smooth-slides/aromaticity/)

Came here from our [YouTube video](https://youtu.be/sk1uY7RKlTU)? **[Open the aromaticity lesson](https://iteachc.github.io/smooth-slides/aromaticity/)**, read **[how to make your own](skills/chemistry-video-slides/README.md)**, or see **[how we made this one, mistakes included](skills/chemistry-video-slides/HOW-WE-MADE-THIS.md)**. One picture per slide, one new thing per click, and you do the talking.

## Try it with one lesson

Give your assistant a screen grab with student details removed, a few teaching notes or a PPTX. Choose a [workflow](#quick-start) and try one of these requests.

> Turn this screenshot into an offline HTML lesson. Keep my method. Ask for a prediction, show the diagram and reveal one step at a time. Give me separate recording cues.

> Convert this PowerPoint into interactive HTML. Preserve my examples, diagrams and answer order. Flag anything you cannot reproduce.

> Review this HTML lesson or PPT. Solve the questions independently, check every reveal and tell me what a student could misunderstand.

## What to try in the demo

On the common-root screen, ask whether “a common root” means exactly one. Let learners predict before revealing the conjugate. On the final screen move the slider from −2.3 to −2.2 to −2.1. Ask why the middle value is excluded. Reset before starting another recording.

Use Right or Space to advance, Left to go back and F for full screen. With the pen off, drag a point or focus it with Tab and use the arrow keys. With the pen on, choose colours with 1–6, erase with E, undo with Ctrl+Z and clear the current screen with C.

## Quick start

We have used **Codex** and **Claude Code** to create and review lessons, and **Gemini in Antigravity** for an independent review. The instructions also work as prompts for other assistants with the relevant file and browser tools. The plugin commands below are specific to Claude Code.

### Codex

Open a local copy of this repository in Codex. Put your source material in a separate private folder. Give Codex the source location and ask it to save the result outside the public repository. No plugin installation is required for this approach.

> Read `skills/show-tell-teaching-page/SKILL.md` and use its HTML template. Turn my slides into an offline teaching page. Apply `skills/olympiad-deck-review/content-checks.md`, test every reveal in a browser and give me a separate recording guide.

For a PowerPoint review, point Codex to `skills/olympiad-deck-review/SKILL.md`. To build a new PowerPoint, use `skills/deck-builder/SKILL.md`.

### Independent review in Antigravity

Give Gemini a separate folder with the questions and figures, withholding the answer key and first review. For HTML, export question-only frames before sending the complete lesson for interaction testing. [See the second review process](#a-second-review-with-gemini-review-2).

### Other assistants

Provide the relevant SKILL.md, its linked instructions and the template as files. Ask for a self-contained HTML lesson. If the assistant cannot run a browser, check the output locally using the shared checklist. Only share material you have permission to upload.

### Claude Code plugin

1. Install Claude Code and open it in a new, empty project folder.
2. Install the plugin (once per computer). In Claude Code, type:

   ```
   /plugin marketplace add iteachc/smooth-slides
   /plugin install smooth-slides@smooth-slides
   ```

   This brings in the whole workflow (playbook, gotchas, templates, tools) as four skills.
   Restart Claude Code if it asks.
3. Optional: copy `CLAUDE.md.template` into your folder as `CLAUDE.md` and fill in the blanks.
4. Install the tools Claude needs:
   - Python 3 and `pip install python-pptx pillow`
   - LibreOffice (to turn the deck into a PDF) and `pdftoppm` (from Poppler) to turn PDF pages into images
5. Put the downloaded `.pptx` in the folder and tell Claude:

   > Use the olympiad-deck-review skill on `my-deck.pptx`. I want a Review and a Fixes Log for the creators.

6. Read what Claude found. Then say which fixes you want applied. Claude writes a fix script
   (starting from the skill's `tools/pptx_fixer/example_fix.py`), saves a new file, and renders it for checking.

---

## From preparation to recording

1. Pick one learning goal. Start with a question the learner can attempt.
2. Show an example before stating the rule. Use a diagram, a slider or a reveal when it helps explain a change.
3. Apply [one content review](skills/olympiad-deck-review/content-checks.md) to both formats. Check reasoning as well as answers.
4. Rehearse with a clicker and pen. Record a short test, check the smallest text and reset before teaching.
5. Share the checked lesson and a practice task. Keep private source material and teaching notes separate.

## Four skills

- [chemistry-video-slides](skills/chemistry-video-slides/README.md) builds chemistry lessons to record a video over.
- [show-tell-teaching-page](skills/show-tell-teaching-page/SKILL.md) builds interactive HTML and supports lecture feedback and [PowerPoint conversion](skills/show-tell-teaching-page/conversion.md).
- [olympiad-deck-review](skills/olympiad-deck-review/SKILL.md) checks content and records corrections.
- [deck-builder](skills/deck-builder/SKILL.md) builds editable PowerPoint practice decks.

The following sections cover the original practice-test workflow in more detail.

## Who it is for

Content creators and teachers who:

- build practice-test decks (questions, answer keys, worked-solution slides), and
- want a second pair of eyes that solves every question from scratch, finds wrong keys,
  wrong working and unclear wording, and then fixes the deck.

The teaching principles and review prompts are plain text. Use an assistant that can read the relevant files. Editing and rendering PowerPoint requires local tools or equivalent support.

## The loop, end to end

```
1. DOWNLOAD   Get the deck as .pptx (Google Slides: File > Download > Microsoft PowerPoint)
      |
2. REVIEW     The assistant follows the skill's PLAYBOOK.md:
      |         - solves EVERY question first, before reading the answer key
      |         - reads figures from RENDERED slide images, never from the text export
      |         - checks hidden slides, layout, arithmetic on solution slides
      |
3. WRITE UP   Two short documents for the creators (templates/):
      |         - Review       what is wrong, with slide-by-slide evidence
      |         - Fixes Log    what was changed, slide by slide, so everyone can check it
      |
4. FIX        The assistant edits a COPY of the deck locally with python-pptx (tools/pptx_fixer)
      |         - original is never touched; each pass is saved as a new versioned file
      |
5. CHECK      The assistant renders the fixed copy to PDF with LibreOffice and looks at every
      |         slide it changed
      |
5b. REVIEW 2  Optional, recommended: a second model from another company (Gemini in the
      |         Antigravity app) reviews the same deck blind. The assistant prepares the folder and merges
      |         the results. See "A second review with Gemini" below.
      |
6. RE-UPLOAD  Upload the fixed .pptx to Google Drive (or send it on), and share the Fixes Log
```

Two rules sit above everything else:

1. **Solve before you read the key.** Reading the key first makes you rationalise its mistakes.
2. **Only fix content errors, and call out every fix.** Do not redesign slides. Every change,
   including image changes, is listed in the Fixes Log, with an honest "best effort" note
   where an image fix could not be checked perfectly.

---

## What is in this repo

| Path | What it is |
|---|---|
| `.claude-plugin/` | Makes this repo installable as a Claude Code plugin |
| `skills/olympiad-deck-review/SKILL.md` | Short guide to the content review workflow |
| `skills/olympiad-deck-review/PLAYBOOK.md` | The full operating manual: extraction, rendering, solving, auditing, write-ups |
| `skills/olympiad-deck-review/GOTCHAS.md` | Short list of mistakes that bite everyone once. Read this first |
| `skills/olympiad-deck-review/templates/` | Fill-in templates: Review, Fixes Log, Verified Solutions (each with a made-up example), and the Review 2 brief for a second model |
| `skills/olympiad-deck-review/tools/pptx_fixer/` | Safe python-pptx helpers: fix text split across runs, move or clone shapes, add click animations, swap images |
| `skills/olympiad-deck-review/tools/gslides_builder/` | Helpers that build Google Slides API requests, for the Google Slides connector route |
| `skills/deck-builder/` | The deck-builder skill (pilot): `SKILL.md`, `scripts/deckkit.py`, draft figures, a full example |
| `skills/chemistry-video-slides/` | Chemistry slides to talk over: teacher guide, tool, one full lesson, a starter lesson |
| `skills/README.md` | Installing without the plugin system (copy the folder by hand) |
| `CLAUDE.md.template` | Starter project instructions for Claude Code |

---

## Building a new deck (pilot)

Ask your assistant something like:

> Use the deck-builder skill: make a Grade 7 class deck on acids and bases, 3 sub-topics,
> in the style of `my-latest-deck.pptx`.

It follows the usual class flow for each sub-topic (hook question → theory → 2–3 more questions →
revision). It shows one thing per click, keeps each solution slide in the same layout as its
question, puts worked solutions in the speaker notes and checks every answer key before building.
See `skills/deck-builder/scripts/example_acids_bases.py` for a full 34-slide example.

> ⚠️ **This is a rudimentary pilot. It shows the build and review loop; it is not a finished-art pipeline.**
> Pictures are flagged as orange **ART NEEDED** boxes with a one-line brief, and the few figures the assistant
> draws carry a **DRAFT** tag. Better diagrams can be made by prompting a separate image or diagram
> bot with those briefs, or by your art team.

---

## A second review with Gemini (Review 2)

One model checking a deck will still miss things, because it tends to explain away its own mistakes.
A second model from a different company makes different mistakes. So the skill runs two reviews:

1. **Review 1** uses Codex or Claude Code. The first assistant builds a folder named
   `<deck> - review2` with the slide images, a map of which slides hold each question, and a brief
   (`AGENT.md`). Nothing from Review 1 is in it, so the second review stays blind.
2. **Review 2:** open [Antigravity](https://antigravity.google) app, File > Open Folder,
   pick that folder, type **Follow AGENT.md** and wait for "done". (No Antigravity? Upload `deck.pdf`
   to Gemini, paste `AGENT.md`, and save the replies in the folder's `out/`.)
3. Tell the first assistant "Review 2 is back". It compares the two, re-solves every question where they disagree,
   checks any extra defect against the slide itself, and updates the Review to say what each reviewer
   found.

It works the other way round too: if you already use Antigravity, run the review there first and
let Codex or Claude Code do Review 2 from the same brief (`skills/olympiad-deck-review/templates/review2-agent.md`).

---

## Two ways to apply fixes

**Route A: local .pptx (recommended).** Download, fix on your computer, re-upload. It is fast,
works on whole decks, keeps your animations, and never touches the original.

**Route B: Google Slides connector.** Claude can read and edit a Google Slides file directly
through a connector. Worth it for **small edits only** (a typo, a number, one text box).
It is slow for whole slides: every shape is a separate request, and big decks are
awkward to export. For anything bigger, use Route A. The skill's `tools/gslides_builder/` is for the
cases where you do need to build a new slide through the connector.

---

## Sharing and privacy

Decks and question banks are usually the creator's property. Keep your own decks out of any
public copy of this repo. The `.gitignore` already blocks `.pptx`, `.pdf`, images and exports.

## Licence

MIT. See `LICENSE`. Use it, change it, share it.
