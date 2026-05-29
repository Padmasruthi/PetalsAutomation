import React from 'react';

export const Container = ({ children, className = '' }) => (
    <div className={`ptl-container-standard ${className}`} style={{
        width: 'min(1400px, calc(100% - 10vw))',
        margin: '0 auto',
        position: 'relative',
        zIndex: 5
    }}>
        {children}
    </div>
);

export const Section = ({ children, variant = 'base', className = '' }) => {
    let styleBase = { padding: 'clamp(80px, 8vw, 130px) 0', position: 'relative' };
    if (variant === 'light') {
        styleBase = {
            ...styleBase,
            background: 'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(247,243,238,0.5))',
            borderTop: '1px solid var(--ptl-border)'
        };
    }
    return (
        <section className={className} style={styleBase}>
            {children}
        </section>
    );
};