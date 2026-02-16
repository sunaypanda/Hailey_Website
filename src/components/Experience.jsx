import React from 'react';
import './Section.css';

const Experience = () => {
    return (
        <section id="experience" className="section section-bg-light">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Professional Experience</h2>
                </div>

                <div className="experience-grid">
                    <div className="job-card">
                        <div className="job-header">
                            <div className="job-title">
                                <h3>Tutor</h3>
                                <p className="job-company">BrainBuzzed</p>
                            </div>
                            <span className="job-date">Jan 2026 - Present</span>
                        </div>
                        <p className="job-description">Developing tailored lesson plans to meet individual learning needs. Fostering academic confidence and providing essential emotional support for student growth.</p>
                    </div>

                    <div className="job-card">
                        <div className="job-header">
                            <div className="job-title">
                                <h3>Hostess</h3>
                                <p className="job-company">Rumi’s Kitchen</p>
                            </div>
                            <span className="job-date">Dec 2025 - Jan 2026</span>
                        </div>
                        <p className="job-description">Providing exceptional guest experiences from arrival to departure. Managing high-volume reservations and coordinating seamlessly with waitstaff to ensure service excellence.</p>
                    </div>

                    <div className="job-card">
                        <div className="job-header">
                            <div className="job-title">
                                <h3>Center Assistant</h3>
                                <p className="job-company">Kumon</p>
                            </div>
                            <span className="job-date">Feb 2025 - June 2025</span>
                        </div>
                        <p className="job-description">Supported 2-3 students simultaneously during math and reading sessions. Developed patience and multitasking abilities while maintaining a focused learning environment.</p>
                    </div>

                    <div className="job-card">
                        <div className="job-header">
                            <div className="job-title">
                                <h3>Cashier/Server</h3>
                                <p className="job-company">Newk’s Eatery</p>
                            </div>
                            <span className="job-date">May 2024 - Aug 2024</span>
                        </div>
                        <p className="job-description">Executed efficient order processing and maintained rigorous cleanliness standards. Honed communication skills in a fast-paced service setting.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
