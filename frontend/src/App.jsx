import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import Services from './components/Services';
import Footer from './components/Footer';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ChatWidget from './components/ChatWidget';
import BookingModal from './components/BookingModal';
import WhyChooseUs from './components/WhyChooseUs';
import { useState } from 'react';
function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedDest, setSelectedDest] = useState(null);

  const openBooking = (dest = null) => {
    setSelectedDest(dest);
    setIsBookingOpen(true);
  };

  return (
    <Router>
      <div className="app-wrapper">
        <div className="ethereal-engine">
          <div className="nebula neb-1"></div>
          <div className="nebula neb-2"></div>
        </div>

        <Routes>
          <Route path="/" element={
            <>
              <Navbar onBookNow={() => openBooking()} />
              <Hero onBookNow={() => openBooking()} />
              <div className="content-reveal-wrapper">
                <Destinations onBookNow={(dest) => openBooking(dest)} />
                <WhyChooseUs />
                <Services />
              </div>
              <Footer />
              <ChatWidget />
              {isBookingOpen && (
                <BookingModal 
                  destination={selectedDest} 
                  onClose={() => setIsBookingOpen(false)} 
                />
              )}
            </>
          } />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
