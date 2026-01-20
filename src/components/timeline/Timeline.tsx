import { PERIODS } from '../../data/types';
import { useAppStore } from '../../store/useAppStore';
import { useTimeline } from '../../hooks/useTimeline';
import { TimelineRuler } from './TimelineRuler';
import { ArtistRow } from './ArtistRow';
import './Timeline.css';

export function Timeline() {
  const { currentPeriod } = useAppStore();
  const { filteredArtists, stats } = useTimeline();
  const periodInfo = PERIODS.find((p) => p.id === currentPeriod);
  const isAllPeriods = currentPeriod === 'all';

  return (
    <div className="timeline">
      <TimelineRuler />

      <section className="period-section" data-period={currentPeriod}>
        <div className="period-header">
          {isAllPeriods ? (
            <>
              <h2 className="period-title period-all">ALL ARTISTS</h2>
              <p className="period-description">
                The complete chronicle of Renaissance masters from Vasari's Lives,
                spanning three centuries of artistic evolution.
              </p>
            </>
          ) : (
            <>
              <h2 className={`period-title period-${currentPeriod}`}>
                {periodInfo?.era}
              </h2>
              <p className="period-description">{periodInfo?.description}</p>
            </>
          )}
        </div>

        <div className="artists-container">
          {filteredArtists.length > 0 ? (
            filteredArtists.map((artist) => (
              <ArtistRow key={artist.id} artist={artist} />
            ))
          ) : (
            <p className="no-results">No artists found matching your filters.</p>
          )}
        </div>
      </section>

      <div className="stats-bar">
        <div className="stat-item">
          <div className="stat-value">{stats.artistCount}</div>
          <div className="stat-label">ARTISTS</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{stats.worksCount}</div>
          <div className="stat-label">MASTERPIECES</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{stats.yearSpan}</div>
          <div className="stat-label">YEARS SPAN</div>
        </div>
      </div>
    </div>
  );
}
