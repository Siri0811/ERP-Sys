import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    address: user?.address || '',
    department: user?.department || ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock update
    alert('Profile updated successfully!');
    setIsEditing(false);
  };

  return (
    <Layout>
      <div className="profile-page">
        <h1>👤 My Profile</h1>
        <p className="subtitle">View and manage your profile information</p>

        <div className="profile-container">
          <div className="profile-sidebar card">
            <div className="profile-avatar">
              <div className="avatar-circle">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <h2>{user?.name}</h2>
              <p className="user-role-badge">{user?.role?.toUpperCase()}</p>
            </div>

            <div className="profile-stats">
              {user?.role === 'student' && (
                <>
                  <div className="stat-item">
                    <span className="stat-label">CGPA</span>
                    <span className="stat-value">{user?.cgpa || 'N/A'}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Attendance</span>
                    <span className="stat-value">{user?.attendance || 'N/A'}%</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Semester</span>
                    <span className="stat-value">{user?.semester || 'N/A'}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="profile-content card">
            <div className="profile-header">
              <h2>Personal Information</h2>
              {!isEditing ? (
                <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                  ✏️ Edit Profile
                </button>
              ) : (
                <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>
                  ✖ Cancel
                </button>
              )}
            </div>

            {!isEditing ? (
              <div className="profile-details">
                <div className="detail-row">
                  <span className="detail-label">🆔 ID Number</span>
                  <span className="detail-value">{user?.id}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">👤 Full Name</span>
                  <span className="detail-value">{user?.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">📧 Email</span>
                  <span className="detail-value">{user?.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">🏢 Department</span>
                  <span className="detail-value">{user?.department}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">📍 Address</span>
                  <span className="detail-value">{user?.address}</span>
                </div>
                {user?.role === 'student' && (
                  <>
                    <div className="detail-row">
                      <span className="detail-label">📖 Semester</span>
                      <span className="detail-value">{user?.semester}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">🎓 CGPA</span>
                      <span className="detail-value">{user?.cgpa || 'N/A'}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">📊 Attendance</span>
                      <span className="detail-value">{user?.attendance || 'N/A'}%</span>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="form-control"
                    rows="3"
                  />
                </div>
                <button type="submit" className="btn btn-success">
                  💾 Save Changes
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="card">
          <h2>🔐 Account Security</h2>
          <div className="security-section">
            <button className="btn btn-primary">Change Password</button>
            <button className="btn btn-secondary">Two-Factor Authentication</button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
