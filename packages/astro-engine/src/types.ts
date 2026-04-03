export type NatalInput = {
  date: string; // YYYY-MM-DD
  time: string; // HH:mm (24h)
  zone: string; // IANA timezone, e.g., Europe/Berlin
  lat: number; // degrees
  lon: number; // degrees
};

export type PlanetState = {
  name: 'Moon' | 'Mercury' | 'Mars';
  longitude: number; // 0..360
  sign: string; // Aries..Pisces
  retrograde?: boolean;
};

export type NatalOutput = {
  jd: number;
  asc?: number;
  houses?: number[]; // 12 cusps
  planets?: PlanetState[];
};
