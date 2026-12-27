import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, Car, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { InteractiveYatraPlanner } from "@/components/site/InteractiveYatraPlanner";
import { DISTANCE_MATRIX, SITE, SITE_URL, TAXI_ROUTES } from "@/data/site";

export const Route = createFileRoute("/taxi")({
  head: () => ({
    meta: [
      {
        title: `Taxi Service in Dharmasthala, Kukke Subramanya & Gante Ganapathi — ${SITE.name}`,
      },
      {
        name: "description",
        content:
          "24/7 local & outstation taxi service in Dharmasthala, Kukke Subramanya, Southadka Gante Ganapathi, Subrahmanya Road Station (SBHR), Belthangady & Mangalore Airport (IXE). Clean AC Etios, Ertiga & Tata Sumo Gold since 1994.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/taxi` },
      {
        property: "og:title",
        content: `Taxi Service in Dharmasthala, Kukke Subramanya & Gante Ganapathi`,
      },
      {
        property: "og:description",
        content:
          "Book reliable local cabs in Dharmasthala, Kukke Subramanya, Southadka Gante Ganapathi, Subrahmanya Road Station & Mangalore Airport.",
      },
      { name: "twitter:title", content: `Taxi Service in Dharmasthala, Kukke & Gante Ganapathi` },
      {
        name: "twitter:description",
        content:
          "24/7 AC Ertiga, Etios & Tata Sumo Gold cabs across Dharmasthala, Kukke Subramanya, Gante Ganapathi & Coastal Karnataka.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/taxi` }],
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
                { "@type": "ListItem", position: 2, name: "Taxi Routes", item: `${SITE_URL}/taxi` },
              ],
            },
            {
              "@type": "ItemList",
              name: "Taxi Services in Dharmasthala, Kukke Subramanya & Gante Ganapathi",
              url: `${SITE_URL}/taxi`,
              numberOfItems: TAXI_ROUTES.length,
              itemListElement: TAXI_ROUTES.map((r, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: r.title,
                url: `${SITE_URL}/taxi/${r.slug}`,
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: TaxiHubPage,
});

function TaxiHubPage() {
  return (
    <div className="pt-28 md:pt-36 pb-24">
      <section className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="24/7 Pilgrimage & Local Cab Dispatch"
            title="Taxi service in Dharmasthala, Kukke Subramanya & Gante Ganapathi."
            subtitle="Headquartered in Kokkada — right between Dharmasthala (25 km), Southadka Gante Ganapathi (3 km), and Kukke Subramanya (35 km). Fast pickups, clean AC vehicles, and local drivers since 1994."
          />
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={SITE.whatsappHref()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-forest text-ivory px-5 py-3 text-sm font-medium rounded-sm hover:bg-forest/90 transition"
            >
              <MessageCircle className="size-4" /> WhatsApp Now
            </a>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 border border-ink/15 text-ink px-5 py-3 text-sm font-medium rounded-sm hover:bg-ink/5 transition"
            >
              <Phone className="size-4 text-saffron" /> {SITE.phone}
            </a>
          </div>
        </div>

        {/* Dedicated Route Landing Cards */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TAXI_ROUTES.map((r, i) => (
            <motion.article
              key={r.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              className="group border border-ink/12 bg-card rounded-sm overflow-hidden flex flex-col hover:border-saffron/60 transition-colors"
            >
              <Link to="/taxi/$slug" params={{ slug: r.slug }} className="block relative aspect-[16/9] overflow-hidden bg-ink">
                <img
                  src={r.image}
                  alt={r.title}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-ivory">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-gold font-semibold">
                    {r.keyStats[0]?.value}
                  </span>
                  <ArrowUpRight className="size-4 text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-xl md:text-2xl text-ink leading-snug group-hover:text-maroon transition-colors">
                    <Link to="/taxi/$slug" params={{ slug: r.slug }}>
                      {r.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm text-ink/65 leading-relaxed line-clamp-3">
                    {r.heroSummary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-ink/10 flex items-center justify-between gap-3">
                  <Link
                    to="/taxi/$slug"
                    params={{ slug: r.slug }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-maroon hover:text-ink"
                  >
                    Route details &amp; fares <ArrowUpRight className="size-3.5" />
                  </Link>
                  <a
                    href={SITE.whatsappHref(`Namaste, I need a cab for ${r.title}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-forest hover:underline"
                  >
                    WhatsApp →
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Distance & Travel Time Reference Table (SEO + AI Extraction Friendly) */}
      <section className="mt-20 bg-sand/35 py-16 md:py-20 border-y border-ink/8">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Verified Local Distances"
            title="Dharmasthala, Kukke & Gante Ganapathi Taxi Distance Guide"
            subtitle="Accurate road distances and typical AC cab drive times across Dakshina Kannada's primary pilgrimage corridors."
          />

          <div className="mt-10 overflow-x-auto bg-card border border-ink/10 rounded-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-ink/10 bg-sand/40 text-[11px] uppercase tracking-[0.16em] text-ink/60">
                  <th className="py-3.5 px-5 font-semibold">Route</th>
                  <th className="py-3.5 px-5 font-semibold">Distance</th>
                  <th className="py-3.5 px-5 font-semibold">Drive Time</th>
                  <th className="py-3.5 px-5 font-semibold">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/8">
                {DISTANCE_MATRIX.map((row) => (
                  <tr key={row.route} className="hover:bg-sand/20 transition-colors">
                    <td className="py-3.5 px-5 font-medium text-ink flex items-center gap-2">
                      <MapPin className="size-3.5 text-saffron shrink-0" />
                      {row.route}
                    </td>
                    <td className="py-3.5 px-5 text-ink/80 tabular-nums">{row.distanceKm} km</td>
                    <td className="py-3.5 px-5 text-ink/80">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="size-3.5 text-gold-deep" /> {row.time}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-ink/65">{row.highlight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive Estimator */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 mt-20">
        <InteractiveYatraPlanner heading="Plan Your Custom Temple Cab & Get an Instant Quote" />
      </section>

      {/* Quick Fleet Strip */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 mt-16 text-center">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink/60">
          <Car className="size-4 text-saffron" /> AC Toyota Etios (4+1) · AC Maruti Ertiga (6+1) · Tata Sumo Gold (7+1) · Tempo Traveller on request
        </div>
      </section>
    </div>
  );
}
