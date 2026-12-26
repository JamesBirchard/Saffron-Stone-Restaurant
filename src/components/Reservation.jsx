import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { restaurantInfo } from '../data/menuData';
import './Reservation.css';

const EMAILJS_SERVICE_ID = 'service_lm58v1p';
const EMAILJS_TEMPLATE_ID = 'template_21gy3mg';
const EMAILJS_PUBLIC_KEY = 'iR1rCJcg17IzRaD2T';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '19:00',
  guests: '2',
  notes: '',
};

export default function Reservation() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');

    emailjs
      .send(
        'EMAILJS_SERVICE_ID',
        'EMAILJS_TEMPLATE_ID',
        formData,
        'EMAILJS_PUBLIC_KEY'
      )
      .then(() => {
        setStatus('success');
        setFormData(initialForm);
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        setStatus('error');
      });
  };
  return (
    <section id="reservation" className="section reservation-section">
      <div className="container reservation-grid">
        <div className="reservation-info">
          <span className="section-eyebrow">Reserve a Table</span>
          <h2 className="section-title">Save Your Seat by the Hearth</h2>
          <p className="reservation-copy">
            Join us for dinner, Sunday brunch, or private gatherings. For
            parties larger than 8 guests, leave a note in the form and our team
            will confirm availability directly.
          </p>

          <div className="reservation-details">
            <div className="reservation-detail-block">
              <h3>Opening Hours</h3>
              <ul>
                {restaurantInfo.hours.map((entry) => (
                  <li key={entry.days}>
                    <span>{entry.days}</span>
                    <span>{entry.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reservation-detail-block">
              <h3>Direct Contact</h3>
              <p>{restaurantInfo.address}</p>
              <p>{restaurantInfo.city}</p>
              <p className="reservation-contact-link">{restaurantInfo.phone}</p>
              <p className="reservation-contact-link">{restaurantInfo.email}</p>
            </div>
          </div>
        </div>

        <div className="reservation-card">
          {status === 'success' ? (
            <div className="reservation-success">
              <h3>Request Received</h3>
              <p>
                Thank you for reaching out to {restaurantInfo.name}. We will
                confirm your table shortly by email.
              </p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setStatus('idle')}
              >
                Make Another Request
              </button>
            </div>
          ) : (
            <form className="reservation-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="res-name">Full Name</label>
                  <input
                    id="res-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="res-email">Email</label>
                  <input
                    id="res-email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="res-phone">Phone (Optional)</label>
                  <input
                    id="res-phone"
                    name="phone"
                    type="tel"
                    placeholder="(503) 555-0148"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="res-guests">Guests</label>
                  <select
                    id="res-guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests</option>
                    <option value="7-8">7–8 Guests</option>
                    <option value="9+">9+ (Private Table)</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="res-date">Preferred Date</label>
                  <input
                    id="res-date"
                    name="date"
                    type="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="res-time">Preferred Time</label>
                  <select
                    id="res-time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                  >
                    <option value="17:00">5:00 PM</option>
                    <option value="17:30">5:30 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                    <option value="20:30">8:30 PM</option>
                    <option value="21:00">9:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="res-notes">Special Requests</label>
                <textarea
                  id="res-notes"
                  name="notes"
                  rows="3"
                  placeholder="Allergies, seating preference, or celebration note..."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>
                {status === 'error' && (
  <p style={{ color: '#c05621', fontSize: '0.9rem' }}>
    Something went wrong sending your request. Please try again.
  </p>
)}
              <button
                type="submit"
                className="btn btn-primary reservation-submit"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending Request...' : 'Request Reservation'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}