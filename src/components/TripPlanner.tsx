"use client";

import { useMemo } from "react";
import type { Area, Place } from "@/lib/sriLanka";
import {
  buildDayPlans,
  googleMapsDirectionsUrl,
  optimizePlaceOrder,
} from "@/lib/routePlan";

export function TripPlanner({
  area,
  selectedPlaces,
}: {
  area: Area;
  selectedPlaces: Place[];
}) {
  const plan = useMemo(() => {
    const { ordered, approxDistanceKm } = optimizePlaceOrder(
      area.center,
      selectedPlaces,
    );
    const days = buildDayPlans(area.center, ordered, { maxHoursPerDay: 8 });
    const directionsUrl = googleMapsDirectionsUrl(ordered, area.center);
    return { ordered, approxDistanceKm, days, directionsUrl };
  }, [area.center, selectedPlaces]);

  if (selectedPlaces.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-400/12 via-white/5 to-fuchsia-400/10 p-5 ring-1 ring-white/15 backdrop-blur-md">
        <div className="pointer-events-none absolute inset-0 bg-black/65 opacity-85" />
        <div className="relative text-sm font-semibold text-white drop-shadow">
          Trip plan
        </div>
        <div className="relative mt-1 text-sm text-white/80">
          Select at least one place to generate an optimized route.
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-400/12 via-white/5 to-fuchsia-400/10 p-5 ring-1 ring-white/15 backdrop-blur-md">
      <div className="pointer-events-none absolute inset-0 bg-black/65 opacity-85" />
      <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-sm font-semibold text-white drop-shadow">
            Step 3: Your optimized plan
          </div>
          <div className="mt-1 text-sm text-white/80">
            Optimized visiting order + a simple day-by-day schedule.
          </div>
        </div>
        <div className="text-xs text-white/75">
          Approx route distance:{" "}
          <span className="font-semibold text-white">
            {Math.round(plan.approxDistanceKm)} km
          </span>
        </div>
      </div>

      <div className="relative mt-4 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl bg-black/45 p-4 ring-1 ring-white/25">
          <div className="text-xs font-semibold text-white">
            Optimized visiting order
          </div>
          <ol className="mt-3 space-y-2 text-sm">
            {plan.ordered.map((p, idx) => (
              <li
                key={p.id}
                className="flex items-start justify-between gap-3 rounded-xl bg-black/45 px-3 py-2 ring-1 ring-white/25"
              >
                <div className="min-w-0">
                  <div className="truncate">
                    <span className="text-white/60">{idx + 1}.</span>{" "}
                    <span className="font-medium text-white">{p.name}</span>
                  </div>
                  <div className="mt-1 text-[11px] text-white/65">
                    ~{p.typicalVisitHours}h
                  </div>
                </div>
                <a
                  className="shrink-0 rounded-full bg-black/55 px-3 py-2 text-[11px] text-white ring-1 ring-white/30 hover:bg-black/65 hover:ring-white/40 transition"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `${p.location.lat},${p.location.lng}`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Map
                </a>
              </li>
            ))}
          </ol>

          {plan.directionsUrl ? (
            <a
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-emerald-950 hover:bg-emerald-300 transition shadow-lg shadow-emerald-500/15"
              href={plan.directionsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open full route in Google Maps
            </a>
          ) : null}
        </div>

        <div className="rounded-2xl bg-black/45 p-4 ring-1 ring-white/25">
          <div className="text-xs font-semibold text-white">Day-by-day plan</div>
          <div className="mt-2 space-y-3">
            {plan.days.map((d) => (
              <div
                key={d.day}
                className="rounded-xl bg-black/45 p-3 ring-1 ring-white/25"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <div className="text-sm font-semibold text-white">
                    Day {d.day}
                  </div>
                  <div className="text-[11px] text-white/65">
                    ~{Math.round((d.approxVisitHours + d.approxTravelHours) * 10) / 10}h{" "}
                    <span className="text-white/45">
                      ({Math.round(d.approxVisitHours * 10) / 10}h visits +{" "}
                      {Math.round(d.approxTravelHours * 10) / 10}h travel)
                    </span>
                  </div>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/85">
                  {d.places.map((p) => (
                    <li key={p.id}>{p.name}</li>
                  ))}
                </ul>

                {d.places.length ? (
                  <a
                    className="mt-3 inline-flex rounded-full bg-black/55 px-3 py-2 text-[11px] text-white ring-1 ring-white/30 hover:bg-black/65 hover:ring-white/40 transition"
                    href={
                      googleMapsDirectionsUrl(d.places, area.center) ??
                      "https://www.google.com/maps"
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    Directions for Day {d.day}
                  </a>
                ) : null}
              </div>
            ))}
          </div>
          <div className="mt-4 text-xs text-white/60">
            Note: This is an offline optimization using straight-line distances.
            For real travel times, always confirm inside Google Maps.
          </div>
        </div>
      </div>
    </div>
  );
}

