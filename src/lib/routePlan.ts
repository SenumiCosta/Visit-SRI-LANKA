import type { LatLng, Place } from "@/lib/sriLanka";

export function haversineKm(a: LatLng, b: LatLng): number {
  const R = 6371;
  const dLat = deg2rad(b.lat - a.lat);
  const dLng = deg2rad(b.lng - a.lng);
  const s1 =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(a.lat)) *
      Math.cos(deg2rad(b.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(s1), Math.sqrt(1 - s1));
  return R * c;
}

function deg2rad(d: number) {
  return (d * Math.PI) / 180;
}

function totalPathKm(points: LatLng[]): number {
  let sum = 0;
  for (let i = 0; i < points.length - 1; i++) sum += haversineKm(points[i], points[i + 1]);
  return sum;
}

export function optimizePlaceOrder(
  start: LatLng,
  places: Place[],
): { ordered: Place[]; approxDistanceKm: number } {
  if (places.length <= 2) {
    const km = totalPathKm([start, ...places.map((p) => p.location)]);
    return { ordered: places, approxDistanceKm: km };
  }

  // Nearest neighbor seed route from start.
  const remaining = new Set(places.map((p) => p.id));
  const byId = new Map(places.map((p) => [p.id, p] as const));
  const route: Place[] = [];
  let current: LatLng = start;

  while (remaining.size) {
    let bestId: string | null = null;
    let bestDist = Number.POSITIVE_INFINITY;
    for (const id of remaining) {
      const p = byId.get(id)!;
      const d = haversineKm(current, p.location);
      if (d < bestDist) {
        bestDist = d;
        bestId = id;
      }
    }
    const next = byId.get(bestId!)!;
    remaining.delete(bestId!);
    route.push(next);
    current = next.location;
  }

  // 2-opt improvement (limited iterations to stay fast in UI).
  const improved = twoOpt(start, route, 150);
  const km = totalPathKm([start, ...improved.map((p) => p.location)]);
  return { ordered: improved, approxDistanceKm: km };
}

function twoOpt(start: LatLng, route: Place[], maxSwaps: number): Place[] {
  if (route.length < 4) return route;
  let best = route.slice();

  function distAt(i: number): LatLng {
    return i === -1 ? start : best[i].location;
  }

  let swaps = 0;
  let improved = true;
  while (improved && swaps < maxSwaps) {
    improved = false;
    for (let i = 0; i < best.length - 2; i++) {
      for (let k = i + 1; k < best.length - 1; k++) {
        const a = distAt(i - 1);
        const b = best[i].location;
        const c = best[k].location;
        const d = best[k + 1].location;

        const currentDist = haversineKm(a, b) + haversineKm(c, d);
        const newDist = haversineKm(a, c) + haversineKm(b, d);
        if (newDist + 1e-9 < currentDist) {
          best = best
            .slice(0, i)
            .concat(best.slice(i, k + 1).reverse())
            .concat(best.slice(k + 1));
          improved = true;
          swaps++;
          if (swaps >= maxSwaps) return best;
        }
      }
    }
  }
  return best;
}

export function estimateTravelHours(distanceKm: number): number {
  // Sri Lanka speeds vary; use conservative average.
  const avgKmh = 28;
  return distanceKm / avgKmh;
}

export type DayPlan = {
  day: number;
  places: Place[];
  approxVisitHours: number;
  approxTravelHours: number;
};

export function buildDayPlans(
  start: LatLng,
  orderedPlaces: Place[],
  options?: { maxHoursPerDay?: number },
): DayPlan[] {
  const maxHoursPerDay = options?.maxHoursPerDay ?? 8;

  const days: DayPlan[] = [];
  let current: DayPlan = { day: 1, places: [], approxVisitHours: 0, approxTravelHours: 0 };
  let lastPoint: LatLng = start;

  for (const p of orderedPlaces) {
    const travelKm = haversineKm(lastPoint, p.location);
    const travelH = estimateTravelHours(travelKm);
    const visitH = p.typicalVisitHours;
    const projected =
      current.approxVisitHours + current.approxTravelHours + travelH + visitH;

    if (current.places.length > 0 && projected > maxHoursPerDay) {
      days.push(current);
      current = {
        day: current.day + 1,
        places: [],
        approxVisitHours: 0,
        approxTravelHours: 0,
      };
      // new day "resets" from start point (typical: hotel/base in same area)
      lastPoint = start;
    }

    const travelKm2 = haversineKm(lastPoint, p.location);
    const travelH2 = estimateTravelHours(travelKm2);
    current.places.push(p);
    current.approxTravelHours += travelH2;
    current.approxVisitHours += visitH;
    lastPoint = p.location;
  }

  if (current.places.length) days.push(current);
  return days;
}

export function googleMapsDirectionsUrl(
  orderedPlaces: Place[],
  start?: LatLng,
): string | null {
  if (orderedPlaces.length === 0) return null;

  const origin = start
    ? `${start.lat},${start.lng}`
    : `${orderedPlaces[0].location.lat},${orderedPlaces[0].location.lng}`;

  const destination =
    orderedPlaces.length === 1
      ? `${orderedPlaces[0].location.lat},${orderedPlaces[0].location.lng}`
      : `${orderedPlaces[orderedPlaces.length - 1].location.lat},${orderedPlaces[orderedPlaces.length - 1].location.lng}`;

  const waypoints =
    orderedPlaces.length <= 2
      ? ""
      : orderedPlaces
          .slice(0, -1)
          .map((p) => `${p.location.lat},${p.location.lng}`)
          .join("|");

  const url = new URL("https://www.google.com/maps/dir/?api=1");
  url.searchParams.set("origin", origin);
  url.searchParams.set("destination", destination);
  if (waypoints) url.searchParams.set("waypoints", waypoints);
  url.searchParams.set("travelmode", "driving");
  return url.toString();
}

