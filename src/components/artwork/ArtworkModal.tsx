import { useEffect, useCallback, useState } from 'react';
import type { Artwork } from '../../data/types';
import { getWikimediaCommonsUrl, getWikimediaThumbnailUrl } from '../../utils/formatters';
import './ArtworkModal.css';

interface ArtworkModalProps {
  work: Artwork;
  artistName: string;
  onClose: () => void;
}

export function ArtworkModal({ work, artistName, onClose }: ArtworkModalProps) {
  const commonsUrl = getWikimediaCommonsUrl(work.imageUrl);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [useFallbackUrl, setUseFallbackUrl] = useState(false);

  // Use larger thumbnail for modal (800px), fallback to original
  const thumbnailUrl = getWikimediaThumbnailUrl(work.imageUrl, 800);
  const currentSrc = useFallbackUrl ? work.imageUrl : thumbnailUrl;

  const handleImageError = () => {
    if (!useFallbackUrl && thumbnailUrl !== work.imageUrl) {
      // Try the original URL as fallback
      setUseFallbackUrl(true);
    } else {
      // Both failed, show error state
      setImageError(true);
    }
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="artwork-modal" onClick={handleBackdropClick}>
      <div className="artwork-modal-content with-image">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>

        <div className="modal-image-container">
          {!imageLoaded && !imageError && (
            <div className="modal-image-loading">
              <span className="loading-icon">🎨</span>
              <span className="loading-text">Loading artwork...</span>
            </div>
          )}
          {imageError ? (
            <div className="modal-image-fallback">
              <span className="fallback-icon">🖼️</span>
              <span className="fallback-text">{work.title}</span>
              <a
                href={commonsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fallback-link"
              >
                View on Wikimedia Commons
              </a>
            </div>
          ) : (
            <img
              src={currentSrc}
              alt={work.title}
              className="modal-image"
              referrerPolicy="no-referrer"
              onLoad={() => setImageLoaded(true)}
              onError={handleImageError}
              style={{ display: imageLoaded ? 'block' : 'none' }}
            />
          )}
        </div>

        <div className="modal-body">
          <div className="modal-label">MASTERPIECE</div>
          <h2 className="modal-title">{work.title}</h2>
          <p className="modal-artist">{artistName}</p>

          <div className="modal-details">
            <div className="detail-item">
              <div className="detail-label">DATE</div>
              <div className="detail-value">{work.year}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">MEDIUM</div>
              <div className="detail-value">{work.medium}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">LOCATION</div>
              <div className="detail-value">{work.location}</div>
            </div>
          </div>

          {work.description && (
            <div className="modal-description">
              <div className="description-label">ABOUT THIS WORK</div>
              <p className="description-text">{work.description}</p>
            </div>
          )}

          <div className="modal-quote-container">
            <span className="quote-mark">"</span>
            <p className="modal-quote">{work.vasariQuote}</p>
            <p className="quote-attribution">- Giorgio Vasari, Le Vite, 1550</p>
          </div>

          <div className="modal-links">
            <a
              href={commonsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-link"
            >
              VIEW ON WIKIMEDIA COMMONS &rarr;
            </a>
            <a
              href={work.wikiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-link secondary"
            >
              LEARN MORE ON WIKIPEDIA &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
