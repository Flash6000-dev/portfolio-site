/** Trade-lane anchor points (shared by the hero globe and the regional reach map). */
export type Hub = { id: string; label: string; lat: number; lon: number };

export const HUBS: Hub[] = [
  { id: "dubai", label: "Dubai", lat: 25.2, lon: 55.3 },
  { id: "durban", label: "Durban", lat: -29.9, lon: 31.0 },
  { id: "mombasa", label: "Mombasa", lat: -4.0, lon: 39.7 },
  { id: "europe", label: "Europe", lat: 51.9, lon: 4.5 },
  { id: "fareast", label: "Far East", lat: 31.2, lon: 121.5 },
];

export const LANES: [string, string][] = [
  ["dubai", "durban"],
  ["dubai", "mombasa"],
  ["dubai", "europe"],
  ["dubai", "fareast"],
];

export const hub = (id: string) => HUBS.find((h) => h.id === id)!;

/** Regional-reach globe adds the Indian Subcontinent (ISC) lane documented in the résumé; the hero keeps HUBS/LANES. */
export const REACH_HUBS: Hub[] = [...HUBS, { id: "isc", label: "ISC", lat: 19.1, lon: 72.9 }];
export const REACH_LANES: [string, string][] = [...LANES, ["dubai", "isc"]];
export const reachHub = (id: string) => REACH_HUBS.find((h) => h.id === id)!;

/** Coarse lat/lon boxes used to colour land and resolve globe hover into a region. Order matters. */
export function regionOf(lat: number, lon: number): string | null {
  if (lat > 12 && lat < 42 && lon > 34 && lon < 63) return "Middle East";
  if (lat >= -36 && lat <= 37.5 && lon >= -18 && lon <= 52) return "Africa";
  if (lat > 35 && lat < 72 && lon > -25 && lon < 45) return "Europe";
  if (lat > -11 && lat < 56 && lon >= 97 && lon <= 150) return "Far East";
  if (lat > 0 && lat < 80 && lon >= 40 && lon <= 180) return "Asia";
  return null;
}
