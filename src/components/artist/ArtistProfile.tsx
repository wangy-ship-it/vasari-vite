import { Link } from 'react-router-dom';
import type { Artist } from '../../data/types';
import { useArtistConnections } from '../../hooks/useInfluenceGraph';
import { ArtistBio } from './ArtistBio';
import { ArtworkGrid } from './ArtworkGrid';
import './ArtistProfile.css';

interface ArtistProfileProps {
  artist: Artist;
}

export function ArtistProfile({ artist }: ArtistProfileProps) {
  const { influenced, influencedBy } = useArtistConnections(artist.id);

  return (
    <div className="artist-profile">
      <ArtistBio artist={artist} />

      {(influencedBy.length > 0 || influenced.length > 0) && (
        <div className="connections-section">
          <h2 className="section-title">Artistic Connections</h2>
          <div className="connections-grid">
            {influencedBy.length > 0 && (
              <div className="connection-group">
                <h3 className="connection-label">Influenced By</h3>
                <ul className="connection-list">
                  {influencedBy.map(({ artist: a, type, description }) => (
                    <li key={a.id} className="connection-item">
                      <Link to={`/artist/${a.id}`} className="connection-link">
                        {a.name}
                      </Link>
                      <span className={`connection-type type-${type}`}>
                        {type.replace('-', ' ')}
                      </span>
                      {description && (
                        <p className="connection-desc">{description}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {influenced.length > 0 && (
              <div className="connection-group">
                <h3 className="connection-label">Influenced</h3>
                <ul className="connection-list">
                  {influenced.map(({ artist: a, type, description }) => (
                    <li key={a.id} className="connection-item">
                      <Link to={`/artist/${a.id}`} className="connection-link">
                        {a.name}
                      </Link>
                      <span className={`connection-type type-${type}`}>
                        {type.replace('-', ' ')}
                      </span>
                      {description && (
                        <p className="connection-desc">{description}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      <ArtworkGrid artist={artist} />
    </div>
  );
}
