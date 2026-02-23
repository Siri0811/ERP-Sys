import React, { useState, useEffect } from 'react';
import { attendanceService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import './Attendance.css';

const Attendance = () => {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState([]);
  const [overallAttendance, setOverallAttendance] = useState(0);

  useEffect(() => {
    loadAttendance();
  }, []);

  const loadAttendance = async () => {
    try {
      const data = await attendanceService.getAttendance();
      setAttendance(data);
      calculateOverallAttendance(data);
    } catch (error) {
      console.error('Error loading attendance:', error);
    }
  };

  const calculateOverallAttendance = (data) => {
    const totalClasses = data.reduce((sum, item) => sum + item.total, 0);
    const totalPresent = data.reduce((sum, item) => sum + item.present, 0);
    const overall = ((totalPresent / totalClasses) * 100).toFixed(2);
    setOverallAttendance(overall);
  };

  const getAttendanceStatus = (percentage) => {
    if (percentage >= 85) return 'excellent';
    if (percentage >= 75) return 'good';
    if (percentage >= 65) return 'warning';
    return 'danger';
  };

  const handleMarkAttendance = async (subject) => {
    if (user.role !== 'teacher') return;
    
    try {
      await attendanceService.markAttendance(subject, 'present');
      alert('Attendance marked successfully');
      loadAttendance();
    } catch (error) {
      console.error('Error marking attendance:', error);
    }
  };

  return (
    <Layout>
      <div className="attendance-page">
        <h1>📊 Attendance Management</h1>

        <div className="attendance-summary card">
          <h2>Overall Attendance</h2>
          <div className="overall-percentage">
            <div className={`percentage-circle ${getAttendanceStatus(overallAttendance)}`}>
              <span className="percentage-value">{overallAttendance}%</span>
            </div>
            <p className="attendance-status">
              {overallAttendance >= 75 ? '✅ Good Standing' : '⚠️ Below Required'}
            </p>
          </div>
        </div>

        <div className="card">
          <h2>Subject-wise Attendance</h2>
          <div className="table-responsive">
            <table className="table attendance-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Total Classes</th>
                  <th>Present</th>
                  <th>Absent</th>
                  <th>Percentage</th>
                  <th>Status</th>
                  {user.role === 'teacher' && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {attendance.map((item, index) => (
                  <tr key={index}>
                    <td className="subject-name">{item.subject}</td>
                    <td>{item.total}</td>
                    <td className="present-count">{item.present}</td>
                    <td className="absent-count">{item.total - item.present}</td>
                    <td>
                      <strong className={`percentage-${getAttendanceStatus(item.percentage)}`}>
                        {item.percentage.toFixed(1)}%
                      </strong>
                    </td>
                    <td>
                      <span className={`badge badge-${getAttendanceStatus(item.percentage)}`}>
                        {item.percentage >= 85 ? 'Excellent' : 
                         item.percentage >= 75 ? 'Good' : 
                         item.percentage >= 65 ? 'Warning' : 'Critical'}
                      </span>
                    </td>
                    {user.role === 'teacher' && (
                      <td>
                        <button 
                          className="btn btn-success btn-sm"
                          onClick={() => handleMarkAttendance(item.subject)}
                        >
                          Mark Present
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="attendance-info card">
          <h3>ℹ️ Attendance Policy</h3>
          <ul>
            <li>Minimum 75% attendance is required to appear in exams</li>
            <li>85% and above: Excellent attendance</li>
            <li>75% - 84%: Good attendance</li>
            <li>65% - 74%: Warning - Improve attendance</li>
            <li>Below 65%: Critical - May not be eligible for exams</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default Attendance;
