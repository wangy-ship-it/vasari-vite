import { NavLink } from 'react-router-dom';
import { PERIODS } from '../../data/types';
import { useAppStore } from '../../store/useAppStore';
import './Navigation.css';

export function Navigation() {
  const { currentPeriod, setCurrentPeriod } = useAppStore();

  return (
    <nav className="navigation">
      <div className="periods-nav">
        <button
          className={`period-tab period-tab-all ${currentPeriod === 'all' ? 'active' : ''}`}
          data-period="all"
          onClick={() => setCurrentPeriod('all')}
        >
          <div className="period-tab-content">
            <span className="period-era">ALL PERIODS</span>
            <span className="period-name">Complete Timeline</span>
            <span className="period-years">c. 1240 - 1594</span>
            <span className="period-subtitle">All Artists in the Book</span>
          </div>
        </button>
        {PERIODS.map((period) => (
          <button
            key={period.id}
            className={`period-tab ${currentPeriod === period.id ? 'active' : ''}`}
            data-period={period.id}
            onClick={() => setCurrentPeriod(period.id)}
          >
            <div className="period-tab-content">
              <span className="period-era">{period.era}</span>
              <span className="period-name">{period.name}</span>
              <span className="period-years">{period.years}</span>
              <span className="period-subtitle">{period.subtitle}</span>
            </div>
          </button>
        ))}
      </div>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Timeline
        </NavLink>
        <NavLink to="/influence" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Influence Network
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          About
        </NavLink>
      </div>
    </nav>
  );
}
