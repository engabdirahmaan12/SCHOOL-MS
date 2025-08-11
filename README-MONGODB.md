# Student Portal System - MongoDB Version

A complete school management system with **MongoDB Atlas** database integration, featuring automatic fallback to in-memory storage if MongoDB is unavailable.

## 🚀 Quick Start

### Prerequisites
- **Node.js** (version 14 or higher)
- **MongoDB Atlas** account (free tier available)
- **Internet connection** (for MongoDB Atlas)

### Step 1: Setup MongoDB Connection

1. **Edit the configuration file**:
   ```bash
   # Open config-mongodb.js and replace <db_password> with your actual password
   ```

2. **Test the connection**:
   ```bash
   node setup-mongodb.js
   ```

3. **Install MongoDB driver** (if not already installed):
   ```bash
   npm install mongodb
   ```

### Step 2: Run the System

```bash
node server-mongodb.js
```

### Step 3: Access the System

- **Main URL**: `http://localhost:3000`
- **Super Admin Login**: `http://localhost:3000/login`
- **Default Credentials**: 
  - Username: `superadmin`
  - Password: `SuperAdmin123!`

## 📊 Database Features

### ✅ MongoDB Atlas Integration
- **Real database storage** - Data persists between server restarts
- **Automatic collections creation** - Schools, Admins, Students, Results
- **Connection monitoring** - Real-time connection status
- **Graceful fallback** - Falls back to in-memory if MongoDB unavailable

### 🔄 Fallback System
If MongoDB is unavailable, the system automatically:
- Uses in-memory storage
- Continues to function normally
- Shows warning messages
- Attempts to reconnect

## 🏗️ System Architecture

### Backend
- **Node.js** with built-in HTTP server
- **MongoDB Native Driver** for database operations
- **Hybrid storage system** (MongoDB + In-memory fallback)

### Frontend
- **HTML5** with modern UI
- **Tailwind CSS** via CDN
- **Font Awesome** icons via CDN
- **Vanilla JavaScript** for interactivity

### Database Schema
```javascript
// Schools Collection
{
  id: "unique_id",
  name: "School Name",
  email: "school@email.com",
  logo: "/uploads/logos/logo.png",
  managerName: "Manager Name",
  managerPhone: "+1234567890",
  location: "City, Country",
  subscriptionMonths: 12,
  subscriptionExpiry: "2024-12-31T23:59:59.999Z",
  adminUsername: "school_admin",
  adminPassword: "hashed_password",
  slug: "school-name",
  isActive: true,
  createdAt: "2024-01-01T00:00:00.000Z"
}

// Admins Collection
{
  username: "admin_username",
  password: "hashed_password",
  role: "admin" | "super_admin",
  schoolId: "school_id", // for school admins
  schoolName: "School Name" // for school admins
}

// Students Collection
{
  id: "unique_id",
  name: "Student Name",
  email: "student@email.com",
  class: "Class Name",
  schoolId: "school_id",
  createdAt: "2024-01-01T00:00:00.000Z"
}

// Results Collection
{
  id: "unique_id",
  studentId: "student_id",
  schoolId: "school_id",
  class: "Class Name",
  subject: "Subject Name",
  score: 85,
  grade: "A",
  examDate: "2024-01-01T00:00:00.000Z",
  createdAt: "2024-01-01T00:00:00.000Z"
}
```

## 📁 File Structure

```
student-portal-system/
├── server-mongodb.js          # Main server with MongoDB support
├── config-mongodb.js          # MongoDB configuration
├── setup-mongodb.js           # Setup and connection test script
├── server-standalone.js       # Original standalone version
├── public/
│   ├── index-standalone.html  # Landing page
│   ├── login-standalone.html  # Login page
│   ├── super-admin-standalone.html # Super admin dashboard
│   └── uploads/logos/         # School logos directory
├── README-MONGODB.md          # This file
└── README-STANDALONE.md       # Standalone version docs
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Super Admin
- `GET /api/super-admin/schools` - Get all schools
- `POST /api/super-admin/schools` - Create new school

### Schools
- `GET /api/schools` - Get all schools

### Students
- `GET /api/students` - Get all students

## 🎯 Features

### ✅ Fully Implemented
- **Super Admin Panel** - Complete dashboard with statistics
- **School Registration** - Add new schools with all required fields
- **MongoDB Integration** - Real database storage with collections
- **Authentication System** - Login/logout with session management
- **Responsive UI** - Works on desktop and mobile
- **Search & Filter** - Find schools by various criteria
- **Auto-generated Credentials** - Username and password generation
- **Subscription Management** - Expiry date calculation

### 🔄 Enhanced Features
- **Database Persistence** - Data survives server restarts
- **Connection Monitoring** - Real-time MongoDB status
- **Automatic Fallback** - Continues working without MongoDB
- **Collection Management** - Automatic database setup
- **Error Handling** - Graceful error management

## 🔧 Configuration

### MongoDB Settings
Edit `config-mongodb.js`:
```javascript
module.exports = {
    MONGODB_URI: "mongodb+srv://username:password@cluster.mongodb.net/",
    DB_NAME: "student_portal",
    PORT: 3000
};
```

### Environment Variables
- `PORT` - Server port (default: 3000)

## 🚨 Troubleshooting

### MongoDB Connection Issues
1. **Check password** - Verify in `config-mongodb.js`
2. **Check internet** - Ensure stable connection
3. **Check IP whitelist** - Add your IP to MongoDB Atlas
4. **Check cluster status** - Ensure cluster is running

### Installation Issues
1. **Node.js version** - Ensure version 14+
2. **MongoDB driver** - Run `npm install mongodb`
3. **File permissions** - Check read/write access

### Runtime Issues
1. **Port conflicts** - Change port in config
2. **File not found** - Check file paths
3. **Permission denied** - Check file permissions

## 🔒 Security Features

- **Password hashing** - Base64 encoding (upgrade to bcrypt for production)
- **Input validation** - Server-side validation
- **CORS headers** - Cross-origin request handling
- **Error sanitization** - Safe error messages

## 📈 Performance

- **Connection pooling** - MongoDB connection reuse
- **Async operations** - Non-blocking I/O
- **Memory efficient** - Minimal memory footprint
- **Fast response times** - Optimized queries

## 🚀 Production Deployment

### Recommended Setup
1. **Use environment variables** for sensitive data
2. **Implement proper password hashing** (bcrypt)
3. **Add SSL/TLS** for HTTPS
4. **Set up monitoring** and logging
5. **Configure backups** for MongoDB
6. **Use PM2** for process management

### Environment Variables
```bash
PORT=3000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
DB_NAME=student_portal
NODE_ENV=production
```

## 📞 Support

### Getting Help
1. **Check logs** - Server console output
2. **Test connection** - Run `node setup-mongodb.js`
3. **Verify config** - Check `config-mongodb.js`
4. **Check MongoDB Atlas** - Dashboard status

### Common Commands
```bash
# Test MongoDB connection
node setup-mongodb.js

# Run with MongoDB
node server-mongodb.js

# Run standalone (no MongoDB)
node server-standalone.js

# Check Node.js version
node --version
```

## 🎉 Success Indicators

When everything is working correctly, you should see:
```
✅ MongoDB driver found - will use MongoDB database
✅ Successfully connected to MongoDB!
✅ Created schools collection
✅ Created admins collection with super admin
✅ Created students collection
✅ Created results collection
🚀 Student Portal System running on http://localhost:3000
📊 Database: MongoDB Atlas
🔑 Super Admin: superadmin / SuperAdmin123!
📱 Access: http://localhost:3000/login
```

---

**🎯 Ready to manage schools? Start by logging in as Super Admin and adding your first school!**
