import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Services = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/services');
        setServices(res.data);
      } catch (err) {
        console.error('Error fetching services:', err);
      }
    };
    fetchServices();
  }, []);

  return (
    <section id="services" className="services-section section-padding">
      <div className="section-bg-overlay"></div>
      <div className="container relative-z">
        <div className="section-head-v2">
          <span className="network-badge">OUR EXPERTISE</span>
          <h2>Travel <span className="text-outline">Solutions</span></h2>
          <p>End-to-end logistics and management for the modern global professional.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service._id} className="service-card">
              <div className="service-icon-v2">
                {service.title.includes('Flight') ? '✈️' : 
                 service.title.includes('Hotel') ? '🏨' : 
                 service.title.includes('Visa') ? '🎫' : '💼'}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
