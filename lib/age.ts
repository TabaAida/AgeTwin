export type YMD = { y: number; m: number; d: number };

export function isLeapGregorian(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

const GREGORIAN_MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function diffGregorian(birth: Date, now: Date): YMD {
  let y = now.getFullYear() - birth.getFullYear();
  let m = now.getMonth() - birth.getMonth();
  let d = now.getDate() - birth.getDate();

  if (d < 0) {
    m -= 1;
    const prevMonth = (now.getMonth() - 1 + 12) % 12;
    const yearForFeb = prevMonth === 1 ? now.getFullYear() : now.getFullYear();
    const monthDays = prevMonth === 1 && isLeapGregorian(yearForFeb) ? 29 : GREGORIAN_MONTH_DAYS[prevMonth];
    d += monthDays;
  }
  if (m < 0) {
    y -= 1;
    m += 12;
  }
  if (y < 0) return { y: 0, m: 0, d: 0 };
  return { y, m, d };
}

// Astronomical Julian Day conversion (civil algorithms)
// Source approach: adopted from well-known algorithms (e.g., "Astronomical Algorithms" by Meeus)
export function gregorianToJD(y: number, m: number, d: number): number {
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 5);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}

// Islamic civil (arithmetical) conversions
// Based on the Kuwaiti algorithm (civil) variants
export function islamicToJD(y: number, m: number, d: number): number {
  const n = d + Math.ceil(29.5 * (m - 1));
  const q = y - 1;
  const jd = n + 354 * q + Math.floor((3 + 11 * q) / 30) + 1948439.5;
  return jd;
}

export function jdToIslamicCivil(jd: number): { hy: number; hm: number; hd: number } {
  jd = Math.floor(jd) + 0.5;
  const days = jd - 1948439.5;
  const hYear = Math.floor((30 * days + 10646) / 10631);
  const startOfYear = islamicToJD(hYear, 1, 1);
  const dayOfYear = Math.floor(jd - startOfYear) + 1;
  const hMonth = Math.min(12, Math.ceil(dayOfYear / 29.5));
  const startOfMonth = islamicToJD(hYear, hMonth, 1);
  const hDay = Math.floor(jd - startOfMonth) + 1;
  return { hy: hYear, hm: hMonth, hd: hDay };
}

export function diffIslamicApprox(b: { hy: number; hm: number; hd: number }, n: { hy: number; hm: number; hd: number }): YMD {
  let y = n.hy - b.hy;
  let m = n.hm - b.hm;
  let d = n.hd - b.hd;
  if (d < 0) { m -= 1; d += 30; }
  if (m < 0) { y -= 1; m += 12; }
  if (y < 0) return { y: 0, m: 0, d: 0 };
  return { y, m, d };
}

export function totalDaysBetween(a: Date, b: Date): number {
  const ms = Math.abs(b.getTime() - a.getTime());
  return Math.floor(ms / (24 * 60 * 60 * 1000));
}

export function totalHoursBetween(a: Date, b: Date): number {
  const ms = Math.abs(b.getTime() - a.getTime());
  return Math.floor(ms / (60 * 60 * 1000));
}


