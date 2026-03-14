import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { MessageCircle, X, Send } from 'lucide-react';

const socket = io('http://localhost:5000');

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [roomId] = useState(() => {
    let id = localStorage.getItem('chatRoomId');
    if (!id) {
      id = 'room_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('chatRoomId', id);
    }
    return id;
  });

  useEffect(() => {
    socket.emit('join_chat', roomId);

    socket.on('receive_message', (data) => {
      setChatHistory((prev) => [...prev, data]);
    });

    return () => socket.off('receive_message');
  }, [roomId]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const msgData = {
      roomId,
      text: message,
      sender: 'user',
      timestamp: new Date()
    };

    socket.emit('send_message', msgData);
    setMessage('');
  };

  return (
    <div className="chat-widget-wrapper">
      <button className="chat-toggle btn-primary shimmer-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {isOpen && (
        <div className="chat-window bento-card">
          <div className="chat-header">
            <h3>Support Chat</h3>
            <p>Our team usually replies in minutes</p>
          </div>
          <div className="chat-messages">
            {chatHistory.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                <div className="message-content">{msg.text}</div>
              </div>
            ))}
          </div>
          <form className="chat-input" onSubmit={handleSendMessage}>
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="submit" className="send-btn"><Send size={20} /></button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;
