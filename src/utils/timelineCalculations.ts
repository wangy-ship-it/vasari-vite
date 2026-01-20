import { TIMELINE_CONFIG } from '../data/types';

const { minYear, maxYear } = TIMELINE_CONFIG;
const yearRange = maxYear - minYear;

export function getYearPosition(year: number): number {
  return ((year - minYear) / yearRange) * 100;
}

export function getLifespanWidth(birth: number, death: number): number {
  return getYearPosition(death) - getYearPosition(birth);
}

export function getMasterpiecePosition(
  workYear: number,
  artistBirth: number,
  artistDeath: number
): number {
  const lifespanYears = artistDeath - artistBirth;
  const yearsFromBirth = workYear - artistBirth;
  return (yearsFromBirth / lifespanYears) * 100;
}

export function getTimelineMarkers(): number[] {
  return [1250, 1300, 1350, 1400, 1450, 1500, 1550];
}

export function formatYear(year: number): string {
  return year < 0 ? `${Math.abs(year)} BC` : `${year}`;
}

export function formatDateRange(birth: number, death: number): string {
  return `${formatYear(birth)} - ${formatYear(death)}`;
}

export function getLifespan(birth: number, death: number): number {
  return death - birth;
}
