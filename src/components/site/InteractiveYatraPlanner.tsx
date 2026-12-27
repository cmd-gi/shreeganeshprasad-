import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  Car,
  Check,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
import { DESTINATIONS, FLEET, SITE } from "@/data/site";

const PICKUP_OPTIONS = [
  { label: "Dharmasthala", baseOffsetKm: 25 },
  { label: "Kukke Subramanya", baseOffsetKm: 35 },
  { label: "Southadka (Gante Ganapathi)", baseOffsetKm: 3 },
  { label: "Subrahmanya Road Station (SBHR)", baseOffsetKm: 32 },
  { label: "Mangalore Airport (IXE)", baseOffsetKm: 75 },
  { label: "Mangalore Railway Station", baseOffsetKm: 82 },
  { label: "Kokkada", baseOffsetKm: 0 },
  { label: "Belthangady / Ujire", baseOffsetKm: 22 },
] as const;

const VEHICLE_OPTIONS = [
  ...FLEET.map((f) => ({
    id: f.id,
    label: f.shortName,
    detail: f.bestFor,
  })),
  {
    id: "tempo",
    label: "Tempo Traveller (12+1)",
    detail: "Large families & temple groups (on request)",
  },
];

type TripType = "Same-Day Return" | "One-Way Drop" | "Multi-Day Yatra";

const TRIP_TYPES: TripType[] = ["Same-Day Return", "One-Way Drop", "Multi-Day Yatra"];

type Props = {
  defaultPickup?: string;
  defaultTemples?: string[];
  compact?: boolean;
  heading?: string;
};

export function InteractiveYatraPlanner({
  defaultPickup = "Dharmasthala",
  defaultTemples = ["dharmasthala", "southadka", "kukke-subramanya"],
  compact = false,
  heading = "Build Your Temple Taxi Route in 10 Seconds",
}: Props) {
  const [pickup, setPickup] = useState<string>(defaultPickup);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(defaultTemples);
  const [tripType, setTripType] = useState<TripType>("Same-Day Return");
  const [vehicleId, setVehicleId] = useState<string>("ertiga");
  const [travelDate, setTravelDate] = useState<string>("");
  const [travellers, setTravellers] = useState<string>("4");

  const toggleTemple = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug)
        ? prev.length > 1
          ? prev.filter((s) => s !== slug)
          : prev
        : [...prev, slug],
    );
  };

  const estimate = useMemo(() => {
    const pickupObj = PICKUP_OPTIONS.find((p) => p.label === pickup) ?? PICKUP_OPTIONS[0];
    const chosen = DESTINATIONS.filter((d) => selectedSlugs.includes(d.slug));
    const maxTempleDist = chosen.reduce((acc, d) => Math.max(acc, d.distanceKm), 20);
    const extraStopsKm = Math.max(0, chosen.length - 1) * 22;
    const oneWayKm = Math.max(15, Math.round(pickupObj.baseOffsetKm + maxTempleDist + extraStopsKm * 0.65));
    const totalKm =
      tripType === "One-Way Drop"
        ? oneWayKm
        : tripType === "Same-Day Return"
        ? Math.round(oneWayKm * 1.85)
        : Math.round(oneWayKm * 2.15);

    const driveHours = Math.max(1, Math.round((totalKm / 42) * 10) / 10);
    const darshanHours = chosen.length * 1.5;
    const totalHours = Math.round(driveHours + darshanHours);
    const recommendedDays =
      tripType === "Multi-Day Yatra" || totalKm > 260
        ? Math.max(2, Math.ceil(totalKm / 220))
        : 1;

    return {
      chosen,
      totalKm,
      driveHours,
      totalHours,
      recommendedDays,
    };
  }, [pickup, selectedSlugs, tripType]);

  const selectedVehicle =
    VEHICLE_OPTIONS.find((v) => v.id === vehicleId) ?? VEHICLE_OPTIONS[0];

  const whatsappMessage = useMemo(() => {
    const templeList = estimate.chosen.map((t) => t.shortName).join(" → ");
    return (
      `Namaste Shree Ganesh Prasad Tours! I'd like an instant taxi quote:\n\n` +
      `• Pickup: ${pickup}\n` +
      `• Temples: ${templeList}\n` +
      `• Trip Type: ${tripType}\n` +
      `• Vehicle: ${selectedVehicle.label}\n` +
      `• Travellers: ${travellers || "Not specified"}\n` +
      `• Preferred Date: ${travelDate || "Flexible"}\n` +
      `• Est. Route: ~${estimate.totalKm} km\n\n` +
      `Please share availability and fare.`
    );
  }, [pickup, estimate, tripType, selectedVehicle, travellers, travelDate]);

  return (
    <div
      className={`border border-ink/12 bg-card rounded-sm shadow-soft overflow-hidden ${
        compact ? "" : "ring-1 ring-gold/15"
      }`}
    >
      <div className="bg-ink text-ivory px-6 md:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 text-gold eyebrow">
            <Sparkles className="size-3.5" /> Interactive Route &amp; Cab Estimator
          </div>
          <h3 className="mt-1.5 font-serif text-xl md:text-2xl text-ivory leading-snug">
            {heading}
          </h3>
        </div>
        <span className="text-[11px] uppercase tracking-[0.18em] text-ivory/65 bg-ivory/10 px-3 py-1.5 rounded-full self-start sm:self-center">
          Instant WhatsApp Quote
        </span>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Left Controls */}
        <div className="lg:col-span-7 p-6 md:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-ink/10">
          {/* 1. Pickup & Trip Mode */}
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-ink/55 mb-2">
                <MapPin className="size-3.5 text-saffron" /> Pickup Location
              </span>
              <select
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full bg-ivory border border-ink/15 rounded-sm px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-saffron"
              >
                {PICKUP_OPTIONS.map((p) => (
                  <option key={p.label} value={p.label}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-ink/55 mb-2">
                <Compass className="size-3.5 text-saffron" /> Trip Type
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {TRIP_TYPES.map((t) => {
                  const active = tripType === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTripType(t)}
                      className={`px-2 py-2.5 text-[11px] font-medium rounded-sm border transition-colors ${
                        active
                          ? "bg-maroon text-ivory border-maroon"
                          : "bg-ivory text-ink/75 border-ink/15 hover:border-saffron/60"
                      }`}
                    >
                      {t.replace(" Return", "").replace(" Drop", "").replace(" Yatra", "")}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Temples Multi-Select */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] uppercase tracking-[0.18em] text-ink/55">
                Select Temples to Visit ({selectedSlugs.length} selected)
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedSlugs(["dharmasthala", "southadka", "kukke-subramanya"])
                }
                className="text-[11px] text-saffron hover:underline"
              >
                Reset to Top 3
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {DESTINATIONS.map((d) => {
                const active = selectedSlugs.includes(d.slug);
                return (
                  <button
                    key={d.slug}
                    type="button"
                    onClick={() => toggleTemple(d.slug)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-sm text-xs font-medium border transition-all ${
                      active
                        ? "bg-saffron/15 border-saffron text-ink shadow-xs"
                        : "bg-ivory border-ink/12 text-ink/65 hover:border-ink/30 hover:text-ink"
                    }`}
                  >
                    <span
                      className={`size-3.5 rounded-full grid place-items-center ${
                        active ? "bg-saffron text-ivory" : "border border-ink/25"
                      }`}
                    >
                      {active && <Check className="size-2.5" />}
                    </span>
                    {d.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Vehicle + Travellers + Date */}
          <div className="space-y-3">
            <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-ink/55">
              <Car className="size-3.5 text-saffron" /> Choose Vehicle
            </span>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {VEHICLE_OPTIONS.map((v) => {
                const active = vehicleId === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVehicleId(v.id)}
                    className={`text-left p-3 rounded-sm border transition-all ${
                      active
                        ? "border-saffron bg-saffron/10"
                        : "border-ink/12 bg-ivory hover:border-ink/30"
                    }`}
                  >
                    <div className="text-xs font-semibold text-ink">{v.label}</div>
                    <div className="text-[11px] text-ink/55 mt-0.5">{v.detail}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-ink/55 mb-2">
                <Users className="size-3.5 text-saffron" /> Travellers
              </span>
              <input
                type="number"
                min={1}
                max={20}
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                className="w-full bg-ivory border border-ink/15 rounded-sm px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-saffron"
              />
            </label>
            <label className="block">
              <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-ink/55 mb-2">
                <Clock className="size-3.5 text-saffron" /> Preferred Date (Optional)
              </span>
              <input
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full bg-ivory border border-ink/15 rounded-sm px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-saffron"
              />
            </label>
          </div>
        </div>

        {/* Right Live Route Summary */}
        <div className="lg:col-span-5 p-6 md:p-8 bg-sand/35 flex flex-col justify-between">
          <div>
            <p className="eyebrow text-gold-deep">Live Yatra Summary</p>

            <motion.div
              key={`${pickup}-${selectedSlugs.join(",")}-${tripType}`}
              initial={{ opacity: 0.7, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-4 grid grid-cols-2 gap-3"
            >
              <div className="bg-ivory border border-ink/10 p-4 rounded-sm">
                <div className="text-[10px] uppercase tracking-[0.18em] text-ink/50">
                  Est. Distance
                </div>
                <div className="mt-1 font-serif text-2xl md:text-3xl text-ink tabular-nums">
                  ~{estimate.totalKm} <span className="text-sm font-sans text-ink/55">km</span>
                </div>
              </div>
              <div className="bg-ivory border border-ink/10 p-4 rounded-sm">
                <div className="text-[10px] uppercase tracking-[0.18em] text-ink/50">
                  Recommended Plan
                </div>
                <div className="mt-1 font-serif text-2xl md:text-3xl text-maroon tabular-nums">
                  {estimate.recommendedDays}{" "}
                  <span className="text-sm font-sans text-ink/55">
                    {estimate.recommendedDays === 1 ? "Day" : "Days"}
                  </span>
                </div>
              </div>
            </motion.div>

            <div className="mt-5 space-y-2.5 text-sm text-ink/75 border-t border-ink/10 pt-5">
              <div className="flex justify-between gap-3">
                <span className="text-ink/50">Pickup</span>
                <span className="font-medium text-ink text-right">{pickup}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ink/50">Vehicle</span>
                <span className="font-medium text-ink text-right">{selectedVehicle.label}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ink/50">Trip Type</span>
                <span className="font-medium text-ink text-right">{tripType}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ink/50">Est. Total Time</span>
                <span className="font-medium text-ink text-right">
                  {estimate.recommendedDays > 1
                    ? `${estimate.recommendedDays} days relaxed pace`
                    : `~${Math.min(14, Math.max(2, estimate.totalHours))} hrs incl. darshan`}
                </span>
              </div>
            </div>

            <div className="mt-5">
              <div className="text-[10px] uppercase tracking-[0.18em] text-ink/50 mb-2">
                Route Stops
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="bg-ink text-ivory px-2.5 py-1 rounded-sm font-medium">
                  {pickup}
                </span>
                {estimate.chosen.map((t) => (
                  <span key={t.slug} className="inline-flex items-center gap-1.5">
                    <span className="text-saffron">→</span>
                    <span className="bg-ivory border border-ink/12 px-2.5 py-1 rounded-sm text-ink">
                      {t.shortName}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 space-y-2.5">
            <a
              href={SITE.whatsappHref(whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-forest text-ivory hover:bg-forest/90 transition-colors py-3.5 px-5 text-sm font-medium rounded-sm inline-flex items-center justify-center gap-2 shadow-cta"
            >
              <MessageCircle className="size-4" /> Get Instant Fare on WhatsApp
            </a>
            <a
              href={SITE.phoneHref}
              className="w-full border border-ink/15 bg-ivory text-ink hover:bg-ink/5 transition-colors py-3 px-5 text-xs font-medium rounded-sm inline-flex items-center justify-center gap-2"
            >
              <Phone className="size-3.5 text-saffron" /> Call {SITE.phone} directly
            </a>
            <p className="text-[11px] text-ink/50 text-center">
              Zero advance needed to check fare · Direct reply from founder {SITE.founder}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
