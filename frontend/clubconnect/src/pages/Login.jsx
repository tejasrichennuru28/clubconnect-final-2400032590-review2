import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('student');
  const [signupRole, setSignupRole] = useState('student');
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [otp, setOtp] = useState('');
  const [tempAdminData, setTempAdminData] = useState(null);
  const [formData, setFormData] = useState({
    email: '', password: '', adminId: '', phone: '', name: '', dob: '', college: '', year: '', department: ''
  });
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    if (isLogin) {
      if (!formData.email.trim()) return false;
      if (!formData.password.trim()) return false;
      if (role === 'admin' && !formData.adminId.trim()) return false;
      if (role === 'admin' && !formData.phone.trim()) return false;
    } else {
      if (!formData.name.trim()) return false;
      if (!formData.email.trim()) return false;
      if (!/\S+@\S+\.\S+/.test(formData.email)) return false;
      if (!formData.phone.trim()) return false;
      if (!/^\d{10}$/.test(formData.phone)) return false;
      if (!formData.dob) return false;
      if (signupRole === 'student') {
        if (!formData.college.trim()) return false;
        if (!formData.year) return false;
        if (!formData.department) return false;
      }
      if (signupRole === 'admin' && !formData.adminId.trim()) return false;
      if (!formData.password) return false;
      if (formData.password.length < 6) return false;
    }
    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      alert('Please fill all required fields');
      return;
    }
    setLoading(true);
    
    try {
      const response = await api.login(formData.email, formData.password, role);
      
      if (role === 'admin') {
        const otpResponse = await api.sendOtp(formData.phone);
        alert(otpResponse);
        setTempAdminData(response);
        setShowOtpScreen(true);
      } else {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response));
        navigate('/student');
      }
    } catch (error) {
      alert(error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp) {
      alert('Please enter OTP');
      return;
    }
    
    setLoading(true);
    try {
      const verifyResponse = await api.verifyOtp(formData.phone, otp);
      
      if (verifyResponse === "OTP verified successfully") {
        localStorage.setItem('token', tempAdminData.token);
        localStorage.setItem('user', JSON.stringify(tempAdminData));
        navigate('/admin');
      } else {
        alert('Invalid OTP');
      }
    } catch (error) {
      alert('OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      alert('Please fill all required fields');
      return;
    }
    setLoading(true);
    try {
      const userData = {
        name: formData.name, email: formData.email, password: formData.password,
        phone: formData.phone, dob: formData.dob,
        college: signupRole === 'student' ? formData.college : 'Admin',
        year: signupRole === 'student' ? formData.year : 'Staff',
        department: signupRole === 'student' ? formData.department : 'Administration',
        adminId: signupRole === 'admin' ? formData.adminId : null
      };
      await api.signup(userData);
      alert('Account created! Please login.');
      setIsLogin(true);
      setSignupRole('student');
      setFormData({ email: '', password: '', adminId: '', phone: '', name: '', dob: '', college: '', year: '', department: '' });
    } catch (error) {
      alert(error.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  if (showOtpScreen) {
    return (
      <div style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: 'white', borderRadius: '20px', padding: '40px', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
          <span style={{ fontSize: '50px' }}>📱</span>
          <h2>Verify OTP</h2>
          <p>OTP sent to {formData.phone}</p>
          <input type="text" placeholder="Enter 6-digit OTP" value={otp} onChange={(e) => setOtp(e.target.value)} maxLength="6" style={{ width: '100%', padding: '15px', fontSize: '20px', textAlign: 'center', marginBottom: '20px', border: '1px solid #ddd', borderRadius: '10px' }} />
          <button onClick={handleVerifyOtp} disabled={loading} style={{ width: '100%', padding: '15px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '10px', fontSize: '16px', cursor: 'pointer' }}>
            {loading ? 'VERIFYING...' : 'VERIFY OTP'}
          </button>
          <button onClick={() => { setShowOtpScreen(false); setOtp(''); }} style={{ width: '100%', padding: '12px', marginTop: '10px', background: '#ccc', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>Back to Login</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ background: 'white', borderRadius: '30px', padding: '40px', width: '100%', maxWidth: '500px' }}>
        <h2 style={{ textAlign: 'center', color: '#1e3c72' }}>{isLogin ? 'Welcome Back!' : 'Create Account'}</h2>
        
        {isLogin && (
          <div style={{ display: 'flex', gap: '20px', margin: '20px 0' }}>
            <button onClick={() => { setRole('student'); setFormData({ ...formData, adminId: '', phone: '' }); }} style={{ flex: 1, padding: '10px', background: role === 'student' ? '#1e3c72' : '#f0f0f0', color: role === 'student' ? 'white' : '#333', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>👨‍🎓 Student</button>
            <button onClick={() => setRole('admin')} style={{ flex: 1, padding: '10px', background: role === 'admin' ? '#1e3c72' : '#f0f0f0', color: role === 'admin' ? 'white' : '#333', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>👑 Admin</button>
          </div>
        )}

        <form onSubmit={isLogin ? handleLogin : handleSignup}>
          {isLogin && role === 'admin' && (
            <>
              <input type="text" placeholder="Admin ID *" value={formData.adminId} onChange={(e) => setFormData({ ...formData, adminId: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '10px' }} />
              <input type="tel" placeholder="Phone Number * (for OTP)" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '10px' }} />
            </>
          )}

          {!isLogin && (
            <>
              <input type="text" placeholder="Full Name *" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '10px' }} />
              <input type="tel" placeholder="Phone Number *" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '10px' }} />
              <input type="date" value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '10px' }} />
              
              <div style={{ marginBottom: '15px' }}>
                <label style={{ fontWeight: '600' }}>Register as *</label>
                <div style={{ display: 'flex', gap: '20px', marginTop: '5px' }}>
                  <label><input type="radio" name="signupRole" value="student" checked={signupRole === 'student'} onChange={(e) => setSignupRole(e.target.value)} /> 👨‍🎓 Student</label>
                  <label><input type="radio" name="signupRole" value="admin" checked={signupRole === 'admin'} onChange={(e) => setSignupRole(e.target.value)} /> 👑 Admin</label>
                </div>
              </div>

              {signupRole === 'student' && (
                <>
                  <input type="text" placeholder="College Name *" value={formData.college} onChange={(e) => setFormData({ ...formData, college: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '10px' }} />
                  <select value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '10px' }}>
                    <option value="">Select Year</option>
                    <option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option>
                  </select>
                  <select value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '10px' }}>
                    <option value="">Select Department</option>
                    <option>CSE</option><option>ECE</option><option>EEE</option><option>MECH</option><option>CIVIL</option><option>IT</option>
                  </select>
                </>
              )}

              {signupRole === 'admin' && (
                <input type="text" placeholder="Admin ID *" value={formData.adminId} onChange={(e) => setFormData({ ...formData, adminId: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '10px' }} />
              )}
            </>
          )}

          <input type="email" placeholder="Email Address *" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '10px' }} />
          <input type="password" placeholder="Password *" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '10px' }} />

          <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', background: loading ? '#ccc' : '#1e3c72', color: 'white', border: 'none', borderRadius: '10px', fontSize: '16px', cursor: 'pointer' }}>
            {loading ? 'PLEASE WAIT...' : (isLogin ? 'LOGIN' : 'SIGN UP')}
          </button>

          <p style={{ textAlign: 'center', marginTop: '20px' }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button type="button" onClick={() => { setIsLogin(!isLogin); setFormData({ email: '', password: '', adminId: '', phone: '', name: '', dob: '', college: '', year: '', department: '' }); setSignupRole('student'); }} style={{ background: 'none', border: 'none', color: '#1e3c72', fontWeight: 'bold', cursor: 'pointer' }}>
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
          <Link to="/" style={{ display: 'block', textAlign: 'center', color: '#999', textDecoration: 'none' }}>← Back to Home</Link>
        </form>
      </div>
    </div>
  );
};

export default Login;