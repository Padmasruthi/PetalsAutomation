// import React from 'react';
// import { Section, Container } from '../layout/BaseLayout';

// export const AboutUs = () => {
//     return (
//         <Section variant="light" id="about">
//             <Container>
//                 <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '80px', alignItems: 'start' }}>

//                     <div>
//                         <span style={{
//                             fontFamily: 'var(--ptl-font-mono)',
//                             fontSize: '0.74rem',
//                             color: 'var(--ptl-crimson)',
//                             fontWeight: '700',
//                             textTransform: 'uppercase',
//                             letterSpacing: '0.12em',
//                             display: 'block',
//                             marginBottom: '1rem'
//                         }}>Our Identity Core</span>
//                         <h2 style={{
//                             fontFamily: 'var(--ptl-font-serif)',
//                             fontSize: 'clamp(2.5rem, 4vw, 3.8rem)',
//                             fontWeight: '400',
//                             lineHeight: '1.08',
//                             letterSpacing: '-0.02em',
//                             margin: '0'
//                         }}>Architecting future ready workspaces.</h2>
//                     </div>

//                     <div style={{ display: 'grid', gap: '40px' }}>
//                         <p style={{
//                             fontFamily: 'var(--ptl-font-sans)',
//                             fontSize: '1.15rem',
//                             lineHeight: '1.7',
//                             color: 'var(--ptl-text-muted)',
//                             margin: '0'
//                         }}>
//                             At Petals Automation, we believe that world-class institutional innovation centers require absolute synchronicity between industry paradigms and educational infrastructure. We build operational intelligence ecosystems that scale up with global technology roadmaps.
//                         </p>

//                         {/* Stat Configuration Blocks Pattern Grid */}
//                         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
//                             {[
//                                 { value: '500+', label: 'Laboratory Ecosystems Deployed' },
//                                 { value: '98%', label: 'Workforce Readiness Precision Metric' }
//                             ].map((stat) => (
//                                 <div key={stat.label} style={{
//                                     backgroundColor: 'var(--ptl-surface)',
//                                     border: '1px solid var(--ptl-border)',
//                                     padding: '24px',
//                                     borderRadius: '16px',
//                                     boxShadow: '0 8px 30px rgba(0,0,0,0.02)'
//                                 }}>
//                                     <div style={{ fontFamily: 'var(--ptl-font-serif)', fontSize: '2.8rem', color: 'var(--ptl-crimson)', marginBottom: '6px' }}>{stat.value}</div>
//                                     <div style={{ fontSize: '0.88rem', color: 'var(--ptl-text-muted)', fontWeight: '500' }}>{stat.label}</div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                 </div>
//             </Container>
//         </Section>
//     );
// };