export type Project = {
  order: number;
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  image: string;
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
    slug: "kinetic-bloom",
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
    slug: "lyric-video",
    title: "Lyric Video",
    category: "Experimental",
    year: "2025",
    client: "Self-initiated",
    image: "/assets/f8f0f.png",
    description: "An experimental lyric video driven by kinetic type, color, and sound.",
    overview:
      "Lyric Video turns a vocal performance into a vivid sequence of oversized typography, pulsing light, and shifting texture.",
    challenge:
      "Every lyric needed to remain legible while moving with the energy and emotional peaks of the track.",
    result:
      "A bold, performance-led film where type behaves like image and every transition responds to the music.",
    services: ["Concept", "Art direction", "Type animation", "Compositing"],
    credits: ["Design & direction — Tyler", "Production — T-Town Design"],
  },
  {
    order: 3,
    slug: "end-of-the-world",
    title: "End Of The World",
    category: "Title Sequence",
    year: "2026",
    client: "Independent",
    image: "/assets/9ad02.png",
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
    image: "/assets/8ea8ef473f08fb19.png",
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
    slug: "luxury-car",
    title: "Luxury Car",
    category: "Commercial",
    year: "2026",
    client: "Luxury Car",
    image: "/assets/c4914fdb5bc1fb75.png",
    description: "A cinematic automotive film shaped by controlled light, shadow, and motion.",
    overview:
      "Luxury Car uses precise lighting and restrained camera movement to reveal an automotive form with confidence and atmosphere.",
    challenge:
      "The film needed to communicate detail and performance while keeping the vehicle’s full silhouette deliberately withheld.",
    result:
      "A polished commercial sequence that balances premium product detail with a dark, cinematic visual language.",
    services: ["Art direction", "3D animation", "Lighting", "Compositing"],
    credits: ["Design & direction — Tyler", "Production — T-Town Design"],
  },
  {
    order: 6,
    slug: "santa-fe-1910",
    title: "Santa Fe - 1910",
    category: "Environment Design",
    year: "2026",
    client: "Santa Fe",
    image: "/assets/ff02d88fed5f3d63.png",
    description: "An environment-led visual study pairing architecture, history, and atmosphere.",
    overview:
      "Santa Fe - 1910 builds a quiet visual narrative from landscape, architecture, and archival references.",
    challenge:
      "The work had to communicate a specific sense of place without relying on conventional period styling.",
    result: "A restrained environment system with a cinematic, contemporary point of view.",
    services: ["Environment design", "Art direction", "3D design", "Animation"],
    credits: ["Design & direction — Tyler", "Production — T-Town Design"],
  },
  {
    order: 7,
    slug: "animated-logo",
    title: "Animated Logo",
    category: "3d Animation",
    year: "2025",
    client: "Independent",
    image: "/assets/c6c77f7a9fba494d.png",
    description: "A graphic logo animation built from spiraling rhythm, contrast, and depth.",
    overview:
      "Animated Logo turns a compact identity mark into an energetic 3D sequence of repeated forms and sweeping motion.",
    challenge:
      "The animation needed to feel dimensional and fast without losing the clarity of the original graphic mark.",
    result:
      "A vivid identity sting with a precise visual rhythm and a bold red, black, and white finish.",
    services: ["Art direction", "3D animation", "Motion design", "Compositing"],
    credits: ["Design & animation — Tyler", "Production — T-Town Design"],
  },
];

export const processImages = {
  sketches: "/assets/0e8f8.png",
  storyboards: "/assets/d75a5.png",
  texture: "/assets/f5dbc.png",
};
