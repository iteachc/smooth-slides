# Example: Exact and Inexact Differentials

For teachers: this page is about how the lesson was made. Students only need the video.

A real lesson made with this workflow, from topic to published video. It is shown as it happened, slips included.

- **Video:** [Why We Write dU = δq + δw](https://youtu.be/lQahWL_TU5w) (16:42)
- **Slides, as recorded:** [open them in a browser](https://iteachc.github.io/smooth-slides/exact-inexact/). A laptop works best. Right arrow or Space moves forward, Left goes back, P opens the pen and F is full screen. These are unchanged from the recording, so a few corrections, such as "can be nonzero" for a closed loop of q or w, appear only in the video.
- **How the slides were built:** [build log](build-log.md), five versions with the teacher's feedback on each

## Who did what

| Step | Who |
|---|---|
| 1. Build the HTML slides and revise them from feedback | Antigravity, directed by the teacher |
| 2. Teach and record | The teacher |
| 3. Edit the recording | ChatGPT |
| 4. Review the video | Claude |
| 5. Compare the feedback, decide and make the changes | The teacher, with ChatGPT |

## The check

It was a back and forth between a person and the bots, not one pass.

- The review of the recording found slips of the tongue, such as saying "negative 555" for heat when the slide showed +555 J. It also found a few places that needed a caption. These were fixed in post-production, with no re-recording.
- The edited cut was reviewed again. During the vacuum explanation the graph still showed 1 bar and -300 J, while the teacher was correctly saying that the work is zero. The slider had not been moved yet: adjusting it while explaining the physics was one action too many. The final edit shows the zero-pressure view alongside the explanation.
- The transcript alone could not show that. Someone had to look at the picture.

**A check you can reuse after every cut:** play from five seconds before the join to the end of the next explanation. Compare what is said, what the screen shows and what a learner would conclude.

## What we would do differently

- **Check the slides before recording, especially any point you are not sure about.** The slides said that the closed loop of q or w is not zero. The teacher was not sure of that point but used what the assistant had written. The review after recording caught it: the loop *can* be nonzero, but it does not have to be.
- **Walk through every reveal as a learner.** On Path 1 the slide jumps from -4(4 - 1) to -1200 J, and the unit conversion comes one reveal later. The video edit added the missing step: -4 bar × (4 - 1) L = -12 bar·L = -1200 J, since 1 bar·L = 100 J.
- **Do less while explaining.** Let the vacuum view appear with the normal slide advance, and keep the slider for exploring afterwards.

## What made switching assistants possible

Claude and ChatGPT both reached their usage limits along the way, so the slides were built in Antigravity. That worked because the instructions, template and checks were already written down on GitHub. Any assistant that can read them can pick up the work.

## One person can do this, but get a second person

This is the extreme case: one teacher and three assistants, end to end. It shows what is possible.

- **Normally:** a second person reviews what the first one makes.
- **Working alone:** have a different assistant review the slides before recording and the video after editing.

Either way, the teacher makes the final call.
