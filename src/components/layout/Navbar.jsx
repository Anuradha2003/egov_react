import { useState, useEffect, useRef } from "react";
// import "./Navbar.css";

const NAV_ITEMS = [
  {
    label: "About Us",
    links: [
      "Who We Are",
      "Our Impact",
      "Our Approach",
      "Our People",
      "Awards & Recognition",
      "Work with us",
      "Contact Us",
    ],
  },
  {
    label: "Areas of Work",
    links: [
      "Education",
      "Healthcare",
      "Environment",
      "Rural Development",
      "Women Empowerment",
    ],
  },
  {
    label: "Products & Solutions",
    links: [
      "Analytics Platform",
      "Cloud Solutions",
      "AI Tools",
      "Enterprise Systems",
    ],
  },
  {
    label: "Our Platform",
    links: ["Overview", "Features", "Security", "Integrations"],
  },
  {
    label: "Ecosystem",
    links: ["Partners", "Developers", "Community", "Startups"],
  },
  {
    label: "Resources",
    links: ["Blog", "Case Studies", "Documentation", "Help Center"],
  },
];

function DropdownItem({ item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);


  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <li
      className="nav-dropdown"
      ref={ref}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <a className="nav-link-item" href="#">
        {item.label}
        <svg
          className={`chevron ${open ? "chevron-open" : ""}`}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M2 4l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>

      {open && (
        <div className="dropdown-panel">
          {item.links.map((link) => (
            <a key={link} href="#" className="dropdown-link">
              {link}
            </a>
          ))}
        </div>
      )}
    </li>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
  
      {/* Main Navbar */}
      <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-inner">
          {/* Logo */}
          <a href="#" className="navbar-logo">
            <svg
              width="160"
              height="32"
              viewBox="0 0 140 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="62" height="32" rx="6" fill="#F26522" />
              <text
                x="5"
                y="23"
                fontFamily="DM Sans"
                fontWeight="800"
                fontSize="18"
                fill="#fff"
              >
                eGOV
              </text>
              <text
                x="70"
                y="24"
                fontFamily="DM Sans"
                fontWeight="700"
                fontSize="16"
                fill="#0A2240"
              >
                Foundation
              </text>
            </svg>
          </a>

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            <span className={`ham-line ${mobileOpen ? "ham-open-1" : ""}`} />
            <span className={`ham-line ${mobileOpen ? "ham-open-2" : ""}`} />
            <span className={`ham-line ${mobileOpen ? "ham-open-3" : ""}`} />
          </button>

          {/* Desktop Nav */}
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <DropdownItem key={item.label} item={item} />
            ))}
            <li>
              <a href="#" className="cta-btn">
                Get in Touch
              </a>
            </li>
          </ul>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="mobile-menu">
            {NAV_ITEMS.map((item) => (
              <MobileDropdown key={item.label} item={item} />
            ))}
            <a href="#" className="cta-btn mobile-cta">
              Get in Touch
            </a>
          </div>
        )}
      </nav>
    </>
  );
}

function MobileDropdown({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile-nav-item">
      <button
        className="mobile-nav-trigger"
        onClick={() => setOpen((p) => !p)}
      >
        {item.label}
        <svg
          className={`chevron ${open ? "chevron-open" : ""}`}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path
            d="M2 4l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div className="mobile-dropdown-links">
          {item.links.map((link) => (
            <a key={link} href="#" className="mobile-dropdown-link">
              {link}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}