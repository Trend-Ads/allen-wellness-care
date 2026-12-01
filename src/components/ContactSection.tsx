"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Clock, CheckCircle2, Phone, Mail, MapPin } from "lucide-react";

export function ContactBooking() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" className="contact-booking-section section" aria-labelledby="contact-booking-heading">
      {/* Decorative lotus watermark in bottom left */}
      <div className="contact-watermark" aria-hidden="true">
        <Image
          src="/allen-lotus.png"
          alt=""
          width={280}
          height={280}
          className="object-contain"
        />
      </div>

      <div className="contact-booking-container">
        <div className="contact-booking-grid">
          {/* Left Column: Heading, Info, Working Hours */}
          <div className="contact-left reveal">
            <div className="contact-chip">
              <span className="contact-chip-dot" />
              Book An Appointment
            </div>

            <h2 id="contact-booking-heading" className="contact-heading">
              Plan your perfect wellness session today
            </h2>

            <p className="contact-lead">
              Our professional therapists provide personalized treatments that help you relax, relieve stress, and restore balance to your mind and body.
            </p>

            <div className="contact-hr" />

            {/* Working Hours Card */}
            <div className="working-hours-card">
              <div className="working-hours-header">
                <Clock size={19} strokeWidth={2.2} />
                <span>Working Hours</span>
              </div>
              <div className="working-hours-body">
                <div className="working-hours-row">
                  <span className="day-name">Monday - Saturday</span>
                  <span className="day-time">10:00 AM - 6:00 PM</span>
                </div>
                <div className="working-hours-row">
                  <span className="day-name">Sunday</span>
                  <span className="day-time">Closed</span>
                </div>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="contact-direct-list">
              <div className="contact-direct-item">
                <Phone size={16} strokeWidth={2.1} aria-hidden="true" />
                <div className="contact-direct-links">
                  <a href="tel:+918921846831">+91 89218 46831</a>
                  <span>/</span>
                  <a href="tel:+919946136831">+91 99461 36831</a>
                </div>
              </div>
              <div className="contact-direct-item">
                <Mail size={16} strokeWidth={2.1} aria-hidden="true" />
                <a href="mailto:allenwellnesscare@gmail.com">allenwellnesscare@gmail.com</a>
              </div>
              <div className="contact-direct-item">
                <MapPin size={16} strokeWidth={2.1} aria-hidden="true" />
                <span>Swaraj Round, near MG Road</span>
              </div>
            </div>
          </div>

          {/* Right Column: "Get In Touch" Card */}
          <div className="contact-right reveal">
            <div className="contact-form-card">
              <h3 className="contact-form-title">Get In Touch</h3>
              <div className="contact-form-divider" />

              {submitted ? (
                <div className="contact-success-state">
                  <CheckCircle2 size={48} className="text-forest mb-3" />
                  <h4>Thank You!</h4>
                  <p>
                    Your appointment request has been submitted. Our team will contact you shortly to confirm your preferred session time.
                  </p>
                  <button
                    className="contact-reset-btn"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", phone: "", email: "", date: "", message: "" });
                    }}
                  >
                    Book Another Session
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="contact-fields-grid">
                    <div className="contact-field-group">
                      <label htmlFor="fullName">Full Name*</label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        placeholder="Enter Full Name"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="contact-field-group">
                      <label htmlFor="phoneNumber">Phone Number*</label>
                      <input
                        id="phoneNumber"
                        type="tel"
                        required
                        placeholder="Enter Phone Number"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>

                    <div className="contact-field-group">
                      <label htmlFor="emailAddress">Email Address*</label>
                      <input
                        id="emailAddress"
                        type="email"
                        required
                        placeholder="Enter Email Address"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="contact-field-group">
                      <label htmlFor="selectDate">Select Date*</label>
                      <input
                        id="selectDate"
                        type="date"
                        required
                        placeholder="Select a Date"
                        value={formData.date}
                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="contact-field-group full-width">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Any Additional Message..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="contact-submit-btn">
                    <span className="contact-submit-arrow">
                      <ArrowUpRight size={17} strokeWidth={2.4} />
                    </span>
                    <span>Submit Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
