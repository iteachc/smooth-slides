# Repairing a screen recording

Instructions for an AI assistant that can run [ffmpeg](https://ffmpeg.org). Teachers: give the assistant this file, your recording and a list of what bothers you.

> Read VIDEO-REPAIRS.md. My recording is lesson.mkv. At 4:54 I said cyclohexane instead of cyclohexene, and the correct line is in fix.m4a. Tell me what you will do before you do it.

## Rules
1. Never change the original file. Save one clearly named final file.
2. Tell the teacher the plan first: what you will fix, what you will leave, what you need from them.
3. Do not clone or generate the teacher's voice. Ask for a new recording of the sentence, same microphone, three tries.
4. Cut only inside pauses. Find them, do not guess.
5. If a cut would clip words, hold the picture instead and keep the sound.
6. Look at the frames around every edit at full size. Scan the whole video for the same fault: it often happens twice.
7. You may not be able to hear. Give the teacher the exact times of every join to listen to.

## Find the pauses
```
ffmpeg -ss 290 -t 20 -i lesson.mkv -vn -af silencedetect=n=-38dB:d=0.12 -f null -
```
Times are counted from the `-ss` point. A spectrogram (`showspectrumpic`) shows where a word starts and ends.

## Hide a glitch, keep the voice
Save the last good frame, then lay it over the bad moment.
```
ffmpeg -ss 368.95 -i lesson.mkv -frames:v 1 hold.png
ffmpeg -i lesson.mkv -i hold.png -filter_complex "[1:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[h];[0:v][h]overlay=0:0:enable='between(t,369.05,369.65)'[v]" -map "[v]" -map 0:a -c:a copy -c:v libx264 -crf 18 out.mp4
```

## Correct a drawing
The slides are web pages, so take a screenshot of the corrected slide at the size of the recording (a 4K recording of a 1280 x 720 slide needs scale 3). Crop the part that changed and overlay it at the same position, for as long as that slide is on screen. Fade it in when the slide does.

## Swap a phrase
Silence the wrong words between two pauses and place the new recording there. Match its loudness to the sentence around it.
```
ffmpeg -i lesson.mkv -i fix.m4a -filter_complex "[0:a]volume=0:enable='between(t,294.78,296.86)'[a];[1:a]atrim=21.79:23.32,asetpts=PTS-STARTPTS,volume=1.5dB,afade=in:d=0.03,afade=out:st=1.45:d=0.08,adelay=294960:all=1[p];[a][p]amix=inputs=2:duration=first:normalize=0[o]" -map 0:v -map "[o]" -c:v copy -c:a aac -b:a 256k out.mp4
```

## Cut a phrase
Cut picture and sound at the same frame, with a very short fade on the sound at each side. Check that the picture does not jump.

## Set the loudness, last of all
Measure first, then apply. Aim for about -14 LUFS with peaks below -1 dB.
```
ffmpeg -i out.mp4 -vn -af "highpass=f=70,acompressor=threshold=-24dB:ratio=2:attack=15:release=250,loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json" -f null -
```
Put the measured numbers into a second `loudnorm` pass (`measured_I`, `measured_TP`, `measured_LRA`, `measured_thresh`, `offset`).

## Before you hand it over
- Picture and sound have the same length.
- No browser bar, file path, notification or private window in any frame.
- One final file, in the lesson's folder, with the times to listen to.
