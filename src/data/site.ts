import heroTemple from "@/assets/hero-temple-mist.webp";
import destDharmasthala from "@/assets/local/dest-dharmasthala.webp";
import destKukke from "@/assets/local/dest-kukke.webp";
import destMurudeshwar from "@/assets/local/dest-murudeshwar.webp";
import destKateel from "@/assets/local/dest-kateel.webp";
import destSouthadka from "@/assets/local/dest-southadka.jpg";
import destMangaladevi from "@/assets/local/dest-mangaladevi.webp";
import destKollur from "@/assets/local/dest-kollur.webp";
import fleetHero from "@/assets/fleet-hero.webp";
import fleetSumo from "@/assets/local/fleet-tata-sumo.webp";
import fleetErtiga from "@/assets/local/fleet-ertiga.webp";
import fleetEtios from "@/assets/local/fleet-etios.webp";
import aboutBells from "@/assets/about-bells.jpg";
import aboutBridge from "@/assets/about-bridge.jpg";
import storyOfferings from "@/assets/story-offerings.webp";
import galleryGhatRoad from "@/assets/gallery-ghat-road.jpg";

export const SITE_URL = "https://shreeganeshprasad.in";

export const SITE = {
  name: "Shree Ganesh Prasad Tours & Travels",
  short: "Shree Ganesh Prasad",
  tagline: "The Quiet Path to Devotion",
  city: "Kokkada, Belthangady, Karnataka",
  phone: "+91 94812 66777",
  phoneHref: "tel:+919481266777",
  whatsappNumber: "919481266777",
  whatsappHref: (
    msg = "Namaste, I would like to book a taxi / yatra with Shree Ganesh Prasad Tours & Travels.",
  ) => `https://wa.me/919481266777?text=${encodeURIComponent(msg)}`,
  address: "Kokkada, Belthangady Taluk, Dakshina Kannada, Karnataka 574198",
  established: 1994,
  founder: "Vishwanath A",
  email: "yatra@shreeganeshprasad.in",
  coordinates: { lat: 12.8547, lng: 75.3672 },
  languages: ["Kannada", "Tulu", "English", "Hindi", "Konkani", "Malayalam"],
};

export const IMAGES = {
  heroTemple,
  fleetHero,
  aboutBells,
  aboutBridge,
  storyOfferings,
  galleryGhatRoad,
};

export type Destination = {
  slug: string;
  name: string;
  shortName: string;
  alsoKnownAs?: string;
  deity: string;
  region: string;
  distanceKm: number;
  fromDharmasthalaKm: number;
  fromKukkeKm: number;
  duration: string;
  excerpt: string;
  story: string[];
  timings: string;
  bestTime: string;
  highlights: string[];
  image: string;
  objectPosition?: string;
  relatedTaxiSlug?: string;
};

export const DESTINATIONS: Destination[] = [
  {
    slug: "dharmasthala",
    name: "Sri Kshetra Dharmasthala",
    shortName: "Dharmasthala",
    alsoKnownAs: "Dharmasthala Manjunatha Swamy Temple",
    deity: "Lord Manjunatha Swamy",
    region: "Belthangady Taluk, Dakshina Kannada",
    distanceKm: 25,
    fromDharmasthalaKm: 0,
    fromKukkeKm: 55,
    duration: "35–40 min from Kokkada",
    excerpt:
      "The 800-year-old seat of faith and Annadana on the banks of the Netravati river.",
    story: [
      "For over eight centuries, Sri Kshetra Dharmasthala has stood as a singular institution where Shaiva devotion, Vaishnava priests, and Jain administration converge in service of Lord Manjunatha Swamy.",
      "Pilgrims arriving with our Kokkada drivers wind through arecanut groves and rubber estates before the great temple complex opens — sattvic Annadana halls feeding tens of thousands daily, the 39-foot Bahubali statue on Ratnagiri hill, and the unbroken hum of prayer.",
    ],
    timings: "6:30 AM – 2:30 PM, 5:00 PM – 8:30 PM",
    bestTime: "October to February. Annual Laksha Deepotsava in November.",
    highlights: [
      "Sri Manjunatha Swamy darshan",
      "39-foot Bahubali Gomateshwara statue",
      "Annapoorna Annadana hall (free pilgrim meals)",
      "Manjusha Museum & Vintage Car Collection",
    ],
    image: destDharmasthala,
    relatedTaxiSlug: "dharmasthala",
  },
  {
    slug: "kukke-subramanya",
    name: "Kukke Sri Subramanya",
    shortName: "Kukke Subramanya",
    alsoKnownAs: "Kukke Subrahmanya Swamy Temple",
    deity: "Lord Subramanya Swamy",
    region: "Kadaba / Sullia Taluk, Dakshina Kannada",
    distanceKm: 35,
    fromDharmasthalaKm: 55,
    fromKukkeKm: 0,
    duration: "50 min from Kokkada · 1 hr 20 min from Dharmasthala",
    excerpt:
      "The revered serpent deity's abode nestled beneath the misty Kumara Parvatha peaks.",
    story: [
      "Where the Western Ghats lean down to meet the coastal plain, the Kumaradhara river runs cool beside a temple older than memory. Devotees travel from across India to perform Sarpa Samskara and Ashlesha Bali sevas here.",
      "The temple stands in the shadow of Kumara Parvatha, often wrapped in monsoon mist. Our drivers know the exact morning seva reporting times, river bath ghats, and Subrahmanya Road Railway Station (Nettana) transfers.",
    ],
    timings: "5:00 AM – 1:30 PM, 3:30 PM – 9:00 PM",
    bestTime: "October to March. Champa Shashti festival in November/December.",
    highlights: [
      "Sarpa Samskara & Ashlesha Bali sevas",
      "Holy bath in the Kumaradhara river",
      "Adi Subramanya ancient sanctum",
      "12 km from Subrahmanya Road (SBHR) Railway Station",
    ],
    image: destKukke,
    objectPosition: "center 85%",
    relatedTaxiSlug: "kukke-subramanya",
  },
  {
    slug: "southadka",
    name: "Southadka Sri Mahaganapathi (Gante Ganapathi)",
    shortName: "Gante Ganapathi (Southadka)",
    alsoKnownAs: "Gante Ganapathi Temple, Southadka, Kokkada",
    deity: "Lord Mahaganapathi (Gante Ganapathi)",
    region: "Kokkada, Belthangady Taluk",
    distanceKm: 3,
    fromDharmasthalaKm: 17,
    fromKukkeKm: 38,
    duration: "5 min from our Kokkada office · 25 min from Dharmasthala",
    excerpt:
      "Karnataka's beloved open-air Gante Ganapathi shrine beneath ancient banyan trees — right at our doorstep.",
    story: [
      "Popularly known across Karnataka as Gante Ganapathi, Sri Mahaganapathi Kshetra at Southadka has no roof or sanctum walls — only a green canopy of banyan trees and thousands of brass bells tied by devotees whose prayers were answered.",
      "Located just 3 km from our Kokkada office and directly between Dharmasthala (17 km) and Kukke Subramanya (38 km), Southadka is an essential stop on every Dakshina Kannada temple circuit. Resident cows wander freely, and the famous Avalakki Panchakajjaya prasada is offered daily.",
    ],
    timings: "6:30 AM – 12:30 PM, 4:30 PM – 8:30 PM",
    bestTime: "Year round. Ganesha Chaturthi & Sankashti Chaturthi.",
    highlights: [
      "Famous Gante Harake (sacred bell-tying vow)",
      "Roofless open-air Ganesha sanctum",
      "Avalakki Panchakajjaya & tender coconut offering",
      "Directly on the Dharmasthala – Kukke Subramanya route",
    ],
    image: destSouthadka,
    relatedTaxiSlug: "gante-ganapathi-southadka",
  },
  {
    slug: "shishila",
    name: "Shishileshwara Temple (Shishila)",
    shortName: "Shishila",
    alsoKnownAs: "Shishila Matsya Tirtha Temple",
    deity: "Lord Shiva (Shishileshwara)",
    region: "Belthangady Taluk, Dakshina Kannada",
    distanceKm: 18,
    fromDharmasthalaKm: 35,
    fromKukkeKm: 32,
    duration: "30 min from Kokkada",
    excerpt:
      "Serene riverside Shiva shrine famous for the sacred Matsya Tirtha fishes in the Kapila river.",
    story: [
      "Tucked deep inside the lush Western Ghats foothills along the Kapila river, Sri Shishileshwara Temple is one of Belthangady's most peaceful hidden gems. Devotees feed puffed rice to hundreds of protected Mahseer fish swimming in the crystal-clear Matsya Tirtha.",
      "Easily combined with Dharmasthala, Southadka Gante Ganapathi, and Kukke Subramanya, Shishila offers a calm, unhurried forest drive that elders and children both love.",
    ],
    timings: "6:30 AM – 1:00 PM, 5:00 PM – 7:30 PM",
    bestTime: "October to May (river water is clearest post-monsoon).",
    highlights: [
      "Sacred Matsya Tirtha fish sanctuary",
      "Kapila river hanging bridge nearby",
      "Scenic Western Ghats forest drive",
      "Peaceful low-crowd darshan",
    ],
    image: galleryGhatRoad,
    relatedTaxiSlug: "belthangady-kokkada",
  },
  {
    slug: "kateel",
    name: "Kateel Sri Durgaparameshwari",
    shortName: "Kateel",
    alsoKnownAs: "Kateel Temple Mangalore",
    deity: "Goddess Durgaparameshwari",
    region: "Mulki / Mangalore Taluk, Dakshina Kannada",
    distanceKm: 70,
    fromDharmasthalaKm: 78,
    fromKukkeKm: 105,
    duration: "1 hr 45 min from Kokkada",
    excerpt:
      "A revered Shakti shrine set on a sacred islet in the middle of the Nandini river.",
    story: [
      "Kateel is rare among South Indian shrines — the goddess sits on a quiet island wrapped around by the Nandini river. Twin causeways carry pilgrims across the water straight into the temple courtyard.",
      "Mornings here belong to the river, temple bells, and daily Annadana, while evenings come alive with traditional Yakshagana troupes sponsored by devotees.",
    ],
    timings: "4:00 AM – 1:00 PM, 3:00 PM – 9:00 PM",
    bestTime: "Year round. Navratri and annual Brahmakalashotsava.",
    highlights: [
      "Island shrine on the Nandini river",
      "Famous Kateel Yakshagana Mela",
      "Daily Rangapuje & Annadana",
      "Easy combine with Polali & Mangaladevi",
    ],
    image: destKateel,
    relatedTaxiSlug: "mangalore-airport-to-dharmasthala",
  },
  {
    slug: "mangaladevi",
    name: "Sri Mangaladevi Temple",
    shortName: "Mangaladevi",
    alsoKnownAs: "Mangaladevi Temple Bolar Mangalore",
    deity: "Goddess Mangaladevi",
    region: "Bolar, Mangaluru",
    distanceKm: 85,
    fromDharmasthalaKm: 76,
    fromKukkeKm: 108,
    duration: "2 hr from Kokkada",
    excerpt:
      "The 9th-century coastal shrine that gave Mangaluru its name.",
    story: [
      "Tucked behind quiet heritage lanes in old Bolar, Mangaladevi is the historic temple from which the coastal city of Mangalore took its name. Traditional red Mangalore-tile roofs and laterite corridors frame an unhurried sanctum.",
      "Best visited alongside Kudroli Gokarnanatha, Kadri Manjunatha, and Kateel as part of our Mangalore Devi Darshana day package.",
    ],
    timings: "6:00 AM – 10:00 AM, 12:00 PM – 1:00 PM, 5:00 PM – 8:30 PM",
    bestTime: "Year round. Navratri Dasara celebrations.",
    highlights: [
      "9th-century origins & Mangalorean architecture",
      "Navratri Mari Puja & Kannike rituals",
      "Close to Mangalore Central Railway Station",
      "Combines with Kudroli & Kadri temples",
    ],
    image: destMangaladevi,
    relatedTaxiSlug: "mangalore-airport-to-dharmasthala",
  },
  {
    slug: "kollur-mookambika",
    name: "Kollur Sri Mookambika",
    shortName: "Kollur Mookambika",
    alsoKnownAs: "Kollur Mookambika Temple Udupi",
    deity: "Goddess Mookambika (Adi Shakti)",
    region: "Byndoor, Udupi District",
    distanceKm: 200,
    fromDharmasthalaKm: 185,
    fromKukkeKm: 225,
    duration: "4.5–5 hr from Kokkada (Overnight yatra)",
    excerpt:
      "The famed Adi Shakti shrine at the foot of the Kodachadri hills.",
    story: [
      "Kollur sits at the foot of the misty Kodachadri range, where Sri Adi Shankaracharya meditated and installed the sacred Sri Chakra at the feet of Goddess Mookambika.",
      "Students, musicians, and families from across South India visit for Vidyarambham and Navratri darshan. Our 2-day and 4-day coastal yatras pair Kollur seamlessly with Udupi Sri Krishna Matha and Murudeshwar.",
    ],
    timings: "5:00 AM – 1:30 PM, 3:00 PM – 9:00 PM",
    bestTime: "October to March. Navratri & Vijayadashami.",
    highlights: [
      "Sri Chakra installed by Adi Shankaracharya",
      "Vidyarambham ceremony for children",
      "Souparnika river & Kodachadri hills",
      "Pairs with Udupi & Murudeshwar",
    ],
    image: destKollur,
    relatedTaxiSlug: "dharmasthala",
  },
  {
    slug: "murudeshwar",
    name: "Sri Murudeshwara Temple",
    shortName: "Murudeshwar",
    alsoKnownAs: "Murudeshwar Shiva Temple",
    deity: "Lord Shiva",
    region: "Bhatkal, Uttara Kannada",
    distanceKm: 210,
    fromDharmasthalaKm: 215,
    fromKukkeKm: 245,
    duration: "5 hr from Kokkada (Overnight yatra)",
    excerpt:
      "Where the 123-foot Shiva statue gazes out over the Arabian Sea.",
    story: [
      "Murudeshwar rises on Kanduka Hill, surrounded on three sides by the Arabian Sea. The 123-foot statue of Lord Shiva and the 20-storey Raja Gopura create one of India's most unforgettable coastal temple panoramas.",
      "Our multi-day Arabian Sea Yatra brings families here in time for sunset darshan and evening aarti, continuing north to Idagunji and Gokarna.",
    ],
    timings: "6:00 AM – 1:00 PM, 3:00 PM – 8:15 PM",
    bestTime: "October to February. Maha Shivaratri.",
    highlights: [
      "123-foot Lord Shiva statue facing the sea",
      "20-storey Raja Gopura elevator viewpoint",
      "Murudeshwar beach sunset",
      "On the Kollur – Gokarna coastal highway",
    ],
    image: destMurudeshwar,
    objectPosition: "center 35%",
    relatedTaxiSlug: "dharmasthala",
  },
];

export type PackageCategory =
  | "1-day"
  | "2-day"
  | "multi-day"
  | "transfer"
  | "custom";

export type TourPackage = {
  slug: string;
  name: string;
  category: PackageCategory;
  badge?: string;
  days: number;
  distanceNote: string;
  pickupPoints: string;
  tagline: string;
  summary: string;
  temples: string[];
  includes: string[];
  itinerary: { time: string; note: string }[];
};

export const PACKAGES: TourPackage[] = [
  {
    slug: "dharmasthala-kukke-gante-ganapathi-1-day",
    name: "Dharmasthala · Kukke Subramanya · Gante Ganapathi",
    category: "1-day",
    badge: "Most Popular",
    days: 1,
    distanceNote: "~130 km round-trip",
    pickupPoints: "Dharmasthala, Kukke, Kokkada, Subrahmanya Road Station, or Belthangady",
    tagline: "Dharmasthala · Southadka Gante Ganapathi · Kukke Subramanya · Adi Subramanya",
    summary:
      "The signature 1-day Dakshina Kannada temple triangle. Seamless cab service covering Lord Manjunatha Swamy at Dharmasthala, the open-air Gante Ganapathi at Southadka, and Kukke Sri Subramanya in a single unhurried day.",
    temples: [
      "Sri Kshetra Dharmasthala",
      "Southadka Gante Ganapathi",
      "Kukke Sri Subramanya",
      "Adi Subramanya",
    ],
    includes: [
      "Private AC Sedan / Ertiga / Tata Sumo Gold with local driver",
      "All toll, parking & driver allowance",
      "Flexible darshan waiting time (zero rush)",
      "Darshan & Annadana timing guidance",
      "Bottled drinking water",
    ],
    itinerary: [
      { time: "6:30 AM", note: "Pickup from Dharmasthala, Kokkada, or Subrahmanya Road Station" },
      { time: "7:00 AM", note: "Sri Kshetra Dharmasthala — Manjunatha Swamy darshan & Bahubali Hill" },
      { time: "10:15 AM", note: "Southadka Sri Mahaganapathi (Gante Ganapathi) open-air shrine & bell offering" },
      { time: "12:00 PM", note: "Drive through lush Western Ghats roads to Kukke Subramanya" },
      { time: "1:00 PM", note: "Kukke Sri Subramanya & Adi Subramanya darshan + temple Annadana / lunch" },
      { time: "4:30 PM", note: "Optional Kumaradhara river bank visit & evening coffee stop" },
      { time: "6:30 PM", note: "Safe drop-off at your hotel, railway station, or Kokkada" },
    ],
  },
  {
    slug: "dharmasthala-kukke-shishila-2-day",
    name: "Dharmasthala · Kukke · Gante Ganapathi · Shishila",
    category: "2-day",
    badge: "Best for Elders & Sevas",
    days: 2,
    distanceNote: "~185 km round-trip",
    pickupPoints: "Mangalore, Dharmasthala, Kukke, or Subrahmanya Road Station",
    tagline: "Dharmasthala · Southadka Gante Ganapathi · Shishila Matsya Tirtha · Kukke Subramanya",
    summary:
      "Designed for families performing Sarpa Samskara or Ashlesha Bali at Kukke Subramanya, or travelling with senior citizens who prefer unhurried temple darshans and an overnight stay.",
    temples: [
      "Sri Kshetra Dharmasthala",
      "Southadka Gante Ganapathi",
      "Shishileshwara (Shishila)",
      "Kukke Sri Subramanya",
    ],
    includes: [
      "2-day dedicated AC vehicle & local driver",
      "Early-morning seva drop-off & flexible waiting",
      "Lodge & sattvic dining recommendations",
      "Fuel, parking, tolls & driver batta",
    ],
    itinerary: [
      { time: "Day 1 · Morning", note: "Pickup & Sri Kshetra Dharmasthala darshan, Manjusha Museum & Bahubali statue" },
      { time: "Day 1 · Afternoon", note: "Southadka Gante Ganapathi shrine & Shishileshwara Matsya Tirtha fish sanctuary" },
      { time: "Day 1 · Evening", note: "Check-in near Kukke Subramanya & evening aarti darshan" },
      { time: "Day 2 · Morning", note: "Kumaradhara holy dip, Sarpa Samskara / Ashlesha Bali seva & Adi Subramanya" },
      { time: "Day 2 · Afternoon", note: "Prasada lunch & return drop-off to Dharmasthala, station, or Mangalore" },
    ],
  },
  {
    slug: "subrahmanya-road-station-transfer",
    name: "Subrahmanya Road Station (SBHR) Express Taxi",
    category: "transfer",
    badge: "24/7 Train Pickup",
    days: 1,
    distanceNote: "12 km to Kukke · 48 km to Dharmasthala",
    pickupPoints: "Subrahmanya Road Railway Station (Nettana / SBHR)",
    tagline: "Nettana Station ↔ Kukke Subramanya ↔ Southadka Gante Ganapathi ↔ Dharmasthala",
    summary:
      "Punctual platform-gate taxi pickups for overnight trains from Bengaluru and Mysuru arriving at Subrahmanya Road (Nettana). Available as a direct drop or full-day temple loop.",
    temples: [
      "Kukke Sri Subramanya",
      "Southadka Gante Ganapathi",
      "Sri Kshetra Dharmasthala",
    ],
    includes: [
      "Live train-arrival tracking (no extra wait charge for minor delays)",
      "Direct pickup outside Subrahmanya Road (Nettana) station",
      "Clean AC Etios, Ertiga, or Tata Sumo Gold",
      "Instant WhatsApp driver details before arrival",
    ],
    itinerary: [
      { time: "Arrival", note: "Driver meets you at Subrahmanya Road (SBHR) exit with name/vehicle number" },
      { time: "+25 mins", note: "Drop at Kukke Subramanya hotel or temple entrance (12 km)" },
      { time: "Optional Add-on", note: "Continue to Southadka Gante Ganapathi (38 km) & Dharmasthala (55 km)" },
      { time: "Return", note: "Evening drop back to Subrahmanya Road station for return train" },
    ],
  },
  {
    slug: "mangalore-airport-dharmasthala-kukke-transfer",
    name: "Mangalore Airport (IXE) to Dharmasthala & Kukke",
    category: "transfer",
    badge: "Flight-Tracked",
    days: 1,
    distanceNote: "75 km to Dharmasthala · 105 km to Kukke",
    pickupPoints: "Mangalore International Airport (IXE) & Mangalore Central / Junction Station",
    tagline: "IXE Airport ↔ Polali / Kateel ↔ Dharmasthala ↔ Gante Ganapathi ↔ Kukke",
    summary:
      "Direct, stress-free airport cabs from Mangaluru International Airport (IXE) to Dharmasthala, Southadka Gante Ganapathi, and Kukke Subramanya — one-way drop or multi-day package.",
    temples: [
      "Sri Kshetra Dharmasthala",
      "Southadka Gante Ganapathi",
      "Kukke Sri Subramanya",
      "Kateel / Polali (en route)",
    ],
    includes: [
      "Flight tracking & airport arrival pickup",
      "Clean AC sedan or 7-seater SUV with luggage space",
      "Transparent all-inclusive quote on WhatsApp",
      "Experienced highway & ghat drivers",
    ],
    itinerary: [
      { time: "Arrival", note: "Meet & greet at Mangalore Airport (IXE) arrival gate" },
      { time: "En route", note: "Optional quick darshan at Polali Rajarajeshwari or Kateel Temple" },
      { time: "1 hr 45 min", note: "Arrive at Sri Kshetra Dharmasthala or Kokkada / Southadka" },
      { time: "2 hr 30 min", note: "Direct drop at Kukke Subramanya or continue as 2-day temple circuit" },
    ],
  },
  {
    slug: "kokkada-parikrama",
    name: "Kokkada Parikrama",
    category: "1-day",
    days: 1,
    distanceNote: "~95 km local circuit",
    pickupPoints: "Kokkada, Dharmasthala, Belthangady, or Ujire",
    tagline: "Vidyanatheshwara · Southadka Gante Ganapathi · Shibaje · Shishila · Dharmasthala",
    summary:
      "Our beloved home-ground 1-day circuit through the quiet village temples surrounding Kokkada — starting at Vidyanatheshwara, visiting roofless Gante Ganapathi, Matsya Tirtha at Shishila, and concluding at Dharmasthala.",
    temples: [
      "Kokkada Vidyanatheshwara",
      "Southadka Gante Ganapathi",
      "Shibaje Vishnumurthy",
      "Shishileshwara",
      "Sri Kshetra Dharmasthala",
    ],
    includes: [
      "AC vehicle with Kokkada-native driver",
      "Fuel, parking & tolls",
      "Bottled water",
      "Local temple stories & optimal sequence",
    ],
    itinerary: [
      { time: "6:00 AM", note: "Kokkada Sri Vidyanatheshwara morning darshan" },
      { time: "7:30 AM", note: "Southadka Sri Mahaganapathi (Gante Ganapathi) open-air shrine" },
      { time: "9:30 AM", note: "Shibaje Vishnumurthy temple" },
      { time: "11:30 AM", note: "Shishileshwara temple & Matsya Tirtha on the Kapila river" },
      { time: "1:30 PM", note: "Traditional sattvic lunch & rest" },
      { time: "3:30 PM", note: "Sri Kshetra Dharmasthala darshan & evening aarti" },
      { time: "8:00 PM", note: "Return drop-off" },
    ],
  },
  {
    slug: "mangalore-devi-darshana",
    name: "Mangalore Devi Darshana",
    category: "1-day",
    days: 1,
    distanceNote: "~210 km round-trip",
    pickupPoints: "Kokkada, Dharmasthala, Belthangady, or Mangalore",
    tagline: "Polali · Kateel · Mangaladevi · Kudroli Gokarnanatha",
    summary:
      "A reverent 1-day Devi loop covering Polali Rajarajeshwari, island-temple Kateel Durgaparameshwari, historic Mangaladevi, and the golden evening aarti at Kudroli Gokarnanatha.",
    temples: [
      "Polali Rajarajeshwari",
      "Kateel Durgaparameshwari",
      "Sri Mangaladevi",
      "Kudroli Gokarnanatha",
    ],
    includes: [
      "AC vehicle with driver",
      "Fuel, parking & tolls",
      "Bottled water",
      "Darshan-timed itinerary",
    ],
    itinerary: [
      { time: "5:30 AM", note: "Pickup from Kokkada / Dharmasthala / Belthangady" },
      { time: "8:00 AM", note: "Polali Sri Rajarajeshwari darshan" },
      { time: "10:30 AM", note: "Kateel Sri Durgaparameshwari river island darshan" },
      { time: "1:00 PM", note: "Sattvic lunch break" },
      { time: "3:00 PM", note: "Sri Mangaladevi Temple, Bolar" },
      { time: "5:30 PM", note: "Kudroli Sri Gokarnanatha evening aarti" },
      { time: "9:00 PM", note: "Return drop-off" },
    ],
  },
  {
    slug: "udupi-kollur-murudeshwar-2-day",
    name: "Udupi · Kollur Mookambika · Murudeshwar",
    category: "2-day",
    days: 2,
    distanceNote: "~460 km coastal loop",
    pickupPoints: "Dharmasthala, Kokkada, Mangalore, or Udupi",
    tagline: "Udupi Sri Krishna · Anegudde · Kollur Mookambika · Murudeshwar",
    summary:
      "A crisp 2-day coastal temple yatra connecting Udupi Sri Krishna Matha, Anegudde Vinayaka, Kollur Mookambika, and the oceanfront Shiva statue at Murudeshwar.",
    temples: [
      "Udupi Sri Krishna Matha",
      "Anegudde Vinayaka",
      "Kollur Sri Mookambika",
      "Sri Murudeshwara",
    ],
    includes: [
      "Dedicated AC sedan or 7-seater Ertiga",
      "Highway tolls, parking & driver allowance",
      "Sunset stop at Maravanthe / Murudeshwar beach",
      "Hotel & Annadana recommendations",
    ],
    itinerary: [
      { time: "Day 1 · Morning", note: "Departure → Udupi Sri Krishna Matha & Anantheshwara darshan" },
      { time: "Day 1 · Afternoon", note: "Anegudde Vinayaka → Maravanthe Beach → Kollur Mookambika evening aarti (overnight)" },
      { time: "Day 2 · Morning", note: "Kollur morning darshan → Murudeshwar Shiva statue & Raja Gopura" },
      { time: "Day 2 · Evening", note: "Scenic coastal return to Dharmasthala, Mangalore, or Kokkada" },
    ],
  },
  {
    slug: "arabian-sea-yatra",
    name: "Arabian Sea Grand Yatra",
    category: "multi-day",
    badge: "Complete Coast",
    days: 4,
    distanceNote: "~680 km grand loop",
    pickupPoints: "Dharmasthala, Kukke, Kokkada, or Mangalore Airport/Station",
    tagline: "Udupi · Anegudde · Kollur · Murudeshwar · Idagunji · Gokarna",
    summary:
      "Four unhurried days tracing the greatest temples and serene beaches of Coastal Karnataka — from Udupi Krishna and Kollur Mookambika to Murudeshwar and Gokarna Mahabaleshwar.",
    temples: [
      "Udupi Sri Krishna",
      "Anegudde Vinayaka",
      "Kollur Mookambika",
      "Murudeshwar",
      "Idagunji Ganapathi",
      "Gokarna Mahabaleshwar",
    ],
    includes: [
      "4-day AC vehicle with veteran coastal driver",
      "Fuel, tolls, parking & driver accommodation",
      "Beach & viewpoint stops (Maravanthe, Om Beach)",
      "Hotel booking assistance on request",
    ],
    itinerary: [
      { time: "Day 1", note: "Kokkada / Dharmasthala → Mangaladevi → Kudroli → Udupi Sri Krishna Matha (stay Udupi)" },
      { time: "Day 2", note: "Udupi → Anegudde Vinayaka → Kollur Sri Mookambika → Maravanthe beach (stay Kollur)" },
      { time: "Day 3", note: "Kollur → Murudeshwar Shiva → Idagunji Maha Ganapathi (stay Gokarna)" },
      { time: "Day 4", note: "Gokarna Mahabaleshwar darshan & Om Beach → return drop-off" },
    ],
  },
  {
    slug: "custom",
    name: "Yatra of Your Own (Custom Circuit)",
    category: "custom",
    days: 0,
    distanceNote: "Flexible distance & days",
    pickupPoints: "Anywhere in Dakshina Kannada, Udupi, Bengaluru, or Mysuru",
    tagline: "Designed around your family's temples, elders & seva timings",
    summary:
      "Need to combine Hornadu, Sringeri, Subramanya, Dharmasthala, and Gante Ganapathi — or travel with senior citizens at your own pace? Tell us your temples and we'll craft the exact route.",
    temples: [
      "Dharmasthala",
      "Kukke Subramanya",
      "Gante Ganapathi",
      "Sringeri / Horanadu",
      "Any Coastal Temple",
    ],
    includes: [
      "100% personalised route & timings",
      "Choice of Etios, Ertiga, Tata Sumo Gold, or Tempo Traveller",
      "Family-safe local drivers",
      "Direct WhatsApp coordination with founder Vishwanath A",
    ],
    itinerary: [],
  },
];

export type FleetVehicle = {
  id: string;
  name: string;
  shortName: string;
  capacity: string;
  seats: number;
  ac: boolean;
  suited: string;
  bestFor: string;
  notes: string;
  image: string;
};

export const FLEET: FleetVehicle[] = [
  {
    id: "ertiga",
    name: "Maruti Suzuki Ertiga (AC)",
    shortName: "Maruti Ertiga (6+1)",
    capacity: "6 + 1",
    seats: 6,
    ac: true,
    suited: "Family pilgrimages & airport transfers",
    bestFor: "4–6 pilgrims with luggage",
    notes:
      "Smooth petrol/CNG AC 7-seater with comfortable three-row seating — our most popular vehicle for Dharmasthala, Kukke Subramanya, and Southadka Gante Ganapathi family yatras.",
    image: fleetErtiga,
  },
  {
    id: "etios",
    name: "Toyota Etios (AC Sedan)",
    shortName: "Toyota Etios (4+1)",
    capacity: "4 + 1",
    seats: 4,
    ac: true,
    suited: "Couples, seniors & highway transfers",
    bestFor: "1–4 pilgrims · huge boot space",
    notes:
      "Spacious, whisper-quiet AC sedan with generous legroom and luggage space — ideal for Mangalore Airport pickups, Subrahmanya Road station drops, and Udupi/Kollur trips.",
    image: fleetEtios,
  },
  {
    id: "sumo",
    name: "Tata Sumo Gold (7+1 / 9+1)",
    shortName: "Tata Sumo Gold (7+1)",
    capacity: "7 + 1",
    seats: 7,
    ac: true,
    suited: "Large families, ghat roads & heavy luggage",
    bestFor: "7–9 pilgrims · roof luggage carrier",
    notes:
      "Spacious, rugged Tata Sumo Gold with overhead luggage carrier — built for Western Ghats temple routes, big family pilgrimages, and smooth village road travel across Dharmasthala, Kukke, and Shishila.",
    image: fleetSumo,
  },
];

export type TaxiRoute = {
  slug: string;
  title: string;
  shortTitle: string;
  h1: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  heroSummary: string;
  directAnswer: string;
  keyStats: { label: string; value: string }[];
  popularDrops: { destination: string; distance: string; time: string; note: string }[];
  whyUs: string[];
  faqs: { q: string; a: string }[];
  defaultPickup: string;
  defaultTemples: string[];
  image: string;
  relatedPackageSlugs: string[];
};

export const TAXI_ROUTES: TaxiRoute[] = [
  {
    slug: "dharmasthala",
    title: "Taxi Service in Dharmasthala",
    shortTitle: "Taxi in Dharmasthala",
    h1: "Reliable Taxi Service in Dharmasthala",
    eyebrow: "24/7 Local Cab Service · 25 km Base in Kokkada",
    metaTitle: "Taxi Service in Dharmasthala — 24/7 Cabs to Kukke, Southadka & Mangalore | Shree Ganesh Prasad",
    metaDescription:
      "Book a trusted local taxi in Dharmasthala with Shree Ganesh Prasad Tours & Travels (Est. 1994). Clean AC Ertiga, Etios & Tata Sumo Gold cabs to Kukke Subramanya, Gante Ganapathi (Southadka), Subrahmanya Road Station & Mangalore Airport. Call +91 94812 66777.",
    heroSummary:
      "Need a dependable cab right near Sri Kshetra Dharmasthala? Based just 25 km away in Kokkada since 1994, our local drivers reach Dharmasthala lodges and temple gates quickly for one-way drops, Kukke Subramanya combos, Southadka Gante Ganapathi visits, and Mangalore Airport transfers.",
    directAnswer:
      "Shree Ganesh Prasad Tours & Travels provides 24/7 taxi service in Dharmasthala with AC Toyota Etios (4+1), Maruti Ertiga (6+1), and Tata Sumo Gold (7+1) vehicles. Popular routes include Dharmasthala to Southadka Gante Ganapathi (17 km / 25 min), Dharmasthala to Kukke Subramanya (55 km / 1 hr 20 min), and Dharmasthala to Mangalore Airport (75 km / 1 hr 45 min). Call or WhatsApp +91 94812 66777 for instant booking.",
    keyStats: [
      { label: "Dispatch Base", value: "Kokkada (25 km)" },
      { label: "To Gante Ganapathi", value: "17 km · 25 min" },
      { label: "To Kukke Subramanya", value: "55 km · 1h 20m" },
      { label: "To Mangalore Airport", value: "75 km · 1h 45m" },
    ],
    popularDrops: [
      { destination: "Southadka Gante Ganapathi", distance: "17 km", time: "25 mins", note: "Open-air Ganesha shrine on the Kokkada road" },
      { destination: "Kukke Sri Subramanya", distance: "55 km", time: "1 hr 20 mins", note: "Via Kokkada & Gundya — stop at Southadka en route" },
      { destination: "Shishileshwara (Shishila)", distance: "35 km", time: "55 mins", note: "Sacred Matsya Tirtha river fish sanctuary" },
      { destination: "Subrahmanya Road Station (SBHR)", distance: "48 km", time: "1 hr 10 mins", note: "Direct railway station drop & pickup" },
      { destination: "Mangalore Airport (IXE)", distance: "75 km", time: "1 hr 45 mins", note: "Flight-tracked airport transfers" },
      { destination: "Kateel / Mangaladevi", distance: "78 km", time: "2 hrs", note: "1-day Mangalore Devi Darshana loop" },
    ],
    whyUs: [
      "30+ years of local driving experience on Dharmasthala, Belthangady & Western Ghats roads.",
      "Zero rush during darshan or Annadana — our drivers wait patiently while your family prays.",
      "Transparent fares with zero hidden charges; instant quote on WhatsApp before you travel.",
      "Fluent local drivers speaking Kannada, Tulu, English, Hindi, Konkani & Malayalam.",
    ],
    faqs: [
      {
        q: "How do I book a taxi in Dharmasthala?",
        a: "Call or WhatsApp Shree Ganesh Prasad Tours & Travels at +91 94812 66777 with your pickup point (Dharmasthala temple gate, lodge, or bus stand), date, and number of travellers. We confirm vehicle and driver details immediately.",
      },
      {
        q: "Can I cover Dharmasthala, Southadka Gante Ganapathi, and Kukke Subramanya in one day?",
        a: "Yes! This is our most popular 1-day taxi package (~130 km total). Starting around 6:30–7:00 AM, families comfortably complete Dharmasthala darshan, Southadka Gante Ganapathi (17 km away), and Kukke Subramanya by evening.",
      },
      {
        q: "Are cabs available for early morning pickups from Dharmasthala to Mangalore Airport?",
        a: "Yes, we operate 24/7 pre-booked pickups from Dharmasthala lodges to Mangalore International Airport (IXE, 75 km, ~1 hr 45 min) and Mangalore Junction/Central railway stations.",
      },
    ],
    defaultPickup: "Dharmasthala",
    defaultTemples: ["dharmasthala", "southadka", "kukke-subramanya"],
    image: destDharmasthala,
    relatedPackageSlugs: ["dharmasthala-kukke-gante-ganapathi-1-day", "dharmasthala-kukke-shishila-2-day"],
  },
  {
    slug: "kukke-subramanya",
    title: "Taxi Service in Kukke Subramanya",
    shortTitle: "Taxi in Kukke Subramanya",
    h1: "Trusted Taxi Service in Kukke Subramanya",
    eyebrow: "Temple Cabs · Sarpa Samskara Waiting · Station Drops",
    metaTitle: "Taxi Service in Kukke Subramanya — Cabs to Dharmasthala, Gante Ganapathi & Nettana Station | Shree Ganesh Prasad",
    metaDescription:
      "Book clean AC cabs in Kukke Subramanya for Subrahmanya Road Station (SBHR) pickup, Dharmasthala & Southadka Gante Ganapathi temple tours, and Mangalore Airport drops. Local drivers since 1994. Call +91 94812 66777.",
    heroSummary:
      "Travelling to Kukke Sri Subramanya for Sarpa Samskara, Ashlesha Bali, or family darshan? Our Kukke Subramanya cab service handles Subrahmanya Road Railway Station (Nettana) pickups, early-morning temple drops, and same-day circuits to Southadka Gante Ganapathi and Dharmasthala.",
    directAnswer:
      "Shree Ganesh Prasad Tours & Travels offers reliable taxi service in Kukke Subramanya, covering Subrahmanya Road Railway Station (12 km / 20 min), Southadka Gante Ganapathi (38 km / 55 min), Sri Kshetra Dharmasthala (55 km / 1 hr 20 min), and Mangalore Airport (105 km / 2 hr 30 min). Book AC Etios, Ertiga, or Tata Sumo Gold via +91 94812 66777.",
    keyStats: [
      { label: "To Nettana Station", value: "12 km · 20 min" },
      { label: "To Gante Ganapathi", value: "38 km · 55 min" },
      { label: "To Dharmasthala", value: "55 km · 1h 20m" },
      { label: "To Mangalore Airport", value: "105 km · 2h 30m" },
    ],
    popularDrops: [
      { destination: "Subrahmanya Road Station (SBHR)", distance: "12 km", time: "20 mins", note: "24/7 train pickup & drop at Nettana" },
      { destination: "Southadka Gante Ganapathi", distance: "38 km", time: "55 mins", note: "Perfect en-route stop to Dharmasthala" },
      { destination: "Sri Kshetra Dharmasthala", distance: "55 km", time: "1 hr 20 mins", note: "One-way cab or same-day return" },
      { destination: "Shishileshwara Temple", distance: "32 km", time: "50 mins", note: "Peaceful forest & river temple" },
      { destination: "Mangalore Airport (IXE)", distance: "105 km", time: "2 hr 30 mins", note: "Direct highway AC cab" },
      { destination: "Madikeri / Coorg", distance: "78 km", time: "2 hr 15 mins", note: "Hill-station extension via Sampaje Ghat" },
    ],
    whyUs: [
      "Drivers familiar with Kumaradhara river bath ghats, Adi Subramanya & seva schedules.",
      "Patient multi-hour waiting while your family completes Sarpa Samskara or Ashlesha Bali.",
      "Immediate pickups from Subrahmanya Road (Nettana) railway station even for 4:00 AM trains.",
      "Well-maintained AC Ertiga & Etios vehicles with ample luggage space for multi-day stays.",
    ],
    faqs: [
      {
        q: "How far is Kukke Subramanya from Subrahmanya Road Railway Station?",
        a: "Kukke Subramanya temple is 12 km (about 20–25 minutes by taxi) from Subrahmanya Road Railway Station (station code: SBHR, located at Nettana). We provide 24/7 pre-booked station pickups.",
      },
      {
        q: "What is the best route from Kukke Subramanya to Dharmasthala?",
        a: "The smoothest scenic route is via Gundya, Kokkada, and Southadka (55 km, ~1 hr 20 min). Most pilgrims stop at Southadka Sri Mahaganapathi (Gante Ganapathi) along this exact road with zero detour.",
      },
      {
        q: "Do your drivers wait during Sarpa Samskara puja?",
        a: "Yes. We offer full-day and 2-day dedicated cab packages where your vehicle and driver stay available at Kukke Subramanya throughout your seva timings.",
      },
    ],
    defaultPickup: "Kukke Subramanya",
    defaultTemples: ["kukke-subramanya", "southadka", "dharmasthala"],
    image: destKukke,
    relatedPackageSlugs: ["dharmasthala-kukke-gante-ganapathi-1-day", "subrahmanya-road-station-transfer"],
  },
  {
    slug: "gante-ganapathi-southadka",
    title: "Taxi to Gante Ganapathi (Southadka)",
    shortTitle: "Gante Ganapathi Taxi",
    h1: "Taxi Service to Gante Ganapathi Temple (Southadka)",
    eyebrow: "Just 3 km from Our Kokkada Office · Local Experts",
    metaTitle: "Gante Ganapathi (Southadka) Taxi Service — Cabs from Dharmasthala, Kukke & Kokkada | Shree Ganesh Prasad",
    metaDescription:
      "Book a local taxi to Southadka Sri Mahaganapathi (Gante Ganapathi Temple) from Dharmasthala (17 km), Kukke Subramanya (38 km), or Kokkada (3 km). Shree Ganesh Prasad Tours & Travels — Call +91 94812 66777.",
    heroSummary:
      "Southadka Sri Mahaganapathi — famously called Gante Ganapathi across Karnataka — is literally 3 km from our Kokkada home office. Whether you need a quick cab from Dharmasthala, Kukke Subramanya, or Belthangady, nobody knows the Southadka temple roads better than us.",
    directAnswer:
      "Southadka Sri Mahaganapathi Temple (Gante Ganapathi) is located in Kokkada, Belthangady Taluk — 17 km from Dharmasthala (25 min) and 38 km from Kukke Subramanya (55 min). Shree Ganesh Prasad Tours & Travels is based 3 km from the temple and offers dedicated Ertiga, Etios, and Tata Sumo Gold cabs plus combo Dharmasthala–Southadka–Kukke packages via +91 94812 66777.",
    keyStats: [
      { label: "From Our Office", value: "3 km · 5 min" },
      { label: "From Dharmasthala", value: "17 km · 25 min" },
      { label: "From Kukke Subramanya", value: "38 km · 55 min" },
      { label: "Temple Timings", value: "6:30 AM – 8:30 PM" },
    ],
    popularDrops: [
      { destination: "Sri Kshetra Dharmasthala", distance: "17 km", time: "25 mins", note: "Most popular quick combo" },
      { destination: "Kukke Sri Subramanya", distance: "38 km", time: "55 mins", note: "Direct scenic road via Gundya" },
      { destination: "Kokkada Vidyanatheshwara", distance: "3 km", time: "5 mins", note: "Ancient Shiva shrine in Kokkada" },
      { destination: "Shishileshwara (Shishila)", distance: "21 km", time: "35 mins", note: "Kapila river fish temple" },
      { destination: "Belthangady / Ujire", distance: "24 km", time: "35 mins", note: "Town & lodge drops" },
      { destination: "Subrahmanya Road Station", distance: "32 km", time: "45 mins", note: "Direct train pickup/drop" },
    ],
    whyUs: [
      "Our office is in Kokkada — just 5 minutes from Gante Ganapathi temple gate.",
      "Drivers help elders with smooth drop-off near the temple entrance and know where to get bells (Gante) & Avalakki Panchakajjaya prasada.",
      "Easily add Southadka to any Dharmasthala or Kukke Subramanya taxi trip.",
      "Available 7 days a week including Sankashti Chaturthi & Ganesha Chaturthi.",
    ],
    faqs: [
      {
        q: "Where is Gante Ganapathi Temple located?",
        a: "Gante Ganapathi (officially Sri Mahaganapathi Kshetra, Southadka) is located in Kokkada village, Belthangady Taluk, Dakshina Kannada — 17 km from Dharmasthala and 38 km from Kukke Subramanya.",
      },
      {
        q: "Why is Southadka called Gante Ganapathi?",
        a: "Devotees tie brass bells (Gante in Kannada) around the open-air temple premises as a vow (Harake) when their wishes are fulfilled — giving Southadka Mahaganapathi the beloved name Gante Ganapathi.",
      },
      {
        q: "Can I get a taxi from Dharmasthala to Gante Ganapathi and back?",
        a: "Yes! A round-trip taxi from Dharmasthala to Southadka Gante Ganapathi takes about 1.5 to 2 hours including relaxed darshan. Call or WhatsApp +91 94812 66777 for an instant cab.",
      },
    ],
    defaultPickup: "Dharmasthala",
    defaultTemples: ["southadka", "dharmasthala"],
    image: destSouthadka,
    relatedPackageSlugs: ["dharmasthala-kukke-gante-ganapathi-1-day", "kokkada-parikrama"],
  },
  {
    slug: "dharmasthala-to-kukke-subramanya",
    title: "Dharmasthala to Kukke Subramanya Taxi",
    shortTitle: "Dharmasthala ↔ Kukke Cab",
    h1: "Dharmasthala to Kukke Subramanya Taxi & Return Cab",
    eyebrow: "55 km Scenic Route · Includes Optional Gante Ganapathi Stop",
    metaTitle: "Dharmasthala to Kukke Subramanya Taxi — One-Way & Return Cab via Gante Ganapathi | Shree Ganesh Prasad",
    metaDescription:
      "Book a private AC taxi from Dharmasthala to Kukke Subramanya (55 km, 1 hr 20 min) with an optional stop at Southadka Gante Ganapathi. One-way drop or same-day return. Call +91 94812 66777.",
    heroSummary:
      "The #1 pilgrimage road in Dakshina Kannada. Travel comfortably from Sri Kshetra Dharmasthala to Kukke Sri Subramanya (or Kukke to Dharmasthala) in a clean AC sedan or 7-seater Ertiga — with an easy en-route darshan at Southadka Gante Ganapathi.",
    directAnswer:
      "The distance from Dharmasthala to Kukke Subramanya by road is 55 km (approx. 1 hour 20 minutes via Kokkada and Gundya). Shree Ganesh Prasad Tours & Travels offers one-way drops and same-day return AC cabs with an optional stop at Southadka Gante Ganapathi (17 km from Dharmasthala). Call +91 94812 66777.",
    keyStats: [
      { label: "One-Way Distance", value: "55 km" },
      { label: "Drive Time", value: "1 hr 20 min" },
      { label: "En-Route Temple", value: "Gante Ganapathi" },
      { label: "Vehicles", value: "Etios · Ertiga · Sumo" },
    ],
    popularDrops: [
      { destination: "Dharmasthala → Kukke (Direct)", distance: "55 km", time: "1 hr 20 mins", note: "One-way private cab drop" },
      { destination: "Dharmasthala → Gante Ganapathi → Kukke", distance: "60 km", time: "2 hrs (with darshan)", note: "Most popular pilgrimage transfer" },
      { destination: "Dharmasthala ↔ Kukke Same-Day Return", distance: "120 km", time: "6–8 hrs", note: "Full waiting included for darshan & lunch" },
      { destination: "Kukke → Dharmasthala → Mangalore", distance: "130 km", time: "3 hr 30 mins", note: "Airport or railway station connection" },
    ],
    whyUs: [
      "Located directly midway at Kokkada — meaning faster arrival at either Dharmasthala or Kukke.",
      "Zero detour to visit Southadka Gante Ganapathi on the way.",
      "Experienced ghat-road drivers who drive smoothly for elders and kids prone to motion sickness.",
      "Both one-way drops and same-day return packages available.",
    ],
    faqs: [
      {
        q: "How long does it take by taxi from Dharmasthala to Kukke Subramanya?",
        a: "By private cab, Dharmasthala to Kukke Subramanya takes about 1 hour 15 minutes to 1 hour 30 minutes (55 km) via Kokkada and Gundya. Add 40–45 minutes if stopping at Southadka Gante Ganapathi.",
      },
      {
        q: "Is a one-way taxi available from Dharmasthala to Kukke Subramanya?",
        a: "Yes, we provide both one-way drops and same-day return cabs between Dharmasthala and Kukke Subramanya in Etios, Ertiga, and Tata Sumo Gold.",
      },
    ],
    defaultPickup: "Dharmasthala",
    defaultTemples: ["dharmasthala", "southadka", "kukke-subramanya"],
    image: destDharmasthala,
    relatedPackageSlugs: ["dharmasthala-kukke-gante-ganapathi-1-day", "dharmasthala-kukke-shishila-2-day"],
  },
  {
    slug: "subrahmanya-road-station",
    title: "Subrahmanya Road Railway Station Taxi",
    shortTitle: "Subrahmanya Road Station Taxi",
    h1: "Subrahmanya Road Railway Station (SBHR / Nettana) Taxi",
    eyebrow: "24/7 Train Pickup · Kukke (12 km) · Dharmasthala (48 km)",
    metaTitle: "Subrahmanya Road Railway Station (SBHR) Taxi to Kukke & Dharmasthala | Shree Ganesh Prasad",
    metaDescription:
      "Pre-book 24/7 taxi pickup from Subrahmanya Road Railway Station (Nettana / SBHR) to Kukke Subramanya (12 km), Southadka Gante Ganapathi (32 km) & Dharmasthala (48 km). Call +91 94812 66777.",
    heroSummary:
      "Arriving at Subrahmanya Road Railway Station (Nettana / SBHR) on an early-morning Bengaluru or Mysuru train? Skip last-minute bargaining — your verified AC cab and local driver will be waiting outside the station exit.",
    directAnswer:
      "Subrahmanya Road Railway Station (SBHR, Nettana) is 12 km from Kukke Subramanya (20 min), 32 km from Southadka Gante Ganapathi (45 min), and 48 km from Dharmasthala (1 hr 10 min). Shree Ganesh Prasad Tours & Travels offers 24/7 pre-booked station pickups and full-day temple circuit cabs. Call +91 94812 66777.",
    keyStats: [
      { label: "Station Code", value: "SBHR (Nettana)" },
      { label: "To Kukke Temple", value: "12 km · 20 min" },
      { label: "To Gante Ganapathi", value: "32 km · 45 min" },
      { label: "To Dharmasthala", value: "48 km · 1h 10m" },
    ],
    popularDrops: [
      { destination: "Kukke Sri Subramanya Temple", distance: "12 km", time: "20 mins", note: "Direct drop to temple / lodge" },
      { destination: "Southadka Gante Ganapathi", distance: "32 km", time: "45 mins", note: "Open-air Ganesha shrine" },
      { destination: "Sri Kshetra Dharmasthala", distance: "48 km", time: "1 hr 10 mins", note: "Direct drop or combo tour" },
      { destination: "Full-Day Kukke + Gante Ganapathi + Dharmasthala", distance: "135 km", time: "10–11 hrs", note: "Return drop at SBHR for evening train" },
    ],
    whyUs: [
      "We track live train arrival status so your driver is ready even if the train is delayed.",
      "Safe for solo travellers, women, and elderly families arriving at 4:00–5:30 AM.",
      "Pre-agreed transparent fare confirmed on WhatsApp before you board your train.",
    ],
    faqs: [
      {
        q: "Are taxis available at Subrahmanya Road station at 4:30 AM?",
        a: "Yes! When you pre-book with Shree Ganesh Prasad Tours & Travels (+91 94812 66777), your driver waits outside Subrahmanya Road (Nettana) station for early-morning arrivals from Bengaluru and Mysuru.",
      },
      {
        q: "Can we visit Kukke, Gante Ganapathi, and Dharmasthala between morning arrival and night return train?",
        a: "Yes — many families arrive at SBHR in the morning, keep their luggage safely in our cab, complete Kukke Subramanya, Southadka Gante Ganapathi, and Dharmasthala darshan, and get dropped back at SBHR in time for their evening/night train.",
      },
    ],
    defaultPickup: "Subrahmanya Road Station (SBHR)",
    defaultTemples: ["kukke-subramanya", "southadka", "dharmasthala"],
    image: destKukke,
    relatedPackageSlugs: ["subrahmanya-road-station-transfer", "dharmasthala-kukke-gante-ganapathi-1-day"],
  },
  {
    slug: "mangalore-airport-to-dharmasthala",
    title: "Mangalore Airport to Dharmasthala & Kukke Taxi",
    shortTitle: "Mangalore Airport Taxi",
    h1: "Mangalore Airport (IXE) to Dharmasthala & Kukke Subramanya Taxi",
    eyebrow: "Flight-Tracked Pickups · Direct AC Highway Cabs",
    metaTitle: "Mangalore Airport (IXE) to Dharmasthala & Kukke Subramanya Taxi | Shree Ganesh Prasad Tours",
    metaDescription:
      "Book reliable AC taxis from Mangalore International Airport (IXE) to Dharmasthala (75 km), Southadka Gante Ganapathi (82 km) & Kukke Subramanya (105 km). Flight-tracked pickups. Call +91 94812 66777.",
    heroSummary:
      "Flying into Mangaluru International Airport (IXE) for a family pilgrimage? Enjoy a clean, air-conditioned Etios or Ertiga waiting at arrivals to take you straight to Dharmasthala, Southadka Gante Ganapathi, Kukke Subramanya, or Kateel.",
    directAnswer:
      "Mangalore International Airport (IXE) is 75 km from Dharmasthala (~1 hr 45 min) and 105 km from Kukke Subramanya (~2 hr 30 min). Shree Ganesh Prasad Tours & Travels provides flight-tracked one-way airport transfers and multi-day Coastal Karnataka pilgrimage packages. Call +91 94812 66777.",
    keyStats: [
      { label: "IXE → Dharmasthala", value: "75 km · 1h 45m" },
      { label: "IXE → Gante Ganapathi", value: "82 km · 2h 00m" },
      { label: "IXE → Kukke", value: "105 km · 2h 30m" },
      { label: "IXE → Kateel", value: "19 km · 30 min" },
    ],
    popularDrops: [
      { destination: "Sri Kshetra Dharmasthala", distance: "75 km", time: "1 hr 45 mins", note: "Via Bantwal & Ujire" },
      { destination: "Southadka Gante Ganapathi", distance: "82 km", time: "2 hrs", note: "Direct Kokkada highway" },
      { destination: "Kukke Sri Subramanya", distance: "105 km", time: "2 hr 30 mins", note: "Via Uppinangady & Kadaba" },
      { destination: "Kateel Durgaparameshwari", distance: "19 km", time: "30 mins", note: "Easy first stop right after landing" },
    ],
    whyUs: [
      "Flight arrival tracking — your cab adjusts automatically if your flight is early or delayed.",
      "Experienced local drivers who double as temple guides for the entire coast.",
      "Optional en-route stop at Kateel Durgaparameshwari or Polali Rajarajeshwari.",
    ],
    faqs: [
      {
        q: "How much time does it take from Mangalore Airport to Dharmasthala by taxi?",
        a: "It takes approximately 1 hour 45 minutes to 2 hours (75 km) via the BC Road – Belthangady – Ujire highway.",
      },
      {
        q: "Can we book a round-trip cab from Mangalore Airport covering Dharmasthala, Kukke, Udupi, and Kollur?",
        a: "Yes! We specialize in 2-day, 3-day, and 4-day airport-to-airport pilgrimage circuits covering Dharmasthala, Kukke Subramanya, Gante Ganapathi, Kateel, Udupi, Kollur Mookambika, and Murudeshwar.",
      },
    ],
    defaultPickup: "Mangalore Airport (IXE)",
    defaultTemples: ["dharmasthala", "southadka", "kukke-subramanya"],
    image: destKateel,
    relatedPackageSlugs: ["mangalore-airport-dharmasthala-kukke-transfer", "dharmasthala-kukke-shishila-2-day"],
  },
  {
    slug: "belthangady-kokkada",
    title: "Belthangady, Ujire & Kokkada Taxi Service",
    shortTitle: "Belthangady & Kokkada Taxi",
    h1: "Local & Outstation Taxi in Belthangady, Ujire & Kokkada",
    eyebrow: "Our Home Turf Since 1994 · Local & Outstation Cabs",
    metaTitle: "Taxi Service in Belthangady, Ujire & Kokkada — 24/7 Local & Temple Cabs | Shree Ganesh Prasad",
    metaDescription:
      "Trusted taxi service in Belthangady, Ujire & Kokkada since 1994. Book AC Ertiga, Etios & Tata Sumo Gold for SDM College/Hospital visits, Dharmasthala, Southadka Gante Ganapathi, Kukke & airport drops. Call +91 94812 66777.",
    heroSummary:
      "Rooted in Kokkada, Belthangady Taluk since 1994, we are the neighbourhood travel agency families call for temple visits, SDM Ujire trips, wedding guest transport, Shishila outings, and Mangalore/Bengaluru outstation cabs.",
    directAnswer:
      "Shree Ganesh Prasad Tours & Travels is headquartered in Kokkada, Belthangady Taluk (PIN 574198) and provides local and outstation taxi services across Belthangady, Ujire, Kokkada, Dharmasthala, Southadka, and Kukke Subramanya since 1994. Call +91 94812 66777.",
    keyStats: [
      { label: "Headquarters", value: "Kokkada, 574198" },
      { label: "Est. Since", value: "1994 (30+ Yrs)" },
      { label: "To Ujire / SDM", value: "21 km · 30 min" },
      { label: "To Belthangady", value: "25 km · 35 min" },
    ],
    popularDrops: [
      { destination: "Southadka Gante Ganapathi", distance: "3 km", time: "5 mins", note: "Immediate pickup from Kokkada" },
      { destination: "Shishileshwara (Shishila)", distance: "18 km", time: "30 mins", note: "Tata Sumo Gold or AC cab available" },
      { destination: "Ujire (SDM College / Hospital)", distance: "21 km", time: "30 mins", note: "Student & family pickups" },
      { destination: "Sri Kshetra Dharmasthala", distance: "25 km", time: "35 mins", note: "Quick temple & lodge transfers" },
    ],
    whyUs: [
      "Personally managed by founder Vishwanath A from Kokkada.",
      "Spacious Tata Sumo Gold with roof luggage carrier available for large groups and ghat roads.",
      "Trusted by three generations of Belthangady & Coastal Karnataka families.",
    ],
    faqs: [
      {
        q: "Where is Shree Ganesh Prasad Tours & Travels located?",
        a: "We are located in Kokkada, Belthangady Taluk, Dakshina Kannada, Karnataka 574198 — just 3 km from Southadka Gante Ganapathi Temple and 25 km from Dharmasthala.",
      },
      {
        q: "Do you provide taxis for SDM Ujire and Mangalore hospital or airport visits?",
        a: "Yes, we regularly serve Ujire, Belthangady, Kokkada, and Dharmasthala residents and visitors for airport drops, Mangalore city visits, and outstation family trips.",
      },
    ],
    defaultPickup: "Kokkada",
    defaultTemples: ["southadka", "shishila", "dharmasthala"],
    image: galleryGhatRoad,
    relatedPackageSlugs: ["kokkada-parikrama", "dharmasthala-kukke-gante-ganapathi-1-day"],
  },
];

export const DISTANCE_MATRIX = [
  { route: "Kokkada ↔ Southadka (Gante Ganapathi)", distanceKm: 3, time: "5 mins", highlight: "Our doorstep" },
  { route: "Dharmasthala ↔ Southadka (Gante Ganapathi)", distanceKm: 17, time: "25 mins", highlight: "Direct road" },
  { route: "Subrahmanya Road Station (SBHR) ↔ Kukke", distanceKm: 12, time: "20 mins", highlight: "24/7 train pickup" },
  { route: "Kokkada ↔ Sri Kshetra Dharmasthala", distanceKm: 25, time: "35 mins", highlight: "Fast dispatch" },
  { route: "Kukke Subramanya ↔ Southadka (Gante Ganapathi)", distanceKm: 38, time: "55 mins", highlight: "Via Gundya" },
  { route: "Dharmasthala ↔ Kukke Subramanya", distanceKm: 55, time: "1 hr 20 mins", highlight: "#1 Yatra Route" },
  { route: "Mangalore Airport (IXE) ↔ Dharmasthala", distanceKm: 75, time: "1 hr 45 mins", highlight: "Flight-tracked" },
  { route: "Mangalore Airport (IXE) ↔ Kukke Subramanya", distanceKm: 105, time: "2 hr 30 mins", highlight: "AC Highway Cab" },
];

export const HOME_FAQS = [
  {
    q: "Which is the best taxi service near Dharmasthala, Kukke Subramanya, and Gante Ganapathi?",
    a: "Shree Ganesh Prasad Tours & Travels, based in Kokkada (between Dharmasthala and Kukke Subramanya, just 3 km from Southadka Gante Ganapathi), has served pilgrim families since 1994 with clean AC Toyota Etios, Maruti Ertiga, and Tata Sumo Gold cabs.",
  },
  {
    q: "Can we visit Dharmasthala, Gante Ganapathi (Southadka), and Kukke Subramanya in one day?",
    a: "Yes! Our 1-Day Sacred Triangle package covers Sri Kshetra Dharmasthala, Southadka Sri Mahaganapathi (Gante Ganapathi), and Kukke Sri Subramanya (~130 km total) comfortably in 8–10 hours with zero rush during darshan or Annadana.",
  },
  {
    q: "Do you offer pickups from Subrahmanya Road Railway Station (Nettana / SBHR) and Mangalore Airport (IXE)?",
    a: "Yes. We provide 24/7 pre-booked pickups from Subrahmanya Road Railway Station (12 km from Kukke), Mangalore International Airport (75 km from Dharmasthala), and Mangalore Central/Junction stations with live train and flight tracking.",
  },
  {
    q: "What vehicles are available for families and elders?",
    a: "We offer AC Toyota Etios (4+1) for couples and small families, AC Maruti Suzuki Ertiga (6+1) for families of 5–6 with luggage, spacious Tata Sumo Gold (7+1) with roof carrier for larger families & ghat roads, and Tempo Travellers on request.",
  },
  {
    q: "How do I get an instant taxi quote and confirm my booking?",
    a: "Use our Interactive Yatra Planner on this page or message us directly on WhatsApp at +91 94812 66777 with your date, pickup point, and temples. Founder Vishwanath A responds personally with a transparent all-inclusive quote.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Lakshmi Rao",
    place: "Bengaluru",
    trip: "Dharmasthala · Gante Ganapathi · Kukke",
    text: "We took my parents to Dharmasthala, Southadka Gante Ganapathi, and Kukke Subramanya. The driver knew every turn and waited patiently while we did our pujas. Felt like family.",
  },
  {
    name: "Suresh Bhat",
    place: "Udupi",
    trip: "Multi-Gen Coastal Yatra",
    text: "Three generations, spotless vehicle, polite local driver, zero rush. They timed our darshan and Annadana stops perfectly. We will only call Shree Ganesh Prasad now.",
  },
  {
    name: "Anjali Kamath",
    place: "Mangaluru",
    trip: "Kollur Mookambika & Murudeshwar",
    text: "Our annual Mookambika trip. Vishwanath ji handles the route, timing, and even temple guidance. We just sit back and chant.",
  },
];

export const NAV_LINKS = [
  { label: "Taxi Routes", to: "/taxi" as const },
  { label: "Packages", to: "/packages" as const },
  { label: "Destinations", to: "/destinations" as const },
  { label: "Fleet", to: "/fleet" as const },
  { label: "About", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];
