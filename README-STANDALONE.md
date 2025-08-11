# Student Portal System - Standalone Version

A complete school management system that runs **without npm dependencies** using only built-in Node.js modules and CDN resources.

## 🚀 Quick Start (No npm required!)

### Prerequisites
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **No npm installation needed!**

### Running the System

1. **Download/Clone the project**
   ```bash
   # If you have git
   git clone <repository-url>
   cd student-portal-system
   
   # Or just download and extract the files
   ```

2. **Run the standalone server**
   ```bash
   node server-standalone.js
   ```

3. **Access the system**
   - Open your browser and go to: `http://localhost:3000`
   - Click "Super Admin Login" or go to: `http://localhost:3000/login-standalone`
   - Use default credentials:
     - **Username:** `superadmin`
     - **Password:** `SuperAdmin123!`

## 📋 Features

### ✅ What Works in Standalone Version
- **Super Admin Panel**: Register new schools, view all schools
- **School Registration**: Complete form with auto-generated admin credentials
- **Basic Authentication**: Login/logout functionality
- **Statistics Dashboard**: View school counts and status
- **Search & Filter**: Find schools by name, email, or location
- **Responsive UI**: Beautiful interface using Tailwind CSS (CDN)

### 🔄 What's Simplified
- **In-Memory Storage**: Data is stored in memory (resets when server restarts)
- **Basic Password Hashing**: Simple base64 encoding (not production-ready)
- **Limited Features**: Core functionality only (no file uploads, Excel processing, etc.)

## 🏗️ System Architecture

### Backend (Node.js Built-in Modules)
- **HTTP Server**: `http` module
- **File System**: `fs` module for static file serving
- **URL Parsing**: `url` and `querystring` modules
- **Data Storage**: In-memory arrays (schools, admins, students, results)

### Frontend (CDN Resources)
- **Styling**: Tailwind CSS via CDN
- **Icons**: Font Awesome via CDN
- **JavaScript**: Vanilla JS (no frameworks)

## 📁 File Structure

```
student-portal-system/
├── server-standalone.js          # Main server file (no npm dependencies)
├── public/
│   ├── index-standalone.html     # Landing page
│   ├── login-standalone.html     # Login page
│   ├── super-admin-standalone.html # Super admin dashboard
│   └── uploads/logos/            # School logos directory
├── README-STANDALONE.md          # This file
└── package.json                  # Original npm version (not used)
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - Super admin login

### Super Admin
- `GET /api/super-admin/schools` - List all schools
- `POST /api/super-admin/schools` - Register new school

### Public
- `GET /api/schools?slug=...` - Get school info
- `GET /api/students?studentId=...&schoolSlug=...` - Get student results

## 🎯 Usage Guide

### 1. Super Admin Workflow
1. **Login** with default credentials
2. **View Dashboard** with statistics
3. **Add New School** using the form
4. **View Schools** in the table
5. **Search/Filter** schools as needed

### 2. School Registration Process
1. Click "Add New School" button
2. Fill in required fields:
   - School Name
   - School Email
   - Manager Name
   - Manager Phone
   - Location
   - Subscription Months
3. Admin credentials are auto-generated
4. Submit to create the school

### 3. Data Management
- **Schools**: Stored in memory array
- **Admins**: Created automatically for each school
- **Students**: Can be added (basic functionality)
- **Results**: Can be viewed (basic functionality)

## ⚠️ Limitations

### Data Persistence
- **No Database**: All data is stored in memory
- **Data Loss**: Data is lost when server restarts
- **No Backup**: No automatic data backup

### Security
- **Basic Hashing**: Simple password encoding
- **No Sessions**: Basic localStorage-based auth
- **No HTTPS**: HTTP only (for development)

### Features
- **No File Uploads**: School logos not implemented
- **No Excel Processing**: Results upload not available
- **No PDF Export**: Export functionality not available
- **No Email**: No email notifications

## 🚀 Production Considerations

### For Production Use
1. **Add Database**: Replace in-memory storage with MongoDB/MySQL
2. **Improve Security**: Use proper password hashing (bcrypt)
3. **Add Sessions**: Implement proper session management
4. **File Uploads**: Add multer for file handling
5. **HTTPS**: Enable SSL/TLS
6. **Environment Variables**: Use .env for configuration

### Recommended Upgrades
```bash
# Install npm dependencies for full features
npm install

# Use the full version with all features
node server.js
```

## 🔍 Troubleshooting

### Common Issues

**Port already in use**
```bash
# Change port in server-standalone.js
const PORT = process.env.PORT || 3001;  # Use different port
```

**Cannot access the system**
- Check if Node.js is installed: `node --version`
- Ensure port 3000 is not blocked by firewall
- Try accessing `http://localhost:3000` directly

**Login not working**
- Use exact credentials: `superadmin` / `SuperAdmin123!`
- Check browser console for errors
- Ensure server is running

## 📞 Support

### Getting Help
1. Check the browser console for JavaScript errors
2. Verify Node.js version is 14 or higher
3. Ensure all files are in the correct directory structure
4. Try restarting the server

### Next Steps
- For full features, use the npm version with MongoDB
- For production deployment, implement proper security measures
- For customization, modify the HTML/CSS/JS files as needed

## 🎉 Success!

You now have a working Student Portal System running without npm! The system demonstrates the core functionality and can be extended as needed.

**Happy coding! 🚀**
