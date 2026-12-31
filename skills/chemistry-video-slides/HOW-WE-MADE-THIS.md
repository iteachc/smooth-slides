# How we made the aromaticity video

**[Watch the video](https://youtu.be/sk1uY7RKlTU)** (14 minutes)

One lesson, from slides to a finished 14-minute video. This is what really happened, mistakes included. You do not need to get it right the first time. You need a way to catch what is wrong.

**The short version:** AI drafts the slides. The teacher says what is wrong, and every correction becomes a rule. A second AI checks the chemistry. The teacher clicks through and asks every silly question. Then record in one go, and repair the slips.

## 1. How we built the slides

The slides took far more work than the recording. The first version was correct, and still not good to teach from. This is how it got better, with prompts you can copy.

### Start with what you already have
We gave Claude an old class deck to show how much text we like, the NCERT chapter for facts and numbers, and one topic. No long plan. We asked for one lesson first, not ten.

> Read SKILL.md. Build one lesson on **aromaticity** for Class 11. My old slides are in this folder: use them for the level and the order, do not copy them. Take facts and numbers from the textbook chapter I attached.

### React to it like a teacher
The first version had too many words. Every complaint became a rule:

| What we did not like | The rule it became |
|---|---|
| Too much text. Students either read or listen | The picture teaches, the voice explains. One short line under the picture |
| Everything appears at once | One new thing per click |
| Hard to read on a phone | Bigger letters, fewer words |
| I had to scribble on the slide to explain it | Every bond, electron and arrow is already drawn and comes in on a click |
| It starts with a definition | Start with something to guess: how long are the bonds in benzene? |
| It looks like a company presentation | Dark background, plain words, a question as the heading |
| The rule comes from nowhere | Show the thing, then name it. The reason comes before the rule |

> Too much text on slides 3 and 5. I will say that part. Keep only the picture and one line of up to 7 words, and show one thing per click.

### Save the rules, so you never repeat yourself
This is the step that saves the most time. We asked Claude to write every correction into one file, [SKILL.md](SKILL.md). The next lesson starts from those rules, not from zero.

> Add what I just told you to SKILL.md as a short rule, so you follow it in every lesson.

### Give the lesson a shape
Ours goes like this:
1. A question anyone can guess at
2. Three short goals
3. The idea, one small step at a time
4. The rule
5. Examples in the same layout, so that only the chemistry changes
6. One tempting wrong answer: 6 electrons, but the loop is broken
7. "Your turn"
8. Back to the first question, then a three-line summary

### Check it twice before you see it
- **Every click:** a small tool clicks through the lesson, forward and back, and lists text that overlaps or runs off the screen. This lesson has 19 slides and 85 clicks.
- **The chemistry:** a second AI that did not build the slides checks every number, structure and claim. Words like "always" and "never" get extra attention.

> You did not make these slides. Check every number, structure, arrow and claim against a textbook. Tell me what is wrong, what is unclear and what you could not confirm.

Then it is your turn, and that is the part no tool can do.

## 2. The teacher got confused, and that was the useful part
Before recording, the teacher clicked through and said whatever was unclear. If the teacher has to stop and think, a student will be lost.

![Slides before and after the teacher's questions](example/before-after.png)

| What the teacher said | What was wrong | What changed |
|---|---|---|
| "152 more stable? Isn't it 208?" | The slide never showed that hydrogen was being added | "+ H₂" and "+ 3 H₂" beside the arrows, simpler captions |
| "It looks like 'any no' belongs to Flat" | The arrows started under single words | One box around all three questions |
| "The loop is a little wonky" | Four loose strips | One smooth loop |
| "We're going away from the point" | A slide on why the rule is 4n + 2 | We removed the slide |

## 3. Recorded in one go
Screen recording, voice, a mouse and the slides' own pen. No script. The slides say what comes next.

## 4. A second AI reviewed the recording
Another assistant worked from a transcript and listed what to fix and, just as useful, what to leave alone. We did not do everything it said. We re-recorded one line, made two short cuts and left the small slips.

## 5. The repairs

| Slip | Repair |
|---|---|
| The teacher said cyclohex**ane** instead of cyclohex**ene** | Re-recorded one sentence and swapped in only the first few words, from pause to pause |
| Why it happened: the slide named the product but not the starting ring | Added the name to the slide, and to the video |
| "One empty p orbital has one electron" | Cut the word "empty" |
| A wrong phrase about the direction electrons move | Cut the phrase. The sentence works without it |
| On one slide, a double bond was drawn on top of a ring bond | Placed the corrected drawing over that part of the video |
| The browser bar dropped down twice and showed the file path | Held the previous frame for half a second. The voice carries on |
| Sound too quiet | Raised from -19.8 to -14 LUFS, a common level for YouTube |

The recording was done at about 10:20 in the evening. The finished video was ready soon after 11.

## What we would tell another teacher
- **Say it when you are confused.** The best fixes came from "I don't get this".
- **Put a name on every molecule you will say aloud.** You read what is on the screen.
- **One slip does not need a new recording.** Re-record the sentence on the same microphone.
- **Do not fix everything.** Fix what is wrong. Leave what is only imperfect.
- **AI can check levels and frames, but listen to every join yourself.**

## Do it yourself
The steps are in [VIDEO-REPAIRS.md](VIDEO-REPAIRS.md). Give that file to your assistant with your recording.
