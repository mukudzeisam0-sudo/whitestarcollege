import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBullseye,
  FaEye,
  FaUserTie,
  FaPalette,
  FaFlask,
  FaBriefcase,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
  FaGraduationCap,
  FaArrowRight,
  FaStar,
  FaBookOpen,
  FaUsers,
  FaLightbulb
} from "react-icons/fa";

import Loader from "../components/Loader";
import Hero from "../components/Hero";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => window.clearTimeout(timer);
  }, []);

  const features = [
    {
      icon: <FaGraduationCap />,
      title: "Quality Education",
      description:
        "Building strong academic foundations and inspiring a lifelong passion for learning."
    },
    {
      icon: <FaUsers />,
      title: "Supportive Community",
      description:
        "Creating an environment where learners feel valued, supported and encouraged."
    },
    {
      icon: <FaBookOpen />,
      title: "Dedicated Educators",
      description:
        "Committed educators guiding learners towards academic and personal excellence."
    },
    {
      icon: <FaLightbulb />,
      title: "A Brighter Future",
      description:
        "Equipping young minds with knowledge, confidence and opportunities for tomorrow."
    }
  ];

  const subjects = [
    {
      icon: <FaPalette />,
      title: "Arts",
      subjects: ["English Language", "History", "Geography", "Shona"]
    },
    {
      icon: <FaFlask />,
      title: "Sciences",
      subjects: [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Biology",
        "Computer Science",
        "Agriculture"
      ]
    },
    {
      icon: <FaBriefcase />,
      title: "Commercials",
      subjects: [
        "Commerce",
        "Accounting",
        "Business Studies",
        "Economics"
      ]
    }
  ];

  return (
    <>
      {isLoading && <Loader />}

      <main className="home-container">
        {/* HERO */}
        <Hero
          onApplyClick={() => navigate("/apply")}
          onLearnMoreClick={() => navigate("/about")}
        />

        {/* INTRODUCTION */}
        <section className="intro-section">
          <div className="intro-inner">
            <div className="intro-image">
              <img
                src="/pictures/IMG_0897.JPG"
                alt="White Star College Nyanga"
                loading="lazy"
              />
              <div className="image-caption">
                <FaStar />
                <span>Excellence in Education</span>
              </div>
            </div>

            <div className="intro-content">
              <span className="section-label">
                WELCOME TO WHITE STAR COLLEGE
              </span>

              <h2>
                Education That
                <span> Inspires Greatness.</span>
              </h2>

              <p>
                White Star College Nyanga is a centre of academic
                excellence dedicated to nurturing talent, fostering
                innovation and preparing students for success in
                an ever-changing world.
              </p>

              <p>
                We believe every learner deserves an opportunity
                to discover their potential, develop their abilities
                and build a meaningful future.
              </p>

              <button
                className="home-text-link"
                onClick={() => navigate("/about")}
              >
                Discover Our Story <FaArrowRight />
              </button>

              <div className="principal-signature">
                <div className="principal-icon">
                  <FaUserTie />
                </div>
                <div>
                  <strong>Alan Musakanda</strong>
                  <span>Founder & Principal</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features-section">
          <div className="section-heading">
            <span className="section-label">THE WHITE STAR EXPERIENCE</span>
            <h2>Why Choose White Star?</h2>
            <p>
              More than education. A foundation for lifelong achievement.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <article className="feature-card" key={feature.title}>
                <span className="feature-number">
                  0{index + 1}
                </span>

                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* MISSION AND VISION */}
        <section className="purpose-section">
          <div className="section-heading">
            <span className="section-label">OUR PURPOSE</span>
            <h2>Driven By Purpose. Guided By Vision.</h2>
          </div>

          <div className="purpose-grid">
            <article className="purpose-card mission-card">
              <div className="purpose-icon">
                <FaBullseye />
              </div>

              <span>01 — OUR MISSION</span>
              <h3>Empowering Potential</h3>

              <p>
                Enabling our learners to achieve their full potential
                today and empowering them to become the global
                leaders of tomorrow.
              </p>
            </article>

            <article className="purpose-card vision-card">
              <div className="purpose-icon">
                <FaEye />
              </div>

              <span>02 — OUR VISION</span>
              <h3>Inspiring Possibilities</h3>

              <p>
                To facilitate a thriving school community where all
                individuals can flourish and positively impact
                the world around them.
              </p>
            </article>
          </div>
        </section>

        {/* SUBJECTS */}
        <section className="academics-section">
          <div className="section-heading">
            <span className="section-label">ACADEMIC EXCELLENCE</span>
            <h2>Explore Our Subjects</h2>
            <p>
              Developing knowledge, creativity and critical thinking
              across different fields of study.
            </p>
          </div>

          <div className="subjects-grid">
            {subjects.map((category) => (
              <article className="subject-card" key={category.title}>
                <div className="subject-heading">
                  <div className="subject-icon">
                    {category.icon}
                  </div>
                  <h3>{category.title}</h3>
                </div>

                <ul>
                  {category.subjects.map((subject) => (
                    <li key={subject}>
                      <span className="subject-check">✦</span>
                      {subject}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="academics-action">
            <button onClick={() => navigate("/requirements")}>
              Explore Admission Requirements <FaArrowRight />
            </button>
          </div>
        </section>

        {/* ADMISSIONS CTA */}
        <section className="admissions-section">
          <div className="admissions-content">
            <img
              src="/pictures/IMG_0882.JPG"
              alt="White Star College Nyanga"
              className="admissions-image"
              loading="lazy"
            />

            <span className="section-label">
              YOUR FUTURE STARTS HERE
            </span>

            <h2>
              Take The First Step
              <span> Towards Excellence.</span>
            </h2>

            <p>
              Join the White Star College community and begin
              your journey towards a brighter future.
            </p>

            <button
              onClick={() => navigate("/apply")}
              className="admissions-button"
            >
              Begin Your Application <FaArrowRight />
            </button>
          </div>
        </section>

        {/* CONTACT */}
        <section className="home-contact">
          <div className="section-heading">
            <span className="section-label">GET IN TOUCH</span>
            <h2>We Would Love To Hear From You</h2>
            <p>Connect with White Star College Nyanga.</p>
          </div>

          <div className="contact-grid">
            <article className="contact-card">
              <FaMapMarkerAlt />
              <h3>Our Location</h3>
              <p>Bepe Park, Nyanga, Zimbabwe</p>
              <span>Visit our school</span>

              <iframe
                title="White Star College Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.123456789!2d32.750000!3d-18.216667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1930abcd123456%3A0x9876543210abcdef!2sBepe%20Park%2C%20Nyanga%2C%20Zimbabwe!5e0!3m2!1sen!2szw!4v1692200000000!5m2!1sen!2szw"
                width="100%"
                height="180"
                style={{ border: 0, borderRadius: "8px" }}
                allowFullScreen
                loading="lazy"
              />
            </article>

            <article className="contact-card">
              <FaPhone />
              <h3>Call Us</h3>

              <p>
                <a href="tel:0714067951">0714067951</a>
                <br />
                <a href="tel:0775240473">0775240473</a>
              </p>

              <span>We are ready to assist</span>
            </article>

            <article className="contact-card">
              <FaWhatsapp />
              <h3>WhatsApp</h3>

              <p>
                <a
                  href="https://wa.me/263714067951"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  0714067951
                </a>
              </p>

              <span>Connect with our team</span>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
