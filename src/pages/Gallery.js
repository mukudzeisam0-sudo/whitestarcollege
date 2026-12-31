
import React, { useEffect, useState } from "react";
import {
  FaCamera,
  FaTimes,
  FaArrowLeft,
  FaArrowRight,
  FaExpand
} from "react-icons/fa";
import "./Gallery.css";

function Gallery() {
  const images = [
    "IMG_0897.JPG",
    "IMG_0882.JPG",
    "IMG_0917.JPG",
    "IMG_0912.JPG",
    "IMG_0714.JPG",
    "IMG_0715.JPG",
    "IMG_0717.JPG",
    "IMG_0719.JPG",
  ];

  const [selectedIndex, setSelectedIndex] = useState(null);

  const openLightbox = (index) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const prevImage = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setSelectedIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };


// Keyboard navigation for the image viewer
useEffect(() => {
  if (selectedIndex === null) return;

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      setSelectedIndex(null);
    }

    if (event.key === "ArrowLeft") {
      setSelectedIndex((prev) =>
        prev === 0 ? images.length - 1 : prev - 1
      );
    }

    if (event.key === "ArrowRight") {
      setSelectedIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }
  };

  document.addEventListener("keydown", handleKeyDown);

  return () => {
    document.removeEventListener("keydown", handleKeyDown);
  };
}, [selectedIndex, images.length]);

  return (
    <main className="gallery-page">

      {/* GALLERY HERO */}
     <section
  className="gallery-hero"
  style={{
    backgroundImage: `
      linear-gradient(rgba(5, 24, 44, 0.88), rgba(5, 24, 44, 0.94)),
      url("/pictures/IMG_0897.JPG")
    `,
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat"
  }}
>
        <div className="gallery-hero-overlay"></div>

        <div className="gallery-hero-content">
          <span className="gallery-eyebrow">
            <FaCamera /> LIFE AT WHITE STAR
          </span>

          <h1>
            Moments That
            <span> Inspire.</span>
          </h1>

          <p>
            Explore the experiences, memories and moments
            that make White Star College Nyanga special.
          </p>

          <div className="gallery-hero-line"></div>
        </div>
      </section>

      {/* GALLERY INTRODUCTION */}
      <section className="gallery-intro">
        <div>
          <span className="gallery-section-label">
            OUR PHOTO COLLECTION
          </span>

          <h2>Discover Our World</h2>

          <p>
            Every photograph tells a story. Take a closer look
            at life and experiences at White Star College.
          </p>
        </div>

        <div className="gallery-count">
          <strong>08</strong>
          <span>PHOTOGRAPHS</span>
        </div>
      </section>

      {/* IMAGE GRID */}
      <section className="gallery-collection">
        <div className="gallery-grid">
          {images.map((img, index) => (
            <button
              className="gallery-item"
              key={img}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`View photograph ${index + 1}`}
            >
              <div className="gallery-image-wrapper">
                <img
                  src={`/pictures/${img}`}
                  alt={`White Star College photograph ${index + 1}`}
                  loading="lazy"
                />

                <div className="gallery-image-overlay">
                  <span className="gallery-expand-icon">
                    <FaExpand />
                  </span>
                </div>

                <span className="gallery-image-number">
                  0{index + 1}
                </span>
              </div>

              <div className="gallery-item-caption">
                <span>WHITE STAR COLLEGE</span>
                <h3>Campus Moments</h3>
                <p>Nyanga, Zimbabwe</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* GALLERY FOOTER MESSAGE */}
      <section className="gallery-ending">
        <span className="gallery-section-label">
          WHITE STAR COLLEGE NYANGA
        </span>

        <h2>
          Every Moment.
          <span> A Lasting Memory.</span>
        </h2>

        <p>
          Celebrating learning, growth and the experiences
          that shape our community.
        </p>
      </section>

      {/* LIGHTBOX */}
      {selectedIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          onClick={closeLightbox}
        >
          <button
            className="close-btn"
            type="button"
            onClick={closeLightbox}
            aria-label="Close photograph"
          >
            <FaTimes />
          </button>

          <button
            className="nav-btn left"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              prevImage();
            }}
            aria-label="Previous photograph"
          >
            <FaArrowLeft />
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={`/pictures/${images[selectedIndex]}`}
              alt={`White Star College photograph ${selectedIndex + 1}`}
              className="lightbox-img"
            />

            <div className="lightbox-caption">
              <span>WHITE STAR COLLEGE NYANGA</span>
              <p>
                Photograph {selectedIndex + 1} of {images.length}
              </p>
            </div>
          </div>

          <button
            className="nav-btn right"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              nextImage();
            }}
            aria-label="Next photograph"
          >
            <FaArrowRight />
          </button>
        </div>
      )}

    </main>
  );
}

export default Gallery;