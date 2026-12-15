import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { greyAreaHeroMedia } from "./greyAreaMedia";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

const greyAsset = (name: string) => `public/assets/grey-area/${name}`;

//const greyAsset = (name: string) => `tst1304.github.ioTTOWN_Portfolio/assets/TTOWN_Portfolio/assets/grey-area/${name}`;
function PlayIcon({ playing }: { playing: boolean }) {
  return playing ? (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 5h4v14H7z" />
      <path d="M14 5h4v14h-4z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m8 5 11 7-11 7V5Z" />
    </svg>
  );
}

type StudySectionProps = {
  eyebrow: string;
  title: string;
  body: React.ReactNode;
  image: string;
  alt: string;
  titleClassName: string;
  frameTone: "dark" | "light-black" | "light-ink";
  dark?: boolean;
};

const frameToneClasses = {
  dark: "border-[#c8c5bd] bg-[#090909]",
  "light-black": "border-[#000000] bg-[#e5e2da]",
  "light-ink": "border-[#090909] bg-[#e5e2da]",
} as const;

function formatVideoDuration(duration: number | null) {
  if (duration === null || !Number.isFinite(duration) || duration <= 0) {
    return "Loading duration";
  }

  if (duration >= 60) {
    const minutes = Math.round((duration / 60) * 10) / 10;
    return `${minutes.toLocaleString(undefined, { maximumFractionDigits: 1 })} min`;
  }

  return `${Math.round(duration)} sec`;
}

function StudySection({
  eyebrow,
  title,
  body,
  image,
  alt,
  titleClassName,
  frameTone,
  dark = false,
}: StudySectionProps) {
  return (
    <section
      className={`case-paper px-5 py-20 md:px-10 md:py-28 ${dark ? "bg-[#090909] text-[#e5e2da]" : "bg-[#c8c5bd] text-[#090909]"}`}
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)] lg:gap-10">
        <div className="min-w-0">
          <p className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#f02616]">
            {eyebrow}
          </p>
          <h2
            className={`max-w-[332px] break-words leading-[0.92] tracking-[-4.224px] lg:leading-[61.952px] ${titleClassName}`}
          >
            {title}
          </h2>
          <div
            className={`mt-7 max-w-sm text-base leading-[1.625] ${dark ? "text-white/55" : "text-black/60"}`}
          >
            {body}
          </div>
        </div>
        <div
          className={`case-board overflow-hidden border-4 p-3 shadow-[10px_10px_0_#f02616] md:p-6 ${frameToneClasses[frameTone]}`}
        >
          <img src={image} alt={alt} className="aspect-[16/10] w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

export default function GreyAreaPage() {
  const [reelPlaying, setReelPlaying] = useState(false);
  const [reelDuration, setReelDuration] = useState<number | null>(null);
  const reelRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
      <SiteHeader />

      <section className="px-5 pb-20 pt-40 md:px-10 md:pt-40">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-10 border-b-2 border-white/30 pb-10 lg:grid-cols-[2fr_0.9fr] lg:items-end">
            <div>
              <p className="tape-label mb-6 inline-block bg-[#f02616] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white">
                Project 01 / 2025
              </p>
              <h1 className="max-w-[900px] text-[clamp(5rem,10vw,9rem)] leading-[0.78] tracking-[-0.075em]">
                Grey
                <br />
                Area
              </h1>
            </div>
            <p className="max-w-md text-lg leading-[1.625] text-white/65">
              This is a title sequence for the fictional TV show <em>Grey Area.</em> It’s an action
              packed spy thriller inspired by the likes of James Bond.
            </p>
          </div>
          <div
            className={`grey-reel relative mt-10 aspect-[4/3] overflow-hidden bg-[#080808] sm:aspect-[16/9] lg:aspect-[2/1] ${
              reelPlaying ? "is-playing cursor-pointer" : ""
            }`}
            onClick={reelPlaying ? toggleReel : undefined}
          >
            <video
              ref={reelRef}
              className="grey-reel-media h-full w-full object-cover"
              poster={greyAreaHeroMedia.poster}
              preload="metadata"
              playsInline
              onLoadedMetadata={(event) => setReelDuration(event.currentTarget.duration)}
              onPlay={() => setReelPlaying(true)}
              onPause={() => setReelPlaying(false)}
              onEnded={handleReelEnded}
              aria-hidden="true"
            >
              <source src={greyAreaHeroMedia.src} type={greyAreaHeroMedia.type} />
            </video>
            <div className="grey-reel-shade pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/35 to-transparent md:h-32" />
            <div className="grey-reel-overlay absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 md:p-7">
              <button
                className="group flex items-center gap-4 text-left"
                onClick={(event) => {
                  event.stopPropagation();
                  toggleReel();
                }}
                aria-label={reelPlaying ? "Pause Grey Area video" : "Play Grey Area video"}
              >
                <span className="flex size-14 rotate-3 items-center justify-center bg-[#f02616] text-white transition duration-300 group-hover:-rotate-3 group-hover:scale-110 md:size-16">
                  <span className="size-5">
                    <PlayIcon playing={reelPlaying} />
                  </span>
                </span>
                <span>
                  <span className="block text-sm font-bold uppercase tracking-[0.12em]">
                    {reelPlaying ? "Pause video" : "Play video"}
                  </span>
                  <span className="mt-1 block text-xs text-white/60">
                    {formatVideoDuration(reelDuration)} — sound on
                  </span>
                </span>
              </button>
              <span className="hidden bg-[#e5e2da] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-black sm:block">
                Featured video / 01
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="case-paper bg-[#dedbd2] px-5 py-20 text-[#090909] md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[0.42fr_1fr] lg:gap-24">
          <aside>
            <p className="mb-7 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/45">
              Project details
            </p>
            <dl className="border-t-4 border-black text-sm">
              {[
                ["Client", "Personal Project"],
                ["Year", "2025"],
                ["Discipline", "Title Sequence"],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-2 border-b border-black/25 py-4">
                  <dt className="font-bold uppercase">{label}</dt>
                  <dd className="text-black/60">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9">
              <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/45">
                Skills
              </p>
              <ul className="space-y-2 text-sm">
                {["Creative direction", "Motion identity", "3D design", "Animation"].map((skill) => (
                  <li key={skill}>↳ {skill}</li>
                ))}
              </ul>
            </div>
          </aside>
          <div>
            <p className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#f02616]">
              01 / Project overview
            </p>
            <h2 className="max-w-4xl text-[clamp(3.3rem,5.5vw,6rem)] leading-[0.9] tracking-[-0.06em]">
              High Stakes,
              <br />
              High <span className="font-serif font-normal italic">Tensions.</span>
            </h2>
            <p className="mt-9 max-w-3xl text-xl leading-[1.5] tracking-[-0.02em] md:text-3xl">
              This is a title sequence for the fictional TV show <em>Grey Area.</em> The show
              concept was made up by myself. It’s an action packed spy thriller inspired by the
              likes of James Bond. All the visual media in the show was made by me.
            </p>
            <div className="mt-14 grid gap-10 border-t border-black/25 pt-8 md:grid-cols-2">
              <div>
                <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/45">
                  Design Inquiry
                </p>
                <p className="leading-relaxed text-black/65">
                  The design question of this project was how can I create a short motion graphics
                  piece showing narrative while also fitting typography into the design.
                </p>
              </div>
              <div>
                <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/45">
                  Resolution
                </p>
                <p className="leading-relaxed text-black/65">
                  The project landed as a black and white hand drawn style animation. I included
                  noise in the piece to give it texture. The typography is meant to give a 60’s
                  typewriter feel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StudySection
        dark
        frameTone="light-black"
        eyebrow="02 / Background"
        title="Design inquiry"
        titleClassName="text-[clamp(3.2rem,5.5vw,4.4rem)]"
        body="The design question of this project was how can I create a short motion graphics piece showing narrative while also fitting typography into the design."
        image={greyAsset("378b63398f235ff7.png")}
        alt="Black and white city storyboard for the Grey Area title sequence"
      />
      <StudySection
        frameTone="dark"
        eyebrow="02 / Background"
        title="Main character"
        titleClassName="text-[clamp(2.8rem,4.1vw,3.275rem)]"
        body="The main character of the series is a nameless spy only going by the callsign A460. He is a man with an unsavory past that he would rather forget. I chose to depict him in the title sequence without his face to signify his mysterious identity."
        image={greyAsset("31423d10e8ce29e4.png")}
        alt="Faceless spy character study"
      />
      <StudySection
        dark
        frameTone="light-black"
        eyebrow="02 / Background"
        title="Setting"
        titleClassName="text-[clamp(3.2rem,5.5vw,4.4rem)]"
        body="The show takes place in a fictional universe mirroring our own 60’s cold war era. Two great nations engage in spycraft. High stakes action ensues without the knowledge of the public."
        image={greyAsset("378b63398f235ff7.png")}
        alt="Monochrome city setting exploration"
      />
      <StudySection
        frameTone="dark"
        eyebrow="03 / Design Choices"
        title="Stylistic choices"
        titleClassName="text-[clamp(2.9rem,4.8vw,3.8375rem)]"
        body={
          <>
            I decided to go with a black and white color palette to represent the two opposing
            forces as well as the inner conflict of the main character. In the show the line
            between good and evil is blurred, hence the title: <em>Gray Area.</em>
          </>
        }
        image={greyAsset("fa2ca2fdef68c0ce.png")}
        alt="Black and white curved shape study"
      />

      <section className="case-paper bg-[#c8c5bd] px-5 py-20 text-[#090909] md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)] lg:gap-10">
          <div className="min-w-0">
            <p className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#f02616]">
              03 / Design Choices
            </p>
            <h2 className="max-w-[332px] text-[clamp(3rem,4.25vw,3.4rem)] leading-[0.92] tracking-[-4.224px] lg:leading-[61.952px]">
              Reference
            </h2>
            <p className="mt-7 max-w-sm leading-[1.625] text-black/60">
              The direction of the visuals led to a gritty darker theme. The title sequence is
              centered around a James Bond style spy thriller.
            </p>
          </div>
          <div className="case-board overflow-hidden border-4 border-[#c8c5bd] bg-[#090909] p-3 shadow-[10px_10px_0_#f02616] md:p-6">
            <div className="grid aspect-[16/10] grid-cols-4 grid-rows-2 gap-2 bg-[#6e6e6e]">
              <img
                src={greyAsset("b49ecee30e34182b.png")}
                alt="Noir character reference"
                className="row-span-2 h-full w-full object-cover"
              />
              <img
                src={greyAsset("62ea75240480bde5.png")}
                alt="Graphic spy reference"
                className="col-span-2 h-full w-full object-cover"
              />
              <img
                src={greyAsset("97a45ca76241c03c.png")}
                alt="Graphic composition reference"
                className="h-full w-full object-cover"
              />
              <img
                src={greyAsset("53b32629315205e7.png")}
                alt="Action sequence reference"
                className="col-span-2 h-full w-full object-cover"
              />
              <img
                src={greyAsset("d227c162447e9966.png")}
                alt="James Bond reference"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <StudySection
        dark
        frameTone="light-ink"
        eyebrow="04 / Details"
        title="Shot Breakdown"
        titleClassName="text-[clamp(2.8rem,3.86vw,3.0875rem)]"
        body="I decided to start the animation with swirls coming off the screen to form a gun barrel. This introduces an homage to the famous 007 shot while making the transition my own."
        image={greyAsset("61b9a8cea8981b63.png")}
        alt="Animated gun barrel shot breakdown"
      />
      <StudySection
        dark
        frameTone="light-black"
        eyebrow="04 / Details"
        title="Shot Breakdown"
        titleClassName="text-[clamp(2.8rem,3.86vw,3.0875rem)]"
        body="For this shot I decided on an action pose for the main character. I left open space for typography. It then cuts to the gun that he is holding, where it fires and more type appears."
        image={greyAsset("280289f78f5e9c67.png")}
        alt="Animated main character shot breakdown"
      />
      <StudySection
        dark
        frameTone="light-ink"
        eyebrow="04 / Details"
        title="Shot Breakdown"
        titleClassName="text-[clamp(2.8rem,3.86vw,3.0875rem)]"
        body="This shot shows a military style jeep that the main character steals on one of his missions in order to escape. An explosion visually depicts the danger that he faces."
        image={greyAsset("694346b9138da9fb.png")}
        alt="Animated vehicle shot breakdown"
      />
      <StudySection
        dark
        frameTone="light-black"
        eyebrow="04 / Details"
        title="Shot Breakdown"
        titleClassName="text-[clamp(2.8rem,3.86vw,3.0875rem)]"
        body="This shot shows an abstracted depiction of the city where most of the show takes place. I used more camera movement here because it is where the music picks up."
        image={greyAsset("ac6466536f4cc2de.png")}
        alt="Animated city shot breakdown"
      />

      <section className="bg-[#f02616] px-5 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <p className="mb-6 font-mono text-xs font-bold uppercase tracking-[0.18em] text-black/55">
            Next project / Experimental
          </p>
          <Link to="/work/lyric-video" className="group flex items-end justify-between gap-6">
            <h2 className="text-[clamp(4rem,10vw,9rem)] leading-[0.78] tracking-[-0.075em]">
              Lyric
              <br />
              Video
            </h2>
            <span className="mb-2 grid size-16 shrink-0 place-items-center border-2 border-white bg-black transition group-hover:-rotate-6 group-hover:scale-110 md:size-24">
              <img src={greyAsset("0d87760a1f4acdf1.svg")} alt="" />
            </span>
          </Link>
          <div className="mt-16 flex flex-col gap-4 border-t border-black/30 pt-6 font-mono-regular text-[10px] uppercase tracking-[0.14em] text-black/60 sm:flex-row sm:justify-between">
            <p>Tyler Townley Design</p>
            <p>CoNtact — Email · Sound — Field Unit · Production — Flora Labs</p>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
