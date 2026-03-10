"use client";

import { useEffect, useMemo, useState } from "react";
import type { LatLng } from "@/lib/sriLanka";
import { describeWeatherCode } from "@/lib/weatherCodes";

type WeatherState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | {
      status: "ready";
      timezone: string;
      current: {
        time: string;
        temperature_2m: number;
        wind_speed_10m: number;
        weather_code: number;
      } | null;
    };

export function WeatherCard({ center }: { center: LatLng }) {
  const [state, setState] = useState<WeatherState>({ status: "idle" });

  useEffect(() => {
    let cancelled = false;
    async function run() {
      setState({ status: "loading" });
      try {
        const res = await fetch(
          `/api/weather?lat=${encodeURIComponent(center.lat)}&lng=${encodeURIComponent(
            center.lng,
          )}`,
        );
        if (!res.ok) {
          throw new Error(`Weather fetch failed (${res.status})`);
        }
        const data = (await res.json()) as {
          timezone: string;
          current: {
            time: string;
            temperature_2m: number;
            wind_speed_10m: number;
            weather_code: number;
          } | null;
        };
        if (cancelled) return;
        setState({
          status: "ready",
          timezone: data.timezone,
          current: data.current,
        });
      } catch (e) {
        if (cancelled) return;
        setState({
          status: "error",
          message: e instanceof Error ? e.message : "Unknown error",
        });
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [center.lat, center.lng]);

  const currentDesc = useMemo(() => {
    if (state.status !== "ready" || !state.current) return null;
    return describeWeatherCode(state.current.weather_code);
  }, [state]);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-400/10 via-white/5 to-emerald-400/10 p-5 ring-1 ring-white/15 backdrop-blur-md">
      <div className="pointer-events-none absolute inset-0 bg-black/60 opacity-80" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-white drop-shadow">
            Current weather
          </div>
          <div className="mt-1 text-xs text-white/75">
            Based on the area center point
          </div>
        </div>
        <div className="rounded-full bg-black/55 px-3 py-1 text-[11px] text-white ring-1 ring-white/30">
          Open‑Meteo
        </div>
      </div>

      {state.status === "loading" ? (
        <div className="relative mt-4 text-sm text-white/80">
          Loading weather…
        </div>
      ) : null}

      {state.status === "error" ? (
        <div className="mt-4 text-sm text-red-200">
          Couldn’t load weather: {state.message}
        </div>
      ) : null}

      {state.status === "ready" ? (
        state.current ? (
          <div className="relative mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-black/45 p-3 ring-1 ring-white/25">
              <div className="text-[11px] text-white/75">Temperature</div>
              <div className="mt-1 text-lg font-semibold text-white">
                {Math.round(state.current.temperature_2m)}°C
              </div>
            </div>
            <div className="rounded-xl bg-black/45 p-3 ring-1 ring-white/25">
              <div className="text-[11px] text-white/75">Condition</div>
              <div className="mt-1 text-sm font-semibold text-white">
                {currentDesc?.label ?? "—"}
              </div>
              <div
                className={[
                  "mt-2 inline-flex rounded-full px-2 py-1 text-[11px] ring-1",
                  currentDesc?.severity === "good"
                    ? "bg-gradient-to-r from-emerald-400/15 to-sky-400/10 text-emerald-100 ring-emerald-400/30"
                    : currentDesc?.severity === "bad"
                      ? "bg-gradient-to-r from-red-400/15 to-fuchsia-400/10 text-red-100 ring-red-400/30"
                      : "bg-gradient-to-r from-amber-400/15 to-sky-400/10 text-amber-100 ring-amber-400/30",
                ].join(" ")}
              >
                {currentDesc?.severity === "good"
                  ? "Great for outdoors"
                  : currentDesc?.severity === "bad"
                    ? "Plan indoor options"
                    : "Check conditions"}
              </div>
            </div>
            <div className="rounded-xl bg-black/45 p-3 ring-1 ring-white/25">
              <div className="text-[11px] text-white/75">Wind</div>
              <div className="mt-1 text-lg font-semibold text-white">
                {Math.round(state.current.wind_speed_10m)} km/h
              </div>
              <div className="mt-1 text-[11px] text-white/65">
                Timezone: {state.timezone}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative mt-4 text-sm text-white/80">
            Weather is unavailable for this point right now.
          </div>
        )
      ) : null}
    </div>
  );
}

