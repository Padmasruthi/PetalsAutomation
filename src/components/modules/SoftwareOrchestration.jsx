import { ArrowUpRight } from 'lucide-react';
import { Link } from "react-router-dom";
import '../../styles/SoftwareOrchestration.css';

export default function SoftwareOrchestration() {
  return (
    <>
      <section className="ptl-orchestrate-section w-full py-24 px-4 sm:px-6 lg:px-8">
        <div className="ptl-orchestrate-bg-grid" />
        <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
          <div className="space-y-4 max-w-4xl">
            <span className="text-[11px] font-extrabold tracking-widest uppercase block text-red-500">
              THE DIGITAL LAYER
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] ptl-serif-display text-gray-900 leading-[1.15] tracking-tight">
              Orchestrate the physical world through software
            </h2>
          </div>

          <div className="ptl-software-canvas-track">
            <div className="ptl-software-card-node light-variant">
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-gray-900 tracking-tight">CodeCraft IDE</h3>
                <p className="text-sm sm:text-[15px] text-gray-500 leading-relaxed font-medium">
                  A visual coding pathway that removes syntax anxiety while building algorithmic thinking, sensor logic, and automation flow.
                </p>
              </div>
              <div className="ptl-mock-viewport codecraft-canvas">
                <div className="ptl-codecraft-block bg-amber-500 w-[70%]">When [System] starts</div>
                <div className="ptl-codecraft-block bg-blue-500 ml-4 w-[60%]">set [Servo] to 90 deg</div>
                <div className="ptl-codecraft-block bg-orange-500 ml-4 w-[45%]">forever</div>
              </div>
              <a href="#explore-codecraft" className="ptl-explore-trigger-link">
                <span>Explore CodeCraft</span>
                <ArrowUpRight className="w-4 h-4 text-red-500" />
              </a>
            </div>

            <div className="ptl-software-card-node light-variant">
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-gray-900 tracking-tight">Pramoj IDE</h3>
                <p className="text-sm sm:text-[15px] text-gray-500 leading-relaxed font-medium">
                  A cloud-native IDE for advanced learners moving into embedded AI, Python workflows, microcontroller logic, and co-pilot assisted development.
                </p>
              </div>
              <div className="ptl-mock-viewport pramoj-terminal p-4 flex flex-col justify-between min-h-[140px]">
                <div className="flex items-center space-x-1.5 opacity-40 mb-3">
                  <span className="ptl-terminal-dot bg-red-500" />
                  <span className="ptl-terminal-dot bg-yellow-500" />
                  <span className="ptl-terminal-dot bg-green-500" />
                </div>
                <div className="text-[12px] leading-relaxed text-gray-400 font-mono">
                  <span className="text-purple-400">spelliot</span>
                  <span className="text-gray-300">.publish(</span>
                  <span className="text-emerald-400">"lab/energy"</span>
                  <span className="text-gray-300">, watts)</span>
                </div>
              </div>
              <a href="#explore-pramoj" className="ptl-explore-trigger-link">
                <span>Explore Pramoj</span>
                <ArrowUpRight className="w-4 h-4 text-red-500" />
              </a>
            </div>

            <div className="ptl-software-card-node dark-variant">
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white tracking-tight">Spell IoT</h3>
                <p className="text-sm sm:text-[15px] text-gray-400 leading-relaxed font-medium">
                  The cloud-hosted nervous system for telemetry, visualization, OTA readiness, institutional fleet monitoring, and live lab dashboards.
                </p>
              </div>
              <div className="ptl-mock-viewport spell-telemetry-panel">
                <div className="relative w-16 h-16 rounded-full border-4 border-dashed border-red-500/30 flex items-center justify-center flex-shrink-0 animate-[spin_20s_linear_infinite]">
                  <div className="text-[11px] font-black tracking-tight text-white font-mono">78%</div>
                </div>
                <div className="flex items-end space-x-2 h-14 w-full pt-2">
                  <div className="ptl-telemetry-bar h-[40%] bg-blue-500" />
                  <div className="ptl-telemetry-bar h-[75%] bg-green-500" />
                  <div className="ptl-telemetry-bar h-[95%] bg-yellow-500" />
                  <div className="ptl-telemetry-bar h-[55%] bg-red-500" />
                  <div className="ptl-telemetry-bar h-[80%] bg-purple-500" />
                </div>
              </div>
              <a href="#explore-spelliot" className="ptl-explore-trigger-link">
                <span>Explore Spell IoT</span>
                <ArrowUpRight className="w-4 h-4 text-red-500" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="ptl-scale-deployment-wrapper">
        <div className="ptl-grid-overlay" />
        <div className="ptl-ambient-glow glow-top-left" />
        <div className="ptl-ambient-glow glow-top-center" />
        <div className="ptl-ambient-glow glow-bottom-right" />
        <section className="ptl-cta-section">
          <div className="ptl-cta-glow" />
          <div className="ptl-conversation-cta-center">
            <h2 className="ptl-main-heading">Turn Your Space Into a Future-Ready Learning Environment</h2>
            <p className="ptl-main-description">
              Every deployment starts with a conversation. Whether it's one smart classroom or a multi-campus rollout — Petals builds the infrastructure path around your goals, not a template.
            </p>
            <Link to="/contact-us" className="ptl-btn-action-trigger">
              <span>Start the Conversation</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}