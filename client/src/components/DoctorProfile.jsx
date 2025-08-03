import React, { useState } from 'react';

const DoctorProfile = ({ doctor, onBack, onBookAppointment }) => {
  const [selectedDate, setSelectedDate] = useState(doctor.availableDates[1].label);
  const [selectedTime, setSelectedTime] = useState(doctor.availableTimes[1]);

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

  const handleBookAppointment = () => {
    onBookAppointment(doctor);
  };

  return (
    <div className="doctor-profile-modal">
      <div className="modal-overlay" onClick={onBack}></div>
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">Doctor Profile</h2>
          <button className="close-button" onClick={onBack}>
            ✕
          </button>
        </div>

        <div className="profile-layout">
          <div className="profile-main">
            <div className="doctor-header-section">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="doctor-profile-image"
              />
              <div className="doctor-main-info">
                <h3 className="doctor-profile-name">{doctor.name}</h3>
                <p className="doctor-profile-specialty">{doctor.specialty}</p>
                
                <div className="doctor-profile-rating">
                  <div className="stars">
                    {renderStars(doctor.rating)}
                  </div>
                  <span className="rating-text">
                    {doctor.rating} ({doctor.reviewCount} reviews)
                  </span>
                </div>

                <div className="doctor-profile-details">
                  <div className="profile-detail-item">
                    <span className="detail-icon">📍</span>
                    <span>{doctor.location}</span>
                  </div>
                  <div className="profile-detail-item">
                    <span className="detail-icon">🕒</span>
                    <span>{doctor.experience}</span>
                  </div>
                  <div className="profile-detail-item">
                    <span className="detail-icon">💰</span>
                    <span>{"\u20B9"}{doctor.consultationFee} consultation fee</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-section">
              <h4 className="section-title">About</h4>
              <p className="about-text">{doctor.about}</p>
            </div>

            <div className="specializations-section">
              <h4 className="section-title">
                <span className="section-icon">🩺</span>
                Specializations
              </h4>
              <div className="specializations-tags">
                {doctor.specializations.map((spec, index) => (
                  <span key={index} className="specialization-tag">
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="education-section">
              <h4 className="section-title">
                <span className="section-icon">🎓</span>
                Education & Certifications
              </h4>
              <div className="education-list">
                {doctor.education.map((edu, index) => (
                  <div key={index} className="education-item">
                    <span className="education-icon">🏆</span>
                    <span>{edu}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="booking-sidebar">
            <div className="booking-card">
              <h4 className="booking-title">Book Appointment</h4>
              
              <div className="booking-section">
                <h5 className="booking-section-title">Available Dates</h5>
                <div className="date-options">
                  {doctor.availableDates.map((dateOption) => (
                    <button
                      key={dateOption.label}
                      onClick={() => setSelectedDate(dateOption.label)}
                      className={`date-option ${
                        selectedDate === dateOption.label ? 'selected' : ''
                      }`}
                    >
                      <div className="date-label">{dateOption.label}</div>
                      <div className="date-value">{dateOption.date}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="booking-section">
                <h5 className="booking-section-title">Available Times</h5>
                <div className="time-options">
                  {doctor.availableTimes.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`time-option ${
                        selectedTime === time ? 'selected' : ''
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="consultation-fee-display">
                <span className="fee-label">Consultation Fee</span>
                <span className="fee-amount">{"\u20B9"}{doctor.consultationFee}</span>
              </div>

              <button
                onClick={handleBookAppointment}
                className="book-appointment-btn"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;