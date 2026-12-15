# Homepage hero video

The homepage sizzle reel is configured in `src/homeMedia.ts`.

## Fastest replacement

1. Replace `publicTTOWN_Portfolio/assets/Hero Sizzle Reel/portfolio-sizzlereel.mp4` with the new MP4.
2. Replace `publicTTOWN_Portfolio/assets/Hero Sizzle Reel/portfolio-sizzlereel-poster.jpg` with its first frame.

Keeping those filenames means no code changes are required. The duration label is read from the
video metadata automatically.

## Use different filenames

Add the video and poster under `publicTTOWN_Portfolio/assets/`, then update only the `src`, `poster`, and `type`
values in `src/homeMedia.ts`.
