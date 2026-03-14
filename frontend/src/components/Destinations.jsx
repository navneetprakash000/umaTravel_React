import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Zap } from 'lucide-react';

const Destinations = ({ onBookNow }) => {
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/destinations');
        setDestinations(res.data);
      } catch (err) {
        console.error('Error fetching destinations:', err);
      }
    };
    fetchDestinations();
  }, []);

  return (
    <section id="destinations" className="destinations-v2 section-padding">
      <div className="section-bg-overlay"></div>
      <div className="container relative-z">
        <div className="section-head-v2">
          <span className="network-badge">FEATURED</span>
          <h2>Top <span className="text-outline">Destinations</span></h2>
          <p>Handpicked corporate and luxury retreats curated with global connectivity in mind.</p>
        </div>

        <div className="destinations-grid">
          {destinations.map((dest) => (
            <div key={dest._id} className="slider-card">
              <div className="card-image" style={{ backgroundImage: `url(${dest.image})` }}>
                {dest.badge && <div className={`card-badge ${dest.badge.toLowerCase().includes('offer') ? 'hot' : ''}`}>{dest.badge}</div>}
              </div>
              <div className="card-content">
                <h3>{dest.title}</h3>
                <p>{dest.description}</p>
                <div className="card-footer">
                  <button 
                    className="btn-book-v2"
                    onClick={() => onBookNow(dest)}
                  >
                    <span>Reserve Spot</span>
                    <Zap size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
