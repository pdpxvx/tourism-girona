import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h2 className="hero-title">Discover Girona</h2>
        <p className="hero-subtitle">
          A city full of history, culture and beauty waiting to be discovered
        </p>
        <div className="hero-video">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="promotional-video"
          >
            <source src="/media/gironatour.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>
        <div className="hero-audio">
          <p className="audio-label">🎵 Discover Girona</p>
          <audio controls className="ambient-audio">
            <source src="/media/girona-audio.mp3" type="audio/mpeg" />
            Your browser does not support audio playback.
          </audio>
        </div>
      </div>
    </section>
  );
}

export default Hero;

