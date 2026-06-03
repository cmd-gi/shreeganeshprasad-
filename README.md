# Shree Ganesh Prasad Tours & Travels

> **The Quiet Path to Devotion** — Family-trusted pilgrimage travel across Coastal Karnataka since 1994.

A modern, lightning-fast pilgrimage travel website for **Shree Ganesh Prasad Tours & Travels**, Kokkada, Karnataka. Built with TanStack Start (SSR), Tailwind CSS v4, and a fully optimized SEO stack.

---

## 🛕 About

[Shree Ganesh Prasad Tours & Travels](https://shreeganeshprasad.in) has been guiding families across the sacred temples of Coastal Karnataka for over 30 years — from the gopuram at Dharmasthala to the mist of Kukke Subramanya, from Murudeshwar's sea-facing Shiva to the island shrine at Kateel.

**Contact:** +91 94812 66777 · yatra@shreeganeshprasad.in  
**Location:** Kokkada, Belthangady Taluk, Dakshina Kannada, Karnataka 574198

---

## ✨ Features

- ⚡ **Lightning fast** — WebP images (60–95% smaller than JPEG), `fetchpriority="high"` on LCP hero
- 🗺️ **7 sacred destinations** — Dharmasthala, Kukke Subramanya, Murudeshwar, Kateel, Southadka, Mangaladevi, Kollur
- 📦 **Curated packages** — Day trips to 4-day Arabian Sea Yatra circuits
- 🚗 **Fleet page** — Jeep, Ertiga, Etios with animated vehicle showcase
- 📞 **WhatsApp-first contact** — Pre-filled enquiry form opening directly in WhatsApp
- 🌙 **Dark mode** support
- 🔍 **Full SEO** — Canonical URLs, Open Graph, Twitter Card, JSON-LD structured data on every page
- 🗺️ **Sitemap + robots.txt** — For Google indexing
- 📱 **PWA manifest** — Mobile installability

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [TanStack Start](https://tanstack.com/start) (SSR/React) |
| Routing | TanStack Router (file-based) |
| Styling | Tailwind CSS v4 + custom design tokens |
| Animations | Motion (Framer Motion v12) |
| Build | Vite 7 + ESBuild |
| Package Manager | Bun |
| Deployment | Cloudflare (via Nitro) |

---

## 🚀 Getting Started

```bash
# Install dependencies
bun install

# Start dev server
npm run dev
# → http://localhost:8080
```

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📁 Project Structure

```
src/
├── assets/           # Images (WebP optimized)
│   └── local/        # User-uploaded local images
├── components/
│   ├── site/         # SiteHeader, SiteFooter, FloatingContact
│   └── ui/           # shadcn/ui component library
├── data/
│   └── site.ts       # All content: destinations, packages, fleet, testimonials
├── routes/
│   ├── __root.tsx    # Root layout, global SEO head
│   ├── index.tsx     # Homepage
│   ├── destinations/ # Temple destination pages
│   ├── packages.tsx  # Yatra package listings
│   ├── fleet.tsx     # Vehicle showcase
│   ├── about.tsx     # Founder story
│   └── contact.tsx   # WhatsApp enquiry form
└── styles.css        # Tailwind v4 design system
public/
├── sitemap.xml       # Google sitemap
├── robots.txt        # Crawler instructions
└── manifest.json     # PWA manifest
```

---

## 🎨 Design System

The site uses a **brochure-warm pilgrimage** palette built in oklch:

| Token | Color | Use |
|---|---|---|
| `--ivory` | `oklch(0.965 0.006 80)` | Warm white background |
| `--ink` | `oklch(0.260 0.008 260)` | Deep charcoal text |
| `--saffron` | `oklch(0.690 0.165 48)` | Sacred orange — primary CTA |
| `--gold` | `oklch(0.745 0.080 80)` | Muted sand gold — accents |
| `--forest` | `oklch(0.490 0.045 150)` | Forest green — WhatsApp |

Fonts: **Sora** (headings) · **Inter** (body) · **Cormorant Garamond** (editorial italics)

---

## 🔍 SEO Implementation

Every page includes:
- `<link rel="canonical">` — unique per page
- Full **Open Graph** tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`)
- **Twitter Card** (`summary_large_image`)
- **JSON-LD Structured Data**:
  - Homepage: `TravelAgency` + `LocalBusiness` + `WebSite` with SearchAction
  - Destinations: `TouristAttraction` per temple
  - Fleet: `Service` with `OfferCatalog`
  - Packages: `ItemList` of `TouristTrip`
  - Contact: `ContactPage` + `LocalBusiness` with geo coordinates
- **Geo meta tags**: `geo.region: IN-KA`, `geo.placename: Kokkada, Karnataka`
- `/sitemap.xml` and `/robots.txt`

---

## 📸 Image Strategy

Images are stored as **compressed WebP** in `src/assets/` (Vite bundles and hashes them):

| File | Original | Compressed | Saved |
|---|---|---|---|
| Hero (Dharmasthala) | 1.7 MB | 135 KB | **92%** |
| Fleet Etios | 1.9 MB | 97 KB | **95%** |
| Destinations | 490–690 KB | 125–285 KB | **60–82%** |

For production, consider migrating to **Cloudinary** free tier for on-the-fly resizing and automatic format negotiation (AVIF for modern browsers).

---

## 📄 License

Private — © 2026 Shree Ganesh Prasad Tours & Travels, Kokkada.

---

*Built with devotion. May every yatra be blessed.* 🙏
