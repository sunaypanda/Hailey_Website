import React from 'react';
import './Section.css';

const Education = () => {
    return (
        <section id="education" className="section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Education</h2>
                    <p className="section-subtitle">A journey of dedication and academic excellence.</p>
                </div>

                <div className="card-grid">
                    <div className="card">
                        <span className="card-subtitle">Current</span>
                        <h3>University of Houston</h3>
                        <p className="text-muted">August 2025 - Present</p>
                        <p><strong>Pre-Nursing Student, BSN</strong></p>
                        <p>Focused on prerequisites for Nursing School. Developing strong clinical knowledge base at a top-tier university.</p>
                    </div>

                    <div className="card">
                        <span className="card-subtitle">Concurrent Enrollment</span>
                        <h3>Angelina College</h3>
                        <p className="text-muted">2021 - 2025</p>
                        <p><strong>Dual-Credit Success</strong></p>
                        <p>Completed 36 transfer dual-credit hours alongside high school diploma. Demonstrated time management and academic rigor.</p>
                    </div>

                    <div className="card">
                        <span className="card-subtitle">Graduated</span>
                        <h3>Diboll High School</h3>
                        <p className="text-muted">2022 - 2025</p>
                        <p><strong>High School Diploma</strong></p>
                        <p>Finished strong as #4 out of 122 graduates. Combining academics with 5 medical certifications.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
