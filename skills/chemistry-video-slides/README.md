# Chemistry video slides

Slides you can talk over. Each click shows one new thing, so you explain and the picture keeps up with you. No PowerPoint, no pen.

Made by iTeachChem for our YouTube lessons. Free for any teacher to use and change.

![Slides from the example lesson](example/preview.png)

## See one first (2 minutes)
**[Open the aromaticity lesson](https://iteachc.github.io/smooth-slides/aromaticity/)** on a laptop or desktop. Press the right arrow key to go forward, left arrow to go back, **F** for full screen, **P** (or the button at the bottom right) for a pen.

**[Watch the video we recorded with it](https://youtu.be/sk1uY7RKlTU)**.

To keep a copy that works without internet, open the [Smooth Slides page](https://github.com/iteachc/smooth-slides), click the green **Code** button, then **Download ZIP**. Unzip it. The lesson is in `skills/chemistry-video-slides/example`.

To make a video, press **F** for full screen and record your screen while you talk.

## See how we made it
**[The whole process, mistakes included](HOW-WE-MADE-THIS.md):** the questions that changed the slides, the slips in the recording and how we repaired them.

## Make your own lesson
You do not need to write code. An AI assistant that can work with files on your computer does it. We use Claude Code.

1. Install [Claude Code](https://claude.com/claude-code) (it needs a paid Claude plan), [Python](https://www.python.org/downloads/) and [Node.js](https://nodejs.org) version 22 or later.
2. In the folder you unzipped, open `skills/chemistry-video-slides` in Claude Code.
3. Paste this exactly as it is. There is nothing to fill in, it will ask you:

> Read SKILL.md. I am a teacher and I want to make a lesson. Before you build anything, ask me these questions, one at a time: What is the topic? Which class is it for? Which points do I want to teach, and in what order? Where do my students get stuck? Which textbook should the facts come from? When I have answered, show me the list of slides. Build them only after I say yes. Keep the visuals simple: one picture per slide, one new thing per click. Save the lesson in my-lessons, check every slide, and tell me any fact you are unsure of.

4. Open the finished `.html` file from `my-lessons` and click through it.
5. Say what you want changed, in your own words: "this label is confusing", "show the hydrogen being added", "remove this slide".

## Before you record
- **Check the chemistry yourself.** AI makes mistakes, and so do we.
- Click through the whole lesson once and explain each slide aloud. If you get stuck on a slide, your student will too, so get it changed.
- Remove whatever is interesting but beside the point.

Made a slip while recording? You do not have to start again: [VIDEO-REPAIRS.md](VIDEO-REPAIRS.md).

## Prefer to do it by hand?
Copy `my-lessons/start-here.lesson.js`, change the words, then run this inside `skills/chemistry-video-slides`:

```
python tool/build.py "my-lessons/start-here.lesson.js"
```

## Questions
Come and talk to us on [Discord](https://discord.gg/KgBnb3zx5R).

## Licence
MIT, like the rest of Smooth Slides: use it, change it and share it, also for paid classes.
