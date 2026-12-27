import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const siteTs = fs.readFileSync(path.join(rootDir, "src", "data", "site.ts"), "utf8");
const existingSitemap = fs.readFileSync(path.join(rootDir, "public", "sitemap.xml"), "utf8");
const urlsetOpen = existingSitemap.match(/<urlset[^>]*>/)?.[0] ?? "<urlset>";
const baseUrl = siteTs.match(/export const SITE_URL\s*=\s*"([^"]+)"/)[1].replace(/\/$/, "");
const today = new Date().toISOString().slice(0, 10);

const routes = [
  ["/", "weekly", "1.0"],
  ["/taxi", "weekly", "0.95"],
  ["/taxi/dharmasthala", "weekly", "0.95"],
  ["/taxi/kukke-subramanya", "weekly", "0.95"],
  ["/taxi/gante-ganapathi-southadka", "weekly", "0.95"],
  ["/taxi/dharmasthala-to-kukke-subramanya", "weekly", "0.95"],
  ["/taxi/subrahmanya-road-station", "weekly", "0.9"],
  ["/taxi/mangalore-airport-to-dharmasthala", "weekly", "0.9"],
  ["/taxi/belthangady-kokkada", "monthly", "0.85"],
  ["/packages", "weekly", "0.9"],
  ["/destinations", "monthly", "0.85"],
  ["/destinations/dharmasthala", "monthly", "0.85"],
  ["/destinations/kukke-subramanya", "monthly", "0.85"],
  ["/destinations/southadka", "monthly", "0.85"],
  ["/destinations/shishila", "monthly", "0.8"],
  ["/destinations/kateel", "monthly", "0.8"],
  ["/destinations/mangaladevi", "monthly", "0.8"],
  ["/destinations/kollur-mookambika", "monthly", "0.8"],
  ["/destinations/murudeshwar", "monthly", "0.8"],
  ["/fleet", "monthly", "0.75"],
  ["/about", "yearly", "0.7"],
  ["/contact", "monthly", "0.8"],
];

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  urlsetOpen,
  ...routes.map(
    ([p, freq, priority]) =>
      `  <url>\n    <loc>${baseUrl}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`,
  ),
  "</urlset>",
  "",
].join("\n");

const llmsTxt = [
  "# Shree Ganesh Prasad Tours & Travels",
  "",
  "> 24/7 local taxi service and family pilgrimage travel agency in Kokkada, Belthangady Taluk, Karnataka (Est. 1994), serving Sri Kshetra Dharmasthala, Kukke Sri Subramanya, Southadka Sri Mahaganapathi (Gante Ganapathi), Subrahmanya Road Railway Station (SBHR), Mangalore Airport (IXE), and Coastal Karnataka temple tours.",
  "",
  "- Phone / WhatsApp: +91 94812 66777",
  "- Email: yatra@shreeganeshprasad.in",
  "- Founder: Vishwanath A",
  "- Address: Kokkada, Belthangady Taluk, Dakshina Kannada, Karnataka 574198, India",
  "- Languages: Kannada, Tulu, English, Hindi, Konkani, Malayalam",
  "- Fleet: AC Toyota Etios (4+1), AC Maruti Suzuki Ertiga (6+1), Tata Sumo Gold (7+1), Tempo Traveller (on request)",
  "",
  "## Primary Taxi Service Pages",
  `- [Taxi Routes Hub](${baseUrl}/taxi): All local and outstation taxi corridors and verified distances.`,
  `- [Taxi Service in Dharmasthala](${baseUrl}/taxi/dharmasthala): Local cabs near Sri Kshetra Dharmasthala (25 km from Kokkada).`,
  `- [Taxi Service in Kukke Subramanya](${baseUrl}/taxi/kukke-subramanya): Cabs for Kukke temple, Sarpa Samskara waiting and Nettana station.`,
  `- [Taxi to Gante Ganapathi (Southadka)](${baseUrl}/taxi/gante-ganapathi-southadka): Cabs to Southadka Mahaganapathi (3 km from Kokkada, 17 km from Dharmasthala).`,
  `- [Dharmasthala to Kukke Subramanya Taxi](${baseUrl}/taxi/dharmasthala-to-kukke-subramanya): One-way and return cabs (55 km, 1 hr 20 min) via Gante Ganapathi.`,
  `- [Subrahmanya Road Railway Station (SBHR) Taxi](${baseUrl}/taxi/subrahmanya-road-station): 24/7 train pickup at Nettana (12 km to Kukke, 48 km to Dharmasthala).`,
  `- [Mangalore Airport (IXE) to Dharmasthala & Kukke Taxi](${baseUrl}/taxi/mangalore-airport-to-dharmasthala): Flight-tracked airport cabs (75 km to Dharmasthala).`,
  `- [Belthangady, Ujire & Kokkada Taxi](${baseUrl}/taxi/belthangady-kokkada): Local and outstation cabs in Belthangady Taluk.`,
  "",
  "## Curated Pilgrimage Packages & Temples",
  `- [9 Pilgrimage Tour Packages](${baseUrl}/packages): 1-day Dharmasthala-Kukke-Gante Ganapathi triangle, 2-day elder-friendly circuits, Mangalore Devi Darshana, Udupi-Kollur-Murudeshwar, and 4-day Arabian Sea Yatra.`,
  `- [Sacred Destinations Guide](${baseUrl}/destinations): Darshan timings and distances for Dharmasthala, Kukke Subramanya, Southadka Gante Ganapathi, Shishila, Kateel, Mangaladevi, Kollur Mookambika, and Murudeshwar.`,
  `- [Fleet](${baseUrl}/fleet): Vehicle capacities and suitability.`,
  `- [Contact & Instant Booking](${baseUrl}/contact): Direct WhatsApp and phone booking.`,
  `- [Full Machine-Readable Reference](${baseUrl}/llms-full.txt)`,
  "",
].join("\n");

fs.writeFileSync(path.join(rootDir, "public", "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(rootDir, "public", "llms.txt"), llmsTxt, "utf8");
console.log(`Updated public/sitemap.xml (${routes.length} URLs) and public/llms.txt for ${baseUrl}`);
