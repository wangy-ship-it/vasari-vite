export type Period = 'prima' | 'seconda' | 'terza';
export type Discipline = 'painter' | 'sculptor' | 'architect' | 'multi';
export type InfluenceType = 'master-student' | 'stylistic' | 'collaborator';

export interface Artwork {
  id: string;
  title: string;
  year: number;
  medium: string;
  location: string;
  imageUrl: string;
  wikiUrl: string;
  vasariQuote: string;
  description?: string;  // Wikipedia-style introduction
}

export interface Artist {
  id: string;
  name: string;
  birth: number;
  death: number;
  period: Period;
  discipline: Discipline;
  works: Artwork[];
  vasariBio?: string;
  vasariChapter?: string;
  description?: string;  // Wikipedia-style educational summary
}

export interface Influence {
  id: string;
  from: string;
  to: string;
  type: InfluenceType;
  description?: string;
}

export interface TimelineConfig {
  minYear: number;
  maxYear: number;
}

export interface PeriodInfo {
  id: Period;
  era: string;
  name: string;
  years: string;
  subtitle: string;
  description: string;
}

export const PERIODS: PeriodInfo[] = [
  {
    id: 'prima',
    era: 'PRIMA ETA',
    name: 'The Revival',
    years: 'c. 1250 - 1400',
    subtitle: 'From Cimabue to the Black Death',
    description: 'The age of revival, when art emerged from Byzantine rigidity toward naturalism'
  },
  {
    id: 'seconda',
    era: 'SECONDA ETA',
    name: 'The Development',
    years: 'c. 1400 - 1500',
    subtitle: 'The Quattrocento Masters',
    description: 'The development of perspective, anatomy, and the classical revival'
  },
  {
    id: 'terza',
    era: 'TERZA ETA',
    name: 'The Perfection',
    years: 'c. 1500 - 1570',
    subtitle: 'The Divine Triumvirate',
    description: 'The age of perfection, culminating in Leonardo, Michelangelo, and Raphael'
  }
];

export const TIMELINE_CONFIG: TimelineConfig = {
  minYear: 1220,
  maxYear: 1600
};
