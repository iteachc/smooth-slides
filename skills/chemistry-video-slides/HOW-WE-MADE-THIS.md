# How we made the aromaticity video

**[Watch the video](https://youtu.be/sk1uY7RKlTU)** (14 minutes)

One lesson, from slides to a finished 14-minute video. This is what really happened, mistakes included. You do not need to get it right the first time. You need a way to catch what is wrong.

**The short version:** Claude drafts the slides. The teacher says what is wrong, and every correction becomes a rule. Codex checks the work. The teacher clicks through and asks every silly question. Then record in one go, and let Claude repair the slips.

**What we used**

| Tool | What it did |
|---|---|
| Claude Code | Built the slides and edited the video |
| Codex | Reviewed the slides and the recording |
| Free Gemini API | Turned the recording into text |
| GitHub | Kept every file and every rule in one place |

You can start with just one assistant. The prompts on this page work exactly as they are: copy, paste, and answer what your AI asks you. What matters is that whoever checks the work is not the one who made it.

## 1. How we built the slides

Once the slides are sorted, recording is really easy. While you make the slides, you are also deciding the storyboard.

### Give your inputs
We told Claude three things:
- **What to teach:** the key points, from NCERT or whatever you teach from.
- **The teaching flow:** what comes first, what comes next, and where students usually get stuck.
- **The kind of visuals:** simple ones, so that a lesson does not use up too many tokens. That matters when you make many. We have built about 80 lessons this way.

**Copy this to your AI.** There is nothing to fill in. It will ask you for your topic and your points.

> Read SKILL.md. I am a teacher and I want to make a lesson. Before you build anything, ask me these questions, one at a time: What is the topic? Which class is it for? Which points do I want to teach, and in what order? Where do my students get stuck? Which textbook should the facts come from? When I have answered, show me the list of slides. Build them only after I say yes. Keep the visuals simple: one picture per slide, one new thing per click.

### Plan big, get one right, then go fast
We made a long plan of topics first. Then we got one lesson right, this one. Then we asked for ten more in one go. We watched the first seven, and that feedback went into all the rest.

### React to it like a teacher
The first version was correct, and still not good to teach from. Every complaint became a rule:

| What we did not like | The rule it became |
|---|---|
| Too much text. Students either read or listen | The picture teaches, the voice explains. One short line under the picture |
| Everything appears at once | One new thing per click |
| Hard to read on a phone | Bigger letters, fewer words |
| I had to scribble on the slide to explain it | Every bond, electron and arrow is already drawn and comes in on a click |
| It starts with a definition | Start with something to guess: how long are the bonds in benzene? |
| It looks like a company presentation | Dark background, plain words, a question as the heading |
| "4n + 2" appears with no reason | Show the idea first, then give the formula |

**Copy this to your AI:**

> There is too much text on these slides. I will say that part myself. On every slide, keep only the picture and one short line, and show one new thing per click.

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

### Check it before you see it
- **Every click:** a small tool clicks through the lesson, forward and back, and lists text that overlaps or runs off the screen. This lesson has 19 slides and 85 clicks.
- **The chemistry:** a separate Claude chat, which had not built the slides, checked the facts first. Codex reviewed the slides after that.

**Copy this to the AI that checks:**

> Please check these slides, which another AI made. Is all the chemistry correct? Tell me what is wrong and what could confuse a student. Do not change anything, just give me a list.

## How two bots remember and work together

AI assistants are very good tools with very small memories. A new chat knows nothing about yesterday's chat. So the memory has to live outside the chat, in files.

**One shared place.** The slides, the rules and the notes are files in one folder, saved on GitHub. Every version is kept, so you can always go back. Keep it private while you work, and make public only what you want to share.

**Each bot has its own rules file.** Claude Code reads `CLAUDE.md` and Codex reads `AGENTS.md` at the start of a chat, so you do not explain yourself again. The rules for making slides are in one more file, [SKILL.md](SKILL.md). For example, we told Codex to check the chemistry thoroughly but to suggest as few edits as possible. That is written down, so its next review follows it too.

**They talk through files.** Claude and Codex never speak to each other directly. Claude builds. Codex reads the files and writes its review as another file. Claude reads the review and makes the fixes. The teacher decides when they disagree.

**Copy this to your AI, each time you correct it:**

> Add what I just told you to your rules file as one short rule, so you follow it every time.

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

## 4. Codex reviewed the recording
First, the free Gemini API turned the recording into text with times. It handles Indian accents very well. Free use has a limit, but it was enough for our 14 minutes. Two tips:
- Read the text once before you use it. Ours heard "delocalised" as "D-localized", and got a few other chemistry words wrong.
- On the free plan, Google may use what you upload to improve its products. Use it for your own lessons, not for recordings with students in them.

Then Codex listed what to fix and, just as useful, what to leave alone. We did not do everything it said. We re-recorded one line, made two short cuts and left the small slips.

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
