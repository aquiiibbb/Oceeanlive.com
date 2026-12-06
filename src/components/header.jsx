import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import image12 from "../assest/image/s4logo.png";
import './header.css';


/* ── Inline SVG icons (mobile menu) ── */
const iconProps = {
  viewBox: '0 0 24 24',
  width: 20,
  height: 20,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

const HomeIcon = () => (
  <svg {...iconProps}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
  </svg>
);

const BedIcon = () => (
  <svg {...iconProps}>
    <path d="M3 18V6" />
    <path d="M3 14h18v4" />
    <path d="M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5" />
    <circle cx="7" cy="11" r="1.6" />
  </svg>
);

const AmenitiesIcon = () => (
  <svg {...iconProps}>
    <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z" />
    <path d="M18.5 15.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8.8-1.9Z" />
  </svg>
);

const CameraIcon = () => (
  <svg {...iconProps}>
    <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
    <circle cx="12" cy="13.5" r="3.5" />
  </svg>
);

const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 6.9 6.9l1.3-2 4 1.6V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);

const mobileLinks = [
  { to: '/', label: 'Home', Icon: HomeIcon },
  { to: '/rooms', label: 'Rooms', Icon: BedIcon },
  { to: '/amenities', label: 'Amenities', Icon: AmenitiesIcon },
  { to: '/photo', label: 'Photo', Icon: CameraIcon },
  { to: '/contact', label: 'Contact', Icon: PhoneIcon },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* ── SEO: Dynamic Canonical Tag ── */}
     

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        {/* Top Info Bar */}
        <div className="topbar">
          <div className="topbar-inner">
            <span className="topbar-item">
              <i className="topbar-ico">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
              </i>
              <span>773 Ocean Shores Blvd NW, Ocean Shores, WA 98569, USA</span>
            </span>
            <a className="topbar-item" href="tel:+13602890664">
              <i className="topbar-ico">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" /></svg>
              </i>
              <span>+1 360-289-0664</span>
            </a>
          </div>
          <p className="sr-only">Ocean Paradise Hotel &amp; Resort is an affordable beachfront hotel in Ocean Shores WA offering ocean view rooms, beach access, indoor pool, free WiFi, free parking, and family-friendly accommodations near the Pacific Ocean.</p>
        </div>

        {/* Main Header */}
        <div className="main-header">
          <div className="header-container">
            {/* Logo */}
            <div className="logo">
              <img src={image12} alt="Ocean Paradise Hotel & Resort in Ocean Shores WA" className="logo-img" />
            </div>

            {/* Desktop Navigation */}
            <nav className="desktop-nav">
              <ul className="nav-menu">
                <li className="nav-item">
                  <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/rooms" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Rooms
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/amenities" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Amenities
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/photo" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Photo
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    Contact
                  </NavLink>
                </li>
              </ul>
            </nav>

            {/* Right Side Items */}
            <div className="header-right">
              <a
                href="https://bookingengine.stayflexi.com/?hotel_id=34243"
                target="_blank"
                rel="noopener noreferrer"
                className="book-now-btn"
              >
                BOOK NOW
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className={`mobile-menu-toggle ${isMenuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              type="button"
            >
              <svg
                className="menu-svg"
                viewBox="0 0 24 24"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
              >
                <line className="menu-bar menu-bar-top" x1="4" y1="7" x2="20" y2="7" />
                <line className="menu-bar menu-bar-mid" x1="4" y1="12" x2="14" y2="12" />
                <line className="menu-bar menu-bar-bot" x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className={`mobile-nav ${isMenuOpen ? 'mobile-nav-open' : ''}`}>
            <ul className="mobile-nav-menu">
              {mobileLinks.map(({ to, label, Icon }) => (
                <li className="mobile-nav-item" key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    <span className="nav-icon"><Icon /></span>
                    <span>{label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
            <a
              href="https://bookingengine.stayflexi.com/?hotel_id=34243"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-book-btn"
              onClick={closeMenu}
            >
              BOOK NOW
            </a>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
