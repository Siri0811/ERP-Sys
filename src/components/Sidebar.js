import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { path: '/dashboard', label: 'Home', icon: '🏠' },
    { path: '/courses', label: 'Courses', icon: '📚' },
    { path: '/attendance', label: 'Attendance', icon: '📊' },
    { path: '/timetable', label: 'Timetable', icon: '🕒' },
    { path: '/clubs', label: 'Clubs', icon: '🎉' },
    { path: '/cgpa', label: 'CGPA', icon: '🎓' },
    { path: '/profile', label: 'Profile', icon: '👤' }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>🎓 College ERP</h2>
        <p className="user-role">{user?.role?.toUpperCase()}</p>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="btn btn-danger logout-btn">
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
