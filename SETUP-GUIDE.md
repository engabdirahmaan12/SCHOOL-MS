# 🚀 Complete Setup Guide - Student Portal System

## 📋 Prerequisites Installation

### 1. Install Node.js

**Option A: Download from Official Website**
1. Go to [https://nodejs.org/](https://nodejs.org/)
2. Download the **LTS version** (recommended)
3. Run the installer and follow the setup wizard
4. Restart your computer after installation

**Option B: Using Chocolatey (if you have it)**
```powershell
choco install nodejs
```

**Option C: Using Winget (Windows 10/11)**
```powershell
winget install OpenJS.NodeJS
```

**Verify Installation:**
```powershell
node --version
npm --version
```

### 2. Install MongoDB Driver

After Node.js is installed:
```powershell
npm install mongodb
```

## 🔧 MongoDB Atlas Setup

### 1. Create MongoDB Atlas Account
1. Go to [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Click "Try Free" and create an account
3. Choose "Free" tier (M0)

### 2. Create Database Cluster
1. Click "Build a Database"
2. Choose "FREE" tier
3. Select your preferred cloud provider and region
4. Click "Create"

### 3. Configure Database Access
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Create a username and password (save these!)
4. Select "Read and write to any database"
5. Click "Add User"

### 4. Configure Network Access
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### 5. Get Connection String
1. Go to "Database" in the left sidebar
2. Click "Connect"
3. Choose "Connect your application"
4. Copy the connection string

## ⚙️ System Configuration

### 1. Update Configuration File

Edit `config-mongodb.js`:
```javascript
module.exports = {
    MONGODB_URI: "mongodb+srv://engapdirahmaan152:YOUR_ACTUAL_PASSWORD@cluster0.jhzbvza.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
    DB_NAME: "student_portal",
    PORT: 3000
};
```

**Replace `YOUR_ACTUAL_PASSWORD` with your MongoDB Atlas password**

### 2. Test Connection

```powershell
node setup-mongodb.js
```

You should see:
```
✅ Configuration file found and password is set
✅ MongoDB connection successful!
```

## 🚀 Running the System

### Option 1: MongoDB Version (Recommended)
```powershell
node server-mongodb.js
```

### Option 2: Standalone Version (No MongoDB)
```powershell
node server-standalone.js
```

## 📱 Access the System

- **Main URL**: `http://localhost:3000`
- **Super Admin Login**: `http://localhost:3000/login`
- **Default Credentials**: 
  - Username: `superadmin`
  - Password: `SuperAdmin123!`

## 🔍 Troubleshooting

### Node.js Not Found
```powershell
# Check if Node.js is installed
node --version

# If not found, reinstall Node.js and restart computer
```

### MongoDB Connection Failed
1. **Check password** in `config-mongodb.js`
2. **Check internet connection**
3. **Verify IP whitelist** in MongoDB Atlas
4. **Check cluster status** in MongoDB Atlas dashboard

### Port Already in Use
```powershell
# Change port in config-mongodb.js
PORT: 3001

# Or kill process using port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Permission Denied
```powershell
# Run PowerShell as Administrator
# Or check file permissions
```

## 📁 File Structure Overview

```
STUDENTS RORTAL SYSTEMS/
├── server-mongodb.js          # 🆕 MongoDB version server
├── config-mongodb.js          # 🆕 MongoDB configuration
├── setup-mongodb.js           # 🆕 Setup and test script
├── server-standalone.js       # Original standalone server
├── public/
│   ├── index-standalone.html  # Landing page
│   ├── login-standalone.html  # Login page
│   ├── super-admin-standalone.html # Super admin dashboard
│   └── uploads/logos/         # School logos
├── SETUP-GUIDE.md             # This file
├── README-MONGODB.md          # MongoDB version documentation
└── README-STANDALONE.md       # Standalone version documentation
```

## 🎯 Quick Start Commands

```powershell
# 1. Install Node.js (if not installed)
# Download from https://nodejs.org/

# 2. Install MongoDB driver
npm install mongodb

# 3. Update config-mongodb.js with your password

# 4. Test connection
node setup-mongodb.js

# 5. Run the system
node server-mongodb.js

# 6. Open browser
# Go to: http://localhost:3000
```

## 🔒 Security Notes

- **Never commit passwords** to version control
- **Use environment variables** in production
- **Enable HTTPS** for production deployment
- **Regular backups** of MongoDB data
- **Monitor access logs** for security

## 📞 Support

### Common Issues & Solutions

**"node is not recognized"**
- Install Node.js from https://nodejs.org/
- Restart computer after installation

**"MongoDB connection failed"**
- Check password in config file
- Verify internet connection
- Check MongoDB Atlas dashboard

**"Port 3000 already in use"**
- Change port in config file
- Or kill the process using the port

**"Permission denied"**
- Run PowerShell as Administrator
- Check file permissions

### Getting Help
1. Check the console output for error messages
2. Verify all configuration files
3. Test MongoDB connection separately
4. Check Node.js and npm versions

---

## 🎉 Success Checklist

- [ ] Node.js installed and working
- [ ] MongoDB Atlas account created
- [ ] Database user created with password
- [ ] Network access configured
- [ ] Connection string copied
- [ ] `config-mongodb.js` updated with password
- [ ] MongoDB driver installed (`npm install mongodb`)
- [ ] Connection test successful (`node setup-mongodb.js`)
- [ ] Server running (`node server-mongodb.js`)
- [ ] Can access `http://localhost:3000`
- [ ] Can login as Super Admin

**🎯 Once all items are checked, you're ready to start managing schools!**
