import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { eventService } from '../services/api';
import Layout from '../components/Layout';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const data = await eventService.getEvents();
      setEvents(data);
    } catch (error) {
      console.error('Error loading events:', error);
    }
  };

  return (
    <Layout>
      <div className="dashboard">
        <h1>Welcome back, {user?.name}! 👋</h1>
        <p className="subtitle">Here's what's happening with your academics today.</p>

        {user?.role === 'student' && (
          <>
            <div className="summary-cards grid grid-4">
              <div className="summary-card card-blue">
                <div className="card-icon">📊</div>
                <div className="card-content">
                  <h3>Attendance</h3>
                  <p className="card-value">{user?.attendance || 85}%</p>
                </div>
              </div>

              <div className="summary-card card-green">
                <div className="card-icon">🎓</div>
                <div className="card-content">
                  <h3>CGPA</h3>
                  <p className="card-value">{user?.cgpa || 8.5}</p>
                </div>
              </div>

              <div className="summary-card card-purple">
                <div className="card-icon">📚</div>
                <div className="card-content">
                  <h3>Courses</h3>
                  <p className="card-value">4</p>
                </div>
              </div>

              <div className="summary-card card-orange">
                <div className="card-icon">🎉</div>
                <div className="card-content">
                  <h3>Events</h3>
                  <p className="card-value">{events.length}</p>
                </div>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="card">
                <h2>📅 Upcoming Events</h2>
                <div className="events-list">
                  {events.map((event, index) => (
                    <div key={index} className="event-item">
                      <div className="event-date">
                        <span className="date-day">{new Date(event.date).getDate()}</span>
                        <span className="date-month">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                      </div>
                      <div className="event-details">
                        <h4>{event.title}</h4>
                        <span className={`badge badge-${event.type === 'exam' ? 'danger' : event.type === 'event' ? 'success' : 'info'}`}>
                          {event.type}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h2>📢 Quick Info</h2>
                <div className="info-list">
                  <div className="info-item">
                    <span className="info-icon">🆔</span>
                    <div>
                      <p className="info-label">Student ID</p>
                      <p className="info-value">{user?.id}</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">🏢</span>
                    <div>
                      <p className="info-label">Department</p>
                      <p className="info-value">{user?.department}</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">📖</span>
                    <div>
                      <p className="info-label">Semester</p>
                      <p className="info-value">{user?.semester}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {user?.role === 'teacher' && (
          <div className="card">
            <h2>👨‍🏫 Teacher Dashboard</h2>
            <p>Welcome to the teacher portal. Use the sidebar to navigate to different sections.</p>
            <div className="teacher-stats grid grid-3 mt-20">
              <div className="stat-card">
                <h3>📚 Courses</h3>
                <p className="stat-value">5</p>
              </div>
              <div className="stat-card">
                <h3>👥 Students</h3>
                <p className="stat-value">150</p>
              </div>
              <div className="stat-card">
                <h3>📝 Assignments</h3>
                <p className="stat-value">12</p>
              </div>
            </div>
          </div>
        )}

        {user?.role === 'admin' && (
          <div className="card">
            <h2>👨‍💼 Admin Dashboard</h2>
            <p>Welcome to the admin portal. Manage the entire system from here.</p>
            <div className="admin-stats grid grid-4 mt-20">
              <div className="stat-card">
                <h3>👥 Total Students</h3>
                <p className="stat-value">1,250</p>
              </div>
              <div className="stat-card">
                <h3>👨‍🏫 Total Teachers</h3>
                <p className="stat-value">85</p>
              </div>
              <div className="stat-card">
                <h3>📚 Total Courses</h3>
                <p className="stat-value">120</p>
              </div>
              <div className="stat-card">
                <h3>🏢 Departments</h3>
                <p className="stat-value">12</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;
