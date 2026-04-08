import React from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const StudentLayout = () => {
  // Check if user is logged in and is student
  const isStudent = true; // This will come from auth context later
  const location = useLocation();
  
  if (!isStudent) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <Navbar />
      <div style={{ flex: 1, paddingTop: '70px' }}>
        {/* Student Sidebar */}
        <div style={{
          display: 'flex',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '20px',
          gap: '20px'
        }}>
          {/* Sidebar */}
          <div style={{
            width: '250px',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '15px',
            padding: '20px',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px',
                margin: '0 auto 10px'
              }}>
                👨‍🎓
              </div>
              <h3 style={{ color: 'white', fontSize: '18px' }}>John Doe</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>Student</p>
            </div>
            
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Dashboard Link */}
              <Link to="/student" style={{
                padding: '12px',
                background: location.pathname === '/student' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'}
              onMouseLeave={e => e.target.style.background = location.pathname === '/student' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'}>
                <span>📊</span> Dashboard
              </Link>

              {/* My Activities Link */}
              <Link to="/student/activities" style={{
                padding: '12px',
                background: location.pathname === '/student/activities' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'}
              onMouseLeave={e => e.target.style.background = location.pathname === '/student/activities' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'}>
                <span>📋</span> My Activities
              </Link>

              {/* Events Link - FIXED */}
              <Link to="/events" style={{
                padding: '12px',
                background: location.pathname === '/events' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'}
              onMouseLeave={e => e.target.style.background = location.pathname === '/events' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'}>
                <span>📅</span> Events
              </Link>

              {/* Certificates Link */}
              <Link to="/student/certificates" style={{
                padding: '12px',
                background: location.pathname === '/student/certificates' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'}
              onMouseLeave={e => e.target.style.background = location.pathname === '/student/certificates' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'}>
                <span>🏆</span> Certificates
              </Link>

              {/* Profile Link */}
              <Link to="/student/profile" style={{
                padding: '12px',
                background: location.pathname === '/student/profile' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'}
              onMouseLeave={e => e.target.style.background = location.pathname === '/student/profile' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'}>
                <span>⚙️</span> Profile
              </Link>
            </nav>
          </div>

          {/* Main Content */}
          <div style={{ flex: 1 }}>
            <Outlet />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default StudentLayout;