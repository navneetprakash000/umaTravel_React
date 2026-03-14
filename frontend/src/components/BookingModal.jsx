import React, { useState } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';

const BookingModal = ({ destination, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: 1,
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/bookings', {
        ...formData,
        destinationId: destination._id
      });
      setSuccess(true);
      setTimeout(() => onClose(), 2000);
    } catch (err) {
      console.error('Booking error:', err);
      alert('Failed to submit booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content bento-card">
        <button className="modal-close" onClick={onClose}><X /></button>
        
        {success ? (
          <div className="success-message">
            <h2>Booking Confirmed!</h2>
            <p>We will contact you shortly regarding your trip to {destination.title}.</p>
          </div>
        ) : (
          <>
            <h2>Book Your Trip to {destination.title}</h2>
            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" required onChange={handleChange} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" required onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" name="phone" required onChange={handleChange} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Travel Date</label>
                  <input type="date" name="date" required onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Number of Guests</label>
                  <input type="number" name="guests" min="1" required onChange={handleChange} />
                </div>
              </div>
              <div className="form-group">
                <label>Special Requests</label>
                <textarea name="message" rows="3" onChange={handleChange}></textarea>
              </div>
              <button type="submit" className="btn btn-primary shimmer-btn" disabled={loading}>
                {loading ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
