import { useRef, useState } from "react";
import { Link } from "react-router";
import { projects } from "./projectData";

const asset = (name: string) => `/assets/${name}`;

function PlayIcon({ playing }: { playing: boolean }) {
  if (!playing) {
    return <img src={asset("f28c1.svg")} alt="" className="size-full" />;
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 5h4v14H7z" />
      <path d="M14 5h4v14h-4z" />
    </svg>
  );
}

const projectTiles = [
  { project: projects[0], placement: "md:col-span-2 md:row-span-2" },
  { project: projects[1], placement: "" },
  { project: projects[2], placement: "" },
  { project: projects[3], placement: "md:col-span-2" },
  { project: projects[4], placement: "" },
  { project: projects[5], placement: "" },
  { project: projects[3], placement: "md:col-span-2", repeated: true },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reelPlaying, setReelPlaying] = useState(false);
  const reelRef = useRef<HTMLVideoElement>(null);

  const toggleReel = () => {
    const reel = reelRef.current;
    if (!reel) return;

    if (reel.paused) {
      reel.muted = false;
      reel.volume = 1;
      void reel.play().catch(() => setReelPlaying(false));
    } else {
      reel.pause();
    }
  };

  const handleReelEnded = () => {
    const reel = reelRef.current;
    if (reel) {
      reel.currentTime = 0;
      reel.load();
    }
    setReelPlaying(false);
  };

  return (
    <main className="grit-shell min-h-screen overflow-hidden bg-[#090909] text-[#e5e2da]">
      <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-white/30 bg-[#090909]/95">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a
            href="#top"
            className="group flex items-center gap-3 text-[17px] font-black uppercase tracking-[-0.04em]"
            aria-label="T-Town Design home"
          >
            <span className="relative block size-4 rotate-12 overflow-hidden bg-[#f02616]">
              <img
                src={asset("2193b.png")}
                alt=""
                className="absolute inset-0 size-full object-cover"
              />
            </span>
            T-Town Design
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
              className="punk-button bg-[#e5e2da] px-5 py-2.5 font-mono text-[#090909] transition hover:bg-[#f02616] hover:text-white"
              href="#work"
            >
              Featured project
            </a>
          </nav>

          <button
            className="flex size-11 items-center justify-center border-2 border-white/40 md:hidden"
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
          <nav className="border-t-2 border-white/30 bg-[#090909] px-5 py-8 md:hidden">
            <div className="flex flex-col gap-5 text-3xl font-semibold tracking-tight">
              {["work", "about", "contact"].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  onClick={() => setMenuOpen(false)}
                  className="capitalize"
                >
                  {section}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <section
        id="top"
        className={`relative min-h-[920px] overflow-hidden pt-[76px] md:min-h-[880px] ${reelPlaying ? "cursor-pointer" : ""}`}
        onClick={reelPlaying ? toggleReel : undefined}
      >
        <div
          className={`reel-bg absolute inset-x-0 bottom-0 top-[76px] overflow-hidden ${reelPlaying ? "is-playing" : ""}`}
        >
          <video
            ref={reelRef}
            className="reel-media h-full w-full object-cover opacity-70"
            poster={asset("sola-showreel-poster.jpg")}
            preload="metadata"
            playsInline
            onPlay={() => setReelPlaying(true)}
            onPause={() => setReelPlaying(false)}
            onEnded={handleReelEnded}
            aria-hidden="true"
          >
            <source src={asset("sola-showreel.mp4")} type="video/mp4" />
          </video>
          <div className="reel-gradient pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,15,.3)_0%,rgba(17,17,15,.02)_45%,rgba(17,17,15,.88)_100%)]" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{ backgroundImage: `url(${asset("4e204.png")})` }}
          />
        </div>

        <div
          className={`hero-content relative mx-auto flex min-h-[844px] max-w-[1440px] flex-col justify-between px-5 py-10 md:px-10 md:py-14 ${reelPlaying ? "is-playing" : ""}`}
        >
          <div className="hero-fade flex items-start justify-between">
            <p className="max-w-[240px] text-sm leading-[1.625] text-white/70">
              Independent motion designer &amp; director turning bright ideas into moving worlds.
            </p>
            <p className="hidden text-right text-xs font-semibold uppercase leading-[1.625] tracking-[0.16em] text-white/60 sm:block">
              London / Everywhere
              <br />
              Available for select projects
            </p>
          </div>

          <div className="hero-fade py-12">
            <p className="tape-label mb-5 inline-block bg-[#f02616] px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Motion &nbsp;·&nbsp; 3D &nbsp;·&nbsp; Direction
            </p>
            <h1 className="sr-only">Tyler Connley</h1>
            <div className="hero-name relative max-w-[1100px]">
              <div className="hero-name-art absolute grid grid-cols-[39.53%_51.29%] items-center gap-[9.18%]">
                <img src={asset("bc233.svg")} alt="" className="w-full" />
                <img src={asset("c49d2.svg")} alt="" className="w-full" />
              </div>
            </div>
          </div>

          <div className="hero-controls flex items-end justify-between border-t border-white/25 pt-5">
            <button
              className="group flex items-center gap-4 text-left"
              onClick={(event) => {
                event.stopPropagation();
                toggleReel();
              }}
              aria-label={reelPlaying ? "Pause showreel" : "Play showreel"}
            >
              <span className="flex size-14 rotate-3 items-center justify-center bg-[#f02616] text-white transition duration-300 group-hover:-rotate-3 group-hover:scale-110 md:size-16">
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
              Scroll to explore ↓
            </p>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="paper-section bg-[#dedbd2] px-5 py-24 text-[#090909] md:px-10 md:py-36"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-14 flex items-end justify-between border-b-4 border-black pb-7 md:mb-20">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-black/50">
                01 / Selected work
              </p>
              <h2 className="text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.85] tracking-[-0.065em]">
                Work
              </h2>
            </div>
            <p className="hidden max-w-[270px] text-sm leading-relaxed text-black/60 lg:block">
              A selection of featured work including 2D motion graphics, as well as 3D motion
              graphics projects.
            </p>
          </div>

          <div className="grid auto-rows-[330px] grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[300px]">
            {projectTiles.map(({ project, placement, repeated }, index) => (
              <Link
                key={`${project.slug}-${index}`}
                to={`/work/${project.slug}`}
                className={`project-card group relative overflow-hidden border-2 border-black text-left ${placement}`}
                aria-label={`View ${project.title} project`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} motion design project`}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
                <span className="absolute left-5 top-5 -rotate-2 border border-black bg-[#f02616] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-[4px_4px_0_#090909]">
                  0{project.order}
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
                {repeated && <span className="sr-only">Featured again</span>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="paper-section relative border-t-[10px] border-[#f02616] bg-[#c8c5bd] px-5 py-24 text-[#090909] md:px-10 md:py-36"
      >
        <img
          src={asset("859ef.png")}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 w-[12%] opacity-30"
        />
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="relative">
            <div className="headshot-frame aspect-[4/5] overflow-hidden border-4 border-black">
              <img
                src={asset("13729.svg")}
                alt="Portrait placeholder for Tyler, motion designer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 grid size-28 -rotate-6 place-items-center border-2 border-black bg-[#f02616] text-center text-[10px] font-bold uppercase leading-relaxed tracking-[0.13em] text-white shadow-[8px_8px_0_#090909] md:-right-8 md:size-36">
              <span>
                Making things
                <br />
                move since
                <br />
                2001
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between pt-2">
            <div>
              <p className="mb-8 text-xs font-bold uppercase tracking-[0.18em] text-black/55">
                02 / About me
              </p>
              <h2 className="max-w-[740px] text-[clamp(3.3rem,6.5vw,7rem)] leading-[0.86] tracking-[-0.065em]">
                Hi, I’m <span className="font-serif normal-case text-[#f02616]">Tyler.</span>
              </h2>
              <p className="mt-9 max-w-[680px] text-xl leading-[1.45] tracking-[-0.02em] md:text-3xl">
                “<em>Design that puts imagination into practice</em>” - I strive to have my work
                fully display my imagination.
              </p>
              <p className="mt-7 max-w-[580px] text-base leading-relaxed text-black/65">
                I’m a designer that focuses on motion graphics and 3D design. In my work I value
                creativity and having fun the most. With every project I strive to make it
                entertaining and thought provoking.
              </p>
            </div>

            <div className="mt-14 grid gap-8 border-t border-black/25 pt-7 sm:grid-cols-2">
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-black/45">
                  Skills
                </p>
                <p className="text-sm leading-7">
                  Creative direction · Motion identity
                  <br />
                  2D &amp; 3D animation · Title design
                </p>
              </div>
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-black/45">
                  Software
                </p>
                <p className="text-sm leading-7">
                  Cinema 4D · Blender · Adobe Creative Suite
                  <br />
                  Unreal Engine 5 · Touch Designer · Z-Brush
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#090909] px-5 pb-9 pt-24 md:px-10 md:pt-36">
        <div className="mx-auto max-w-[1440px]">
          <p className="tape-label inline-block bg-[#f02616] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white">
            03 / Get in touch
          </p>
          <div className="mt-8 flex flex-col items-start justify-between gap-10 border-b border-white/15 pb-20 lg:flex-row lg:items-end">
            <h2 className="max-w-[1000px] text-[clamp(3.6rem,8.7vw,8.5rem)] leading-[0.84] tracking-[-0.07em]">
              Let’s make
              <br />
              something <span className="font-serif normal-case text-[#f02616]">move.</span>
            </h2>
            <a
              href="mailto:hello@solamotion.com"
              className="punk-button group flex shrink-0 items-center gap-4 bg-[#e5e2da] py-3 pl-6 pr-3 text-sm font-bold uppercase tracking-[0.1em] text-[#090909] transition hover:bg-[#f02616] hover:text-white"
            >
              Say hello
              <span className="grid size-11 place-items-center bg-[#090909] text-white">
                <img
                  src={asset("a3e18.svg")}
                  alt=""
                  className="size-5 transition group-hover:rotate-45"
                />
              </span>
            </a>
          </div>
          <div className="flex flex-col gap-7 pt-8 text-xs uppercase tracking-[0.12em] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2025 Sola Motion Studio</p>
            <div className="flex gap-6">
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href="https://www.behance.net" target="_blank" rel="noreferrer">
                Behance
              </a>
              <a href="https://vimeo.com" target="_blank" rel="noreferrer">
                Vimeo
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
