import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Events = () => {
  const navigate = useNavigate();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [registeredEvents, setRegisteredEvents] = useState([]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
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
        const registeredIds = registrations.map(reg => reg.event.id);
        setRegisteredEvents(registeredIds);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterClick = async (event) => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (!userData) {
      setSelectedEvent(event);
      setShowLoginPrompt(true);
      return;
    }
    
    const user = JSON.parse(userData);
    
    try {
      await api.registerForEvent(user.id, event.id, token);
      alert(`✅ Successfully registered for ${event.title}!`);
      fetchEvents();
    } catch (error) {
      alert(error.message || 'Registration failed!');
    }
  };

  const handleLoginRedirect = () => {
    localStorage.setItem('redirectAfterLogin', JSON.stringify({
      path: '/events',
      eventId: selectedEvent?.id,
      eventTitle: selectedEvent?.title
    }));
    navigate('/login');
  };

  const isEventRegistered = (eventId) => {
    return registeredEvents.includes(eventId);
  };

  if (loading) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #000428 0%, #004e92 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFD700',
        fontSize: '24px'
      }}>
        Loading events... 🎉
      </div>
    );
  }

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #000428 0%, #004e92 100%)',
      minHeight: '100vh',
      width: '100%',
      paddingTop: '70px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(255,215,0,0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 20s infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 15s infinite reverse'
      }} />

      {/* Header */}
      <div style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.1)', 
        padding: '20px 0',
        borderBottom: '1px solid rgba(255,215,0,0.3)',
        position: 'relative',
        zIndex: 2
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ color: '#FFD700', fontSize: '28px', fontWeight: 'bold' }}>
              🎉 MAHOTSAV EVENTS
            </h1>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              {user && (
                <span style={{ 
                  color: '#FFD700', 
                  background: 'rgba(255,215,0,0.2)', 
                  padding: '5px 15px', 
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  border: '1px solid rgba(255,215,0,0.3)'
                }}>
                  <span>👋</span> {user.name}
                </span>
              )}
              <Link to="/" style={{
                color: '#FFD700',
                textDecoration: 'none',
                fontSize: '16px',
                padding: '8px 20px',
                border: '1px solid #FFD700',
                borderRadius: '20px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={e => {
                e.target.style.backgroundColor = '#FFD700';
                e.target.style.color = '#000428';
              }}
              onMouseLeave={e => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#FFD700';
              }}>
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Message */}
      {user && (
        <div style={{ maxWidth: '1200px', margin: '20px auto 0', padding: '0 20px', position: 'relative', zIndex: 2 }}>
          <div style={{
            background: 'rgba(255,215,0,0.1)',
            backdropFilter: 'blur(10px)',
            padding: '15px 25px',
            borderRadius: '50px',
            display: 'inline-block',
            color: '#FFD700',
            border: '1px solid rgba(255,215,0,0.3)'
          }}>
            Welcome back, {user.name}! Click on any event poster to register 🎉
          </div>
        </div>
      )}

      {/* Not Logged In Message */}
      {!user && (
        <div style={{ maxWidth: '1200px', margin: '20px auto 0', padding: '0 20px', position: 'relative', zIndex: 2 }}>
          <div style={{
            background: 'rgba(255,215,0,0.1)',
            backdropFilter: 'blur(10px)',
            padding: '15px 25px',
            borderRadius: '50px',
            display: 'inline-block',
            color: '#FFD700',
            border: '1px solid rgba(255,215,0,0.3)'
          }}>
            🔐 Please login first to register for any event
          </div>
        </div>
      )}

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ 
            color: '#FFD700', 
            fontSize: '42px', 
            fontWeight: 'bold',
            marginBottom: '15px',
            textTransform: 'uppercase',
            letterSpacing: '4px',
            textShadow: '0 0 20px rgba(255,215,0,0.3)'
          }}>
            🎪 Event Gallery
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '18px' }}>
            {user ? 'Click on any poster to register' : 'Login to register for events'}
          </p>
        </div>

        {/* Events Grid - Poster Style */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '30px'
        }}>
          {events.map(event => {
            const registered = isEventRegistered(event.id);
            
            return (
              <div 
                key={event.id} 
                onClick={() => !registered && handleRegisterClick(event)}
                style={{
                  position: 'relative',
                  height: '600px',
                  borderRadius: '30px',
                  overflow: 'hidden',
                  cursor: registered ? 'default' : 'pointer',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                  transition: 'all 0.3s ease',
                  opacity: registered ? 0.8 : 1,
                  border: registered ? '3px solid #4CAF50' : 'none'
                }}
                onMouseEnter={e => {
                  if (!registered) {
                    e.currentTarget.style.transform = 'translateY(-10px)';
                    e.currentTarget.style.boxShadow = `0 30px 50px ${event.color}80`;
                  }
                }}
                onMouseLeave={e => {
                  if (!registered) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
                  }
                }}
              >
                {/* Background Image */}
                <img 
                  src={event.imageUrl || "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=500&fit=crop"}
                  alt={event.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    position: 'absolute',
                    top: 0,
                    left: 0
                  }}
                />
                
                {/* Gradient Overlay */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: `linear-gradient(to bottom, transparent 0%, ${event.color} 100%)`,
                  opacity: 0.9
                }} />

                {/* Registered Badge */}
                {registered && (
                  <div style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    background: '#4CAF50',
                    color: 'white',
                    padding: '8px 20px',
                    borderRadius: '30px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    zIndex: 3,
                    boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
                  }}>
                    ✓ REGISTERED
                  </div>
                )}

                {/* Login Required Badge */}
                {!user && !registered && (
                  <div style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    background: '#FFA500',
                    color: 'white',
                    padding: '8px 20px',
                    borderRadius: '30px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    zIndex: 3,
                    boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
                  }}>
                    🔐 LOGIN REQUIRED
                  </div>
                )}

                {/* Content */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '30px',
                  color: 'white',
                  zIndex: 2
                }}>
                  {/* Event Title */}
                  <h3 style={{
                    fontSize: '36px',
                    fontWeight: '900',
                    marginBottom: '10px',
                    textTransform: 'uppercase',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                    color: 'white'
                  }}>
                    {event.title}
                  </h3>

                  {/* Description */}
                  <p style={{ fontSize: '16px', marginBottom: '15px', opacity: 0.95 }}>
                    {event.description}
                  </p>

                  {/* Details Grid */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                    marginBottom: '20px',
                    background: 'rgba(0,0,0,0.3)',
                    padding: '15px',
                    borderRadius: '15px',
                    backdropFilter: 'blur(5px)'
                  }}>
                    <div><span style={{ fontSize: '18px', marginRight: '5px' }}>📅</span> {event.date}</div>
                    <div><span style={{ fontSize: '18px', marginRight: '5px' }}>⏰</span> {event.time}</div>
                    <div><span style={{ fontSize: '18px', marginRight: '5px' }}>📍</span> {event.venue}</div>
                    <div><span style={{ fontSize: '18px', marginRight: '5px' }}>👥</span> {event.maxParticipants} spots</div>
                  </div>

                  {/* Rules */}
                  <div style={{
                    background: 'rgba(255,255,255,0.2)',
                    padding: '15px',
                    borderRadius: '15px',
                    backdropFilter: 'blur(5px)',
                    marginBottom: '20px'
                  }}>
                    <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>📋 Rules:</p>
                    {event.rules ? (
                      <p style={{ fontSize: '13px' }}>{event.rules}</p>
                    ) : (
                      <p style={{ fontSize: '13px' }}>• Participation certificate provided</p>
                    )}
                  </div>

                  {/* Register/Login Button */}
                  {!registered && (
                    <div style={{
                      textAlign: 'center',
                      padding: '12px',
                      background: user ? event.color : '#FFA500',
                      borderRadius: '50px',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '16px',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      cursor: 'pointer',
                      transition: 'transform 0.3s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                      {user ? 'CLICK TO REGISTER' : 'LOGIN TO REGISTER'}
                    </div>
                  )}

                  {/* Already Registered Message */}
                  {registered && (
                    <div style={{
                      textAlign: 'center',
                      padding: '12px',
                      background: '#4CAF50',
                      borderRadius: '50px',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '16px'
                    }}>
                      ✓ YOU ARE REGISTERED
                    </div>
                  )}
                </div>

                {/* Floating Icon - EMOJI SAME UNDI */}
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  left: '20px',
                  fontSize: '48px',
                  opacity: 0.3,
                  transform: 'rotate(-10deg)'
                }}>
                  {event.icon}
                </div>
              </div>
            );
          })}
        </div>

        {events.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '60px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            color: 'white'
          }}>
            <span style={{ fontSize: '64px' }}>😕</span>
            <h3>No events available</h3>
            <p>Check back later for exciting events!</p>
          </div>
        )}
      </div>

      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          animation: 'fadeIn 0.3s ease'
        }}
        onClick={() => setShowLoginPrompt(false)}>
          <div style={{
            background: 'white',
            borderRadius: '30px',
            padding: '40px',
            maxWidth: '400px',
            width: '90%',
            textAlign: 'center',
            animation: 'slideUp 0.3s ease'
          }}
          onClick={e => e.stopPropagation()}>
            <span style={{ fontSize: '80px', display: 'block', marginBottom: '20px' }}>🔐</span>
            <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#333', marginBottom: '10px' }}>
              Login Required
            </h2>
            <p style={{ color: '#666', fontSize: '16px', marginBottom: '20px' }}>
              You need to login first to register for <strong>{selectedEvent?.title}</strong>
            </p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={handleLoginRedirect}
                style={{
                  flex: 1,
                  padding: '15px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '15px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'transform 0.3s'
                }}
                onMouseEnter={e => e.target.style.transform = 'scale(1.02)'}
                onMouseLeave={e => e.target.style.transform = 'scale(1)'}>
                Login Now
              </button>
              <button
                onClick={() => setShowLoginPrompt(false)}
                style={{
                  flex: 1,
                  padding: '15px',
                  background: '#f0f0f0',
                  color: '#333',
                  border: 'none',
                  borderRadius: '15px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Animation keyframes */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            25% { transform: translate(20px, -20px) rotate(5deg); }
            50% { transform: translate(40px, 0) rotate(0deg); }
            75% { transform: translate(20px, 20px) rotate(-5deg); }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

export default Events;