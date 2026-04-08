import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Check login status on every render
  useEffect(() => {
    const token = localStorage.getItem('token');
    console.log('Navbar - Token:', token); // Debug: Check console
    setIsLoggedIn(token ? true : false);
  }, [location]); // Re-run when route changes

  // Hide navbar on login page
  if (location.pathname === '/login') {
    return null;
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    console.log('Logged out, token removed');
    navigate('/');
  };

  return (
    <nav style={{
      background: '#ffffff',
      padding: '20px 50px',
      borderBottom: '1px solid #eaeaea',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        
        {/* Logo */}
        <Link to="/" style={{ 
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '15px'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 20px rgba(102, 126, 234, 0.3)'
          }}>
            <span style={{ color: 'white', fontSize: '28px', fontWeight: 'bold' }}>C</span>
          </div>
          <div>
            <span style={{ 
              fontSize: '32px', 
              fontWeight: '800',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '1.5px'
            }}>
              CLUB
            </span>
            <span style={{ 
              fontSize: '32px', 
              fontWeight: '800',
              color: '#333',
              letterSpacing: '1.5px'
            }}>
              CONNECT
            </span>
          </div>
        </Link>

        {/* Right Side Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          
          {/* Home Button */}
          <Link to="/" style={{
            color: location.pathname === '/' ? '#667eea' : '#555',
            textDecoration: 'none',
            fontSize: '18px',
            fontWeight: location.pathname === '/' ? '700' : '600',
            padding: '12px 25px',
            borderRadius: '50px',
            background: location.pathname === '/' ? 'rgba(102, 126, 234, 0.1)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ fontSize: '22px' }}>🏠</span>
            Home
          </Link>

          {/* Events Button */}
          <Link to="/events" style={{
            color: location.pathname === '/events' ? '#667eea' : '#555',
            textDecoration: 'none',
            fontSize: '18px',
            fontWeight: location.pathname === '/events' ? '700' : '600',
            padding: '12px 25px',
            borderRadius: '50px',
            background: location.pathname === '/events' ? 'rgba(102, 126, 234, 0.1)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ fontSize: '22px' }}>📅</span>
            Events
          </Link>

          {/* About Button */}
          <Link to="/about" style={{
            color: location.pathname === '/about' ? '#667eea' : '#555',
            textDecoration: 'none',
            fontSize: '18px',
            fontWeight: location.pathname === '/about' ? '700' : '600',
            padding: '12px 25px',
            borderRadius: '50px',
            background: location.pathname === '/about' ? 'rgba(102, 126, 234, 0.1)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ fontSize: '22px' }}>ℹ️</span>
            About
          </Link>

          {/* Clubs Button */}
          <Link to="/clubs" style={{
            color: location.pathname === '/clubs' ? '#667eea' : '#555',
            textDecoration: 'none',
            fontSize: '18px',
            fontWeight: location.pathname === '/clubs' ? '700' : '600',
            padding: '12px 25px',
            borderRadius: '50px',
            background: location.pathname === '/clubs' ? 'rgba(102, 126, 234, 0.1)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ fontSize: '22px' }}>🔍</span>
            Find Clubs
          </Link>

          {/* Login/Logout Button - Dynamic */}
          {!isLoggedIn ? (
            // Show Login button when NOT logged in
            <Link to="/login" style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: '#ffffff',
              textDecoration: 'none',
              padding: '14px 35px',
              borderRadius: '50px',
              fontSize: '18px',
              fontWeight: '700',
              boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginLeft: '10px'
            }}>
              <span style={{ fontSize: '22px' }}>🔐</span>
              Login / Signup
            </Link>
          ) : (
            // Show Logout button when logged in
            <button onClick={handleLogout} style={{
              background: '#ff4444',
              color: '#ffffff',
              padding: '14px 35px',
              borderRadius: '50px',
              fontSize: '18px',
              fontWeight: '700',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(255, 68, 68, 0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginLeft: '10px'
            }}>
              <span style={{ fontSize: '22px' }}>👋</span>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;