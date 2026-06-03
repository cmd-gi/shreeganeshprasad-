import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, Clock, MapPin, Calendar } from "lucide-react";
import { DESTINATIONS, SITE, type Destination } from "@/data/site";

const SITE_URL = "https://shreeganeshprasad.in";

export const Route = createFileRoute("/destinations/$slug")({
  loader: ({ params }): { dest: Destination } => {
    const dest = DESTINATIONS.find((d) => d.slug === params.slug);
    if (!dest) throw notFound();
    return { dest };
  },
  head: ({ loaderData }) => {
    const d = loaderData?.dest;
    if (!d) return { meta: [{ title: `Destination — ${SITE.name}` }] };
    const canonicalUrl = `${SITE_URL}/destinations/${d.slug}`;
    const seoTitle = `${d.name} Yatra & Taxi Booking — ${SITE.name}`;
    const seoDesc = `Book a taxi to ${d.name} from Belthangady or Kokkada. ${d.excerpt} Shree Ganesh Prasad Tours & Travels offers standard Ertiga, Innova, and Tempo Travellers.`;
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
      links: [
        { rel: "canonical", href: canonicalUrl },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristAttraction",
            "@id": `${canonicalUrl}/#attraction`,
            name: d.name,
            description: d.story[0] ?? d.excerpt,
            url: canonicalUrl,
            image: d.image,
            address: {
              "@type": "PostalAddress",
              addressRegion: d.region,
              addressCountry: "IN",
            },
            touristType: ["Pilgrim", "Religious traveller"],
            isAccessibleForFree: true,
            publicAccess: true,
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="pt-40 pb-32 text-center px-5">
      <h1 className="font-serif text-4xl text-ink">Destination not found</h1>
      <Link to="/destinations" className="mt-6 inline-block text-saffron">
        Back to all destinations
      </Link>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="pt-40 pb-32 text-center px-5">
      <h1 className="font-serif text-3xl text-ink">Something went wrong</h1>
      <button onClick={reset} className="mt-6 text-saffron">Try again</button>
    </div>
  ),
  component: DestinationPage,
});

function DestinationPage() {
  const { dest: d } = Route.useLoaderData() as { dest: Destination };

  return (
    <article>
      <section className="relative h-[75svh] min-h-[520px] pt-20">
        <img
          src={d.image}
          alt={d.name}
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: d.objectPosition ?? "center" }}
          width={1600}
          height={1800}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
        <div className="relative max-w-7xl mx-auto px-5 md:px-8 h-full flex flex-col justify-end pb-12 md:pb-20 text-ivory">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-ivory/75 text-[12px] uppercase tracking-[0.2em] mb-8 hover:text-gold"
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
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-4 font-serif text-5xl md:text-7xl leading-[0.98] text-balance max-w-3xl"
          >
            {d.name}
          </motion.h1>
          <p className="mt-4 text-ivory/70 max-w-xl">{d.excerpt}</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          {d.story.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="font-serif text-[20px] md:text-[24px] leading-[1.5] text-ink mb-7 first:first-letter:text-6xl first:first-letter:font-serif first:first-letter:text-maroon first:first-letter:float-left first:first-letter:mr-3 first:first-letter:leading-[0.85] first:first-letter:mt-1.5"
            >
              {p}
            </motion.p>
          ))}
        </div>

        <aside className="lg:col-span-4 lg:col-start-9 lg:sticky lg:top-28 self-start">
          <div className="border border-ink/10 p-7 bg-sand/30 rounded-sm">
            <p className="eyebrow text-gold-deep mb-5">At a glance</p>
            <Detail icon={MapPin} label="Region" value={d.region} />
            <Detail icon={MapPin} label="From Kokkada" value={`${d.distanceKm} km · ${d.duration}`} />
            <Detail icon={Clock} label="Darshan timings" value={d.timings} />
            <Detail icon={Calendar} label="Best time to visit" value={d.bestTime} />

            <p className="eyebrow text-gold-deep mt-7 mb-3">Highlights</p>
            <ul className="space-y-2 text-sm text-ink/75">
              {d.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="text-saffron mt-1.5">·</span> {h}
                </li>
              ))}
            </ul>

            <a
              href={SITE.whatsappHref(`Namaste, I want to plan a yatra to ${d.name}.`)}
              target="_blank"
              rel="noreferrer"
              className="mt-7 block bg-maroon text-ivory text-center py-3.5 text-[13px] font-medium rounded-sm hover:bg-ink transition"
            >
              Enquire about this temple
            </a>
          </div>
        </aside>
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
        <div className="text-sm text-ink/85 mt-0.5">{value}</div>
      </div>
    </div>
  );
}