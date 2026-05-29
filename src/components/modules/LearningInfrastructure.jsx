import React from 'react';
import { Section, Container } from '../layout/BaseLayout';

export const LearningInfrastructure = () => {
    return (
        <Section variant="base" id="learning-infrastructure">
            <Container>
                <div className="ptl-infra-grid">

                    {/* Left Block Content Node */}
                    <div className="ptl-infra-content-left ptl-reveal-on-scroll">
                        <span className="ptl-infra-eyebrow">
                            Learning Infrastructure
                        </span>

                        <h2 className="ptl-infra-headline">
                            Built for institutions, organizations &amp; public programs
                        </h2>

                        <div className="ptl-infra-desc-stack">
                            <p className="ptl-infra-paragraph">
                                The ecosystem is designed to support scalable learning, interdisciplinary practice,
                                and long-term adoption across diverse environments.
                            </p>
                            <p className="ptl-infra-paragraph">
                                From architecture and deployment to enablement and ongoing support, Petals
                                creates a clear path toward applied learning and future workforce readiness.
                            </p>
                        </div>

                        {/* Filter Tags Component Cluster Layout */}
                        <div className="ptl-infra-filter-row">
                            {['Organizations', 'Campuses', 'Innovation Centers', 'Enableing Teams', 'Public Programs'].map((tab) => (
                                <button key={tab} className="ptl-infra-tab-chip">
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Column Stacked Visual Cards Frame */}
                    <div className="ptl-infra-cards-column">
                        {[
                            {
                                title: 'One Stack',
                                desc: 'Hardware, software, content, enablement, and support designed as one connected system'
                            },
                            {
                                title: 'Contextual Learning',
                                desc: 'Learning that moves from theory to simulation to hands-on application'
                            },
                            {
                                title: 'Future Ready',
                                desc: 'A platform that can evolve with new technologies, new tools, and new outcomes'
                            }
                        ].map((card, idx) => (
                            <div
                                key={card.title}
                                className={`ptl-infra-card-item ptl-reveal-on-scroll ptl-delay-${idx + 1}`}
                            >
                                <h3 className="ptl-infra-card-title">{card.title}</h3>
                                <p className="ptl-infra-card-text">{card.desc}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </Container>
        </Section>
    );
};