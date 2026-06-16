import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    service: '',
    area: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would send to a backend or Google Sheets
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', phone: '', email: '', location: '', service: '', area: '', message: '' });
  };

  return (
    <div className="contact-page" id="page-contact">
      {/* Page Hero */}
      <section className="page-hero" id="contact-hero">
        <div className="page-hero__bg" aria-hidden="true"></div>
        <div className="container page-hero__content">
          <span className="section__badge">📞 Get In Touch</span>
          <h1 className="page-hero__title">Contact Us</h1>
          <p className="page-hero__subtitle">
            Ready to start your eco-construction project? Reach out and get a free 
            consultation with our team. We serve all across India.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section contact-main" id="contact-main">
        <div className="container contact-main__grid">
          {/* Contact Info */}
          <div className="contact-info">
            <h2 className="section__title">Let's Build Together</h2>
            <div className="divider"></div>
            <p className="contact-info__desc">
              Whether you need a green roof, mud house, or eco-architecture solution, 
              our team is ready to help. Get in touch via call, WhatsApp, or fill out the form.
            </p>

            <div className="contact-info__cards">
              <a href="tel:+910000000000" className="glass-card contact-info__card" id="contact-call">
                <span className="contact-info__card-icon">📞</span>
                <div>
                  <h3>Call Us</h3>
                  <p>+91 00000 00000</p>
                </div>
              </a>

              <a href="https://wa.me/910000000000" className="glass-card contact-info__card" id="contact-whatsapp">
                <span className="contact-info__card-icon">💬</span>
                <div>
                  <h3>WhatsApp</h3>
                  <p>Quick response guaranteed</p>
                </div>
              </a>

              <a href="mailto:info@greenway.in" className="glass-card contact-info__card" id="contact-email">
                <span className="contact-info__card-icon">✉️</span>
                <div>
                  <h3>Email</h3>
                  <p>info@greenway.in</p>
                </div>
              </a>

              <div className="glass-card contact-info__card" id="contact-location">
                <span className="contact-info__card-icon">📍</span>
                <div>
                  <h3>Location</h3>
                  <p>Tamil Nadu, India (PAN-India service)</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="contact-info__social">
              <h4>Follow Us</h4>
              <div className="contact-info__social-links">
                <a href="#" className="contact-info__social-btn" id="contact-instagram">📸 Instagram</a>
                <a href="#" className="contact-info__social-btn" id="contact-facebook">📘 Facebook</a>
                <a href="#" className="contact-info__social-btn" id="contact-youtube">🎬 YouTube</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <form className="contact-form glass-card" onSubmit={handleSubmit} id="contact-form">
              <h3 className="contact-form__title">Get a Free Quote</h3>
              <p className="contact-form__subtitle">Fill in your details and we'll get back to you within 24 hours.</p>

              <div className="contact-form__row">
                <div className="contact-form__group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="contact-form__group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </div>

              <div className="contact-form__row">
                <div className="contact-form__group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                  />
                </div>
                <div className="contact-form__group">
                  <label htmlFor="location">Project Location *</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, State"
                    required
                  />
                </div>
              </div>

              <div className="contact-form__row">
                <div className="contact-form__group">
                  <label htmlFor="service">Service Required *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="green-roof">Green Roof Topping</option>
                    <option value="mud-house">Mud House Construction</option>
                    <option value="eco-architecture">Eco Architecture</option>
                    <option value="traditional-finishing">Traditional Finishing</option>
                    <option value="other">Other / Custom</option>
                  </select>
                </div>
                <div className="contact-form__group">
                  <label htmlFor="area">Approximate Area (sq.ft)</label>
                  <input
                    type="text"
                    id="area"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    placeholder="e.g., 500"
                  />
                </div>
              </div>

              <div className="contact-form__group">
                <label htmlFor="message">Additional Details</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project vision..."
                  rows="4"
                ></textarea>
              </div>

              <button type="submit" className="btn btn--accent contact-form__submit" id="contact-submit">
                {submitted ? '✅ Enquiry Sent!' : '📩 Send Enquiry'}
              </button>

              {submitted && (
                <p className="contact-form__success">
                  Thank you! Our team will contact you within 24 hours.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Call Flow Info */}
      <section className="section contact-flow" id="contact-flow">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
            <span className="section__badge">📋 What Happens Next</span>
            <h2 className="section__title" style={{ textAlign: 'center' }}>Our Call Flow</h2>
            <div className="divider divider--center"></div>
          </div>
          <div className="contact-flow__steps">
            {[
              { icon: '📞', title: 'You Enquire', desc: 'Via call, WhatsApp, or form' },
              { icon: '📋', title: 'We Collect Details', desc: 'Sq.ft, location & preferences' },
              { icon: '👷', title: 'Team Connects', desc: 'Execution team assigned' },
              { icon: '📍', title: 'Site Visit', desc: 'On-site assessment & estimate' },
              { icon: '✅', title: 'Order Confirmed', desc: 'Work begins on schedule' },
            ].map((step, i) => (
              <div className="contact-flow__step glass-card" key={i}>
                <span className="contact-flow__step-icon">{step.icon}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
