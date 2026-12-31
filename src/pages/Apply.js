
import React, { useState } from "react";
import { FaGraduationCap, FaCheckCircle, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Apply.css";

function Apply() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    program: "",
    message: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const responseText = await res.text();

      let data = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        data = { message: responseText };
      }

      if (!res.ok) {
  throw new Error(
    data.message ||
    data.error ||
    `Server error (${res.status}). Please try again.`
  );
}

      setStatus({
        type: "success",
        message: data.message || "Your application has been submitted successfully!",
      });

      setFormData({
        name: "",
        email: "",
        program: "",
        message: "",
      });
    } catch (error) {
      console.error("Application submission error:", error);

      setStatus({
        type: "error",
        message:
          error.message || "Unable to submit your application. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="apply-page">
      <section className="apply-hero">
        <div className="apply-hero-content">
          <span className="apply-eyebrow">
            <FaGraduationCap /> ADMISSIONS
          </span>

          <h1>
            Begin Your <span>Journey</span> With Us.
          </h1>

          <p>
            Take the first step towards a brighter future.
            Submit your application to White Star College Nyanga.
          </p>

          <div className="apply-hero-note">
            <FaCheckCircle />
            <span>Applications are subject to the college's admission process.</span>
          </div>
        </div>

        <div className="apply-hero-decoration">
          <div className="apply-decoration-circle">
            <FaGraduationCap />
          </div>
          <span>LEARN. GROW. ACHIEVE.</span>
        </div>
      </section>

      <section className="apply-main-section">
        <div className="apply-information">
          <span className="section-label">YOUR NEXT CHAPTER</span>

          <h2>
            An opportunity to <span>grow.</span>
          </h2>

          <p>
            At White Star College Nyanga, we believe that every learner
            deserves an opportunity to develop their abilities, discover
            their potential and build a promising future.
          </p>

          <div className="apply-info-item">
            <FaCheckCircle />
            <div>
              <h3>Choose Your Programme</h3>
              <p>Select the level of education you wish to pursue.</p>
            </div>
          </div>

          <div className="apply-info-item">
            <FaCheckCircle />
            <div>
              <h3>Provide Your Details</h3>
              <p>Complete the application form accurately.</p>
            </div>
          </div>

          <div className="apply-info-item">
            <FaCheckCircle />
            <div>
              <h3>Await Further Guidance</h3>
              <p>The college will communicate the next steps where applicable.</p>
            </div>
          </div>

          <Link to="/requirements" className="requirements-link">
            View Admission Requirements <FaArrowRight />
          </Link>
        </div>

        <div className="application-card">
          <div className="application-card-heading">
            <span className="section-label">ADMISSIONS 2027</span>
            <h2>Application Form</h2>
            <p>Complete the details below to submit your application.</p>
          </div>

          {status.message && (
            <div
              className={`form-feedback ${status.type}`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="application-form">
            <div className="form-field">
              <label htmlFor="applicant-name">Full Name</label>
              <input
                id="applicant-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="applicant-email">Email Address</label>
              <input
                id="applicant-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="applicant-program">Programme of Interest</label>
              <select
                id="applicant-program"
                name="program"
                value={formData.program}
                onChange={handleChange}
                required
              >
                <option value="">Select a programme</option>
                <option value="O-Level Boarding">O-Level Boarding</option>
                <option value="O-Level Day">O-Level Day</option>
                <option value="A-Level Boarding">A-Level Boarding</option>
                <option value="A-Level Day">A-Level Day</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="applicant-message">Additional Information</label>
              <textarea
                id="applicant-message"
                name="message"
                placeholder="Tell us anything else we should know..."
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting Application..." : "Submit Application"}
              {!isSubmitting && <FaArrowRight />}
            </button>

            <p className="form-privacy-note">
              Please ensure that all the information you provide is accurate.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Apply;
