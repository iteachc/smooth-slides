# How we made the aromaticity video

One lesson, from slides to a finished 14-minute video. This is what really happened, mistakes included. You do not need to get it right the first time. You need a way to catch what is wrong.

**The short version:** AI builds the slides. The teacher clicks through and asks every silly question. The slides get fixed. The teacher records in one go. AI reviews the recording and repairs the slips.

## 1. Claude built the slides
The teacher gave the topic and the style: one picture per slide, one new thing per click, few words. Claude wrote the lesson and tested every click.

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
- **Press F for full screen, not F11.** With F11 the browser bar can drop down when your mouse goes near the top.
- **One slip does not need a new recording.** Re-record the sentence on the same microphone.
- **Do not fix everything.** Fix what is wrong. Leave what is only imperfect.
- **AI can check levels and frames, but listen to every join yourself.**

## Do it yourself
The steps are in [VIDEO-REPAIRS.md](VIDEO-REPAIRS.md). Give that file to your assistant with your recording.
