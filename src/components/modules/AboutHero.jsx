// import { Rocket, Globe, Award, GraduationCap, Heart, Leaf } from "lucide-react";
// import "../../styles/aboutus.css";
// import officeImg from "../../assets/images/aboutus/aboutus-hero.jpg";
// import globalFootprintImg from "../../assets/images/aboutus/globalFootprint_img.webp";

// export default function AboutHero({ revealRef }) {
//   const systemStats = [
//     { value: "2+", label: "Years deploying ecosystems" },
//     { value: "20+", label: "Experts across AI & IoT" },
//     { value: "100K+", label: "Learners engaged" },
//     { value: "15+", label: "Countries reached" },
//   ];

//   return (
//     <div className="w-full space-y-32 lg:space-y-44">
//       {/* HERO SECTION */}
//       <div
//         ref={revealRef}
//         className="ptl-reveal-node ptl-about-hero-grid grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start pt-8"
//       >
//         {/* LEFT CONTENT */}
//         <div className="lg:col-span-7 space-y-8">
//           <div className="space-y-5">
//             <span className="ptl-about-mini-label">ABOUT PETALS</span>

//             <div className="ptl-about-title-wrap">
//               <div className="ptl-title-glow"></div>

//               <h3 className="ptl-hero-title text-3xl sm:text-6xl xl:text-6xl">
//                 Building the Infrastructure
//                 <br />
//                 of Tomorrow
//               </h3>
//             </div>
//           </div>

//           <div className="ptl-editorial-content ptl-about-editorial space-y-6 text-base sm:text-lg font-medium max-w-2xl leading-relaxed">
//             <p className="text-gray-900 font-semibold text-lg sm:text-xl">
//               Petals Automation is a technology-driven organisation building
//               future-ready ecosystems across AI, IoT, Robotics, Automation, and
//               Applied Engineering.
//             </p>

//             <p>
//               We empower institutions through a seamless combination of advanced
//               infrastructure, digital platforms, hands-on learning environments,
//               industry enablement, and continuous support. By connecting
//               technology, innovation, and real-world applications, we help
//               create capabilities that align with the evolving needs of modern
//               industries.
//             </p>

//             <p>
//               At Petals, we believe learning is most impactful when innovation,
//               experimentation, and practical engineering come together to
//               prepare the next generation of talent for the future.
//             </p>
//           </div>
//         </div>

//         {/* RIGHT IMAGE */}
//         <div className="lg:col-span-5 w-full flex justify-center lg:justify-end lg:sticky lg:top-36">
//           <div className="ptl-about-image-shell">
//             <div className="ptl-about-image-orb ptl-about-image-orb-one"></div>
//             <div className="ptl-about-image-orb ptl-about-image-orb-two"></div>

//             <div className="ptl-image-frame">
//               <img
//                 src={officeImg}
//                 alt="Petals Automation Office"
//                 className="ptl-about-office-image"
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* VISION & MISSION */}
//       <div
//         ref={revealRef}
//         className="ptl-reveal-node grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 w-full"
//       >
//         {/* VISION */}
//         <div className="ptl-about-vm-card">
//           <div className="ptl-about-vm-topline"></div>
//           <div className="ptl-vm-index"></div>

//           <div className="ptl-about-vm-glow"></div>

//           <div className="space-y-5 relative z-10">
//             <h2 className="text-4xl sm:text-5xl">Vision</h2>

//             <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
//               To architect a future-ready STEM and Integrated Learning Ecosystem
//               that democratises robotics education across every institution,
//               from urban centres to rural heartlands. it.
//             </p>
//             <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
//               By fusing hands-on hardware with a sophisticated digital
//               environment, we aim to transform classrooms into centres of
//               innovation where students move beyond theory to become
//               instinctive, real-world problem solvers.
//             </p>
//             <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
//               Our vision is to make technical mastery simple and accessible,
//               ensuring every learner is equipped with the adaptive mindset
//               required to lead in a rapidly evolving global landscape.
//             </p>
//           </div>
//         </div>

//         {/* MISSION */}
//         <div className="ptl-about-vm-card">
//           <div className="ptl-about-vm-topline"></div>

//           <div className="ptl-about-vm-glow"></div>

//           <div className="space-y-5 relative z-10">
//             <h2 className="text-4xl sm:text-5xl">Mission</h2>

//             <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
//               We are dedicated to revolutionising the educational landscape by
//               deploying an integrated STEM and learning ecosystem that
//               transforms traditional classrooms into dynamic laboratories of
//               innovation.
//             </p>
//             <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
//               By bridging our advanced robotics and IoT kits with
//               professional-grade software platforms, we equip students with
//               essential coding and design-thinking skills while empowering
//               educators with targeted training and multilingual resources.
//             </p>
//             <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
//               We are committed to delivering affordable, easy-to-implement
//               solutions that ensure impactful technical education is accessible
//               to all, fostering the next generation of global innovators and
//               leaders.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* CORE VALUES SECTION */}

//       <div
//         ref={revealRef}
//         className="ptl-reveal-node ptl-about-core-values-section w-full py-16"
//       >
//         <div className="text-center mb-12">
//           <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-slate-900">
//             Core Values
//           </h2>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
//           {[
//             { title: "Innovation First", icon: Rocket },
//             { title: "Accessibility for All", icon: Globe },
//             { title: "Quality Without Compromise", icon: Award },
//             { title: "Student-Centered", icon: GraduationCap },
//             { title: "Educator Empowerment", icon: Heart },
//           ].map((value, idx) => (
//             <div key={idx} className="ptl-cv-card group">
//               <div className="ptl-cv-icon-wrap">
//                 <value.icon className="w-6 h-6" />
//               </div>
//               <h3 className="text-sm font-bold text-slate-800 leading-tight">
//                 {value.title}
//               </h3>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* WHY PETALS EXISTS */}
//       {/* <div
//         ref={revealRef}
//         className="ptl-reveal-node ptl-about-discovery-section"
//       > */}

//       <div
//         ref={revealRef}
//         className="ptl-reveal-node from-left grid md:grid-cols-2 gap-20 items-center"
//       >
//         <div className="max-w-3xl mx-auto text-center space-y-6">
//           {/* <span className="ptl-about-mini-label justify-center">
//             WHY PETALS EXISTS
//           </span> */}

//           {/* <h2 className="ptl-about-discovery-title text-4xl sm:text-5xl lg:text-6xl">
//             Why Petals exists
//           </h2> */}
//           <h2 className="text-6xl font-serif leading-tight border-l-4 border-ptl-crimson pl-8">
//             Why Petals exists
//           </h2>

//           <div className="space-y-4 text-base sm:text-lg leading-relaxed">
//             <p>
//               Technology is evolving faster than traditional systems can adapt.
//               Standalone tools and fragmented solutions rarely create lasting
//               impact. Petals exists to bridge this gap by creating integrated
//               environments where infrastructure, industry expertise, and
//               emerging solutions come together to build future-ready
//               capabilities.
//             </p>
//           </div>
//         </div>

//         {/* CONNECTED SYSTEMS */}
//         {/* <div className="ptl-about-connected-block"> */}
//         <div
//           ref={revealRef}
//           className="ptl-reveal-node from-bottom bg-slate-900 text-white p-16 rounded-3xl mt-20"
//         >
//           <div className="max-w-3xl mx-auto text-center space-y-6">
//             <h2 className="ptl-about-discovery-title text-4xl sm:text-5xl lg:text-6xl leading-tight">
//               One Ecosystem, Built to Grow
//             </h2>

//             <p className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
//               Petals integrates technology, enablement and long-term support
//               into ecosystems designed for lasting adoption — ensuring every
//               institution is built for whatever comes next.
//             </p>
//           </div>

//           {/* STATS */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full max-w-[1240px] mx-auto">
//             {systemStats.map((stat, idx) => (
//               <div key={idx} className="ptl-about-stat-card group">
//                 <div className="ptl-about-stat-border"></div>

//                 <div className="ptl-about-stat-inner">
//                   <span className="ptl-about-stat-value">{stat.value}</span>

//                   <p className="ptl-about-stat-label">{stat.label}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* GLOBAL FOOTPRINT SECTION */}
//       <div
//         ref={revealRef}
//         className="ptl-reveal-node ptl-global-footprint-section"
//       >
//         {/* LEFT VISUAL */}
//         <div className="ptl-global-footprint-visual">
//           <div className="ptl-global-footprint-image-wrap">
//             <div className="ptl-global-footprint-image-reveal"></div>

//             {/* POINTERS */}
//             <div className="ptl-map-pointer ptl-map-pointer-one">
//               <span></span>
//             </div>

//             <div className="ptl-map-pointer ptl-map-pointer-two">
//               <span></span>
//             </div>

//             <div className="ptl-map-pointer ptl-map-pointer-three">
//               <span></span>
//             </div>

//             <div className="ptl-map-pointer ptl-map-pointer-four">
//               <span></span>
//             </div>

//             <img
//               src={globalFootprintImg}
//               alt="Global Footprint Map"
//               className="ptl-global-footprint-image"
//               loading="lazy"
//             />
//           </div>
//         </div>

//         {/* RIGHT CONTENT */}
//         <div className="ptl-global-footprint-content">
//           <span className="ptl-about-mini-label">GLOBAL FOOTPRINT</span>

//           <h2 className="ptl-global-footprint-title">
//             Growing across institutions and emerging ecosystems
//           </h2>

//           <div className="ptl-editorial-content text-base sm:text-lg font-medium leading-relaxed max-w-2xl">
//             <p>
//               Our experience isn’t built in boardrooms — it’s built on the
//               ground. Through real deployments, educator enablement and hands-on
//               implementation, Petals has developed a unique understanding of
//               what truly creates connected, lasting environments.
//             </p>
//           </div>

//           {/* <div className="ptl-global-footprint-divider">
//             <h3>Built by practitioners</h3>

//             <p className="ptl-editorial-content">
//               20+ experts across AI, IoT, automation and deployment contribute
//               to evolving ecosystems.
//             </p>
//           </div> */}
//         </div>
//       </div>
//     </div>
//   );
// }


import '../../styles/aboutus.css';
import {
  Rocket,
  Globe,
  BadgeCheck,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";
import officeImg from '../../assets/images/aboutus/aboutus-hero.jpg';
import globalFootprintImg from '../../assets/images/aboutus/globalFootprint_img.webp';
import vision from '../../assets/images/aboutus/vision.jpg';
import mission from '../../assets/images/aboutus/mission.jpg';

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

            <span className="ptl-about-mini-label  pt-15">
              ABOUT PETALS
            </span>

            <div className="ptl-about-title-wrap">

              <div className="ptl-title-glow"></div>

              <h3 className="ptl-hero-title text-3xl sm:text-6xl xl:text-6xl">
                Building the Infrastructure
                <br />
                of Tomorrow
              </h3>

            </div>

          </div>

          <div className="ptl-editorial-content ptl-about-editorial space-y-6 text-base sm:text-lg font-medium max-w-2xl leading-relaxed">

            <p className="text-gray-900 font-semibold text-lg sm:text-xl">
              Petals Automation is a technology-driven organisation building future-ready ecosystems across AI, IoT, Robotics, Automation, and Applied Engineering.
            </p>

            <p>
              We empower institutions through a seamless combination of advanced infrastructure, digital platforms, hands-on learning environments, industry enablement, and continuous support. By connecting technology, innovation, and real-world applications, we help create capabilities that align with the evolving needs of modern industries.
            </p>

            <p>
              At Petals, we believe learning is most impactful when innovation, experimentation, and practical engineering come together to prepare the next generation of talent for the future.
            </p>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="lg:col-span-5 w-full flex justify-center lg:justify-end lg:sticky lg:top-36">
          <div className="ptl-about-image-shell">
            <div className="ptl-about-image-orb ptl-about-image-orb-one"></div>
            <div className="ptl-about-image-orb ptl-about-image-orb-two"></div>

            <div className="ptl-image-frame">
              <img
                src={officeImg}
                alt="Petals Automation Office"
                className="ptl-about-office-image"
              />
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
              Vision
            </h2>

            <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
              To architect a future-ready STEM and Integrated Learning Ecosystem that democratises robotics education across every institution, from urban centres to rural heartlands.
            </p>
            <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
              By fusing hands-on hardware with a sophisticated digital environment, we aim to transform classrooms into centres of innovation where students move beyond theory to become instinctive, real-world problem solvers.            </p>
            <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
              Our vision is to make technical mastery simple and accessible, ensuring every learner is equipped with the adaptive mindset required to lead in a rapidly evolving global landscape.            </p>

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
              We are dedicated to revolutionising the educational landscape by deploying an integrated STEM and learning ecosystem that transforms traditional classrooms into dynamic laboratories of innovation.
            </p>
            <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
              By bridging our advanced robotics and IoT kits with professional-grade software platforms, we equip students with essential coding and design-thinking skills while empowering educators with targeted training and multilingual resources.
            </p>
            <p className="ptl-editorial-content text-base sm:text-lg leading-relaxed max-w-xl">
              We are committed to delivering affordable, easy-to-implement solutions that ensure impactful technical education is accessible to all, fostering the next generation of global innovators and leaders.
            </p>

          </div>

        </div>

      </div>

      {/* CORE VALUES */}
      <div
        ref={revealRef}
        className="ptl-reveal-node ptl-core-values-section"
      >

        <h2 className="ptl-about-discovery-title text-center text-4xl sm:text-5xl">
          Our Core Values
        </h2>

        <div className="ptl-core-line">

          <div className="ptl-core-item">
            <div className="ptl-core-circle">
              <Rocket size={24} />
            </div>
            <h4>Innovation First</h4>
          </div>

          <div className="ptl-core-item">
            <div className="ptl-core-circle">
              <Globe size={24} />
            </div>
            <h4>Accessibility for All</h4>
          </div>

          <div className="ptl-core-item">
            <div className="ptl-core-circle">
              <BadgeCheck size={24} />
            </div>
            <h4>Quality Without Compromise</h4>
          </div>

          <div className="ptl-core-item">
            <div className="ptl-core-circle">
              <GraduationCap size={24} />
            </div>
            <h4>Student-Centered</h4>
          </div>

          <div className="ptl-core-item">
            <div className="ptl-core-circle">
              <HeartHandshake size={24} />
            </div>
            <h4>Educator Empowerment</h4>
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
          {/* 
          <div className="ptl-global-footprint-divider">

            <h3>
              Built by practitioners
            </h3>

            <p className="ptl-editorial-content">
              20+ experts across AI, IoT, automation and deployment contribute to evolving ecosystems.
            </p>

          </div> */}

        </div>

      </div>

    </div>
  );
}