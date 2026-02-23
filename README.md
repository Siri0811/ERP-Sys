# College ERP Web Application

## 🎓 Project Overview

A comprehensive College ERP (Enterprise Resource Planning) system built with React.js for managing educational institutions. This application provides role-based access for Students, Teachers, and Admins with complete academic management features.

## ✨ Features

### 🔐 Authentication Module
- User Registration with role selection (Student/Teacher/Admin)
- Login with CAPTCHA validation
- Role-based access control
- LocalStorage-based authentication
- Protected routes

### 🏠 Dashboard
- Personalized welcome message
- Quick summary cards (Attendance %, CGPA, Courses, Events)
- Role-specific dashboards
- Upcoming events display
- Quick info section

### 📚 Courses Module
- Course listing with search functionality
- Detailed course information
- Handouts and study materials
- Assignment tracking
- Internal marks display
- Subject-wise attendance

### 📊 Attendance Module
- Overall attendance percentage
- Subject-wise attendance tracking
- Visual attendance status indicators
- Teacher can mark attendance
- Student can view attendance
- Attendance policy information

### 🕒 Timetable Module
- Weekly timetable view
- Subject, Faculty, and Room information
- Day-wise schedule display
- Admin can edit timetable (mock)

### 🎉 Club Management
- List of available clubs
- Club registration
- Upcoming club events
- Event registration
- Member count display
- Registered clubs tracking

### 🎓 CGPA Module
- Semester-wise GPA display
- Overall CGPA calculation
- Visual grade indicators
- Detailed grade report
- Grading scale information
- Performance status

### 👤 Profile Page
- View personal information
- Edit profile (mock)
- Student ID, Department, Semester
- CGPA and Attendance display
- Account security options

## 🛠️ Technologies Used

- **React.js** - Frontend framework
- **React Router DOM** - Navigation and routing
- **React Context API** - State management
- **Axios** - HTTP client (for mock API calls)
- **LocalStorage** - Authentication persistence
- **CSS3** - Styling and responsive design

## 📁 Project Structure

```
college-erp/
├── src/
│   ├── components/
│   │   ├── Layout.js
│   │   ├── Layout.css
│   │   ├── Sidebar.js
│   │   ├── Sidebar.css
│   │   └── ProtectedRoute.js
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Dashboard.js
│   │   ├── Courses.js
│   │   ├── Attendance.js
│   │   ├── Timetable.js
│   │   ├── Clubs.js
│   │   ├── CGPA.js
│   │   ├── Profile.js
│   │   ├── Auth.css
│   │   ├── Dashboard.css
│   │   ├── Courses.css
│   │   ├── Attendance.css
│   │   ├── Timetable.css
│   │   ├── Clubs.css
│   │   ├── CGPA.css
│   │   └── Profile.css
│   ├── services/
│   │   └── api.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── data/
│   │   └── mockData.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── public/
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd college-erp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and visit:
```
http://localhost:3000
```

## 👥 Demo Credentials

### Student Account
- Email: john@student.com
- Password: password123
- Role: Student

### Teacher Account
- Email: sarah@teacher.com
- Password: password123
- Role: Teacher

### Admin Account
- Email: admin@college.com
- Password: password123
- Role: Admin

## 🎨 Features Breakdown

### For Students:
- View dashboard with attendance and CGPA
- Access course materials and assignments
- Check attendance records
- View timetable
- Join clubs and register for events
- View semester-wise grades
- Manage profile

### For Teachers:
- View teacher dashboard
- Mark student attendance
- Access course information
- View timetable

### For Admins:
- View admin dashboard with statistics
- Edit timetable (mock)
- Manage system-wide settings

## 🔒 Security Features

- Role-based access control
- Protected routes
- CAPTCHA validation on login
- Password encryption (mock)
- Session management with LocalStorage

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile devices

## 🎯 Key Highlights

- ✅ Clean and modern UI
- ✅ Component-based architecture
- ✅ Mock API integration
- ✅ Role-based dashboards
- ✅ Real-time calculations (CGPA, Attendance)
- ✅ Interactive modals and forms
- ✅ Search functionality
- ✅ Visual data representation
- ✅ Smooth navigation
- ✅ Professional color scheme

## 🔄 Future Enhancements

- Real backend API integration
- File upload functionality
- Real-time notifications
- Chat system
- Assignment submission
- Online exam module
- Fee management
- Library management
- Hostel management
- Transport management

## 📝 License

This project is created for educational purposes.

## 👨‍💻 Developer

Developed as a comprehensive College ERP solution using React.js

---

**Note:** This is a frontend-only application with mock data. For production use, integrate with a real backend API and database.
