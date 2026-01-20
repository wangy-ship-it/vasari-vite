import { Link } from 'react-router-dom';
import './Header.css';

export function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo-link">
        <h1 className="logo">
          <span className="logo-ornament">&#10022;</span>
          VITE
          <span className="logo-ornament">&#10022;</span>
        </h1>
      </Link>
      <p className="tagline">Le Vite de' piu eccellenti Pittori, Scultori, e Architettori</p>
      <p className="header-description">
        A visual companion to Giorgio Vasari's monumental chronicle of Renaissance genius,
        first published in Florence in 1550.
      </p>
    </header>
  );
}
