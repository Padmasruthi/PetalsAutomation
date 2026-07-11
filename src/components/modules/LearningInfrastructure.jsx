import React from "react";
import { Section, Container } from "../layout/BaseLayout";

export const LearningInfrastructure = () => {
  return (
    <Section variant="base" id="learning-infrastructure">
      <Container>
        <div className="ptl-infra-grid">
          {/* Left Block Content Node */}
          <div className="ptl-infra-content-left ptl-reveal-on-scroll">
            <span className="ptl-infra-eyebrow">Learning Infrastructure</span>

            <h2 className="ptl-infra-headline">
              Built for institutions, organizations &amp; public programs
            </h2>

            <div className="ptl-infra-desc-stack">
              <p className="ptl-infra-paragraph">
                The entire ecosystem is built to scale learning, deepen
                interdisciplinary practice, and drive long-term adoption —
                across every type of environment, at every level of complexity.
              </p>
              <p className="ptl-infra-paragraph">
                From the architecture conversation to full deployment, ongoing
                enablement, and continuous support, Petals lays a clear,
                structured path toward applied learning and genuine workforce
                readiness.
              </p>
            </div>
          </div>

          {/* Right Column Stacked Visual Cards Frame */}
          <div className="ptl-infra-cards-column">
            {[
              {
                title: "One Stack",
                desc: "Hardware, software, content, enablement, and support — engineered as one connected system.",
              },
              {
                title: "Contextual Learning",
                desc: "Learning progresses from theory to simulation to real-world application.",
              },
              {
                title: "Future Ready",
                desc: "Built to absorb emerging technologies without disrupting existing systems.",
              },
            ].map((card, idx) => (
              <div
                key={card.title}
                className={`ptl-infra-card-item ptl-reveal-on-scroll ptl-delay-${idx + 1}`}
              >
                <h3 className="ptl-infra-card-title">{card.title}</h3>
                <p className="ptl-infra-card-text">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};
