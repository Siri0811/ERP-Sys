# 🔧 Troubleshooting Guide - College ERP System

## 🚨 Common Issues and Solutions

### 1. Application Won't Start

#### Issue: `npm start` fails
**Symptoms:**
- Error messages in terminal
- Application doesn't open in browser
- Port already in use

**Solutions:**

**A. Port Already in Use**
```bash
# Windows - Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or use a different port
set PORT=3001 && npm start
```

**B. Node Modules Issue**
```bash
# Delete node_modules and reinstall
rmdir /s /q node_modules
del package-lock.json
npm install
npm start
```

**C. Cache Issue**
```bash
# Clear npm cache
npm cache clean --force
npm install
npm start
```

---

### 2. Login Issues

#### Issue: Cannot login with demo credentials
**Symptoms:**
- "Invalid credentials" error
- Login button not working
- CAPTCHA validation fails

**Solutions:**

**A. Check Credentials**
- Email: john@student.com
- Password: password123
- Role: Student
- CAPTCHA: Enter the exact 4-digit number shown

**B. Clear Browser Storage**
```javascript
// Open browser console (F12) and run:
localStorage.clear();
// Then refresh the page
```

**C. Check Role Selection**
- Make sure the role matches the email
- Student emails: *@student.com
- Teacher emails: *@teacher.com
- Admin emails: *@college.com

---

### 3. Routing Issues

#### Issue: Pages not loading or 404 errors
**Symptoms:**
- Blank page after navigation
- 404 error on refresh
- Routes not working

**Solutions:**

**A. Check React Router Setup**
- Verify BrowserRouter is wrapping the app
- Check route paths in App.js
- Ensure components are imported correctly

**B. Browser Refresh Issue**
```javascript
// For development, this is handled by React
// For production, configure server redirects
```

**C. Protected Routes**
- Make sure you're logged in
- Check if user has correct role
- Verify AuthContext is working

---

### 4. Styling Issues

#### Issue: Styles not loading or broken layout
**Symptoms:**
- No colors or styling
- Layout broken
- CSS not applied

**Solutions:**

**A. Check CSS Imports**
```javascript
// Verify imports in components
import './ComponentName.css';
```

**B. Clear Browser Cache**
- Press Ctrl + Shift + Delete
- Clear cached images and files
- Hard refresh: Ctrl + F5

**C. Check CSS File Paths**
- Verify CSS files exist
- Check import paths are correct
- Ensure no typos in filenames

---

### 5. Component Not Rendering

#### Issue: Component shows blank or doesn't render
**Symptoms:**
- White screen
- Component not visible
- Console errors

**Solutions:**

**A. Check Console for Errors**
- Open browser console (F12)
- Look for error messages
- Fix any JavaScript errors

**B. Verify Component Export/Import**
```javascript
// Component file
export default ComponentName;

// Import file
import ComponentName from './ComponentName';
```

**C. Check Component Logic**
- Verify state initialization
- Check conditional rendering
- Ensure data is available

---

### 6. Data Not Loading

#### Issue: Mock data not displaying
**Symptoms:**
- Empty lists
- No courses/clubs/attendance
- Loading forever

**Solutions:**

**A. Check API Service**
```javascript
// Verify mockData.js exists
// Check api.js service functions
// Ensure promises are resolving
```

**B. Check useEffect**
```javascript
// Verify useEffect is called
useEffect(() => {
  loadData();
}, []); // Don't forget dependency array
```

**C. Check State Updates**
```javascript
// Verify setState is called
const [data, setData] = useState([]);
setData(responseData); // Make sure this runs
```

---

### 7. Authentication Issues

#### Issue: User not staying logged in
**Symptoms:**
- Logged out on refresh
- Session not persisting
- Redirected to login

**Solutions:**

**A. Check LocalStorage**
```javascript
// Open console and check
localStorage.getItem('user');
// Should return user data
```

**B. Verify AuthContext**
```javascript
// Check AuthContext.js
// Verify localStorage.setItem is called
// Check useEffect loads user on mount
```

**C. Clear and Re-login**
```javascript
localStorage.clear();
// Then login again
```

---

### 8. Build Issues

#### Issue: `npm run build` fails
**Symptoms:**
- Build errors
- Warnings treated as errors
- Out of memory

**Solutions:**

**A. Fix Warnings**
```bash
# Warnings are treated as errors in build
# Fix all console warnings first
```

**B. Increase Memory**
```bash
# Windows
set NODE_OPTIONS=--max_old_space_size=4096
npm run build
```

**C. Check Dependencies**
```bash
# Update dependencies
npm update
npm audit fix
npm run build
```

---

### 9. Performance Issues

#### Issue: Application running slow
**Symptoms:**
- Slow page loads
- Laggy interactions
- High memory usage

**Solutions:**

**A. Check Browser Extensions**
- Disable extensions
- Use incognito mode
- Test in different browser

**B. Optimize Components**
```javascript
// Use React.memo for expensive components
const Component = React.memo(({ data }) => {
  // Component code
});
```

**C. Check Network Tab**
- Open DevTools Network tab
- Look for slow requests
- Check bundle size

---

### 10. Responsive Design Issues

#### Issue: Layout broken on mobile/tablet
**Symptoms:**
- Overlapping elements
- Horizontal scroll
- Text too small

**Solutions:**

**A. Check Viewport Meta Tag**
```html
<!-- In public/index.html -->
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

**B. Test Responsive Design**
- Open DevTools (F12)
- Click device toolbar icon
- Test different screen sizes

**C. Check CSS Media Queries**
```css
/* Verify media queries exist */
@media (max-width: 768px) {
  /* Mobile styles */
}
```

---

## 🔍 Debugging Tips

### 1. Use Browser DevTools
```javascript
// Add console.logs
console.log('Data:', data);
console.log('User:', user);

// Use debugger
debugger; // Execution will pause here
```

### 2. Check React DevTools
- Install React Developer Tools extension
- Inspect component props and state
- Check component hierarchy

### 3. Network Inspection
- Open Network tab in DevTools
- Check API calls (even mock ones)
- Verify data flow

### 4. Console Errors
- Always check browser console
- Read error messages carefully
- Google error messages if unclear

---

## 📋 Pre-Flight Checklist

Before reporting an issue, check:

- [ ] Node.js is installed (v14+)
- [ ] Dependencies are installed (`npm install`)
- [ ] No console errors
- [ ] Correct login credentials
- [ ] Browser cache cleared
- [ ] Using supported browser (Chrome, Firefox, Edge)
- [ ] Internet connection (for CDN resources)
- [ ] Port 3000 is available
- [ ] No antivirus blocking

---

## 🆘 Getting Help

### 1. Check Documentation
- README.md - Project overview
- QUICKSTART.md - Setup guide
- FEATURES.md - Feature details
- DEPLOYMENT.md - Deployment help

### 2. Search Online
- Stack Overflow
- React documentation
- GitHub issues
- Google the error message

### 3. Debug Systematically
1. Identify the problem
2. Check console for errors
3. Isolate the issue
4. Test solutions one by one
5. Document what works

---

## 🔧 Quick Fixes

### Reset Everything
```bash
# Nuclear option - start fresh
rmdir /s /q node_modules
del package-lock.json
npm cache clean --force
npm install
npm start
```

### Clear Browser Data
```
1. Press Ctrl + Shift + Delete
2. Select "All time"
3. Check "Cached images and files"
4. Check "Cookies and site data"
5. Click "Clear data"
6. Refresh page (Ctrl + F5)
```

### Reset Application State
```javascript
// In browser console
localStorage.clear();
sessionStorage.clear();
location.reload();
```

---

## 📊 Error Messages Explained

### "Cannot find module"
**Cause:** Missing import or wrong path
**Fix:** Check import path and file location

### "Unexpected token"
**Cause:** Syntax error in code
**Fix:** Check for missing brackets, commas, etc.

### "Cannot read property of undefined"
**Cause:** Accessing property of null/undefined
**Fix:** Add null checks or optional chaining

### "Maximum update depth exceeded"
**Cause:** Infinite loop in useEffect or setState
**Fix:** Check useEffect dependencies

### "Failed to compile"
**Cause:** Syntax or import errors
**Fix:** Read error message and fix the issue

---

## 🎯 Best Practices to Avoid Issues

1. **Always check console** - Errors appear here first
2. **Use correct credentials** - Match email with role
3. **Clear cache regularly** - Prevents stale data
4. **Keep dependencies updated** - Run `npm update`
5. **Test in multiple browsers** - Ensure compatibility
6. **Read error messages** - They usually tell you what's wrong
7. **Use version control** - Git helps track changes
8. **Document changes** - Know what you modified
9. **Test before deploying** - Catch issues early
10. **Keep backups** - Save working versions

---

## 📞 Still Having Issues?

If you've tried everything and still have problems:

1. **Check the error message carefully**
2. **Search for the exact error online**
3. **Review the code in the affected file**
4. **Compare with working examples**
5. **Start with a fresh install**

---

## ✅ Verification Steps

After fixing an issue, verify:

- [ ] Application starts without errors
- [ ] Can login successfully
- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Data displays properly
- [ ] No console errors
- [ ] Responsive design works
- [ ] All features functional

---

**Remember: Most issues are simple fixes. Stay calm, read error messages, and debug systematically!** 🔧

---

## 🎉 Success Indicators

You know everything is working when:
- ✅ Application starts on http://localhost:3000
- ✅ Login page appears with demo credentials
- ✅ Can login with any demo account
- ✅ Dashboard loads with data
- ✅ All navigation links work
- ✅ No errors in console
- ✅ Responsive design works
- ✅ All features are functional

**Happy Coding! 🚀**
