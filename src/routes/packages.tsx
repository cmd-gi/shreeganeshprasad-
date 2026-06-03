import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Check, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PACKAGES, SITE } from "@/data/site";

const SITE_URL = "https://shreeganeshprasad.in";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: `Pilgrimage Packages — ${SITE.name}` },
      {
        name: "description",
        content:
          "Curated 1–4 day pilgrimage circuits across Coastal Karnataka — Mangaladevi, Kateel, Dharmasthala, Kukke, Kollur, Murudeshwar. Fixed itineraries or fully custom.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/packages` },
      { property: "og:title", content: "Curated Pilgrimage Packages — Coastal Karnataka" },
      { property: "og:description", content: "Fixed yatra circuits refined over decades of family pilgrimages — or fully custom routes planned around your temples." },
      { name: "twitter:title", content: "Pilgrimage Packages — Coastal Karnataka" },
      { name: "twitter:description", content: "1–4 day curated circuits or fully custom pilgrimage routes across Coastal Karnataka." },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/packages` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${SITE_URL}/packages/#list`,
          name: "Pilgrimage Packages — Coastal Karnataka",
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
              provider: { "@type": "TravelAgency", "@id": `${SITE_URL}/#business`, name: SITE.name },
              ...(p.days > 0 ? { itinerary: { "@type": "ItemList", numberOfItems: p.itinerary.length } } : {}),
            },
          })),
        }),
      },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  return (
    <div className="pt-28 md:pt-36 pb-24">
      <section className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Curated yatras"
          title="Routes already walked. Ready when you are."
          subtitle="Each itinerary refined over years of family pilgrimages. Pick one as-is, or use them as a starting point — we'll adjust to your pace."
        />

        <div className="mt-16 space-y-4">
          {PACKAGES.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="border border-ink/10 bg-card rounded-sm overflow-hidden"
            >
              <div className="grid lg:grid-cols-12 gap-0">
                <div className="lg:col-span-4 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-ink/10 bg-sand/30">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-5xl text-maroon">
                      {p.days === 0 ? "∞" : p.days}
                    </span>
                    <span className="eyebrow text-ink/55">
                      {p.days === 0 ? "Custom" : p.days === 1 ? "Day" : "Days"}
                    </span>
                  </div>
                  <h2 className="mt-5 font-serif text-3xl text-ink leading-tight">{p.name}</h2>
                  <p className="mt-2 text-saffron text-[13px] italic">{p.tagline}</p>
                  <p className="mt-5 text-ink/65 text-sm leading-relaxed">{p.summary}</p>
                  <a
                    href={SITE.whatsappHref(`Namaste, I'd like to enquire about the "${p.name}" package.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 inline-flex items-center gap-2 bg-maroon text-ivory px-5 py-3 text-[13px] font-medium rounded-sm hover:bg-ink transition"
                  >
                    Enquire on WhatsApp <ArrowUpRight className="size-4" />
                  </a>
                </div>

                <div className="lg:col-span-5 p-8 md:p-10">
                  <p className="eyebrow text-gold-deep mb-5">Itinerary</p>
                  {p.itinerary.length === 0 ? (
                    <p className="text-ink/60 text-sm italic">
                      Designed around the temples, days, and pace your family chooses.
                    </p>
                  ) : (
                    <ol className="space-y-4">
                      {p.itinerary.map((it) => (
                        <li key={it.time} className="flex gap-4 text-sm">
                          <span className="text-saffron font-medium min-w-[110px]">{it.time}</span>
                          <span className="text-ink/75">{it.note}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>

                <div className="lg:col-span-3 p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-ink/10 bg-ivory/40">
                  <p className="eyebrow text-gold-deep mb-5">Includes</p>
                  <ul className="space-y-2.5 text-sm text-ink/75">
                    {p.includes.map((inc) => (
                      <li key={inc} className="flex gap-2">
                        <Check className="size-4 text-saffron mt-0.5 shrink-0" /> {inc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-ink/60">Not seeing your circuit?</p>
          <Link
            to="/contact"
            className="mt-3 inline-flex items-center gap-2 font-serif italic text-2xl text-maroon hover:text-ink"
          >
            Tell us your temples →
          </Link>
        </div>
      </section>
    </div>
  );
}