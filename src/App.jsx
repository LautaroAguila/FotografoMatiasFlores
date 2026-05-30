import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import EventsList from './pages/EventsList';
import Gallery from './pages/Gallery';
import Cart from './pages/Cart';
import './App.css';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light text-dark">
      <Navigation />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/eventos" element={<EventsList />} />
          <Route path="/galeria/:eventId" element={<Gallery />} />
          <Route path="/carrito" element={<Cart />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
