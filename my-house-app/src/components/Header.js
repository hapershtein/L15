import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/ceiling-repair">Ceiling Repair</Link></li>
          <li><Link to="/garden-products">Garden Products</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/interior-designs">Interior Designs</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
