import { useState } from 'react';
import type { Artist, Artwork } from '../../data/types';
import { ArtworkCard } from '../artwork/ArtworkCard';
import { ArtworkModal } from '../artwork/ArtworkModal';
import './ArtworkGrid.css';

interface ArtworkGridProps {
  artist: Artist;
}

export function ArtworkGrid({ artist }: ArtworkGridProps) {
  const [selectedWork, setSelectedWork] = useState<Artwork | null>(null);

  return (
    <div className="artist-artwork-section">
      <h2 className="section-title">Masterpieces</h2>
      <div className="artist-artwork-grid">
        {artist.works.map((work) => (
          <ArtworkCard
            key={work.id}
            work={work}
            onClick={() => setSelectedWork(work)}
          />
        ))}
      </div>

      {selectedWork && (
        <ArtworkModal
          work={selectedWork}
          artistName={artist.name}
          onClose={() => setSelectedWork(null)}
        />
      )}
    </div>
  );
}
