import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [activeChats, setActiveChats] = useState({}); // { roomId: messages[] }
  const [currentChatId, setCurrentChatId] = useState(null);
  const [adminMsg, setAdminMsg] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    const fetchBookings = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/bookings', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookings(res.data);
      } catch (err) {
        console.error('Error fetching bookings:', err);
      }
    };
    fetchBookings();

    socket.on('receive_message', (data) => {
      setActiveChats((prev) => ({
        ...prev,
        [data.roomId]: [...(prev[data.roomId] || []), data]
      }));
    });

    return () => socket.off('receive_message');
  }, [navigate]);

  const handleSendAdminMsg = (e) => {
    e.preventDefault();
    if (!adminMsg.trim() || !currentChatId) return;

    const msgData = {
      roomId: currentChatId,
      text: adminMsg,
      sender: 'admin',
      timestamp: new Date()
    };

    socket.emit('send_message', msgData);
    setAdminMsg('');
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <h2>UMA Admin</h2>
        <button onClick={() => { localStorage.removeItem('adminToken'); navigate('/admin/login'); }} className="btn btn-outline btn-sm">Logout</button>
      </nav>

      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div className="dashboard-content">
          <section className="dashboard-section bento-card">
            <h3>Recent Bookings</h3>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Destination</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking._id}>
                    <td>{booking.name}</td>
                    <td>{booking.destinationId?.title}</td>
                    <td>{new Date(booking.date).toLocaleDateString()}</td>
                    <td><span className={`status-pill ${booking.status}`}>{booking.status}</span></td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>
      </div>

      <div className="chat-console bento-card">
        <h3>Live Support</h3>
        <div className="active-chat-list">
          {Object.keys(activeChats).map(roomId => (
            <button 
              key={roomId} 
              className={`chat-tab ${currentChatId === roomId ? 'active' : ''}`}
              onClick={() => {
                setCurrentChatId(roomId);
                socket.emit('join_chat', roomId);
              }}
            >
              User ({roomId.slice(-4)})
            </button>
          ))}
        </div>

        {currentChatId ? (
          <div className="active-chat-window">
            <div className="admin-chat-messages">
              {activeChats[currentChatId]?.map((msg, idx) => (
                <div key={idx} className={`message ${msg.sender}`}>
                  {msg.text}
                </div>
              ))}
            </div>
            <form onSubmit={handleSendAdminMsg} className="admin-chat-input">
              <input 
                type="text" 
                value={adminMsg} 
                onChange={(e) => setAdminMsg(e.target.value)}
                placeholder="Reply..."
              />
              <button type="submit" className="send-btn">Send</button>
            </form>
          </div>
        ) : (
          <p className="placeholder-text">Select a chat to respond</p>
        )}
      </div>
    </div>
  </div>
  );
};

export default AdminDashboard;
