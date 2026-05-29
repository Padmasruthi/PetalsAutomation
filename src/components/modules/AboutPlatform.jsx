import { ArrowUpRight } from 'lucide-react';
import aiotix_mockup from '../../assets/images/aboutplatform/aiotix_img.png'; 
import './AboutPlatform.jsx';

export default function AboutPlatform() {
  const badgeTags = ['ADAPTIVE BY DESIGN', 'SCALABLE', 'FUTURE READY'];

  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
      
      {/* Dynamic Rounded Main Core Card Architecture */}
      <div className="ptl-platform-card p-6 sm:p-10 md:p-16 lg:p-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SUB-GRID LAYER: Content Meta Text Parameters (Columns: 5) */}
          <div className="lg:col-span-5 space-y-6 md:space-y-8">
            
            {/* Red Dynamic Platform Accent Header */}
            <div className="space-y-2">
              <span 
                className="ptl-sans-badge text-[11px] font-extrabold uppercase tracking-widest block"
                style={{ color: 'var(--ptl-crimson)' }}
              >
                ADAPTIVE PLATFORM
              </span>
              
              {/* Elegant Large Display Title Grid */}
              <h2 className="text-5xl sm:text-6xl lg:text-7xl ptl-serif-title text-gray-900 leading-none">
                AIOTIX
              </h2>
            </div>

            {/* Dynamic Core Analytical Statement Context Box */}
            <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed max-w-xl">
              An adaptive platform that evolves with emerging technologies, new controllers, 
              and new learning experiences across AI, automation, connected systems, 
              and future industries.
            </p>

            {/* Fluid Horizontal Pills Tags Row Module */}
            <div className="flex flex-wrap gap-2 pt-2">
              {badgeTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-gray-100 text-gray-700 text-[10px] font-bold tracking-wider rounded-md border border-gray-200/40"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Trigger Interface Access Router Point */}
            <div className="pt-4">
              <a
                href="#platform-overview"
                className="ptl-btn-hover inline-flex items-center space-x-1.5 text-sm font-bold text-gray-900 border-b-2 border-gray-900 pb-1 hover:text-red-600 hover:border-red-600 transition-colors duration-200"
              >
                <span>View Platform Overview</span>
                <ArrowUpRight className="w-4 h-4 ptl-arrow-move" />
              </a>
            </div>

          </div>

          {/* RIGHT SUB-GRID LAYER: Interactive Media Assets Canvas (Columns: 7) */}
          <div className="lg:col-span-7 w-full flex justify-center items-center">
            <div className="relative w-full max-w-[620px] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl">
              {/* Main Architecture Mockup Product Graphic Element */}
              <img
                src={aiotix_mockup}
                alt="AIOTIX Platform Workspace Architecture Dashboard"
                className="w-full h-auto object-cover rounded-2xl"
                loading="eager"
              />
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}