import React, { useState, useEffect } from 'react';
import { timetableService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import './Timetable.css';

const Timetable = () => {
  const { user } = useAuth();
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    loadTimetable();
  }, []);

  const loadTimetable = async () => {
    try {
      const data = await timetableService.getTimetable();
      setTimetable(data);
    } catch (error) {
      console.error('Error loading timetable:', error);
    }
  };

  return (
    <Layout>
      <div className="timetable-page">
        <h1>🕒 Weekly Timetable</h1>
        <p className="subtitle">Your class schedule for the week</p>

        <div className="timetable-container card">
          {timetable.map((day, index) => (
            <div key={index} className="day-schedule">
              <div className="day-header">
                <h3>{day.day}</h3>
              </div>
              <div className="slots-container">
                {day.slots.map((slot, slotIndex) => (
                  <div 
                    key={slotIndex} 
                    className={`time-slot ${slot.subject === 'Break' ? 'break-slot' : ''}`}
                  >
                    <div className="slot-time">{slot.time}</div>
                    <div className="slot-details">
                      <h4>{slot.subject}</h4>
                      {slot.subject !== 'Break' && (
                        <>
                          <p className="slot-faculty">👨🏫 {slot.faculty}</p>
                          <p className="slot-room">🚪 {slot.room}</p>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {user.role === 'admin' && (
          <div className="admin-actions card">
            <h3>⚙️ Admin Actions</h3>
            <button className="btn btn-primary">Edit Timetable</button>
            <button className="btn btn-secondary">Download PDF</button>
            <button className="btn btn-success">Share with Students</button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Timetable;
