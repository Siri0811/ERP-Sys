import React, { useState, useEffect } from 'react';
import { gradeService } from '../services/api';
import Layout from '../components/Layout';
import './CGPA.css';

const CGPA = () => {
  const [semesterGrades, setSemesterGrades] = useState([]);
  const [cgpa, setCgpa] = useState(0);

  useEffect(() => {
    loadGrades();
  }, []);

  const loadGrades = async () => {
    try {
      const data = await gradeService.getSemesterGrades();
      setSemesterGrades(data);
      const calculatedCgpa = gradeService.calculateCGPA(data);
      setCgpa(calculatedCgpa);
    } catch (error) {
      console.error('Error loading grades:', error);
    }
  };

  const getGradeColor = (gpa) => {
    if (gpa >= 9.0) return 'grade-excellent';
    if (gpa >= 8.0) return 'grade-good';
    if (gpa >= 7.0) return 'grade-average';
    return 'grade-below';
  };

  return (
    <Layout>
      <div className="cgpa-page">
        <h1>🎓 Academic Performance</h1>
        <p className="subtitle">Your semester-wise grades and overall CGPA</p>

        <div className="cgpa-summary card">
          <h2>Overall CGPA</h2>
          <div className="cgpa-display">
            <div className={`cgpa-circle ${getGradeColor(cgpa)}`}>
              <span className="cgpa-value">{cgpa}</span>
              <span className="cgpa-label">/ 10.0</span>
            </div>
            <div className="cgpa-info">
              <p className="cgpa-status">
                {cgpa >= 9.0 ? '🌟 Outstanding Performance' :
                 cgpa >= 8.0 ? '✨ Excellent Performance' :
                 cgpa >= 7.0 ? '👍 Good Performance' :
                 '📈 Keep Improving'}
              </p>
              <p className="total-credits">
                Total Credits: {semesterGrades.reduce((sum, sem) => sum + sem.credits, 0)}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Semester-wise Performance</h2>
          <div className="semesters-grid">
            {semesterGrades.map((semester) => (
              <div key={semester.semester} className="semester-card">
                <div className="semester-header">
                  <h3>Semester {semester.semester}</h3>
                  <span className="credits-badge">{semester.credits} Credits</span>
                </div>
                <div className={`gpa-display ${getGradeColor(semester.gpa)}`}>
                  <span className="gpa-value">{semester.gpa}</span>
                  <span className="gpa-label">GPA</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2>📊 Detailed Grade Report</h2>
          <div className="table-responsive">
            <table className="table grades-table">
              <thead>
                <tr>
                  <th>Semester</th>
                  <th>GPA</th>
                  <th>Credits</th>
                  <th>Grade Points</th>
                  <th>Performance</th>
                </tr>
              </thead>
              <tbody>
                {semesterGrades.map((semester) => (
                  <tr key={semester.semester}>
                    <td className="semester-col">Semester {semester.semester}</td>
                    <td className={`gpa-col ${getGradeColor(semester.gpa)}`}>
                      <strong>{semester.gpa}</strong>
                    </td>
                    <td>{semester.credits}</td>
                    <td>{(semester.gpa * semester.credits).toFixed(2)}</td>
                    <td>
                      <span className={`badge ${
                        semester.gpa >= 9.0 ? 'badge-success' :
                        semester.gpa >= 8.0 ? 'badge-info' :
                        semester.gpa >= 7.0 ? 'badge-warning' :
                        'badge-danger'
                      }`}>
                        {semester.gpa >= 9.0 ? 'Outstanding' :
                         semester.gpa >= 8.0 ? 'Excellent' :
                         semester.gpa >= 7.0 ? 'Good' :
                         'Average'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="total-row">
                  <td><strong>Overall CGPA</strong></td>
                  <td colSpan="4">
                    <strong className={getGradeColor(cgpa)}>{cgpa} / 10.0</strong>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div className="grading-info card">
          <h3>📋 Grading Scale</h3>
          <div className="grading-scale">
            <div className="grade-item">
              <span className="grade-range">9.0 - 10.0</span>
              <span className="grade-desc">Outstanding (O)</span>
            </div>
            <div className="grade-item">
              <span className="grade-range">8.0 - 8.9</span>
              <span className="grade-desc">Excellent (A+)</span>
            </div>
            <div className="grade-item">
              <span className="grade-range">7.0 - 7.9</span>
              <span className="grade-desc">Very Good (A)</span>
            </div>
            <div className="grade-item">
              <span className="grade-range">6.0 - 6.9</span>
              <span className="grade-desc">Good (B+)</span>
            </div>
            <div className="grade-item">
              <span className="grade-range">5.0 - 5.9</span>
              <span className="grade-desc">Average (B)</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CGPA;
