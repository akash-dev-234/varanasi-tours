import React, { useState } from 'react';
import './Contact.css';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    travelers: '1',
    travelDate: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you soon.');
  };

  const contactInfo = [
    {
      icon: '📞',
      label: 'Phone Numbers',
      details: [
        '+91 73556 93262',
        '+91 7570983741', 
        '+91 99190 98002'
      ]
    },
    {
      icon: '👤',
      label: 'Contact Person',
      details: ['Kish', 'Saurabh Anand']
    },
    {
      icon: '📍',
      label: 'Location',
      details: ['Varanasi, Uttar Pradesh', 'Sacred City of India']
    },
    {
      icon: '⏰',
      label: 'Availability',
      details: ['24/7 Support', 'Immediate Response']
    }
  ];

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <h2>Contact Us</h2>
          <p>Plan your spiritual journey to Varanasi with us</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <h3>Get In Touch</h3>
            <p className="contact-description">
              Ready to embark on a spiritual journey through the sacred city of Varanasi? 
              Contact us to book your premium tour package or get more information.
            </p>
            
            <div className="contact-details">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-item">
                  <div className="contact-icon">{info.icon}</div>
                  <div className="contact-text">
                    <h4>{info.label}</h4>
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex}>{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="quick-contact">
              <h4>Quick Contact</h4>
              <div className="phone-buttons">
                <a href="tel:+917355693262" className="phone-btn">
                  📞 Call Kish
                </a>
                <a href="tel:+917570983741" className="phone-btn">
                  📞 Call Office
                </a>
                <a href="tel:+919919098002" className="phone-btn">
                  📞 WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <h3>Send Us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="travelers">Number of Travelers</label>
                  <select
                    id="travelers"
                    name="travelers"
                    value={formData.travelers}
                    onChange={handleInputChange}
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3-4">3-4 People</option>
                    <option value="5-8">5-8 People</option>
                    <option value="9+">9+ People</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="travelDate">Preferred Travel Date</label>
                <input
                  type="date"
                  id="travelDate"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your requirements, special requests, or any questions you have..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;