import { NextResponse } from "next/server";

type OpenMeteoResponse = {
  latitude: number;
  longitude: number;
  timezone: string;
  current?: {
    time: string;
    temperature_2m: number;
    weather_code: number;
    wind_speed_10m: number;
  };
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const lat = Number(searchParams.get("lat"));
  const lng = Number(searchParams.get("lng"));

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return NextResponse.json(
      { error: "Missing or invalid lat/lng" },
      { status: 400 },
    );
  }

  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(lat));
  url.searchParams.set("longitude", String(lng));
  url.searchParams.set("current", "temperature_2m,weather_code,wind_speed_10m");
  url.searchParams.set("timezone", "auto");

  const res = await fetch(url.toString(), {
    // Keep it reasonably fresh but cacheable.
    next: { revalidate: 600 },
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "Weather provider failed" },
      { status: 502 },
    );
  }

  const data = (await res.json()) as OpenMeteoResponse;
  return NextResponse.json({
    latitude: data.latitude,
    longitude: data.longitude,
    timezone: data.timezone,
    current: data.current ?? null,
  });
}

