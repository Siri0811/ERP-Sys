import React, { useState, useEffect } from 'react';
import { clubService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import './Clubs.css';

const Clubs = () => {
  const { user } = useAuth();
  const [clubs, setClubs] = useState([]);
  const [selectedClub, setSelectedClub] = useState(null);
  const [registeredClubs, setRegisteredClubs] = useState([]);

  useEffect(() => {
    loadClubs();
  }, []);

  const loadClubs = async () => {
    try {
      const data = await clubService.getClubs();
      setClubs(data);
    } catch (error) {
      console.error('Error loading clubs:', error);
    }
  };

  const handleRegisterClub = async (clubId) => {
    try {
      await clubService.registerForClub(clubId, user.id);
      setRegisteredClubs([...registeredClubs, clubId]);
      alert('Successfully registered for the club!');
    } catch (error) {
      console.error('Error registering for club:', error);
    }
  };

  const handleRegisterEvent = async (eventName, clubName) => {
    try {
      await clubService.registerForEvent(eventName, user.id);
      alert(`Successfully registered for ${eventName}!`);
    } catch (error) {
      console.error('Error registering for event:', error);
    }
  };

  return (
    <Layout>
      <div className="clubs-page">
        <h1>🎉 Student Clubs</h1>
        <p className="subtitle">Join clubs and participate in exciting events</p>

        <div className="clubs-grid">
          {clubs.map((club) => (
            <div key={club.id} className="club-card card">
              <div className="club-header">
                <h3>{club.name}</h3>
                <span className="members-badge">👥 {club.members} members</span>
              </div>
              
              <p className="club-description">{club.description}</p>
              
              <div className="club-coordinator">
                <span>👨🏫 Coordinator: {club.coordinator}</span>
              </div>

              <div className="club-actions">
                {registeredClubs.includes(club.id) ? (
                  <button className="btn btn-success" disabled>
                    ✓ Registered
                  </button>
                ) : (
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleRegisterClub(club.id)}
                  >
                    Join Club
                  </button>
                )}
                <button 
                  className="btn btn-secondary"
                  onClick={() => setSelectedClub(club)}
                >
                  View Events
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedClub && (
          <div className="modal-overlay" onClick={() => setSelectedClub(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{selectedClub.name} - Upcoming Events</h2>
                <button className="close-btn" onClick={() => setSelectedClub(null)}>×</button>
              </div>

              <div className="modal-body">
                <div className="events-list">
                  {selectedClub.events.map((event, index) => (
                    <div key={index} className="event-card">
                      <div className="event-info">
                        <h4>{event.name}</h4>
                        <p>📅 Date: {event.date}</p>
                        <p>📍 Venue: {event.venue}</p>
                      </div>
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleRegisterEvent(event.name, selectedClub.name)}
                      >
                        Register
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {registeredClubs.length > 0 && (
          <div className="registered-clubs card">
            <h2>My Registered Clubs</h2>
            <div className="registered-list">
              {clubs
                .filter(club => registeredClubs.includes(club.id))
                .map(club => (
                  <div key={club.id} className="registered-item">
                    <span>✓ {club.name}</span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Clubs;
