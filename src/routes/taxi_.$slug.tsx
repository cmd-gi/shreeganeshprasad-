import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { InteractiveYatraPlanner } from "@/components/site/InteractiveYatraPlanner";
import { FaqSection } from "@/components/site/FaqSection";
import { PACKAGES, SITE, SITE_URL, TAXI_ROUTES, type TaxiRoute } from "@/data/site";

export const Route = createFileRoute("/taxi_/$slug")({
  loader: ({ params }): { routeData: TaxiRoute } => {
    const routeData = TAXI_ROUTES.find((r) => r.slug === params.slug);
    if (!routeData) throw notFound();
    return { routeData };
  },
  head: ({ loaderData }) => {
    const r = loaderData?.routeData;
    if (!r) return { meta: [{ title: `Taxi Service — ${SITE.name}` }] };
    const canonicalUrl = `${SITE_URL}/taxi/${r.slug}`;
    return {
      meta: [
        { title: r.metaTitle },
        { name: "description", content: r.metaDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:title", content: r.metaTitle },
        { property: "og:description", content: r.metaDescription },
        { property: "og:image", content: r.image },
        { name: "twitter:title", content: r.metaTitle },
        { name: "twitter:description", content: r.metaDescription },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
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
                  { "@type": "ListItem", position: 3, name: r.title, item: canonicalUrl },
                ],
              },
              {
                "@type": "Service",
                "@id": `${canonicalUrl}/#service`,
                name: r.title,
                serviceType: "Taxi Service",
                description: r.directAnswer,
                provider: {
                  "@type": "TaxiService",
                  "@id": `${SITE_URL}/#business`,
                  name: SITE.name,
                  telephone: SITE.phone,
                },
                areaServed: {
                  "@type": "AdministrativeArea",
                  name: "Dakshina Kannada, Karnataka",
                },
              },
              {
                "@type": "FAQPage",
                mainEntity: r.faqs.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: f.a,
                  },
                })),
              },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="pt-40 pb-32 text-center px-5">
      <h1 className="font-serif text-4xl text-ink">Taxi route not found</h1>
      <Link to="/taxi" className="mt-6 inline-block text-saffron underline">
        View all taxi routes
      </Link>
    </div>
  ),
  component: TaxiRoutePage,
});

function TaxiRoutePage() {
  const { routeData: r } = Route.useLoaderData() as { routeData: TaxiRoute };
  const relatedPackages = PACKAGES.filter((p) => r.relatedPackageSlugs.includes(p.slug));
  const otherRoutes = TAXI_ROUTES.filter((x) => x.slug !== r.slug);

  return (
    <article className="pt-20">
      {/* Hero Banner */}
      <section className="relative bg-ink text-ivory overflow-hidden">
        <img
          src={r.image}
          alt={r.title}
          className="absolute inset-0 size-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/60" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-22">
          <Link
            to="/taxi"
            className="inline-flex items-center gap-2 text-ivory/75 text-[11px] uppercase tracking-[0.2em] hover:text-gold transition-colors"
          >
            <ArrowLeft className="size-3.5" /> All Taxi Routes
          </Link>

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="block mt-6 eyebrow text-gold"
          >
            {r.eyebrow}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-3 font-serif text-4xl md:text-6xl leading-[1.02] max-w-4xl text-balance"
          >
            {r.h1}
          </motion.h1>

          <p className="mt-5 text-ivory/80 text-base md:text-lg leading-relaxed max-w-2xl">
            {r.heroSummary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={SITE.whatsappHref(`Namaste! I'd like to book a cab for: ${r.title}.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3.5 text-sm font-medium rounded-sm hover:brightness-110 transition"
            >
              <MessageCircle className="size-4" /> Book on WhatsApp
            </a>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 bg-gold text-ink px-6 py-3.5 text-sm font-medium rounded-sm hover:brightness-105 transition"
            >
              <Phone className="size-4" /> Call {SITE.phone}
            </a>
          </div>

          {/* Key Stats Strip */}
          <div className="mt-10 pt-8 border-t border-ivory/15 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {r.keyStats.map((st) => (
              <div key={st.label}>
                <div className="text-[10px] uppercase tracking-[0.18em] text-gold/85">
                  {st.label}
                </div>
                <div className="mt-1 font-serif text-xl md:text-2xl text-ivory">
                  {st.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Answer-First Summary Card (for Quick Readers, Google Featured Snippets & AI Engines) */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="border-l-4 border-saffron bg-sand/40 p-6 md:p-8 rounded-r-sm">
          <p className="eyebrow text-gold-deep">Quick Service Overview</p>
          <p className="mt-2.5 text-ink/85 text-base leading-relaxed">{r.directAnswer}</p>
        </div>

        {/* Popular Drops & Why Us */}
        <div className="mt-14 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl md:text-3xl text-ink">
              Popular Drops &amp; Route Timings
            </h2>
            <div className="mt-5 overflow-x-auto border border-ink/12 rounded-sm bg-card">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-ink/10 bg-sand/35 text-[11px] uppercase tracking-[0.15em] text-ink/60">
                    <th className="py-3 px-4 font-semibold">Destination</th>
                    <th className="py-3 px-4 font-semibold">Distance</th>
                    <th className="py-3 px-4 font-semibold">Time</th>
                    <th className="py-3 px-4 font-semibold">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/8">
                  {r.popularDrops.map((d) => (
                    <tr key={d.destination} className="hover:bg-sand/15">
                      <td className="py-3.5 px-4 font-medium text-ink">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-3.5 text-saffron shrink-0" />
                          {d.destination}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-ink/80 tabular-nums whitespace-nowrap">
                        {d.distance}
                      </td>
                      <td className="py-3.5 px-4 text-ink/80 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="size-3.5 text-gold-deep" /> {d.time}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-ink/65">{d.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-ink/12 bg-card p-6 md:p-8 rounded-sm h-full">
              <div className="inline-flex items-center gap-2 text-saffron eyebrow">
                <ShieldCheck className="size-4" /> Why Book With Us
              </div>
              <h2 className="mt-3 font-serif text-2xl text-ink">
                Local drivers since {SITE.established}
              </h2>
              <ul className="mt-5 space-y-3.5 text-sm text-ink/75 leading-relaxed">
                {r.whyUs.map((pt) => (
                  <li key={pt} className="flex gap-2.5">
                    <Check className="size-4 text-saffron shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 pt-5 border-t border-ink/10 text-xs text-ink/60">
                Languages spoken: {SITE.languages.join(" · ")}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-configured Interactive Yatra Planner */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16">
        <InteractiveYatraPlanner
          defaultPickup={r.defaultPickup}
          defaultTemples={r.defaultTemples}
          heading={`Customize Your ${r.shortTitle} Trip`}
        />
      </section>

      {/* Related Packages */}
      {relatedPackages.length > 0 && (
        <section className="bg-sand/35 py-16 border-t border-ink/8">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="eyebrow text-gold-deep">Recommended Circuits</span>
                <h2 className="mt-2 font-serif text-3xl text-ink">
                  Popular Packages on This Route
                </h2>
              </div>
              <Link
                to="/packages"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:text-ink"
              >
                All 9 Packages <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <div className="mt-8 grid md:grid-cols-2 gap-6">
              {relatedPackages.map((p) => (
                <div key={p.slug} className="bg-card border border-ink/10 p-6 md:p-7 rounded-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow text-saffron">
                      {p.days === 0 ? "Custom" : `${p.days} ${p.days === 1 ? "Day" : "Days"}`} · {p.distanceNote}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-2xl text-ink">{p.name}</h3>
                  <p className="mt-2 text-sm text-ink/65 leading-relaxed">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={SITE.whatsappHref(`Namaste, I'd like to book the "${p.name}" package.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 bg-maroon text-ivory px-4 py-2.5 text-xs font-medium rounded-sm hover:bg-ink transition"
                    >
                      Enquire on WhatsApp <ArrowUpRight className="size-3.5" />
                    </a>
                    <Link
                      to="/packages"
                      className="inline-flex items-center gap-1.5 border border-ink/15 text-ink px-4 py-2.5 text-xs font-medium rounded-sm hover:bg-ink/5 transition"
                    >
                      View full itinerary
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Route FAQs */}
      <FaqSection
        eyebrow="Route Questions"
        title={`${r.shortTitle} — FAQs`}
        items={r.faqs}
      />

      {/* Internal Cross-Links to Other Taxi Corridors */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14 border-t border-ink/8">
        <p className="eyebrow text-gold-deep">Nearby Taxi Corridors</p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {otherRoutes.map((o) => (
            <Link
              key={o.slug}
              to="/taxi/$slug"
              params={{ slug: o.slug }}
              className="inline-flex items-center gap-1.5 border border-ink/12 bg-card px-4 py-2.5 text-xs font-medium text-ink hover:border-saffron hover:text-maroon rounded-sm transition-colors"
            >
              {o.title} <ArrowUpRight className="size-3.5 text-saffron" />
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
