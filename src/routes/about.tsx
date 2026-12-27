import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { IMAGES, SITE } from "@/data/site";
import ownerAsset from "@/assets/local/vishwanath-owner.jpg";

const SITE_URL = "https://shreeganeshprasad.in";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About — ${SITE.name}` },
      {
        name: "description",
        content: `Three decades of family-trusted pilgrimage travel from Kokkada. The story of ${SITE.name} and founder Vishwanath A.`,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/about` },
      { property: "og:title", content: `About ${SITE.short} — Kokkada, Karnataka` },
      { property: "og:description", content: `Founded by Vishwanath A in ${SITE.established}, ${SITE.name} has been running family pilgrimage yatras across Coastal Karnataka for three decades.` },
      { property: "og:image", content: IMAGES.aboutBells },
      { name: "twitter:title", content: `About ${SITE.short}` },
      { name: "twitter:description", content: `Founded in ${SITE.established} in Kokkada — family-trusted pilgrimage travel across Coastal Karnataka.` },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/about` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about/#page`,
          url: `${SITE_URL}/about`,
          name: `About ${SITE.name}`,
          description: `Shree Ganesh Prasad Tours & Travels was founded by Vishwanath A in ${SITE.established}. A family-trusted pilgrimage travel service from Kokkada covering Dharmasthala, Kukke Subramanya, Murudeshwar and all sacred temples of Coastal Karnataka.`,
          about: {
            "@type": "Person",
            name: "Vishwanath A",
            jobTitle: "Founder & Owner",
            worksFor: { "@type": "TravelAgency", "@id": `${SITE_URL}/#business` },
          },
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-20 md:pb-28 grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
        <div className="lg:col-span-7">
          <span className="eyebrow text-gold-deep">Kokkada · Coastal Karnataka</span>
          <h1 className="mt-5 font-serif font-extrabold uppercase text-5xl md:text-7xl lg:text-8xl text-ink leading-[0.92] text-balance">
            Built by one man's<br />
            <span className="text-maroon">devotion to the road.</span>
          </h1>
        </div>
        <div className="lg:col-span-5">
          <p className="text-ink/70 leading-relaxed text-lg">
            Shree Ganesh Prasad Tours & Travels was founded and built by{" "}
            <span className="text-ink font-medium">Vishwanath A</span>, owner and driving force
            behind every yatra. What began with a single vehicle has grown into a trusted
            pilgrimage service — still personally run by him today.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-20 md:pb-28 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
            <img
              src={ownerAsset}
              alt="Vishwanath A — Owner, Shree Ganesh Prasad Tours & Travels"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-7">
          <span className="eyebrow text-gold-deep">Meet the owner</span>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl text-ink leading-[1.05] text-balance">
            Vishwanath A
          </h2>
          <p className="mt-3 text-[12px] uppercase tracking-[0.22em] text-ink/55">
            Founder &amp; Owner
          </p>
          <div className="mt-6 space-y-5 text-ink/70 leading-relaxed text-lg">
            <p>
              Born and raised in Kokkada, Vishwanath A started Shree Ganesh Prasad Tours &amp;
              Travels with a single vehicle and an intimate knowledge of every temple road
              winding through the Western Ghats and the Coast.
            </p>
            <p>
              Years on, he still plans most yatras himself — selecting the driver,
              checking the route, calling the temple priests ahead. Every pilgrim who travels with
              us travels under his name and his promise.
            </p>
          </div>
        </div>
      </section>

      <section className="relative h-[70svh] min-h-[460px]">
        <img
          src={IMAGES.aboutBridge}
          alt="Hanging bridge in Coastal Karnataka"
          className="absolute inset-0 size-full object-cover"
        />
      </section>

      <section className="max-w-4xl mx-auto px-5 md:px-8 py-20 md:py-28">
        <SectionHeading eyebrow="Our pledge" title="Three things we promise every pilgrim." />
        <div className="mt-14 space-y-12">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="grid md:grid-cols-12 gap-6 md:gap-10 pb-12 border-b border-ink/10 last:border-0"
            >
              <div className="md:col-span-3">
                <span className="font-serif text-5xl text-saffron/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-serif text-3xl text-ink leading-tight">{p.t}</h3>
                <p className="mt-4 text-ink/65 leading-relaxed">{p.b}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-ivory py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <p className="eyebrow text-gold">From the founder</p>
          <p className="mt-6 font-serif font-bold uppercase text-2xl md:text-4xl leading-[1.1] text-balance">
            "We do not sell rides. We carry families across sacred ground. The deity
            chooses the timing — we only choose the road."
          </p>
          <p className="mt-8 text-[12px] uppercase tracking-[0.22em] text-ivory/55">
            Vishwanath A · Founder &amp; Owner
          </p>
        </div>
      </section>
    </div>
  );
}

const PILLARS = [
  {
    t: "Safety as devotion",
    b: "Vehicles serviced before every yatra. Drivers screened for pilgrim-route experience. Real-time WhatsApp updates so families at home travel with you.",
  },
  {
    t: "Respect for the ritual",
    b: "Our drivers know when to be silent. We plan around darshan timings, not against them. Shoes off, phones down — when the moment calls for it.",
  },
  {
    t: "Rooted in the Coast",
    b: "Kokkada-born, locally staffed. We speak Tulu, Kannada, Konkani, Malayalam, Hindi, English. Every village along the route is somebody's home village to us.",
  },
];