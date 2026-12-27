import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Calendar, Car, Clock, MapPin, MessageCircle } from "lucide-react";
import { DESTINATIONS, SITE, SITE_URL, type Destination } from "@/data/site";

export const Route = createFileRoute("/destinations_/$slug")({
  loader: ({ params }): { dest: Destination } => {
    const dest = DESTINATIONS.find((d) => d.slug === params.slug);
    if (!dest) throw notFound();
    return { dest };
  },
  head: ({ loaderData }) => {
    const d = loaderData?.dest;
    if (!d) return { meta: [{ title: `Destination — ${SITE.name}` }] };
    const canonicalUrl = `${SITE_URL}/destinations/${d.slug}`;
    const seoTitle = `${d.name} Taxi & Yatra Guide — ${SITE.name}`;
    const seoDesc = `Book a private AC taxi to ${d.name} (${d.alsoKnownAs ?? d.deity}) from Dharmasthala, Kukke Subramanya, or Kokkada. Timings: ${d.timings}. Call ${SITE.phone}.`;
    return {
      meta: [
        { title: seoTitle },
        { name: "description", content: seoDesc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:title", content: seoTitle },
        { property: "og:description", content: seoDesc },
        { property: "og:image", content: d.image },
        { name: "twitter:title", content: seoTitle },
        { name: "twitter:description", content: seoDesc },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Destinations",
                    item: `${SITE_URL}/destinations`,
                  },
                  { "@type": "ListItem", position: 3, name: d.name, item: canonicalUrl },
                ],
              },
              {
                "@type": "TouristAttraction",
                "@id": `${canonicalUrl}/#attraction`,
                name: d.name,
                alternateName: d.alsoKnownAs,
                description: d.story[0] ?? d.excerpt,
                url: canonicalUrl,
                image: d.image,
                address: {
                  "@type": "PostalAddress",
                  addressRegion: d.region,
                  addressCountry: "IN",
                },
                touristType: ["Pilgrim", "Family", "Religious traveller"],
                isAccessibleForFree: true,
                publicAccess: true,
              },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="pt-40 pb-32 text-center px-5">
      <h1 className="font-serif text-4xl text-ink">Destination not found</h1>
      <Link to="/destinations" className="mt-6 inline-block text-saffron underline">
        Back to all destinations
      </Link>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="pt-40 pb-32 text-center px-5">
      <h1 className="font-serif text-3xl text-ink">Something went wrong</h1>
      <button onClick={reset} className="mt-6 text-saffron">
        Try again
      </button>
    </div>
  ),
  component: DestinationPage,
});

function DestinationPage() {
  const { dest: d } = Route.useLoaderData() as { dest: Destination };
  const nearby = DESTINATIONS.filter((x) => x.slug !== d.slug).slice(0, 4);

  return (
    <article>
      <section className="relative h-[72svh] min-h-[500px] pt-20">
        <img
          src={d.image}
          alt={`${d.name} — taxi & pilgrimage service by ${SITE.name}`}
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: d.objectPosition ?? "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/30" />
        <div className="relative max-w-7xl mx-auto px-5 md:px-8 h-full flex flex-col justify-end pb-12 md:pb-18 text-ivory">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-ivory/75 text-[12px] uppercase tracking-[0.2em] mb-6 hover:text-gold"
          >
            <ArrowLeft className="size-3.5" /> All destinations
          </Link>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-gold"
          >
            {d.deity}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-3 font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.0] text-balance max-w-4xl"
          >
            {d.name}
          </motion.h1>
          <p className="mt-4 text-ivory/75 max-w-xl text-base">{d.excerpt}</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          {d.story.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="font-serif text-[19px] md:text-[22px] leading-[1.55] text-ink mb-7 first:first-letter:text-6xl first:first-letter:font-serif first:first-letter:text-maroon first:first-letter:float-left first:first-letter:mr-3 first:first-letter:leading-[0.85] first:first-letter:mt-1.5"
            >
              {p}
            </motion.p>
          ))}

          {d.relatedTaxiSlug && (
            <div className="mt-10 p-6 bg-sand/40 border border-ink/10 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="eyebrow text-gold-deep flex items-center gap-1.5">
                  <Car className="size-3.5 text-saffron" /> Direct Cab Service
                </p>
                <p className="mt-1.5 font-serif text-xl text-ink">
                  Need a taxi to {d.shortName}?
                </p>
                <p className="text-sm text-ink/65 mt-1">
                  View distances, route timings, and book an AC Etios, Ertiga, or Tata Sumo Gold.
                </p>
              </div>
              <Link
                to="/taxi/$slug"
                params={{ slug: d.relatedTaxiSlug }}
                className="inline-flex items-center gap-1.5 bg-maroon text-ivory px-5 py-3 text-xs font-medium rounded-sm hover:bg-ink transition shrink-0"
              >
                Taxi Details <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          )}
        </div>

        <aside className="lg:col-span-4 lg:col-start-9 lg:sticky lg:top-28 self-start">
          <div className="border border-ink/10 p-7 bg-sand/30 rounded-sm">
            <p className="eyebrow text-gold-deep mb-4">At a glance</p>
            <Detail icon={MapPin} label="Region" value={d.region} />
            <Detail
              icon={MapPin}
              label="Distance"
              value={`${d.distanceKm} km from Kokkada · ${d.fromDharmasthalaKm} km from Dharmasthala · ${d.fromKukkeKm} km from Kukke`}
            />
            <Detail icon={Clock} label="Darshan timings" value={d.timings} />
            <Detail icon={Calendar} label="Best time to visit" value={d.bestTime} />

            <p className="eyebrow text-gold-deep mt-7 mb-3">Highlights</p>
            <ul className="space-y-2 text-sm text-ink/75">
              {d.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="text-saffron mt-0.5">·</span> {h}
                </li>
              ))}
            </ul>

            <a
              href={SITE.whatsappHref(`Namaste, I want to book a taxi / yatra to ${d.name}.`)}
              target="_blank"
              rel="noreferrer"
              className="mt-7 w-full bg-forest text-ivory text-center py-3.5 text-[13px] font-medium rounded-sm hover:bg-forest/90 transition inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="size-4" /> Book Cab on WhatsApp
            </a>
          </div>
        </aside>
      </section>

      {/* Nearby Temples */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-20 pt-10 border-t border-ink/8">
        <p className="eyebrow text-gold-deep">Combine Your Darshan</p>
        <h2 className="mt-2 font-serif text-2xl md:text-3xl text-ink">
          Nearby Sacred Temples
        </h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {nearby.map((n) => (
            <Link
              key={n.slug}
              to="/destinations/$slug"
              params={{ slug: n.slug }}
              className="group border border-ink/10 bg-card p-5 rounded-sm hover:border-saffron/60 transition-colors"
            >
              <div className="text-[11px] uppercase tracking-[0.16em] text-saffron">
                {n.distanceKm} km from Kokkada
              </div>
              <h3 className="mt-1.5 font-serif text-lg text-ink group-hover:text-maroon transition-colors">
                {n.shortName}
              </h3>
              <p className="mt-1.5 text-xs text-ink/60 line-clamp-2">{n.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="py-3 border-b border-ink/10 last:border-0 flex gap-3">
      <Icon className="size-4 text-saffron mt-0.5 shrink-0" />
      <div>
        <div className="text-[10px] uppercase tracking-[0.18em] text-ink/50">{label}</div>
        <div className="text-sm text-ink/85 mt-0.5 leading-snug">{value}</div>
      </div>
    </div>
  );
}
