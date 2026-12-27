import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { DESTINATIONS, PACKAGES, SITE } from "@/data/site";

const SITE_URL = "https://shreeganeshprasad.in";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Plan Your Yatra — ${SITE.name}` },
      {
        name: "description",
        content:
          "Plan a pilgrimage from Kokkada. WhatsApp, call, or send an enquiry — Shree Ganesh Prasad Tours will route the road for your family across Coastal Karnataka.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/contact` },
      { property: "og:title", content: `Plan Your Yatra — ${SITE.name}` },
      { property: "og:description", content: "WhatsApp or call us — we'll plan your pilgrimage to Dharmasthala, Kukke Subramanya, Murudeshwar and all sacred temples of Coastal Karnataka." },
      { name: "twitter:title", content: "Plan Your Yatra — Shree Ganesh Prasad Tours" },
      { name: "twitter:description", content: "WhatsApp or call — we'll route your family's pilgrimage across Coastal Karnataka." },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/contact` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${SITE_URL}/contact/#page`,
          url: `${SITE_URL}/contact`,
          name: "Contact Shree Ganesh Prasad Tours & Travels",
          description: "Plan a pilgrimage from Kokkada. Get in touch via WhatsApp, call, or enquiry form.",
          mainEntity: {
            "@type": "LocalBusiness",
            "@id": `${SITE_URL}/#business`,
            name: SITE.name,
            telephone: SITE.phone,
            email: SITE.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Kokkada",
              addressLocality: "Belthangady",
              addressRegion: "Karnataka",
              postalCode: "574198",
              addressCountry: "IN",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 12.8547,
              longitude: 75.3672,
            },
            openingHoursSpecification: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
              opens: "06:00",
              closes: "21:00",
            },
          },
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    travellers: "",
    destination: DESTINATIONS[0].name,
    pkg: "Custom",
    when: "",
    note: "",
  });

  const onChange =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      `Namaste! I'd like to plan a yatra with Shree Ganesh Prasad Tours.\n\n` +
      `Name: ${form.name}\n` +
      `Phone: ${form.phone}\n` +
      `Travellers: ${form.travellers}\n` +
      `Destination: ${form.destination}\n` +
      `Package: ${form.pkg}\n` +
      `Preferred dates: ${form.when}\n` +
      `Notes: ${form.note}`;
    window.open(SITE.whatsappHref(msg), "_blank");
    toast.success("Opening WhatsApp", {
      description: "Send the pre-filled message to confirm your enquiry.",
    });
  };

  return (
    <div className="pt-28 md:pt-36 pb-24">
      <section className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <span className="eyebrow text-gold-deep">Plan your yatra</span>
          <h1 className="mt-5 font-serif font-extrabold uppercase text-5xl md:text-7xl text-ink leading-[0.92] text-balance">
            Tell us the temple.<br />
            <span className="text-maroon">We'll hold the road.</span>
          </h1>
          <p className="mt-6 text-ink/70 leading-relaxed">
            Fill the form and we'll respond on WhatsApp within the day — usually within the hour
            during office hours. Or just call. We pick up.
          </p>

          <div className="mt-10 space-y-4">
            <Channel
              icon={MessageCircle}
              label="WhatsApp"
              value={SITE.phone}
              href={SITE.whatsappHref()}
              accent="text-[#25D366]"
            />
            <Channel
              icon={Phone}
              label="Phone"
              value={SITE.phone}
              href={SITE.phoneHref}
              accent="text-saffron"
            />
            <Channel
              icon={Mail}
              label="Email"
              value={SITE.email}
              href={`mailto:${SITE.email}`}
              accent="text-maroon"
            />
            <Channel
              icon={MapPin}
              label="Office"
              value={SITE.address}
              accent="text-forest"
            />
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          onSubmit={onSubmit}
          className="lg:col-span-7 bg-card border border-ink/10 p-7 md:p-10 rounded-sm"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Your name" required>
              <input
                required
                value={form.name}
                onChange={onChange("name")}
                className={inputCls}
                placeholder="Lakshmi Rao"
              />
            </Field>
            <Field label="Phone / WhatsApp" required>
              <input
                required
                value={form.phone}
                onChange={onChange("phone")}
                className={inputCls}
                placeholder="+91 98XXX XXXXX"
              />
            </Field>
            <Field label="Number of travellers">
              <input
                value={form.travellers}
                onChange={onChange("travellers")}
                className={inputCls}
                placeholder="e.g. 4 adults, 1 child"
              />
            </Field>
            <Field label="Preferred dates">
              <input
                value={form.when}
                onChange={onChange("when")}
                className={inputCls}
                placeholder="e.g. 15–17 Nov"
              />
            </Field>
            <Field label="Primary destination">
              <select value={form.destination} onChange={onChange("destination")} className={inputCls}>
                {DESTINATIONS.map((d) => (
                  <option key={d.slug}>{d.name}</option>
                ))}
              </select>
            </Field>
            <Field label="Package">
              <select value={form.pkg} onChange={onChange("pkg")} className={inputCls}>
                {PACKAGES.map((p) => (
                  <option key={p.slug}>{p.name}</option>
                ))}
              </select>
            </Field>
          </div>

          <div className="mt-5">
          <Field label="Notes (elders, dietary needs, special requests)">
            <textarea
              value={form.note}
              onChange={onChange("note")}
              rows={4}
              className={`${inputCls} resize-none`}
              placeholder="Tell us anything that will make the journey smoother."
            />
          </Field>
          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-maroon text-ivory py-4 text-sm font-medium rounded-sm hover:bg-ink transition flex items-center justify-center gap-2"
          >
            <MessageCircle className="size-4" /> Send via WhatsApp
          </button>

          <p className="mt-4 text-[11px] text-ink/50 text-center leading-relaxed">
            By submitting, your enquiry opens in WhatsApp with all details pre-filled. No data is
            stored on this website.
          </p>
        </motion.form>
      </section>
    </div>
  );
}

const inputCls =
  "w-full bg-ivory border border-ink/15 rounded-sm px-3.5 py-3 text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-saffron focus:ring-1 focus:ring-saffron/40 transition";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] uppercase tracking-[0.18em] text-ink/55 mb-2">
        {label} {required && <span className="text-saffron">*</span>}
      </span>
      {children}
    </label>
  );
}

function Channel({
  icon: Icon,
  label,
  value,
  href,
  accent,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
  accent: string;
}) {
  const inner = (
    <div className="flex items-start gap-4 group">
      <Icon className={`${accent} size-5 mt-0.5 shrink-0`} />
      <div>
        <div className="text-[11px] uppercase tracking-[0.18em] text-ink/50">{label}</div>
        <div className="mt-1 text-ink group-hover:text-saffron transition-colors">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}