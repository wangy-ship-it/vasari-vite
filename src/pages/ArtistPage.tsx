import { useParams, Link } from 'react-router-dom';
import { getArtistById } from '../data/artists';
import { ArtistProfile } from '../components/artist/ArtistProfile';
import './ArtistPage.css';

export function ArtistPage() {
  const { id } = useParams<{ id: string }>();
  const artist = id ? getArtistById(id) : undefined;

  if (!artist) {
    return (
      <main className="artist-page">
        <div className="not-found">
          <h1>Artist Not Found</h1>
          <p>The artist you're looking for doesn't exist in our collection.</p>
          <Link to="/" className="back-link">
            &larr; Back to Timeline
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="artist-page">
      <nav className="breadcrumb">
        <Link to="/">&larr; Back to Timeline</Link>
      </nav>

      <ArtistProfile artist={artist} />
    </main>
  );
}
