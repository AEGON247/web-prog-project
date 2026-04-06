import React from 'react';
import { Link } from 'react-router-dom';

const Hero = ({ currentUser }) => {
  const ctaLink = currentUser ? '/records' : '/login';
  const ctaText = currentUser ? 'Go to Record Manager' : 'Get Started';

  return (
    <div className="hero-container">
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src="/hero-background.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">VIT Student Record Manager</h1>
        <p className="hero-subtitle">
          Effortlessly track academic performance, manage course records, and organize student information in one simple interface.
        </p>
        <div className="hero-cta-wrapper">
          <Link to={ctaLink} className="hero-cta-btn">{ctaText}</Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
