export type ProjectMedia = {
  src: string;
  alt: string;
  type?: "image" | "video";
  poster?: string;
  caption?: string;
  objectPosition?: string;
};

export type CaseStudyAssets = {
  hero: ProjectMedia;
  sketches: ProjectMedia;
  texture: ProjectMedia;
  storyboards: ProjectMedia;
  gallery: ProjectMedia[];
};

// Add files under public/assets/projects/<project-slug>/, then update only this manifest.
// Use type: "video" for MP4/WebM files and optionally provide a poster image.
export const caseStudyAssets: Record<string, CaseStudyAssets> = {
  "lyric-video": {
    hero: {
      src: "/assets/f8f0f.png",
      alt: "Featured frame from the Lyric Video project",
    },
    sketches: {
      src: "/assets/0e8f8.png",
      alt: "Lyric Video concept sketches",
    },
    texture: {
      src: "/assets/f8f0f.png",
      alt: "Lyric Video color and texture exploration",
    },
    storyboards: {
      src: "/assets/d75a5.png",
      alt: "Lyric Video storyboard sequence",
    },
    gallery: [],
  },
  "end-of-the-world": {
    hero: {
      src: "/assets/9ad02.png",
      alt: "Featured frame from End Of The World",
    },
    sketches: {
      src: "/assets/0e8f8.png",
      alt: "End Of The World form studies",
    },
    texture: {
      src: "/assets/9ad02.png",
      alt: "End Of The World material exploration",
    },
    storyboards: {
      src: "/assets/d75a5.png",
      alt: "End Of The World storyboard sequence",
    },
    gallery: [],
  },
  "airplane-museum": {
    hero: {
      src: "/assets/8ea8ef473f08fb19.png",
      alt: "Featured frame from the Airplane Museum project",
    },
    sketches: {
      src: "/assets/0e8f8.png",
      alt: "Airplane Museum concept sketches",
    },
    texture: {
      src: "/assets/8ea8ef473f08fb19.png",
      alt: "Airplane Museum environment study",
    },
    storyboards: {
      src: "/assets/d75a5.png",
      alt: "Airplane Museum storyboard sequence",
    },
    gallery: [],
  },
  "luxury-car": {
    hero: {
      src: "/assets/c4914fdb5bc1fb75.png",
      alt: "Featured frame from the Luxury Car project",
    },
    sketches: {
      src: "/assets/0e8f8.png",
      alt: "Luxury Car lighting sketches",
    },
    texture: {
      src: "/assets/c4914fdb5bc1fb75.png",
      alt: "Luxury Car lighting and material study",
    },
    storyboards: {
      src: "/assets/d75a5.png",
      alt: "Luxury Car storyboard sequence",
    },
    gallery: [],
  },
  "santa-fe-1910": {
    hero: {
      src: "/assets/ff02d88fed5f3d63.png",
      alt: "Featured frame from Santa Fe - 1910",
    },
    sketches: {
      src: "/assets/0e8f8.png",
      alt: "Santa Fe - 1910 environment sketches",
    },
    texture: {
      src: "/assets/ff02d88fed5f3d63.png",
      alt: "Santa Fe - 1910 environment study",
    },
    storyboards: {
      src: "/assets/d75a5.png",
      alt: "Santa Fe - 1910 storyboard sequence",
    },
    gallery: [],
  },
  "animated-logo": {
    hero: {
      src: "/assets/c6c77f7a9fba494d.png",
      alt: "Featured frame from the Animated Logo project",
    },
    sketches: {
      src: "/assets/0e8f8.png",
      alt: "Animated Logo shape studies",
    },
    texture: {
      src: "/assets/c6c77f7a9fba494d.png",
      alt: "Animated Logo color and depth exploration",
    },
    storyboards: {
      src: "/assets/d75a5.png",
      alt: "Animated Logo storyboard sequence",
    },
    gallery: [],
  },
};
