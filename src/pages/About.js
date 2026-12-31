
import {
  FaUserTie,
  FaGraduationCap,
  FaLightbulb,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaArrowRight,
  FaGlobe
} from "react-icons/fa";
import "./About.css";
import React from "react";
import { Link } from "react-router-dom";

function About() {
  const pillars = [
    {
      icon: <FaGraduationCap />,
      title: "Academic Excellence",
      description:
        "Promoting quality education and strong academic foundations that prepare learners for future opportunities."
    },
    {
      icon: <FaLightbulb />,
      title: "Innovation",
      description:
        "Encouraging curiosity, creativity and new ways of thinking in an evolving world."
    },
    {
      icon: <FaGlobe />,
      title: "A Global Outlook",
      description:
        "Preparing young people with the knowledge and confidence to contribute positively to society."
    }
  ];

  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            THE STORY OF WHITE STAR COLLEGE
          </span>

          <h1>
            Education With
            <span> Purpose.</span>
          </h1>

          <p>
            Discover the vision, story and commitment behind
            White Star College Nyanga.
          </p>

          <div className="about-hero-line"></div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-introduction">
        <div className="about-intro-label">
          <span className="about-section-label">WHO WE ARE</span>
          <h2>
            Building Foundations.
            <span> Inspiring Futures.</span>
          </h2>
        </div>

        <div className="about-intro-text">
          <p>
            White Star College is a centre of academic excellence
            dedicated to nurturing talent, fostering innovation
            and preparing students for success in a global society.
          </p>

          <p>
            Established in January 2026 at Bepe Park in Nyanga Town,
            the college represents a commitment to empowering young
            people through quality education and modern learning
            environments.
          </p>

          <Link to="/apply" className="about-link">
            Explore Admissions <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* COLLEGE PROFILE */}
      <section className="about-profile">
        <div className="about-profile-heading">
          <span className="about-section-label">OUR BEGINNINGS</span>
          <h2>A College With A Vision</h2>
          <p>
            Every institution begins with an idea. White Star College
            was established with an ambition to nurture talent and
            create meaningful educational opportunities.
          </p>
        </div>

        <div className="about-facts">
          <article className="about-fact-card">
            <div className="about-fact-icon">
              <FaCalendarAlt />
            </div>
            <span>YEAR ESTABLISHED</span>
            <strong>2026</strong>
            <p>Founded in January 2026</p>
          </article>

          <article className="about-fact-card">
            <div className="about-fact-icon">
              <FaMapMarkerAlt />
            </div>
            <span>OUR LOCATION</span>
            <strong>Nyanga</strong>
            <p>Bepe Park, Nyanga Town, Zimbabwe</p>
          </article>

          <article className="about-fact-card">
            <div className="about-fact-icon">
              <FaGraduationCap />
            </div>
            <span>OUR COMMITMENT</span>
            <strong>Education</strong>
            <p>Learning, talent and innovation</p>
          </article>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="about-approach">
        <div className="about-profile-heading">
          <span className="about-section-label">WHAT GUIDES US</span>
          <h2>Our Educational Approach</h2>
          <p>
            Our commitment is centred on education that develops
            knowledge, encourages new ideas and prepares learners
            for the opportunities ahead.
          </p>
        </div>

        <div className="about-pillars">
          {pillars.map((pillar, index) => (
            <article className="about-pillar" key={pillar.title}>
              <span className="about-pillar-number">
                0{index + 1}
              </span>

              <div className="about-pillar-icon">
                {pillar.icon}
              </div>

              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FOUNDER */}
      <section className="about-leadership">
        <div className="about-leadership-inner">

          <div className="about-leader-visual">
            <div className="about-leader-monogram">
              <FaUserTie />
              <span>WS</span>
            </div>
            <div className="about-leader-caption">
              WHITE STAR COLLEGE
            </div>
          </div>

          <div className="about-leader-content">
            <span className="about-section-label">
              LEADERSHIP & FOUNDING VISION
            </span>

            <h2>
              Meet Our
              <span> Founder & Principal.</span>
            </h2>

            <h3>ALAN MUSAKANDA</h3>

            <p>
              A visionary educator passionate about empowering
              young people through quality education and modern
              learning environments.
            </p>

            <p>
              His founding vision is reflected in the establishment
              of White Star College and its commitment to nurturing
              talent, encouraging innovation and preparing learners
              for a changing world.
            </p>

            <div className="about-leader-divider"></div>

            <span className="about-leader-role">
              FOUNDER & PRINCIPAL
            </span>
          </div>

        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="about-cta">
        <span className="about-section-label">
          YOUR JOURNEY STARTS HERE
        </span>

        <h2>
          Be Part Of
          <span> Something Greater.</span>
        </h2>

        <p>
          Discover the opportunities at White Star College Nyanga
          and take the next step towards your educational future.
        </p>

        <Link to="/apply" className="about-cta-button">
          Apply To White Star College <FaArrowRight />
        </Link>
      </section>

    </main>
  );
}

export default About;
