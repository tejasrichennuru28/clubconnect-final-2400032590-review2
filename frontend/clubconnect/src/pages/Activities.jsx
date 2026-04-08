import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Activities = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await api.getAllEvents();
      setEvents(data);
      
      const userData = localStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);
        const registrations = await api.getUserRegistrations(user.id);
        setRegisteredEvents(registrations.map(r => r.event.id));
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const isRegistered = (eventId) => {
    return registeredEvents.includes(eventId);
  };

  const showMessage = (msg, isError = false) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleRegister = async (event) => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (!userData) {
      setSelectedEvent(event);
      setShowLoginPrompt(true);
      return;
    }
    
    const user = JSON.parse(userData);
    
    try {
      const response = await api.registerForEvent(user.id, event.id, token);
      alert(response);
      showMessage(`✅ ${response}`);
      
      // Refresh data
      const registrations = await api.getUserRegistrations(user.id);
      setRegisteredEvents(registrations.map(r => r.event.id));
    } catch (error) {
      alert(error.message || 'Registration failed');
    }
  };

  const handleUnregister = async (event) => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (!userData) {
      setSelectedEvent(event);
      setShowLoginPrompt(true);
      return;
    }
    
    const user = JSON.parse(userData);
    
    try {
      const response = await api.unregisterFromEvent(user.id, event.id, token);
      alert(response);
      showMessage(`✅ ${response}`);
      
      // Refresh data
      const registrations = await api.getUserRegistrations(user.id);
      setRegisteredEvents(registrations.map(r => r.event.id));
    } catch (error) {
      alert(error.message || 'Unregistration failed');
    }
  };

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  if (loading) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '24px'
      }}>
        Loading activities... 🎉
      </div>
    );
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      paddingTop: '70px'
    }}>
      {message && (
        <div style={{
          position: 'fixed',
          top: '80px',
          right: '20px',
          background: message.includes('✅') ? '#4CAF50' : '#ff4444',
          color: 'white',
          padding: '12px 24px',
          borderRadius: '8px',
          zIndex: 2000
        }}>
          {message}
        </div>
      )}

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        
        <h1 style={{ color: 'white', textAlign: 'center', fontSize: '42px' }}>All Activities</h1>
        <p style={{ color: 'white', textAlign: 'center', marginBottom: '40px' }}>
          {user ? 'Click Register or Unregister' : 'Login to register'}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
          {events.map(event => {
            const registered = isRegistered(event.id);
            
            return (
              <div key={event.id} style={{
                background: 'white',
                borderRadius: '15px',
                padding: '20px',
                position: 'relative',
                boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
              }}>
                {registered && (
                  <span style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: '#4CAF50',
                    color: 'white',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    ✓ REGISTERED
                  </span>
                )}
                
                <h2 style={{ margin: '0 0 10px 0' }}>
                  <span style={{ fontSize: '32px' }}>{event.icon || '🎉'}</span> {event.title}
                </h2>
                
                <p><strong>📅 Date:</strong> {event.date}</p>
                <p><strong>⏰ Time:</strong> {event.time}</p>
                <p><strong>📍 Venue:</strong> {event.venue}</p>
                <p><strong>👥 Spots:</strong> {event.maxParticipants}</p>
                <p><strong>⭐ Points:</strong> {event.points}</p>
                <p style={{ color: '#666' }}>{event.description}</p>
                
                {!registered && (
                  <button
                    onClick={() => handleRegister(event)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: event.color || '#1e3c72',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      marginTop: '15px',
                      fontSize: '16px',
                      fontWeight: 'bold'
                    }}
                  >
                    📝 REGISTER NOW
                  </button>
                )}
                
                {registered && (
                  <button
                    onClick={() => handleUnregister(event)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: '#ff4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      marginTop: '15px',
                      fontSize: '16px',
                      fontWeight: 'bold'
                    }}
                  >
                    ❌ UNREGISTER
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {events.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px', background: 'rgba(255,255,255,0.1)', borderRadius: '20px', color: 'white' }}>
            <h3>No activities available</h3>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/">
            <button style={{ padding: '12px 30px', background: 'white', color: '#667eea', border: 'none', borderRadius: '25px', cursor: 'pointer' }}>
              ← Back to Home
            </button>
          </Link>
        </div>
      </div>

      {showLoginPrompt && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }} onClick={() => setShowLoginPrompt(false)}>
          <div style={{ background: 'white', borderRadius: '20px', padding: '40px', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
            <h2>Login Required</h2>
            <p>Please login to register for {selectedEvent?.title}</p>
            <button onClick={handleLoginRedirect} style={{ padding: '10px 20px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>Login Now</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Activities;