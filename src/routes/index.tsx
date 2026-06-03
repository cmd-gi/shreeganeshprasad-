import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, MapPin, Phone, ShieldCheck, Users, ChevronLeft, ChevronRight, MessageCircle, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { SectionHeading } from "@/components/site/SectionHeading";
import { DESTINATIONS, IMAGES, PACKAGES, SITE, TESTIMONIALS } from "@/data/site";
import heroDharmasthalaReal from "@/assets/local/hero-dharmasthala-real.webp";

const SITE_URL = "https://shreeganeshprasad.in";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Taxi Service & Travel Agency near Dharmasthala & Belthangady — ${SITE.name}` },
      {
        name: "description",
        content:
          "Affordable and reliable taxi service & travel agency in Belthangady and near Dharmasthala. We offer cab bookings, local sightseeing, and temple tour packages.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:title", content: `Taxi Service & Travel Agency near Dharmasthala & Belthangady` },
      { property: "og:description", content: "Reliable taxi service and travel agency in Belthangady & near Dharmasthala. Book cabs, airport transfers, and temple tours with local drivers." },
      { property: "og:image", content: IMAGES.heroTemple },
      { name: "twitter:title", content: `Taxi Service & Travel Agency near Dharmasthala & Belthangady` },
      { name: "twitter:description", content: "Affordable cab bookings, local sightseeing, and temple tour packages in Belthangady & near Dharmasthala." },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: SITE.name,
          url: SITE_URL,
          description: "Pilgrimage travel service covering the sacred temples of Coastal Karnataka.",
          potentialAction: {
            "@type": "SearchAction",
            target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/destinations?q={search_term_string}` },
            "query-input": "required name=search_term_string",
          },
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
  transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as const },
};

function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <LocalServices />
      <FeaturedDestinations />
      <PackagesStrip />
      <Testimonials />
      <ClosingCta />
    </>
  );
}

function Hero() {
  const slides = [
    {
      src: heroDharmasthalaReal,
      name: "Sri Kshetra Dharmasthala",
      region: "Coastal Karnataka",
      caption: "The temple at dawn — where the lamp meets the river.",
      pos: "center",
    },
    ...DESTINATIONS.slice(0, 5).map((d) => ({
      src: d.image,
      name: d.name,
      region: d.region,
      caption: d.excerpt,
      pos: d.objectPosition ?? "center",
    })),
  ];
  const [emblaRef, embla] = useEmblaCarousel(
    { loop: true, duration: 40 },
    [Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })],
  );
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
    <section className="relative mt-16 md:mt-20 h-[calc(100svh-4rem)] md:h-[calc(100svh-5rem)] grid md:grid-cols-12 gap-0 overflow-hidden">
      <div className="md:col-span-5 px-5 md:px-10 lg:px-16 py-8 md:py-10 flex flex-col justify-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-5 font-serif text-[40px] leading-[0.98] md:text-[56px] lg:text-[68px] text-ink tracking-[-0.02em]"
        >
          The quiet path<br />
          <span className="italic text-maroon">to devotion.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-5 max-w-md text-ink/65 text-[14px] md:text-[15px] leading-relaxed"
        >
          From the gopuram at Dharmasthala to the mist of Kukke Subramanya — we drive your
          family through the sacred geography of Coastal Karnataka with the patience a
          pilgrimage deserves.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 flex flex-wrap gap-3"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-maroon text-ivory px-6 py-3.5 text-[13px] font-medium rounded-sm hover:bg-ink transition-colors"
          >
            Plan Your Yatra <ArrowUpRight className="size-4" />
          </Link>
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 border border-ink/15 text-ink px-6 py-3.5 text-[13px] font-medium rounded-sm hover:bg-ink/5 transition-colors"
          >
            View Packages
          </Link>
        </motion.div>

        <div className="mt-8 pt-6 border-t border-ink/10 grid grid-cols-3 gap-4 max-w-md">
          <Stat n="30+" label="Years of yatra" />
          <Stat n="12" label="Sacred destinations" />
          <Stat n="100%" label="Family-safe drivers" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
        className="md:col-span-7 relative min-h-[50svh] md:min-h-0 md:h-full"
      >
        <div className="absolute inset-0 overflow-hidden" ref={emblaRef}>
          <div className="flex h-full">
            {slides.map((s, i) => (
              <div key={i} className="relative min-w-0 flex-[0_0_100%] h-full">
                <img
                  src={s.src}
                  alt={s.caption}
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
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink/45 via-ink/10 to-transparent" />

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
            <span className="eyebrow text-gold/90">{slides[selected]?.region}</span>
            <h3 className="mt-2 font-serif text-2xl md:text-3xl leading-[1.1] text-ivory">
              {slides[selected]?.name}
            </h3>
            <p className="mt-2 font-serif italic text-[13px] md:text-sm text-ivory/80 leading-snug">
              {slides[selected]?.caption}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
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
      <div className="font-serif text-3xl text-ink">{n}</div>
      <div className="text-[11px] uppercase tracking-[0.15em] text-ink/50 mt-1">{label}</div>
    </div>
  );
}

function Pillars() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Family-Safe Drivers",
      body: "Veteran wheelmen who know every ghat turn — courteous, patient, fluent in temple etiquette.",
    },
    {
      icon: MapPin,
      title: "Local Pilgrim Knowledge",
      body: "Three decades on these roads. We know the right darshan window, the right meal stop, the right shortcut.",
    },
    {
      icon: Users,
      title: "Built for Multi-Gen Travel",
      body: "Elders, toddlers, and everyone between — vehicles, schedules, and stops chosen for everyone's comfort.",
    },
    {
      icon: Phone,
      title: "One WhatsApp Away",
      body: "From the first enquiry to the safe drop-off — a single line of contact, always answered.",
    },
  ];
  return (
    <section className="bg-sand/40 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div {...fade}>
          <SectionHeading
            eyebrow="Why families choose us"
            title="A pilgrimage is not a transaction. It is a duty held in trust."
            subtitle="We carry your family across the sacred geography of the Coast — with the same care a temple priest carries the lamp at evening aarti."
          />
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-ivory p-8 md:p-10"
            >
              <it.icon className="size-6 text-saffron" />
              <h3 className="mt-6 font-serif text-2xl text-ink leading-tight">{it.title}</h3>
              <p className="mt-3 text-ink/65 text-sm leading-relaxed">{it.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocalServices() {
  const services = [
    {
      title: "Taxi Service near Dharmasthala",
      description: "Conveniently located just 25 km from Sri Kshetra Dharmasthala, we provide direct cab rentals, temple drop-offs, and custom day-trips. Perfect for families looking for a safe, reliable taxi travel agency near Dharmasthala.",
    },
    {
      title: "Car Rentals & Cab Booking in Belthangady",
      description: "We serve the entire Belthangady Taluk, providing local and outstation cab booking services. Our well-maintained fleet includes Ertiga, Toyota Innova Crysta, and Tempo Travellers to suit groups of all sizes.",
    },
    {
      title: "Coastal Karnataka Tour Packages",
      description: "Custom pilgrimage itineraries to major shrines including Kukke Subramanya, Mangalore, Kateel, Kollur Mookambika, Murudeshwar, Udupi, and Gokarna. Seamless travel with experienced local drivers who know the roads.",
    },
  ];

  return (
    <section className="py-20 bg-ivory border-t border-ink/5">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div {...fade}>
          <SectionHeading
            eyebrow="Local Travel Solutions"
            title="Professional Taxi & Travel Agency Services"
            subtitle="Based in Kokkada, Belthangady Taluk, we are strategically positioned to serve all your travel and transport requirements near Dharmasthala and across Coastal Karnataka."
          />
        </motion.div>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border border-ink/10 p-6 md:p-8 rounded-sm hover:border-gold/50 transition-colors"
            >
              <h3 className="font-serif text-xl md:text-2xl text-ink leading-tight">{s.title}</h3>
              <p className="mt-4 text-ink/65 text-sm md:text-base leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedDestinations() {
  const featuredSlugs = ["dharmasthala", "kukke-subramanya", "southadka", "murudeshwar", "kateel"];
  const featured = featuredSlugs
    .map((slug) => DESTINATIONS.find((d) => d.slug === slug)!)
    .filter(Boolean);
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div {...fade} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="The sacred circuit"
            title="Seven temples. One coast. One quiet road."
          />
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-sm font-medium text-saffron group"
          >
            All destinations
            <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
          {featured.map((d, i) => (
            <motion.div
              key={d.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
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
      className="group block relative overflow-hidden bg-ink"
    >
      <div className={`relative ${large ? "aspect-[4/5] lg:aspect-[5/6]" : "aspect-[5/4]"} overflow-hidden`}>
        <img
          src={d.image}
          alt={d.name}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
          style={{ objectPosition: d.objectPosition ?? "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
        <div className="absolute top-5 left-5 right-5 flex justify-between items-start text-ivory">
          <span className="eyebrow text-gold/90">{d.region}</span>
          <span className="eyebrow text-ivory/60">{d.distanceKm} km</span>
        </div>
        <div className="absolute bottom-6 left-6 right-6 text-ivory">
          <h3 className={`font-serif ${large ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl"} leading-[1.05] text-balance`}>
            {d.name}
          </h3>
          <p className="mt-3 text-ivory/75 text-sm max-w-md leading-relaxed">{d.excerpt}</p>
          <div className="mt-5 inline-flex items-center gap-1.5 text-[12px] text-gold uppercase tracking-[0.18em]">
            Read the story <ArrowUpRight className="size-3.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}

function PackagesStrip() {
  return (
    <section className="bg-ink text-ivory py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.08]">
        <img src={IMAGES.storyOfferings} alt="" className="size-full object-cover" />
      </div>
      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          <motion.div {...fade} className="lg:col-span-5">
            <span className="eyebrow text-gold">Curated yatras</span>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl leading-[1.05] text-balance">
              Routes already walked, ready when you are.
            </h2>
            <p className="mt-6 text-ivory/65 leading-relaxed max-w-md">
              Three decades of pilgrim feedback shaped these journeys. Or tell us your temples
              and we'll route the road just for you.
            </p>
            <Link
              to="/packages"
              className="mt-10 inline-flex items-center gap-2 bg-gold text-ink px-6 py-3.5 text-[13px] font-medium rounded-sm hover:brightness-105 transition"
            >
              All packages <ArrowUpRight className="size-4" />
            </Link>
          </motion.div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-ivory/10">
            {PACKAGES.slice(0, 4).map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                className="bg-ink p-7 md:p-8"
              >
                <div className="flex items-baseline justify-between">
                  <span className="eyebrow text-gold/80">
                    {p.days === 0 ? "Custom" : `${p.days} ${p.days === 1 ? "Day" : "Days"}`}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl text-ivory leading-tight">{p.name}</h3>
                <p className="mt-1.5 text-gold/70 text-[13px] italic">{p.tagline}</p>
                <p className="mt-4 text-ivory/55 text-sm leading-relaxed">{p.summary}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div {...fade}>
          <SectionHeading
            eyebrow="Voices from the road"
            title="Three generations. One driver. One temple at a time."
            align="center"
          />
        </motion.div>
        <div className="mt-16 grid md:grid-cols-3 gap-8 md:gap-10">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="border-t border-ink/15 pt-7"
            >
              <p className="text-gold-deep font-serif text-3xl leading-none">"</p>
              <blockquote className="mt-4 font-serif text-[20px] md:text-[22px] leading-[1.4] text-ink text-balance">
                {t.text}
              </blockquote>
              <figcaption className="mt-6 text-[12px] uppercase tracking-[0.18em] text-ink/55">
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
    <section className="bg-sand/40">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7">
          <span className="eyebrow text-gold-deep">A note from us</span>
          <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-[1.1] text-ink text-balance">
            Tell us the temple. We will hold the rest — the road, the rest stops, the timing of the aarti.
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
              className="border border-ink/15 text-ink hover:bg-ink/5 transition-colors px-6 py-4 text-sm font-medium rounded-sm text-center inline-flex items-center justify-center gap-2"
            >
              <Phone className="size-4" /> {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}