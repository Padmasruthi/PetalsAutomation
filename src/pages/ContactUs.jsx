import { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock3,
  Mail,
  CheckCircle2,
  SendHorizonal
} from 'lucide-react';
import '../styles/contactus.css';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    topic: '',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section className="ptl-contact-page">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* MAIN LAYOUT */}
        <div className="ptl-contact-layout">

          {/* LEFT FORM BLOCK */}
          <div className="ptl-contact-left">
            <div className="ptl-contact-card">

              <div className="ptl-contact-card-top">
                <h2 className="ptl-contact-title-effect">
                  <span>Contact Us</span>
                </h2>
              </div>

              {formSubmitted ? (
                <div className="ptl-success-box">
                  <div className="ptl-success-icon">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3>
                    Inquiry submitted successfully
                  </h3>
                  <p>
                    Our team will contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="ptl-contact-form">

                  <div className="ptl-form-grid">
                    <div className="ptl-input-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="ptl-input-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 XXXXX XXXXX"
                        required
                      />
                    </div>
                  </div>

                  <div className="ptl-input-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="name@example.com"
                      required
                    />
                  </div>

                  <div className="ptl-input-group">
                    <label>Topic</label>
                    <select
                      name="topic"
                      value={formData.topic}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Topic</option>
                      <option value="automation">Automation Solutions</option>
                      <option value="iot">SpellIoT Systems</option>
                      <option value="products">Products & Accessories</option>
                      <option value="lms">LMS Platforms</option>
                      <option value="careers">Careers</option>
                    </select>
                  </div>

                  <div className="ptl-input-group">
                    <label>Message</label>
                    <textarea
                      rows="6"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your project or requirement..."
                      required
                    />
                  </div>

                  <div className="ptl-btn-wrapper">
                    <button type="submit" className="ptl-submit-btn">
                      <SendHorizonal className="w-4 h-4" />
                      Submit Inquiry
                    </button>
                  </div>

                </form>
              )}
            </div>
          </div>

          {/* RIGHT INFO CARDS */}
          <div className="ptl-contact-right">

            <div className="ptl-info-card">
              <div className="ptl-info-icon">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4>Office Address</h4>
                <p>
                  No.155, First Floor,
                  <br />
                  LIG Colony, KK Nagar,
                  <br />
                  Madurai - 625020,
                  <br />
                  Tamil Nadu, India
                </p>
              </div>
            </div>

            <div className="ptl-info-card">
              <div className="ptl-info-icon">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4>Call Us</h4>
                <p>
                  +91 8838508804
                  <br />
                  +91 0452 439 6547
                </p>
              </div>
            </div>

            <div className="ptl-info-card">
              <div className="ptl-info-icon">
                <Clock3 className="w-5 h-5" />
              </div>
              <div>
                <h4>Office Hours</h4>
                <p>
                  Monday - Saturday
                  <br />
                  9:30 AM - 6:30 PM
                </p>
              </div>
            </div>

            <div className="ptl-info-card">
              <div className="ptl-info-icon">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4>E-Mail</h4>
                <a href="mailto:contact@petalautomations.com">
                  contact@petalautomations.com
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* MAP SECTION */}
        <div className="ptl-map-section">
          <iframe
            src="https://maps.google.com/maps?q=Petal%20Automations,%20KK%20Nagar,%20Madurai&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Petals Automation"
          ></iframe>
        </div>

      </div>
    </section>
  );
}