import type { TimelinePoint } from "../types";

/**
 * Hantavirus cases reported by EU/EEA countries, copied from Table 1 of the
 * ECDC annual epidemiological report for 2023 (row "EU/EEA, 30 countries").
 * It is the only multi-year regional series we have checked against its
 * source. Do not add years or regions without a published total to cite.
 */
export const TIMELINE: TimelinePoint[] = [
  { year: 2019, cases: 4088 },
  { year: 2020, cases: 1693 },
  { year: 2021, cases: 4947 },
  { year: 2022, cases: 2185 },
  { year: 2023, cases: 1885 },
];
