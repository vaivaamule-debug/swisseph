let _ready = false;

export async function initWasm(): Promise<void> {
  // TODO: replace with real Emscripten init and ephemeris data mounting
  _ready = true;
}

export function isReady(): boolean {
  return _ready;
}

export function julianDay(year: number, month: number, day: number, utHours: number): number {
  // Stub JD (replace with swe_julday)
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  const jdn = day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  return jdn + utHours / 24;
}

export type PlacidusResult = { houses: number[]; asc: number };
export function placidusHouses(jdUt: number, lat: number, lon: number): PlacidusResult {
  // Stub; will be replaced with swe_houses_ex
  return { houses: Array.from({ length: 12 }, (_, i) => (i + 1) * 30), asc: (lon % 360 + 360) % 360 };
}
