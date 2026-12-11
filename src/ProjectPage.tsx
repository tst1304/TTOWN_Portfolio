import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router";
import { caseStudyAssets, type ProjectMedia } from "./caseStudyAssets";
import { projects } from "./projectData";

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

function Media({
  media,
  className = "",
}: {
  media: ProjectMedia;
  className?: string;
}) {
  const style = media.objectPosition ? { objectPosition: media.objectPosition } : undefined;

  if (media.type === "video") {
    return (
      <video
        src={media.src}
        poster={media.poster}
        aria-label={media.alt}
        className={className}
        style={style}
        controls
        playsInline
        preload="metadata"
      />
    );
  }

  return <img src={media.src} alt={media.alt} className={className} style={style} />;
}

export default function ProjectPage() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const media = project ? caseStudyAssets[project.slug] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) return <Navigate to="/" replace />;

  const projectMedia = media ?? {
    hero: { src: project.image, alt: `Featured frame from ${project.title}` },
    sketches: { src: project.image, alt: `${project.title} concept sketches` },
    texture: { src: project.image, alt: `${project.title} texture exploration` },
    storyboards: { src: project.image, alt: `${project.title} storyboards` },
    gallery: [],
  };

  return (
    <main className="grit-shell min-h-screen overflow-hidden bg-[#090909] text-[#e5e2da]">
      <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-white/30 bg-[#090909]/95">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10">
          <Link
            to="/"
            className="group flex items-center gap-3 text-[17px] font-black uppercase tracking-[-0.04em]"
            aria-label="Sola Motion home"
          >
            <span className="relative block size-4 rotate-12 bg-[#f02616]" />
            SOLA MOTION
          </Link>
          <Link
            to="/#work"
            className="group flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white/70 transition hover:text-white"
          >
            <span className="text-[#f02616] transition group-hover:-translate-x-1">←</span>
            All work
          </Link>
        </div>
      </header>

      <section className="relative px-5 pb-12 pt-32 md:px-10 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 grid gap-10 border-b-2 border-white/30 pb-10 lg:grid-cols-[1fr_0.45fr] lg:items-end">
            <div>
              <p className="tape-label mb-6 inline-block bg-[#f02616] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white">
                Project {String(projectIndex + 1).padStart(2, "0")} / {project.year}
              </p>
              <h1 className="max-w-[1100px] text-[clamp(4rem,10vw,9.5rem)] font-semibold leading-[0.78] tracking-[-0.075em]">
                {project.title}
              </h1>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-white/65 lg:pb-2">
              {project.description}
            </p>
          </div>
          <div className="case-hero relative aspect-[4/5] overflow-hidden border-2 border-white/40 sm:aspect-[16/10] lg:aspect-[2/1]">
            <Media media={projectMedia.hero} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <span className="absolute bottom-5 left-5 bg-[#e5e2da] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-black">
              Featured image / 01
            </span>
          </div>
        </div>
      </section>

      <section className="paper-section bg-[#dedbd2] px-5 py-20 text-[#090909] md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[0.42fr_1fr] lg:gap-24">
          <aside>
            <p className="mb-7 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/45">
              Project details
            </p>
            <dl className="border-t-4 border-black text-sm">
              {[
                ["Client", project.client],
                ["Year", project.year],
                ["Discipline", project.category],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-2 border-b border-black/25 py-4">
                  <dt className="font-bold uppercase">{label}</dt>
                  <dd className="text-black/60">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9">
              <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/45">
                Services
              </p>
              <ul className="space-y-2 text-sm">
                {project.services.map((service) => (
                  <li key={service}>↳ {service}</li>
                ))}
              </ul>
            </div>
          </aside>
          <div>
            <p className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#f02616]">
              01 / Project overview
            </p>
            <h2 className="max-w-4xl text-[clamp(2.8rem,5.5vw,6rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
              Built to move, made to <span className="font-serif font-normal italic">stick.</span>
            </h2>
            <p className="mt-9 max-w-3xl text-xl leading-[1.5] tracking-[-0.02em] md:text-3xl">
              {project.overview}
            </p>
            <div className="mt-14 grid gap-10 border-t border-black/25 pt-8 md:grid-cols-2">
              <div>
                <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/45">
                  The challenge
                </p>
                <p className="leading-relaxed text-black/65">{project.challenge}</p>
              </div>
              <div>
                <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/45">
                  The result
                </p>
                <p className="leading-relaxed text-black/65">{project.result}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#090909] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex items-end justify-between border-b-2 border-white/30 pb-7">
            <div>
              <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#f02616]">
                02 / Process
              </p>
              <h2 className="text-[clamp(3rem,7vw,7rem)] leading-[0.86] tracking-[-0.065em]">
                From scribble
                <br />
                to <span className="font-serif font-normal italic text-[#f02616]">system.</span>
              </h2>
            </div>
            <p className="hidden max-w-xs text-sm leading-relaxed text-white/55 md:block">
              Early thinking, rough edges, and the frames that built the final motion language.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <figure className="lg:col-span-7">
              <div className="aspect-[4/3] overflow-hidden border-2 border-white/30 bg-white">
                <Media
                  media={projectMedia.sketches}
                  className="h-full w-full object-cover grayscale contrast-125"
                />
              </div>
              <figcaption className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-white/45">
                <span>Sketches / shape studies</span>
                <span>Round 01</span>
              </figcaption>
            </figure>
            <figure className="lg:col-span-5 lg:mt-28">
              <div className="aspect-[4/3] overflow-hidden border-2 border-white/30">
                <Media
                  media={projectMedia.texture}
                  className="h-full w-full object-cover grayscale contrast-150 transition duration-500 hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-white/45">
                <span>Texture / material tests</span>
                <span>Round 02</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="paper-section bg-[#c8c5bd] px-5 py-20 text-[#090909] md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-[0.4fr_1fr]">
            <div>
              <p className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#f02616]">
                03 / Storyboards
              </p>
              <h2 className="text-[clamp(3rem,5.5vw,6rem)] leading-[0.88] tracking-[-0.06em]">
                Rhythm
                <br />
                before polish.
              </h2>
              <p className="mt-7 max-w-sm leading-relaxed text-black/60">
                The sequence was blocked in monochrome first. Pacing, composition, and transitions
                had to work before color or material entered the frame.
              </p>
            </div>
            <div className="storyboard-sheet border-4 border-black bg-[#e5e2da] p-3 shadow-[10px_10px_0_#f02616] md:p-6">
              <Media
                media={projectMedia.storyboards}
                className="aspect-[16/10] w-full object-cover grayscale contrast-150"
              />
              <div className="mt-4 grid grid-cols-3 gap-3 font-mono text-[9px] uppercase tracking-[0.12em] text-black/50 md:grid-cols-6">
                {[
                  "01 / Open",
                  "02 / Shift",
                  "03 / Break",
                  "04 / Build",
                  "05 / Hold",
                  "06 / End",
                ].map((frame) => (
                  <span key={frame} className="border-t border-black pt-2">
                    {frame}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {projectMedia.gallery.length > 0 && (
        <section className="bg-[#090909] px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-[1440px]">
            <p className="mb-8 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#f02616]">
              Additional project media
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {projectMedia.gallery.map((item, index) => (
                <figure key={`${item.src}-${index}`}>
                  <div className="aspect-[16/10] overflow-hidden border-2 border-white/30 bg-black">
                    <Media media={item} className="h-full w-full object-cover" />
                  </div>
                  {item.caption && (
                    <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.15em] text-white/45">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[#f02616] px-5 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <p className="mb-6 font-mono text-xs font-bold uppercase tracking-[0.18em] text-black/55">
            Next project / {nextProject.category}
          </p>
          <Link
            to={`/work/${nextProject.slug}`}
            className="group flex items-end justify-between gap-6"
          >
            <h2 className="text-[clamp(3.8rem,10vw,10rem)] leading-[0.78] tracking-[-0.075em]">
              {nextProject.title}
            </h2>
            <span className="mb-2 grid size-16 shrink-0 place-items-center border-2 border-white bg-black transition group-hover:-rotate-6 group-hover:scale-110 md:size-24">
              <Arrow className="size-8 md:size-12" />
            </span>
          </Link>
          <div className="mt-16 flex flex-col gap-4 border-t border-black/30 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-black/60 sm:flex-row sm:justify-between">
            <p>© 2025 Sola Motion Studio</p>
            <p>{project.credits.join(" · ")}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
