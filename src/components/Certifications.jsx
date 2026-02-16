import React from 'react';
import './Section.css';

const Certifications = () => {
    const certs = [
        { title: "Phlebotomy", icon: "💉", desc: "Certified Technician" },
        { title: "Patient Care", icon: "🏥", desc: "PCT Certification" },
        { title: "Medical Admin", icon: "📂", desc: "Assistant Certification" },
        { title: "EKG Tech", icon: "💓", desc: "Certified Technician" },
        { title: "CPR Certified", icon: "🫀", desc: "Life Support" }
    ];

    return (
        <section id="certifications" className="section">
            <div className="container">

                <div className="section-header">
                    <h2 className="section-title">Certifications</h2>
                    <p className="section-subtitle">Clinically prepared and certified.</p>
                </div>

                <div className="card-grid">
                    {certs.map((cert, index) => (
                        <div key={index} className="card card-center">
                            <div className="icon-large">{cert.icon}</div>
                            <h3>{cert.title}</h3>
                            <p className="text-muted" style={{ fontSize: '0.9rem' }}>{cert.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
