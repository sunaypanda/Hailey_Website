import React from 'react';
import './Decor.css';

const BackgroundDecor = () => {
    return (
        <div className="bg-decor">
            <div className="decor-item decor-heart pos-1" role="img" aria-label="heart">❤️</div>
            <div className="decor-item decor-sparkle pos-2" role="img" aria-label="sparkle">✨</div>
            <div className="decor-item decor-pulse pos-3" role="img" aria-label="heart-pulse">💗</div>
            <div className="decor-item decor-heart pos-4" role="img" aria-label="blue-heart">💙</div>

            {/* Random cute SVG maybe if needed, stick to simple emoji for now */}
            <div className="decor-item" style={{ top: '10%', left: '80%', fontSize: '1.8rem', opacity: '0.4' }}>🏥</div>
            <div className="decor-item" style={{ top: '70%', left: '25%', fontSize: '2.5rem', opacity: '0.3' }}>🦋</div>
            <div className="decor-item" style={{ top: '88%', left: '15%', fontSize: '2.2rem', opacity: '0.5' }}>🩺</div>
            <div className="decor-item" style={{ top: '35%', right: '20%', fontSize: '1.8rem', opacity: '0.4' }}>💊</div>

            <div className="decor-item" style={{ top: '18%', left: '12%', fontSize: '2.2rem', opacity: '0.3' }}>🩹</div>
            <div className="decor-item" style={{ top: '82%', right: '10%', fontSize: '1.8rem', opacity: '0.4' }}>✨</div>
            <div className="decor-item" style={{ top: '60%', left: '8%', fontSize: '2.8rem', opacity: '0.35' }}>💕</div>
            <div className="decor-item" style={{ top: '22%', right: '35%', fontSize: '2.5rem', opacity: '0.3' }}>💝</div>
            <div className="decor-item" style={{ top: '8%', left: '45%', fontSize: '2rem', opacity: '0.4' }}>💫</div>
            <div className="decor-item" style={{ top: '50%', right: '8%', fontSize: '2.5rem', opacity: '0.35' }}>🌟</div>

            {/* New Added Items for "More" */}
            <div className="decor-item" style={{ top: '40%', left: '40%', fontSize: '1.5rem', opacity: '0.3' }}>💓</div>
            <div className="decor-item" style={{ top: '92%', right: '35%', fontSize: '2rem', opacity: '0.35' }}>🧬</div>
            <div className="decor-item" style={{ top: '5%', left: '20%', fontSize: '1.5rem', opacity: '0.4' }}>🩹</div>
            <div className="decor-item" style={{ top: '65%', right: '45%', fontSize: '1.8rem', opacity: '0.25' }}>🕊️</div>

            {/* Shapes */}
            <div className="bg-shape pos-5" style={{ width: '200px', height: '200px', background: 'rgba(255, 155, 155, 0.03)', borderRadius: '50%', filter: 'blur(50px)' }}></div>
            <div className="bg-shape" style={{ position: 'absolute', top: '50%', left: '10%', width: '300px', height: '300px', background: 'rgba(74, 144, 226, 0.03)', borderRadius: '50%', filter: 'blur(60px)', animation: 'float-decor 15s infinite' }}></div>
        </div>
    );
};

export default BackgroundDecor;
