import React from 'react';

const Footer = () => {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', padding: '4rem 0' }}>
          <div className="footer-col">
            <a href="#" className="logo" style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'block' }}>
              UMA <span>TRAVEL</span>
            </a>
            <p style={{ opacity: 0.7 }}>Trust Uma Travel Services to handle the complexities so you can focus on creating memories. End-to-end support for a seamless experience.</p>
          </div>

          <div className="footer-col">
            <h4 style={{ marginBottom: '1.5rem' }}>Useful Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, opacity: 0.7 }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="#home">Home</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#about">About us</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#services">Services</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 style={{ marginBottom: '1.5rem' }}>Our Services</h4>
            <ul style={{ listStyle: 'none', padding: 0, opacity: 0.7 }}>
              <li style={{ marginBottom: '0.5rem' }}><a href="#services">Flight Tickets</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#services">Hotel Reservation</a></li>
              <li style={{ marginBottom: '0.5rem' }}><a href="#services">Train Tickets</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 style={{ marginBottom: '1.5rem' }}>Contact Info</h4>
            <p style={{ opacity: 0.7, marginBottom: '0.5rem' }}>Banjari Road, Gopalganj, Bihar - 841428</p>
            <p style={{ opacity: 0.7 }}>Email: umatravelskk@gmail.com</p>
          </div>
        </div>
        
        <div className="footer-bottom" style={{ borderTop: '1px solid var(--surface-border)', padding: '2rem 0', textAlign: 'center', opacity: 0.5, fontSize: '0.9rem' }}>
          <p>© 2026 UMA INTERNATIONAL. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
