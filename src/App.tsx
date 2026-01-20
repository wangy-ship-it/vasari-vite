import { Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { InfluenceMap } from './pages/InfluenceMap';
import { ArtistPage } from './pages/ArtistPage';
import { About } from './pages/About';

function App() {
  return (
    <>
      <Header />
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/influence" element={<InfluenceMap />} />
        <Route path="/artist/:id" element={<ArtistPage />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
