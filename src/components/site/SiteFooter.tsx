import { Link } from "@tanstack/react-router";
import { NAV_LINKS, SITE, DESTINATIONS } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest text-ivory">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-20 pb-10">
        <div className="grid md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="eyebrow text-gold mb-4">Plan a Yatra</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] text-balance">
              Begin the journey when you are ready. We will hold the road for you.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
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
                className="border border-ivory/20 text-ivory px-5 py-3 text-sm font-medium rounded-sm hover:bg-ivory/5 transition"
              >
                {SITE.phone}
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-ivory/40 mb-5">Navigate</p>
            <ul className="space-y-3 text-[15px]">
              <li><Link to="/" className="text-ivory/80 hover:text-gold">Home</Link></li>
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-ivory/80 hover:text-gold">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow text-ivory/40 mb-5">Sacred Circuit</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-[14px]">
              {DESTINATIONS.slice(0, 6).map((d) => (
                <li key={d.slug}>
                  <Link
                    to="/destinations/$slug"
                    params={{ slug: d.slug }}
                    className="text-ivory/80 hover:text-gold"
                  >
                    {d.name.replace(/^Sri\s|^Sri Kshetra\s|^Kollur\s|^Kateel\s/, "")}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="eyebrow text-ivory/40 mt-8 mb-3">Office</p>
            <p className="text-[13px] text-ivory/70 leading-relaxed">
              {SITE.address}<br />
              <a href={`mailto:${SITE.email}`} className="hover:text-gold">{SITE.email}</a>
            </p>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-ivory/10 flex flex-col md:flex-row justify-between gap-3 text-[11px] text-ivory/40">
          <p>© {new Date().getFullYear()} {SITE.name}. All sacred journeys safeguarded.</p>
          <p className="font-serif italic text-gold/70">Safe · Sacred · Seamless</p>
        </div>
      </div>
    </footer>
  );
}