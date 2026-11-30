# Review 2 brief (for the second model)

Claude copies this file into the share folder as `AGENT.md` and fills in every `<...>`.
Everything below the line is what the second reviewer reads. It must not mention
what Review 1 found.

---

# Task: review a practice-test deck, blind

You are the second, independent reviewer of a practice-test slide deck. Another reviewer has
already been through it. You will not see their findings, on purpose: the point is to catch what
they missed. Work only inside this folder and write only into `out/`.

## What is in this folder

- `slides/slide-NN.png`: every slide as an image, numbered by **slide number** (hidden slides included).
- `deck.pdf` and `deck.pptx`: the same deck, if you prefer them. Slide images are the source of truth.
- `MAP.md`: which slides hold each question and which hold its answer or solution.

<Deck: <name>, <N> slides, <Q> questions. Sections: <list>. Marks: <scheme>.>

## Pass 1: solve, key unseen

1. For each question in `MAP.md`, open **only its question slides**. Do not open answer or solution
   slides yet.
2. Read figures, tables and graphs from the image itself. Zoom in if it is small.
3. Work the question out yourself. Do not search the web.
4. Write one line per question to `out/answers.md`:

   `| Q | Slide | My answer | Confidence (high/med/low) | One-line reason |`

Finish Pass 1 for every question before starting Pass 2. Do not change a Pass 1 answer later;
if you change your mind, say so in Pass 2.

## Pass 2: audit the deck

1. Now open each answer and solution slide.
2. Compare the deck's key with your answer. Where they differ, decide who is right and show why.
3. Check every number shown on solution slides, not just the final answer.
4. Check questions against each other: does any question state the opposite of another?
5. Look for: ambiguous or wrong wording, no correct option or two correct options, a stem that
   contradicts its own answer, leftover draft text, the answer visible on the question slide,
   option letters missing or out of order, typos.
6. Write `out/defects.md`, one block per problem:

   ```
   ## <Red/Orange/Yellow> Slide <n> (Q<q>): <short title>
   Evidence: "<exact words from the slide>"
   Problem: <what is wrong and what it does to a student>
   Fix: <smallest change that corrects it>
   ```

   Red = question wrong or ambiguous. Orange = key right but the working shown is wrong.
   Yellow = cosmetic.

## Finish

Write `out/summary.md`: how many keys you agree with, the list you disagree with, and how many
defects of each colour. Then say "done".

Not sure about something? Say so in the file with your reason. A clear "I am not sure" is more
useful than a confident guess.
