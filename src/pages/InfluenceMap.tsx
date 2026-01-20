import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { InfluenceGraph } from '../components/influence/InfluenceGraph';
import './InfluenceMap.css';

export function InfluenceMap() {
  const currentPeriod = useAppStore((state) => state.currentPeriod);
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <main className="influence-page">
      <div className="influence-header">
        <h1 className="page-title">Influence Network</h1>
        <p className="page-description">
          Explore the web of artistic relationships that shaped the Renaissance.
          Lines connect masters to students, stylistic influences, and collaborators.
        </p>
      </div>

      <div className="influence-search-wrapper">
        <input
          type="text"
          placeholder="Search artists..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="influence-search"
        />
        {searchTerm && (
          <button
            className="influence-search-clear"
            onClick={() => setSearchTerm('')}
            aria-label="Clear search"
          >
            x
          </button>
        )}
      </div>

      <div className="influence-graph-wrapper">
        <InfluenceGraph filterPeriod={currentPeriod} highlightArtist={searchTerm} />
      </div>

      <div className="influence-instructions">
        <p>Drag nodes to rearrange. Scroll to zoom. Click a node to view the artist. Hover over connections to see descriptions.</p>
      </div>
    </main>
  );
}
