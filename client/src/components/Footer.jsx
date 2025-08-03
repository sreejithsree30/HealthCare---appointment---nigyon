import React from 'react';
import {  HeartPulse } from 'lucide-react';


const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <HeartPulse className="logo-icon" size={32} color="#3b82f6" />
              <span className="logo-text">HealthCare+</span>
            </div>
            <p className="footer-description">
              Your trusted partner in healthcare management and appointment booking.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Find Doctors</a></li>
              <li><a href="#" className="footer-link">Book Appointment</a></li>
              <li><a href="#" className="footer-link">Health Records</a></li>
              <li><a href="#" className="footer-link">Emergency Care</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Support</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Help Center</a></li>
              <li><a href="#" className="footer-link">Contact Us</a></li>
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Terms of Service</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Emergency</h4>
            <p className="emergency-info">
              <strong>24/7 Emergency Hotline:</strong>
            </p>
            <p className="emergency-number-large">911</p>
            <p className="non-emergency">
              <strong>Non-emergency support:</strong><br />
              <a href="tel:555-123-4567" className="footer-phone">(555) 123-4567</a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © 2025 HealthCare+. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;