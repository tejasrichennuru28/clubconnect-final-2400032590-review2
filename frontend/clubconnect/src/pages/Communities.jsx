import React from 'react';
import { Link } from 'react-router-dom';

const Communities = () => {
  const categories = [
    { name: "Sports", icon: "⚽", count: 8, color: "#FF6B6B" },
    { name: "Technology", icon: "💻", count: 12, color: "#4ECDC4" },
    { name: "Arts", icon: "🎨", count: 15, color: "#FFD93D" },
    { name: "Music", icon: "🎵", count: 10, color: "#6C5CE7" },
    { name: "Academic", icon: "📚", count: 20, color: "#A8E6CF" },
    { name: "Cultural", icon: "🌍", count: 14, color: "#FF8B94" }
  ];

  const featuredCommunities = [
    {
      id: 1,
      name: "Basketball Club",
      category: "Sports",
      members: 45,
      events: 12,
      description: "Join us for practice every Tuesday and Thursday!",
      icon: "🏀",
      color: "#FF6B6B",
      active: true
    },
    {
      id: 2,
      name: "Coding Club",
      category: "Technology",
      members: 78,
      events: 25,
      description: "Learn programming, build projects, and compete in hackathons",
      icon: "💻",
      color: "#4ECDC4",
      active: true
    },
    {
      id: 3,
      name: "Drama Society",
      category: "Arts",
      members: 34,
      events: 8,
      description: "Express yourself through theater and performance",
      icon: "🎭",
      color: "#FFD93D",
      active: true
    },
    {
      id: 4,
      name: "Music Band",
      category: "Music",
      members: 25,
      events: 15,
      description: "From classical to rock - all musicians welcome",
      icon: "🎸",
      color: "#6C5CE7",
      active: true
    },
    {
      id: 5,
      name: "Debate Club",
      category: "Academic",
      members: 32,
      events: 10,
      description: "Sharpen your arguments and public speaking skills",
      icon: "🎤",
      color: "#A8E6CF",
      active: false
    },
    {
      id: 6,
      name: "International Students",
      category: "Cultural",
      members: 56,
      events: 20,
      description: "Connect with students from around the world",
      icon: "🌍",
      color: "#FF8B94",
      active: true
    }
  ];

  const upcomingMeetings = [
    { id: 1, community: "Basketball Club", time: "Today 4:00 PM", location: "Sports Complex", icon: "🏀" },
    { id: 2, community: "Coding Club", time: "Tomorrow 3:30 PM", location: "CS Lab 101", icon: "💻" },
    { id: 3, community: "Drama Society", time: "Wed 5:00 PM", location: "Auditorium", icon: "🎭" },
    { id: 4, community: "Music Band", time: "Thu 6:30 PM", location: "Music Room", icon: "🎸" }
  ];

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      width: '100%',
      paddingTop: '70px'
    }}>
      {/* Header with Gradient */}
      <div style={{ 
        background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
        padding: '60px 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated Background Circles */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          right: '-5%',
          width: '300px',
          height: '300px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-5%',
          width: '400px',
          height: '400px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite'
        }} />
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', position: 'relative' }}>
          <h1 style={{ 
            color: 'white', 
            fontSize: '52px', 
            fontWeight: 'bold',
            marginBottom: '20px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
          }}>
            Communities
          </h1>
          <p style={{ 
            color: 'rgba(255, 255, 255, 0.95)', 
            fontSize: '22px',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Join clubs and communities that match your interests
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        
        {/* Categories Section */}
        <h2 style={{ 
          color: 'white', 
          fontSize: '32px', 
          fontWeight: 'bold',
          marginBottom: '30px',
          textAlign: 'center',
          textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
        }}>
          Browse by Category
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '20px',
          marginBottom: '50px'
        }}>
          {categories.map((cat, index) => (
            <div key={index} style={{
              background: 'white',
              borderRadius: '15px',
              padding: '20px',
              textAlign: 'center',
              cursor: 'pointer',
              borderBottom: `4px solid ${cat.color}`,
              boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = `0 15px 25px ${cat.color}80`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            }}>
              <span style={{ fontSize: '40px', marginBottom: '10px', display: 'block' }}>{cat.icon}</span>
              <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}>{cat.name}</h3>
              <p style={{ color: cat.color, fontSize: '14px', fontWeight: 'bold' }}>{cat.count} clubs</p>
            </div>
          ))}
        </div>

        {/* Featured Communities */}
        <h2 style={{ 
          color: 'white', 
          fontSize: '32px', 
          fontWeight: 'bold',
          marginBottom: '30px',
          textAlign: 'center',
          textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
        }}>
          Featured Communities
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '25px',
          marginBottom: '50px'
        }}>
          {featuredCommunities.map(community => (
            <div key={community.id} style={{
              background: 'white',
              borderRadius: '20px',
              padding: '25px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
              borderLeft: `5px solid ${community.color}`,
              transition: 'all 0.3s ease',
              opacity: community.active ? 1 : 0.7
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = `0 20px 35px ${community.color}80`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ fontSize: '48px' }}>{community.icon}</span>
                  <div>
                    <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333' }}>{community.name}</h3>
                    <span style={{ 
                      fontSize: '12px',
                      padding: '4px 8px',
                      background: community.color,
                      color: 'white',
                      borderRadius: '12px',
                      fontWeight: 'bold'
                    }}>
                      {community.category}
                    </span>
                  </div>
                </div>
                {!community.active && (
                  <span style={{
                    padding: '4px 8px',
                    background: '#ff4444',
                    color: 'white',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    Full
                  </span>
                )}
              </div>

              <p style={{ color: '#4a5568', marginBottom: '15px', lineHeight: '1.6' }}>
                {community.description}
              </p>

              <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', background: '#f7fafc', padding: '10px', borderRadius: '10px' }}>
                <div>
                  <span style={{ fontSize: '20px', marginRight: '5px' }}>👥</span>
                  <span style={{ color: community.color, fontWeight: 'bold' }}>{community.members}</span>
                  <span style={{ color: '#718096', fontSize: '14px' }}> members</span>
                </div>
                <div>
                  <span style={{ fontSize: '20px', marginRight: '5px' }}>📅</span>
                  <span style={{ color: community.color, fontWeight: 'bold' }}>{community.events}</span>
                  <span style={{ color: '#718096', fontSize: '14px' }}> events</span>
                </div>
              </div>

              <button style={{
                width: '100%',
                padding: '12px',
                background: community.active ? community.color : '#cbd5e0',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: community.active ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s ease',
                boxShadow: community.active ? `0 5px 15px ${community.color}80` : 'none'
              }}
              disabled={!community.active}
              onMouseEnter={e => {
                if(community.active) {
                  e.target.style.transform = 'scale(1.02)';
                  e.target.style.boxShadow = `0 8px 20px ${community.color}`;
                }
              }}
              onMouseLeave={e => {
                if(community.active) {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = `0 5px 15px ${community.color}80`;
                }
              }}>
                {community.active ? 'Join Community →' : 'Currently Full'}
              </button>
            </div>
          ))}
        </div>

        {/* Upcoming Meetings */}
        <div style={{
          background: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
          borderRadius: '20px',
          padding: '40px',
          marginBottom: '40px',
          boxShadow: '0 15px 30px rgba(52, 152, 219, 0.3)'
        }}>
          <h2 style={{ 
            color: 'white', 
            fontSize: '28px', 
            fontWeight: 'bold',
            marginBottom: '25px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ fontSize: '32px' }}>⏰</span>
            Upcoming Meetings
          </h2>

          <div style={{
            display: 'grid',
            gap: '15px'
          }}>
            {upcomingMeetings.map(meeting => (
              <div key={meeting.id} style={{
                background: 'rgba(255, 255, 255, 0.15)',
                borderRadius: '12px',
                padding: '15px',
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateX(5px)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
              }}>
                <span style={{ fontSize: '32px' }}>{meeting.icon}</span>
                <div style={{ flex: 1 }}>
                  <h4 style={{ color: 'white', fontWeight: 'bold', marginBottom: '5px', fontSize: '16px' }}>
                    {meeting.community}
                  </h4>
                  <div style={{ display: 'flex', gap: '20px', color: 'rgba(255,255,255,0.9)', fontSize: '14px' }}>
                    <span>⏰ {meeting.time}</span>
                    <span>📍 {meeting.location}</span>
                  </div>
                </div>
                <button style={{
                  padding: '8px 20px',
                  background: 'white',
                  color: '#3498db',
                  border: 'none',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '14px',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={e => {
                  e.target.style.background = '#3498db';
                  e.target.style.color = 'white';
                  e.target.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={e => {
                  e.target.style.background = 'white';
                  e.target.style.color = '#3498db';
                  e.target.style.transform = 'scale(1)';
                }}>
                  Remind Me
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Create Community CTA */}
        <div style={{
          background: 'linear-gradient(135deg, #f6f9fc 0%, #e6f0fa 100%)',
          borderRadius: '20px',
          padding: '50px',
          textAlign: 'center',
          boxShadow: '0 20px 40px rgba(102, 126, 234, 0.2)',
          border: '1px solid rgba(102, 126, 234, 0.2)'
        }}>
          <span style={{ fontSize: '64px', marginBottom: '20px', display: 'block' }}>🌟</span>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#2d3748', marginBottom: '15px' }}>
            Start Your Own Community
          </h2>
          <p style={{ color: '#4a5568', fontSize: '18px', marginBottom: '25px', maxWidth: '600px', margin: '0 auto 25px' }}>
            Have an idea for a new club? Create your own community and bring students together!
          </p>
          <Link to="/create-community" style={{
            display: 'inline-block',
            padding: '15px 45px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '50px',
            fontWeight: 'bold',
            fontSize: '18px',
            transition: 'all 0.3s ease',
            boxShadow: '0 10px 20px rgba(102, 126, 234, 0.3)'
          }}
          onMouseEnter={e => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 15px 30px rgba(102, 126, 234, 0.5)';
          }}
          onMouseLeave={e => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 10px 20px rgba(102, 126, 234, 0.3)';
          }}>
            Create New Community →
          </Link>
        </div>

        {/* Back to Home */}
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/" style={{
            display: 'inline-block',
            padding: '12px 35px',
            background: 'transparent',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '50px',
            fontWeight: 'bold',
            fontSize: '16px',
            border: '2px solid white',
            transition: 'all 0.3s'
          }}
          onMouseEnter={e => {
            e.target.style.background = 'white';
            e.target.style.color = '#667eea';
          }}
          onMouseLeave={e => {
            e.target.style.background = 'transparent';
            e.target.style.color = 'white';
          }}>
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* Animation keyframes */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Communities;