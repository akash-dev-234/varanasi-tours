import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <img 
          src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="Varanasi Ganges River"
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <div className="container">
          <div className="hero-main">
            <div className="hero-text">
              <h1 className="hero-title">Experience Sacred Varanasi</h1>
              <p className="hero-subtitle">
                Journey through the spiritual heart of India with our premium guided tours
              </p>
              <div className="cta-buttons">
                <button className="btn-primary">Book Now</button>
                <button className="btn-secondary">View Packages</button>
              </div>
            </div>
            <div className="hero-side">
              <div className="hero-highlights">
                <div className="highlight">
                  <h3>Sacred Temples</h3>
                  <p>Visit Kashi Vishwanath & Sankat Mochan</p>
                </div>
                <div className="highlight">
                  <h3>Ganga Aarti</h3>
                  <p>Witness the divine evening ceremony</p>
                </div>
                <div className="highlight">
                  <h3>Ancient Ghats</h3>
                  <p>Walk through history along the river</p>
                </div>
              </div>
              <div className="pricing">
                <h2 className="price">₹8,000 <span>per person</span></h2>
                <p className="includes">Includes: Accommodation, Meals, Transport & Guide</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;