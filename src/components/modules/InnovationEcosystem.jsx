import React from 'react';
import { Section, Container } from '../layout/BaseLayout';

export const InnovationEcosystem = () => {
    return (
        <Section variant="light" id="innovation-ecosystem">
            <Container>

                {/* Top Centered Context Headers */}
                <div className="ptl-eco-header-center ptl-reveal-on-scroll">
                    <span className="ptl-eco-eyebrow">Learning Infrastructure</span>
                    <h2 className="ptl-eco-headline">We build innovation ecosystems</h2>
                    <p className="ptl-eco-description">
                        Vertically integrated learning ecosystems connecting infrastructure, technology,
                        curriculum, enablement, and real-world application into one continuous learning experience.
                    </p>
                </div>

                {/* Dual Deck Master Workspace Grid Structure */}
                <div className="ptl-eco-split-deck">

                    {/* Left Element Card Box Section */}
                    <div className="ptl-eco-poster-card ptl-reveal-on-scroll ptl-delay-1">
                        <div className="ptl-eco-poster-placeholder">Placeholder</div>

                        <h3 className="ptl-eco-poster-title">
                            From empty space to<br />active learning system
                        </h3>
                        <p className="ptl-eco-poster-desc">
                            Space planning, workstations, device networking, applied systems, educator onboarding,
                            and ongoing support are deployed as one coordinated program.
                        </p>

                        <div className="ptl-eco-poster-badge-box">
                            <span className="ptl-eco-badge-tag">Deployment Stack</span>
                            <p className="ptl-eco-badge-text">
                                Physical design + digital systems + curriculum mapping + educator enablement
                            </p>
                        </div>
                    </div>

                    {/* Right Core Interactive Rows Section Stack */}
                    <div className="ptl-eco-rows-stack">
                        {[
                            {
                                title: 'Physical Spaces',
                                desc: 'Spaces designed for safe, flexible, hands-on learning'
                            },
                            {
                                title: 'Integrated Systems',
                                desc: 'Integrated tools, live data, and applied experimentation in one environment'
                            },
                            {
                                title: 'Applied Experiences',
                                desc: 'Building, testing, and iterating through guided hands-on work'
                            },
                            {
                                title: 'Enablement Layer',
                                desc: 'Learning resources, educator workflows, and digital support working together'
                            },
                            {
                                title: 'Lifecycle Evolve',
                                desc: 'Support cycles, upgrades, documentation, and ongoing support for long-term adoption'
                            }
                        ].map((item, idx) => (
                            <div
                                key={item.title}
                                className={`ptl-eco-list-item ptl-reveal-on-scroll ptl-delay-${idx + 1}`}
                            >
                                <div className="ptl-eco-item-dot" />
                                <div className="ptl-eco-item-text-node">
                                    <h4 className="ptl-eco-item-title">{item.title}</h4>
                                    <p className="ptl-eco-item-desc">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

                {/* Bottom Horizontal Sequential Track Blocks Line */}
                <div className="ptl-eco-sequence-line">
                    {[
                        { label: 'Discover', desc: 'Learning goals, environment, and long-term requirements' },
                        { label: 'Architect', desc: 'A connected learning infrastructure blueprint built around outcomes' },
                        { label: 'Deploy', desc: 'Physical systems, connected devices, and active learning tools' },
                        { label: 'Integrate', desc: 'Digital layers, content systems, and visibility across the ecosystem' },
                        { label: 'Enable', desc: 'Educator confidence, operational clarity, and classroom readiness' },
                        { label: 'Evolve', desc: 'Support cycles, upgrades, content updates, and ecosystem growth' }
                    ].map((step, idx) => (
                        <div
                            key={step.label}
                            className={`ptl-eco-step-node ptl-reveal-on-scroll ptl-delay-${idx + 1}`}
                        >
                            <span className="ptl-eco-step-label">{step.label}</span>
                            <p className="ptl-eco-step-desc">{step.desc}</p>
                        </div>
                    ))}
                </div>

            </Container>
        </Section>
    );
};