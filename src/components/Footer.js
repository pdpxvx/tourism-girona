import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Girona Tourism</h4>
            <p>Discover everything Girona has to offer</p>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: info@gironatourism.com</p>
            <p>Tel: +34 972 123 456</p>
          </div>
          <div className="footer-section">
            <h4>Social Media</h4>
            <div className="social-links">
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">Twitter</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Girona Tourism. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

