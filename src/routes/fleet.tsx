import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FLEET, IMAGES, SITE } from "@/data/site";

const SITE_URL = "https://shreeganeshprasad.in";

export const Route = createFileRoute("/fleet")({
  head: () => ({
    meta: [
      { title: `Our Fleet — ${SITE.name}` },
      {
        name: "description",
        content:
          "Maruti Ertiga, Toyota Etios & Tata Sumo Gold — clean, AC, family-safe vehicles for Dharmasthala, Kukke Subramanya & Coastal Karnataka pilgrimages from Kokkada.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/fleet` },
      { property: "og:title", content: "Our Pilgrimage Fleet — Shree Ganesh Prasad Tours" },
      { property: "og:description", content: "AC-serviced Ertiga, Etios and Tata Sumo Gold — driven by experienced pilgrim-route drivers across Coastal Karnataka." },
      { property: "og:image", content: IMAGES.fleetHero },
      { name: "twitter:title", content: "Our Pilgrimage Fleet" },
      { name: "twitter:description", content: "AC-serviced vehicles driven by experienced pilgrim-route drivers across Coastal Karnataka." },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/fleet` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${SITE_URL}/fleet/#service`,
          name: "Pilgrimage Vehicle Hire — Coastal Karnataka",
          provider: { "@type": "TravelAgency", "@id": `${SITE_URL}/#business`, name: SITE.name },
          areaServed: { "@type": "State", name: "Karnataka" },
          serviceType: "Pilgrimage Transport",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Fleet Vehicles",
            itemListElement: FLEET.map((v) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: v.name,
                description: v.notes,
              },
            })),
          },
        }),
      },
    ],
  }),
  component: FleetPage,
});

function FleetPage() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % FLEET.length), 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="pt-20">
      <section className="relative bg-ink overflow-hidden">
        <img
          src={IMAGES.fleetHero}
          alt=""
          aria-hidden
          className="absolute inset-0 size-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-10 md:pt-16 pb-14 md:pb-20 text-ivory">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-5">
              <span className="eyebrow text-gold">The fleet</span>
              <h1 className="mt-3 font-serif font-extrabold uppercase text-5xl md:text-7xl lg:text-8xl leading-[0.92]">
                Vehicles chosen<br />
                <span className="text-saffron">for the long road.</span>
              </h1>
              <p className="mt-6 text-ivory/70 max-w-md text-[15px] leading-relaxed">
                Three rides, one promise — serviced, AC-checked, and driven by
                pilgrim-route hands who know every ghat turn.
              </p>

              <div className="mt-8 space-y-2">
                {FLEET.map((f, i) => (
                  <button
                    key={f.name}
                    onClick={() => setActive(i)}
                    className={`group flex items-baseline gap-4 w-full text-left py-2 border-b border-ivory/10 transition ${
                      active === i ? "text-ivory" : "text-ivory/45 hover:text-ivory/80"
                    }`}
                  >
                    <span className="font-serif text-sm tabular-nums w-8">
                      0{i + 1}
                    </span>
                    <span className="font-serif text-lg md:text-xl flex-1">
                      {f.name}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-gold/80">
                      {f.capacity}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="relative aspect-[5/4] md:aspect-[4/3] w-full">
                {FLEET.map((f, i) => {
                  const offset = (i - active + FLEET.length) % FLEET.length;
                  const isActive = offset === 0;
                  return (
                    <motion.div
                      key={f.name}
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0.35,
                        scale: isActive ? 1 : 0.86,
                        x: isActive ? 0 : offset === 1 ? "14%" : "-14%",
                        y: isActive ? 0 : offset === 1 ? "6%" : "-6%",
                        rotate: isActive ? 0 : offset === 1 ? 4 : -4,
                        zIndex: isActive ? 30 : 10 - offset,
                      }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <div className="relative size-full overflow-hidden ring-1 ring-ivory/10 shadow-2xl">
                        <img
                          src={f.image}
                          alt={f.name}
                          className="absolute inset-0 size-full object-cover"
                        />
                        {isActive && (
                          <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 bg-gradient-to-t from-ink/85 to-transparent">
                            <p className="eyebrow text-gold">
                              {String(i + 1).padStart(2, "0")} · {f.suited}
                            </p>
                            <p className="mt-1 font-serif text-2xl md:text-3xl text-ivory">
                              {f.name}
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center gap-3 justify-end">
                {FLEET.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Show vehicle ${i + 1}`}
                    className={`h-[2px] transition-all ${
                      active === i ? "w-10 bg-saffron" : "w-5 bg-ivory/25 hover:bg-ivory/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">
        <SectionHeading
          eyebrow="Built for elders. Built for distance."
          title="An Ertiga for the family, an Etios for the highway, a Tata Sumo Gold for the ghats."
          subtitle="Every vehicle in our fleet is serviced before each yatra, AC-checked, and driven only by experienced pilgrim-route drivers."
        />

        <div className="mt-16 grid md:grid-cols-2 gap-x-8 gap-y-12">
          {FLEET.map((f, i) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.08 }}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                <img
                  src={f.image}
                  alt={f.name}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <h3 className="font-serif text-2xl md:text-3xl text-ink leading-tight">
                  {f.name}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-saffron text-[13px] shrink-0 mt-2">
                  <Users className="size-4" /> {f.capacity}
                </span>
              </div>
              <p className="mt-1 text-[12px] uppercase tracking-[0.18em] text-gold-deep">
                {f.suited}
              </p>
              <p className="mt-3 text-ink/65 text-sm leading-relaxed">{f.notes}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-sand/40 py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-ink text-balance">
            Not sure which vehicle suits your family?
          </h2>
          <p className="mt-4 text-ink/65">
            Tell us the destination, the number of travellers, and the ages of the elders.
            We'll recommend the right ride.
          </p>
          <a
            href={SITE.whatsappHref("Namaste, I need help choosing a vehicle for our yatra.")}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex bg-maroon text-ivory px-6 py-3.5 text-[13px] font-medium rounded-sm hover:bg-ink transition"
          >
            Ask on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}