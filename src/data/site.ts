import heroTemple from "@/assets/hero-temple-mist.webp";
import destDharmasthala from "@/assets/local/dest-dharmasthala.webp";
import destKukke from "@/assets/local/dest-kukke.webp";
import destMurudeshwar from "@/assets/local/dest-murudeshwar.webp";
import destKateel from "@/assets/local/dest-kateel.webp";
import destSouthadka from "@/assets/local/dest-southadka.jpg";
import destMangaladevi from "@/assets/local/dest-mangaladevi.webp";
import destKollur from "@/assets/local/dest-kollur.webp";
import fleetHero from "@/assets/fleet-hero.webp";
import fleetJeep from "@/assets/local/fleet-mahindra-jeep.webp";
import fleetErtiga from "@/assets/local/fleet-ertiga.webp";
import fleetEtios from "@/assets/local/fleet-etios.webp";
import aboutBells from "@/assets/about-bells.jpg";
import aboutBridge from "@/assets/about-bridge.jpg";
import storyOfferings from "@/assets/story-offerings.webp";


export const SITE = {
  name: "Shree Ganesh Prasad Tours & Travels",
  short: "Shree Ganesh Prasad",
  tagline: "The Quiet Path to Devotion",
  city: "Kokkada, Karnataka",
  phone: "+91 94812 66777",
  phoneHref: "tel:+919481266777",
  whatsappNumber: "919481266777",
  whatsappHref: (msg = "Namaste, I would like to plan a yatra with Shree Ganesh Prasad Tours.") =>
    `https://wa.me/919481266777?text=${encodeURIComponent(msg)}`,
  address: "Kokkada, Belthangady Taluk, Dakshina Kannada, Karnataka 574198",
  established: 1994,
  email: "yatra@shreeganeshprasad.in",
};

export const IMAGES = {
  heroTemple,
  fleetHero,
  aboutBells,
  aboutBridge,
  storyOfferings,
};

export type Destination = {
  slug: string;
  name: string;
  deity: string;
  region: string;
  distanceKm: number;
  duration: string;
  excerpt: string;
  story: string[];
  timings: string;
  bestTime: string;
  highlights: string[];
  image: string;
  objectPosition?: string;
};

export const DESTINATIONS: Destination[] = [
  {
    slug: "dharmasthala",
    name: "Sri Kshetra Dharmasthala",
    deity: "Lord Manjunatha Swamy",
    region: "Belthangady taluk",
    distanceKm: 25,
    duration: "Short drive from Kokkada",
    excerpt: "The confluence of faith and charity on the banks of the Netravati.",
    story: [
      "For over eight centuries, Sri Kshetra Dharmasthala has stood as a singular institution where four faiths and one heart converge in service of Lord Manjunatha.",
      "Pilgrims arriving from Kokkada wind through paddy fields and rubber estates before the great temple complex opens before them — sattvic kitchens, the Bahubali statue on Ratnagiri hill, and the unbroken hum of prayer.",
    ],
    timings: "6:30 AM – 2:30 PM, 5:00 PM – 8:30 PM",
    bestTime: "October to February. Annual Laksha Deepotsava in November.",
    highlights: [
      "Manjunatha Swamy darshan",
      "Bahubali Gomateshwara statue",
      "Annadana hall (free pilgrim meals)",
      "Manjusha and car museum",
    ],
    image: destDharmasthala,
  },
  {
    slug: "kukke-subramanya",
    name: "Kukke Sri Subramanya",
    deity: "Lord Subramanya Swamy",
    region: "Sullia taluk",
    distanceKm: 35,
    duration: "Day trip or overnight",
    excerpt: "The serpent deity's abode nestled in the Kumara Parvatha foothills.",
    story: [
      "Where the Western Ghats lean down to meet the coastal plain, the Kumaradhara river runs cold beside a temple older than memory. Pilgrims come here for Sarpa Samskara — a rite to lift afflictions of the serpent.",
      "The temple stands in the shadow of Kumara Parvatha, often wrapped in monsoon mist, the air thick with rain-soaked earth and camphor.",
    ],
    timings: "5:00 AM – 1:30 PM, 3:30 PM – 9:00 PM",
    bestTime: "October to March. Champa Shashti festival in November/December.",
    highlights: [
      "Sarpa Samskara & Ashlesha Bali",
      "Bath in the Kumaradhara river",
      "Adi Subramanya cave temple",
      "Kumara Parvatha trek vantage",
    ],
    image: destKukke,
    objectPosition: "center 85%",
  },
  {
    slug: "murudeshwar",
    name: "Sri Murudeshwara Temple",
    deity: "Lord Shiva",
    region: "Bhatkal, Uttara Kannada",
    distanceKm: 210,
    duration: "Overnight from Kokkada",
    excerpt: "Where the second-tallest Shiva statue gazes out over the Arabian Sea.",
    story: [
      "Murudeshwar rises on a small headland that drops sheer into the Arabian Sea. The 123-foot Shiva, palm raised in blessing, watches an unbroken horizon of water.",
      "The gopuram — at the time of building, India's tallest — frames a temple complex that fills with the smell of sea salt at evening aarti.",
    ],
    timings: "6:00 AM – 1:00 PM, 3:00 PM – 8:15 PM",
    bestTime: "October to February. Maha Shivaratri sees thousands gather.",
    highlights: [
      "123-foot Shiva statue",
      "Raja Gopura with elevator viewpoint",
      "Murudeshwar beach at sunset",
      "Netrani Island viewing",
    ],
    image: destMurudeshwar,
    objectPosition: "center 35%",
  },
  {
    slug: "kateel",
    name: "Kateel Sri Durgaparameshwari",
    deity: "Goddess Durgaparameshwari",
    region: "Bantwal taluk",
    distanceKm: 70,
    duration: "Day trip from Kokkada",
    excerpt: "A temple set on an island in the middle of the Nandini river.",
    story: [
      "Kateel is rare among South Indian shrines — the goddess sits on an island the Nandini river has wrapped itself around. Twin causeways carry pilgrims across the water to the sanctum.",
      "Mornings here belong to the river: women bathing, ritual lamps drifting downstream, the temple bells answering across the water.",
    ],
    timings: "4:00 AM – 1:00 PM, 3:00 PM – 9:00 PM",
    bestTime: "Year round. Special darshan during Navratri.",
    highlights: [
      "Island shrine on the Nandini",
      "Yakshagana performances",
      "Nandini river ghats",
      "Daily Rangapuje ritual",
    ],
    image: destKateel,
  },
  {
    slug: "southadka",
    name: "Sri Mahaganapathi Southadka",
    deity: "Lord Mahaganapathi",
    region: "Kokkada, Belthangady",
    distanceKm: 3,
    duration: "Local — at our doorstep",
    excerpt: "An open-air Ganesha shrine beneath ancient banyan trees.",
    story: [
      "There is no roof at Southadka — only a green canopy of banyan and the deity standing in the open air. Cattle wander in. Pilgrims circumambulate without ceremony.",
      "The simplicity is the point. The shrine reminds visitors that devotion needs no walls.",
    ],
    timings: "6:30 AM – 12:30 PM, 4:30 PM – 8:30 PM",
    bestTime: "Year round. Ganesha Chaturthi in August/September.",
    highlights: [
      "Roofless open-air shrine",
      "Sacred banyan grove",
      "Resident temple cows",
      "Tender coconut offering",
    ],
    image: destSouthadka,
  },
  {
    slug: "mangaladevi",
    name: "Sri Mangaladevi Temple",
    deity: "Goddess Mangaladevi",
    region: "Bolar, Mangalore city",
    distanceKm: 85,
    duration: "Day trip from Kokkada",
    excerpt: "The 9th-century shrine that gave Mangalore its name.",
    story: [
      "Tucked behind quiet lanes in old Bolar, Mangaladevi is the temple from which the coastal city took its name. Mangalorean tile roofs, lateritic walls, and a small but unhurried sanctum.",
      "Best visited at first light, when the surrounding neighborhood is still half-asleep and the temple priests are lighting the morning lamps.",
    ],
    timings: "6:00 AM – 10:00 AM, 12:00 PM – 1:00 PM, 5:00 PM – 8:30 PM",
    bestTime: "Year round. Navratri is the principal festival.",
    highlights: [
      "9th-century origins",
      "Iconic Mangalore tile roof",
      "Navratri Kannike ritual",
      "Easy combine with city sightseeing",
    ],
    image: destMangaladevi,
  },
  {
    slug: "kollur-mookambika",
    name: "Kollur Sri Mookambika",
    deity: "Goddess Mookambika",
    region: "Byndoor, Udupi",
    distanceKm: 200,
    duration: "Overnight from Kokkada",
    excerpt: "The Adi Shakti temple set against the Kodachadri ridge.",
    story: [
      "Kollur sits at the foot of the Kodachadri range, where Sri Adi Shankaracharya is said to have meditated before installing the Sri Chakra at the goddess's feet.",
      "The temple draws students, musicians, and artists from across South India seeking the blessings of Saraswati through Mookambika.",
    ],
    timings: "5:00 AM – 1:30 PM, 3:00 PM – 9:00 PM",
    bestTime: "October to March. Vijayadashami sees thousands.",
    highlights: [
      "Sri Chakra installed by Shankaracharya",
      "Kodachadri trek base",
      "Souparnika river",
      "Vidyarambham for children",
    ],
    image: destKollur,
  },
];

export const PACKAGES = [
  {
    slug: "mangalore-devi-darshana",
    name: "Mangalore Devi Darshana",
    days: 1,
    tagline: "Polali · Kateel · Mangaladevi · Kudroli",
    summary: "A reverent day-loop from Kokkada covering the principal Devi shrines on the way to Mangalore and the city's heart temples, ending at sunset.",
    includes: ["AC vehicle with driver", "Fuel and tolls", "Bottled water", "Suggested temple sequence"],
    itinerary: [
      { time: "5:30 AM", note: "Pickup from Kokkada" },
      { time: "8:00 AM", note: "Polali Rajarajeshwari darshan (on the way)" },
      { time: "10:30 AM", note: "Kateel Durgaparameshwari river darshan" },
      { time: "1:00 PM", note: "Lunch break (sattvic restaurant)" },
      { time: "3:00 PM", note: "Mangaladevi temple darshan" },
      { time: "5:00 PM", note: "Kudroli Gokarnanatha aarti" },
      { time: "9:00 PM", note: "Return to Kokkada" },
    ],
  },
  {
    slug: "kokkada-parikrama",
    name: "Kokkada Parikrama",
    days: 1,
    tagline: "Vidyanatheshwara · Southadka · Shibaje · Shishila · Dharmasthala",
    summary: "A single-day circuit through the temples that surround our Kokkada home — quiet village shrines, a roofless Ganesha, and the dharma seat at Dharmasthala.",
    includes: ["AC vehicle with driver", "Fuel and tolls", "Bottled water", "Suggested temple sequence"],
    itinerary: [
      { time: "6:00 AM", note: "Kokkada Sri Vidyanatheshwara morning darshan" },
      { time: "7:30 AM", note: "Southadka Mahaganapathi open-air shrine" },
      { time: "9:30 AM", note: "Shibaje Vishnumurthy temple" },
      { time: "11:30 AM", note: "Shishileshwara temple on the Kapila river" },
      { time: "1:30 PM", note: "Lunch & rest" },
      { time: "3:30 PM", note: "Dharmasthala darshan & annadana" },
      { time: "8:00 PM", note: "Return to Kokkada" },
    ],
  },
  {
    slug: "arabian-sea-yatra",
    name: "Arabian Sea Yatra",
    days: 4,
    tagline: "Udupi · Anegudde · Kollur · Murudeshwar · Gokarna",
    summary: "Four days tracing the temples and beaches of the Karnataka coast — from Krishna at Udupi to Mahabaleshwar at Gokarna, with Kollur and Murudeshwar in between.",
    includes: ["AC vehicle with driver", "Fuel and tolls", "Bottled water", "Beach & viewpoint stops", "Suggested temple sequence"],
    itinerary: [
      { time: "Day 1", note: "Kokkada → Mangaladevi → Kudroli → Udupi Sri Krishna Matha (stay Udupi)" },
      { time: "Day 2", note: "Udupi → Anegudde Vinayaka → Kollur Sri Mookambika → Maravanthe beach (stay Kollur)" },
      { time: "Day 3", note: "Kollur → Murudeshwar Shiva → Idagunji Vinayaka (stay Gokarna)" },
      { time: "Day 4", note: "Gokarna Mahabaleshwar darshan & Om Beach → return to Kokkada" },
    ],
  },
  {
    slug: "custom",
    name: "Yatra of Your Own",
    days: 0,
    tagline: "Designed to your family's pace",
    summary: "Tell us the temples and we will route the journey, the rest stops, and the lodging.",
    includes: ["Personalised itinerary", "Choice of vehicle", "Family-safe drivers", "WhatsApp updates en route"],
    itinerary: [],
  },
];

export const FLEET = [
  {
    name: "Mahindra DI 2002 Jeep",
    capacity: "7 + 1",
    suited: "Ghat roads & village temple trails",
    notes: "Rugged diesel 4x4, ideal for narrow temple lanes and monsoon ghat routes around Kokkada.",
    image: fleetJeep,
  },
  {
    name: "Maruti Suzuki Ertiga",
    capacity: "6 + 1",
    suited: "Small family pilgrimages",
    notes: "Petrol, AC, comfortable three-row seating for short circuits and day-loops.",
    image: fleetErtiga,
  },
  {
    name: "Toyota Etios",
    capacity: "4 + 1",
    suited: "Couples & solo travellers",
    notes: "Spacious sedan, AC, smooth highway ride for Mangalore, Udupi and longer single-car trips.",
    image: fleetEtios,
  },
];

export const TESTIMONIALS = [
  {
    name: "Lakshmi Rao",
    place: "Bengaluru",
    text: "We took my parents to Dharmasthala and Kukke. The driver knew every turn and waited patiently while we did our pujas. Felt like family.",
  },
  {
    name: "Suresh Bhat",
    place: "Udupi",
    text: "Three generations, one Tempo Traveller, three temples in a day. Spotless vehicle, polite driver, no rush. We will only call them now.",
  },
  {
    name: "Anjali Kamath",
    place: "Mangalore",
    text: "Our annual Mookambika trip. They handle the lodging, the route, even the priest contacts. We just sit and chant.",
  },
];

export const NAV_LINKS = [
  { label: "Destinations", to: "/destinations" as const },
  { label: "Packages",     to: "/packages" as const },
  { label: "Fleet",        to: "/fleet" as const },
  { label: "About",        to: "/about" as const },
  { label: "Contact",      to: "/contact" as const },
];