import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { DESTINATIONS, SITE } from "@/data/site";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: `Sacred Destinations — ${SITE.name}` },
      {
        name: "description",
        content:
          "Dharmasthala, Kukke Subramanya, Murudeshwar, Kateel, Southadka, Mangaladevi, Kollur Mookambika — the sacred temples of Coastal Karnataka.",
      },
      { property: "og:title", content: "Sacred Destinations of Coastal Karnataka" },
    ],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  return (
    <div className="pt-28 md:pt-36 pb-24">
      <section className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="The sacred geography"
          title="A coast lined with temples, a road that knows them all."
          subtitle="Seven principal kshetras across Dakshina Kannada and Udupi — each with its own deity, its own ritual rhythm, its own approach."
        />

        <div className="mt-16 grid md:grid-cols-2 gap-10 md:gap-x-10 md:gap-y-16">
          {DESTINATIONS.map((d, i) => (
            <motion.article
              key={d.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.08 }}
              className="group"
            >
              <Link
                to="/destinations/$slug"
                params={{ slug: d.slug }}
                className="block"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                  <img
                    src={d.image}
                    alt={d.name}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                  <div className="absolute top-5 left-5 right-5 flex justify-between text-ivory">
                    <span className="eyebrow text-gold/90">{String(i + 1).padStart(2, "0")}</span>
                    <span className="eyebrow text-ivory/60">{d.distanceKm} km</span>
                  </div>
                </div>
                <div className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <p className="text-saffron text-[12px] uppercase tracking-[0.18em]">
                      {d.deity}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl md:text-4xl text-ink leading-[1.05]">
                      {d.name}
                    </h2>
                    <p className="mt-3 text-ink/65 leading-relaxed max-w-md">{d.excerpt}</p>
                  </div>
                  <ArrowUpRight className="shrink-0 size-5 text-ink/40 group-hover:text-saffron group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}