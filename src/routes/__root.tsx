import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { FloatingContact } from "@/components/site/FloatingContact";
import { Toaster } from "@/components/ui/sonner";
import { FLEET, PACKAGES, SITE, SITE_URL } from "@/data/site";
import logoAsset from "@/assets/local/sgp-logo.svg";
import { ThemeProvider } from "@/lib/theme";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: `Taxi in Dharmasthala, Kukke Subramanya & Gante Ganapathi — ${SITE.name}`,
      },
      {
        name: "description",
        content:
          "Book 24/7 AC taxi service in Dharmasthala, Kukke Subramanya & Southadka Gante Ganapathi. Shree Ganesh Prasad Tours & Travels (Kokkada, Est. 1994) offers Ertiga, Etios & Tata Sumo Gold cabs, Subrahmanya Road station & Mangalore Airport transfers.",
      },
      { name: "author", content: SITE.name },
      {
        name: "keywords",
        content:
          "taxi in Dharmasthala, taxi in Kukke Subramanya, Gante Ganapathi taxi, Southadka Mahaganapathi taxi, Dharmasthala to Kukke Subramanya cab, Subrahmanya Road railway station taxi, Mangalore airport to Dharmasthala taxi, Belthangady taxi service, Kokkada travels, Coastal Karnataka temple tour packages",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "language", content: "English" },
      { name: "theme-color", content: "#E77A2E" },
      // Geo / Local SEO
      { name: "geo.region", content: "IN-KA" },
      { name: "geo.placename", content: "Kokkada, Dharmasthala, Belthangady, Karnataka, India" },
      { name: "geo.position", content: "12.8547;75.3672" },
      { name: "ICBM", content: "12.8547, 75.3672" },
      // Open Graph defaults
      { property: "og:site_name", content: SITE.name },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      // Twitter Card defaults
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "dns-prefetch", href: "https://fonts.googleapis.com" },
      { rel: "dns-prefetch", href: "https://fonts.gstatic.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: logoAsset },
      { rel: "apple-touch-icon", href: logoAsset },
      { rel: "manifest", href: "/manifest.json" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["TaxiService", "TravelAgency", "LocalBusiness"],
          "@id": `${SITE_URL}/#business`,
          name: SITE.name,
          alternateName: ["Shree Ganesh Prasad Travels", "SGP Tours Kokkada", "Dharmasthala Kukke Taxi"],
          url: SITE_URL,
          telephone: SITE.phone,
          email: SITE.email,
          foundingDate: String(SITE.established),
          founder: {
            "@type": "Person",
            name: SITE.founder,
          },
          description:
            "Trusted 24/7 taxi service and pilgrimage travel agency in Kokkada (Est. 1994) serving Sri Kshetra Dharmasthala, Kukke Subramanya, Southadka Sri Mahaganapathi (Gante Ganapathi), Subrahmanya Road Railway Station, Mangalore Airport (IXE), and all Coastal Karnataka temples.",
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
            latitude: SITE.coordinates.lat,
            longitude: SITE.coordinates.lng,
          },
          areaServed: [
            { "@type": "Place", name: "Sri Kshetra Dharmasthala, Karnataka" },
            { "@type": "Place", name: "Kukke Subramanya, Karnataka" },
            { "@type": "Place", name: "Southadka Sri Mahaganapathi (Gante Ganapathi), Kokkada" },
            { "@type": "Place", name: "Subrahmanya Road Railway Station (Nettana / SBHR)" },
            { "@type": "Place", name: "Kokkada, Belthangady Taluk" },
            { "@type": "Place", name: "Ujire & Belthangady, Karnataka" },
            { "@type": "Place", name: "Mangaluru International Airport (IXE)" },
            { "@type": "Place", name: "Kateel, Udupi, Kollur Mookambika & Murudeshwar" },
          ],
          knowsAbout: [
            "Taxi service in Dharmasthala",
            "Taxi service in Kukke Subramanya",
            "Southadka Gante Ganapathi temple cabs",
            "Dharmasthala to Kukke Subramanya cab booking",
            "Subrahmanya Road railway station pickup",
            "Mangalore airport to Dharmasthala taxi",
            "Coastal Karnataka temple tour packages",
          ],
          availableLanguage: SITE.languages,
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
          priceRange: "₹₹",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Dharmasthala, Kukke Subramanya & Coastal Karnataka Taxi Packages",
            itemListElement: [
              ...PACKAGES.slice(0, 6).map((p) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "TouristTrip",
                  name: p.name,
                  description: p.summary,
                },
              })),
              ...FLEET.map((v) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: `${v.name} Taxi Hire`,
                  description: v.notes,
                },
              })),
            ],
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <SiteHeader />
        <main className="min-h-screen">
          <Outlet />
        </main>
        <SiteFooter />
        <FloatingContact />
        <Toaster position="top-center" richColors />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
