// import React from "react";
// import { Section, Container } from "../layout/BaseLayout";
// import innovationEcosystem from "../../assets/images/landingPage/innovative_ecosystem.jpg";

// export const InnovationEcosystem = () => {
//   return (
//     <Section variant="light" id="innovation-ecosystem">
//       <Container>
//         <div className="ptl-eco-header-center ptl-reveal-on-scroll">
//           <h2 className="ptl-eco-headline">We build innovation ecosystems</h2>
//         </div>

//         <div className="ptl-eco-sequence-line">
//           {[
//             {
//               label: "Discover",
//               desc: "Learning goals, environment, and long-term requirements",
//             },
//             {
//               label: "Architect",
//               desc: "A connected learning infrastructure blueprint built around outcomes",
//             },
//             {
//               label: "Deploy",
//               desc: "Physical systems, connected devices, and active learning tools",
//             },
//             {
//               label: "Integrate",
//               desc: "Digital layers, content systems, and visibility across the ecosystem",
//             },
//             {
//               label: "Enable",
//               desc: "Educator confidence, operational clarity, and classroom readiness",
//             },
//             {
//               label: "Evolve",
//               desc: "Support cycles, upgrades, content updates, and ecosystem growth",
//             },
//           ].map((step, idx) => (
//             <div
//               key={step.label}
//               className={`ptl-eco-step-node ptl-reveal-on-scroll ptl-delay-${idx + 1}`}
//             >
//               <span className="ptl-eco-step-label">{step.label}</span>
//               <p className="ptl-eco-step-desc">{step.desc}</p>
//             </div>
//           ))}
//         </div>
//       </Container>
//     </Section>
//   );
// };

import React from "react";
import { Section, Container } from "../layout/BaseLayout";
import innovationEcosystem from "../../assets/images/landingPage/innovative_ecosystem.jpg";

export const InnovationEcosystem = () => {
  return (
    <Section variant="light" id="innovation-ecosystem">
      <Container>
        <div className="ptl-eco-header-center ptl-reveal-on-scroll">
          <h2 className="ptl-eco-headline">We build innovation ecosystems</h2>
        </div>

        {/* Premium Image Banner */}
        <div className="ptl-eco-image-wrapper ptl-reveal-on-scroll ptl-delay-1">
          <img
            src={innovationEcosystem}
            alt="Innovation Ecosystem"
            className="ptl-eco-image"
          />

          <div className="ptl-eco-overlay" />

          {/* Floating Stats */}
          {/* <div className="ptl-eco-floating-stats">
            <div className="ptl-eco-stat-card">
              <h4>120+</h4>
              <span>Innovation Labs</span>
            </div>

            <div className="ptl-eco-stat-card">
              <h4>50K+</h4>
              <span>Students Impacted</span>
            </div>
          </div> */}

          {/* Glass Content */}
          {/* <div className="ptl-eco-content-card">
            <span className="ptl-eco-chip">Integrated Learning Ecosystem</span>

            <h3>
              Building Future-Ready
              <br />
              Learning Spaces
            </h3>

            <p>
              We design complete innovation ecosystems by combining
              infrastructure, connected technologies, digital platforms,
              curriculum integration, and long-term support into one seamless
              learning experience.
            </p>
          </div> */}
        </div>

        {/* Timeline */}
        <div className="ptl-eco-sequence-line">
          {[
            {
              label: "Discover",
              desc: "Learning goals, environment, and long-term requirements",
            },
            {
              label: "Architect",
              desc: "A connected learning infrastructure blueprint built around outcomes",
            },
            {
              label: "Deploy",
              desc: "Physical systems, connected devices, and active learning tools",
            },
            {
              label: "Integrate",
              desc: "Digital layers, content systems, and visibility across the ecosystem",
            },
            {
              label: "Enable",
              desc: "Educator confidence, operational clarity, and classroom readiness",
            },
            {
              label: "Evolve",
              desc: "Support cycles, upgrades, content updates, and ecosystem growth",
            },
          ].map((step, idx) => (
            <div
              key={step.label}
              className={`ptl-eco-step-node ptl-reveal-on-scroll ptl-delay-${idx + 1}`}
            >
              <span className="ptl-eco-step-label">{step.label}</span>

              <p className="ptl-eco-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};
