const API_BASE_URL = 'http://localhost:8080/api';

const api = {
  // ========== AUTHENTICATION ==========
  login: async (email, password, role) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, role }),
    });
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }
    return await response.json();
  },
  
  signup: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }
    return await response.json();
  },
  
  // ========== EVENTS ==========
  getAllEvents: async () => {
    const response = await fetch(`${API_BASE_URL}/events/public/all`);
    return await response.json();
  },
  
  getEventById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/events/public/${id}`);
    return await response.json();
  },
  
  // ========== REGISTRATIONS ==========
  registerForEvent: async (userId, eventId, token) => {
    const response = await fetch(`${API_BASE_URL}/registrations/register?userId=${userId}&eventId=${eventId}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
    });
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }
    return await response.text();
  },
  
  unregisterFromEvent: async (userId, eventId, token) => {
    const response = await fetch(`${API_BASE_URL}/registrations/unregister?userId=${userId}&eventId=${eventId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` },
    });
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }
    return await response.text();
  },
  
  getUserRegistrations: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/registrations/user/${userId}`);
    return await response.json();
  },
  
  getAllRegistrations: async (token) => {
    const response = await fetch(`${API_BASE_URL}/admin/registrations`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return await response.json();
  },
  
  checkRegistration: async (userId, eventId) => {
    const response = await fetch(`${API_BASE_URL}/registrations/check?userId=${userId}&eventId=${eventId}`);
    return await response.json();
  },
  
  // ========== ADMIN ==========
  getAllStudents: async (token) => {
    const response = await fetch(`${API_BASE_URL}/admin/students`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return await response.json();
  },
  
  getStats: async (token) => {
    const response = await fetch(`${API_BASE_URL}/admin/stats`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return await response.json();
  },
  
  toggleStudentStatus: async (studentId, token) => {
    const response = await fetch(`${API_BASE_URL}/admin/students/${studentId}/status`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return await response.json();
  },
  
  deleteEvent: async (eventId, token) => {
    const response = await fetch(`${API_BASE_URL}/events/admin/delete/${eventId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` },
    });
    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }
    return await response.text();
  },
  
  updateEventStatus: async (eventId, status, token) => {
    const response = await fetch(`${API_BASE_URL}/events/admin/status/${eventId}?status=${status}`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return await response.json();
  },
  
  updateEventPoints: async (eventId, points, token) => {
    const response = await fetch(`${API_BASE_URL}/events/admin/points/${eventId}?points=${points}`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return await response.json();
  },
  
  createEvent: async (eventData, token) => {
    const response = await fetch(`${API_BASE_URL}/events/admin/create`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify(eventData),
    });
    return await response.json();
  },
  
  updateEvent: async (id, eventData, token) => {
    const response = await fetch(`${API_BASE_URL}/events/admin/update/${id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify(eventData),
    });
    return await response.json();
  },

  // ========== OTP for Admin ==========
  sendOtp: async (phone) => {
    const response = await fetch(`${API_BASE_URL}/otp/send?phone=${phone}`, {
      method: 'POST',
    });
    return await response.text();
  },

  verifyOtp: async (phone, otp) => {
    const response = await fetch(`${API_BASE_URL}/otp/verify?phone=${phone}&otp=${otp}`, {
      method: 'POST',
    });
    return await response.text();
  },
};

export default api;