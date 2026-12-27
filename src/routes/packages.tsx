import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Car,
  Check,
  ChevronDown,
  MapPin,
  MessageCircle,
  Search,
} from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { InteractiveYatraPlanner } from "@/components/site/InteractiveYatraPlanner";
import { FLEET, PACKAGES, SITE, SITE_URL, type PackageCategory } from "@/data/site";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      {
        title: `Dharmasthala, Kukke & Gante Ganapathi Tour Packages — ${SITE.name}`,
      },
      {
        name: "description",
        content:
          "9 curated temple taxi & pilgrimage tour packages covering Dharmasthala, Kukke Subramanya, Southadka Gante Ganapathi, Shishila, Kateel, Udupi, Kollur Mookambika & Murudeshwar. Instant WhatsApp quotes.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/packages` },
      {
        property: "og:title",
        content: "Dharmasthala, Kukke Subramanya & Coastal Karnataka Tour Packages",
      },
      {
        property: "og:description",
        content:
          "1-day temple circuits, 2-day elder-friendly yatras, Subrahmanya Road Station & Mangalore Airport transfers, and 4-day coastal tours.",
      },
      { name: "twitter:title", content: "Pilgrimage Packages — Dharmasthala, Kukke & Coast" },
      {
        name: "twitter:description",
        content: "9 curated temple taxi circuits across Dharmasthala, Kukke, Gante Ganapathi & Udupi.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/packages` }],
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
                { "@type": "ListItem", position: 2, name: "Packages", item: `${SITE_URL}/packages` },
              ],
            },
            {
              "@type": "ItemList",
              "@id": `${SITE_URL}/packages/#list`,
              name: "Pilgrimage & Temple Taxi Packages — Coastal Karnataka",
              url: `${SITE_URL}/packages`,
              numberOfItems: PACKAGES.length,
              itemListElement: PACKAGES.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "TouristTrip",
                  name: p.name,
                  description: p.summary,
                  url: `${SITE_URL}/packages#${p.slug}`,
                  touristType: ["Pilgrim", "Family"],
                  provider: {
                    "@type": "TravelAgency",
                    "@id": `${SITE_URL}/#business`,
                    name: SITE.name,
                  },
                  ...(p.days > 0
                    ? { itinerary: { "@type": "ItemList", numberOfItems: p.itinerary.length } }
                    : {}),
                },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: PackagesPage,
});

const FILTER_TABS: { id: "all" | PackageCategory; label: string }[] = [
  { id: "all", label: "All Packages (9)" },
  { id: "1-day", label: "1-Day Circuits" },
  { id: "2-day", label: "2-Day Relaxed" },
  { id: "transfer", label: "Airport & Station" },
  { id: "multi-day", label: "4-Day Coastal" },
  { id: "custom", label: "Custom" },
];

function PackagesPage() {
  const [category, setCategory] = useState<"all" | PackageCategory>("all");
  const [query, setQuery] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState<string>(FLEET[0].shortName);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(PACKAGES[0].slug);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PACKAGES.filter((p) => {
      const catMatch = category === "all" || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.temples.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <div className="pt-28 md:pt-36 pb-24">
      <section className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Curated Temple Circuits & Transfers"
          title="9 pilgrimage packages — built around darshan timings, not rush."
          subtitle="Filter by trip length or search any temple (Dharmasthala, Kukke, Gante Ganapathi, Kollur, Murudeshwar). Choose your preferred vehicle below to pre-fill your WhatsApp quote."
        />

        {/* Interactive Filter Bar */}
        <div className="mt-10 bg-card border border-ink/12 p-4 md:p-5 rounded-sm space-y-4">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((t) => {
                const active = category === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCategory(t.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors ${
                      active
                        ? "bg-maroon text-ivory border-maroon"
                        : "bg-ivory text-ink/75 border-ink/12 hover:border-saffron"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="size-4 text-ink/45 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search temple (e.g. Gante Ganapathi)..."
                className="w-full bg-ivory border border-ink/15 rounded-sm pl-9 pr-3 py-2 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:border-saffron"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-ink/10 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-ink/55">
              <Car className="size-3.5 text-saffron" /> Preferred Vehicle:
            </span>
            {[...FLEET.map((f) => f.shortName), "Tempo Traveller (12+1)"].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setSelectedVehicle(v)}
                className={`px-3 py-1.5 text-xs rounded-sm border transition-colors ${
                  selectedVehicle === v
                    ? "bg-saffron/15 border-saffron text-ink font-medium"
                    : "bg-ivory border-ink/12 text-ink/65 hover:text-ink"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Packages List */}
        <div className="mt-10 space-y-5">
          {filtered.length === 0 ? (
            <div className="border border-ink/10 bg-card p-12 text-center rounded-sm">
              <p className="font-serif text-2xl text-ink">No matching package found</p>
              <p className="mt-2 text-sm text-ink/60">
                Try clearing your search or build your own route in the custom estimator below.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                }}
                className="mt-5 bg-maroon text-ivory px-5 py-2.5 text-xs font-medium rounded-sm"
              >
                Show All Packages
              </button>
            </div>
          ) : (
            filtered.map((p, i) => {
              const isExpanded = expandedSlug === p.slug;
              return (
                <motion.article
                  key={p.slug}
                  id={p.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: Math.min(i * 0.04, 0.2) }}
                  className="border border-ink/12 bg-card rounded-sm overflow-hidden hover:border-gold/60 transition-colors"
                >
                  <div className="grid lg:grid-cols-12 gap-0">
                    <div className="lg:col-span-5 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-ink/10 bg-sand/30 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-serif text-4xl text-maroon">
                              {p.days === 0 ? "∞" : p.days}
                            </span>
                            <span className="eyebrow text-ink/60">
                              {p.days === 0
                                ? "Custom"
                                : p.days === 1
                                ? "Day"
                                : "Days"}{" "}
                              · {p.distanceNote}
                            </span>
                          </div>
                          {p.badge && (
                            <span className="text-[10px] uppercase tracking-[0.15em] bg-maroon text-ivory px-2.5 py-1 rounded-sm font-medium">
                              {p.badge}
                            </span>
                          )}
                        </div>

                        <h2 className="mt-4 font-serif text-2xl md:text-3xl text-ink leading-tight">
                          {p.name}
                        </h2>
                        <p className="mt-2 text-saffron text-xs font-semibold uppercase tracking-[0.08em]">{p.tagline}</p>
                        <p className="mt-4 text-ink/70 text-sm leading-relaxed">{p.summary}</p>

                        <div className="mt-4 flex items-start gap-1.5 text-xs text-ink/60">
                          <MapPin className="size-3.5 text-saffron mt-0.5 shrink-0" />
                          <span>
                            <strong>Pickups:</strong> {p.pickupPoints}
                          </span>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2.5">
                        <a
                          href={SITE.whatsappHref(
                            `Namaste! I'd like fare details for the "${p.name}" package (${selectedVehicle}).`,
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 bg-forest text-ivory px-5 py-3 text-xs font-medium rounded-sm hover:bg-forest/90 transition"
                        >
                          <MessageCircle className="size-3.5" /> Book ({selectedVehicle})
                        </a>
                        {p.itinerary.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setExpandedSlug(isExpanded ? null : p.slug)}
                            className="lg:hidden inline-flex items-center gap-1.5 border border-ink/15 bg-ivory text-ink px-4 py-3 text-xs font-medium rounded-sm"
                          >
                            {isExpanded ? "Hide" : "View"} Itinerary
                            <ChevronDown
                              className={`size-3.5 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                            />
                          </button>
                        )}
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-4 p-6 md:p-8 ${
                        isExpanded ? "block" : "hidden lg:block"
                      }`}
                    >
                      <p className="eyebrow text-gold-deep mb-4">Suggested Itinerary</p>
                      {p.itinerary.length === 0 ? (
                        <p className="text-ink/65 text-sm leading-relaxed">
                          Designed completely around your family's temple list, elder comfort, and
                          seva timings. Use our Interactive Route Builder below to send your custom
                          list in seconds.
                        </p>
                      ) : (
                        <ol className="space-y-3.5">
                          {p.itinerary.map((it) => (
                            <li key={it.time} className="flex gap-3 text-sm">
                              <span className="text-saffron font-semibold min-w-[100px] shrink-0 text-xs pt-0.5">
                                {it.time}
                              </span>
                              <span className="text-ink/80 leading-snug">{it.note}</span>
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>

                    <div
                      className={`lg:col-span-3 p-6 md:p-8 border-t lg:border-t-0 lg:border-l border-ink/10 bg-ivory/50 ${
                        isExpanded ? "block" : "hidden lg:block"
                      }`}
                    >
                      <p className="eyebrow text-gold-deep mb-4">Includes</p>
                      <ul className="space-y-2.5 text-sm text-ink/75">
                        {p.includes.map((inc) => (
                          <li key={inc} className="flex gap-2 leading-snug">
                            <Check className="size-4 text-saffron mt-0.5 shrink-0" /> {inc}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 pt-4 border-t border-ink/10">
                        <a
                          href={SITE.phoneHref}
                          className="inline-flex items-center gap-1 text-xs font-medium text-maroon hover:text-ink"
                        >
                          Call {SITE.phone} <ArrowUpRight className="size-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })
          )}
        </div>

        {/* Embedded Custom Estimator */}
        <div className="mt-20">
          <InteractiveYatraPlanner heading="Want to Mix & Match Temples? Build Your Own Package" />
        </div>
      </section>
    </div>
  );
}
