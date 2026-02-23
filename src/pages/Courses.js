import React, { useState, useEffect } from 'react';
import { courseService } from '../services/api';
import Layout from '../components/Layout';
import './Courses.css';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const data = await courseService.getCourses();
      setCourses(data);
    } catch (error) {
      console.error('Error loading courses:', error);
    }
  };

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="courses-page">
        <h1>📚 My Courses</h1>
        
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-control"
          />
        </div>

        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <div key={course.id} className="course-card card">
              <div className="course-header">
                <h3>{course.name}</h3>
                <span className="course-code">{course.id}</span>
              </div>
              
              <div className="course-info">
                <p>👨🏫 <strong>Faculty:</strong> {course.faculty}</p>
                <p>📖 <strong>Credits:</strong> {course.credits}</p>
                <p>🏢 <strong>Department:</strong> {course.department}</p>
              </div>

              <button 
                className="btn btn-primary"
                onClick={() => setSelectedCourse(course)}
              >
                View Details
              </button>
            </div>
          ))}
        </div>

        {selectedCourse && (
          <div className="modal-overlay" onClick={() => setSelectedCourse(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{selectedCourse.name}</h2>
                <button className="close-btn" onClick={() => setSelectedCourse(null)}>×</button>
              </div>

              <div className="modal-body">
                <div className="course-section">
                  <h3>📄 Handouts</h3>
                  <ul>
                    {selectedCourse.handouts.map((handout, index) => (
                      <li key={index}>
                        <span>📎 {handout}</span>
                        <button className="btn btn-secondary btn-sm">Download</button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="course-section">
                  <h3>📚 Study Materials</h3>
                  <ul>
                    {selectedCourse.studyMaterials.map((material, index) => (
                      <li key={index}>📖 {material}</li>
                    ))}
                  </ul>
                </div>

                <div className="course-section">
                  <h3>📝 Assignments</h3>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Due Date</th>
                        <th>Marks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedCourse.assignments.map((assignment, index) => (
                        <tr key={index}>
                          <td>{assignment.title}</td>
                          <td>{assignment.dueDate}</td>
                          <td>{assignment.marks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="course-section">
                  <h3>📊 Internal Marks</h3>
                  <div className="marks-grid">
                    <div className="mark-item">
                      <span>Mid-term 1</span>
                      <strong>{selectedCourse.internals.mid1}/25</strong>
                    </div>
                    <div className="mark-item">
                      <span>Mid-term 2</span>
                      <strong>{selectedCourse.internals.mid2}/25</strong>
                    </div>
                    <div className="mark-item">
                      <span>Assignments</span>
                      <strong>{selectedCourse.internals.assignment}/20</strong>
                    </div>
                    <div className="mark-item total">
                      <span>Total</span>
                      <strong>{selectedCourse.internals.total}/70</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Courses;
