import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CreateCommunity = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    members: '',
    icon: '🌟',
    meetingDay: '',
    meetingTime: '',
    location: ''
  });

  const categories = [
    { value: 'sports', label: 'Sports', icon: '⚽' },
    { value: 'technology', label: 'Technology', icon: '💻' },
    { value: 'arts', label: 'Arts', icon: '🎨' },
    { value: 'music', label: 'Music', icon: '🎵' },
    { value: 'academic', label: 'Academic', icon: '📚' },
    { value: 'cultural', label: 'Cultural', icon: '🌍' }
  ];

  const icons = [
    '🌟', '⚽', '🏀', '⚾', '🎾', '🏐', '🏈', '🏉', '🎱', '🏓',
    '💻', '📱', '🖥️', '⌨️', '🖱️', '💿', '📀', '📷', '🎥', '📹',
    '🎨', '🎭', '🎪', '🎨', '🖼️', '🎬', '🎤', '🎧', '🎼', '🎹',
    '🎵', '🎶', '🎸', '🎺', '🎻', '🥁', '📚', '📖', '📝', '✏️',
    '🌍', '🌎', '🌏', '🌐', '🤝', '👥', '🗣️', '💬'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send data to backend
    console.log('Community Created:', formData);
    // Show success message and redirect
    alert('Community created successfully!');
    navigate('/communities');
  };

  return (
    <div style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      width: '100%',
      paddingTop: '70px'
    }}>
      {/* Header */}
      <div style={{ 
        background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
        padding: '40px 0',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <h1 style={{ 
            color: 'white', 
            fontSize: '42px', 
            fontWeight: 'bold',
            marginBottom: '10px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
          }}>
            Create a New Community
          </h1>
          <p style={{ 
            color: 'rgba(255, 255, 255, 0.9)', 
            fontSize: '18px'
          }}>
            Start something amazing and bring students together
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
        {/* Form Card */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '40px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
        }}>
          <form onSubmit={handleSubmit}>
            {/* Community Name */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#333',
                fontWeight: 'bold',
                fontSize: '16px'
              }}>
                Community Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="e.g., Basketball Club, Coding Club"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '16px',
                  transition: 'border-color 0.3s'
                }}
                onFocus={e => e.target.style.borderColor = '#667eea'}
                onBlur={e => e.target.style.borderColor = '#e0e0e0'}
              />
            </div>

            {/* Category */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#333',
                fontWeight: 'bold',
                fontSize: '16px'
              }}>
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '16px',
                  backgroundColor: 'white',
                  cursor: 'pointer'
                }}
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>
                    {cat.icon} {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#333',
                fontWeight: 'bold',
                fontSize: '16px'
              }}>
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Describe your community, its goals, and activities..."
                rows="4"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '16px',
                  resize: 'vertical',
                  fontFamily: 'inherit'
                }}
                onFocus={e => e.target.style.borderColor = '#667eea'}
                onBlur={e => e.target.style.borderColor = '#e0e0e0'}
              />
            </div>

            {/* Icon Selection */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#333',
                fontWeight: 'bold',
                fontSize: '16px'
              }}>
                Choose an Icon *
              </label>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(50px, 1fr))',
                gap: '10px',
                padding: '15px',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                maxHeight: '200px',
                overflowY: 'auto'
              }}>
                {icons.map((icon, index) => (
                  <div
                    key={index}
                    onClick={() => setFormData({...formData, icon})}
                    style={{
                      fontSize: '30px',
                      padding: '10px',
                      textAlign: 'center',
                      cursor: 'pointer',
                      borderRadius: '8px',
                      backgroundColor: formData.icon === icon ? '#667eea20' : 'transparent',
                      border: formData.icon === icon ? '2px solid #667eea' : '2px solid transparent',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={e => {
                      if(formData.icon !== icon) {
                        e.currentTarget.style.backgroundColor = '#f0f0f0';
                      }
                    }}
                    onMouseLeave={e => {
                      if(formData.icon !== icon) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }
                    }}
                  >
                    {icon}
                  </div>
                ))}
              </div>
            </div>

            {/* Expected Members */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#333',
                fontWeight: 'bold',
                fontSize: '16px'
              }}>
                Expected Members
              </label>
              <input
                type="number"
                name="members"
                value={formData.members}
                onChange={handleChange}
                placeholder="e.g., 50"
                min="1"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '16px'
                }}
                onFocus={e => e.target.style.borderColor = '#667eea'}
                onBlur={e => e.target.style.borderColor = '#e0e0e0'}
              />
            </div>

            {/* Meeting Schedule */}
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px',
              marginBottom: '25px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#333',
                  fontWeight: 'bold',
                  fontSize: '16px'
                }}>
                  Meeting Day
                </label>
                <select
                  name="meetingDay"
                  value={formData.meetingDay}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '10px',
                    fontSize: '16px',
                    backgroundColor: 'white'
                  }}
                >
                  <option value="">Select day</option>
                  <option value="Monday">Monday</option>
                  <option value="Tuesday">Tuesday</option>
                  <option value="Wednesday">Wednesday</option>
                  <option value="Thursday">Thursday</option>
                  <option value="Friday">Friday</option>
                  <option value="Saturday">Saturday</option>
                  <option value="Sunday">Sunday</option>
                </select>
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#333',
                  fontWeight: 'bold',
                  fontSize: '16px'
                }}>
                  Meeting Time
                </label>
                <input
                  type="text"
                  name="meetingTime"
                  value={formData.meetingTime}
                  onChange={handleChange}
                  placeholder="e.g., 4:00 PM"
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '10px',
                    fontSize: '16px'
                  }}
                />
              </div>
            </div>

            {/* Location */}
            <div style={{ marginBottom: '30px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                color: '#333',
                fontWeight: 'bold',
                fontSize: '16px'
              }}>
                Meeting Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Sports Complex, Room 101"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '16px'
                }}
                onFocus={e => e.target.style.borderColor = '#667eea'}
                onBlur={e => e.target.style.borderColor = '#e0e0e0'}
              />
            </div>

            {/* Buttons */}
            <div style={{
              display: 'flex',
              gap: '15px',
              justifyContent: 'center'
            }}>
              <button
                type="submit"
                style={{
                  padding: '15px 40px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  flex: 1,
                  maxWidth: '250px'
                }}
                onMouseEnter={e => {
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 10px 20px rgba(102, 126, 234, 0.4)';
                }}
                onMouseLeave={e => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Create Community
              </button>

              <Link
                to="/communities"
                style={{
                  padding: '15px 40px',
                  background: 'transparent',
                  color: '#667eea',
                  border: '2px solid #667eea',
                  borderRadius: '50px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  textAlign: 'center',
                  transition: 'all 0.3s',
                  flex: 1,
                  maxWidth: '250px'
                }}
                onMouseEnter={e => {
                  e.target.style.background = '#667eea';
                  e.target.style.color = 'white';
                }}
                onMouseLeave={e => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#667eea';
                }}
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>

        {/* Tips Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '15px',
          padding: '25px',
          marginTop: '30px',
          backdropFilter: 'blur(10px)'
        }}>
          <h3 style={{
            color: 'white',
            fontSize: '20px',
            fontWeight: 'bold',
            marginBottom: '15px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ fontSize: '24px' }}>💡</span>
            Tips for a Great Community
          </h3>
          <ul style={{
            color: 'rgba(255, 255, 255, 0.9)',
            paddingLeft: '20px',
            lineHeight: '1.8'
          }}>
            <li>Choose a clear and descriptive name</li>
            <li>Write a detailed description of activities and goals</li>
            <li>Set regular meeting times to build consistency</li>
            <li>Promote your community to attract members</li>
            <li>Plan engaging events and activities</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CreateCommunity;