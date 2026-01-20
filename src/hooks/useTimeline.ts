import { useMemo } from 'react';
import type { Artist } from '../data/types';
import { artists } from '../data/artists';
import { useAppStore } from '../store/useAppStore';

export function useTimeline() {
  const { currentPeriod, sortBy, filterDiscipline, searchQuery } = useAppStore();

  const filteredArtists = useMemo(() => {
    // Start with all artists or filter by period
    let result = currentPeriod === 'all'
      ? [...artists]
      : artists.filter((a) => a.period === currentPeriod);

    // Filter by discipline
    if (filterDiscipline !== 'all') {
      result = result.filter((a) => a.discipline === filterDiscipline);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter((a) => a.name.toLowerCase().includes(query));
    }

    // Sort
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'death':
          return a.death - b.death;
        case 'birth':
        default:
          return a.birth - b.birth;
      }
    });

    return result;
  }, [currentPeriod, sortBy, filterDiscipline, searchQuery]);

  const stats = useMemo(() => {
    const periodArtists = currentPeriod === 'all'
      ? artists
      : artists.filter((a) => a.period === currentPeriod);
    const totalWorks = periodArtists.reduce((sum, a) => sum + a.works.length, 0);
    const minBirth = Math.min(...periodArtists.map((a) => a.birth));
    const maxDeath = Math.max(...periodArtists.map((a) => a.death));

    return {
      artistCount: periodArtists.length,
      worksCount: totalWorks,
      yearSpan: maxDeath - minBirth,
    };
  }, [currentPeriod]);

  const globalStats = useMemo(() => {
    const totalWorks = artists.reduce((sum, a) => sum + a.works.length, 0);
    return {
      totalArtists: artists.length,
      totalWorks,
      yearSpan: 320, // approximate span of all periods
    };
  }, []);

  return {
    filteredArtists,
    stats,
    globalStats,
  };
}

export function useArtist(id: string): Artist | undefined {
  return useMemo(() => artists.find((a) => a.id === id), [id]);
}
