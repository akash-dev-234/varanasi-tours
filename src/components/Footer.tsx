import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Varanasi Heritage Tours</h3>
            <p>
              Discover the spiritual heart of India with our premium guided tours. 
              Experience the sacred city of Varanasi like never before.
            </p>
            <div className="social-links">
              <a href="https://facebook.com" aria-label="Facebook">📘</a>
              <a href="https://instagram.com" aria-label="Instagram">📷</a>
              <a href="https://wa.me/919919098002" aria-label="WhatsApp">💬</a>
              <a href="mailto:contact@varanasitours.com" aria-label="Email">📧</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#packages">Packages</a></li>
              <li><a href="#itinerary">Itinerary</a></li>
              <li><a href="#fleet">Fleet</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Services</h4>
            <ul>
              <li>Temple Tours</li>
              <li>Ganga Aarti Experience</li>
              <li>Cultural Walks</li>
              <li>Airport Transfers</li>
              <li>Custom Packages</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-item">
              <span className="icon">📞</span>
              <div>
                <p>+91 73556 93262</p>
                <p>+91 7570983741</p>
                <p>+91 99190 98002</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="icon">👤</span>
              <div>
                <p>Kish</p>
                <p>Saurabh Anand</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="icon">📍</span>
              <p>Varanasi, Uttar Pradesh, India</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="footer-bottom-content">
            <p>&copy; 2024 Varanasi Heritage Tours. All rights reserved.</p>
            <div className="footer-links">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms & Conditions</a>
              <a href="/cancellation">Cancellation Policy</a>
            </div>
          </div>
          <div className="footer-note">
            <p>🙏 Experience the divine blessings of Kashi Vishwanath</p>
            <p><strong>Starting from ₹8,000 per person</strong></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;