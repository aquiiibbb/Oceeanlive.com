import React, { useState } from "react";
import axios from "axios";
import "./amenities.css";
import "./contact.css";
import heroImg from "../assest/image/hmm.jpg";
import SeoHead from "../components/SeoHead";
import { NavLink } from 'react-router-dom';
import lobbyImg from "../assest/image/lobby.webp";
import { FaLocationDot, FaPhone, FaEnvelope, FaChevronDown, FaDiamondTurnRight } from 'react-icons/fa6';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    checkIn: "",
    checkOut: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqData = [
    {
      question: "What kind of breakfast is served at Ocean Paradise Hotel & Resort?",
      answer: "Guests staying at Ocean Paradise Hotel & Resort can enjoy a highly-rated breakfast during their stay (guest review score: 6). Breakfast option(s) include: Continental"
    },
    {
      question: "What type of room can I book at Ocean Paradise Hotel & Resort?",
      answer: "Room options at Ocean Paradise Hotel & Resort include: Double, Twin, Single, Suite"
    },
    {
      question: "What are the check-in and check-out times at Ocean Paradise Hotel & Resort?",
      answer: "Check-in at Ocean Paradise Hotel & Resort is from 16:00, and check-out is until 11:00."
    },
    {
      question: "How far conventional centre?",
      answer: "Walking Distance."
    },
    {
      question: "How much does it cost to stay at Ocean Paradise Hotel & Resort?",
      answer: "The prices at Ocean Paradise Hotel & Resort may vary depending on your stay (e.g. dates you select, hotel's policy etc.). See the prices by entering your dates."
    },
    {
      question: "How far is Ocean Paradise Hotel & Resort from the centre of Ocean Shores?",
      answer: "Ocean Paradise Hotel & Resort is 4.1 km from the centre of Ocean Shores."
    },
    {
      question: "How close to the beach is Ocean Paradise Hotel & Resort?",
      answer: "The nearest beach is just 400 m from Ocean Paradise Hotel & Resort."
    }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/contact", {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        message: formData.message
      });
      setStatus("Message Sent Successfully! We'll get back to you soon.");
      setFormData({ name: "", email: "", phone: "", subject: "", checkIn: "", checkOut: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatus("Error sending message. Please try again.");
    }
  };
  return (
    <div className="contact-main-wrapper">
    <SeoHead
      title="Contact Ocean Paradise Hotel in Ocean Shores WA"
      description="Contact Ocean Paradise Hotel & Resort in Ocean Shores WA for hotel bookings, directions, room reservations, guest support, and beachfront accommodations near Ocean Shores beach."
      canonical="/contact"
      keywords={["hotels in ocean shores wa", "hotels in ocean shores washington", "hotels ocean shores washington state", "motels in ocean shores washington", "lodging in ocean shores washington", "lodging in ocean shores wa", "ocean shores beach", "downtown ocean shores", "olympic national park"]}
    />
    {/* Hero Section - same as Amenities */}
    <div className="ocean-hero-banner">
    <img src={heroImg} alt="Ocean Paradise Hotel & Resort entrance — Ocean Shores WA" className="ocean-hero-img" />
    <div className="ocean-hero-content-overlay">
    <h1>Contact Us</h1>
    <p>Ocean Paradise Hotel in Ocean Shores WA — we're here for you 24/7</p>
    </div>
    </div>

    {/* Quick contact cards */}
    <section className="ct-quick">
    <div className="ct-wrap">
    <div className="ct-quick-grid">
    <a className="ct-quick-card" href="tel:+13602890664">
    <span className="ct-ico"><FaPhone /></span>
    <div><h3>Call Us</h3><p>+1 360-289-0664<br />+1 360-289-2040</p></div>
    </a>
    <a className="ct-quick-card" href="mailto:Oceanshoresview@gmail.com">
    <span className="ct-ico"><FaEnvelope /></span>
    <div><h3>Email Us</h3><p>Oceanshoresview@gmail.com</p></div>
    </a>
    <a className="ct-quick-card" href="https://maps.app.goo.gl/UEmtAnmPCw5yX7QJ7" target="_blank" rel="noopener noreferrer">
    <span className="ct-ico"><FaLocationDot /></span>
    <div><h3>Visit Us</h3><p>773 Ocean Shores Blvd NW,<br />Ocean Shores, WA 98569</p></div>
    </a>
    </div>
    </div>
    </section>

    {/* Form + hotel image */}
    <section className="ct-main" id="contact-form-anchor">
    <div className="ct-wrap">
    <div className="ct-split">
    <aside className="ct-side">
    <img src={lobbyImg} alt="Ocean Paradise Hotel lobby — Ocean Shores WA" loading="lazy" />
    <div className="ct-side-shade" />
    <div className="ct-side-body">
    <span className="ct-badge ct-badge-light">Get In Touch</span>
    <h2>We&apos;re Always Here For You</h2>
    <p>Questions, special requests or a reservation? Our team is available 24/7 and happy to help.</p>
    </div>
    </aside>

    <div className="ct-form-card">
    <h2 className="ct-form-title">Send Us a Message</h2>
    <p className="ct-form-sub">Fill in the form and we&apos;ll get back to you shortly.</p>
    <form onSubmit={handleSubmit} className="ct-form">
    <div className="ct-row">
    <div className="ct-field">
    <label>Name<span>*</span></label>
    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
    </div>
    <div className="ct-field">
    <label>Email<span>*</span></label>
    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@email.com" required />
    </div>
    </div>

    <div className="ct-field">
    <label>Phone Number<span>*</span></label>
    <div className="ct-phone">
    <select aria-label="Country code" defaultValue="+1">
    <option value="+1">United States (+1)</option>
    <option value="+91">India (+91)</option>
    <option value="+44">United Kingdom (+44)</option>
    <option value="+61">Australia (+61)</option>
    <option value="+33">France (+33)</option>
    <option value="+49">Germany (+49)</option>
    <option value="+81">Japan (+81)</option>
    <option value="+86">China (+86)</option>
    <option value="+7">Russia (+7)</option>
    <option value="+55">Brazil (+55)</option>
    </select>
    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Your number" required />
    </div>
    </div>

    <div className="ct-field">
    <label>Subject<span>*</span></label>
    <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="How can we help?" required />
    </div>
    <div className="ct-field">
    <label>Message<span>*</span></label>
    <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Write your message or query" rows="5" required />
    </div>
    <button type="submit" className="ct-submit">Send Message</button>

    {status && (
      <div className={`ct-status ${status.includes('Error') ? 'is-error' : 'is-ok'}`}>{status}</div>
    )}
    </form>
    </div>
    </div>
    </div>
    </section>

    {/* FAQ Section */}
    <section className="contact-faq-section">
    <div className="contact-container">
    <div className="contact-section-header">
    <span className="contact-section-badge">FAQ</span>
    <h2 className="contact-section-title">Frequently Asked Questions</h2>
    <p className="contact-section-subtitle">
    Quick answers to common questions about our hotel and services
    </p>
    </div>

    <div className="contact-faq-container">
    {faqData.map((faq, index) => (
      <div key={index} className="contact-faq-item">
      <div className="contact-faq-question" onClick={() => toggleFAQ(index)}>
      <h3>{faq.question}</h3>
      <span className={`contact-faq-icon ${openFAQ === index ? 'contact-faq-open' : ''}`}>
      <FaChevronDown />
      </span>
      </div>
      <div className={`contact-faq-answer ${openFAQ === index ? 'contact-faq-open' : ''}`}>
      <p>{faq.answer}</p>
      </div>
      </div>
    ))}
    </div>
    </div>
    </section>

    {/* Map Section */}
    <section className="contact-map-section">
    <div className="contact-container">
    <div className="contact-section-header">
    <span className="contact-section-badge">Location</span>
    <h2 className="contact-section-title">Find Us Here</h2>
    <p className="contact-section-subtitle">
    Company Address: 773 Ocean Shores Blvd NW, Ocean Shores
    </p>
    </div>

    <div className="contact-map-wrapper">
    <iframe
    title="Ocean Paradise Hotel location map — 773 Ocean Shores Blvd NW, Ocean Shores WA 98569"
    src="https://maps.google.com/maps?q=773+OCEAN+SHORES+BLVD+NW,+OCEAN+SHORES,+WA+98569&hl=en&z=16&output=embed"
    width="100%"
    height="450"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
    </div>

    <div className="contact-location-details">
    <div className="contact-detail-item">
    <FaLocationDot />
    <span><strong>Address: </strong>773 Ocean Shores Blvd NW, Ocean Shores, WA 98569, United States</span>
    </div>
    <div className="contact-detail-item">
    <FaPhone />
    <span><strong>Phone:</strong> +1 360-289-0664, +1 360-289-2040</span>
    </div>
    <div className="contact-detail-item">
    <FaEnvelope />
    <span><strong>Email: </strong>Oceanshoresview@gmail.com</span>
    </div>
    <a
    href="https://maps.app.goo.gl/UEmtAnmPCw5yX7QJ7"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-directions-btn"
    >
    <FaDiamondTurnRight />
    Get Directions
    </a>
    </div>
    </div>
    </section>
    </div>
  );
}
