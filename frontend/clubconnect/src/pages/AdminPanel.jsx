import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [showSuccessMessage, setShowSuccessMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [eventsPerPage] = useState(5);
  
  // Data states
  const [events, setEvents] = useState([]);
  const [students, setStudents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalStudents: 0,
    totalRegistrations: 0,
    activeEvents: 0
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'ADMIN') {
      navigate('/student');
      return;
    }
    
    setUser(parsedUser);
    loadData();
  }, [navigate]);

  const loadData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      const eventsData = await api.getAllEvents();
      setEvents(eventsData);
      
      const studentsData = await api.getAllStudents(token);
      setStudents(studentsData);
      
      const registrationsData = await api.getAllRegistrations(token);
      setRegistrations(registrationsData);
      
      setStats({
        totalEvents: eventsData.length,
        totalStudents: studentsData.length,
        totalRegistrations: registrationsData.length,
        activeEvents: eventsData.filter(e => e.status === 'OPEN').length
      });
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  const showMessage = (msg) => {
    setShowSuccessMessage(msg);
    setTimeout(() => setShowSuccessMessage(null), 3000);
  };

  // Pagination
  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = events.slice(indexOfFirstEvent, indexOfLastEvent);
  const totalPages = Math.ceil(events.length / eventsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Delete Event
  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    const token = localStorage.getItem('token');
    await api.deleteEvent(eventId, token);
    showMessage('✅ Event deleted');
    loadData();
  };

  // Toggle Event Status
  const handleToggleEventStatus = async (eventId, currentStatus) => {
    const newStatus = currentStatus === 'OPEN' ? 'CLOSED' : 'OPEN';
    const token = localStorage.getItem('token');
    await api.updateEventStatus(eventId, newStatus, token);
    showMessage(`✅ Event ${newStatus === 'OPEN' ? 'opened' : 'closed'}`);
    loadData();
  };

  // Edit Event
  const handleEditEvent = (event) => {
    setEditingEvent({ ...event });
    setShowEditModal(true);
  };

  const handleUpdateEvent = async () => {
    const token = localStorage.getItem('token');
    await api.updateEvent(editingEvent.id, editingEvent, token);
    showMessage('✅ Event updated successfully');
    setShowEditModal(false);
    loadData();
  };

  const handleInputChange = (e) => {
    setEditingEvent({ ...editingEvent, [e.target.name]: e.target.value });
  };

  // Toggle Student Status
  const handleToggleStudentStatus = async (studentId) => {
    const token = localStorage.getItem('token');
    await api.toggleStudentStatus(studentId, token);
    showMessage('✅ Student status updated');
    loadData();
  };

  if (!user) return null;
  if (loading) {
    return (
      <div style={{ background: '#1e3c72', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '24px' }}>
        Loading Admin Panel... 👑
      </div>
    );
  }

  return (
    <div style={{ background: '#f5f7fa', minHeight: '100vh', display: 'flex' }}>
      
      {showSuccessMessage && (
        <div style={{ position: 'fixed', top: '20px', right: '20px', background: '#4CAF50', color: 'white', padding: '12px 24px', borderRadius: '8px', zIndex: 2000 }}>
          {showSuccessMessage}
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editingEvent && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
          <div style={{ background: 'white', borderRadius: '15px', padding: '30px', width: '90%', maxWidth: '500px' }}>
            <h3>Edit Event</h3>
            <input type="text" name="title" value={editingEvent.title || ''} onChange={handleInputChange} placeholder="Title" style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
            <input type="date" name="date" value={editingEvent.date || ''} onChange={handleInputChange} style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
            <input type="time" name="time" value={editingEvent.time || ''} onChange={handleInputChange} style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
            <input type="text" name="venue" value={editingEvent.venue || ''} onChange={handleInputChange} placeholder="Venue" style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
            <select name="category" value={editingEvent.category || 'Sports'} onChange={handleInputChange} style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
              <option>Sports</option><option>Technology</option><option>Arts</option><option>Music</option><option>Academic</option>
            </select>
            <input type="number" name="maxParticipants" value={editingEvent.maxParticipants || 50} onChange={handleInputChange} placeholder="Max Participants" style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
            <input type="number" name="points" value={editingEvent.points || 100} onChange={handleInputChange} placeholder="Points" style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
            <textarea name="description" value={editingEvent.description || ''} onChange={handleInputChange} placeholder="Description" rows="3" style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleUpdateEvent} style={{ flex: 1, padding: '12px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Save Changes</button>
              <button onClick={() => setShowEditModal(false)} style={{ flex: 1, padding: '12px', background: '#ccc', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <div style={{ width: '260px', background: '#1e3c72', height: '100vh', position: 'sticky', top: 0 }}>
        <div style={{ padding: '30px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 style={{ color: 'white' }}>CLUBCONNECT</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)' }}>Admin Panel</p>
        </div>
        <div style={{ padding: '20px 10px' }}>
          <MenuItem icon="📊" label="Dashboard" active={activeMenu === 'dashboard'} onClick={() => setActiveMenu('dashboard')} />
          <MenuItem icon="📅" label="Events" active={activeMenu === 'events'} onClick={() => setActiveMenu('events')} />
          <MenuItem icon="👥" label="Students" active={activeMenu === 'students'} onClick={() => setActiveMenu('students')} />
          <MenuItem icon="📝" label="Registrations" active={activeMenu === 'registrations'} onClick={() => setActiveMenu('registrations')} />
          <MenuItem icon="🚪" label="Logout" onClick={handleLogout} />
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '25px', overflow: 'auto' }}>
        
        {/* Dashboard */}
        {activeMenu === 'dashboard' && (
          <div>
            <h2>Dashboard Overview</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginTop: '20px' }}>
              <StatCard icon="📅" value={stats.totalEvents} label="Total Events" color="#4ECDC4" />
              <StatCard icon="👥" value={stats.totalStudents} label="Total Students" color="#FF6B6B" />
              <StatCard icon="📝" value={stats.totalRegistrations} label="Registrations" color="#FFD93D" />
              <StatCard icon="⚡" value={stats.activeEvents} label="Active Events" color="#6C5CE7" />
            </div>
          </div>
        )}

        {/* Events Management with Pagination */}
        {activeMenu === 'events' && (
          <div style={{ background: 'white', borderRadius: '10px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>All Events ({events.length} total)</h3>
              <button onClick={() => window.location.href = '/events'} style={{ padding: '8px 16px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>+ Add Event</button>
            </div>
            
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #eee', background: '#f9f9f9' }}>
                  <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Title</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Category</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Date</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Registrations</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentEvents.map(event => (
                  <tr key={event.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '12px' }}>{event.id}</td>
                    <td style={{ padding: '12px' }}><strong>{event.icon || '🎉'}</strong> {event.title}</td>
                    <td style={{ padding: '12px' }}>{event.category}</td>
                    <td style={{ padding: '12px' }}>{event.date}</td>
                    <td style={{ padding: '12px' }}>{event.registeredCount || 0}/{event.maxParticipants}</td>
                    <td style={{ padding: '12px' }}><StatusBadge status={event.status} /></td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => handleEditEvent(event)} style={{ padding: '5px 12px', background: '#2196F3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>✏️ Edit</button>
                        <button onClick={() => handleToggleEventStatus(event.id, event.status)} style={{ padding: '5px 12px', background: event.status === 'OPEN' ? '#ff9800' : '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                          {event.status === 'OPEN' ? 'Close' : 'Open'}
                        </button>
                        <button onClick={() => handleDeleteEvent(event.id)} style={{ padding: '5px 12px', background: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>🗑️ Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
                <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1} style={{ padding: '8px 12px', background: currentPage === 1 ? '#ccc' : '#1e3c72', color: 'white', border: 'none', borderRadius: '5px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}>← Previous</button>
                <span style={{ padding: '8px 16px', background: '#1e3c72', color: 'white', borderRadius: '5px' }}>{currentPage} / {totalPages}</span>
                <button onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: '8px 12px', background: currentPage === totalPages ? '#ccc' : '#1e3c72', color: 'white', border: 'none', borderRadius: '5px', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}>Next →</button>
              </div>
            )}
          </div>
        )}

        {/* Students Management */}
        {activeMenu === 'students' && (
          <div style={{ background: 'white', borderRadius: '10px', padding: '20px' }}>
            <h3>All Students ({students.length} total)</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #eee', background: '#f9f9f9' }}>
                  <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>College</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Points</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '12px' }}>{student.id}</td>
                    <td style={{ padding: '12px' }}>{student.avatar} {student.name}</td>
                    <td style={{ padding: '12px' }}>{student.email}</td>
                    <td style={{ padding: '12px' }}>{student.college || 'KL University'}</td>
                    <td style={{ padding: '12px' }}>{student.totalPoints || 0}</td>
                    <td style={{ padding: '12px' }}><StatusBadge status={student.status || 'ACTIVE'} /></td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => handleToggleStudentStatus(student.id)} style={{ padding: '5px 12px', background: student.status === 'ACTIVE' ? '#ff9800' : '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        {student.status === 'ACTIVE' ? 'Block' : 'Unblock'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Registrations Management */}
        {activeMenu === 'registrations' && (
          <div style={{ background: 'white', borderRadius: '10px', padding: '20px' }}>
            <h3>All Registrations ({registrations.length} total)</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #eee', background: '#f9f9f9' }}>
                  <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Student</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Event</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Registered Date</th>
                  <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map(reg => (
                  <tr key={reg.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '12px' }}>{reg.id}</td>
                    <td style={{ padding: '12px' }}>{reg.user?.name}</td>
                    <td style={{ padding: '12px' }}>{reg.user?.email}</td>
                    <td style={{ padding: '12px' }}>{reg.event?.title}</td>
                    <td style={{ padding: '12px' }}>{reg.registeredAt ? new Date(reg.registeredAt).toLocaleString() : '-'}</td>
                    <td style={{ padding: '12px' }}><StatusBadge status={reg.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// MenuItem Component
const MenuItem = ({ icon, label, active, onClick }) => (
  <div onClick={onClick} style={{
    padding: '12px 20px', margin: '4px 10px', background: active ? 'rgba(255,255,255,0.2)' : 'transparent',
    color: 'white', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px'
  }}>
    <span>{icon}</span> <span>{label}</span>
  </div>
);

// StatCard Component
const StatCard = ({ icon, value, label, color }) => (
  <div style={{ background: 'white', borderRadius: '10px', padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
    <div style={{ width: '45px', height: '45px', background: `${color}15`, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', color: color }}>{icon}</div>
    <div><div style={{ fontSize: '22px', fontWeight: 'bold' }}>{value}</div><div style={{ fontSize: '13px', color: '#666' }}>{label}</div></div>
  </div>
);

// StatusBadge Component
const StatusBadge = ({ status }) => {
  const styles = {
    'OPEN': { bg: '#e8f5e9', color: '#4CAF50' },
    'CLOSED': { bg: '#ffebee', color: '#f44336' },
    'ACTIVE': { bg: '#e8f5e9', color: '#4CAF50' },
    'REGISTERED': { bg: '#e8f5e9', color: '#4CAF50' },
    'BLOCKED': { bg: '#ffebee', color: '#f44336' }
  };
  const style = styles[status] || { bg: '#f5f5f5', color: '#666' };
  return <span style={{ padding: '4px 8px', background: style.bg, color: style.color, borderRadius: '4px', fontSize: '12px' }}>{status}</span>;
};

export default AdminPanel;