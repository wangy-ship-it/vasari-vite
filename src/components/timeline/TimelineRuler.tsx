import { getTimelineMarkers } from '../../utils/timelineCalculations';
import './TimelineRuler.css';

export function TimelineRuler() {
  const years = getTimelineMarkers();

  return (
    <div className="timeline-ruler">
      <div className="timeline-years">
        {years.map((year) => (
          <span
            key={year}
            className="timeline-year"
            data-century={year % 100 === 0 ? 'true' : undefined}
          >
            {year}
          </span>
        ))}
      </div>
    </div>
  );
}
