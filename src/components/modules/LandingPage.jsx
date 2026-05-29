import React from 'react';
import '../../styles/landingPage.css';

export const LandingHero = () => {
    return (
        <div className="ptl-hero-viewport">
            <div className="ptl-container-standard">
                <div className="ptl-hero-split-grid">

                    <div className="ptl-hero-content-block">
                        <span className="ptl-hero-eyebrow">
                            Vertically Integrated Learning Ecosystem
                        </span>

                        <h1 className="ptl-hero-headline">
                            Build the lab students grow into
                        </h1>

                        <p className="ptl-hero-description">
                            Petals Automation bridges classrooms and industry by creating environments where learning becomes building, experimentation becomes capability, and capability becomes workforce readiness.
                        </p>

                        <div className="ptl-hero-actions-row">
                            {/* Replaced <ActionButton> with native standard tags using performance css styles */}
                            <a href="#infrastructure" className="ptl-action-btn-primary">
                                Explore Learning Infrastructure
                            </a>
                            <a href="#pathway" className="ptl-action-btn-ghost">
                                View Student Pathway
                            </a>
                        </div>

                        <div className="ptl-hero-tags-cloud">
                            {/* Replaced <MetaChip> with flat, clean HTML wrappers */}
                            <span className="ptl-meta-chip-badge">
                                <span className="ptl-meta-chip-dot" />
                                Campuses &amp; Innovation Centers Labs
                            </span>
                            <span className="ptl-meta-chip-badge">
                                <span className="ptl-meta-chip-dot" />
                                Higher Education
                            </span>
                            <span className="ptl-meta-chip-badge">
                                <span className="ptl-meta-chip-dot" />
                                Smart Classrooms
                            </span>
                            <span className="ptl-meta-chip-badge">
                                <span className="ptl-meta-chip-dot" />
                                AI &amp; Industry 5.0
                            </span>
                        </div>
                    </div>

                    {/* Right Column System Interface */}
                    <div className="ptl-hero-3d-stage">

                        <div className="ptl-hero-dashboard-shell">

                            {/* Main Interface Panel */}
                            <div className="ptl-panel-core-board">

                                {/* Top Status Strip */}
                                <div className="ptl-hero-system-strip">

                                    <div className="ptl-hero-system-left">
                                        <span className="ptl-system-dot"></span>
                                        EDGE AI INFRASTRUCTURE
                                    </div>

                                    <div className="ptl-hero-system-right">
                                        LIVE NETWORK
                                    </div>

                                </div>

                                {/* Main Dark Screen */}
                                <div className="ptl-console-dark-screen">

                                    <div className="ptl-console-header">
                                        CAMPUS LEARNING NETWORK / ACTIVE
                                    </div>

                                    {[
                                        { name: 'Robotics', val: '84%', color: 'var(--ptl-crimson)' },
                                        { name: 'IoT Mesh', val: '78%', color: 'var(--ptl-crimson)' },
                                        { name: 'AI Vision', val: '72%', color: 'var(--ptl-crimson)' },
                                        { name: 'Faculty', val: 'Ready', color: 'var(--ptl-cyan)' }
                                    ].map((tech) => (
                                        <div key={tech.name} className="ptl-telemetry-row">

                                            <div className="ptl-telemetry-meta">
                                                <span style={{ color: 'rgba(255,255,255,0.88)' }}>
                                                    {tech.name}
                                                </span>

                                                <span
                                                    style={{
                                                        color: tech.color,
                                                        fontWeight: '700'
                                                    }}
                                                >
                                                    {tech.val}
                                                </span>
                                            </div>

                                            <div className="ptl-telemetry-track-bar">

                                                <div
                                                    className="ptl-telemetry-progress-fill"
                                                    style={{
                                                        width:
                                                            tech.val === 'Ready'
                                                                ? '100%'
                                                                : tech.val,
                                                        backgroundColor: tech.color
                                                    }}
                                                />

                                            </div>

                                        </div>
                                    ))}

                                    {/* Bottom Metrics */}
                                    <div className="ptl-dashboard-metrics-grid">

                                        <div className="ptl-dashboard-metric-card">
                                            <span className="ptl-dashboard-metric-value">
                                                120K+
                                            </span>
                                            <span className="ptl-dashboard-metric-label">
                                                Student Sessions
                                            </span>
                                        </div>

                                        <div className="ptl-dashboard-metric-card">
                                            <span className="ptl-dashboard-metric-value">
                                                15+
                                            </span>
                                            <span className="ptl-dashboard-metric-label">
                                                Countries
                                            </span>
                                        </div>

                                    </div>

                                </div>

                            </div>

                            {/* Right Side Vertical Data Rail */}
                            <div className="ptl-hero-side-rail">

                                <div className="ptl-side-rail-card">

                                    <span className="ptl-side-rail-mini">
                                        ENABLEMENT
                                    </span>

                                    <h4 className="ptl-side-rail-title">
                                        Faculty
                                        <br />
                                        Readiness
                                    </h4>

                                    <div className="ptl-side-progress-stack">

                                        <div className="ptl-side-progress-line">
                                            <span></span>
                                        </div>

                                        <div className="ptl-side-progress-line">
                                            <span></span>
                                        </div>

                                        <div className="ptl-side-progress-line">
                                            <span></span>
                                        </div>

                                    </div>

                                </div>

                            </div>

                            {/* Bottom Floating Analytics */}
                            <div className="ptl-hero-bottom-panel">

                                <div className="ptl-bottom-panel-row">

                                    <div className="ptl-bottom-panel-dot"></div>

                                    <span>
                                        Connected smart labs across institutions
                                    </span>

                                </div>

                                <div className="ptl-bottom-panel-graph">

                                    <div className="ptl-bottom-graph-line"></div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};