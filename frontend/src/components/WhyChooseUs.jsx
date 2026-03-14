import React from 'react';
import { Globe, Shield, Zap, TrendingUp } from 'lucide-react';

const WhyChooseUs = () => {
  const points = [
    {
      icon: <Globe size={40} className="text-cyan-400" />,
      title: "Global Connectivity",
      desc: "Our premium network spans across continents, ensuring you're never out of reach."
    },
    {
      icon: <Shield size={40} className="text-cyan-400" />,
      title: "Unmatched Security",
      desc: "Clinical precision in travel logistics and secure transit protocols."
    },
    {
      icon: <Zap size={40} className="text-cyan-400" />,
      title: "24/7 AI Support",
      desc: "Real-time intelligent assistance for every leg of your journey."
    },
    {
      icon: <TrendingUp size={40} className="text-cyan-400" />,
      title: "VIP Concierge",
      desc: "Priority boarding and curated itineraries with individual attention."
    }
  ];

  return (
    <section className="why-choose-us section-padding">
      <div className="container">
        <div className="bento-reveal-grid">
          <div className="bento-main-info">
            <span className="network-badge">WHY CHOOSE US</span>
            <h2>Bridging Continents with <br /> <span className="text-outline-v2">Excellence.</span></h2>
            <p>We combine high-performance travel engineering with luxury hospitality to deliver a gapless travel experience.</p>
            <div className="business-stats">
               <div className="business-stat">
                  <h3>120+</h3>
                  <p>Airlines</p>
               </div>
               <div className="business-stat">
                  <h3>850k+</h3>
                  <p>Routes</p>
               </div>
            </div>
          </div>
          
          <div className="bento-feature-grid">
            {points.map((p, i) => (
              <div key={i} className="feature-bento-card">
                <div className="feature-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
