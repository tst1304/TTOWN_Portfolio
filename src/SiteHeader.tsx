import { useState } from "react";

const asset = (name: string) => `TTOWN_Portfolio/assets/${name}`;

export default function SiteHeader({ home = false }: { home?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const href = (section: string) => `${home ? "" : "/"}#${section}`;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-white/30 bg-[#090909]/95 text-[#e5e2da]">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10">
        <a
          href={href("top")}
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
          <a className="nav-link" href={href("work")}>
            Work
          </a>
          <a className="nav-link" href={href("about")}>
            About
          </a>
          <a className="nav-link" href={href("contact")}>
            Contact
          </a>
          <a
            className="punk-button bg-[#e5e2da] px-5 py-2.5 font-mono text-[#090909] transition hover:bg-[#f02616] hover:text-white"
            href={href("work")}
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
                href={href(section)}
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
  );
}
