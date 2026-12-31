
import React from "react";
import { useNavigate } from "react-router-dom";
import "./HeroSection.css";

function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="hero">

      {/* Original school hero video */}
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source
          src="/videos/White_Star_College_4K_Hero_Video_2-2.mp4"
          type="video/mp4"
        />
      </video>

      {/* Cinematic overlay */}
      <div className="hero-overlay"></div>

      {/* Main content */}
      <div className="hero-content">

        <div className="hero-eyebrow">
          <span className="hero-line"></span>
          EXCELLENCE • INNOVATION • INTEGRITY
          <span className="hero-line"></span>
        </div>

        <h1 className="hero-title">
          Inspiring Minds.
          <br />
          <span>Building Futures.</span>
        </h1>

        <p className="hero-subtitle">
          Welcome to White Star College Nyanga, where
          ambition meets opportunity and every student
          is encouraged to reach their full potential.
        </p>

        <div className="hero-buttons">

          <button
            className="hero-btn hero-btn-primary"
            onClick={() => navigate("/apply")}
          >
            Explore Admissions
            <span className="btn-arrow">↗</span>
          </button>

          <button
            className="hero-btn hero-btn-secondary"
            onClick={() => navigate("/about")}
          >
            Discover Our School
            <span className="btn-arrow">→</span>
          </button>

        </div>

        <div className="hero-bottom-note">
          <span className="hero-note-dot"></span>
          WHITE STAR COLLEGE NYANGA
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>

    </section>
  );
}

export default HeroSection;
