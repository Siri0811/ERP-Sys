export const mockUsers = [
  {
    id: 'STU001',
    name: 'John Doe',
    email: 'john@student.com',
    password: 'password123',
    role: 'student',
    department: 'Computer Science',
    semester: '6',
    address: '123 Main St, City',
    cgpa: 8.5,
    attendance: 85
  },
  {
    id: 'TEA001',
    name: 'Dr. Sarah Smith',
    email: 'sarah@teacher.com',
    password: 'password123',
    role: 'teacher',
    department: 'Computer Science',
    address: '456 Oak Ave, City'
  },
  {
    id: 'ADM001',
    name: 'Admin User',
    email: 'admin@college.com',
    password: 'password123',
    role: 'admin',
    department: 'Administration',
    address: '789 College Rd, City'
  }
];

export const mockCourses = [
  {
    id: 'CS601',
    name: 'Machine Learning',
    faculty: 'Dr. Sarah Smith',
    credits: 4,
    semester: 6,
    department: 'Computer Science',
    handouts: ['ML_Intro.pdf', 'Supervised_Learning.pdf', 'Neural_Networks.pdf'],
    studyMaterials: ['Textbook Chapter 1-5', 'Research Papers', 'Video Lectures'],
    assignments: [
      { title: 'Assignment 1: Linear Regression', dueDate: '2024-02-15', marks: 20 },
      { title: 'Assignment 2: Classification', dueDate: '2024-03-01', marks: 25 }
    ],
    internals: { mid1: 18, mid2: 22, assignment: 15, total: 55 }
  },
  {
    id: 'CS602',
    name: 'Cloud Computing',
    faculty: 'Dr. Michael Brown',
    credits: 3,
    semester: 6,
    department: 'Computer Science',
    handouts: ['Cloud_Basics.pdf', 'AWS_Services.pdf'],
    studyMaterials: ['AWS Documentation', 'Azure Tutorials'],
    assignments: [
      { title: 'Assignment 1: Deploy Web App', dueDate: '2024-02-20', marks: 30 }
    ],
    internals: { mid1: 20, mid2: 19, assignment: 18, total: 57 }
  },
  {
    id: 'CS603',
    name: 'Software Engineering',
    faculty: 'Dr. Emily Davis',
    credits: 4,
    semester: 6,
    department: 'Computer Science',
    handouts: ['SDLC.pdf', 'Agile_Methodology.pdf'],
    studyMaterials: ['Case Studies', 'Project Templates'],
    assignments: [
      { title: 'Assignment 1: Requirements Analysis', dueDate: '2024-02-10', marks: 20 }
    ],
    internals: { mid1: 19, mid2: 21, assignment: 17, total: 57 }
  },
  {
    id: 'CS604',
    name: 'Data Science',
    faculty: 'Dr. Robert Wilson',
    credits: 3,
    semester: 6,
    department: 'Computer Science',
    handouts: ['Data_Analysis.pdf', 'Visualization.pdf'],
    studyMaterials: ['Python Libraries Guide', 'Datasets'],
    assignments: [
      { title: 'Assignment 1: Data Cleaning', dueDate: '2024-02-25', marks: 25 }
    ],
    internals: { mid1: 17, mid2: 20, assignment: 16, total: 53 }
  }
];

export const mockAttendance = [
  { subject: 'Machine Learning', total: 45, present: 40, percentage: 88.9 },
  { subject: 'Cloud Computing', total: 40, present: 35, percentage: 87.5 },
  { subject: 'Software Engineering', total: 42, present: 38, percentage: 90.5 },
  { subject: 'Data Science', total: 38, present: 28, percentage: 73.7 }
];

export const mockTimetable = [
  { day: 'Monday', slots: [
    { time: '9:00-10:00', subject: 'Machine Learning', faculty: 'Dr. Sarah Smith', room: 'A101' },
    { time: '10:00-11:00', subject: 'Cloud Computing', faculty: 'Dr. Michael Brown', room: 'B202' },
    { time: '11:00-12:00', subject: 'Break', faculty: '-', room: '-' },
    { time: '12:00-1:00', subject: 'Software Engineering', faculty: 'Dr. Emily Davis', room: 'A103' }
  ]},
  { day: 'Tuesday', slots: [
    { time: '9:00-10:00', subject: 'Data Science', faculty: 'Dr. Robert Wilson', room: 'C301' },
    { time: '10:00-11:00', subject: 'Machine Learning Lab', faculty: 'Dr. Sarah Smith', room: 'Lab1' },
    { time: '11:00-12:00', subject: 'Break', faculty: '-', room: '-' },
    { time: '12:00-1:00', subject: 'Cloud Computing', faculty: 'Dr. Michael Brown', room: 'B202' }
  ]},
  { day: 'Wednesday', slots: [
    { time: '9:00-10:00', subject: 'Software Engineering', faculty: 'Dr. Emily Davis', room: 'A103' },
    { time: '10:00-11:00', subject: 'Data Science', faculty: 'Dr. Robert Wilson', room: 'C301' },
    { time: '11:00-12:00', subject: 'Break', faculty: '-', room: '-' },
    { time: '12:00-1:00', subject: 'Machine Learning', faculty: 'Dr. Sarah Smith', room: 'A101' }
  ]},
  { day: 'Thursday', slots: [
    { time: '9:00-10:00', subject: 'Cloud Computing Lab', faculty: 'Dr. Michael Brown', room: 'Lab2' },
    { time: '10:00-11:00', subject: 'Software Engineering', faculty: 'Dr. Emily Davis', room: 'A103' },
    { time: '11:00-12:00', subject: 'Break', faculty: '-', room: '-' },
    { time: '12:00-1:00', subject: 'Data Science', faculty: 'Dr. Robert Wilson', room: 'C301' }
  ]},
  { day: 'Friday', slots: [
    { time: '9:00-10:00', subject: 'Machine Learning', faculty: 'Dr. Sarah Smith', room: 'A101' },
    { time: '10:00-11:00', subject: 'Project Work', faculty: 'All Faculty', room: 'Various' },
    { time: '11:00-12:00', subject: 'Break', faculty: '-', room: '-' },
    { time: '12:00-1:00', subject: 'Seminar', faculty: 'Guest Speaker', room: 'Auditorium' }
  ]}
];

export const mockClubs = [
  {
    id: 'CLB001',
    name: 'Coding Club',
    description: 'Learn and practice competitive programming',
    coordinator: 'Dr. Sarah Smith',
    members: 45,
    events: [
      { name: 'Hackathon 2024', date: '2024-03-15', venue: 'Main Hall' },
      { name: 'Code Sprint', date: '2024-04-10', venue: 'Lab 1' }
    ]
  },
  {
    id: 'CLB002',
    name: 'Robotics Club',
    description: 'Build and program robots',
    coordinator: 'Dr. Michael Brown',
    members: 30,
    events: [
      { name: 'Robo Wars', date: '2024-03-20', venue: 'Ground' },
      { name: 'Workshop on Arduino', date: '2024-04-05', venue: 'Lab 2' }
    ]
  },
  {
    id: 'CLB003',
    name: 'AI/ML Club',
    description: 'Explore Artificial Intelligence and Machine Learning',
    coordinator: 'Dr. Emily Davis',
    members: 38,
    events: [
      { name: 'ML Model Competition', date: '2024-03-25', venue: 'Seminar Hall' },
      { name: 'AI Ethics Debate', date: '2024-04-15', venue: 'Auditorium' }
    ]
  },
  {
    id: 'CLB004',
    name: 'Web Development Club',
    description: 'Create amazing web applications',
    coordinator: 'Dr. Robert Wilson',
    members: 42,
    events: [
      { name: 'Web Dev Workshop', date: '2024-03-18', venue: 'Lab 3' },
      { name: 'Project Showcase', date: '2024-04-20', venue: 'Exhibition Hall' }
    ]
  }
];

export const mockSemesterGrades = [
  { semester: 1, gpa: 8.2, credits: 20 },
  { semester: 2, gpa: 8.4, credits: 22 },
  { semester: 3, gpa: 8.6, credits: 21 },
  { semester: 4, gpa: 8.3, credits: 23 },
  { semester: 5, gpa: 8.7, credits: 22 },
  { semester: 6, gpa: 8.5, credits: 20 }
];

export const mockEvents = [
  { title: 'Mid-term Exams', date: '2024-03-01', type: 'exam' },
  { title: 'Tech Fest', date: '2024-03-15', type: 'event' },
  { title: 'Assignment Submission', date: '2024-02-20', type: 'deadline' },
  { title: 'Guest Lecture on AI', date: '2024-02-25', type: 'lecture' }
];
