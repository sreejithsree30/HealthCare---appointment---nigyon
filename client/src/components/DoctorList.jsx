import React, { useState } from 'react';

const DoctorsList = ({ doctors, onViewProfile }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const specialties = [...new Set(doctors.map(doctor => doctor.specialty))];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === '' || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }

    return stars;
  };

  return (
    <div className="doctors-list-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Find Your Doctor</h1>
          <p className="page-subtitle">Book appointments with qualified healthcare professionals</p>
        </div>

        <div className="search-section">
          <div className="search-row">
            <div className="search-group">
              <label className="search-label">Search Doctors</label>
              <div className="search-input-wrapper">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search by name or specialization..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="search-group">
              <label className="search-label">Specialization</label>
              <select
                className="specialty-select"
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
              >
                <option value="">All Specializations</option>
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>{specialty}</option>
                ))}
              </select>
            </div>
            
            <button className="search-button">
              <span className="search-icon">🔍</span>
              Search
            </button>
          </div>
        </div>

        <div className="results-header">
          <h2 className="results-title">Available Doctors</h2>
          <span className="results-count">{filteredDoctors.length} doctors found</span>
        </div>

        <div className="doctors-grid">
          {filteredDoctors.map(doctor => (
            <div key={doctor.id} className="doctor-card">
              <div className="doctor-header">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="doctor-image"
                />
                <div className="doctor-info">
                  <h3 className="doctor-name">{doctor.name}</h3>
                  <p className="doctor-specialty">{doctor.specialty}</p>
                  
                  <div className="doctor-rating">
                    <div className="stars">
                      {renderStars(doctor.rating)}
                    </div>
                    <span className="rating-text">
                      {doctor.rating} ({doctor.reviewCount} reviews)
                    </span>
                  </div>
                </div>
              </div>

              <div className="doctor-details">
                <div className="detail-item">
                  <span className="detail-icon">📍</span>
                  <span className="detail-text">{doctor.location}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-icon">🕒</span>
                  <span className="detail-text">{doctor.experience}</span>
                </div>
                
                <div className="availability-status">
                  <span className={`availability-dot ${doctor.availabilityStatus}`}></span>
                  <span className="availability-text">{doctor.availability}</span>
                  <span className="consultation-fee">{"\u20B9"}{doctor.consultationFee}</span>
                </div>
              </div>

              <button
                className="view-profile-btn"
                onClick={() => onViewProfile(doctor)}
              >
                View Profile & Book
              </button>
            </div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="no-results">
            <p>No doctors found matching your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorsList;