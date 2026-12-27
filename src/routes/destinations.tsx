import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { DESTINATIONS, SITE, SITE_URL } from "@/data/site";

export const Route = createFileRoute("/destinations")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => ({
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  head: () => ({
    meta: [
      {
        title: `Sacred Temples — Dharmasthala, Kukke Subramanya & Gante Ganapathi — ${SITE.name}`,
      },
      {
        name: "description",
        content:
          "Darshan timings, distances from Kokkada, and taxi guides for Sri Kshetra Dharmasthala, Kukke Subramanya, Southadka Gante Ganapathi, Shishila, Kateel, Mangaladevi, Kollur Mookambika & Murudeshwar.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/destinations` },
      {
        property: "og:title",
        content: "Sacred Destinations — Dharmasthala, Kukke, Gante Ganapathi & Coast",
      },
      {
        property: "og:description",
        content:
          "Explore 8 major temples across Dakshina Kannada and Udupi with darshan timings and direct cab booking.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/destinations` }],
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
              ],
            },
            {
              "@type": "ItemList",
              name: "Sacred Temples of Coastal Karnataka",
              numberOfItems: DESTINATIONS.length,
              itemListElement: DESTINATIONS.map((d, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: d.name,
                url: `${SITE_URL}/destinations/${d.slug}`,
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  const { q: initialQuery } = Route.useSearch();
  const [search, setSearch] = useState(initialQuery ?? "");
  const [scope, setScope] = useState<"all" | "nearby" | "coastal">("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      if (scope === "nearby" && d.distanceKm > 50) return false;
      if (scope === "coastal" && d.distanceKm <= 50) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        (d.alsoKnownAs?.toLowerCase().includes(q) ?? false) ||
        d.deity.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q)
      );
    });
  }, [search, scope]);

  return (
    <div className="pt-28 md:pt-36 pb-24">
      <section className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="The sacred geography"
          title="A coast lined with temples, a road that knows them all."
          subtitle="Eight sacred kshetras across Dakshina Kannada and Udupi — including Dharmasthala, Kukke Subramanya, Southadka Gante Ganapathi, and Shishila."
        />

        {/* Interactive Search & Distance Filter */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:items-center justify-between bg-card border border-ink/12 p-4 rounded-sm">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all" as const, label: `All Temples (${DESTINATIONS.length})` },
              { id: "nearby" as const, label: "Within 50 km (Dharmasthala · Kukke · Gante Ganapathi)" },
              { id: "coastal" as const, label: "Mangalore · Udupi · Kollur · Murudeshwar" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setScope(t.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors ${
                  scope === t.id
                    ? "bg-maroon text-ivory border-maroon"
                    : "bg-ivory text-ink/70 border-ink/12 hover:border-saffron"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="size-4 text-ink/45 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search temple or deity..."
              className="w-full bg-ivory border border-ink/15 rounded-sm pl-9 pr-3 py-2 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:border-saffron"
            />
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-10 md:gap-x-10 md:gap-y-14">
          {filtered.map((d, i) => (
            <motion.article
              key={d.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.06 }}
              className="group"
            >
              <Link to="/destinations/$slug" params={{ slug: d.slug }} className="block">
                <div className="relative aspect-[16/11] overflow-hidden bg-ink rounded-sm">
                  <img
                    src={d.image}
                    alt={`${d.name} — taxi & pilgrimage guide`}
                    loading="lazy"
                    style={{ objectPosition: d.objectPosition ?? "center" }}
                    className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex justify-between text-ivory">
                    <span className="eyebrow text-gold/95">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.16em] bg-ink/55 backdrop-blur-sm px-2.5 py-1 rounded-sm">
                      {d.distanceKm} km from Kokkada
                    </span>
                  </div>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-saffron text-[11px] uppercase tracking-[0.18em]">
                      {d.deity}
                    </p>
                    <h2 className="mt-1.5 font-serif text-2xl md:text-3xl text-ink leading-[1.1] group-hover:text-maroon transition-colors">
                      {d.name}
                    </h2>
                    <p className="mt-2.5 text-ink/65 text-sm leading-relaxed max-w-md">
                      {d.excerpt}
                    </p>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-ink/55">
                      <Clock className="size-3.5 text-gold-deep" /> {d.timings}
                    </p>
                  </div>
                  <ArrowUpRight className="shrink-0 size-5 text-ink/40 group-hover:text-saffron group-hover:-translate-y-1 group-hover:translate-x-1 transition-all mt-1" />
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
