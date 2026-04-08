import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaYoutube, FaTelegram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #0a2b4e 0%, #1e3c72 100%)',
      color: 'white',
      padding: '60px 0 25px',
      marginTop: 'auto',
      boxShadow: '0 -10px 30px rgba(0,0,0,0.1)'
    }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '0 30px' }}>
        
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '50px'
        }}>
          
          {/* Column 1: Brand Section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '25px' }}>
              <div style={{
                background: '#FFD700',
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                color: '#1e3c72',
                fontWeight: 'bold',
                boxShadow: '0 10px 20px rgba(255,215,0,0.3)'
              }}>
                KL
              </div>
              <h3 style={{ 
                fontSize: '28px', 
                fontWeight: '700',
                color: '#FFD700',
                margin: 0,
                letterSpacing: '1px'
              }}>
                CLUBCONNECT
              </h3>
            </div>
            
            <p style={{ 
              color: '#rgba(255,255,255,0.9)', 
              lineHeight: '1.8', 
              fontSize: '15px',
              marginBottom: '25px'
            }}>
              KL University's official platform for organizing and managing student extracurricular activities including clubs, sports, and cultural events.
            </p>
            
            {/* Social Media Icons */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <a 
                href="https://facebook.com/kluniversity" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  background: '#1877f2',
                  color: 'white',
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 20px rgba(24,119,242,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <FaFacebook />
              </a>
              
              <a 
                href="https://youtube.com/kluniversity" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  background: '#ff0000',
                  color: 'white',
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 20px rgba(255,0,0,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <FaYoutube />
              </a>
              
              <a 
                href="https://telegram.com/kluniversity" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  background: '#0088cc',
                  color: 'white',
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,136,204,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <FaTelegram />
              </a>
              
              <a 
                href="https://whatsapp.com/channel/kluniversity" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  background: '#25D366',
                  color: 'white',
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 20px rgba(37,211,102,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 style={{ 
              fontSize: '20px', 
              fontWeight: '600', 
              marginBottom: '25px',
              color: '#FFD700',
              borderBottom: '2px solid #FFD700',
              paddingBottom: '10px',
              display: 'inline-block'
            }}>
              Quick Links
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {[
                { to: '/', label: 'Home' },
                { to: '/events', label: 'Events' },
                { to: '/about', label: 'About KL University' },
                { to: '/clubs', label: 'Clubs' },
                { to: '/activities', label: 'Activities' },
                { to: '/contact', label: 'Contact' }
              ].map((link, index) => (
                <li key={index} style={{ marginBottom: '12px' }}>
                  <Link 
                    to={link.to} 
                    style={{ 
                      color: 'white', 
                      textDecoration: 'none',
                      fontSize: '15px',
                      transition: 'all 0.3s ease',
                      display: 'inline-block'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#FFD700';
                      e.target.style.transform = 'translateX(5px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = 'white';
                      e.target.style.transform = 'translateX(0)';
                    }}
                  >
                    → {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 style={{ 
              fontSize: '20px', 
              fontWeight: '600', 
              marginBottom: '25px',
              color: '#FFD700',
              borderBottom: '2px solid #FFD700',
              paddingBottom: '10px',
              display: 'inline-block'
            }}>
              KL University Contact
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{
                  background: 'rgba(255,215,0,0.1)',
                  padding: '10px',
                  borderRadius: '10px',
                  color: '#FFD700',
                  fontSize: '20px'
                }}>
                  📧
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '12px', color: '#FFD700' }}>Email</p>
                  <p style={{ margin: 0, color: 'white', fontSize: '15px' }}>clubconnect@kluniversity.edu.in</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{
                  background: 'rgba(255,215,0,0.1)',
                  padding: '10px',
                  borderRadius: '10px',
                  color: '#FFD700',
                  fontSize: '20px'
                }}>
                  📞
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '12px', color: '#FFD700' }}>Phone</p>
                  <p style={{ margin: 0, color: 'white', fontSize: '15px' }}>+91 123 456 7890</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{
                  background: 'rgba(255,215,0,0.1)',
                  padding: '10px',
                  borderRadius: '10px',
                  color: '#FFD700',
                  fontSize: '20px'
                }}>
                  📍
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '12px', color: '#FFD700' }}>Address</p>
                  <p style={{ margin: 0, color: 'white', fontSize: '15px' }}>KL University, Vaddeswaram, Guntur, Andhra Pradesh 522502</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter & Timing */}
          <div>
            <h3 style={{ 
              fontSize: '20px', 
              fontWeight: '600', 
              marginBottom: '25px',
              color: '#FFD700',
              borderBottom: '2px solid #FFD700',
              paddingBottom: '10px',
              display: 'inline-block'
            }}>
              Stay Updated
            </h3>
            <p style={{ color: '#ffffffcc', marginBottom: '20px', fontSize: '14px', lineHeight: '1.6' }}>
              Subscribe to get updates about new events, clubs, and activities at KL University.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input 
                type="email" 
                placeholder="Enter your KL email" 
                style={{
                  padding: '15px',
                  border: '2px solid #ffd7004d',
                  borderRadius: '12px',
                  background: '#ffffff1a',
                  color: 'white',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#FFD700'}
                onBlur={(e) => e.target.style.borderColor = '#ffd7004d'}
              />
              <button style={{
                padding: '15px',
                background: '#FFD700',
                color: '#1e3c72',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '16px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#ffed4a';
                e.target.style.transform = 'scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#FFD700';
                e.target.style.transform = 'scale(1)';
              }}>
                Subscribe Now
              </button>
            </div>
            
            {/* Office Hours */}
            <div style={{ marginTop: '25px' }}>
              <p style={{ color: '#FFD700', marginBottom: '5px', fontWeight: 'bold' }}>Office Hours</p>
              <p style={{ color: '#ffffffcc', margin: '3px 0', fontSize: '14px' }}>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p style={{ color: '#ffffffcc', margin: '3px 0', fontSize: '14px' }}>Saturday: 9:00 AM - 1:00 PM</p>
              <p style={{ color: '#ffffffcc', margin: '3px 0', fontSize: '14px' }}>Sunday: Closed</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '25px',
          borderTop: '2px solid rgba(255,215,0,0.2)',
          color: '#ffffff99',
          fontSize: '14px',
          flexWrap: 'wrap',
          gap: '15px'
        }}>
          <p style={{ margin: 0 }}>
            © {new Date().getFullYear()} KL University. All rights reserved. | 18 Editions of Festivities
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link to="/privacy" style={{ color: '#ffffff99', textDecoration: 'none' }}>Privacy Policy</Link>
            <Link to="/terms" style={{ color: '#ffffff99', textDecoration: 'none' }}>Terms of Use</Link>
            <Link to="/sitemap" style={{ color: '#ffffff99', textDecoration: 'none' }}>Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;