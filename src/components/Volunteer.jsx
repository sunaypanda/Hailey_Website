import React from 'react';
import './Section.css';

const Volunteer = () => {
    return (
        <section id="volunteer" className="section section-bg-light">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Community Impact</h2>
                    <p className="section-subtitle">A heart for service.</p>
                </div>

                <div className="card-grid">
                    <div className="card card-center">
                        <div className="icon-large">👑</div>
                        <h3>Diboll Day Queen Candidate</h3>
                        <p className="card-subtitle">Sept 2024 • 30 Hours</p>
                        <p>Fundraising and community representation. A pivotal experience in leadership and civic engagement.</p>
                    </div>

                    <div className="card card-center">
                        <div className="icon-large">🎄</div>
                        <h3>Lumberjack Christmas</h3>
                        <p className="card-subtitle">2021 - 2024 • 10 Hours</p>
                        <p>Organizing festive events to bring joy to local families. Fostering community spirit through tradition.</p>
                    </div>

                    <div className="card card-center">
                        <div className="icon-large">💃</div>
                        <h3>Little Dazzler</h3>
                        <p className="card-subtitle">2021 - 2024 • 12 Hours</p>
                        <p>Mentoring young dancers. Teaching confidence, poise, and the value of practice.</p>
                    </div>

                    <div className="card card-center">
                        <div className="icon-large">🏃‍♀️</div>
                        <h3>Reindeer Run</h3>
                        <p className="card-subtitle">2024 • 2 Hours</p>
                        <p>Supporting local charity initiatives through athletic participation and event support.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Volunteer;
