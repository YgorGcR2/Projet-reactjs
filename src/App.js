import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import Services from './views/Services';
import Portfolio from './views/Portfolio';
import Contact from './views/Contact';
import Mentions from './views/MentionsLegales';
import './App.css';

import Home from './views/Home';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="page-content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />\
        <Route path="/mentions" element={<Mentions />} />
      </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;