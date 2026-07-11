import {
  ShieldAlert,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Radio,
  Layers
} from 'lucide-react';

import '../../styles/InfrastructurePartner.css';

export default function InfrastructurePartner() {

  const comparativeRows = [
    {
      traditionalTitle: "Typical setup",
      traditionalDesc:
        "Disconnected tools, limited enablement, no digital layer, and unclear long-term adoption.",
      petalsTitle: "Petals ecosystem",
      petalsDesc:
        "Hardware + software + content + enablement + support in one deployment."
    },
    {
      traditionalTitle: "Isolated activity focus",
      traditionalDesc:
        "Students complete activities that do not always connect to larger real-world systems.",
      petalsTitle: "Connected pathway",
      petalsDesc:
        "Learning moves from foundations to applied systems, automation, and future industry readiness."
    },
    {
      traditionalTitle: "Short-term setup",
      traditionalDesc:
        "Environments can look complete on day one but struggle with adoption, upkeep, and evolution.",
      petalsTitle: "Operational readiness",
      petalsDesc:
        "Training, documentation, support cycles, and scalable operational continuity."
    }
  ];

  // const ecosystemHighlights = [
  //   {
  //     id: 1,
  //     icon: <Cpu className="ptl-orbit-icon-core" />,
  //     title: "Future Ready",
  //     desc:
  //       "Aligned with automation, data, AI, robotics, and human-centered systems."
  //   },
  //   {
  //     id: 2,
  //     icon: <GraduationCap className="ptl-orbit-icon-core" />,
  //     title: "Applied Learning",
  //     desc:
  //       "Hands-on learning, skill development, interdisciplinary practice, and innovation culture."
  //   },
  //   {
  //     id: 3,
  //     icon: <Radio className="ptl-orbit-icon-core" />,
  //     title: "AI-native",
  //     desc:
  //       "Students experience AI through real workflows, connected systems, and applied tools."
  //   },
  //   {
  //     id: 4,
  //     icon: <Layers className="ptl-orbit-icon-core" />,
  //     title: "Scale",
  //     desc:
  //       "Architected for one classroom, a department, a multi-campus rollout, or public education programs."
  //   }
  // ];

  return (
    <section className="ptl-orbit-infrastructure-shell">

      <div className="ptl-orbit-grid-surface" />

      <div className="ptl-orbit-glow-ball ptl-glow-top-left" />
      <div className="ptl-orbit-glow-ball ptl-glow-bottom-right" />

      <div className="ptl-orbit-container-wrap">

        <div className="ptl-orbit-heading-cluster">

          <span className="ptl-orbit-mini-tag">
            WHY ORGANIZATIONS CHOOSE PETALS
          </span>

          <h2 className="ptl-orbit-main-title">
            A vertically integrated learning

            <br />
            infrastructure partner
          </h2>

        </div>

        <div className="ptl-orbit-comparison-shell">

          <div className="ptl-orbit-table-header desktop-view-only">

            <div className="ptl-orbit-header-block ptl-orbit-left-header">

              <div className="ptl-orbit-header-inline">

                <ShieldAlert size={16} />

                <span>
                  Traditional Constraints Area
                </span>

              </div>

            </div>

            <div className="ptl-orbit-header-block ptl-orbit-right-header">

              <div className="ptl-orbit-header-inline">

                <CheckCircle2 size={16} />

                <span>
                  The Integrated Operating Standard
                </span>

              </div>

            </div>

          </div>

          {comparativeRows.map((row, index) => (
            <div
              className="ptl-orbit-comparison-row"
              key={index}
            >

              <div className="ptl-orbit-content-panel ptl-orbit-panel-left">

                <span className="ptl-orbit-mobile-tag">
                  Traditional Constraints Area
                </span>

                <h4 className="ptl-orbit-row-heading">
                  {row.traditionalTitle}
                </h4>

                <p className="ptl-orbit-row-copy">
                  {row.traditionalDesc}
                </p>

              </div>

              <div className="ptl-orbit-content-panel ptl-orbit-panel-right">

                <span className="ptl-orbit-mobile-tag orbit-red-tag">
                  The Integrated Operating Standard
                </span>

                <h4 className="ptl-orbit-row-heading">
                  {row.petalsTitle}
                </h4>

                <p className="ptl-orbit-row-copy">
                  {row.petalsDesc}
                </p>

              </div>

            </div>
          ))}

        </div>

        {/* <div className="ptl-orbit-feature-system-grid">

          {ecosystemHighlights.map((item) => (
            <div
              className="ptl-orbit-feature-card-shell"
              key={item.id}
            >

              <div className="ptl-orbit-card-light-line" />

              <div className="ptl-orbit-feature-inner">

                <div className="ptl-orbit-icon-wrapper">
                  {item.icon}
                </div>

                <div className="ptl-orbit-card-content-wrap">

                  <h3 className="ptl-orbit-feature-heading">
                    {item.title}
                  </h3>

                  <p className="ptl-orbit-feature-copy">
                    {item.desc}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div> */}

      </div>

    </section>
  );
}