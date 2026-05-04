import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../components/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">
          <h2>HotelTransilvania</h2>
        </div>

        <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
          <div className={isOpen ? "line open" : "line"}></div>
          <div className={isOpen ? "line open" : "line"}></div>
          <div className={isOpen ? "line open" : "line"}></div>
        </div>

        <ul className={isOpen ? "nav-links active" : "nav-links"}>
          <li><Link to="/" onClick={() => setIsOpen(false)}>HOME</Link></li>
          <li><Link to="/about" onClick={() => setIsOpen(false)}>ABOUT</Link></li>
          <li><Link to="/contact" onClick={() => setIsOpen(false)}>CONTACT</Link></li>
          <li><Link to="/rooms" onClick={() => setIsOpen(false)}>ROOMS</Link></li>
          <li><Link to="/prices" onClick={() => setIsOpen(false)}>PRICES</Link></li>
          <li><Link to="/gallery" onClick={() => setIsOpen(false)}>GALLERY</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;