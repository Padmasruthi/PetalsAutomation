// import { ArrowRight } from 'lucide-react';
// import '../../styles/learningModule.css';

// // Core Hardware Assets Source Map Imports
// import threeInOneBot from '../../assets/images/learningOutcomes/three_in_one_bot.jpg';
// import smartHomePro from '../../assets/images/learningOutcomes/smartHomePro.jpg';
// import marsRoverKit from '../../assets/images/learningOutcomes/marsRoverKit.jpg';
// import IotEdge from '../../assets/images/learningOutcomes/iotEdge.jpg';
// import AIMLKit from '../../assets/images/learningOutcomes/AI-ML_kit.jpg';
// import threeDScholar from '../../assets/images/learningOutcomes/3d_scholar_lms.jpg';

// export default function LearningModules() {

//   const modulesData = [
//     {
//       id: 1,
//       tag: "STUDENT ROBOTICS",
//       subTag: "KINEMATICS",
//       title: "3-in-1 Bot",
//       desc: "A gateway to autonomous mobility where learners build smart vehicles, explore sensors, and understand conditional machine behavior.",
//       isDark: false,
//       image: threeInOneBot
//     },
//     {
//       id: 2,
//       tag: "SMART HOME SYSTEMS",
//       subTag: "SENSOR NETWORKS",
//       title: "Smart Home Pro",
//       desc: "Students learn automation through environmental sensing, device control, energy logic, and connected residential systems.",
//       isDark: false,
//       image: smartHomePro
//     },
//     {
//       id: 3,
//       tag: "ROVER BUILD",
//       subTag: "ATMEGA2560P",
//       title: "Mars Rover Kit",
//       desc: "A rugged exploration platform for motion control, chassis design, obstacle logic, motor drivers, and mission style learning.",
//       isDark: false,
//       image: marsRoverKit
//     },
//     {
//       id: 4,
//       tag: "IOT DASHBOARD",
//       subTag: "ESP32 HYBRID",
//       title: "IoT Edge Kit",
//       desc: "Bridge hardware to cloud dashboards through Wi-Fi telemetry, alerts, live data, and institutional scale IoT experiments.",
//       isDark: false,
//       image: IotEdge
//     },
//     {
//       id: 5,
//       tag: "SCALABLE DEMO",
//       subTag: "CONVNET & K210",
//       title: "AI & ML Edge Kit",
//       desc: "Deploy object recognition, patrol logic, embedded inference, and camera-based AI directly at the device level.",
//       isDark: false,
//       image: AIMLKit
//     },
//     {
//       id: 6,
//       tag: "2D SCHOLAR LMS",
//       subTag: "DIGITAL PEDAGOGY",
//       title: "3D Scholar LMS",
//       desc: "A digital learning layer with immersive models, guided lessons, and pre-build simulations before students touch hardware.",
//       isDark: false,
//       image: threeDScholar
//     }

//   ];

//   return (
//     <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">

//       <div className="text-center space-y-3 mb-16">
//         <span
//           className="text-[15px] font-extrabold tracking-widest uppercase block text-gray-400"   style={{ color: 'var(--ptl-crimson)' }}
//         >
//           APPLIED LEARNING MODULES
//         </span>
//         <h2 className="text-4xl sm:text-5xl lg:text-[54px] ptl-serif-display text-gray-900 leading-tight max-w-3xl mx-auto">
//           Real experiences for real learning outcomes
//         </h2>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
//         {modulesData.map((item) => (
//           <div
//             key={item.id}
//             className={item.isDark ? "ptl-module-card-dark p-6 flex flex-col justify-between group" : "ptl-dynamic-hover-black-card p-6 flex flex-col justify-between group"}
//           >
//             <div className="space-y-5">

//               <div className="ptl-image-container-wrapper w-full aspect-[4/3] flex items-center justify-center p-4">
//                 {item.image ? (
//                   <img
//                     src={item.image}
//                     alt={item.title}
//                     className="max-w-full max-h-full object-contain ptl-image-zoom"
//                     loading="lazy"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center justify-center space-y-2">
//                     <span className="text-sm font-bold tracking-wider text-gray-400 group-hover:text-gray-500 transition-colors duration-200">
//                       Placeholder
//                     </span>
//                     <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-black/5 text-gray-600 group-hover:bg-white/10 group-hover:text-gray-300 transition-all duration-200">
//                       {item.tag}
//                     </span>
//                   </div>
//                 )}
//               </div>

//               <div className="space-y-1">
//                 <span className="ptl-meta-subtag text-[10px] font-bold tracking-widest block uppercase text-gray-400">
//                   {item.subTag}
//                 </span>
//                 <h3 className="ptl-meta-title text-xl font-bold tracking-tight text-gray-900">
//                   {item.title}
//                 </h3>
//               </div>

//               <p className="ptl-meta-desc text-xs sm:text-sm leading-relaxed font-medium text-gray-600">
//                 {item.desc}
//               </p>
//             </div>

//             <div className="pt-6 mt-auto">
//               <button
//                 className="ptl-meta-button inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider pb-1 transition-all duration-200 text-gray-900 border-b border-gray-900"
//               >
//                 <span>{item.isDark ? 'View Platform Architecture' : 'Explore Module'}</span>
//                 <ArrowRight className="w-3.5 h-3.5 ptl-arrow-slide" />
//               </button>
//             </div>

//           </div>
//         ))}
//       </div>

//     </section>
//   );
// }

// import React from "react";
// import { ArrowUpRight } from "lucide-react";
// import "../../styles/learningModule.css";

// import threeInOneBot from "../../assets/images/learningOutcomes/three_in_one_bot.jpg";
// import smartHomePro from "../../assets/images/learningOutcomes/smartHomePro.jpg";
// import marsRoverKit from "../../assets/images/learningOutcomes/marsRoverKit.jpg";
// import IotEdge from "../../assets/images/learningOutcomes/iotEdge.jpg";
// import AIMLKit from "../../assets/images/learningOutcomes/AI-ML_kit.jpg";
// import threeDScholar from "../../assets/images/learningOutcomes/3d_scholar_lms.jpg";

// export default function LearningModules() {
//   const modulesData = [
//     {
//       id: 1,
//       subTag: "KINEMATICS",
//       title: "3-in-1 Bot",
//       desc: "A gateway to autonomous mobility where learners build smart vehicles, explore sensors, and understand conditional machine behavior.",
//       image: threeInOneBot,
//     },
//     {
//       id: 2,
//       subTag: "SENSOR NETWORKS",
//       title: "Smart Home Pro",
//       desc: "Students learn automation through environmental sensing, device control, energy logic, and connected residential systems.",
//       image: smartHomePro,
//     },
//     {
//       id: 3,
//       subTag: "ATMEGA2560P",
//       title: "Mars Rover Kit",
//       desc: "A rugged exploration platform for motion control, chassis design, obstacle logic, motor drivers, and mission style learning.",
//       image: marsRoverKit,
//     },
//     {
//       id: 4,
//       subTag: "ESP32 HYBRID",
//       title: "IoT Edge Kit",
//       desc: "Bridge hardware to cloud dashboards through Wi-Fi telemetry, alerts, live data, and institutional scale IoT experiments.",
//       image: IotEdge,
//     },
//     {
//       id: 5,
//       subTag: "CONVNET & K210",
//       title: "AI & ML Edge Kit",
//       desc: "Deploy object recognition, patrol logic, embedded inference, and camera-based AI directly at the device level.",
//       image: AIMLKit,
//     },
//     {
//       id: 6,
//       subTag: "DIGITAL PEDAGOGY",
//       title: "3D Scholar LMS",
//       desc: "A digital learning layer with immersive models, guided lessons, and pre-build simulations before students touch hardware.",
//       image: threeDScholar,
//     },
//   ];

//   // return (
//   //   <section className="ptl-section-wrapper">
//   //     <div className="text-center space-y-3 mb-16">
//   //       <span className="ptl-eyebrow">APPLIED LEARNING MODULES</span>
//   //       <h2 className="ptl-section-title">
//   //         Real experiences for real learning outcomes
//   //       </h2>
//   //     </div>

//   //     <div className="ptl-grid-container">
//   //       {modulesData.map((item) => (
//   //         <div key={item.id} className="ptl-module-card group">
//   //           <div className="ptl-image-container-wrapper">
//   //             <img
//   //               src={item.image}
//   //               alt={item.title}
//   //               className="ptl-image-zoom"
//   //               loading="lazy"
//   //             />
//   //           </div>

//   //           <div className="ptl-card-content">
//   //             <span className="ptl-meta-subtag">{item.subTag}</span>
//   //             <h3 className="ptl-meta-title">{item.title}</h3>
//   //             <p className="ptl-meta-desc">{item.desc}</p>
//   //           </div>

//   //           <div className="ptl-card-footer">
//   //             <button className="ptl-meta-button">
//   //               <span>Explore Module</span>
//   //               <ArrowUpRight className="w-4 h-4 ptl-arrow-slide" />
//   //             </button>
//   //           </div>
//   //         </div>
//   //       ))}
//   //     </div>

//   //     {/* View More Products CTA */}
//   //     <div className="ptl-cta-wrapper">
//   //       <a href="/products" className="ptl-primary-cta">
//   //         View More Products
//   //       </a>
//   //     </div>
//   //   </section>
//   // );

//   return (
//     <section className="ptl-section-wrapper">
//       <div className="text-center space-y-3 mb-16">
//         <span className="ptl-eyebrow">APPLIED LEARNING MODULES</span>
//         <h2 className="ptl-section-title">
//           Real experiences for real learning outcomes
//         </h2>
//       </div>

//       <div className="ptl-grid-container">
//         {/* Only first 3 cards displayed */}
//         {modulesData.slice(0, 3).map((item) => (
//           <div key={item.id} className="ptl-module-card">
//             <div className="ptl-image-container-wrapper">
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="ptl-image-zoom"
//                 loading="lazy"
//               />
//             </div>

//             <div className="ptl-card-content">
//               <span className="ptl-meta-subtag">{item.subTag}</span>
//               <h3 className="ptl-meta-title">{item.title}</h3>
//               <p className="ptl-meta-desc">{item.desc}</p>
//             </div>

//             <div className="ptl-card-footer">
//               <button className="ptl-meta-button">
//                 <span>Explore Module</span>
//                 <ArrowUpRight className="w-4 h-4 ptl-arrow-slide" />
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="ptl-cta-wrapper">
//         <a href="/products" className="ptl-primary-cta">
//           View More Products
//         </a>
//       </div>
//     </section>
//   );
// }



import React from "react";
import { ArrowUpRight } from "lucide-react";
import "../../styles/learningModule.css";

import threeInOneBot from "../../assets/images/learningOutcomes/three_in_one_bot.jpg";
import smartHomePro from "../../assets/images/learningOutcomes/smartHomePro.jpg";
import marsRoverKit from "../../assets/images/learningOutcomes/marsRoverKit.jpg";
import IotEdge from "../../assets/images/learningOutcomes/iotEdge.jpg";
import AIMLKit from "../../assets/images/learningOutcomes/AI-ML_kit.jpg";
import threeDScholar from "../../assets/images/learningOutcomes/3d_scholar_lms.jpg";

export default function LearningModules() {
  const modulesData = [
    {
      id: 1,
      subTag: "KINEMATICS",
      title: "3-in-1 Bot",
      desc: "A gateway to autonomous mobility where learners build smart vehicles, explore sensors, and understand conditional machine behavior.",
      image: threeInOneBot,
    },
    {
      id: 2,
      subTag: "SENSOR NETWORKS",
      title: "Smart Home Pro",
      desc: "Students learn automation through environmental sensing, device control, energy logic, and connected residential systems.",
      image: smartHomePro,
    },
    {
      id: 3,
      subTag: "ATMEGA2560P",
      title: "Mars Rover Kit",
      desc: "A rugged exploration platform for motion control, chassis design, obstacle logic, motor drivers, and mission style learning.",
      image: marsRoverKit,
    },
    {
      id: 4,
      subTag: "ESP32 HYBRID",
      title: "IoT Edge Kit",
      desc: "Bridge hardware to cloud dashboards through Wi-Fi telemetry, alerts, live data, and institutional scale IoT experiments.",
      image: IotEdge,
    },
    {
      id: 5,
      subTag: "CONVNET & K210",
      title: "AI & ML Edge Kit",
      desc: "Deploy object recognition, patrol logic, embedded inference, and camera-based AI directly at the device level.",
      image: AIMLKit,
    },
    {
      id: 6,
      subTag: "DIGITAL PEDAGOGY",
      title: "3D Scholar LMS",
      desc: "A digital learning layer with immersive models, guided lessons, and pre-build simulations before students touch hardware.",
      image: threeDScholar,
    },
  ];

  // return (
  //   <section className="ptl-section-wrapper">
  //     <div className="text-center space-y-3 mb-16">
  //       <span className="ptl-eyebrow">APPLIED LEARNING MODULES</span>
  //       <h2 className="ptl-section-title">
  //         Real experiences for real learning outcomes
  //       </h2>
  //     </div>

  //     <div className="ptl-grid-container">
  //       {modulesData.map((item) => (
  //         <div key={item.id} className="ptl-module-card group">
  //           <div className="ptl-image-container-wrapper">
  //             <img
  //               src={item.image}
  //               alt={item.title}
  //               className="ptl-image-zoom"
  //               loading="lazy"
  //             />
  //           </div>

  //           <div className="ptl-card-content">
  //             <span className="ptl-meta-subtag">{item.subTag}</span>
  //             <h3 className="ptl-meta-title">{item.title}</h3>
  //             <p className="ptl-meta-desc">{item.desc}</p>
  //           </div>

  //           <div className="ptl-card-footer">
  //             <button className="ptl-meta-button">
  //               <span>Explore Module</span>
  //               <ArrowUpRight className="w-4 h-4 ptl-arrow-slide" />
  //             </button>
  //           </div>
  //         </div>
  //       ))}
  //     </div>

  //     {/* View More Products CTA */}
  //     <div className="ptl-cta-wrapper">
  //       <a href="/products" className="ptl-primary-cta">
  //         View More Products
  //       </a>
  //     </div>
  //   </section>
  // );

  return (
    <section className="ptl-section-wrapper">
      <div className="text-center space-y-3 mb-16">
        <span className="ptl-eyebrow">APPLIED LEARNING MODULES</span>
        <h2 className="ptl-section-title">
          Real experiences for real learning outcomes
        </h2>
      </div>

      <div className="ptl-grid-container">
        {/* Only first 3 cards displayed */}
        {/* {modulesData.slice(0, 3).map((item) => (
          <div key={item.id} className="ptl-module-card">
            <div className="ptl-image-container-wrapper">
              <img
                src={item.image}
                alt={item.title}
                className="ptl-image-zoom"
                loading="lazy"
              />
            </div>

            <div className="ptl-card-content">
              <span className="ptl-meta-subtag">{item.subTag}</span>
              <h3 className="ptl-meta-title">{item.title}</h3>
              <p className="ptl-meta-desc">{item.desc}</p>
            </div>

            <div className="ptl-card-footer">
              <button className="ptl-meta-button">
                <span>Explore Module</span>
                <ArrowUpRight className="w-4 h-4 ptl-arrow-slide" />
              </button>
            </div>
          </div>
        ))} */}
        {modulesData.slice(0, 3).map((item) => (
          <div key={item.id} className="ptl-module-card">
            {/* Image Section */}
            <div className="ptl-image-container-wrapper">
              <img
                src={item.image}
                alt={item.title}
                className="ptl-image-zoom"
                loading="lazy"
              />
            </div>

            {/* Content Section (Crimson Background) */}
            <div className="ptl-card-content">
              <span className="ptl-meta-subtag-white">{item.subTag}</span>
              <h3 className="ptl-meta-title-white">{item.title}</h3>
              <p className="ptl-meta-desc-white">{item.desc}</p>

              <div className="ptl-card-footer">
                <button className="ptl-meta-button-white">
                  <span>Explore Module</span>
                  <ArrowUpRight className="w-4 h-4 ptl-arrow-slide" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="ptl-cta-wrapper">
        <button
          type="button"
          className="ptl-primary-cta"
          onClick={() => {
            // Your action here
            // navigate("/products");
            // or window.location.href = "/products";
          }}
        >
          View More Products
        </button>
      </div>
    </section>
  );
}