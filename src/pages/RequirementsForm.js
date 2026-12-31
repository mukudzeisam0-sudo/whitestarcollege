import {
  FaGraduationCap,
  FaBed,
  FaFileAlt,
  FaIdCard,
  FaCamera,
  FaHeartbeat,
  FaPhone,
  FaClipboardCheck,
  FaArrowRight,
  FaCheckCircle,
  FaSchool
} from "react-icons/fa";
import "./RequirementsForm.css";
import React from "react";
import { Link } from "react-router-dom";
function RequirementsForm() {
  const requirements = [
    {
      title: "O-Level Boarding",
      subtitle: "Ordinary Level • Boarding",
      icon: <FaBed />,
      items: [
        "Copy of birth certificate",
        "Grade 7 results slip",
        "Latest school report, if applicable",
        "Medical clearance or health information",
        "Boarding fees deposit proof"
      ]
    },
    {
      title: "O-Level Day",
      subtitle: "Ordinary Level • Day Scholar",
      icon: <FaGraduationCap />,
      items: [
        "Copy of birth certificate",
        "Grade 7 results slip",
        "Latest school report, if applicable",
        "Proof of residence",
        "Day scholar fees deposit proof"
      ]
    },
    {
      title: "A-Level Boarding",
      subtitle: "Advanced Level • Boarding",
      icon: <FaBed />,
      items: [
        "Copy of birth certificate",
        "O-Level results slip or certificate",
        "Latest school report, if applicable",
        "Medical clearance or health information",
        "Boarding fees deposit proof"
      ]
    },
    {
      title: "A-Level Day",
      subtitle: "Advanced Level • Day Scholar",
      icon: <FaGraduationCap />,
      items: [
        "Copy of birth certificate",
        "O-Level results slip or certificate",
        "Latest school report, if applicable",
        "Proof of residence",
        "Day scholar fees deposit proof"
      ]
    }
  ];

  const documents = [
    {
      icon: <FaFileAlt />,
      title: "Previous School Reports",
      description:
        "Bring your latest academic report and any other results requested for your entry level."
    },
    {
      icon: <FaIdCard />,
      title: "Parent or Guardian Identification",
      description:
        "A copy of the responsible parent's or guardian's national ID or passport."
    },
    {
      icon: <FaCamera />,
      title: "Passport-Sized Photographs",
      description:
        "Recent passport-sized photographs of the learner for school records."
    },
    {
      icon: <FaSchool />,
      title: "Transfer Documentation",
      description:
        "A transfer or clearance letter from the previous school, where applicable."
    },
    {
      icon: <FaHeartbeat />,
      title: "Medical Information",
      description:
        "Provide relevant medical history, allergies, medication information and health details."
    },
    {
      icon: <FaPhone />,
      title: "Emergency Contact Details",
      description:
        "Provide working telephone numbers for parents, guardians and an alternative emergency contact."
    }
  ];

  const preparation = [
    "Complete the school's application form.",
    "Prepare clear copies of the required documents.",
    "Confirm the applicable tuition and boarding fees with the school.",
    "Ask the admissions office about placement and any assessment requirements.",
    "Confirm the uniform, stationery and other learner supplies required.",
    "Attend the school's orientation and registration process."
  ];

  return (
    <main className="requirements-page">

      {/* HERO */}
      <section className="requirements-hero">
        <div className="requirements-hero-content">
          <span className="requirements-eyebrow">
            WHITE STAR COLLEGE NYANGA
          </span>

          <h1>
            Your Journey
            <span> Starts Here.</span>
          </h1>

          <p>
            Everything prospective learners and parents need
            to know when preparing for admission to White Star College.
          </p>

          <Link to="/apply" className="requirements-hero-button">
            Begin Your Application <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="requirements-intro">
        <span className="requirements-label">
          ADMISSIONS INFORMATION
        </span>

        <h2>Student Entry Requirements</h2>

        <p>
          White Star College welcomes applications for both
          Ordinary Level and Advanced Level studies. Review
          the appropriate category below before applying.
        </p>
      </section>

      {/* FOUR ADMISSION CATEGORIES */}
      <section className="requirements-categories">
        <div className="requirements-grid">
          {requirements.map((category, index) => (
            <article
              className="requirement-card"
              key={category.title}
            >
              <div className="requirement-card-top">
                <div className="requirement-icon">
                  {category.icon}
                </div>

                <span className="requirement-number">
                  0{index + 1}
                </span>
              </div>

              <span className="requirement-subtitle">
                {category.subtitle}
              </span>

              <h3>{category.title}</h3>

              <div className="requirement-divider"></div>

              <ul>
                {category.items.map((item) => (
                  <li key={item}>
                    <FaCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link to="/apply" className="requirement-apply-link">
                Apply for Admission <FaArrowRight />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* ADDITIONAL DOCUMENTS */}
      <section className="additional-documents">
        <div className="requirements-section-heading">
          <span className="requirements-label">
            SUPPORTING DOCUMENTATION
          </span>

          <h2>Other Important Documents</h2>

          <p>
            In addition to the documents listed under your
            admission category, prepare the following where
            applicable or requested by the school.
          </p>
        </div>

        <div className="documents-grid">
          {documents.map((document) => (
            <article
              className="document-card"
              key={document.title}
            >
              <div className="document-icon">
                {document.icon}
              </div>

              <h3>{document.title}</h3>

              <p>{document.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PREPARATION CHECKLIST */}
      <section className="admission-preparation">
        <div className="preparation-inner">
          <div className="preparation-heading">
            <span className="requirements-label">
              BEFORE YOU ENROL
            </span>

            <h2>Prepare For Admission</h2>

            <p>
              Use this checklist to help you prepare for
              the admissions process.
            </p>
          </div>

          <div className="preparation-list">
            {preparation.map((item, index) => (
              <div className="preparation-item" key={item}>
                <span className="preparation-number">
                  0{index + 1}
                </span>

                <FaCheckCircle />

                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOARDING INFORMATION */}
      <section className="boarding-information">
        <div className="boarding-information-icon">
          <FaBed />
        </div>

        <div>
          <span className="requirements-label">
            FOR BOARDING LEARNERS
          </span>

          <h2>Preparing For Boarding School</h2>

          <p>
            Boarding learners should confirm the approved
            boarding supplies, bedding, personal items,
            uniform requirements and hostel arrangements
            directly with the school before travelling.
          </p>

          <p>
            The school should also be informed of relevant
            medical needs, allergies and emergency contacts.
          </p>
        </div>
      </section>

      {/* ORIENTATION NOTE */}
      <section className="orientation-note">
        <div className="orientation-icon">
          <FaClipboardCheck />
        </div>

        <div>
          <h3>Important Orientation Notice</h3>

          <p>
            Please note that additional school-specific forms,
            guidelines and instructions will be provided
            physically on Orientation Day. Parents and guardians
            should confirm any outstanding requirements with
            the school before enrolment.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="requirements-cta">
        <span className="requirements-label">
          TAKE THE NEXT STEP
        </span>

        <h2>Ready To Join White Star College?</h2>

        <p>
          Begin your application and take the first step
          towards your educational journey.
        </p>

        <Link to="/apply" className="requirements-cta-button">
          Start Your Application <FaArrowRight />
        </Link>
      </section>

    </main>
  );
}

export default RequirementsForm;
