import { Link } from "@tanstack/react-router";
import { DESTINATIONS, NAV_LINKS, SITE, TAXI_ROUTES } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest text-ivory">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-20 pb-10">
        <div className="grid md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-4">
            <p className="eyebrow text-gold mb-4">24/7 Temple Taxi · Est. {SITE.established}</p>
            <h2 className="font-serif text-3xl md:text-4xl leading-[1.08] text-balance">
              Begin the journey when you are ready. We will hold the road for you.
            </h2>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SITE.whatsappHref()}
                target="_blank"
                rel="noreferrer"
                className="bg-gold text-ink px-5 py-3 text-sm font-medium rounded-sm hover:brightness-105 transition"
              >
                WhatsApp Us
              </a>
              <a
                href={SITE.phoneHref}
                className="border border-ivory/25 text-ivory px-5 py-3 text-sm font-medium rounded-sm hover:bg-ivory/10 transition"
              >
                {SITE.phone}
              </a>
            </div>
            <p className="mt-6 text-[13px] text-ivory/75 leading-relaxed">
              {SITE.address}
              <br />
              <a href={`mailto:${SITE.email}`} className="hover:text-gold">
                {SITE.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-ivory/50 mb-4">Popular Taxi Routes</p>
            <ul className="space-y-2.5 text-[14px]">
              {TAXI_ROUTES.map((r) => (
                <li key={r.slug}>
                  <Link
                    to="/taxi/$slug"
                    params={{ slug: r.slug }}
                    className="text-ivory/85 hover:text-gold transition-colors"
                  >
                    {r.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-ivory/50 mb-4">Sacred Temples</p>
            <ul className="space-y-2.5 text-[14px]">
              {DESTINATIONS.map((d) => (
                <li key={d.slug}>
                  <Link
                    to="/destinations/$slug"
                    params={{ slug: d.slug }}
                    className="text-ivory/85 hover:text-gold transition-colors"
                  >
                    {d.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow text-ivory/50 mb-4">Explore</p>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <Link to="/" className="text-ivory/85 hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-ivory/85 hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow text-ivory/50 mt-7 mb-2">Languages</p>
            <p className="text-xs text-ivory/70 leading-relaxed">
              {SITE.languages.join(" · ")}
            </p>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-ivory/15 flex flex-col md:flex-row justify-between gap-3 text-[11px] text-ivory/55">
          <p>
            © {new Date().getFullYear()} {SITE.name} (Founder: {SITE.founder}). All sacred journeys
            safeguarded.
          </p>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-gold/85">
            Dharmasthala · Kukke Subramanya · Gante Ganapathi · Coastal Karnataka
          </p>
        </div>
      </div>
    </footer>
  );
}
