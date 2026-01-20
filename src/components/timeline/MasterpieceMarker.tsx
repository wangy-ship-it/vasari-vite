import type { Artwork } from '../../data/types';
import { getMasterpiecePosition } from '../../utils/timelineCalculations';
import './MasterpieceMarker.css';

interface MasterpieceMarkerProps {
  work: Artwork;
  artistBirth: number;
  artistDeath: number;
  onClick: () => void;
}

export function MasterpieceMarker({ work, artistBirth, artistDeath, onClick }: MasterpieceMarkerProps) {
  const position = getMasterpiecePosition(work.year, artistBirth, artistDeath);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onClick();
  };

  return (
    <div
      className="masterpiece-marker-wrapper"
      style={{ left: `${position}%` }}
      onClick={handleClick}
      data-title={`${work.title} (${work.year})`}
    >
      <div className="masterpiece-marker" />
    </div>
  );
}
