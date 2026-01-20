import type { Discipline, Period, InfluenceType } from '../data/types';

export function formatDiscipline(discipline: Discipline): string {
  const labels: Record<Discipline, string> = {
    painter: 'Painter',
    sculptor: 'Sculptor',
    architect: 'Architect',
    multi: 'Multi-disciplinary',
  };
  return labels[discipline];
}

export function formatPeriod(period: Period): string {
  const labels: Record<Period, string> = {
    prima: 'Prima Eta',
    seconda: 'Seconda Eta',
    terza: 'Terza Eta',
  };
  return labels[period];
}

export function formatInfluenceType(type: InfluenceType): string {
  const labels: Record<InfluenceType, string> = {
    'master-student': 'Master-Student',
    stylistic: 'Stylistic Influence',
    collaborator: 'Collaborator',
  };
  return labels[type];
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getWikimediaCommonsUrl(imageUrl: string): string {
  const filename = imageUrl.split('/').pop();
  if (!filename) return imageUrl;
  return `https://commons.wikimedia.org/wiki/File:${filename}`;
}

/**
 * Convert a Wikimedia Commons full-resolution URL to a thumbnail URL.
 * Thumbnails are more reliable, load faster, and avoid hotlinking issues.
 *
 * Original: https://upload.wikimedia.org/wikipedia/commons/e/ea/Filename.jpg
 * Thumb:    https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Filename.jpg/400px-Filename.jpg
 */
export function getWikimediaThumbnailUrl(imageUrl: string, width: number = 400): string {
  // Check if it's a Wikimedia Commons URL
  const commonsMatch = imageUrl.match(/\/wikipedia\/commons\/([a-z0-9])\/([a-z0-9]{2})\/(.+)$/i);
  if (commonsMatch) {
    const [, hash1, hash2, filename] = commonsMatch;
    // For SVG files, the thumbnail should have .png extension
    const thumbFilename = filename.toLowerCase().endsWith('.svg')
      ? filename + '.png'
      : filename;
    return `https://upload.wikimedia.org/wikipedia/commons/thumb/${hash1}/${hash2}/${filename}/${width}px-${thumbFilename}`;
  }
  // Return original if not a recognized format
  return imageUrl;
}

export function getPeriodColor(period: Period): string {
  const colors: Record<Period, string> = {
    prima: 'var(--prima-gold)',
    seconda: 'var(--seconda-terracotta)',
    terza: 'var(--terza-ultramarine)',
  };
  return colors[period];
}

export function getDisciplineGradient(discipline: Discipline, period: Period): string {
  if (discipline === 'sculptor') {
    return 'linear-gradient(135deg, #7a8b6e, #5a6b4e)';
  }
  if (discipline === 'architect') {
    return 'linear-gradient(135deg, #6b7b8b, #4a5a6b)';
  }
  if (discipline === 'multi') {
    return 'linear-gradient(135deg, var(--antique-gold), #8b6b2a)';
  }

  // Default painter colors by period
  const periodGradients: Record<Period, string> = {
    prima: 'linear-gradient(135deg, var(--prima-gold), var(--prima-ochre))',
    seconda: 'linear-gradient(135deg, var(--seconda-terracotta), var(--seconda-verdaccio))',
    terza: 'linear-gradient(135deg, var(--terza-ultramarine), var(--terza-crimson))',
  };
  return periodGradients[period];
}
