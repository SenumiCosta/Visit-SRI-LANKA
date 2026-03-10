"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AREAS, type AreaId, getArea, getPlacesForArea } from "@/lib/sriLanka";
import { WeatherCard } from "@/components/WeatherCard";
import { TripPlanner } from "@/components/TripPlanner";

const AREA_IMAGES: Record<AreaId, string> = {
  colombo: "/images/areas/colombo.jpg",
  kandy: "/images/areas/kandy.jpg",
  galle_south: "/images/areas/galle-south.jpg",
  // TODO: Replace this Ella image; current one shows snowy mountains not accurate for Sri Lanka.
  ella_hill_country: "/images/areas/ella-hill-country.jpg",
  sigiriya_dambulla: "/images/areas/sigiriya-dambulla.jpg",
  nuwara_eliya: "/images/areas/nuwara-eliya.jpg",
  jaffna: "/images/areas/jaffna.jpg",
  trincomalee: "/images/areas/trincomalee.jpg",
  yala_tissa: "/images/areas/yala-tissa.jpg",
  arugam_bay: "/images/areas/arugam-bay.jpg",
};

export default function Home() {
  const [areaId, setAreaId] = useState<AreaId | null>(null);
  const [selectedPlaceIds, setSelectedPlaceIds] = useState<Set<string>>(
    () => new Set(),
  );

  const places = useMemo(
    () => (areaId ? getPlacesForArea(areaId) : []),
    [areaId],
  );

  const selectedPlaces = useMemo(() => {
    const set = selectedPlaceIds;
    return places.filter((p) => set.has(p.id));
  }, [places, selectedPlaceIds]);

  const area = useMemo(() => (areaId ? getArea(areaId) : null), [areaId]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      {/* Step Progress Indicator */}
      <div className="mb-12 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${areaId ? 'bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400' : 'bg-emerald-400 text-white'}`}>
            1
          </div>
          <span className="text-sm font-medium text-white">Choose Area</span>
        </div>
        <div className={`h-0.5 flex-1 ${areaId ? 'bg-emerald-400/40' : 'bg-white/10'}`} />
        <div className="flex items-center gap-2">
          <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${areaId ? 'bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400' : 'bg-white/10 text-white/40'}`}>
            2
          </div>
          <span className={`text-sm font-medium ${areaId ? 'text-white' : 'text-white/40'}`}>Select Places</span>
        </div>
        <div className={`h-0.5 flex-1 ${selectedPlaces.length > 0 ? 'bg-emerald-400/40' : 'bg-white/10'}`} />
        <div className="flex items-center gap-2">
          <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${selectedPlaces.length > 0 ? 'bg-emerald-400 text-white' : 'bg-white/10 text-white/40'}`}>
            3
          </div>
          <span className={`text-sm font-medium ${selectedPlaces.length > 0 ? 'text-white' : 'text-white/40'}`}>Generate Route</span>
        </div>
      </div>
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-400/15 via-sky-400/10 to-fuchsia-400/10 p-12 ring-1 ring-white/10 border border-white/5 backdrop-blur-xl">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-fuchsia-400/15 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-black/50" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-md">
              Plan your Sri Lanka trip in minutes
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-gray-200">
              Pick an area, choose the most beautiful and unique places, check
              the weather, and generate an optimized route you can open in
              Google Maps.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200 ring-1 ring-emerald-400/30 border border-emerald-400/20">
              <span className="inline-block size-2.5 rounded-full bg-emerald-300/80" />
              Built for Sri Lankan tourism (tourists & locals)
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Choose an area to explore
            </h2>
            <p className="mt-2 text-sm text-gray-300">
              Select a region and discover its best attractions
            </p>
          </div>
          {areaId ? (
            <button
              type="button"
              className="shrink-0 rounded-lg bg-emerald-400/10 px-5 py-2.5 text-sm font-medium text-emerald-300 ring-1 ring-emerald-400/30 border border-emerald-400/20 hover:bg-emerald-400/20 hover:ring-emerald-400/50 transition-all"
              onClick={() => {
                setAreaId(null);
                setSelectedPlaceIds(new Set());
              }}
            >
              Change area
            </button>
          ) : null}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((a) => {
            const selected = a.id === areaId;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => {
                  setAreaId(a.id);
                  setSelectedPlaceIds(new Set());
                }}
                className={[
                  "group relative overflow-hidden text-left rounded-2xl ring-1 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50",
                  selected
                    ? "bg-black/40 ring-2 ring-emerald-500 border-2 border-emerald-500/90 shadow-lg shadow-emerald-500/20"
                    : "bg-black/30 ring-white/20 border border-white/20 hover:bg-black/40 hover:ring-white/35",
                  "backdrop-blur-xl",
                ].join(" ")}
              >
                {/* Area Image - Full Width at Top */}
                <div className="relative h-32 overflow-hidden bg-black/30">
                  <Image
                    src={AREA_IMAGES[a.id]}
                    alt={a.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className={`pointer-events-none absolute inset-0 ${selected ? 'bg-gradient-to-t from-black/80 to-transparent' : 'bg-gradient-to-t from-black/40 to-transparent'}`} />
                </div>

                {/* Content Section */}
                <div className="relative border-t border-white/10 bg-slate-900/95 p-5">
                  <div>
                    <h3 className="text-base font-bold text-white drop-shadow">
                      {a.name}
                    </h3>
                    <p className="mt-2 text-sm text-gray-200 leading-5">
                      {a.tagline}
                    </p>
                  </div>

                  {/* Duration Badge */}
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-300/45 bg-emerald-500/25 px-3 py-1.5 text-xs font-semibold text-emerald-50 ring-1 ring-emerald-300/35">
                    ~{a.recommendedDays} days
                  </div>

                  {/* Tags */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {a.bestFor.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-xs font-medium text-gray-200 ring-1 ring-white/20 hover:bg-white/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Selection Indicator */}
                {selected && (
                  <div className="pointer-events-none absolute right-5 top-5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400 shadow-lg shadow-emerald-500/50">
                      <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {area && areaId ? (
        <section className="mt-16">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Select attractions to visit
              </h2>
              <p className="mt-2 text-sm text-gray-300">
                Choose 3–8 places for a smooth itinerary ({selectedPlaces.length} selected)
              </p>
            </div>
          </div>

          <div className="mb-8">
            <WeatherCard center={area.center} />
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {places.map((p) => {
              const checked = selectedPlaceIds.has(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedPlaceIds((prev) => {
                      const next = new Set(prev);
                      if (next.has(p.id)) next.delete(p.id);
                      else next.add(p.id);
                      return next;
                    });
                  }}
                  className={[
                    "group relative overflow-hidden text-left rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50",
                    checked
                      ? "bg-slate-950/80 border-2 border-emerald-500 shadow-lg shadow-emerald-500/30"
                      : "bg-slate-900/75 border border-white/15 hover:border-white/30 hover:bg-slate-900/85",
                    "backdrop-blur-lg cursor-pointer",
                  ].join(" ")}
                >
                  <div className="flex gap-4">
                    {/* Checkbox */}
                    <div className="mt-1 shrink-0">
                      <div className={`flex h-6 w-6 items-center justify-center rounded-lg border-2 transition-all font-bold text-sm ${
                        checked 
                          ? 'bg-emerald-500 border-emerald-400 shadow-lg shadow-emerald-500/50 text-white'
                          : 'bg-slate-800/50 border-white/25 group-hover:bg-slate-700/60 group-hover:border-white/40'
                      }`}>
                        {checked && (
                          <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-white drop-shadow-lg">
                        {p.name}
                      </h3>

                      {/* Rating */}
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex items-center gap-1.5">
                          <svg className="h-5 w-5 fill-yellow-300 drop-shadow" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span className="text-base font-bold text-yellow-100 drop-shadow">{p.rating}</span>
                          <span className="text-sm text-gray-100 drop-shadow ml-0.5">({p.typicalVisitHours}h)</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="mt-2.5 text-sm text-gray-200 leading-6 drop-shadow-md font-medium">
                        {p.shortDescription}
                      </p>

                      {/* Tags */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className={`inline-flex px-2.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                              checked
                                ? 'bg-emerald-500/20 text-emerald-100 border-emerald-400/50 drop-shadow-sm'
                                : 'bg-white/15 text-gray-100 border-white/25 group-hover:bg-white/20 group-hover:border-white/40 drop-shadow-sm'
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Google Maps Button */}
                    <a
                      onClick={(e) => e.stopPropagation()}
                      className="mt-1 shrink-0 flex items-center justify-center rounded-lg bg-red-500/30 px-3 py-2.5 border border-red-300/45 text-xs font-semibold text-red-50 hover:bg-red-500/45 hover:border-red-200/60 transition-all drop-shadow-lg"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${p.location.lat},${p.location.lng}`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      title="Open in Google Maps"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    </a>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-10">
            <TripPlanner area={area} selectedPlaces={selectedPlaces} />
          </div>
        </section>
      ) : null}
    </main>
  );
}
