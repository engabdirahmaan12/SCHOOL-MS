# Student Portal System

A comprehensive school management system built with Node.js, Express, MongoDB, and Tailwind CSS. This system allows Super Admins to register and manage multiple schools, while School Admins can manage students, classes, and academic results.

## Features

### Super Admin Features
- **School Registration**: Complete "Add New School" form with all required fields
- **School Management**: View, edit, delete, and manage all registered schools
- **Admin Credentials**: Auto-generate admin usernames and passwords
- **Subscription Management**: Track school subscription expiry dates
- **Statistics Dashboard**: View system-wide statistics and analytics
- **Search & Filter**: Advanced search and filtering capabilities

### School Admin Features
- **Dashboard**: Real-time statistics and recent activity
- **Student Management**: Add, view, and manage student records
- **Class Management**: Create and manage classes
- **Academic Year Management**: Set up and manage academic years
- **Results Management**: Upload results via Excel, view, and export
- **Top Students**: View top 10 students per class
- **Password Management**: Change admin passwords securely

### Student Portal Features
- **Public Access**: Students can view their results using Student ID
- **Detailed Results**: View subject-wise scores and grades
- **Print Results**: Generate printable result reports
- **School Branding**: Custom school logos and branding

### Technical Features
- **Excel Upload**: Bulk upload student results via Excel files
- **PDF Export**: Generate PDF reports for results
- **Excel Export**: Export results to Excel format
- **Responsive Design**: Beautiful, modern UI that works on all devices
- **Security**: Role-based access control and secure authentication
- **MongoDB**: Scalable NoSQL database for data storage

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd student-portal-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp config.env .env
   ```
   Edit the `.env` file with your configuration:
   ```env
   MONGODB_URI=mongodb://localhost:27017/student-portal
   SESSION_SECRET=your-super-secret-session-key
   JWT_SECRET=your-super-secret-jwt-key
   PORT=3000
   NODE_ENV=development
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Run the application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Access the application**
   - Main application: http://localhost:3000
   - Super Admin: http://localhost:3000/super-admin
   - School Admin: http://localhost:3000/school-admin/[school-slug]
   - Student Portal: http://localhost:3000/school-portal/[school-slug]

## Usage

### Super Admin Workflow

1. **Access Super Admin Panel**
   - Navigate to http://localhost:3000/super-admin

2. **Register New School**
   - Click "Add New School" button
   - Fill in all required fields:
     - School Name
     - School Email (must be unique)
     - School Logo (upload image)
     - Manager Name
     - Manager Phone Number
     - Location
     - Subscription Months (1, 3, 6, or 12)
   - System automatically generates:
     - Admin Username (from school name initials)
     - Admin Password (random secure password)
     - School slug for URLs
     - Subscription expiry date

3. **Manage Schools**
   - View all registered schools in the dashboard
   - Search and filter schools by location, status, etc.
   - Edit school information
   - Toggle school active/inactive status
   - Reset admin passwords
   - Delete schools (with confirmation)

### School Admin Workflow

1. **Login to School Admin**
   - Use the generated admin credentials
   - Access via: http://localhost:3000/school-admin/[school-slug]

2. **Set Up Academic Structure**
   - Create Academic Years
   - Add Classes for each academic year

3. **Manage Students**
   - Add new students with complete information
   - View student list with filtering options

4. **Upload Results**
   - Prepare Excel file with student results
   - Upload via the "Upload Results" feature
   - System automatically calculates grades and positions

5. **View and Export Results**
   - View all uploaded results
   - Export to PDF or Excel
   - View top 10 students per class

### Student Portal Workflow

1. **Access Student Portal**
   - Navigate to: http://localhost:3000/school-portal/[school-slug]

2. **View Results**
   - Enter Student ID (format: SCHOOL-2024-0001)
   - View all academic results
   - See detailed subject-wise scores
   - Print results for personal use

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/status` - Check authentication status
- `POST /api/auth/change-password` - Change admin password

### Super Admin
- `POST /api/super-admin/schools` - Register new school
- `GET /api/super-admin/schools` - Get all schools
- `PUT /api/super-admin/schools/:id` - Update school
- `DELETE /api/super-admin/schools/:id` - Delete school
- `POST /api/super-admin/schools/:id/reset-password` - Reset admin password
- `POST /api/super-admin/schools/:id/toggle-status` - Toggle school status
- `GET /api/super-admin/statistics` - Get system statistics

### School Admin
- `GET /api/admin/school` - Get school info
- `PUT /api/admin/school` - Update school info
- `POST /api/admin/academic-years` - Create academic year
- `GET /api/admin/academic-years` - Get academic years
- `POST /api/admin/classes` - Create class
- `GET /api/admin/classes` - Get classes
- `POST /api/admin/students` - Add student
- `GET /api/admin/students` - Get students
- `GET /api/admin/statistics` - Get school statistics

### Results Management
- `POST /api/results/upload-excel` - Upload results via Excel
- `GET /api/results/export-excel` - Export results to Excel
- `GET /api/results/export-pdf` - Export results to PDF

### Student Portal
- `GET /api/students/:studentId` - Get student info
- `GET /api/students/:studentId/results` - Get student results

## Database Schema

### School
- Basic school information
- Manager details
- Subscription and expiry dates
- Admin credentials
- Active status

### Admin
- Username and email
- Hashed password
- Role (admin/super_admin)
- School association
- Last login tracking

### AcademicYear
- Year name and dates
- Active status
- School association

### Class
- Class name and capacity
- Academic year association
- School association

### Student
- Personal information
- Contact details
- Parent information
- Class and academic year association
- Unique student ID

### Result
- Student association
- Academic year and term
- Subject-wise scores
- Calculated grades and averages
- Position in class

## File Structure

```
student-portal-system/
├── models/                 # MongoDB models
│   ├── School.js
│   ├── Admin.js
│   ├── AcademicYear.js
│   ├── Class.js
│   ├── Student.js
│   └── Result.js
├── routes/                 # API routes
│   ├── auth.js
│   ├── superAdmin.js
│   ├── admin.js
│   ├── students.js
│   ├── results.js
│   └── schools.js
├── public/                 # Frontend files
│   ├── index.html         # Landing page
│   ├── super-admin.html   # Super admin interface
│   ├── school-admin.html  # School admin interface
│   ├── school-portal.html # Student portal
│   └── uploads/           # File uploads
│       └── logos/         # School logos
├── server.js              # Main server file
├── package.json           # Dependencies
├── config.env             # Environment variables
└── README.md             # This file
```

## Security Features

- **Password Hashing**: All passwords are hashed using bcrypt
- **Session Management**: Secure session handling with MongoDB store
- **Input Validation**: Comprehensive input validation and sanitization
- **File Upload Security**: Secure file upload with type and size validation
- **Role-Based Access**: Different access levels for different user types
- **Subscription Control**: Automatic access blocking for expired subscriptions

## Deployment

### Local Development
```bash
npm run dev
```

### Production Deployment
1. Set `NODE_ENV=production` in environment variables
2. Use a production MongoDB instance
3. Set secure session and JWT secrets
4. Use a reverse proxy (nginx) for static files
5. Set up SSL certificates for HTTPS

### Docker Deployment
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team.

## Changelog

### Version 1.0.0
- Initial release
- Complete school management system
- Super admin and school admin interfaces
- Student portal with result viewing
- Excel upload and PDF export functionality
- Responsive design with Tailwind CSS
