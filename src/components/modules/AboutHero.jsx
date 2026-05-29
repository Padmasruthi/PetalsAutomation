import '../../styles/aboutus.css';
import officeImg from '../../assets/images/aboutus/petals_office_image.webp';
import globalFootprintImg from '../../assets/images/aboutus/globalFootprint_img.webp';

export default function AboutHero({ revealRef }) {

  const systemStats = [
    { value: "2+", label: "Years deploying ecosystems" },
    { value: "20+", label: "Experts across AI & IoT" },
    { value: "100K+", label: "Learners engaged" },
    { value: "15+", label: "Countries reached" }
  ];

  return (
    <div className="w-full space-y-32 lg:space-y-44">

      {/* HERO SECTION */}
      <div
        ref={revealRef}
        className="ptl-reveal-node ptl-about-hero-grid grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start pt-8"
      >

        {/* LEFT CONTENT */}
        <div className="lg:col-span-7 space-y-8">

          <div className="space-y-5">

            <span className="ptl-about-mini-label">
              ABOUT PETALS
            </span>

            <div className="ptl-about-title-wrap">

              <div className="ptl-title-glow"></div>

              <h1 className="ptl-hero-title text-5xl sm:text-6xl xl:text-7xl">
                Building connected
                <br />
                ecosystems
              </h1>

            </div>

          </div>

          <div className="ptl-editorial-content ptl-about-editorial space-y-6 text-base sm:text-lg font-medium max-w-2xl leading-relaxed">

            <p className="text-gray-900 font-semibold text-lg sm:text-xl">
              Petals Automation is a technology and infrastructure company creating connected environments for AI, IoT, automation, robotics and applied engineering.
            </p>

            <p>
              Through integrated ecosystems combining infrastructure, digital platforms, enablement and long-term support, Petals helps institutions build capability aligned with evolving industries.
            </p>

            <p>
              We approach education as a connected system where experimentation, engineering workflows and emerging technologies converge into workforce readiness.
            </p>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="lg:col-span-5 w-full flex justify-center lg:justify-end lg:sticky lg:top-36">

          <div className="ptl-about-image-shell">

            <div className="ptl-about-image-orb ptl-about-image-orb-one"></div>
            <div className="ptl-about-image-orb ptl-about-image-orb-two"></div>

            <div className="ptl-about-image-border"></div>

            <div className="ptl-image-frame ptl-about-image-frame group">

              <img
                src={officeImg}
                alt="Petals Automation Office"
                className="ptl-about-office-image"
              />

              <div className="ptl-about-image-overlay"></div>

            </div>

          </div>

        </div>

      </div>

      {/* VISION & MISSION */}
      <div
        ref={revealRef}
        className="ptl-reveal-node grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 w-full"
      >

        {/* VISION */}
        <div className="ptl-about-vm-card">

          <div className="ptl-about-vm-topline"></div>

          <div className="ptl-about-vm-glow"></div>

          <div className="space-y-5 relative z-10">

            <h2 className="text-4xl sm:text-5xl">
              Our vision
            </h2>

            <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
              We envision a future where access to emerging technologies is not limited by geography, infrastructure, or background. Learners should engage with the systems shaping industry before entering it.
            </p>

          </div>

        </div>

        {/* MISSION */}
        <div className="ptl-about-vm-card">

          <div className="ptl-about-vm-topline"></div>

          <div className="ptl-about-vm-glow"></div>

          <div className="space-y-5 relative z-10">

            <h2 className="text-4xl sm:text-5xl">
              Our mission
            </h2>

            <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
              Build connected ecosystems combining infrastructure, technology, enablement and long-term support so experimentation becomes capability and capability becomes impact.
            </p>

          </div>

        </div>

      </div>

      {/* WHY PETALS EXISTS */}
      <div
        ref={revealRef}
        className="ptl-reveal-node ptl-about-discovery-section"
      >

        <div className="max-w-3xl mx-auto text-center space-y-6">

          <span className="ptl-about-mini-label justify-center">
            WHY PETALS EXISTS
          </span>

          <h2 className="ptl-about-discovery-title text-4xl sm:text-5xl lg:text-6xl">
            Why Petals exists
          </h2>

          <div className="space-y-4 text-base sm:text-lg leading-relaxed">

            <p>
              Technology is evolving faster than traditional learning environments. Fragmented tools and isolated deployments rarely create lasting capability.
            </p>

            <p>
              Petals was built around a different belief: capability develops through experimentation, iteration and systems thinking.
            </p>

          </div>

        </div>

        {/* CONNECTED SYSTEMS */}
        <div className="ptl-about-connected-block">

          <div className="max-w-3xl mx-auto text-center space-y-6">

            <h2 className="ptl-about-discovery-title text-4xl sm:text-5xl lg:text-6xl leading-tight">
              More than products.
              <br />
              Connected systems.
            </h2>

            <p className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Petals integrates infrastructure, technology, enablement and support into ecosystems designed for long-term adoption rather than short-term deployment.
            </p>

          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full max-w-[1240px] mx-auto">

            {systemStats.map((stat, idx) => (

              <div
                key={idx}
                className="ptl-about-stat-card group"
              >

                <div className="ptl-about-stat-border"></div>

                <div className="ptl-about-stat-inner">

                  <span className="ptl-about-stat-value">
                    {stat.value}
                  </span>

                  <p className="ptl-about-stat-label">
                    {stat.label}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* GLOBAL FOOTPRINT SECTION */}
      <div
        ref={revealRef}
        className="ptl-reveal-node ptl-global-footprint-section"
      >

        {/* LEFT VISUAL */}
        <div className="ptl-global-footprint-visual">

          <div className="ptl-global-footprint-image-wrap">

            <div className="ptl-global-footprint-image-reveal"></div>

            {/* POINTERS */}
            <div className="ptl-map-pointer ptl-map-pointer-one">
              <span></span>
            </div>

            <div className="ptl-map-pointer ptl-map-pointer-two">
              <span></span>
            </div>

            <div className="ptl-map-pointer ptl-map-pointer-three">
              <span></span>
            </div>

            <div className="ptl-map-pointer ptl-map-pointer-four">
              <span></span>
            </div>

            <img
              src={globalFootprintImg}
              alt="Global Footprint Map"
              className="ptl-global-footprint-image"
              loading="lazy"
            />

          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="ptl-global-footprint-content">

          <span className="ptl-about-mini-label">
            GLOBAL FOOTPRINT
          </span>

          <h2 className="ptl-global-footprint-title">
            Growing across institutions and emerging ecosystems
          </h2>

          <div className="ptl-editorial-content text-base sm:text-lg font-medium leading-relaxed max-w-2xl">

            <p>
              Experience across deployments, educator enablement and implementation shapes how Petals builds connected environments.
            </p>

          </div>

          <div className="ptl-global-footprint-divider">

            <h3>
              Built by practitioners
            </h3>

            <p className="ptl-editorial-content">
              20+ experts across AI, IoT, automation and deployment contribute to evolving ecosystems.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}