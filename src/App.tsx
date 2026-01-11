import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Layout/Navbar';
import { Footer } from './components/Layout/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { BackgroundCanvas } from './components/Three/BackgroundCanvas';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { About } from './pages/About';
import { Solutions } from './pages/Solutions';
import { Testimonials } from './pages/Testimonials';
import { Contact } from './pages/Contact';

function App() {
  return (
    <div className="min-h-screen relative overflow-x-hidden text-slate-100">
      <BackgroundCanvas />
      <ScrollToTop />
      <Navbar />
      <div className="pt-4 relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;


