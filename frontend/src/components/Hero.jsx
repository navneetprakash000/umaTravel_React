import React from 'react';

const Hero = ({ onBookNow }) => {
  return (
    <section id="home" className="hero-v2">
      <div className="hero-bg-wrapper">
        <img 
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2042&auto=format&fit=crop" 
          alt="Travel Background" 
          className="hero-main-img"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content container">
        <div className="tagline-v2">
          <span className="dot-pulse"></span> 
          PREMIUM TRAVEL SERVICES 
          <span className="badge-v2">EST. 2024</span>
        </div>
        
        <h1 className="hero-title-v2">
          <span className="text-outline">YOU</span> EXPLORE<br />
          THE WORLD WITHOUT LIMITS.
        </h1>

        <p className="hero-subtitle">
          <strong>UMA INTERNATIONAL</strong> — Stop looking, start exploring. We curate premium journeys with clinical precision and global connectivity.
        </p>

        <div className="hero-actions-row">
          <div className="glass-search-v2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="text" placeholder="Search your dream destination..." />
            <button className="btn-search">Explore</button>
          </div>
          <button className="btn-book-floating" onClick={onBookNow}>
            <span className="btn-text">Quick Booking</span>
            <span className="btn-icon">⚡</span>
          </button>
        </div>

        <div className="feature-pills-v2">
           <span className="pill-item">📍 Local Gems</span>
           <span className="pill-item">✈️ Priority Boarding</span>
           <span className="pill-item">✨ AI Itineraries</span>
           <span className="pill-item">🛠️ 24/7 Support</span>
        </div>

        <div className="stats-row">
          <div className="stat-bento-card">
            <h4>500+</h4>
            <p>Destinations</p>
          </div>
          <div className="stat-bento-card">
            <h4>25k+</h4>
            <p>Happy Travelers</p>
          </div>
          <div className="stat-bento-card">
            <h4>99%</h4>
            <p>Success Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
