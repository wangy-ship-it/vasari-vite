import { artists } from '../data/artists';
import './About.css';

export function About() {
  const totalArtists = artists.length;
  const totalWorks = artists.reduce((sum, a) => sum + a.works.length, 0);

  return (
    <main className="about-page">
      <div className="about-content">
        <h1 className="about-title">About This Companion</h1>

        <section className="about-section">
          <h2>A Visual Aid to Vasari</h2>
          <p>
            <em>Vite</em> is a digital companion to Giorgio Vasari's{' '}
            <em>Le Vite de' piu eccellenti Pittori, Scultori, e Architettori</em>{' '}
            (Lives of the Most Excellent Painters, Sculptors, and Architects),
            first published in Florence in 1550.
          </p>
          <p>
            This application visualizes what text alone cannot easily convey:
            the overlapping lifespans of Renaissance masters, the web of
            influence connecting generations of artists, and the masterpieces
            that defined an era.
          </p>
        </section>

        <section className="about-section">
          <h2>How to Use</h2>
          <ul className="feature-list">
            <li>
              <strong>Timeline View:</strong> Explore artists by period, see
              their lifespans, and discover their masterpieces.
            </li>
            <li>
              <strong>Influence Network:</strong> Visualize the connections
              between artists - masters and students, stylistic influences, and
              collaborators.
            </li>
            <li>
              <strong>Artist Profiles:</strong> Read Vasari's excerpts and view
              artworks linked to Wikimedia Commons.
            </li>
          </ul>
        </section>

        <section className="about-section">
          <h2>The Collection</h2>
          <p>
            This companion currently includes {totalArtists} artists and{' '}
            {totalWorks} masterpieces spanning the three ages of Vasari's
            chronicle:
          </p>
          <ul className="period-list">
            <li>
              <span className="period-name prima">Prima Eta</span> (c. 1250-1400):
              The revival of art from Cimabue to Giotto
            </li>
            <li>
              <span className="period-name seconda">Seconda Eta</span> (c. 1400-1500):
              The development of perspective and the classical ideal
            </li>
            <li>
              <span className="period-name terza">Terza Eta</span> (c. 1500-1570):
              The perfection achieved by Leonardo, Michelangelo, and Raphael
            </li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Credits</h2>
          <p>
            Artwork images are sourced from Wikimedia Commons and are in the
            public domain. Biographical excerpts are adapted from various
            translations of Vasari's original text.
          </p>
          <p>
            Built with React, TypeScript, D3.js, and Zustand. Fonts: Cinzel
            Decorative, Cinzel, Crimson Pro, and Cormorant SC.
          </p>
        </section>
      </div>
    </main>
  );
}
