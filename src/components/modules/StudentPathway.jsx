import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import '../../styles/studentPathway.css';

export default function StudentPathway() {
  const scrollContainerRef = useRef(null);

  // Purely parsed layout data array structure matching Screenshot (213) perfectly
  const pathwaySteps = [
    {
      id: "01",
      title: "Beginner",
      desc: "Safe exploration, tactile kits, guided discovery, and confidence with components."
    },
    {
      id: "02",
      title: "STEM Foundations",
      desc: "Mechanics, circuits, sensors, logic, and scientific reasoning become visible."
    },
    {
      id: "03",
      title: "Robotics",
      desc: "Movement, control, chassis systems, obstacle logic, and autonomous behavior."
    },
    {
      id: "04",
      title: "IoT Systems",
      desc: "Telemetry, cloud dashboards, alerts, networks, and device-to-data thinking."
    },
    {
      id: "05",
      title: "Embedded AI",
      desc: "Camera models, object recognition, edge inference, and applied machine learning."
    },
    {
      id: "06",
      title: "Edge Computing",
      desc: "Local compute, latency-aware systems, device orchestration, and data pipelines."
    },
    {
      id: "07",
      title: "Smart Systems",
      desc: "Industrial protocols, simulation zones, dashboards, and cyber-physical systems."
    },
    {
      id: "08",
      title: "Industry 5.0",
      desc: "Human-machine collaboration, creativity, automation ethics, and workforce readiness."
    }
  ];

  // Micro navigation engine tracking layout shifts smoothly
  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320; 
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 overflow-hidden">
      
      {/* SECTION HEADER CONTROL CLUSTER */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
        <div className="space-y-3 max-w-3xl">
          <span className="text-[11px] font-extrabold tracking-widest uppercase block text-red-500">
            STUDENT JOURNEY
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-[54px] ptl-serif-display text-gray-900 leading-tight">
            A visible pathway from curiosity to capability
          </h2>
          <p className="text-sm sm:text-base text-gray-500 max-w-2xl font-medium leading-relaxed">
            Each stage adds a new layer of confidence: science foundations, building, coding, sensing, connecting, inference, automation, and industrial collaboration.
          </p>
        </div>

        {/* CONTROLS ACCELERATOR ARROWS */}
        <div className="hidden sm:flex items-center space-x-3">
          <button 
            onClick={() => handleScroll('left')}
            className="p-3 rounded-full border border-gray-200 hover:border-gray-900 bg-white text-gray-700 hover:text-gray-900 transition-all active:scale-95"
            aria-label="Scroll Left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => handleScroll('right')}
            className="p-3 rounded-full border border-gray-200 hover:border-gray-900 bg-white text-gray-700 hover:text-gray-900 transition-all active:scale-95"
            aria-label="Scroll Right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* CORE HORIZONTAL TIMELINE WORKSPACE FRAMEWORK */}
      <div className="relative w-full">
        {/* Connection Horizontal String Line Layer */}
        <div className="ptl-timeline-bridge hidden lg:block" />

        <div 
          ref={scrollContainerRef}
          className="ptl-pathway-scroll-mesh snap-x snap-mandatory"
        >
          {pathwaySteps.map((step) => (
            /* Outer Wrapper that coordinates the conic dynamic spinning border structure */
            <div 
              key={step.id} 
              className="ptl-pathway-card-wrapper snap-start group"
            >
              {/* Inner card surface isolating layout alignment */}
              <div className="ptl-pathway-card-inner p-6 flex flex-col justify-between h-full min-h-[220px]">
                
                {/* Node Indicator Line Attachment Pin */}
                <div className="flex items-center justify-between">
                  <div className="ptl-node-pulse" />
                  <span className="ptl-step-index text-2xl font-black text-gray-300 tracking-tighter">
                    {step.id}
                  </span>
                </div>

                {/* Text Meta Descriptions Structure */}
                <div className="space-y-3 mt-6">
                  <h3 className="ptl-step-title text-xl font-bold tracking-tight text-gray-900 transition-colors duration-200">
                    {step.title}
                  </h3>
                  <p className="ptl-step-desc text-xs sm:text-sm leading-relaxed font-medium text-gray-500 transition-colors duration-200">
                    {step.desc}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}