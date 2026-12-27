import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Car,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { SectionHeading } from "@/components/site/SectionHeading";
import { InteractiveYatraPlanner } from "@/components/site/InteractiveYatraPlanner";
import { FaqSection } from "@/components/site/FaqSection";
import {
  DESTINATIONS,
  DISTANCE_MATRIX,
  HOME_FAQS,
  IMAGES,
  PACKAGES,
  SITE,
  SITE_URL,
  TAXI_ROUTES,
  TESTIMONIALS,
  type PackageCategory,
} from "@/data/site";
import heroDharmasthalaReal from "@/assets/local/hero-dharmasthala-real.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: `Taxi in Dharmasthala, Kukke Subramanya & Gante Ganapathi — ${SITE.name}`,
      },
      {
        name: "description",
        content:
          "Book reliable 24/7 AC taxi service in Dharmasthala, Kukke Subramanya & Southadka Gante Ganapathi. Shree Ganesh Prasad Tours & Travels (Kokkada, Est. 1994) offers Ertiga, Etios & Tata Sumo Gold cabs, temple packages, Subrahmanya Road Station & Mangalore Airport transfers.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      {
        property: "og:title",
        content: `Taxi Service in Dharmasthala, Kukke Subramanya & Gante Ganapathi — ${SITE.short}`,
      },
      {
        property: "og:description",
        content:
          "24/7 local & pilgrimage cabs near Dharmasthala, Kukke Subramanya, and Southadka Gante Ganapathi. Instant WhatsApp quotes & 30+ years of trusted service.",
      },
      { property: "og:image", content: IMAGES.heroTemple },
      {
        name: "twitter:title",
        content: `Taxi in Dharmasthala, Kukke Subramanya & Gante Ganapathi — ${SITE.short}`,
      },
      {
        name: "twitter:description",
        content:
          "Clean AC cabs, 9 curated temple tour packages, Subrahmanya Road Station & Mangalore Airport pickups.",
      },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: SITE.name,
              url: SITE_URL,
              description:
                "24/7 taxi service and pilgrimage travel agency serving Dharmasthala, Kukke Subramanya, Southadka Gante Ganapathi, and Coastal Karnataka.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: `${SITE_URL}/destinations?q={search_term_string}`,
                },
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: HOME_FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] as const },
};

function Home() {
  return (
    <>
      <Hero />
      <QuickTaxiCorridors />
      <HomePlannerSection />
      <PackagesShowcase />
      <FeaturedDestinations />
      <DistanceGuideSection />
      <Pillars />
      <Testimonials />
      <FaqSection
        eyebrow="Pilgrim & Taxi FAQs"
        title="Common questions before you book."
        items={HOME_FAQS}
      />
      <ClosingCta />
    </>
  );
}

function Hero() {
  const slides = [
    {
      src: heroDharmasthalaReal,
      name: "Sri Kshetra Dharmasthala",
      region: "25 km from our Kokkada base",
      caption: "Manjunatha Swamy darshan — dawn pickups & patient waiting.",
      pos: "center",
    },
    ...DESTINATIONS.slice(1, 6).map((d) => ({
      src: d.image,
      name: d.name,
      region: d.region,
      caption: d.excerpt,
      pos: d.objectPosition ?? "center",
    })),
  ];

  const [emblaRef, embla] = useEmblaCarousel({ loop: true, duration: 40 }, [
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSel = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", onSel);
    onSel();
    return () => {
      embla.off("select", onSel);
    };
  }, [embla]);

  return (
    <section className="relative mt-16 md:mt-20 min-h-[calc(100svh-4rem)] md:min-h-[680px] lg:h-[calc(100svh-5rem)] grid lg:grid-cols-12 gap-0 overflow-hidden">
      <div className="lg:col-span-5 px-5 md:px-10 lg:px-14 py-10 md:py-12 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 self-start bg-sand/70 border border-gold/30 px-3 py-1.5 rounded-full"
        >
          <span className="size-2 rounded-full bg-forest animate-pulse" />
          <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-ink/80">
            24/7 Taxi · Dharmasthala · Kukke · Gante Ganapathi
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-5 font-serif font-extrabold uppercase text-[52px] leading-[0.9] md:text-[72px] lg:text-[84px] text-ink tracking-[-0.015em]"
        >
          The quiet path
          <br />
          <span className="text-maroon">to sacred Karnataka.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="mt-5 max-w-md text-ink/70 text-[14px] md:text-[15px] leading-relaxed"
        >
          Trusted local taxi &amp; pilgrimage agency in <strong>Kokkada</strong> since{" "}
          {SITE.established} — directly between <strong>Dharmasthala</strong> (25 km),{" "}
          <strong>Southadka Gante Ganapathi</strong> (3 km), and{" "}
          <strong>Kukke Subramanya</strong> (35 km).
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-6 flex flex-wrap gap-3"
        >
          <a
            href="#yatra-planner"
            className="inline-flex items-center gap-2 bg-maroon text-ivory px-6 py-3.5 text-[13px] font-medium rounded-sm hover:bg-ink transition-colors shadow-cta"
          >
            Estimate Your Trip <ArrowUpRight className="size-4" />
          </a>
          <a
            href={SITE.whatsappHref()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-forest text-ivory px-5 py-3.5 text-[13px] font-medium rounded-sm hover:bg-forest/90 transition-colors"
          >
            <MessageCircle className="size-4" /> WhatsApp Taxi
          </a>
        </motion.div>

        <div className="mt-8 pt-6 border-t border-ink/10 grid grid-cols-3 gap-4 max-w-md">
          <Stat n="30+" label="Years since 1994" />
          <Stat n="9" label="Temple packages" />
          <Stat n="24/7" label="Station & IXE cabs" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
        className="lg:col-span-7 relative min-h-[46svh] lg:min-h-0 lg:h-full"
      >
        <div className="absolute inset-0 overflow-hidden" ref={emblaRef}>
          <div className="flex h-full">
            {slides.map((s, i) => (
              <div key={i} className="relative min-w-0 flex-[0_0_100%] h-full">
                <img
                  src={s.src}
                  alt={`${s.name} — taxi & pilgrimage tour by ${SITE.name}`}
                  className="absolute inset-0 size-full object-cover"
                  style={{ objectPosition: s.pos }}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding={i === 0 ? "sync" : "async"}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink/60 via-ink/15 to-transparent" />

        <button
          aria-label="Previous slide"
          onClick={() => embla?.scrollPrev()}
          className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 size-11 rounded-full bg-ivory/15 backdrop-blur-md text-ivory hover:bg-ivory/25 transition flex items-center justify-center"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          aria-label="Next slide"
          onClick={() => embla?.scrollNext()}
          className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 size-11 rounded-full bg-ivory/15 backdrop-blur-md text-ivory hover:bg-ivory/25 transition flex items-center justify-center"
        >
          <ChevronRight className="size-5" />
        </button>

        <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 flex justify-between items-end text-ivory gap-6">
          <div className="max-w-sm">
            <span className="eyebrow text-gold/95">{slides[selected]?.region}</span>
            <h2 className="mt-1.5 font-serif text-2xl md:text-3xl leading-[1.1] text-ivory">
              {slides[selected]?.name}
            </h2>
            <p className="mt-1.5 font-sans text-[13px] md:text-sm text-ivory/85 leading-snug">
              {slides[selected]?.caption}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => embla?.scrollTo(i)}
                  className={`h-[3px] transition-all ${
                    i === selected ? "w-8 bg-gold" : "w-4 bg-ivory/40 hover:bg-ivory/70"
                  }`}
                />
              ))}
            </div>
            <span className="eyebrow text-gold whitespace-nowrap">
              {String(selected + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-2xl md:text-3xl text-ink">{n}</div>
      <div className="text-[10px] uppercase tracking-[0.14em] text-ink/55 mt-1">{label}</div>
    </div>
  );
}

function QuickTaxiCorridors() {
  return (
    <section
      aria-label="Popular Taxi Corridors"
      className="bg-ink text-ivory border-y border-ivory/10 py-6"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="inline-flex items-center gap-2 text-gold eyebrow shrink-0">
            <Car className="size-4" /> Popular Taxi Routes:
          </div>
          <div className="flex flex-wrap gap-2">
            {TAXI_ROUTES.map((r) => (
              <Link
                key={r.slug}
                to="/taxi/$slug"
                params={{ slug: r.slug }}
                className="inline-flex items-center gap-1.5 bg-ivory/8 hover:bg-saffron hover:text-ivory text-ivory/90 px-3.5 py-2 text-xs font-medium rounded-sm border border-ivory/12 transition-colors"
              >
                {r.shortTitle}
                <ArrowUpRight className="size-3 opacity-75" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePlannerSection() {
  return (
    <section id="yatra-planner" className="py-20 md:py-28 bg-sand/35">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div {...fade} className="mb-10">
          <SectionHeading
            eyebrow="Instant Trip Estimator"
            title="Pick your pickup, select your temples, get your fare."
            subtitle="Combine Dharmasthala, Kukke Subramanya, Southadka Gante Ganapathi, Shishila, Kateel, or Kollur — our estimator calculates approximate route distance and prepares your instant WhatsApp booking."
          />
        </motion.div>
        <InteractiveYatraPlanner />
      </div>
    </section>
  );
}

const HOME_PKG_TABS: { id: "all" | PackageCategory; label: string }[] = [
  { id: "all", label: "Featured" },
  { id: "1-day", label: "1-Day Circuits" },
  { id: "2-day", label: "2-Day Yatras" },
  { id: "transfer", label: "Airport & Station" },
  { id: "multi-day", label: "4-Day Coastal" },
];

function PackagesShowcase() {
  const [tab, setTab] = useState<"all" | PackageCategory>("all");

  const visiblePackages =
    tab === "all"
      ? PACKAGES.slice(0, 6)
      : PACKAGES.filter((p) => p.category === tab);

  return (
    <section className="bg-ink text-ivory py-24 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06]">
        <img src={IMAGES.storyOfferings} alt="" className="size-full object-cover" />
      </div>
      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="eyebrow text-gold">9 Curated Yatra Packages</span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl leading-[1.05] text-balance max-w-2xl">
              Pilgrimage routes refined over 30 years.
            </h2>
          </div>
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 bg-gold text-ink px-5 py-3 text-[13px] font-medium rounded-sm hover:brightness-105 transition self-start lg:self-auto"
          >
            Explore All {PACKAGES.length} Packages <ArrowUpRight className="size-4" />
          </Link>
        </div>

        {/* Interactive Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {HOME_PKG_TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 text-xs font-medium rounded-sm border transition-colors ${
                  active
                    ? "bg-saffron text-ivory border-saffron"
                    : "bg-ivory/5 text-ivory/75 border-ivory/15 hover:border-gold/60 hover:text-ivory"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePackages.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.05 }}
              className="bg-ivory/[0.04] border border-ivory/12 hover:border-gold/50 rounded-sm p-6 md:p-7 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="eyebrow text-gold">
                    {p.days === 0 ? "Custom" : `${p.days} ${p.days === 1 ? "Day" : "Days"}`} ·{" "}
                    {p.distanceNote}
                  </span>
                  {p.badge && (
                    <span className="text-[10px] uppercase tracking-[0.14em] bg-saffron/20 text-gold px-2 py-0.5 rounded-sm font-medium">
                      {p.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-serif text-2xl text-ivory leading-snug">{p.name}</h3>
                <p className="mt-1.5 text-gold/85 text-xs font-medium tracking-[0.04em]">{p.tagline}</p>
                <p className="mt-3.5 text-ivory/65 text-sm leading-relaxed">{p.summary}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-ivory/10 flex items-center justify-between gap-3">
                <a
                  href={SITE.whatsappHref(`Namaste, I'd like fare details for "${p.name}".`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold hover:text-ivory transition-colors"
                >
                  Book on WhatsApp <ArrowUpRight className="size-3.5" />
                </a>
                <Link
                  to="/packages"
                  className="text-xs text-ivory/60 hover:text-ivory transition-colors"
                >
                  Itinerary →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedDestinations() {
  const featuredSlugs = [
    "dharmasthala",
    "kukke-subramanya",
    "southadka",
    "kateel",
    "kollur-mookambika",
  ];
  const featured = featuredSlugs
    .map((slug) => DESTINATIONS.find((d) => d.slug === slug)!)
    .filter(Boolean);

  return (
    <section className="py-24 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          {...fade}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <SectionHeading
            eyebrow="The Sacred Circuit"
            title="Dharmasthala, Kukke, Gante Ganapathi & the entire Coast."
            subtitle="Explore darshan timings, distances, and dedicated cab guides for every major temple in Dakshina Kannada and Udupi."
          />
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-sm font-medium text-saffron group shrink-0"
          >
            All {DESTINATIONS.length} destinations
            <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-12 gap-6">
          {featured.map((d, i) => (
            <motion.div
              key={d.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={
                i === 0
                  ? "lg:col-span-7 lg:row-span-2"
                  : i === 1 || i === 2
                  ? "lg:col-span-5"
                  : "lg:col-span-6"
              }
            >
              <DestinationCard d={d} large={i === 0} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DestinationCard({ d, large }: { d: (typeof DESTINATIONS)[number]; large?: boolean }) {
  return (
    <Link
      to="/destinations/$slug"
      params={{ slug: d.slug }}
      className="group block relative overflow-hidden bg-ink rounded-sm h-full"
    >
      <div
        className={`relative ${large ? "aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[540px]" : "aspect-[5/4]"} overflow-hidden`}
      >
        <img
          src={d.image}
          alt={`${d.name} taxi service and pilgrimage guide`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
          style={{ objectPosition: d.objectPosition ?? "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
        <div className="absolute top-5 left-5 right-5 flex justify-between items-start text-ivory">
          <span className="eyebrow text-gold/95">{d.region}</span>
          <span className="text-[11px] uppercase tracking-[0.16em] bg-ink/55 backdrop-blur-sm px-2.5 py-1 rounded-sm text-ivory/90">
            {d.distanceKm} km from Kokkada
          </span>
        </div>
        <div className="absolute bottom-6 left-6 right-6 text-ivory">
          <h3
            className={`font-serif ${large ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"} leading-[1.06] text-balance`}
          >
            {d.name}
          </h3>
          <p className="mt-2.5 text-ivory/80 text-sm max-w-md leading-relaxed">{d.excerpt}</p>
          <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-gold uppercase tracking-[0.18em]">
            Timings &amp; Taxi Guide <ArrowUpRight className="size-3.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}

function DistanceGuideSection() {
  return (
    <section className="py-20 bg-sand/35 border-y border-ink/8">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Quick Distance Reference"
            title="Key temple & airport taxi distances."
            subtitle="Real road distances and drive times across the Dharmasthala – Southadka Gante Ganapathi – Kukke Subramanya belt."
          />
          <Link
            to="/taxi"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:text-ink shrink-0"
          >
            All Taxi Corridors <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 overflow-x-auto bg-card border border-ink/10 rounded-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-ink/10 bg-sand/40 text-[11px] uppercase tracking-[0.16em] text-ink/60">
                <th className="py-3.5 px-5 font-semibold">Route</th>
                <th className="py-3.5 px-5 font-semibold">Distance</th>
                <th className="py-3.5 px-5 font-semibold">Cab Time</th>
                <th className="py-3.5 px-5 font-semibold">Highlights</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/8">
              {DISTANCE_MATRIX.map((row) => (
                <tr key={row.route} className="hover:bg-sand/20 transition-colors">
                  <td className="py-3.5 px-5 font-medium text-ink">
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="size-3.5 text-saffron shrink-0" />
                      {row.route}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-ink/80 tabular-nums whitespace-nowrap">
                    {row.distanceKm} km
                  </td>
                  <td className="py-3.5 px-5 text-ink/80 whitespace-nowrap">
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
  );
}

function Pillars() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Family-Safe Local Drivers",
      body: "Veteran Kokkada drivers who know every Western Ghats curve — courteous, patient, and fluent in temple etiquette.",
    },
    {
      icon: MapPin,
      title: "Right at the Center",
      body: "Based in Kokkada — 3 km from Gante Ganapathi, 25 km from Dharmasthala, and 35 km from Kukke Subramanya.",
    },
    {
      icon: Users,
      title: "Built for Elders & Sevas",
      body: "Whether it's Sarpa Samskara at Kukke or Annadana at Dharmasthala, we never rush your family's darshan.",
    },
    {
      icon: Phone,
      title: "Direct Owner Support",
      body: "Speak directly with founder Vishwanath A on call or WhatsApp — zero call centers, zero hidden commissions.",
    },
  ];
  return (
    <section className="bg-ivory py-24 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div {...fade}>
          <SectionHeading
            eyebrow="Why families choose us"
            title="A pilgrimage is not a transaction. It is a duty held in trust."
            subtitle="Serving families across Dakshina Kannada and Coastal Karnataka since 1994."
          />
        </motion.div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10 border border-ink/10">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              className="bg-card p-8"
            >
              <it.icon className="size-6 text-saffron" />
              <h3 className="mt-5 font-serif text-xl md:text-2xl text-ink leading-tight">
                {it.title}
              </h3>
              <p className="mt-3 text-ink/65 text-sm leading-relaxed">{it.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-sand/30 border-t border-ink/8">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div {...fade}>
          <SectionHeading
            eyebrow="Voices from the road"
            title="Three generations. One driver. One temple at a time."
            align="center"
          />
        </motion.div>
        <div className="mt-14 grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-card border border-ink/10 p-7 rounded-sm flex flex-col justify-between"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-saffron">{t.trip}</p>
                <blockquote className="mt-4 font-serif text-[19px] leading-[1.45] text-ink">
                  “{t.text}”
                </blockquote>
              </div>
              <figcaption className="mt-6 pt-4 border-t border-ink/10 text-[12px] uppercase tracking-[0.16em] text-ink/60">
                {t.name} · <span className="text-saffron">{t.place}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="bg-sand/45 border-t border-ink/8">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-24 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7">
          <span className="eyebrow text-gold-deep">24/7 Booking Helpline</span>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl leading-[1.08] text-ink text-balance">
            Tell us the temple. We will hold the road, the rest stops, and the timing of the aarti.
          </h2>
        </div>
        <div className="md:col-span-5 flex md:justify-end">
          <div className="flex flex-col gap-3 w-full md:max-w-xs">
            <a
              href={SITE.whatsappHref()}
              target="_blank"
              rel="noreferrer"
              className="bg-forest text-ivory hover:bg-forest/90 transition-colors px-6 py-4 text-sm font-medium rounded-sm text-center inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="size-4" /> WhatsApp Us
            </a>
            <Link
              to="/contact"
              className="bg-maroon text-ivory hover:bg-maroon/90 transition-colors px-6 py-4 text-sm font-medium rounded-sm text-center inline-flex items-center justify-center gap-2"
            >
              <Mail className="size-4" /> Send an enquiry
            </Link>
            <a
              href={SITE.phoneHref}
              className="border border-ink/15 bg-ivory text-ink hover:bg-ink/5 transition-colors px-6 py-4 text-sm font-medium rounded-sm text-center inline-flex items-center justify-center gap-2"
            >
              <Phone className="size-4 text-saffron" /> {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
