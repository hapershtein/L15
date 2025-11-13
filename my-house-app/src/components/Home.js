import React from 'react';
import { Link } from 'react-router-dom';
import houseImage from '../presentation1.jpg';
import '../App.css';

const Home = () => {
  return (
    <div className="home-container">
      <img src={houseImage} alt="House with services" className="house-image" />
      <Link to="/about" className="clickable-area" style={{ top: '15%', left: '15%' }}>About Us</Link>
      <Link to="/ceiling-repair" className="clickable-area" style={{ top: '20%', left: '50%' }}>Ceiling Repair</Link>
      <Link to="/garden-products" className="clickable-area" style={{ top: '60%', left: '80%' }}>Garden Products</Link>
      <Link to="/services" className="clickable-area" style={{ top: '70%', left: '20%' }}>Services</Link>
      <Link to="/interior-designs" className="clickable-area" style={{ top: '80%', left: '50%' }}>Interior Designs</Link>
    </div>
  );
};

export default Home;