import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <h1>Varanasi Heritage Tours</h1>
          <p className="tagline">Discover the Sacred City</p>
        </div>
        <nav className="navigation">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#packages">Packages</a></li>
            <li><a href="#itinerary">Itinerary</a></li>
            <li><a href="#fleet">Fleet</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <div className="contact-info">
          <div className="phone">
            <span>📞 +91 73556 93262</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;