import React, { useState, useEffect } from "react";
import "../../styles/landingPage.css";
import { ArrowRight } from "lucide-react";

import slide1 from "../../assets/images/landingPage/landing_img_1.jpg";
import slide3 from "../../assets/images/landingPage/landing_img_2.jpg";
import slide2 from "../../assets/images/landingPage/landing_img_3.jpg";
import slide4 from "../../assets/images/landingPage/landing_img_4.jpg";
import slide5 from "../../assets/images/landingPage/landing_img_5.jpg";

export const LandingHero = () => {
  const images = [slide1, slide2, slide3, slide4, slide5];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="ptl-hero-viewport">
      <div className="ptl-container-standard">
        <div className="ptl-hero-split-grid">
          {/* LEFT CONTENT */}
          <div className="ptl-hero-content-block">
            <span className="ptl-hero-eyebrow">
              Vertically Integrated Learning Ecosystem
            </span>
            <h1 className="ptl-hero-headline">
              <span className="ptl-hero-headline-shine">
                Build the lab students grow into
              </span>
            </h1>
            <p className="ptl-hero-description">
              Petals Automation builds vertically integrated learning ecosystems
              — where smart labs replace passive classrooms, hands-on
              experiments build real-world skills, and every student graduates
              industry-ready.
            </p>

            <div className="ptl-hero-actions-row">

              <button
                type="button"
                className="ptl-action-btn-primary"
                onClick={() => {
                  document
                    .getElementById("infrastructure")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>Book a Demo</span>
              </button>

              <button
                type="button"
                className="ptl-action-btn-secondary"
                onClick={() => {
                  document
                    .getElementById("pathway")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>Explore</span>

                <ArrowRight
                  size={18}
                  strokeWidth={2.2}
                  className="ptl-btn-arrow"
                />
              </button>

            </div>
          </div>

          {/* RIGHT SIDE CAROUSEL */}
          <div className="ptl-hero-3d-stage">
            <div className="ptl-carousel-container">
              {images.map((img, index) => (
                <div
                  key={index}
                  className={`ptl-carousel-slide ${index === activeIndex ? "active" : ""}`}
                >
                  <img src={img} alt={`Innovation Scene ${index + 1}`} />
                </div>
              ))}

              {/* Navigation Dots */}
              <div className="ptl-carousel-dots">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`dot ${index === activeIndex ? "active" : ""}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
