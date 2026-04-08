import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const StudentPanel = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [myActivities, setMyActivities] = useState([]);
  const [points, setPoints] = useState(0);
  const [showEventDetails, setShowEventDetails] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [exploreEvents, setExploreEvents] = useState([]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    
    loadUserData(parsedUser.id);
    fetchEvents();
  }, [navigate]);

  const loadUserData = async (userId) => {
    try {
      setLoading(true);
      const registrations = await api.getUserRegistrations(userId);
      
      const activities = registrations.map(reg => ({
        id: reg.event.id,
        title: reg.event.title,
        date: reg.event.date,
        time: reg.event.time,
        venue: reg.event.venue,
        status: reg.status || 'Registered',
        icon: reg.event.icon || '🎉',
        color: reg.event.color || '#FFD700',
        points: reg.event.points || 0,
        image: reg.event.imageUrl || 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=200&fit=crop',
        description: reg.event.description || '',
        category: reg.event.category || '',
        spots: reg.event.maxParticipants || 0
      }));
      
      setMyActivities(activities);
      const totalPoints = activities.reduce((sum, act) => sum + act.points, 0);
      setPoints(totalPoints);
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const events = await api.getAllEvents();
      // Remove duplicates and get only first 6 unique events
      const uniqueEvents = [];
      const seenIds = new Set();
      for (const event of events) {
        if (!seenIds.has(event.id)) {
          seenIds.add(event.id);
          // Assign emojis based on title
          let emoji = '🎉';
          const title = event.title || '';
          if (title.includes('BASKETBALL')) emoji = '🏀';
          else if (title.includes('CODING')) emoji = '💻';
          else if (title.includes('DRAMA')) emoji = '🎭';
          else if (title.includes('MUSIC')) emoji = '🎵';
          else if (title.includes('CHESS')) emoji = '♟️';
          else if (title.includes('DANCE')) emoji = '💃';
          
          uniqueEvents.push({ ...event, icon: emoji });
        }
      }
      setExploreEvents(uniqueEvents.slice(0, 6));
    } catch (error) {
      console.error('Error fetching events:', error);
      setExploreEvents([]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  const isEventRegistered = (eventId) => {
    return myActivities.some(activity => activity.id === eventId);
  };

  const handleToggleRegistration = async (event) => {
    if (!user) {
      alert('Please login first');
      return;
    }
    
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Session expired. Please login again');
      navigate('/login');
      return;
    }
    
    const isRegistered = myActivities.some(a => a.id === event.id);
    
    try {
      if (isRegistered) {
        await api.unregisterFromEvent(user.id, event.id, token);
        setShowSuccessMessage(`✅ Unregistered from ${event.title}`);
      } else {
        await api.registerForEvent(user.id, event.id, token);
        setShowSuccessMessage(`✅ Registered for ${event.title}`);
      }
      // Reload user data after registration/unregistration
      await loadUserData(user.id);
      // Refresh events to update registered status
      await fetchEvents();
    } catch (error) {
      console.error('Registration error:', error);
      alert(error.message || 'Registration failed! Please try again.');
    }
    setTimeout(() => setShowSuccessMessage(''), 3000);
  };

  const handleViewDetails = (event) => {
    setShowEventDetails(event);
  };

  const handleCloseDetails = () => {
    setShowEventDetails(null);
  };

  const handleCancelRegistration = async (activityId) => {
    if (!user) return;
    const token = localStorage.getItem('token');
    try {
      await api.unregisterFromEvent(user.id, activityId, token);
      setShowSuccessMessage('✅ Registration cancelled');
      await loadUserData(user.id);
      await fetchEvents();
    } catch (error) {
      alert(error.message || 'Failed to cancel registration');
    }
    setTimeout(() => setShowSuccessMessage(''), 3000);
  };

  const handleEditProfile = () => {
    setShowSuccessMessage('Edit profile feature coming soon!');
    setTimeout(() => setShowSuccessMessage(''), 3000);
  };

  const handleViewCertificate = (activityId) => {
    setShowSuccessMessage('Certificate will be available after event completion');
    setTimeout(() => setShowSuccessMessage(''), 3000);
  };

  if (!user) {
    return null;
  }

  if (loading) {
    return (
      <div style={{
        background: 'linear-gradient(135deg, #0B1E33 0%, #1A3B5E 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFD700',
        fontSize: '24px'
      }}>
        Loading your dashboard... 📊
      </div>
    );
  }

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #0B1E33 0%, #1A3B5E 100%)',
      minHeight: '100vh',
      width: '100%',
      position: 'relative',
      overflow: 'auto'
    }}>
      {/* Success Message */}
      {showSuccessMessage && (
        <div style={{
          position: 'fixed',
          top: '100px',
          right: '20px',
          background: showSuccessMessage.includes('✅') ? '#4CAF50' : '#ff4444',
          color: 'white',
          padding: '16px 24px',
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          zIndex: 2000,
          animation: 'slideIn 0.3s ease, fadeOut 0.3s ease 2.7s'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '20px' }}>{showSuccessMessage.includes('✅') ? '✅' : '⚠️'}</span>
            <p style={{ fontSize: '14px', fontWeight: '500' }}>{showSuccessMessage}</p>
          </div>
        </div>
      )}

      {/* Event Details Modal */}
      {showEventDetails && (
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
          zIndex: 1500,
          animation: 'fadeIn 0.3s ease'
        }} onClick={handleCloseDetails}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '30px',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }} onClick={e => e.stopPropagation()}>
            <img 
              src={showEventDetails.image}
              alt={showEventDetails.title}
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover',
                borderRadius: '10px',
                marginBottom: '20px'
              }}
            />
            <h2 style={{ color: showEventDetails.color, fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>
              {showEventDetails.title}
            </h2>
            <div style={{ marginBottom: '15px' }}>
              <p style={{ marginBottom: '5px' }}><strong>📅 Date:</strong> {showEventDetails.date}</p>
              <p style={{ marginBottom: '5px' }}><strong>⏰ Time:</strong> {showEventDetails.time}</p>
              <p style={{ marginBottom: '5px' }}><strong>📍 Venue:</strong> {showEventDetails.venue}</p>
              <p style={{ marginBottom: '5px' }}><strong>👥 Spots:</strong> {showEventDetails.spots}</p>
            </div>
            <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '20px' }}>
              {showEventDetails.description}
            </p>
            <button
              onClick={handleCloseDetails}
              style={{
                width: '100%',
                padding: '12px',
                background: '#1e3c72',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Navbar - Full Width */}
      <div style={{ 
        background: '#ffffff',
        padding: '15px 30px',
        borderBottom: '2px solid #1e3c72',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
        width: '100%'
      }}>
        <div style={{ 
          maxWidth: '1400px', 
          margin: '0 auto', 
          width: '100%'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
              <span style={{ fontSize: '28px', color: '#1e3c72' }}>👨‍🎓</span>
              <h1 style={{ color: '#1e3c72', fontSize: '24px', fontWeight: 'bold' }}>
                Student Dashboard
              </h1>
              
              {/* Navigation Links */}
              <div style={{ display: 'flex', gap: '20px', marginLeft: '40px' }}>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  style={{
                    padding: '8px 20px',
                    background: activeTab === 'dashboard' ? '#1e3c72' : 'transparent',
                    color: activeTab === 'dashboard' ? 'white' : '#1e3c72',
                    border: '2px solid #1e3c72',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  DASHBOARD
                </button>
                <button
                  onClick={() => setActiveTab('explore')}
                  style={{
                    padding: '8px 20px',
                    background: activeTab === 'explore' ? '#1e3c72' : 'transparent',
                    color: activeTab === 'explore' ? 'white' : '#1e3c72',
                    border: '2px solid #1e3c72',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  EXPLORE EVENTS
                </button>
                <button
                  onClick={() => setActiveTab('activities')}
                  style={{
                    padding: '8px 20px',
                    background: activeTab === 'activities' ? '#1e3c72' : 'transparent',
                    color: activeTab === 'activities' ? 'white' : '#1e3c72',
                    border: '2px solid #1e3c72',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  MY ACTIVITIES
                </button>
                <button
                  onClick={() => setActiveTab('points')}
                  style={{
                    padding: '8px 20px',
                    background: activeTab === 'points' ? '#1e3c72' : 'transparent',
                    color: activeTab === 'points' ? 'white' : '#1e3c72',
                    border: '2px solid #1e3c72',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  POINTS
                </button>
                <button
                  onClick={() => setActiveTab('profile')}
                  style={{
                    padding: '8px 20px',
                    background: activeTab === 'profile' ? '#1e3c72' : 'transparent',
                    color: activeTab === 'profile' ? 'white' : '#1e3c72',
                    border: '2px solid #1e3c72',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  PROFILE
                </button>
              </div>
            </div>
            
            <button
              onClick={handleLogout}
              style={{
                padding: '8px 24px',
                background: 'transparent',
                color: '#1e3c72',
                border: '2px solid #1e3c72',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={e => {
                e.target.style.background = '#1e3c72';
                e.target.style.color = 'white';
              }}
              onMouseLeave={e => {
                e.target.style.background = 'transparent';
                e.target.style.color = '#1e3c72';
              }}
            >
              LOGOUT
            </button>
          </div>
        </div>
      </div>

      {/* Main Content - Full Width */}
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto', 
        padding: '40px 30px',
        width: '100%'
      }}>
        
        {/* DASHBOARD HOME TAB */}
        {activeTab === 'dashboard' && (
          <div>
            {/* Welcome Card */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '30px',
              marginBottom: '30px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
              width: '100%'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '40px'
                }}>
                  {user.avatar}
                </div>
                <div>
                  <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e3c72', marginBottom: '5px' }}>
                    Welcome back, {user.name}! 👋
                  </h2>
                  <p style={{ color: '#666' }}>
                    You have {myActivities.length} registered activities • {points} total points
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '20px',
              marginBottom: '40px',
              width: '100%'
            }}>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '15px',
                padding: '20px',
                textAlign: 'center',
                border: '1px solid rgba(255,215,0,0.2)'
              }}>
                <div style={{ fontSize: '32px', marginBottom: '10px', color: '#FFD700' }}>📋</div>
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>{myActivities.length}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)' }}>Activities</p>
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '15px',
                padding: '20px',
                textAlign: 'center',
                border: '1px solid rgba(255,215,0,0.2)'
              }}>
                <div style={{ fontSize: '32px', marginBottom: '10px', color: '#FFD700' }}>⭐</div>
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>{points}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)' }}>Total Points</p>
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '15px',
                padding: '20px',
                textAlign: 'center',
                border: '1px solid rgba(255,215,0,0.2)'
              }}>
                <div style={{ fontSize: '32px', marginBottom: '10px', color: '#FFD700' }}>🏆</div>
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>{myActivities.filter(a => a.status === 'Completed').length}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)' }}>Certificates</p>
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '15px',
                padding: '20px',
                textAlign: 'center',
                border: '1px solid rgba(255,215,0,0.2)'
              }}>
                <div style={{ fontSize: '32px', marginBottom: '10px', color: '#FFD700' }}>⏳</div>
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>{myActivities.filter(a => a.status === 'Registered').length}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)' }}>Upcoming</p>
              </div>
            </div>

            {/* Recent Activities Preview */}
            <h2 style={{ color: 'white', fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>
              Recent Activities
            </h2>
            <div style={{ display: 'grid', gap: '15px', width: '100%' }}>
              {myActivities.slice(0, 3).map(activity => (
                <div key={activity.id} style={{
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '10px',
                  padding: '15px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px',
                  border: '1px solid rgba(255,215,0,0.2)',
                  width: '100%'
                }}>
                  <span style={{ fontSize: '32px' }}>{activity.icon}</span>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ color: 'white', fontWeight: 'bold' }}>{activity.title}</h4>
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                      {activity.date} • {activity.time} • {activity.venue}
                    </p>
                  </div>
                  <span style={{
                    padding: '4px 12px',
                    background: activity.status === 'Completed' ? '#4CAF50' : '#FFD700',
                    color: activity.status === 'Completed' ? 'white' : '#000',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    {activity.status}
                  </span>
                  <button
                    onClick={() => handleViewDetails(activity)}
                    style={{
                      padding: '6px 12px',
                      background: 'transparent',
                      color: 'white',
                      border: '1px solid white',
                      borderRadius: '15px',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    View
                  </button>
                </div>
              ))}
            </div>

            {/* View All Activities Button */}
            {myActivities.length > 0 && (
              <div style={{ textAlign: 'center', marginTop: '20px' }}>
                <button
                  onClick={() => setActiveTab('activities')}
                  style={{
                    padding: '10px 30px',
                    background: 'transparent',
                    color: '#FFD700',
                    border: '2px solid #FFD700',
                    borderRadius: '30px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  VIEW ALL ACTIVITIES →
                </button>
              </div>
            )}
          </div>
        )}

        {/* EXPLORE EVENTS TAB */}
        {activeTab === 'explore' && (
          <div style={{ width: '100%' }}>
            <h2 style={{ color: 'white', fontSize: '32px', fontWeight: 'bold', marginBottom: '30px', textAlign: 'center' }}>
              EXPLORE <span style={{ color: '#FFD700' }}>EVENTS</span>
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '24px',
              width: '100%'
            }}>
              {exploreEvents.map(event => {
                const isRegistered = isEventRegistered(event.id);
                
                return (
                  <div key={event.id} style={{
                    position: 'relative',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                    transition: 'all 0.3s ease',
                    height: '280px',
                    cursor: 'pointer',
                    width: '100%',
                    border: isRegistered ? '3px solid #4CAF50' : 'none'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = `0 20px 40px ${event.color}80`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
                  }}>
                    {/* Background Image */}
                    <img 
                      src={event.imageUrl || "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=200&fit=crop"}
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
                      opacity: 0.85
                    }} />

                    {/* Registered Badge */}
                    {isRegistered && (
                      <div style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: '#4CAF50',
                        color: 'white',
                        padding: '5px 15px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        zIndex: 3
                      }}>
                        ✓ REGISTERED
                      </div>
                    )}

                    {/* Content */}
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '20px',
                      color: 'white',
                      zIndex: 2
                    }}>
                      <h3 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '8px' }}>
                        {event.title}
                      </h3>
                      <div style={{ display: 'flex', gap: '16px', marginBottom: '8px', fontSize: '13px' }}>
                        <span>📅 {event.date}</span>
                        <span>⏰ {event.time}</span>
                        <span>📍 {event.venue}</span>
                      </div>
                      <p style={{ fontSize: '13px', marginBottom: '12px', opacity: 0.95 }}>
                        {event.description?.substring(0, 80)}...
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ background: 'rgba(0,0,0,0.6)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px' }}>
                          👥 {event.maxParticipants} spots
                        </span>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewDetails(event);
                            }}
                            style={{
                              padding: '6px 16px',
                              background: 'transparent',
                              color: 'white',
                              border: '2px solid white',
                              borderRadius: '30px',
                              fontSize: '12px',
                              fontWeight: '600',
                              cursor: 'pointer'
                            }}
                          >
                            DETAILS
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleRegistration(event);
                            }}
                            style={{
                              padding: '6px 20px',
                              background: isRegistered ? '#ff4444' : 'white',
                              color: isRegistered ? 'white' : event.color,
                              border: 'none',
                              borderRadius: '30px',
                              fontSize: '12px',
                              fontWeight: '700',
                              cursor: 'pointer'
                            }}
                            onMouseEnter={e => {
                              if (!isRegistered) {
                                e.target.style.background = event.color;
                                e.target.style.color = 'white';
                              }
                            }}
                            onMouseLeave={e => {
                              if (!isRegistered) {
                                e.target.style.background = 'white';
                                e.target.style.color = event.color;
                              }
                            }}>
                            {isRegistered ? 'UNREGISTER' : 'REGISTER'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {(!exploreEvents || exploreEvents.length === 0) && (
              <div style={{ textAlign: 'center', color: 'white', padding: '40px' }}>
                No events available. Please check back later!
              </div>
            )}
          </div>
        )}

        {/* MY ACTIVITIES TAB */}
        {activeTab === 'activities' && (
          <div style={{ width: '100%' }}>
            <h2 style={{ color: 'white', fontSize: '32px', fontWeight: 'bold', marginBottom: '30px', textAlign: 'center' }}>
              MY <span style={{ color: '#FFD700' }}>ACTIVITIES</span>
            </h2>
            {myActivities.length === 0 ? (
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '20px',
                padding: '50px',
                textAlign: 'center',
                width: '100%'
              }}>
                <span style={{ fontSize: '64px', display: 'block', marginBottom: '20px' }}>😕</span>
                <h3 style={{ color: 'white', fontSize: '24px', marginBottom: '10px' }}>No Activities Yet</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '20px' }}>
                  You haven't registered for any activities.
                </p>
                <button
                  onClick={() => setActiveTab('explore')}
                  style={{
                    padding: '12px 30px',
                    background: '#FFD700',
                    color: '#1e3c72',
                    border: 'none',
                    borderRadius: '30px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  Explore Events
                </button>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '20px', width: '100%' }}>
                {myActivities.map(activity => (
                  <div key={activity.id} style={{
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '15px',
                    padding: '20px',
                    display: 'flex',
                    gap: '20px',
                    border: '1px solid rgba(255,215,0,0.2)',
                    width: '100%'
                  }}>
                    <img 
                      src={activity.image}
                      alt={activity.title}
                      style={{
                        width: '150px',
                        height: '100px',
                        borderRadius: '10px',
                        objectFit: 'cover',
                        cursor: 'pointer'
                      }}
                      onClick={() => handleViewDetails(activity)}
                    />
                    <div style={{ flex: 1 }}>
                      <h3 style={{ color: activity.color, fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>
                        {activity.title}
                      </h3>
                      <div style={{ display: 'flex', gap: '20px', marginBottom: '8px', fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>
                        <span>📅 {activity.date}</span>
                        <span>⏰ {activity.time}</span>
                        <span>📍 {activity.venue}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '10px' }}>
                        <span style={{
                          padding: '4px 12px',
                          background: activity.status === 'Completed' ? '#4CAF50' : activity.status === 'Registered' ? '#FFD700' : '#FFA500',
                          color: activity.status === 'Completed' ? 'white' : '#000',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}>
                          {activity.status}
                        </span>
                        <span style={{ color: '#FFD700', fontSize: '14px' }}>
                          ⭐ {activity.points} points
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                          onClick={() => handleViewDetails(activity)}
                          style={{
                            padding: '6px 16px',
                            background: 'transparent',
                            color: 'white',
                            border: '1px solid white',
                            borderRadius: '20px',
                            fontSize: '12px',
                            cursor: 'pointer'
                          }}
                        >
                          View Details
                        </button>
                        {activity.status === 'Completed' && (
                          <button
                            onClick={() => handleViewCertificate(activity.id)}
                            style={{
                              padding: '6px 16px',
                              background: '#4CAF50',
                              color: 'white',
                              border: 'none',
                              borderRadius: '20px',
                              fontSize: '12px',
                              cursor: 'pointer'
                            }}
                          >
                            Get Certificate
                          </button>
                        )}
                        {activity.status !== 'Completed' && (
                          <button
                            onClick={() => handleCancelRegistration(activity.id)}
                            style={{
                              padding: '6px 16px',
                              background: '#ff4444',
                              color: 'white',
                              border: 'none',
                              borderRadius: '20px',
                              fontSize: '12px',
                              cursor: 'pointer'
                            }}
                          >
                            Unregister
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* POINTS TAB */}
        {activeTab === 'points' && (
          <div style={{ width: '100%' }}>
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '20px',
              padding: '40px',
              marginBottom: '30px',
              textAlign: 'center',
              width: '100%'
            }}>
              <span style={{ fontSize: '80px', display: 'block', marginBottom: '20px' }}>⭐</span>
              <h2 style={{ color: '#FFD700', fontSize: '48px', fontWeight: 'bold', marginBottom: '10px' }}>
                {points} Points
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '18px' }}>
                Total Points Earned from Activities
              </p>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '20px',
              width: '100%'
            }}>
              <div style={{ 
                background: 'rgba(255,255,255,0.05)', 
                borderRadius: '15px', 
                padding: '20px',
                textAlign: 'center',
                border: points < 100 ? '2px solid #FFD700' : 'none'
              }}>
                <h3 style={{ color: '#FFD700', fontSize: '20px', marginBottom: '10px' }}>🥉 Bronze</h3>
                <p style={{ color: 'white', fontSize: '24px', fontWeight: 'bold' }}>0-100</p>
                {points < 100 && <p style={{ color: '#4CAF50', marginTop: '10px' }}>Current Level</p>}
              </div>
              <div style={{ 
                background: 'rgba(255,255,255,0.05)', 
                borderRadius: '15px', 
                padding: '20px',
                textAlign: 'center',
                border: points >= 100 && points < 300 ? '2px solid #FFD700' : 'none'
              }}>
                <h3 style={{ color: '#FFD700', fontSize: '20px', marginBottom: '10px' }}>🥈 Silver</h3>
                <p style={{ color: 'white', fontSize: '24px', fontWeight: 'bold' }}>101-300</p>
                {points >= 100 && points < 300 && <p style={{ color: '#4CAF50', marginTop: '10px' }}>Current Level</p>}
              </div>
              <div style={{ 
                background: 'rgba(255,255,255,0.05)', 
                borderRadius: '15px', 
                padding: '20px',
                textAlign: 'center',
                border: points >= 300 ? '2px solid #FFD700' : 'none'
              }}>
                <h3 style={{ color: '#FFD700', fontSize: '20px', marginBottom: '10px' }}>🥇 Gold</h3>
                <p style={{ color: 'white', fontSize: '24px', fontWeight: 'bold' }}>301+</p>
                {points >= 300 && <p style={{ color: '#4CAF50', marginTop: '10px' }}>Current Level</p>}
              </div>
            </div>
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            padding: '40px',
            maxWidth: '600px',
            margin: '0 auto',
            width: '100%'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <div style={{
                width: '100px',
                height: '100px',
                background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '50px',
                margin: '0 auto 20px'
              }}>
                {user.avatar}
              </div>
              <h2 style={{ color: 'white', fontSize: '28px', fontWeight: 'bold' }}>{user.name}</h2>
              <p style={{ color: '#FFD700', fontSize: '16px' }}>Student</p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>Email</span>
                <span style={{ color: 'white', fontWeight: '500' }}>{user.email}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>College</span>
                <span style={{ color: 'white', fontWeight: '500' }}>{user.college || 'KL University'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>Year</span>
                <span style={{ color: 'white', fontWeight: '500' }}>{user.year || '2nd Year'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>Member Since</span>
                <span style={{ color: 'white', fontWeight: '500' }}>2026</span>
              </div>
            </div>

            {/* Profile Action Buttons */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={handleEditProfile}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: '#FFD700',
                  color: '#1e3c72',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                EDIT PROFILE
              </button>
              <button
                onClick={() => setActiveTab('dashboard')}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: 'transparent',
                  color: 'white',
                  border: '2px solid white',
                  borderRadius: '10px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                BACK
              </button>
            </div>
          </div>
        )}
      </div>

      <style>
        {`
          @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

export default StudentPanel;