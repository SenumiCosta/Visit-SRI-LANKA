export function describeWeatherCode(code: number): {
  label: string;
  severity: "good" | "ok" | "bad";
} {
  // Open-Meteo WMO weather interpretation codes.
  // https://open-meteo.com/en/docs
  if (code === 0) return { label: "Clear sky", severity: "good" };
  if (code === 1) return { label: "Mainly clear", severity: "good" };
  if (code === 2) return { label: "Partly cloudy", severity: "good" };
  if (code === 3) return { label: "Overcast", severity: "ok" };

  if (code === 45 || code === 48) return { label: "Fog", severity: "ok" };

  if (code === 51 || code === 53 || code === 55)
    return { label: "Drizzle", severity: "ok" };
  if (code === 56 || code === 57) return { label: "Freezing drizzle", severity: "bad" };

  if (code === 61 || code === 63 || code === 65)
    return { label: "Rain", severity: "ok" };
  if (code === 66 || code === 67) return { label: "Freezing rain", severity: "bad" };

  if (code === 71 || code === 73 || code === 75)
    return { label: "Snow fall", severity: "bad" };
  if (code === 77) return { label: "Snow grains", severity: "bad" };

  if (code === 80 || code === 81 || code === 82)
    return { label: "Rain showers", severity: "ok" };

  if (code === 85 || code === 86) return { label: "Snow showers", severity: "bad" };

  if (code === 95) return { label: "Thunderstorm", severity: "bad" };
  if (code === 96 || code === 99)
    return { label: "Thunderstorm (hail)", severity: "bad" };

  return { label: "Unknown", severity: "ok" };
}

