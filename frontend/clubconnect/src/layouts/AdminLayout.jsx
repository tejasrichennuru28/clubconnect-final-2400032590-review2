import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const AdminLayout = () => {
  // Check if user is logged in and is admin
  const isAdmin = true; // This will come from auth context later
  
  if (!isAdmin) {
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
        {/* Admin Sidebar */}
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
                👑
              </div>
              <h3 style={{ color: 'white', fontSize: '18px' }}>Admin User</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>Administrator</p>
            </div>
            
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a href="/admin" style={{
                padding: '12px',
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'}
              onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.1)'}>
                📊 Dashboard
              </a>
              <a href="/admin/events" style={{
                padding: '12px',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.target.style.background = 'transparent'}>
                📅 Manage Events
              </a>
              <a href="/admin/communities" style={{
                padding: '12px',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.target.style.background = 'transparent'}>
                👥 Communities
              </a>
              <a href="/admin/students" style={{
                padding: '12px',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.target.style.background = 'transparent'}>
                🧑‍🎓 Students
              </a>
              <a href="/admin/reports" style={{
                padding: '12px',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.target.style.background = 'transparent'}>
                📊 Reports
              </a>
              <a href="/admin/settings" style={{
                padding: '12px',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '10px',
                transition: 'all 0.3s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.target.style.background = 'transparent'}>
                ⚙️ Settings
              </a>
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

export default AdminLayout;