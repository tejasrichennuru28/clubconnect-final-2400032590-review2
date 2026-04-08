import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      role: "Project Director",
      bio: "Leading student engagement initiatives for over 10 years",
      icon: "👩‍🏫"
    },
    {
      name: "Prof. Michael Chen",
      role: "Technical Advisor",
      bio: "Expert in educational technology and platform development",
      icon: "👨‍💻"
    },
    {
      name: "Emily Williams",
      role: "Student Coordinator",
      bio: "Passionate about connecting students with activities",
      icon: "👩‍🎓"
    }
  ];

  const features = [
    {
      title: "For Students",
      items: [
        "Easy registration for events and activities",
        "Track your participation hours",
        "Get personalized recommendations",
        "Connect with like-minded peers",
        "Earn certificates and badges"
      ],
      icon: "👥"
    },
    {
      title: "For Administrators",
      items: [
        "Manage events and activities",
        "Track student participation",
        "Generate reports and analytics",
        "Send notifications",
        "Manage club memberships"
      ],
      icon: "👑"
    }
  ];

  const stats = [
    { number: "500+", label: "Active Students", icon: "👨‍🎓" },
    { number: "50+", label: "Clubs & Events", icon: "🎯" },
    { number: "1000+", label: "Activities Completed", icon: "🏆" },
    { number: "24/7", label: "Support Available", icon: "🕐" }
  ];

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      width: '100%',
      paddingTop: '70px'
    }}>
      {/* Header */}
      <div style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.1)', 
        padding: '30px 0',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <h1 style={{ 
            color: 'white', 
            fontSize: '48px', 
            fontWeight: 'bold',
            marginBottom: '15px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
          }}>
            About CLUBCONNECT
          </h1>
          <p style={{ 
            color: 'rgba(255, 255, 255, 0.9)', 
            fontSize: '20px',
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            Empowering students to discover, join, and excel in extracurricular activities
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '50px 20px' }}>
        
        {/* Mission Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '40px',
          marginBottom: '40px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
        }}>
          <h2 style={{ 
            fontSize: '32px', 
            fontWeight: 'bold', 
            color: '#333',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            Our Mission
          </h2>
          <p style={{ 
            fontSize: '18px', 
            color: '#666',
            lineHeight: '1.8',
            textAlign: 'center',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            CLUBCONNECT is dedicated to creating a vibrant campus community where every student 
            can find their passion, develop new skills, and build lasting friendships through 
            extracurricular activities. We believe that learning extends beyond the classroom, 
            and our platform makes it easy for students to get involved and stay engaged.
          </p>
        </div>

        {/* Stats Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '25px',
          marginBottom: '40px'
        }}>
          {stats.map((stat, index) => (
            <div key={index} style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '15px',
              padding: '25px',
              textAlign: 'center',
              boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ fontSize: '48px', marginBottom: '15px' }}>{stat.icon}</div>
              <h3 style={{ fontSize: '32px', fontWeight: 'bold', color: '#667eea' }}>{stat.number}</h3>
              <p style={{ color: '#666', fontSize: '16px' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '30px',
          marginBottom: '40px'
        }}>
          {features.map((feature, index) => (
            <div key={index} style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '30px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                <span style={{ fontSize: '48px' }}>{feature.icon}</span>
                <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#333' }}>{feature.title}</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {feature.items.map((item, i) => (
                  <li key={i} style={{
                    padding: '10px 0',
                    borderBottom: i < feature.items.length - 1 ? '1px solid #f0f0f0' : 'none',
                    color: '#666',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <span style={{ color: '#667eea', fontSize: '18px' }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <h2 style={{ 
          color: 'white', 
          fontSize: '36px', 
          fontWeight: 'bold',
          marginBottom: '30px',
          textAlign: 'center',
          textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
        }}>
          Meet Our Team
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '25px',
          marginBottom: '40px'
        }}>
          {teamMembers.map((member, index) => (
            <div key={index} style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '15px',
              padding: '30px',
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{
                width: '100px',
                height: '100px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '48px',
                margin: '0 auto 20px'
              }}>
                {member.icon}
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#333', marginBottom: '5px' }}>
                {member.name}
              </h3>
              <p style={{ color: '#667eea', fontWeight: 'bold', marginBottom: '10px' }}>
                {member.role}
              </p>
              <p style={{ color: '#666', fontSize: '14px' }}>
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '40px',
          textAlign: 'center',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
        }}>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#333', marginBottom: '20px' }}>
            Get in Touch
          </h2>
          <p style={{ color: '#666', fontSize: '18px', marginBottom: '30px' }}>
            Have questions? We'd love to hear from you!
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            flexWrap: 'wrap'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', marginBottom: '5px' }}>📧</div>
              <p style={{ color: '#333', fontWeight: 'bold' }}>Email</p>
              <p style={{ color: '#667eea' }}>support@clubconnect.com</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', marginBottom: '5px' }}>📞</div>
              <p style={{ color: '#333', fontWeight: 'bold' }}>Phone</p>
              <p style={{ color: '#667eea' }}>+1 (555) 123-4567</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', marginBottom: '5px' }}>📍</div>
              <p style={{ color: '#333', fontWeight: 'bold' }}>Location</p>
              <p style={{ color: '#667eea' }}>University Campus, Room 101</p>
            </div>
          </div>
        </div>

        {/* Back to Home Button */}
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/" style={{
            display: 'inline-block',
            padding: '15px 40px',
            background: 'white',
            color: '#667eea',
            textDecoration: 'none',
            borderRadius: '50px',
            fontWeight: 'bold',
            fontSize: '18px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={e => {
            e.target.style.background = '#667eea';
            e.target.style.color = 'white';
          }}
          onMouseLeave={e => {
            e.target.style.background = 'white';
            e.target.style.color = '#667eea';
          }}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;


