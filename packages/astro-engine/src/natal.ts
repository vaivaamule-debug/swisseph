import { toUTCHours } from './time';
import { julianDay, placidusHouses } from '@recollect/swe-wasm';
import type { NatalInput, NatalOutput } from './types';

const SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
function signOf(longitude: number): string { return SIGNS[Math.floor(((longitude % 360) + 360) % 360 / 30)]; }

export async function computeNatal(input: NatalInput): Promise<NatalOutput> {
  const { year, month, day, utHours } = toUTCHours(input.date, input.time, input.zone);
  const jd = julianDay(year, month, day, utHours);
  const houses = placidusHouses(jd, input.lat, input.lon);

  // Placeholder planets; to be replaced with real swe_calc_ut outputs
  const planets = [
    { name: 'Moon' as const, longitude: 0, sign: signOf(0) },
    { name: 'Mercury' as const, longitude: 0, sign: signOf(0), retrograde: false },
    { name: 'Mars' as const, longitude: 0, sign: signOf(0), retrograde: false }
  ];

  const out: NatalOutput = { jd, asc: houses.asc, houses: houses.houses, planets };
  return out;
}
