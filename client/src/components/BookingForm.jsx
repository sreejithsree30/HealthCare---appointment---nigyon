import React, { useState } from 'react';

const BookingForm = ({ doctor, onBack, onSuccess }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    phone: '',
    date: doctor.availableDates[0].date,
    time: doctor.availableTimes[0],
    reason: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    
    setTimeout(() => {
      setIsSubmitting(false);
      setShowConfirmation(true);
    }, 2000);
  };

  const handleConfirmationClose = () => {
    setShowConfirmation(false);
    onSuccess();
  };

  if (showConfirmation) {
    return (
      <div className="booking-confirmation-modal">
        <div className="modal-overlay" onClick={handleConfirmationClose}></div>
        <div className="confirmation-content">
          <div className="confirmation-icon">✅</div>
          <h2 className="confirmation-title">Appointment Confirmed!</h2>
          <div className="confirmation-details">
            <p><strong>Doctor:</strong> {doctor.name}</p>
            <p><strong>Date:</strong> {formData.date}</p>
            <p><strong>Time:</strong> {formData.time}</p>
            <p><strong>Patient:</strong> {formData.patientName}</p>
            <p><strong>Email:</strong> {formData.email}</p>
          </div>
          <p className="confirmation-message">
            A confirmation email has been sent to {formData.email}. 
            Please arrive 15 minutes before your appointment time.
          </p>
          <button 
            className="confirmation-button"
            onClick={handleConfirmationClose}
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-form-modal">
      <div className="modal-overlay" onClick={onBack}></div>
      <div className="booking-form-content">
        <div className="form-header">
          <button className="back-button" onClick={onBack}>
            ← Back
          </button>
          <h2 className="form-title">Book Appointment</h2>
        </div>

        <div className="doctor-summary">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="doctor-summary-image"
          />
          <div className="doctor-summary-info">
            <h3 className="doctor-summary-name">{doctor.name}</h3>
            <p className="doctor-summary-specialty">{doctor.specialty}</p>
            <p className="doctor-summary-location">{doctor.location}</p>
          </div>
          <div className="consultation-fee-summary">
            <span className="fee-label">Consultation Fee </span>
            <span className="fee-amount">{"\u20B9"} {doctor.consultationFee}</span>
          </div>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Patient Name *</label>
              <input
                type="text"
                name="patientName"
                className="form-input"
                value={formData.patientName}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                name="email"
                className="form-input"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Preferred Date *</label>
              <select
                name="date"
                className="form-select"
                value={formData.date}
                onChange={handleInputChange}
                required
              >
                {doctor.availableDates.map((dateOption) => (
                  <option key={dateOption.label} value={dateOption.date}>
                    {dateOption.label} - {dateOption.date}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Preferred Time *</label>
              <select
                name="time"
                className="form-select"
                value={formData.time}
                onChange={handleInputChange}
                required
              >
                {doctor.availableTimes.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Reason for Visit</label>
            <textarea
              name="reason"
              className="form-textarea"
              value={formData.reason}
              onChange={handleInputChange}
              placeholder="Please describe your symptoms"
              rows="4"
            ></textarea>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onBack}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;