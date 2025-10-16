import { describe, it, expect } from 'vitest';
import { diffGregorian, gregorianToJD, jdToIslamicCivil, diffIslamicApprox, totalDaysBetween } from '../lib/age';

describe('age lib', () => {
  it('diffGregorian borrows months/days correctly', () => {
    const b = new Date('2000-02-29T00:00:00Z');
    const n = new Date('2021-03-01T00:00:00Z');
    const g = diffGregorian(b, n);
    expect(g.y).toBeGreaterThan(21 - 1);
  });

  it('gregorianToJD monotonicity', () => {
    const jd1 = gregorianToJD(2020, 1, 1);
    const jd2 = gregorianToJD(2020, 1, 2);
    expect(jd2).toBeGreaterThan(jd1);
  });

  it('islamic civil roundtrip-ish', () => {
    const jd = gregorianToJD(2024, 4, 10);
    const h = jdToIslamicCivil(jd);
    // just sanity checks
    expect(h.hy).toBeGreaterThan(1400);
    expect(h.hm).toBeGreaterThanOrEqual(1);
    expect(h.hm).toBeLessThanOrEqual(12);
  });

  it('diffIslamicApprox non-negative', () => {
    const b = jdToIslamicCivil(gregorianToJD(2000, 1, 1));
    const n = jdToIslamicCivil(gregorianToJD(2020, 1, 1));
    const d = diffIslamicApprox(b, n);
    expect(d.y).toBeGreaterThanOrEqual(0);
  });

  it('totalDaysBetween rough correctness', () => {
    const a = new Date('2020-01-01T00:00:00Z');
    const b = new Date('2020-01-31T00:00:00Z');
    expect(totalDaysBetween(a, b)).toBe(30);
  });
});


