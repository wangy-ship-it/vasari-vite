import type { Artist, Artwork } from '../../data/types';
import { getYearPosition, getLifespanWidth } from '../../utils/timelineCalculations';
import { MasterpieceMarker } from './MasterpieceMarker';
import './LifespanBar.css';

interface LifespanBarProps {
  artist: Artist;
  onWorkClick: (work: Artwork) => void;
}

export function LifespanBar({ artist, onWorkClick }: LifespanBarProps) {
  const startPos = getYearPosition(artist.birth);
  const width = getLifespanWidth(artist.birth, artist.death);

  return (
    <div className="timeline-container">
      <div
        className={`lifespan-bar ${artist.discipline}`}
        data-period={artist.period}
        style={{
          left: `${startPos}%`,
          width: `${width}%`,
        }}
      >
        {artist.works.map((work) => (
          <MasterpieceMarker
            key={work.id}
            work={work}
            artistBirth={artist.birth}
            artistDeath={artist.death}
            onClick={() => onWorkClick(work)}
          />
        ))}
      </div>
    </div>
  );
}
