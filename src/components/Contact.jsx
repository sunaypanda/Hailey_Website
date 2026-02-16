import React from 'react';
import './Section.css';

const Contact = () => {
    return (
        <section id="contact" className="section">
            <div className="container contact-minimal">
                <h2>Let's Make a Difference Together</h2>
                <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.9)' }}>
                    I am ready to bring my skills, heart, and dedication to your team.
                </p>

                <div className="contact-links" style={{ marginTop: '48px' }}>
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=hlovelady07@gmail.com" target="_blank" rel="noopener noreferrer" className="contact-link">
                        <span className="contact-icon">✉️</span> hlovelady07@gmail.com
                    </a>

                    <a href="tel:9366769482" className="contact-link">
                        <span className="contact-icon">📞</span> (936) 676-9482
                    </a>

                    <div className="contact-link">
                        <span className="contact-icon">📍</span> Houston, TX 77204
                    </div>
                </div>

                <p style={{ marginTop: '64px', fontSize: '0.8rem', opacity: 0.6 }}>
                    &copy; {new Date().getFullYear()} Hailey Lovelady. All rights reserved. •
                    <span role="img" aria-label="nurse">👩‍⚕️</span> Future Nurse in Training
                </p>
            </div>
        </section>
    );
};

export default Contact;
