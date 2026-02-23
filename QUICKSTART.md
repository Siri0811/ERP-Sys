# 🚀 Quick Start Guide - College ERP System

## 📋 Prerequisites
- Node.js installed (v14 or higher)
- npm or yarn package manager

## 🎯 How to Run the Application

### Step 1: Navigate to Project Directory
```bash
cd c:\Users\varsh\OneDrive\Desktop\erp\college-erp
```

### Step 2: Start the Development Server
```bash
npm start
```

The application will automatically open in your default browser at:
**http://localhost:3000**

## 🔑 Login Credentials

### Student Account
- **Email:** john@student.com
- **Password:** password123
- **Role:** Student
- **CAPTCHA:** Enter the 4-digit number shown

### Teacher Account
- **Email:** sarah@teacher.com
- **Password:** password123
- **Role:** Teacher

### Admin Account
- **Email:** admin@college.com
- **Password:** password123
- **Role:** Admin

## 🎓 Features to Explore

### As a Student:
1. **Dashboard** - View your attendance, CGPA, and upcoming events
2. **Courses** - Browse courses, view handouts, assignments, and internal marks
3. **Attendance** - Check your subject-wise attendance percentage
4. **Timetable** - View your weekly class schedule
5. **Clubs** - Join clubs and register for events
6. **CGPA** - View semester-wise grades and overall CGPA
7. **Profile** - View and edit your profile information

### As a Teacher:
1. **Dashboard** - View teacher statistics
2. **Attendance** - Mark student attendance
3. **Courses** - Access course information
4. **Timetable** - View teaching schedule

### As an Admin:
1. **Dashboard** - View system-wide statistics
2. **Timetable** - Edit timetable (mock functionality)
3. **All Modules** - Access to all system features

## 🎨 UI Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern Interface** - Clean and professional design
- **Interactive Elements** - Modals, forms, and dynamic content
- **Visual Indicators** - Color-coded status and performance metrics
- **Search Functionality** - Quick course search
- **Role-Based Views** - Different interfaces for different roles

## 📱 Navigation

Use the sidebar to navigate between different modules:
- 🏠 Home (Dashboard)
- 📚 Courses
- 📊 Attendance
- 🕒 Timetable
- 🎉 Clubs
- 🎓 CGPA
- 👤 Profile
- 🚪 Logout

## 🔧 Troubleshooting

### Port Already in Use
If port 3000 is already in use, you can:
1. Stop the other application using port 3000
2. Or the app will prompt you to use a different port (press 'Y')

### Dependencies Issues
If you encounter any dependency issues:
```bash
npm install --force
```

### Clear Cache
If you face any caching issues:
```bash
npm start -- --reset-cache
```

## 📦 Build for Production

To create a production build:
```bash
npm run build
```

This creates an optimized build in the `build` folder.

## 🎯 Key Functionalities

### Authentication
- ✅ Role-based login
- ✅ CAPTCHA validation
- ✅ Protected routes
- ✅ Session persistence

### Student Features
- ✅ View attendance percentage
- ✅ Check CGPA and grades
- ✅ Access course materials
- ✅ View timetable
- ✅ Join clubs and events
- ✅ Manage profile

### Teacher Features
- ✅ Mark attendance
- ✅ View course details
- ✅ Access timetable

### Admin Features
- ✅ System statistics
- ✅ Timetable management
- ✅ Full system access

## 💡 Tips

1. **Try Different Roles** - Login with different accounts to see role-specific features
2. **Explore All Modules** - Each module has unique features and interactions
3. **Check Responsiveness** - Resize your browser to see responsive design
4. **Use Search** - Try the search feature in the Courses module
5. **Register for Clubs** - Join clubs and register for events
6. **View Details** - Click on courses to see detailed information

## 🎨 Color Scheme

- **Primary:** Purple gradient (#667eea to #764ba2)
- **Success:** Green (#10b981)
- **Warning:** Orange (#f59e0b)
- **Danger:** Red (#ef4444)
- **Info:** Blue (#3b82f6)

## 📊 Mock Data

The application uses mock data for demonstration:
- 4 Courses (Machine Learning, Cloud Computing, Software Engineering, Data Science)
- 4 Clubs (Coding Club, Robotics Club, AI/ML Club, Web Development Club)
- 6 Semesters of grade data
- Weekly timetable
- Attendance records
- Upcoming events

## 🔄 Next Steps

After exploring the application, you can:
1. Customize the mock data in `src/data/mockData.js`
2. Modify the styling in CSS files
3. Add new features or modules
4. Integrate with a real backend API
5. Deploy to production

## 📞 Support

For any issues or questions:
- Check the README.md file
- Review the code comments
- Inspect browser console for errors

---

**Enjoy exploring the College ERP System! 🎓**
