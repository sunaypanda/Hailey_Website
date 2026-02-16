import React from 'react';
import './Section.css';

const About = () => {
    return (
        <section id="about" className="section section-bg-light">
            <div className="container about-split">
                {/* Real Profile Image - Using found file */}
                <div className="profile-img-container">
                    <img src="/Profile.JPG" alt="Hailey Lovelady" className="profile-img" />
                </div>

                <div className="about-text">
                    <div className="section-header" style={{ textAlign: 'left', marginBottom: '32px' }}>
                        <h2 className="section-title">About Me</h2>
                        <p className="section-subtitle" style={{ marginLeft: 0 }}>
                            "The best way to find yourself is to lose yourself in the service of others."
                        </p>
                    </div>

                    <p>
                        Hey there! I'm Hailey, currently a pre-nursing student at the University of Houston, driven by a simple mission: to bring genuine care and comfort to those in need. In 2025, I graduated with honors (top 4!) from Diboll High School, already equipped with 36 college credits and 5 medical certifications.
                    </p>

                    <p>
                        Why nursing? Because I believe every interaction is an opportunity to heal—not just physically, but emotionally. Through my work at Kumon and my volunteering, I've learned that patience, adaptability, and a warm smile can change someone's entire day. I'm a lifelong learner with a growth mindset, ready to tackle challenges with grace and grit.
                    </p>

                    <div className="badge-grid">
                        <div className="badge">
                            <span className="badge-icon">🎓</span> UH Pre-Nursing
                        </div>
                        <div className="badge">
                            <span className="badge-icon">💡</span> Growth Mindset
                        </div>
                        <div className="badge">
                            <span className="badge-icon">🤝</span> Team Player
                        </div>
                        <div className="badge">
                            <span className="badge-icon">❤️</span> Compassionate
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
