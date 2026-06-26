# Where to put your animation

Export your After Effects animation and place the files here with
**these exact names** — the page is already wired to look for them:

```
public/video/coming-soon.mp4    ← required, your main video file
public/video/coming-soon.webm   ← optional, but recommended (smaller, faster)
public/video/poster.jpg         ← optional, a still frame shown before the video loads
```

## Export settings that will work well

- **Format**: H.264 MP4 (Media Encoder → Format: H.264, Preset: "Match
  Source - High bitrate" is a safe default)
- **Resolution**: 1920×1080 is plenty — the video is stretched/cropped
  to fill the screen at any size (`object-cover`), so higher resolutions
  just mean a bigger file with no visible benefit
- **Keep the file under ~15–20MB** if you can. This plays full-screen on
  every visit with no pause/loading screen, so a smaller file means a
  faster first paint. If your animation is long or detail-heavy, consider:
  - Trimming to a tight loop (10–20 seconds is typical for a background
    loop) rather than a long one-shot animation
  - Exporting at a slightly lower bitrate
  - Adding the `.webm` version too (export via Media Encoder with the
    VP9 preset, or convert the MP4 with a tool like HandBrake) — browsers
    that support it will load the smaller file automatically

## The poster image

`poster.jpg` is shown for the brief moment before the video has loaded
(and as a fallback on browsers that block autoplay). Export a single
frame from your animation — ideally one that looks good as a static
image — as a JPG around 1920×1080.

## If you don't have a video yet

The page works fine without any files here — it automatically falls
back to a solid black background, so you can deploy this right now and
drop the real video in whenever it's ready (then just redeploy).
