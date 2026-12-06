import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaLocationDot, FaPhone, FaEnvelope } from 'react-icons/fa6';
import logoImg from '../assest/image/s4logo.png';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Brand */}
        <div className="footer-section footer-brand">
          <div className="footer-logo">
            <img
              src={logoImg}
              alt="Ocean Paradise Hotel & Resort logo"
              className="footer-logo-img"
              width="64"
              height="64"
            />
            <div className="footer-logo-text">
              <span className="footer-logo-name">Ocean Paradise</span>
              <span className="footer-logo-sub">Hotel &amp; Resort</span>
            </div>
          </div>

          <p className="footer-tagline">
            Comfortable rooms, warm service and the Pacific coast right outside your door.
          </p>
          <div className="social-icons">
            <a href="#" className="social-icon" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" className="social-icon" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" className="social-icon" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" className="social-icon" aria-label="YouTube"><FaYoutube /></a>
          </div>
        </div>

        {/* Quick links */}
        <div className="footer-section">
          <button
            className="quick-links-toggle d-lg-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#quickLinksMenu"
            aria-expanded="false"
            aria-controls="quickLinksMenu"
          >
            Quick Links
            <span className="arrow">+</span>
          </button>
          <h3 className="d-none d-lg-block">Quick Links</h3>

          <div className="collapse d-lg-block" id="quickLinksMenu">
            <ul className="footer-links">
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/rooms">Rooms</NavLink></li>
              <li><NavLink to="/about">About Us</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
              <li className="terms-policy-item">
                <NavLink to="/terms" className="terms-policy-link">
                  Terms &amp; Policy
                </NavLink>

                <div className="policy-tooltip" role="tooltip">
                  <div className="policy-content">
                    <h4>Hotel Policies</h4>
                    <ul>
                      <li>
                        <strong>Check-in</strong>
                        From 16:00. Guests must show a photo ID and credit card at check-in.
                        Please tell the property in advance what time you'll arrive.
                      </li>
                      <li>
                        <strong>Check-out</strong>
                        Until 11:00
                      </li>
                      <li>
                        <strong>Cancellation / Prepayment</strong>
                        Policies vary by accommodation type. Please check the conditions for each option when making your selection.
                      </li>
                      <li>
                        <strong>Refundable damage deposit</strong>
                        A deposit of US$150 (about ₹13,596) is collected by credit card on arrival and refunded in full on check-out, subject to a property inspection.
                      </li>
                      <li>
                        <strong>Children</strong>
                        Children of any age are welcome. Add the number of children and their ages to your search to see correct prices and occupancy.
                      </li>
                      <li>
                        <strong>Cot and extra bed</strong>
                        Ages 0 – 2 years
                      </li>
                      <li>
                        <strong>Age restriction</strong>
                        The minimum age for check-in is 18.
                      </li>
                      <li>
                        <strong>Pets</strong>
                        Pets are allowed. Charges may apply.
                      </li>
                      <li>
                        <strong>Groups</strong>
                        When booking more than 5 rooms, different policies and additional supplements may apply.
                      </li>
                    </ul>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Info</h3>
          <ul className="contact-details">
            <li className="contact-detail-item">
              <FaLocationDot />
              <span>
                <a
                  href="https://maps.google.com/?q=773+Ocean+Shores+Blvd+NW,+Ocean+Shores,+WA+98569,+United+States"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  773 Ocean Shores Blvd NW, Ocean Shores, WA 98569, United States
                </a>
              </span>
            </li>
            <li className="contact-detail-item">
              <FaPhone />
              <span>
                <a href="tel:+13602890664">+1 360-289-0664</a>
                <br />
                <a href="tel:+13602892040">+1 360-289-2040</a>
              </span>
            </li>
            <li className="contact-detail-item">
              <FaEnvelope />
              <span>
                <a href="mailto:Oceanshoresview@gmail.com">Oceanshoresview@gmail.com</a>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Ocean Paradise Hotel &amp; Resort. All rights reserved.</p>
      </div>
    </footer>
  );
}