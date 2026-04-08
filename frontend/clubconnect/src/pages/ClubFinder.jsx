import React, { useState } from 'react';

const ClubFinder = () => {
  const [selectedInterest] = useState('All');
  const [joinedClubs, setJoinedClubs] = useState([]);

  const clubs = [
    { id: 1, name: 'Coding Club', category: 'Coding', members: 45, trending: true },
    { id: 2, name: 'Dance Club', category: 'Dance', members: 32, trending: false },
    { id: 3, name: 'Robotics Club', category: 'Robotics', members: 28, trending: true },
    { id: 4, name: 'Music Club', category: 'Music', members: 25, trending: false },
    { id: 5, name: 'Sports Club', category: 'Sports', members: 60, trending: true },
    { id: 6, name: 'Photography Club', category: 'Art', members: 18, trending: false },
    { id: 7, name: 'Debate Club', category: 'Debate', members: 22, trending: false },
    { id: 8, name: 'Drama Club', category: 'Drama', members: 30, trending: true }
  ];

  const filteredClubs =
    selectedInterest === 'All'
      ? clubs
      : clubs.filter(club => club.category === selectedInterest);

  const handleJoin = (clubId) => {
    if (!joinedClubs.includes(clubId)) {
      setJoinedClubs([...joinedClubs, clubId]);
    }
  };

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      background: '#f5f7fa',
      minHeight: '100vh'
    }}>

      <h1 style={{ fontSize: '32px', color: '#1e3c72', marginBottom: '20px' }}>
        ClubConnect Finder
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px'
      }}>
        {filteredClubs.map(club => (
          <div key={club.id} style={{
            background: 'white',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>

            <h3>{club.name}</h3>
            <p>{club.category}</p>
            <p>👥 {club.members} members</p>

            <button
              onClick={() => handleJoin(club.id)}
              style={{
                width: '100%',
                padding: '10px',
                background: joinedClubs.includes(club.id) ? 'green' : '#1e3c72',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {joinedClubs.includes(club.id) ? 'Joined' : 'Join Now'}
            </button>

          </div>
        ))}
      </div>

    </div>
  );
};

export default ClubFinder;


