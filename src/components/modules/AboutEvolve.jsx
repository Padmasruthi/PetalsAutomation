import React from "react";

export const AboutEvolve = () => {
  return (
    <section
      id="evolve-ecosystem"
      className="ptl-section-base ptl-section-light"
    >
      <div className="ptl-container-standard">
        <div className="ptl-evolve-grid">
          <div className="ptl-evolve-sidebar ptl-reveal-on-scroll">
            <span className="ptl-evolve-eyebrow-vertical">
              Learning Environments
              <br />
              Must Evolve
            </span>
          </div>

          <div className="ptl-evolve-main">
            <h2 className="ptl-evolve-headline ptl-reveal-on-scroll ptl-delay-1">
              Institutions do not need another product shelf
            </h2>

            <div className="ptl-evolve-body-group ptl-reveal-on-scroll ptl-delay-2">
              <p className="ptl-evolve-paragraph">
                They need a smarter system — one where infrastructure, hardware,
                software, curriculum, teacher enablement, deployment support,
                and maintenance are designed from the start to work as one
                complete educational stack.
              </p>
              <p className="ptl-evolve-paragraph">
                Petals Automation links classrooms directly to real engineering
                environments. Students go beyond theory into connected devices,
                autonomous systems, edge AI, live data dashboards, and applied
                industrial workflows — gaining the skills that modern industry
                is actively built on.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
