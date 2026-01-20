import { useAppStore } from '../../store/useAppStore';
import type { Discipline } from '../../data/types';
import './Controls.css';

export function Controls() {
  const {
    sortBy,
    setSortBy,
    filterDiscipline,
    setFilterDiscipline,
    searchQuery,
    setSearchQuery,
  } = useAppStore();

  return (
    <div className="controls-bar">
      <div className="control-group">
        <label htmlFor="sortBy">SORT</label>
        <select
          id="sortBy"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'birth' | 'death' | 'name')}
        >
          <option value="birth">Birth Year</option>
          <option value="death">Death Year</option>
          <option value="name">Name</option>
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="filterDiscipline">DISCIPLINE</label>
        <select
          id="filterDiscipline"
          value={filterDiscipline}
          onChange={(e) => setFilterDiscipline(e.target.value as Discipline | 'all')}
        >
          <option value="all">All</option>
          <option value="painter">Painters</option>
          <option value="sculptor">Sculptors</option>
          <option value="architect">Architects</option>
          <option value="multi">Multi-disciplinary</option>
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="searchArtist">SEARCH</label>
        <input
          type="text"
          id="searchArtist"
          placeholder="Artist name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
    </div>
  );
}
