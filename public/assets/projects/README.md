# Case-study assets

Create a folder matching the project slug and place your images or videos inside it:

```text
public/assets/projects/lyric-video/hero.jpg
public/assets/projects/lyric-video/process-01.jpg
public/assets/projects/lyric-video/showreel.mp4
```

Then update `src/caseStudyAssets.ts` with root-relative paths:

```ts
hero: {
  src: "/assets/projects/lyric-video/hero.jpg",
  alt: "Description of the image",
},
```

For video:

```ts
hero: {
  type: "video",
  src: "/assets/projects/lyric-video/showreel.mp4",
  poster: "/assets/projects/lyric-video/poster.jpg",
  alt: "Lyric Video showreel",
},
```

Add any number of extra images or videos to the project’s `gallery` array. Optional
`caption` and `objectPosition` values control the displayed label and crop.
