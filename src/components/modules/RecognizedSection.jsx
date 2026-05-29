import '../../styles/recognized.css';

import recogOne from '../../assets/images/recognize/recog1.webp';
import recogTwo from '../../assets/images/recognize/recog2.webp';
import recogThree from '../../assets/images/recognize/recog3.png';
import recogFour from '../../assets/images/recognize/recog4.webp';
import recogFive from '../../assets/images/recognize/recog5.webp';
import recogSix from '../../assets/images/recognize/recog6.png';
import recogSeven from '../../assets/images/recognize/recog7.png';

export default function RecognizedSection() {

  const recognizedLogos = [
    { image: recogOne, alt: 'DIDAC India' },
    { image: recogTwo, alt: 'GeM' },
    { image: recogThree, alt: 'STEM Accredited' },
    { image: recogFour, alt: 'ISO Certification' },
    { image: recogFive, alt: 'MSME' },
    { image: recogSix, alt: 'Startup India' },
    { image: recogSeven, alt: 'Innovation Partner' }
  ];

  return (
    <section className="ptl-recognized-section">
      <div className="ptl-recognized-container">

        {/* HEADER BLOCK */}
        <div className="ptl-recognized-heading-wrap">
          <span className="ptl-section-mini-label">
            TRUSTED ECOSYSTEM
          </span>
          <h2 className="ptl-recognized-heading">
            Recognized By
          </h2>
        </div>

        {/* INFINITE MARQUEE CAROUSEL TRACK */}
        <div className="ptl-recognition-marquee">

          {/* Duplicated Map Layer Track for Endless Loop Simulation */}
          <div className="ptl-marquee-track">
            {[...recognizedLogos, ...recognizedLogos, ...recognizedLogos].map((logo, index) => (
              <div
                className="ptl-logo-item"
                key={`${logo.alt}-${index}`}
              >
                <img
                  src={logo.image}
                  alt={logo.alt}
                  className="ptl-recognition-image"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}