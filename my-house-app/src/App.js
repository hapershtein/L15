import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import CeilingRepair from './components/CeilingRepair';
import GardenProducts from './components/GardenProducts';
import Services from './components/Services';
import InteriorDesigns from './components/InteriorDesigns';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/ceiling-repair" element={<CeilingRepair />} />
            <Route path="/garden-products" element={<GardenProducts />} />
            <Route path="/services" element={<Services />} />
            <Route path="/interior-designs" element={<InteriorDesigns />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;