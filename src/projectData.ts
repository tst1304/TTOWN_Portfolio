export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  image: string;
  size: string;
  accent: string;
  description: string;
  overview: string;
  challenge: string;
  result: string;
  services: string[];
  credits: string[];
};

export const projects: Project[] = [
  {
    slug: "kinetic-bloom",
    title: "Kinetic Bloom",
    category: "Brand Film",
    year: "2025",
    client: "Flora Labs",
    image:
      "https://images.unsplash.com/photo-1617791160505-6f00504e3519?auto=format&fit=crop&w=2000&q=90",
    size: "md:col-span-2 md:row-span-2",
    accent: "#f02616",
    description:
      "A tactile launch film where fluid forms and unexpected color shifts bring a new identity to life.",
    overview:
      "Flora Labs asked us to introduce a living identity that could feel scientific without becoming sterile. We built a visual language around cellular growth, imperfect rhythm, and forms that seem to react to sound.",
    challenge:
      "The system needed to move between precise product storytelling and expressive campaign moments. Every element was designed to work as a single frame, a six-second loop, or a full cinematic sequence.",
    result:
      "A modular film and motion toolkit that gave the brand a distinct pulse across launch, social, events, and product.",
    services: ["Creative direction", "Motion identity", "3D design", "Animation"],
    credits: ["Direction — Sola Motion", "Sound — Field Unit", "Production — Flora Labs"],
  },
  {
    slug: "new-dimensions",
    title: "New Dimensions",
    category: "3D / CGI",
    year: "2025",
    client: "Self-initiated",
    image:
      "https://images.unsplash.com/photo-1618172193763-c511deb635ca?auto=format&fit=crop&w=1800&q=90",
    size: "",
    accent: "#f02616",
    description:
      "A looping series of impossible objects, built as a study in rhythm, material, and playful scale.",
    overview:
      "New Dimensions began as a daily experiment: one object, one material, and one strange physical rule. The strongest tests grew into a family of endlessly looping films.",
    challenge:
      "The work had to feel physically convincing and completely impossible at the same time. Lighting, texture, and camera movement were kept restrained so each surreal behavior could take the lead.",
    result:
      "A collection of twelve loops, three large-scale prints, and a flexible visual world made for screens of every size.",
    services: ["Concept", "3D design", "Look development", "Animation"],
    credits: ["Design & direction — Sola Motion", "Sound — Nami Audio"],
  },
  {
    slug: "pulse",
    title: "Pulse",
    category: "Title Sequence",
    year: "2024",
    client: "Current / Stream",
    image:
      "https://images.unsplash.com/photo-1691443297137-68818fe7bce9?auto=format&fit=crop&w=1800&q=90",
    size: "",
    accent: "#f02616",
    description:
      "An electric title sequence that translates sound into shape for a culture and technology series.",
    overview:
      "Pulse explores the tension between human instinct and machine logic. A custom library of audio-reactive marks becomes a restless graphic score that builds with each title.",
    challenge:
      "Every episode needed a recognizable opening with enough variation to remain surprising. We designed a generative framework that responds to each soundtrack while protecting the core identity.",
    result:
      "A sharp, adaptable title system that extends from the opening sequence into promos, bumpers, and live event graphics.",
    services: ["Art direction", "Title design", "2D animation", "Toolkit"],
    credits: ["Direction — Sola Motion", "Music — Current / Stream", "Type — Mode"],
  },
  {
    slug: "soft-systems",
    title: "Soft Systems",
    category: "Art Direction",
    year: "2024",
    client: "Common Form",
    image:
      "https://images.unsplash.com/photo-1636955779321-819753cd1741?auto=format&fit=crop&w=1900&q=90",
    size: "md:col-span-2",
    accent: "#f02616",
    description:
      "A modular visual world of soft gradients and elastic typography for an emerging design platform.",
    overview:
      "Common Form needed a launch world that could contain many creative voices without losing its own. We paired an understated grid with soft, elastic motion that stretches around the content.",
    challenge:
      "The identity had to support everything from editorial interviews to dense product demonstrations. A small set of rules creates hierarchy while allowing each story to feel distinct.",
    result:
      "A responsive motion language, campaign film, and creator toolkit that made the platform feel open, useful, and unmistakably alive.",
    services: ["Art direction", "Motion system", "Campaign film", "Templates"],
    credits: ["Direction — Sola Motion", "Design — Common Form Studio", "Sound — Elsewhere"],
  },
  {
    slug: "afterlight",
    title: "Afterlight",
    category: "Experiential",
    year: "2024",
    client: "Nightworks",
    image:
      "https://images.unsplash.com/photo-1774279922073-763781fd0c23?auto=format&fit=crop&w=1800&q=90",
    size: "",
    accent: "#f02616",
    description:
      "An immersive light installation choreographed across a curved architectural space.",
    overview:
      "Afterlight is a twenty-minute audiovisual cycle designed for a vast curved facade. Light behaves like a material—folding, tearing, and gathering across the building.",
    challenge:
      "The sequence needed to read from across the plaza and reward visitors standing directly beneath it. We composed simultaneous macro and micro rhythms for both viewing distances.",
    result:
      "An immersive public artwork that transformed the architecture nightly and drew more than 40,000 visitors during its first season.",
    services: ["Creative direction", "Spatial design", "Animation", "Show programming"],
    credits: ["Direction — Sola Motion", "Production — Nightworks", "Audio — Static Field"],
  },
  {
    slug: "play-form",
    title: "Play / Form",
    category: "Motion Identity",
    year: "2023",
    client: "Play / Form",
    image:
      "https://images.unsplash.com/photo-1710244182004-1c708b3f146d?auto=format&fit=crop&w=1800&q=90",
    size: "",
    accent: "#f02616",
    description:
      "A bold motion toolkit that turns a handful of geometric characters into an endlessly flexible cast.",
    overview:
      "Play / Form is a creative education platform built around making. Its identity turns basic shapes into curious characters that bump, stretch, and learn from one another.",
    challenge:
      "The system had to be simple enough for a global team to use and expressive enough to speak to children and adults. Personality comes from timing rather than complexity.",
    result:
      "A compact cast, motion behavior guide, and library of scenes that helped the platform launch with warmth and consistency.",
    services: ["Motion identity", "Character design", "Animation", "Guidelines"],
    credits: ["Direction — Sola Motion", "Brand design — Play / Form", "Sound — Tiny Studio"],
  },
];

export const processImages = {
  sketches:
    "https://images.unsplash.com/photo-1700605920874-f621a75c6c17?auto=format&fit=crop&w=1600&q=88",
  storyboards:
    "https://images.unsplash.com/photo-1627810872480-ed5d132a77a9?auto=format&fit=crop&w=1600&q=88",
  texture:
    "https://images.unsplash.com/photo-1630222927205-10ea74401fab?auto=format&fit=crop&w=1600&q=88",
};
