import React from 'react';
import {  HeartPulse } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <HeartPulse className="logo-icon" size={32} color="#3b82f6" />
            <span className="logo-text">HealthCare+</span>
          </div>
          <nav className="nav">
            <a href="#" className="nav-link">Find Doctors</a>
            <a href="#" className="nav-link">Book Appointment</a>
            <a href="#" className="nav-link">Health Records</a>
            <a href="#" className="nav-link">Emergency Care</a>
          </nav>
          <div className="header-actions">
            <span className="emergency-text">Emergency: </span>
            <span className="emergency-number">911</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;