import { DateTime } from 'luxon';

export function toUTCHours(date: string, time: string, zone: string): { year: number; month: number; day: number; utHours: number } {
  const [h, m = '0'] = time.split(':');
  const dt = DateTime.fromObject({
    year: Number(date.slice(0, 4)),
    month: Number(date.slice(5, 7)),
    day: Number(date.slice(8, 10)),
    hour: Number(h),
    minute: Number(m)
  }, { zone }).toUTC();
  const utHours = dt.hour + dt.minute / 60 + dt.second / 3600;
  return { year: dt.year, month: dt.month, day: dt.day, utHours };
}
