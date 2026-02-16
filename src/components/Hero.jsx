import React from 'react';
import './Section.css'; // Make sure this is updated with new styles
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            {/* Background Shapes */}
            <div className="bg-shape bg-shape-1"></div>
            <div className="bg-shape bg-shape-2"></div>

            <div className="hero-content">
                <span className="hero-tagline">Future Nurse • Dedicated • Compassionate</span>
                <h1>Hi, I'm <span style={{ color: 'var(--primary)' }}>Hailey Lovelady</span></h1>
                <p className="hero-subtitle">Pres-nursing student transforming compassion into care. Ready to make a difference, one patient at a time.</p>

                <div className="hero-buttons">
                    <a href="#about" className="btn btn-primary">
                        Meet Me
                        <span role="img" aria-label="sparkle">✨</span>
                    </a>
                    <a href="#contact" className="btn btn-secondary">Let's Connect</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
