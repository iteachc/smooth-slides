# Example: Exact and Inexact Differentials

For teachers: this page is about how the lesson was made. Students only need the video.

A real lesson made with this workflow, from topic to published video. It is shown as it happened, slips included.

- **Video:** [Why We Write dU = δq + δw](https://youtu.be/lQahWL_TU5w) (16:42)
- **Slides, as recorded:** [open them in a browser](https://iteachc.github.io/smooth-slides/exact-inexact/). A laptop works best. Right arrow or Space moves forward, Left goes back, P opens the pen and F is full screen.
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
- The edited cut was reviewed again. One trim had left the vacuum graph on the wrong slider position, so that was patched before upload.
- The slides linked above are the recorded version. A few on-screen corrections, such as "can be nonzero" for a closed loop of q or w, appear only in the video.

## What we would do differently

Check the slides before recording, especially any point you are not sure about. The slides said that the closed loop of q or w is not zero. The teacher was not sure of that point but used what the assistant had written. The review after recording caught it: the loop *can* be nonzero, but it does not have to be. A caption fixed it this time. An independent check of the slides first would have been easier.

## Why it did not matter which bot was used

Claude and ChatGPT both reached their usage limits along the way, so the slides were built in Antigravity. That worked because the instructions, template and checks were already written down on GitHub. Any assistant that can read them can pick up the work.

## One person can do this, but get a second person

This is the extreme case: one teacher and three assistants, end to end. It shows what is possible. Normally, a second person should review what the first one makes.
