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
import contactusImg from '../assets/images/contact/contact_us.png';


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


// import { useState } from 'react';
// import { CheckCircle2, SendHorizonal, MapPin, Phone, Clock3, Mail, MessageCircle } from 'lucide-react';
// import '../styles/contactus.css';
// import contactusImg from '../assets/images/contact/contact_us.png';

// export default function ContactUs() {
//   const [formData, setFormData] = useState({
//     name: '', organization: '', designation: '', phone: '', email: '', city: '', topic: '', message: '', privacy: false
//   });
//   const [formSubmitted, setFormSubmitted] = useState(false);

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setFormSubmitted(true);
//   };

//   return (
//     <section className="ptl-contact-page">
//       <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* HERO SECTION */}
//         <div className="ptl-hero-section">
//           <div className="ptl-hero-content">
//             <span className="ptl-hero-badge">GET IN TOUCH</span>
//             <h1>Let’s Build the Future Together</h1>
//             <p>Whether you're looking for STEM Labs, AI & IoT Solutions, Industry 4.0 Training, or Product Support, our team is here to help.</p>
//           </div>
//           <div className="ptl-hero-image"><img src={contactusImg} alt="Contact Us" /></div>
//         </div>

//         <div className="ptl-contact-layout">
//           {/* LEFT FORM BLOCK */}
//           <div className="ptl-contact-card">
//             <div className="ptl-contact-card-top">
//               <h2 className="ptl-contact-title-effect"><span>Send Us an Enquiry</span></h2>
//             </div>
            
//             {formSubmitted ? (
//               <div className="ptl-success-box">
//                 <div className="ptl-success-icon"><CheckCircle2 size={48} /></div>
//                 <h3>Inquiry submitted successfully</h3>
//                 <p>Our team will contact you shortly.</p>
//               </div>
//             ) : (
//               <form onSubmit={handleSubmit} className="ptl-contact-form">
//                 <div className="ptl-form-grid">
//                   <div className="ptl-input-group"><label>Full Name *</label><input type="text" name="name" onChange={handleInputChange} required placeholder="Your full name" /></div>
//                   <div className="ptl-input-group"><label>Organization *</label><input type="text" name="organization" onChange={handleInputChange} required placeholder="Organization name" /></div>
//                   <div className="ptl-input-group"><label>Designation</label><input type="text" name="designation" onChange={handleInputChange} placeholder="Your designation" /></div>
//                   <div className="ptl-input-group"><label>Phone Number *</label><input type="tel" name="phone" onChange={handleInputChange} required placeholder="+91 XXXXX XXXXX" /></div>
//                   <div className="ptl-input-group"><label>Email Address *</label><input type="email" name="email" onChange={handleInputChange} required placeholder="name@example.com" /></div>
//                   <div className="ptl-input-group"><label>City</label><input type="text" name="city" onChange={handleInputChange} placeholder="Your city" /></div>
//                 </div>
//                 <div className="ptl-input-group"><label>Enquiry Type *</label><select name="topic" onChange={handleInputChange} required><option value="">--- Please Select ---</option></select></div>
//                 <div className="ptl-input-group"><label>Message *</label><textarea name="message" rows="4" onChange={handleInputChange} required placeholder="Tell us about your requirement..."></textarea></div>
                
//                 <div className="ptl-checkbox-container">
//                   <input type="checkbox" name="privacy" id="privacy" onChange={handleInputChange} required />
//                   <label htmlFor="privacy">I agree to the Privacy Policy and Terms & Conditions</label>
//                 </div>

//                 <div className="ptl-btn-wrapper">
//                   <button type="submit" className="ptl-submit-btn"><SendHorizonal size={18}/> Get in Touch</button>
//                 </div>
//               </form>
//             )}
//           </div>

//           {/* RIGHT INFO CARDS (Retaining original design) */}
//           <div className="ptl-contact-right">
//             {[ {icon: MapPin, t: "Visit Us", d: "No.155, First Floor, LIG Colony, KK Nagar, Madurai - 625020"},
//                {icon: Phone, t: "Call Us", d: "+91 8838508804\n+91 0452 439 6547"},
//                {icon: Mail, t: "Email Us", d: "sales@petalautomations.com\nsupport@petalautomations.com"},
//                {icon: MessageCircle, t: "Chat Us", d: "WhatsApp Support\nBook a Meeting"} ].map((item, i) => (
//               <div key={i} className="ptl-info-card">
//                 <div className="ptl-info-icon"><item.icon size={20}/></div>
//                 <div><h4>{item.t}</h4><p style={{whiteSpace: 'pre-line'}}>{item.d}</p></div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="ptl-map-section mt-10">
//           <iframe src="https://maps.google.com/maps?q=Petal%20Automations&output=embed" width="100%" height="100%" style={{border:0}} loading="lazy"></iframe>
//         </div>
//       </div>  
//     </section>
//   );
// }