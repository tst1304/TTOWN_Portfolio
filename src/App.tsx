import { useEffect, useState } from "react";

type Project = {
  title: string;
  category: string;
  year: string;
  image: string;
  size: string;
  accent: string;
  description: string;
};

const projects: Project[] = [
  {
    title: "Kinetic Bloom",
    category: "Brand Film",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1617791160505-6f00504e3519?auto=format&fit=crop&w=1600&q=90",
    size: "md:col-span-2 md:row-span-2",
    accent: "#c7ff45",
    description:
      "A tactile launch film where fluid forms and unexpected color shifts bring a new identity to life.",
  },
  {
    title: "New Dimensions",
    category: "3D / CGI",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1618172193763-c511deb635ca?auto=format&fit=crop&w=1200&q=90",
    size: "",
    accent: "#ff594d",
    description:
      "A looping series of impossible objects, built as a study in rhythm, material, and playful scale.",
  },
  {
    title: "Pulse",
    category: "Title Sequence",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1691443297137-68818fe7bce9?auto=format&fit=crop&w=1200&q=90",
    size: "",
    accent: "#7c74ff",
    description:
      "An electric title sequence that translates sound into shape for a culture and technology series.",
  },
  {
    title: "Soft Systems",
    category: "Art Direction",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1636955779321-819753cd1741?auto=format&fit=crop&w=1400&q=90",
    size: "md:col-span-2",
    accent: "#ffb1d1",
    description:
      "A modular visual world of soft gradients and elastic typography for an emerging design platform.",
  },
  {
    title: "Afterlight",
    category: "Experiential",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1774279922073-763781fd0c23?auto=format&fit=crop&w=1200&q=90",
    size: "",
    accent: "#56e8ff",
    description:
      "An immersive light installation choreographed across a curved architectural space.",
  },
  {
    title: "Play / Form",
    category: "Motion Identity",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1710244182004-1c708b3f146d?auto=format&fit=crop&w=1200&q=90",
    size: "",
    accent: "#ffcc39",
    description:
      "A bold motion toolkit that turns a handful of geometric characters into an endlessly flexible cast.",
  },
];

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}

function PlayIcon({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {playing ? (
        <>
          <path d="M7 5h4v14H7z" />
          <path d="M14 5h4v14h-4z" />
        </>
      ) : (
        <path d="m8 5 11 7-11 7V5Z" />
      )}
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reelPlaying, setReelPlaying] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#11110f] text-[#f2f0e9]">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#11110f]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a
            href="#top"
            className="group flex items-center gap-3 text-[17px] font-bold tracking-[-0.03em]"
            aria-label="Sola studio home"
          >
            <span className="relative block size-4 rounded-full bg-[#c7ff45]">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#c7ff45] opacity-40" />
            </span>
            SOLA MOTION
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-semibold uppercase tracking-[0.12em] md:flex">
            <a className="nav-link" href="#work">
              Work
            </a>
            <a className="nav-link" href="#about">
              About
            </a>
            <a className="nav-link" href="#contact">
              Contact
            </a>
            <a
              className="rounded-full bg-[#f2f0e9] px-5 py-2.5 text-[#11110f] transition hover:bg-[#c7ff45]"
              href="mailto:hello@solamotion.com"
            >
              Start a project
            </a>
          </nav>

          <button
            className="flex size-11 items-center justify-center rounded-full border border-white/20 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span className="relative h-4 w-5">
              <span
                className={`absolute left-0 top-1 block h-px w-5 bg-white transition ${menuOpen ? "translate-y-1.5 rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-1 left-0 block h-px w-5 bg-white transition ${menuOpen ? "-translate-y-1.5 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#11110f] px-5 py-8 md:hidden">
            <div className="flex flex-col gap-5 text-3xl font-semibold tracking-tight">
              <a href="#work" onClick={closeMenu}>
                Work
              </a>
              <a href="#about" onClick={closeMenu}>
                About
              </a>
              <a href="#contact" onClick={closeMenu}>
                Contact
              </a>
            </div>
          </nav>
        )}
      </header>

      <section id="top" className="relative min-h-[920px] pt-[76px] md:min-h-[880px]">
        <div
          className={`reel-bg absolute inset-x-0 bottom-0 top-[76px] overflow-hidden ${reelPlaying ? "is-playing" : ""}`}
        >
          <img
            src="https://images.unsplash.com/photo-1660585266731-8cb1b1162d70?auto=format&fit=crop&w=2400&q=90"
            alt=""
            className="h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,15,.3)_0%,rgba(17,17,15,.02)_45%,rgba(17,17,15,.88)_100%)]" />
          <div className="orb orb-a" />
          <div className="orb orb-b" />
          <div className="absolute inset-0 opacity-[0.07] noise" />
        </div>

        <div className="relative mx-auto flex min-h-[844px] max-w-[1440px] flex-col justify-between px-5 py-10 md:px-10 md:py-14">
          <div className="flex items-start justify-between">
            <p className="max-w-[240px] text-sm leading-relaxed text-white/70">
              Independent motion designer &amp; director turning bright ideas into moving worlds.
            </p>
            <p className="hidden text-right text-xs font-semibold uppercase leading-relaxed tracking-[0.16em] text-white/60 sm:block">
              London / Everywhere
              <br />
              Available for select projects
            </p>
          </div>

          <div className="py-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#c7ff45]">
              Motion &nbsp;·&nbsp; 3D &nbsp;·&nbsp; Direction
            </p>
            <h1 className="max-w-[1100px] text-[clamp(4.2rem,11vw,10rem)] font-semibold leading-[0.78] tracking-[-0.075em]">
              Ideas in
              <br />
              <span className="pl-[0.45em] font-serif font-normal italic text-[#c7ff45]">
                motion.
              </span>
            </h1>
          </div>

          <div className="flex items-end justify-between border-t border-white/25 pt-5">
            <button
              className="group flex items-center gap-4 text-left"
              onClick={() => setReelPlaying((playing) => !playing)}
              aria-label={reelPlaying ? "Pause showreel" : "Play showreel"}
            >
              <span className="flex size-14 items-center justify-center rounded-full bg-[#c7ff45] text-[#11110f] transition duration-300 group-hover:scale-110 md:size-16">
                <span className="size-5">
                  <PlayIcon playing={reelPlaying} />
                </span>
              </span>
              <span>
                <span className="block text-sm font-bold uppercase tracking-[0.12em]">
                  {reelPlaying ? "Pause reel" : "Play showreel"}
                </span>
                <span className="mt-1 block text-xs text-white/60">01:24 min — sound on</span>
              </span>
            </button>
            <p className="hidden text-xs uppercase tracking-[0.14em] text-white/50 md:block">
              Scroll to explore &nbsp;↓
            </p>
          </div>
        </div>
      </section>

      <section id="work" className="bg-[#f2f0e9] px-5 py-24 text-[#11110f] md:px-10 md:py-36">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-14 flex items-end justify-between border-b border-black/20 pb-7 md:mb-20">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-black/50">
                01 / Selected work
              </p>
              <h2 className="text-[clamp(3.5rem,8vw,7.5rem)] font-semibold leading-[0.85] tracking-[-0.065em]">
                Recent <span className="font-serif font-normal italic">projects</span>
              </h2>
            </div>
            <p className="hidden max-w-[270px] text-sm leading-relaxed text-black/60 lg:block">
              A selection of moving images, brand worlds, and playful visual experiments.
            </p>
          </div>

          <div className="grid auto-rows-[330px] grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[300px]">
            {projects.map((project, index) => (
              <button
                key={project.title}
                className={`project-card group relative overflow-hidden text-left ${project.size}`}
                onClick={() => setSelectedProject(project)}
                aria-label={`View ${project.title} project`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} motion design project`}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-black/25 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  0{index + 1}
                </span>
                <span
                  className="absolute right-5 top-5 flex size-11 translate-y-2 items-center justify-center rounded-full opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  style={{ backgroundColor: project.accent }}
                >
                  <Arrow className="size-5 text-black" />
                </span>
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white md:p-7">
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-white/65">
                      {project.category}
                    </span>
                    <span className="mt-2 block text-2xl font-semibold tracking-[-0.035em] md:text-3xl">
                      {project.title}
                    </span>
                  </span>
                  <span className="text-xs text-white/60">{project.year}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative bg-[#7c74ff] px-5 py-24 text-[#11110f] md:px-10 md:py-36"
      >
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-[2px]">
              <img
                src="https://images.unsplash.com/photo-1739341451895-9ada58f6255d?auto=format&fit=crop&w=1400&q=90"
                alt="Sola, motion designer and creative director"
                className="h-full w-full object-cover object-center grayscale-[15%]"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 grid size-28 rotate-6 place-items-center rounded-full bg-[#c7ff45] text-center text-[10px] font-bold uppercase leading-relaxed tracking-[0.13em] md:-right-8 md:size-36">
              <span>
                Making things
                <br />
                move since
                <br />
                2016
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between pt-2">
            <div>
              <p className="mb-8 text-xs font-bold uppercase tracking-[0.18em] text-black/55">
                02 / About me
              </p>
              <h2 className="max-w-[740px] text-[clamp(3.3rem,6.5vw,7rem)] font-semibold leading-[0.86] tracking-[-0.065em]">
                Hi, I’m <span className="font-serif font-normal italic text-[#c7ff45]">Sola.</span>
              </h2>
              <p className="mt-9 max-w-[680px] text-xl leading-[1.45] tracking-[-0.02em] md:text-3xl">
                I create vivid motion systems, films, and visual identities for brands that want to
                move differently.
              </p>
              <p className="mt-7 max-w-[580px] text-base leading-relaxed text-black/65">
                With a background spanning design, animation, and art direction, I love shaping
                projects from the first sketch to the final frame. I collaborate with studios,
                agencies, and ambitious teams around the world.
              </p>
            </div>

            <div className="mt-14 grid gap-8 border-t border-black/25 pt-7 sm:grid-cols-2">
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-black/45">
                  Capabilities
                </p>
                <p className="text-sm leading-7">
                  Creative direction · Motion identity
                  <br />
                  2D &amp; 3D animation · Title design
                </p>
              </div>
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-black/45">
                  Selected clients
                </p>
                <p className="text-sm leading-7">
                  Nike · Spotify · Adobe
                  <br />
                  Netflix · Google · Squarespace
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#11110f] px-5 pb-9 pt-24 md:px-10 md:pt-36">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c7ff45]">
            03 / Get in touch
          </p>
          <div className="mt-8 flex flex-col items-start justify-between gap-10 border-b border-white/15 pb-20 lg:flex-row lg:items-end">
            <h2 className="max-w-[1000px] text-[clamp(3.6rem,8.7vw,8.5rem)] font-semibold leading-[0.84] tracking-[-0.07em]">
              Let’s make
              <br />
              something <span className="font-serif font-normal italic text-[#c7ff45]">move.</span>
            </h2>
            <a
              href="mailto:hello@solamotion.com"
              className="group flex shrink-0 items-center gap-4 rounded-full bg-[#f2f0e9] py-3 pl-6 pr-3 text-sm font-bold uppercase tracking-[0.1em] text-[#11110f] transition hover:bg-[#c7ff45]"
            >
              Say hello
              <span className="grid size-11 place-items-center rounded-full bg-[#11110f] text-white">
                <Arrow className="size-5 transition group-hover:rotate-45" />
              </span>
            </a>
          </div>
          <div className="flex flex-col gap-7 pt-8 text-xs uppercase tracking-[0.12em] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2025 Sola Motion Studio</p>
            <div className="flex gap-6">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
              <a
                href="https://www.behance.net"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Behance
              </a>
              <a
                href="https://vimeo.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Vimeo
              </a>
            </div>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="relative w-full max-w-4xl overflow-hidden bg-[#f2f0e9] text-[#11110f] shadow-2xl">
            <button
              className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-black text-xl text-white transition hover:rotate-90"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project"
            >
              ×
            </button>
            <div className="grid md:grid-cols-[1.2fr_0.8fr]">
              <img
                src={selectedProject.image}
                alt=""
                className="h-[320px] w-full object-cover md:h-[590px]"
              />
              <div className="flex flex-col justify-between p-7 md:p-10">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-black/50">
                    {selectedProject.category} / {selectedProject.year}
                  </p>
                  <h3
                    id="project-title"
                    className="mt-5 text-5xl font-semibold leading-[0.9] tracking-[-0.055em]"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-7 leading-relaxed text-black/65">
                    {selectedProject.description}
                  </p>
                </div>
                <p className="mt-10 border-t border-black/15 pt-5 text-xs font-bold uppercase tracking-[0.14em]">
                  Direction · Design · Animation
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
