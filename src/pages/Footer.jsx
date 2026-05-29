import '../styles/footer.css';
import logo from '../assets/images/logo/petals_logo.png';

export default function Footer() {

  const ecosystemLinks = [
    'AIOTIX Platform',
    'Learning Infrastructure',
    'Student Journey',
    'Learning Stack'
  ];

  const deploymentLinks = [
    'Organizations & Campuses',
    'Innovation Centers Labs',
    'Higher Education'
  ];

  const companyLinks = [
    'About',
    'Careers',
    'Contact'
  ];

  return (
    <footer className="ptl-footer-wrapper">

      <div className="ptl-footer-grid-overlay" />

      <div className="ptl-footer-container">

        <div className="ptl-footer-main-layout">

          <div className="ptl-footer-brand-block">

            <div className="ptl-footer-logo-row">

              <img
                src={logo}
                alt="Petals Automation"
                className="ptl-footer-logo"
              />

            </div>

            <p className="ptl-footer-brand-description">
              Vertically integrated learning infrastructure
              for emerging technologies, applied learning,
              and future industries.
            </p>

          </div>

          <div className="ptl-footer-navigation-area">

            <div className="ptl-footer-column">

              <h4 className="ptl-footer-column-heading">
                Ecosystem
              </h4>

              <ul className="ptl-footer-links-list">

                {ecosystemLinks.map((item, index) => (
                  <li key={index}>
                    <a href="/" className="ptl-footer-link">
                      {item}
                    </a>
                  </li>
                ))}

              </ul>

            </div>

            <div className="ptl-footer-column">

              <h4 className="ptl-footer-column-heading">
                Deployments
              </h4>

              <ul className="ptl-footer-links-list">

                {deploymentLinks.map((item, index) => (
                  <li key={index}>
                    <a href="/" className="ptl-footer-link">
                      {item}
                    </a>
                  </li>
                ))}

              </ul>

            </div>

            <div className="ptl-footer-column">

              <h4 className="ptl-footer-column-heading">
                Company
              </h4>

              <ul className="ptl-footer-links-list">

                {companyLinks.map((item, index) => (
                  <li key={index}>
                    <a href="/" className="ptl-footer-link">
                      {item}
                    </a>
                  </li>
                ))}

              </ul>

            </div>

          </div>

        </div>

        <div className="ptl-footer-bottom-strip">

          <span className="ptl-footer-copyright">
            Petals Automation © 2026
          </span>

        </div>

      </div>

    </footer>
  );
}