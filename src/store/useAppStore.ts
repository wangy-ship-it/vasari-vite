import { create } from 'zustand';
import type { Period, Discipline } from '../data/types';

type SortOption = 'birth' | 'death' | 'name';
type PeriodFilter = Period | 'all';

interface AppState {
  // Period navigation
  currentPeriod: PeriodFilter;
  setCurrentPeriod: (period: PeriodFilter) => void;

  // Filtering and sorting
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  filterDiscipline: Discipline | 'all';
  setFilterDiscipline: (discipline: Discipline | 'all') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // UI state
  expandedArtistId: string | null;
  setExpandedArtistId: (id: string | null) => void;
  selectedArtworkId: string | null;
  setSelectedArtworkId: (id: string | null) => void;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;

  // Timeline state
  highlightedArtistId: string | null;
  setHighlightedArtistId: (id: string | null) => void;

  // Reset filters
  resetFilters: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Period navigation
  currentPeriod: 'all',
  setCurrentPeriod: (period) => set({ currentPeriod: period, expandedArtistId: null }),

  // Filtering and sorting
  sortBy: 'birth',
  setSortBy: (sortBy) => set({ sortBy }),
  filterDiscipline: 'all',
  setFilterDiscipline: (filterDiscipline) => set({ filterDiscipline }),
  searchQuery: '',
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  // UI state
  expandedArtistId: null,
  setExpandedArtistId: (expandedArtistId) => set({ expandedArtistId }),
  selectedArtworkId: null,
  setSelectedArtworkId: (selectedArtworkId) => set({ selectedArtworkId }),
  isModalOpen: false,
  setIsModalOpen: (isModalOpen) => set({ isModalOpen }),

  // Timeline state
  highlightedArtistId: null,
  setHighlightedArtistId: (highlightedArtistId) => set({ highlightedArtistId }),

  // Reset filters
  resetFilters: () => set({
    sortBy: 'birth',
    filterDiscipline: 'all',
    searchQuery: '',
  }),
}));
