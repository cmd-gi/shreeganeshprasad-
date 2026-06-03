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
import { SITE } from "@/data/site";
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

const SITE_URL = "https://shreeganeshprasad.in";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${SITE.name} — Taxi Service & Travel Agency near Dharmasthala` },
      {
        name: "description",
        content:
          "Shree Ganesh Prasad Tours & Travels is a premier taxi service and travel agency in Belthangady & near Dharmasthala. Safe cabs, temple packages, and local car rentals.",
      },
      { name: "author", content: SITE.name },
      { name: "keywords", content: "taxi travel agency near Dharmasthala, travel agency near Dharmasthala, taxi service in Belthangady, cab booking Dharmasthala, travel agency in Belthangady, car rental near Dharmasthala, tour operators in Belthangady, pilgrimage taxi service Karnataka, Kokkada taxi travel agency, Dharmasthala to Kukke Subramanya taxi" },
      { name: "robots", content: "index, follow" },
      { name: "language", content: "English" },
      { name: "theme-color", content: "#E77A2E" },
      // Geo / local SEO
      { name: "geo.region", content: "IN-KA" },
      { name: "geo.placename", content: "Kokkada, Karnataka, India" },
      { name: "geo.position", content: "12.8547;75.3672" },
      { name: "ICBM", content: "12.8547, 75.3672" },
      // Open Graph
      { property: "og:site_name", content: SITE.name },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:url", content: SITE_URL },
      { property: "og:title", content: `${SITE.name} — Taxi & Travel Agency near Dharmasthala` },
      { property: "og:description", content: "Shree Ganesh Prasad Tours & Travels is a premier taxi service and travel agency in Belthangady & near Dharmasthala. Safe cabs, temple packages, and local car rentals." },
      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: `${SITE.name} — Taxi & Travel Agency near Dharmasthala` },
      { name: "twitter:description", content: "Safe cabs, temple packages, and local car rentals near Dharmasthala and Belthangady." },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "dns-prefetch", href: "https://fonts.googleapis.com" },
      { rel: "dns-prefetch", href: "https://fonts.gstatic.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&display=swap",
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
          "@type": ["TravelAgency", "LocalBusiness"],
          "@id": `${SITE_URL}/#business`,
          name: SITE.name,
          url: SITE_URL,
          telephone: SITE.phone,
          email: SITE.email,
          foundingDate: String(SITE.established),
          description: "Family-trusted pilgrimage travel service from Kokkada covering Dharmasthala, Kukke Subramanya, Murudeshwar, Kollur and all sacred temples of Coastal Karnataka.",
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
          areaServed: {
            "@type": "State",
            name: "Karnataka",
          },
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
            opens: "06:00",
            closes: "21:00",
          },
          priceRange: "₹₹",
          sameAs: [],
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
    <html lang="en">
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
