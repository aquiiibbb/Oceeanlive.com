import './home.css';
import './home-pro.css';
import SeoHead from "../components/SeoHead";
import { NavLink } from 'react-router-dom';
import React, { useState, useEffect, useCallback, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import image16 from "../assest/image/hmm.jpg";
import image17 from "../assest/image/area.jpg";
import image20 from "../assest/image/pic4.jpg";
import image21 from "../assest/image/upar.jpg";
import image22 from "../assest/image/bich.webp";
import image23 from "../assest/image/dr.jpg";
import image26 from "../assest/image/oc1.jpeg";
import image27 from "../assest/image/oc2.jpeg";
import support from "../assest/image/support.jpeg";
import comfort from "../assest/image/comfort.webp";
import local from "../assest/image/local.webp";
import powerfu from "../assest/image/Powerfu.webp";
import lobby from "../assest/image/lobby.webp";

const BOOKING_URL = "https://bookingengine.stayflexi.com/?hotel_id=34243";

/* ---------- tiny inline icons ---------- */
const ico = {
  viewBox: '0 0 24 24', width: 26, height: 26, fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
};
const Icon = ({ name }) => {
  switch (name) {
    case 'bed': return (<svg {...ico}><path d="M3 18V6" /><path d="M3 14h18v4" /><path d="M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5" /><circle cx="7" cy="11" r="1.6" /></svg>);
    case 'wave': return (<svg {...ico}><path d="M2 9c2.5-2.5 4.5-2.5 7 0s4.5 2.5 7 0 4.5-2.5 6 0" /><path d="M2 14c2.5-2.5 4.5-2.5 7 0s4.5 2.5 7 0 4.5-2.5 6 0" /><path d="M2 19c2.5-2.5 4.5-2.5 7 0s4.5 2.5 7 0 4.5-2.5 6 0" /></svg>);
    case 'pool': return (<svg {...ico}><path d="M8 4v10" /><path d="M16 4v10" /><path d="M8 8h8" /><path d="M8 12h8" /><path d="M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0" /></svg>);
    case 'car': return (<svg {...ico}><path d="M5 16V10l2-4h10l2 4v6" /><path d="M3 16h18v3H3z" /><circle cx="7.5" cy="13" r=".8" /><circle cx="16.5" cy="13" r=".8" /></svg>);
    case 'clock': return (<svg {...ico}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
    case 'cup': return (<svg {...ico}><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z" /><path d="M17 10h2a2 2 0 0 1 0 4h-2" /><path d="M8 3v3M12 3v3" /></svg>);
    case 'shield': return (<svg {...ico}><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z" /><path d="M9.5 12l2 2 3.5-4" /></svg>);
    case 'paw': return (<svg {...ico}><circle cx="6" cy="10" r="1.8" /><circle cx="10" cy="6" r="1.8" /><circle cx="14" cy="6" r="1.8" /><circle cx="18" cy="10" r="1.8" /><path d="M8 17c0-3 2-5 4-5s4 2 4 5c0 2-2 2.5-4 2.5S8 19 8 17z" /></svg>);
    case 'wifi': return (<svg {...ico}><path d="M2 9a15 15 0 0 1 20 0" /><path d="M5 12.5a10.5 10.5 0 0 1 14 0" /><path d="M8.5 16a5.5 5.5 0 0 1 7 0" /><circle cx="12" cy="19" r=".8" /></svg>);
    case 'phone': return (<svg {...ico}><path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 6.9 6.9l1.3-2 4 1.6V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>);
    case 'info': return (<svg {...ico}><circle cx="12" cy="12" r="9.5" /><path d="M12 11v6" /><circle cx="12" cy="7.6" r=".6" /></svg>);
    case 'arrow': return (<svg {...ico} width="18" height="18"><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></svg>);
    case 'check': return (<svg {...ico} width="18" height="18"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
    default: return null;
  }
};

/* ---------- Before You Book (ek line) + highlight chips ---------- */
const bookInfo = [
  { icon: 'clock',  title: 'Check In / Out', split: [['Check-in', '04:00 PM'], ['Check-out', '11:00 AM']] },
  { icon: 'cup',    title: 'Breakfast', value: '07:00 - 09:30 AM', note: 'Continental, served daily' },
  { icon: 'pool',   title: 'Pool & Hot Tub', value: '08:00 AM - 10:00 PM', note: 'Heated indoor pool' },
  { icon: 'shield', title: 'Refundable Deposit', value: '$100', note: 'Back within 7 days if no damages' },
  { icon: 'paw',    title: 'Pet Fee', value: '$30 / night', note: 'Per pet - pets are welcome' },
];

const chips = [
  { icon: 'bed',  text: '62 Rooms - ocean-view, suites & spa-jacuzzi' },
  { icon: 'wave', text: '2-Min Beach Walk' },
  { icon: 'car',  text: 'Free Parking & WiFi' },
];

const aboutPoints = [
  'AC / heater, TV, mini-fridge, microwave & coffee maker in every room',
  'Free parking, Wi-Fi, daily breakfast and guest laundry',
  'Heated pool with hot tub and on-site mini golf',
  'Pet-friendly stays for the whole family',
];

const promises = [
  { img: support, title: '24/7 Support & Friendly Service', alt: 'Ocean Paradise Hotel front desk team ready to help guests 24/7', size: 'big' },
  { img: comfort, title: 'Comfort You Can Feel', alt: "Ocean Paradise Hotel cozy comfort with crisp linens for a restful night's sleep", size: 'big' },
  { img: local, title: 'Local Experience & Cuisine', alt: 'Ocean Paradise Hotel local Pacific Northwest cuisine and dining experience featuring fresh regional ingredients', size: 'small' },
  { img: powerfu, title: 'Powerful Refreshing Showers', alt: 'Ocean Paradise Hotel powerful refreshing showers with modern fixtures and hot water for guest comfort', size: 'small' },
  { img: lobby, title: 'Elegant Lobby Experience', alt: 'Ocean Paradise Hotel elegant lobby experience with welcoming atmosphere and modern interior design', size: 'small' },
];

const explore = [
  { to: '/rooms', img: image23, title: 'Rooms & Suites', text: 'Find the room that fits your stay.' },
  { to: '/amenities', img: image20, title: 'Amenities', text: 'Pool, hot tub, mini golf and more.' },
  { to: '/photo', img: image26, title: 'Photo Gallery', text: 'Take a look around the resort.' },
];

const heroSlides = [
  { img: image23, alt: 'Ocean Paradise Hotel courtyard with garden and guest rooms' },
  { img: image16, alt: 'Ocean Paradise Hotel main entrance in Ocean Shores WA' },
  { img: image21, alt: 'Aerial view of Ocean Paradise Hotel & Resort' },
  { img: image22, alt: 'Family walking on the beach near Ocean Paradise Hotel' },
  { img: image20, alt: 'Indoor heated pool at Ocean Paradise Hotel' },
  { img: image27, alt: 'Ocean Shores beach at sunset' },
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [checkInDate, setCheckInDate] = useState(() => new Date());
  const [checkOutDate, setCheckOutDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d;
  });

  const bkRef = useRef(null);

  const next = useCallback(() => setCurrent((c) => (c + 1) % heroSlides.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + heroSlides.length) % heroSlides.length), []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    heroSlides.forEach(({ img }) => { const i = new Image(); i.src = img; });
  }, []);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next, current]);

  // Before You Book strip: mobile/tablet par auto scroll (touch/hover par ruk jata hai)
  useEffect(() => {
    const el = bkRef.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.style.scrollSnapType = 'none';
    let raf;
    let pos = el.scrollLeft;
    let dir = 1;
    let paused = false;
    let visible = true;
    let resumeTimer;

    const step = () => {
      const max = el.scrollWidth - el.clientWidth;
      if (max > 4 && !paused && visible) {
        pos += 0.5 * dir;
        if (pos >= max) { pos = max; dir = -1; }
        else if (pos <= 0) { pos = 0; dir = 1; }
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(step);
    };

    const pause = () => { paused = true; clearTimeout(resumeTimer); };
    const resume = () => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => { pos = el.scrollLeft; paused = false; }, 2500);
    };

    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0.1 })
      : null;
    if (io) io.observe(el);

    el.addEventListener('touchstart', pause, { passive: true });
    el.addEventListener('touchend', resume, { passive: true });
    el.addEventListener('touchcancel', resume, { passive: true });
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', resume);
    el.addEventListener('wheel', () => { pause(); resume(); }, { passive: true });

    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resumeTimer);
      if (io) io.disconnect();
      el.removeEventListener('touchstart', pause);
      el.removeEventListener('touchend', resume);
      el.removeEventListener('touchcancel', resume);
      el.removeEventListener('mouseenter', pause);
      el.removeEventListener('mouseleave', resume);
    };
  }, []);

  // Tawk.to chat widget
  useEffect(() => {
    if (document.getElementById('tawk-script-tag')) return;
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();
    window.Tawk_API.customStyle = {
      visibility: {
        desktop: { position: 'bl', xOffset: 20, yOffset: 20 },
        mobile: { position: 'bl', xOffset: 12, yOffset: 12 },
      },
    };
    const s1 = document.createElement('script');
    s1.id = 'tawk-script-tag';
    s1.async = true;
    s1.src = 'https://embed.tawk.to/6a89ceb6367808343f7e0fba/1k0l4uv3g';
    s1.charset = 'UTF-8';
    s1.setAttribute('crossorigin', '*');
    const s0 = document.getElementsByTagName('script')[0];
    if (s0 && s0.parentNode) s0.parentNode.insertBefore(s1, s0);
    else document.head.appendChild(s1);
  }, []);

  return (
    <div className="hp-home">
      <SeoHead
        title="Cheap Hotel in Ocean Shores WA | Ocean Paradise Beachfront Hotel"
        description="Ocean Paradise Hotel & Resort is an affordable beachfront hotel in Ocean Shores WA near beach access offering oceanfront rooms, free WiFi, indoor pool, free parking, mini golf, pet-friendly stays, and family-friendly accommodations on the Washington coast."
        canonical="/"
        keywords={["hotels in ocean shores wa", "hotels in ocean shores washington", "hotels ocean shores washington state", "motels in ocean shores washington", "lodging in ocean shores washington", "lodging in ocean shores wa", "oceanfront hotels in ocean shores washington", "oceanfront hotels in ocean shores wa", "beachfront hotels ocean shores wa", "beachfront hotels in ocean shores", "hotels on the beach in ocean shores wa", "ocean shores hotels with ocean view", "cheap hotels in ocean shores washington", "cheap hotels in ocean shores wa", "ocean shores hotels cheap", "ocean shores beach", "downtown ocean shores"]}
      />

      {/* ================= HERO ================= */}
      <section className="hp-hero" aria-label="Ocean Paradise Hotel & Resort">
        <div className="hp-hero-slides">
          {heroSlides.map((s, i) => (
            <img
              key={i}
              src={s.img}
              alt={s.alt}
              className={`hp-hero-img ${i === current ? 'is-active' : ''}`}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          ))}
        </div>
        <div className="hp-hero-shade" />

        {/* hero text removed - h1 kept hidden for SEO */}
        <h1 className="sr-only">Ocean Paradise Hotel &amp; Resort - Your Peaceful Escape on the Washington Coast, Ocean Shores WA</h1>

        <div className="hp-hero-controls">
          <button type="button" onClick={prev} aria-label="Previous photo" className="hp-arrow">
            <span style={{ transform: 'rotate(180deg)', display: 'inline-flex' }}><Icon name="arrow" /></span>
          </button>
          <div className="hp-dots">
            {heroSlides.map((_, i) => (
              <button key={i} type="button" aria-label={`Show photo ${i + 1}`} className={`hp-dot ${i === current ? 'is-active' : ''}`} onClick={() => setCurrent(i)} />
            ))}
          </div>
          <button type="button" onClick={next} aria-label="Next photo" className="hp-arrow"><Icon name="arrow" /></button>
        </div>
      </section>

      {/* ================= BOOKING BAR ================= */}
      <div className="hp-booking-wrap">
        <div className="hp-booking">
          <div className="hp-field">
            <label>Check In</label>
            <DatePicker
              selected={checkInDate}
              onChange={(date) => {
                setCheckInDate(date);
                if (checkOutDate && date >= checkOutDate) {
                  const n = new Date(date); n.setDate(n.getDate() + 1); setCheckOutDate(n);
                }
              }}
              dateFormat="yyyy-MM-dd"
              className="hp-date-input"
              minDate={new Date()}
              placeholderText="Select check-in date"
              withPortal={isMobile}
            />
          </div>
          <div className="hp-field">
            <label>Check Out</label>
            <DatePicker
              selected={checkOutDate}
              onChange={(date) => setCheckOutDate(date)}
              dateFormat="yyyy-MM-dd"
              className="hp-date-input"
              minDate={checkInDate || new Date()}
              placeholderText="Select check-out date"
              withPortal={isMobile}
            />
          </div>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="hp-btn hp-btn-primary hp-booking-btn">Check Availability</a>
        </div>
      </div>

      {/* ================= BEFORE YOU BOOK (single line) ================= */}
      <section className="hp-info" aria-label="Before you book - quick information">
        <div className="hp-info-wrap">
          <div className="hp-bk-row" role="list" ref={bkRef}>
            <div className="hp-bk-lead" role="listitem">
              <span className="hp-bk-lead-ico"><Icon name="info" /></span>
              <div>
                <h2>Before You Book</h2>
                <p>Quick information to help you plan your stay</p>
              </div>
            </div>

            {bookInfo.map((g) => (
              <article className="hp-bk-card" role="listitem" key={g.title}>
                <span className="hp-bk-ico"><Icon name={g.icon} /></span>
                <div className="hp-bk-text">
                  <h3>{g.title}</h3>
                  {g.split ? (
                    <div className="hp-bk-split">
                      {g.split.map(([label, time]) => (
                        <div key={label}><small>{label}</small><b>{time}</b></div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <p className="hp-bk-value">{g.value}</p>
                      <p className="hp-bk-note">{g.note}</p>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="hp-info-hint" aria-hidden="true">Swipe to see more &rarr;</p>

          <ul className="hp-chips">
            {chips.map((c) => (
              <li key={c.text}><Icon name={c.icon} />{c.text}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="hp-section">
        <div className="hp-wrap hp-about">
          <div className="hp-about-media">
            <img className="hp-about-main" src={image16} alt="Ocean Paradise Hotel entrance and lobby building in Ocean Shores WA" />
            <img className="hp-about-sub" src={image22} alt="Ocean Paradise Hotel guests enjoying the beach in Ocean Shores" />
          </div>
          <div className="hp-about-copy">
            <span className="hp-badge">About Us</span>
            <h2 className="hp-title hp-title-left">Ocean Paradise Hotel &amp; Resort</h2>
            <p>
              Ocean Paradise Hotel &amp; Resort is where comfort, value, and the beauty of Ocean Shores come together. Situated at 773 Ocean Shores Blvd NW, our property gives guests easy access to the beach - just a short two-minute walk away - while offering a peaceful place to relax after a day of exploring.
            </p>
            <p>
              With 62 rooms ranging from standard accommodations to ocean-view rooms, suites, and spa-jacuzzi options, we're able to welcome all types of travelers. Every guest room includes practical essentials, ensuring a convenient and pleasant stay.
            </p>
            <ul className="hp-checks">
              {aboutPoints.map((p) => (
                <li key={p}><span><Icon name="check" /></span>{p}</li>
              ))}
            </ul>
            <NavLink to="/contact" className="hp-link">Plan your visit <Icon name="arrow" /></NavLink>
          </div>
        </div>
      </section>

      {/* ================= EXPLORE ================= */}
      <section className="hp-section hp-soft">
        <div className="hp-wrap">
          <header className="hp-head">
            <span className="hp-badge">Explore</span>
            <h2 className="hp-title">Everything You Need for a Great Stay</h2>
          </header>
          <div className="hp-explore-grid">
            {explore.map((e) => (
              <NavLink to={e.to} className="hp-explore" key={e.to}>
                <img src={e.img} alt={e.title} loading="lazy" />
                <div className="hp-explore-body">
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  <span className="hp-link">Explore <Icon name="arrow" /></span>
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROMISES ================= */}
      <section className="hp-section">
        <div className="hp-wrap">
          <header className="hp-head">
            <span className="hp-badge">Discover the Difference</span>
            <h2 className="hp-title">Ocean Paradise Promises</h2>
          </header>
          <div className="hp-collage">
            {promises.map((p) => (
              <figure className={`hp-collage-item ${p.size}`} key={p.title}>
                <img src={p.img} alt={p.alt} loading="lazy" />
                <figcaption>{p.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}