import { ArrowRight } from 'lucide-react';
import '../../styles/learningModule.css';

// Core Hardware Assets Source Map Imports
import threeInOneBot from '../../assets/images/learningOutcomes/three_in_one_bot.jpg';
import smartHomePro from '../../assets/images/learningOutcomes/smartHomePro.jpg';
import marsRoverKit from '../../assets/images/learningOutcomes/marsRoverKit.jpg';
import IotEdge from '../../assets/images/learningOutcomes/iotEdge.jpg';
import AIMLKit from '../../assets/images/learningOutcomes/AI-ML_kit.jpg';
import threeDScholar from '../../assets/images/learningOutcomes/3d_scholar_lms.jpg';

export default function LearningModules() {
  
  // Clean Data Array (Without inline layout structural background property parameters)
  const modulesData = [
    {
      id: 1,
      tag: "STUDENT ROBOTICS",
      subTag: "KINEMATICS",
      title: "3-in-1 Bot",
      desc: "A gateway to autonomous mobility where learners build smart vehicles, explore sensors, and understand conditional machine behavior.",
      isDark: false,
      image: threeInOneBot
    },
    {
      id: 2,
      tag: "SMART HOME SYSTEMS",
      subTag: "SENSOR NETWORKS",
      title: "Smart Home Pro",
      desc: "Students learn automation through environmental sensing, device control, energy logic, and connected residential systems.",
      isDark: false,
      image: smartHomePro
    },
    {
      id: 3,
      tag: "ROVER BUILD",
      subTag: "ATMEGA2560P",
      title: "Mars Rover Kit",
      desc: "A rugged exploration platform for motion control, chassis design, obstacle logic, motor drivers, and mission style learning.",
      isDark: false,
      image: marsRoverKit
    },
    {
      id: 4,
      tag: "IOT DASHBOARD",
      subTag: "ESP32 HYBRID",
      title: "IoT Edge Kit",
      desc: "Bridge hardware to cloud dashboards through Wi-Fi telemetry, alerts, live data, and institutional scale IoT experiments.",
      isDark: false,
      image: IotEdge
    },
    {
      id: 5,
      tag: "SCALABLE DEMO",
      subTag: "CONVNET & K210",
      title: "AI & ML Edge Kit",
      desc: "Deploy object recognition, patrol logic, embedded inference, and camera-based AI directly at the device level.",
      isDark: false,
      image: AIMLKit
    },
    {
      id: 6,
      tag: "2D SCHOLAR LMS",
      subTag: "DIGITAL PEDAGOGY",
      title: "3D Scholar LMS",
      desc: "A digital learning layer with immersive models, guided lessons, and pre-build simulations before students touch hardware.",
      isDark: false,
      image: threeDScholar
    }

  ];

  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
      
      {/* SECTION MAIN TITLE REGION PACK */}
      <div className="text-center space-y-3 mb-16">
        <span 
          className="text-[11px] font-extrabold tracking-widest uppercase block text-gray-400"
        >
          APPLIED LEARNING MODULES
        </span>
        <h2 className="text-4xl sm:text-5xl lg:text-[54px] ptl-serif-display text-gray-900 leading-tight max-w-3xl mx-auto">
          Real experiences for real learning outcomes
        </h2>
      </div>

      {/* CORE 3-COLUMN RESPONSIVE LAYOUT GRID MESH */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {modulesData.map((item) => (
          <div
            key={item.id}
            className={item.isDark ? "ptl-module-card-dark p-6 flex flex-col justify-between group" : "ptl-dynamic-hover-black-card p-6 flex flex-col justify-between group"}
          >
            {/* Top Layout Content Bracket */}
            <div className="space-y-5">
              
              {/* Card Aspect Media Container Area - Clean Without Inline Colored Attributes */}
              <div className="ptl-image-container-wrapper w-full aspect-[4/3] flex items-center justify-center p-4">
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="max-w-full max-h-full object-contain ptl-image-zoom" 
                    loading="lazy"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <span className="text-sm font-bold tracking-wider text-gray-400 group-hover:text-gray-500 transition-colors duration-200">
                      Placeholder
                    </span>
                    <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-black/5 text-gray-600 group-hover:bg-white/10 group-hover:text-gray-300 transition-all duration-200">
                      {item.tag}
                    </span>
                  </div>
                )}
              </div>

              {/* Badges/Category Section Mapping */}
              <div className="space-y-1">
                <span className="ptl-meta-subtag text-[10px] font-bold tracking-widest block uppercase text-gray-400">
                  {item.subTag}
                </span>
                <h3 className="ptl-meta-title text-xl font-bold tracking-tight text-gray-900">
                  {item.title}
                </h3>
              </div>

              {/* Informative Description Stream Block */}
              <p className="ptl-meta-desc text-xs sm:text-sm leading-relaxed font-medium text-gray-600">
                {item.desc}
              </p>
            </div>

            {/* Bottom Interaction Router Node Trigger */}
            <div className="pt-6 mt-auto">
              <button 
                className="ptl-meta-button inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider pb-1 transition-all duration-200 text-gray-900 border-b border-gray-900"
              >
                <span>{item.isDark ? 'View Platform Architecture' : 'Explore Module'}</span>
                <ArrowRight className="w-3.5 h-3.5 ptl-arrow-slide" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}