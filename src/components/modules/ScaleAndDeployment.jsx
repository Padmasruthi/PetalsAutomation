import '../../styles/ScaleAndDeployment.css';
import DeploymentShowcase from '../../assets/images/deployment/embedded_img.jpg';

export default function ScaleAndDeployment() {

  const trackingMetrics = [
    {
      label: "Deployment",
      desc: "Planning, installation, connected devices, and operational handover."
    },
    {
      label: "Applied AI",
      desc: "Real AI workflows through vision, inference, connected devices, and guided demos."
    },
    {
      label: "Future Workforce",
      desc: "Practical skills across robotics, automation, data, and connected systems."
    },
    {
      label: "Smart Systems",
      desc: "Simulation zones, protocols, system logic, and cyber-physical learning."
    }
  ];

  return (
    <div className="ptl-scale-deployment-wrapper">

      {/* Ambient Background */}
      <div className="ptl-grid-overlay" />
      <div className="ptl-ambient-glow glow-top-left" />
      <div className="ptl-ambient-glow glow-top-center" />
      <div className="ptl-ambient-glow glow-bottom-right" />

      {/* =========================
          SECTION 1
      ========================== */}
      <section className="ptl-main-section">

        <div className="ptl-content-shell">

          <div className="ptl-trust-scale-block">

            {/* LEFT CONTENT */}
            <div className="ptl-copy-side">

              <div className="space-y-5">

                <span className="ptl-mini-label">
                  TRUST & SCALE
                </span>

                <h2 className="ptl-main-heading">
                  Built for scale
                  <br />
                  Ready for adoption
                </h2>

                <p className="ptl-main-description">
                  Petals is structured for institutional deployment,
                  future workforce development, AI literacy, smart
                  systems readiness, and repeatable innovation
                  ecosystems across diverse environments.
                </p>

              </div>

            </div>

            {/* RIGHT VISUAL */}
            <div className="ptl-deployment-showcase-container">

              {/* IMAGE */}
              <img
                src={DeploymentShowcase}
                alt="Embedded Systems Infrastructure"
                className="ptl-showcase-image"
              />

              {/* DARK OVERLAY */}
              <div className="ptl-showcase-overlay" />

              {/* GLOW */}
              <div className="ptl-showcase-glow" />

              {/* NOISE */}
              <div className="ptl-showcase-noise" />

              {/* TOP FLOATING CARD */}
              <div className="ptl-floating-card top-card">
                Embedded Systems
              </div>

              {/* BOTTOM FLOATING CARD */}
              <div className="ptl-floating-card bottom-card">
                AI + IoT Infrastructure
              </div>

              {/* BADGE */}
              <span className="ptl-showcase-badge">
                DEPLOYMENT
              </span>

            </div>

          </div>

          {/* METRIC CARDS */}
          <div className="ptl-deployment-metrics-deck">

            {trackingMetrics.map((metric, index) => (
              <div
                key={index}
                className="ptl-metric-card-item"
              >

                <div className="ptl-card-top-line" />

                <h4 className="ptl-metric-title">
                  {metric.label}
                </h4>

                <p className="ptl-metric-description">
                  {metric.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* =========================
          SECTION 2
      ========================== */}
      <section className="ptl-cta-section">

        <div className="ptl-cta-glow" />

        <div className="ptl-conversation-cta-center">

          <span className="ptl-mini-label">
            CONVERSATION
          </span>

          <h2 className="ptl-main-heading text-center">
            Turn your space into
            <br />
            a future-ready learning environment
          </h2>

          <p className="ptl-main-description text-center max-w-[720px]">
            Start with one lab, a smart classroom, an Innovation
            Centers deployment, or a full campus ecosystem.
            Petals will help map the right infrastructure path.
          </p>

          <div className="ptl-action-buttons-group">

            <button className="ptl-btn-action-trigger btn-solid-white">
              Start the Conversation
            </button>

            <button className="ptl-btn-action-trigger btn-outline-dark">
              Review Learning Infrastructure
            </button>

          </div>

        </div>

      </section>

    </div>
  );
}