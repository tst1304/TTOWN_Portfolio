export type Project = {
  order: number;
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  image: string;
  mask?: string;
  description: string;
  overview: string;
  challenge: string;
  result: string;
  services: string[];
  credits: string[];
};

export const projects: Project[] = [
  {
    order: 1,
    slug: "grey-area",
    title: "Grey Area",
    category: "Title Sequence",
    year: "2025",
    client: "Grey Area",
    image: "/assets/0e8f8.png",
    description: "A graphic title sequence balancing stark typography with expressive movement.",
    overview:
      "Grey Area turns a monochrome editorial system into a restless sequence of scale, rhythm, and interruption.",
    challenge:
      "The identity had to feel immediate and raw while retaining enough structure to support a complete title sequence.",
    result:
      "A flexible family of motion studies and title cards that feels bold, tactile, and unmistakably graphic.",
    services: ["Creative direction", "Title design", "2D animation", "Compositing"],
    credits: ["Design & direction — Tyler", "Production — T-Town Design"],
  },
  {
    order: 2,
    slug: "new-dimensions",
    title: "New Dimensions",
    category: "3D / CGI",
    year: "2025",
    client: "Self-initiated",
    image: "/assets/63d5d.svg",
    mask: "/assets/8bcbd.svg",
    description: "A looping study of impossible objects, material, and playful scale.",
    overview:
      "New Dimensions began as an experiment in reducing dimensional forms to their clearest silhouettes and movements.",
    challenge:
      "The imagery needed to feel physically convincing while remaining abstract and immediately readable.",
    result: "A compact series of loops with a distinct material language and graphic presence.",
    services: ["Concept", "3D design", "Look development", "Animation"],
    credits: ["Design & direction — Tyler", "Production — T-Town Design"],
  },
  {
    order: 3,
    slug: "end-of-the-world",
    title: "End Of The World",
    category: "Title Sequence",
    year: "2026",
    client: "Independent",
    image: "/assets/d75a5.png",
    description: "A surreal title sequence built from soft forms and vivid synthetic materials.",
    overview:
      "End Of The World uses organic 3D forms to build an uncanny visual world that shifts between calm and unease.",
    challenge:
      "Each frame needed to work as a singular image while maintaining momentum across the full sequence.",
    result: "A vibrant title system with a cohesive palette, pace, and sculptural visual language.",
    services: ["Art direction", "Title design", "3D animation", "Compositing"],
    credits: ["Design & direction — Tyler", "Production — T-Town Design"],
  },
  {
    order: 4,
    slug: "airplane-museum",
    title: "Airplane Museum",
    category: "Thesis Project",
    year: "2027",
    client: "Airplane Museum",
    image: "/assets/39f01.png",
    description: "An atmospheric identity and spatial motion study for an aviation collection.",
    overview:
      "Airplane Museum explores how archival material and contemporary motion can make a historic collection feel present.",
    challenge:
      "The system had to respect the institution while creating a compelling, contemporary visitor experience.",
    result:
      "A cinematic identity that connects environment, exhibition graphics, and moving image.",
    services: ["Creative direction", "Environment design", "Motion identity", "3D design"],
    credits: ["Design & direction — Tyler", "Production — T-Town Design"],
  },
  {
    order: 5,
    slug: "play-form",
    title: "Play / Form",
    category: "Motion Identity",
    year: "2023",
    client: "Play / Form",
    image: "/assets/7ffb1.png",
    description: "A bold motion toolkit built from a playful cast of geometric characters.",
    overview:
      "Play / Form turns basic shapes into curious characters that bump, stretch, and learn from one another.",
    challenge:
      "The system needed to remain simple to use while holding enough personality to support a broad identity.",
    result: "A compact cast, motion guide, and library of scenes with warmth and consistency.",
    services: ["Motion identity", "Character design", "Animation", "Guidelines"],
    credits: ["Design & direction — Tyler", "Production — T-Town Design"],
  },
  {
    order: 6,
    slug: "santa-fe-1910",
    title: "Santa Fe - 1910",
    category: "Environment Design",
    year: "2026",
    client: "Santa Fe",
    image: "/assets/f5dbc.png",
    description: "An environment-led visual study pairing architecture, history, and atmosphere.",
    overview:
      "Santa Fe - 1910 builds a quiet visual narrative from landscape, architecture, and archival references.",
    challenge:
      "The work had to communicate a specific sense of place without relying on conventional period styling.",
    result: "A restrained environment system with a cinematic, contemporary point of view.",
    services: ["Environment design", "Art direction", "3D design", "Animation"],
    credits: ["Design & direction — Tyler", "Production — T-Town Design"],
  },
];

export const processImages = {
  sketches: "/assets/0e8f8.png",
  storyboards: "/assets/d75a5.png",
  texture: "/assets/f5dbc.png",
};
