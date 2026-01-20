import type { Artist } from '../../data/types';
import { formatDiscipline, formatPeriod } from '../../utils/formatters';
import './ArtistBio.css';

interface ArtistBioProps {
  artist: Artist;
}

export function ArtistBio({ artist }: ArtistBioProps) {
  return (
    <div className="artist-bio">
      <div className="bio-header">
        <div className="bio-period" data-period={artist.period}>
          {formatPeriod(artist.period)}
        </div>
        <h1 className="bio-name">{artist.name}</h1>
        <div className="bio-dates">
          {artist.birth} - {artist.death}
        </div>
        <div className="bio-discipline">{formatDiscipline(artist.discipline)}</div>
      </div>

      {artist.description && (
        <div className="bio-description">
          <div className="description-label">ABOUT THE ARTIST</div>
          <p className="description-text">{artist.description}</p>
        </div>
      )}

      {artist.vasariBio && (
        <div className="bio-vasari">
          <div className="vasari-label">FROM VASARI'S LIVES</div>
          <blockquote className="vasari-quote">
            <span className="quote-mark">"</span>
            {artist.vasariBio}
          </blockquote>
          {artist.vasariChapter && (
            <p className="vasari-chapter">
              Read more in <em>{artist.vasariChapter}</em>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
