import { mockUsers, mockCourses, mockAttendance, mockTimetable, mockClubs, mockSemesterGrades, mockEvents } from '../data/mockData';

export const authService = {
  login: (email, password, role) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers.find(
          u => u.email === email && u.password === password && u.role === role
        );
        if (user) {
          const { password, ...userWithoutPassword } = user;
          resolve(userWithoutPassword);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 500);
    });
  },

  register: (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = {
          ...userData,
          id: `${userData.role.substring(0, 3).toUpperCase()}${Math.floor(Math.random() * 1000)}`
        };
        mockUsers.push(newUser);
        const { password, ...userWithoutPassword } = newUser;
        resolve(userWithoutPassword);
      }, 500);
    });
  }
};

export const courseService = {
  getCourses: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockCourses);
      }, 300);
    });
  },

  getCourseById: (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const course = mockCourses.find(c => c.id === id);
        resolve(course);
      }, 300);
    });
  }
};

export const attendanceService = {
  getAttendance: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockAttendance);
      }, 300);
    });
  },

  markAttendance: (subject, status) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Attendance marked successfully' });
      }, 300);
    });
  }
};

export const timetableService = {
  getTimetable: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockTimetable);
      }, 300);
    });
  }
};

export const clubService = {
  getClubs: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockClubs);
      }, 300);
    });
  },

  registerForClub: (clubId, userId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Registered successfully' });
      }, 300);
    });
  },

  registerForEvent: (eventId, userId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Registered for event successfully' });
      }, 300);
    });
  }
};

export const gradeService = {
  getSemesterGrades: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockSemesterGrades);
      }, 300);
    });
  },

  calculateCGPA: (grades) => {
    const totalCredits = grades.reduce((sum, sem) => sum + sem.credits, 0);
    const weightedSum = grades.reduce((sum, sem) => sum + (sem.gpa * sem.credits), 0);
    return (weightedSum / totalCredits).toFixed(2);
  }
};

export const eventService = {
  getEvents: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockEvents);
      }, 300);
    });
  }
};
