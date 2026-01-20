import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Artist, Artwork } from '../../data/types';
import { formatDiscipline } from '../../utils/formatters';
import { LifespanBar } from './LifespanBar';
import { ArtworkCard } from '../artwork/ArtworkCard';
import { ArtworkModal } from '../artwork/ArtworkModal';
import './ArtistRow.css';

interface ArtistRowProps {
  artist: Artist;
}

export function ArtistRow({ artist }: ArtistRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedWork, setSelectedWork] = useState<Artwork | null>(null);

  const handleRowClick = () => {
    setIsExpanded(!isExpanded);
  };

  const handleWorkClick = (work: Artwork) => {
    setSelectedWork(work);
  };

  const handleCloseModal = () => {
    setSelectedWork(null);
  };

  return (
    <>
      <div
        className={`artist-row ${isExpanded ? 'expanded' : ''}`}
        data-period={artist.period}
        onClick={handleRowClick}
      >
        <div className="artist-info">
          <div className="artist-name">
            <Link
              to={`/artist/${artist.id}`}
              onClick={(e) => e.stopPropagation()}
              className="artist-link"
            >
              {artist.name}
            </Link>
          </div>
          <div className="artist-dates">{artist.birth} - {artist.death}</div>
          <div className="artist-discipline">{formatDiscipline(artist.discipline)}</div>
        </div>
        <LifespanBar artist={artist} onWorkClick={handleWorkClick} />
      </div>

      <div className={`artwork-panel ${isExpanded ? 'visible' : ''}`}>
        {artist.description && (
          <p className="artist-description">{artist.description}</p>
        )}
        {artist.vasariBio && (
          <div className="artist-summary">
            <div className="summary-quote">
              <span className="quote-mark">"</span>
              <p>{artist.vasariBio}</p>
            </div>
            {artist.vasariChapter && (
              <p className="summary-chapter">
                — from <em>{artist.vasariChapter}</em>
              </p>
            )}
          </div>
        )}
        <div className="artwork-grid">
          {artist.works.map((work) => (
            <ArtworkCard
              key={work.id}
              work={work}
              onClick={() => handleWorkClick(work)}
            />
          ))}
        </div>
      </div>

      {selectedWork && (
        <ArtworkModal
          work={selectedWork}
          artistName={artist.name}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}
