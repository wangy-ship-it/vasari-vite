import { useState } from 'react';
import type { Artwork } from '../../data/types';
import { getWikimediaThumbnailUrl } from '../../utils/formatters';
import './ArtworkCard.css';

interface ArtworkCardProps {
  work: Artwork;
  onClick: () => void;
}

export function ArtworkCard({ work, onClick }: ArtworkCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [useFallbackUrl, setUseFallbackUrl] = useState(false);

  // Use thumbnail for faster loading, fallback to original if thumbnail fails
  const thumbnailUrl = getWikimediaThumbnailUrl(work.imageUrl, 400);
  const currentSrc = useFallbackUrl ? work.imageUrl : thumbnailUrl;

  const handleError = () => {
    if (!useFallbackUrl && thumbnailUrl !== work.imageUrl) {
      // Try the original URL as fallback
      setUseFallbackUrl(true);
    } else {
      // Both failed, show error state
      setImageError(true);
    }
  };

  return (
    <div className="artwork-card" onClick={onClick}>
      {!imageLoaded && !imageError && (
        <div className="artwork-card-placeholder">
          <span className="placeholder-icon">🎨</span>
        </div>
      )}
      {imageError ? (
        <div className="artwork-card-fallback">
          <span className="fallback-icon">🖼️</span>
          <span className="fallback-text">{work.title}</span>
        </div>
      ) : (
        <img
          src={currentSrc}
          alt={work.title}
          referrerPolicy="no-referrer"
          onLoad={() => setImageLoaded(true)}
          onError={handleError}
          className={imageLoaded ? 'loaded' : ''}
        />
      )}
      <div className="artwork-card-overlay">
        <div className="artwork-card-title">{work.title}</div>
        <div className="artwork-card-year">{work.year}</div>
      </div>
    </div>
  );
}
