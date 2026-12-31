
import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenu = () => setIsOpen(false);

  const links = [
    { name: "Home", path: "/", end: true },
    { name: "Apply", path: "/apply" },
    { name: "About", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "Requirements", path: "/requirements" },
  ];

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <nav className="navbar">
        <NavLink to="/" className="logo-container" onClick={closeMenu}>
          <div className="logo-frame">
            <img
              src="/pictures/IMG-20260814-WA0010.jpg"
              alt="White Star College crest"
              className="logo"
            />
          </div>

          <div className="brand-text">
            <span className="college-name">
              White Star College
            </span>
            <span className="brand-location">
              NYANGA, ZIMBABWE
            </span>
          </div>
        </NavLink>

        <button
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul
          id="main-navigation"
          className={`nav-links ${isOpen ? "open" : ""}`}
        >
          {links.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? "nav-item active" : "nav-item"
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}

          <li className="mobile-admission">
            <NavLink to="/apply" onClick={closeMenu}>
              Begin Admission <span>↗</span>
            </NavLink>
          </li>
        </ul>

        <NavLink to="/apply" className="nav-cta">
          Apply Now <span>↗</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;