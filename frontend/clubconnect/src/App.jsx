import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import StudentLayout from './layouts/StudentLayout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/Home';
import Events from './pages/Events';
import Login from './pages/Login';
import StudentPanel from './pages/StudentPanel';
import AdminPanel from './pages/AdminPanel';
import About from './pages/About';
import Communities from './pages/Communities';
import CreateCommunity from './pages/CreateCommunity';
import Activities from './pages/Activities';
import ClubFinder from './pages/ClubFinder';  // 👈 Import add cheyyi

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Layout - Public Pages */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="events" element={<Events />} />
          <Route path="about" element={<About />} />
          <Route path="communities" element={<Communities />} />
          <Route path="create-community" element={<CreateCommunity />} />
          <Route path="activities" element={<Activities />} />
          <Route path="clubs" element={<ClubFinder />} />  {/* 👈 New route */}
        </Route>

        {/* Student Layout */}
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentPanel />} />
          <Route path="activities" element={<Activities />} />
          <Route path="certificates" element={<div style={{color:'white'}}>Certificates Page Coming Soon</div>} />
          <Route path="profile" element={<div style={{color:'white'}}>Profile Page Coming Soon</div>} />
        </Route>

        {/* Admin Layout */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminPanel />} />
        </Route>

        {/* Login - No Layout */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;