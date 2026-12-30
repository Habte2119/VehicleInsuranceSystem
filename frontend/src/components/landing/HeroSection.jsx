import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  ArrowRight,
  Crown,
  Car,
  Truck,
  Compass,
  Navigation,
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
} from "lucide-react";

const VEHICLE_PRESETS = [
  {
    id: "private",
    label: "Private Car",
    icon: Car,
    plan: "Standard",
    price: "89 ETB",
    badge: "Most Popular",
    summary: "Collision, theft, fire & third-party cover for sedans and hatchbacks.",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: "suv",
    label: "SUV / 4x4",
    icon: Compass,
    plan: "Comprehensive",
    price: "132 ETB",
    badge: "Full Protection",
    summary: "Bumper-to-bumper protection with zero-deductible glass & towing across Ethiopia.",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: "fleet",
    label: "Commercial",
    icon: Truck,
    plan: "Commercial Fleet",
    price: "139 ETB",
    badge: "Up to 15% Off",
    summary: "Unified fleet policies for trucks, vans, and business vehicles with priority claims.",
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: "taxi",
    label: "Ride / Taxi",
    icon: Navigation,
    plan: "Basic",
    price: "59 ETB",
    badge: "Budget Friendly",
    summary: "Mandatory third-party bodily injury & property protection for daily drivers.",
    image: "/ride-taxi.jpg",
  },
];

const HeroSection = () => {
  const [selectedId, setSelectedId] = useState("private");
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSelectedId((prev) => {
        const idx = VEHICLE_PRESETS.findIndex((v) => v.id === prev);
        return VEHICLE_PRESETS[(idx + 1) % VEHICLE_PRESETS.length].id;
      });
    }, 2500);
    return () => clearInterval(timer);
  }, [isPaused, selectedId]);

  const activePreset =
    VEHICLE_PRESETS.find((v) => v.id === selectedId) || VEHICLE_PRESETS[0];

  return (
    <section
      id="home"
      className="relative bg-gradient-to-b from-blue-50/70 via-white to-white dark:from-slate-800 dark:via-slate-800/95 dark:to-slate-900 overflow-hidden transition-colors"
    >
      {/* Subtle Abay decorative background glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-700/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-12 -right-24 w-96 h-96 bg-amber-400/10 dark:bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative px-4 py-12 md:py-14 mx-auto md:px-6 max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold text-blue-900 dark:text-sky-200 bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800/70 rounded-full shadow-xs">
              <img src="/abay-logo.svg" alt="Abay" className="w-4 h-4 rounded-sm" />
              <span>Abay Insurance S.C.</span>
              <span className="text-amber-500">•</span>
              <span className="text-slate-600 dark:text-slate-300 font-semibold flex items-center gap-1">
                <MapPin className="w-3 h-3 text-blue-600 dark:text-sky-400" />
                Ethiopia
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.8rem] font-black tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              Smart vehicle protection built for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-800 via-blue-600 to-sky-500 dark:from-sky-400 dark:via-blue-400 dark:to-amber-300">
                Abay Insurance
              </span>{" "}
              drivers.
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Compare coverage plans in <strong className="text-slate-900 dark:text-white">ETB</strong>, get an instant quote in minutes, download official digital policy PDFs, and file photo-verified claims with live adjuster tracking.
            </p>

            {/* Interactive Vehicle Type Selector */}
            <div className="space-y-2.5 pt-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Select your vehicle type to preview coverage:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {VEHICLE_PRESETS.map((preset) => {
                  const Icon = preset.icon;
                  const isActive = preset.id === selectedId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedId(preset.id)}
                      className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        isActive
                          ? "bg-blue-700 text-white border-blue-700 shadow-md shadow-blue-700/25 -translate-y-0.5"
                          : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-sky-600"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Trust Stats Row */}
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-200/80 dark:border-slate-800 max-w-lg">
              <div>
                <div className="text-lg sm:text-xl font-black text-blue-800 dark:text-sky-400 flex items-center gap-1">
                  <Shield className="w-4 h-4 text-amber-500 shrink-0" />
                  10k+
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  Drivers covered
                </p>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-blue-800 dark:text-sky-400 flex items-center gap-1">
                  <FileCheck2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  98.4%
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  Claims approved
                </p>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-black text-blue-800 dark:text-sky-400 flex items-center gap-1">
                  <Clock className="w-4 h-4 text-blue-500 shrink-0" />
                  24/7
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  Digital support
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Showcase Card */}
          <div
            className="lg:col-span-6 relative w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 group">
              <div className="relative overflow-hidden bg-slate-900">
                <img
                  key={activePreset.id}
                  src={activePreset.image}
                  alt={`Abay Insurance coverage for ${activePreset.label}`}
                  className="w-full h-[250px] sm:h-[310px] lg:h-[330px] object-cover object-center group-hover:scale-105 transition-all duration-700"
                />

                {/* Top floating Abay badge */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 bg-slate-950/75 backdrop-blur-md text-white px-3 py-1.5 rounded-xl border border-white/15 text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{activePreset.label}</span>
                  </div>
                  <span className="bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-[11px] font-black shadow-md">
                    {activePreset.badge}
                  </span>
                </div>

                {/* Slide indicator dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-950/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  {VEHICLE_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedId(preset.id)}
                      aria-label={`Show ${preset.label}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        preset.id === selectedId
                          ? "w-6 bg-amber-400"
                          : "w-1.5 bg-white/60 hover:bg-white"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Clean plan summary strip below the vehicle photo */}
              <div className="bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 px-4 py-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-br from-blue-800 to-blue-600 rounded-xl flex items-center justify-center text-amber-300 shadow-sm">
                      <Crown className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base leading-tight">
                          {activePreset.plan} Plan
                        </h3>
                        <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-0.5">
                          <CheckCircle2 className="w-3 h-3" /> Instant PDF
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {activePreset.summary}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-base sm:text-lg font-black text-blue-700 dark:text-sky-400 whitespace-nowrap leading-tight">
                      {activePreset.price}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                      /month
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle review strip below card */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["HB", "BM", "HK", "YA", "AB"].map((initials, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-700 to-blue-900 border-2 border-white dark:border-slate-950 flex items-center justify-center text-[10px] font-black text-white shadow-xs"
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <div className="text-xs">
                  <strong className="text-slate-900 dark:text-white font-bold">4.9/5</strong>
                  <span className="text-slate-500 dark:text-slate-400">
                    {" "}from 2,000+ Abay policyholders
                  </span>
                </div>
              </div>
              <Link
                to="/about"
                className="text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
              >
                About Abay Insurance <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;