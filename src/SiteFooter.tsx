export default function SiteFooter() {
  return (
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
                src="TTOWN_Portfolio/assets/a3e18.svg"
                alt=""
                className="size-5 transition group-hover:rotate-45"
              />
            </span>
          </a>
        </div>
        <div className="flex flex-col gap-7 pt-8 text-xs uppercase tracking-[0.12em] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>2026 Tyler TOwnley Design</p>
          <div className="flex gap-6">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/in/tyler-townley-086bb1204/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#c8c5bd]"
            >
              LINKEDIN
            </a>
            <a
              href="https://vimeo.com/user215537854"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#c8c5bd]"
            >
              VIMEO
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
