import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Volunteer from './components/Volunteer';
import Contact from './components/Contact';
import BackgroundDecor from './components/BackgroundDecor';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <BackgroundDecor />
      <Header />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Certifications />
        <Volunteer />
        <Contact />
      </main>
    </div>
  );
}

export default App;
