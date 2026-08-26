import React, { useState, useEffect } from "react";
import "./Logo.css";

function Logo() {
  const [showContact, setShowContact] = useState(false);
  const [visible, setVisible] = useState(false);

  // Show logo when user scrolls down
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setVisible(true);   // scrolling down → show logo
      } else {
        setVisible(false);  // scrolling up → hide logo
      }
      lastScrollY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`logo-footer ${visible ? "show" : "hide"}`}>
      <img
        src="/pictures/Copilot_20260816_095627.png" // your logo file
        alt="MSM Developer Logo"
        className="msm-logo"
        onClick={() => setShowContact(!showContact)}
      />

      {showContact && (
        <div className="contact-popup">
          <p>For any media development contact:</p>

          {/* ✅ WhatsApp link with icon */}
          <p>
            <a
              href="https://wa.me/263718169537"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: "none",
                color: "#25D366",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {/* WhatsApp SVG icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M13.601 2.326A7.926 7.926 0 0 0 8.002 0C3.58 0 .002 3.58.002 8c0 1.41.37 2.79 1.07 3.99L0 16l4.11-1.07A7.94 7.94 0 0 0 8.002 16c4.42 0 8-3.58 8-8 0-2.13-.83-4.14-2.401-5.674zM8.002 14.5c-1.35 0-2.67-.36-3.82-1.04l-.27-.16-2.43.63.65-2.37-.18-.28A6.52 6.52 0 0 1 1.502 8c0-3.58 2.92-6.5 6.5-6.5 1.74 0 3.38.68 4.61 1.91a6.52 6.52 0 0 1 1.91 4.59c0 3.58-2.92 6.5-6.5 6.5z" />
                <path d="M11.002 9.5c-.15-.07-.88-.43-1.02-.48-.14-.05-.24-.07-.34.07-.1.15-.39.48-.48.58-.09.1-.18.11-.33.04-.15-.07-.63-.23-1.2-.73-.44-.39-.74-.87-.83-1.02-.09-.15-.01-.23.06-.3.06-.06.15-.16.22-.24.07-.08.1-.14.15-.24.05-.1.02-.19-.01-.26-.03-.07-.34-.82-.47-1.12-.12-.29-.25-.25-.34-.25-.09 0-.19-.01-.29-.01-.1 0-.26.04-.4.19-.14.15-.54.53-.54 1.3 0 .77.56 1.51.64 1.61.08.1 1.1 1.68 2.67 2.35.37.16.66.25.89.32.37.12.71.1.98.06.3-.05.88-.36 1-0.71.12-.35.12-.65.08-.71-.04-.06-.14-.1-.29-.17z" />
              </svg>
              0718169537
            </a>
          </p>

          {/* ✅ Gmail link with proper envelope icon */}
          <p>
            <a
              href="mailto:mukudzeisam0@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                textDecoration: "none",
                color: "#D44638",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {/* Gmail SVG icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 13.065L2 6.5V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6.5l-10 6.565z" />
                <path d="M22 6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2l10 6 10-6z" />
              </svg>
              mukudzeisam0@gmail.com
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

export default Logo;
