
import React from "react";
import {
  Code2,
  Smartphone,
  Database,
  Settings,
  ArrowUpRight,
  Phone,
  MessageCircle,
  Mail,
  Monitor,
  Sparkles
} from "lucide-react";

import "./MSDMSection.css";

export default function MSDMSection() {

  const services = [
    {
      Icon: Code2,
      title: "Web Development",
      description:
        "Professional websites, business platforms and modern web applications."
    },
    {
      Icon: Smartphone,
      title: "App Development",
      description:
        "Innovative digital applications designed to solve real-world problems."
    },
    {
      Icon: Database,
      title: "Database Systems",
      description:
        "Reliable information storage and database management solutions."
    },
    {
      Icon: Settings,
      title: "IT Management",
      description:
        "Technology management and digital solutions for organisations."
    }
  ];

  return (
    <section className="msdm-section" id="msdm">

      <div className="msdm-container">

        <div className="msdm-header">

          <div className="msdm-brand-icon">
            <Monitor size={35} />
            <Sparkles size={17} className="msdm-sparkle" />
          </div>

          <div className="msdm-logo">MSDM</div>

          <h2>
            MODERN SOFTWARE DEVELOPMENT
            <br />
            AND MANAGEMENT SERVICES
          </h2>

          <span className="msdm-badge">
            TECHNOLOGY PARTNER
          </span>

          <p>
            Innovative digital solutions.
            Professional software development.
            Smarter management.
          </p>

        </div>

        <div className="msdm-services">

          <h2>Our Services</h2>

          <p className="msdm-subtitle">
            Transforming ideas into powerful digital solutions.
          </p>

          <div className="msdm-grid">

            {services.map(({ Icon, title, description }) => (

              <div className="msdm-card" key={title}>

                <div className="msdm-icon-wrapper">
                  <Icon
                    size={42}
                    strokeWidth={1.7}
                    className="msdm-service-icon"
                  />
                </div>

                <h3>{title}</h3>

                <p>{description}</p>

                <ArrowUpRight
                  size={20}
                  className="msdm-arrow"
                />

              </div>

            ))}

          </div>

        </div>

        <div className="msdm-contact">

          <h2>Have a Project in Mind?</h2>

          <p>
            Interested in web development or our
            digital solutions? Contact MSDM.
          </p>

          <div className="msdm-contact-buttons">

            <a href="tel:+263718169537">
              <Phone size={19} />
              Call Us
            </a>

            <a
              href="https://wa.me/263718169537"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} />
              WhatsApp
            </a>

            <a href="sms:+263718169537">
              <Mail size={19} />
              SMS
            </a>

            <a href="mailto:mordensoftwaredevelopmentandma@gmail.com">
              <Mail size={19} />
              Email Us
            </a>

          </div>

          <div className="msdm-contact-details">
            <p><strong>Phone:</strong> 0718169537</p>
            <p>
              <strong>Email:</strong>
              {" "}
              mordensoftwaredevelopmentandma@gmail.com
            </p>
          </div>

        </div>

        <div className="msdm-credit">
          <p>Website developed and managed by MSDM.</p>
          <span>Built with innovation. Driven by technology.</span>
        </div>

      </div>

    </section>
  );
}
