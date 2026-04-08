import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showSplash, setShowSplash] = useState(true);
  const [showLoginSuccess, setShowLoginSuccess] = useState(false);

  // Check if user is logged in and show success message
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
      
      // Check if just logged in 
      const justLoggedIn = localStorage.getItem('justLoggedIn');
      if (justLoggedIn === 'true') {
        setShowLoginSuccess(true);
        localStorage.removeItem('justLoggedIn');
        
        // Auto hide success message after 3 seconds
        setTimeout(() => {
          setShowLoginSuccess(false);
        }, 3000);
      }
    }
  }, []);

  // Splash Screen Timer - 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Upcoming Events with Beautiful Posters
  const upcomingEvents = [
    {
      id: 1,
      title: "BASKETBALL CHAMPIONSHIP",
      date: "April 5, 2026",
      time: "10:00 AM",
      venue: "Sports Complex",
      description: "Inter-college basketball tournament with teams from 20+ colleges. Exciting prizes and certificates for winners.",
      icon: "🏀",
      color: "#FF6B6B",
      category: "Sports",
      spots: 50,
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop",
      gradient: "linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%)"
    },
    {
      id: 2,
      title: "CODING HACKATHON",
      date: "April 5, 2026",
      time: "9:00 AM",
      venue: "CS Department",
      description: "24-hour coding challenge to solve real-world problems. Win cash prizes and internship opportunities.",
      icon: "💻",
      color: "#4ECDC4",
      category: "Technology",
      spots: 100,
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
      gradient: "linear-gradient(135deg, #4ECDC4 0%, #6EE0D8 100%)"
    },
    {
      id: 3,
      title: "DRAMA FEST",
      date: "April 5, 2026",
      time: "2:00 PM",
      venue: "Open Air Theatre",
      description: "One-act plays, monologues and mime performances by college drama clubs. Theme: Eternal Harmony.",
      icon: "🎭",
      color: "#FF8B94",
      category: "Cultural",
      spots: 30,
      image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&h=400&fit=crop",
      gradient: "linear-gradient(135deg, #FF8B94 0%, #FFB0B7 100%)"
    },
    {
      id: 4,
      title: "MUSIC NIGHT",
      date: "April 5, 2026",
      time: "6:00 PM",
      venue: "Main Stage",
      description: "Solo and group music performances featuring rock, classical and fusion genres. Guest performances by renowned artists.",
      icon: "🎵",
      color: "#6C5CE7",
      category: "Cultural",
      spots: 200,
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=400&fit=crop",
      gradient: "linear-gradient(135deg, #6C5CE7 0%, #8B7CF0 100%)"
    }
  ];

  // Handle Register Click - Direct Login Page ONLY
  const handleRegisterClick = (event) => {
    console.log("Register clicked for:", event.title);
    
    // Always go to login page regardless of login status
    // No registration happens here
    navigate('/login');
  };

  // If splash screen is showing
  if (showSplash) {
    return (
      <div style={{
        background: '#000000',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999
      }}>
        <div style={{
          textAlign: 'center',
          animation: 'fadeInOut 3s ease-in-out'
        }}>
          <h1 style={{
            color: '#FFD700',
            fontSize: '82px',
            fontWeight: '900',
            textTransform: 'uppercase',
            letterSpacing: '8px',
            marginBottom: '20px',
            textShadow: '0 0 30px rgba(255,215,0,0.7), 0 0 60px rgba(255,215,0,0.5)',
            animation: 'glow 1.5s ease-in-out infinite alternate'
          }}>
            CLUBCONNECT
          </h1>
          <p style={{
            color: 'rgba(255,255,255,0.8)',
            fontSize: '24px',
            fontWeight: '300',
            letterSpacing: '4px',
            animation: 'fadeIn 2s ease-in-out'
          }}>
            Where Students Connect
          </p>
        </div>
      </div>
    );
  }

  // Main Home Page (after splash screen)
  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #0B1E33 0%, #1A3B5E 100%)',
      minHeight: '100vh',
      width: '100%',
      position: 'relative',
      overflow: 'hidden',
      color: 'white',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '5%',
        right: '5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(255,215,0,0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 25s infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '5%',
        left: '5%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 20s infinite reverse'
      }} />

      {/* Login Success Message */}
      {showLoginSuccess && (
        <div style={{
          position: 'fixed',
          top: '100px',
          right: '20px',
          background: '#4CAF50',
          color: 'white',
          padding: '16px 24px',
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)',
          zIndex: 1000,
          animation: 'slideIn 0.3s ease, fadeOut 0.3s ease 2.7s'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>✅</span>
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>Login Successful!</h4>
              <p style={{ fontSize: '14px', opacity: 0.9 }}>Welcome back, {user?.name}!</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '20px 24px',
        position: 'relative',
        zIndex: 2
      }}>
        {/* Menu Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px',
          padding: '20px 0',
          borderBottom: '2px solid rgba(255,215,0,0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <span style={{ fontSize: '32px', color: '#FFD700' }}>☰</span>
            <h1 style={{
              color: '#FFD700',
              fontSize: '32px',
              fontWeight: '800',
              letterSpacing: '2px'
            }}>
              CLUBCONNECT
            </h1>
          </div>
        </div>

        {/* Hero Section */}
        <div style={{
          textAlign: 'center',
          marginBottom: '40px',
          padding: '20px 0'
        }}>
          <h2 style={{
            color: 'white',
            fontSize: '72px',
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '6px',
            marginBottom: '16px',
            textShadow: '0 0 20px rgba(255,215,0,0.3)'
          }}>
            KL UTSAV 2026
          </h2>
          
          <p style={{
            color: '#FFD700',
            fontSize: '22px',
            fontWeight: '400',
            fontStyle: 'italic',
            marginBottom: '16px',
            opacity: 0.95
          }}>
            for Eternal Harmony
          </p>

          <p style={{
            color: 'white',
            fontSize: '28px',
            fontWeight: '600',
            marginBottom: '32px',
            opacity: 0.9
          }}>
            April 5, 2026
          </p>
        </div>

        {/* Exhibit Talent Section */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{
            color: 'rgba(255,255,255,0.85)',
            fontSize: '24px',
            fontWeight: '400'
          }}>
            Exhibit your Talent in
          </p>
          <p style={{
            color: '#FFD700',
            fontSize: '56px',
            fontWeight: '800',
            marginTop: '4px',
            lineHeight: 1.2
          }}>
            80+ EVENTS
          </p>
        </div>

        {/* Upcoming Events Section - Beautiful Posters */}
        <div style={{ marginBottom: '60px' }}>
          <h2 style={{
            color: 'white',
            fontSize: '36px',
            fontWeight: '700',
            marginBottom: '32px',
            textAlign: 'center',
            letterSpacing: '1px'
          }}>
            UPCOMING <span style={{ color: '#FFD700' }}>EVENTS</span>
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '24px'
          }}>
            {upcomingEvents.map(event => (
              <div key={event.id} style={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                transition: 'all 0.3s ease',
                height: '320px'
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
                  src={event.image}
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
                  {/* Event Title with Icon */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '28px' }}>{event.icon}</span>
                    <h3 style={{
                      fontSize: '22px',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                      color: 'white'
                    }}>
                      {event.title}
                    </h3>
                  </div>

                  {/* Date and Time */}
                  <div style={{
                    display: 'flex',
                    gap: '16px',
                    marginBottom: '8px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    <span>📅 {event.date}</span>
                    <span>⏰ {event.time}</span>
                    <span>📍 {event.venue}</span>
                  </div>

                  {/* Description */}
                  <p style={{
                    fontSize: '13px',
                    marginBottom: '12px',
                    lineHeight: '1.5',
                    opacity: 0.95,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {event.description}
                  </p>

                  {/* Spots and Register Button */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span style={{
                      background: 'rgba(0,0,0,0.6)',
                      padding: '6px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600',
                      backdropFilter: 'blur(5px)',
                      border: '1px solid rgba(255,255,255,0.3)'
                    }}>
                      👥 {event.spots} spots
                    </span>

                    {/* Register Button */}
                    <button
                      onClick={() => handleRegisterClick(event)}
                      style={{
                        padding: '8px 24px',
                        background: 'white',
                        color: event.color,
                        border: 'none',
                        borderRadius: '30px',
                        fontSize: '14px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                      }}
                      onMouseEnter={e => {
                        e.target.style.transform = 'scale(1.05)';
                        e.target.style.background = event.color;
                        e.target.style.color = 'white';
                      }}
                      onMouseLeave={e => {
                        e.target.style.transform = 'scale(1)';
                        e.target.style.background = 'white';
                        e.target.style.color = event.color;
                      }}>
                      REGISTER NOW
                    </button>
                  </div>
                </div>

                {/* Icon Decoration */}
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  fontSize: '48px',
                  opacity: 0.2,
                  transform: 'rotate(10deg)'
                }}>
                  {event.icon}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About Theme Section */}
        <div style={{
          background: 'rgba(255,215,0,0.05)',
          borderRadius: '24px',
          padding: '40px',
          marginBottom: '40px',
          border: '1px solid rgba(255,215,0,0.2)'
        }}>
          <h3 style={{
            color: '#FFD700',
            fontSize: '28px',
            fontWeight: '700',
            marginBottom: '20px',
            textAlign: 'center',
            letterSpacing: '1px'
          }}>
            ABOUT THE THEME
          </h3>
          
          <h4 style={{
            color: 'white',
            fontSize: '22px',
            fontWeight: '600',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            KL UTSAV 2026 – For Eternal Harmony
          </h4>
          
          <p style={{
            color: 'rgba(255,255,255,0.9)',
            fontSize: '16px',
            lineHeight: '1.8',
            textAlign: 'center',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            KL University proudly presents the 19th edition of KL UTSAV 2026, a national-level convergence 
            of talent centered on the theme "Eternal Harmony." This three-day extravaganza from April 5th to 7th, 2026, 
            brings together over 20,000 participants from 350+ colleges across the nation. With 80+ events spanning 
            sports, culture, arts, and technology, and a prize pool exceeding ₹17,00,000, KL UTSAV stands as a premier 
            platform for nurturing young talent and fostering national integration through creative expression.
          </p>
        </div>

        {/* Footer */}
        <footer style={{
          borderTop: '1px solid rgba(255,215,0,0.15)',
          padding: '30px 0',
          marginTop: '20px',
          textAlign: 'center',
          color: 'rgba(255,255,255,0.5)',
          fontSize: '14px'
        }}>
          <p>© 2026 CLUBCONNECT. All rights reserved. | 18 Editions of Festivities</p>
        </footer>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            25% { transform: translate(30px, -30px) rotate(5deg); }
            50% { transform: translate(50px, 0) rotate(0deg); }
            75% { transform: translate(30px, 30px) rotate(-5deg); }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
          }
        `}
      </style>
    </div>
  );
};

export default Home;