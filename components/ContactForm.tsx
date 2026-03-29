"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="sr-form-success">
        <div className="sr-form-success-icon" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
        </div>
        <h2 className="sr-form-success-heading">Booking request received.</h2>
        <p className="sr-form-success-sub">
          We will be in touch within 24 hours to confirm your table. If you need to reach us sooner, call us on 06-355 1180 on Sunday morning.
        </p>
      </div>
    );
  }

  return (
    <form className="sr-form" onSubmit={handleSubmit} noValidate aria-label="Table booking enquiry form">
      <h2 className="sr-form-heading">Book a Table</h2>
      <p className="sr-form-sub">
        Fill in your details below and we will confirm your booking by email or phone. For same-day bookings, please call us directly.
      </p>

      <div className="sr-form-row">
        <div className="sr-field">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            required
            placeholder="Jane Smith"
          />
        </div>
        <div className="sr-field">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            autoComplete="tel"
            placeholder="06-xxx xxxx"
          />
        </div>
      </div>

      <div className="sr-field">
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          autoComplete="email"
          required
          placeholder="jane@example.com"
        />
      </div>

      <div className="sr-form-row">
        <div className="sr-field">
          <label htmlFor="date">Preferred Sunday</label>
          <input
            type="date"
            id="date"
            name="date"
            required
          />
        </div>
        <div className="sr-field">
          <label htmlFor="party">Party Size</label>
          <select id="party" name="party" required defaultValue="">
            <option value="" disabled>Select...</option>
            <option value="1">1 person</option>
            <option value="2">2 people</option>
            <option value="3">3 people</option>
            <option value="4">4 people</option>
            <option value="5">5 people</option>
            <option value="6">6 people</option>
            <option value="7">7 people</option>
            <option value="8+">8 or more</option>
          </select>
        </div>
      </div>

      <div className="sr-field">
        <label htmlFor="message">Anything We Should Know?</label>
        <textarea
          id="message"
          name="message"
          placeholder="Dietary requirements, high chair needed, celebrating something special..."
        />
      </div>

      <div className="sr-form-submit">
        <button type="submit" className="sr-btn-primary">
          Send Booking Request
        </button>
      </div>
    </form>
  );
}
