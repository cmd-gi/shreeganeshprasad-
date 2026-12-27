import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Menu, Phone, X, Moon, Sun } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import logoAsset from "@/assets/local/sgp-logo.svg";
import { useTheme } from "@/lib/theme";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/40 backdrop-blur-xl border-b border-ink/5"
          : "bg-ivory border-b border-ink/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group" aria-label={SITE.name}>
          <Mark />
          <div className="leading-none">
            <div className="font-serif text-xl md:text-2xl font-extrabold uppercase text-maroon tracking-[-0.01em]">
              {SITE.short}
            </div>
            <div className="eyebrow text-[9px] text-ink/55 mt-0.5 hidden sm:block">
              Tours &amp; Travels
            </div>
          </div>
        </Link>

        <SlidingNav />

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={SITE.phoneHref}
            aria-label={`Call ${SITE.phone}`}
            className="hidden md:inline-flex items-center justify-center size-9 rounded-full text-ink/80 hover:text-ink hover:bg-sand/60 transition-colors"
          >
            <Phone className="size-3.5" />
          </a>
          <Link
            to="/contact"
            className="hidden md:inline-flex bg-maroon text-ivory text-[13px] font-medium px-4 py-2.5 rounded-sm hover:bg-ink transition-colors whitespace-nowrap"
          >
            Plan Your Yatra
          </Link>
          <button
            onClick={() => setOpen((s) => !s)}
            aria-label="Menu"
            className="lg:hidden -mr-2 p-2 text-ink"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-ivory border-t border-ink/5 animate-fade-in">
          <div className="px-5 py-6 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 font-serif text-2xl text-ink border-b border-ink/5"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={SITE.phoneHref}
              className="mt-4 py-3 text-sm font-medium text-ink/70 flex items-center gap-2"
            >
              <Phone className="size-4" /> {SITE.phone}
            </a>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 bg-maroon text-ivory text-center py-3.5 rounded-sm font-medium text-sm"
            >
              Plan Your Yatra
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Mark() {
  return (
    <img
      src={logoAsset}
      alt="Shree Ganesh Prasad Tours & Travels"
      className="h-12 md:h-16 w-auto object-contain shrink-0 transition-transform group-hover:scale-105 [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.15))]"
    />
  );
}

type CursorPos = { left: number; width: number; opacity: number };

function SlidingNav() {
  const [position, setPosition] = useState<CursorPos>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  return (
    <ul
      onMouseLeave={() => setPosition((pv) => ({ ...pv, opacity: 0 }))}
      className="relative hidden lg:flex items-center"
    >
      {NAV_LINKS.map((l) => (
        <NavTab key={l.to} setPosition={setPosition} to={l.to}>
          {l.label}
        </NavTab>
      ))}
      <NavCursor position={position} />
    </ul>
  );
}

function NavTab({
  children,
  setPosition,
  to,
}: {
  children: React.ReactNode;
  setPosition: React.Dispatch<React.SetStateAction<CursorPos>>;
  to: (typeof NAV_LINKS)[number]["to"];
}) {
  const ref = useRef<HTMLLIElement | null>(null);
  return (
    <li
      ref={ref}
      onMouseEnter={() => {
        if (!ref.current) return;
        const { width } = ref.current.getBoundingClientRect();
        setPosition({
          width,
          opacity: 1,
          left: ref.current.offsetLeft,
        });
      }}
      className="relative z-10"
    >
      <Link
        to={to}
        className="block px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/80 hover:text-maroon transition-colors"
        activeProps={{ className: "text-maroon" }}
      >
        {children}
      </Link>
    </li>
  );
}

function NavCursor({ position }: { position: CursorPos }) {
  return (
    <motion.li
      animate={position}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      className="absolute z-0 h-9 rounded-full bg-sand/70 ring-1 ring-gold/30"
    />
  );
}

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="inline-flex items-center justify-center size-9 rounded-full text-ink/80 hover:text-ink hover:bg-sand/60 transition-colors"
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}