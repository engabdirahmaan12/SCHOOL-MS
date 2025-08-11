const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const querystring = require('querystring');

// Simple in-memory storage (replace with your MongoDB connection)
let schools = [];
let admins = [];
let students = [];
let results = [];

// Create a simple super admin
const superAdmin = {
    username: 'superadmin',
    password: 'SuperAdmin123!',
    role: 'super_admin'
};

admins.push(superAdmin);

// MIME types
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.wav': 'audio/wav',
    '.mp4': 'video/mp4',
    '.woff': 'application/font-woff',
    '.ttf': 'application/font-ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'application/font-otf',
    '.wasm': 'application/wasm'
};

// Helper function to read file
function readFile(filePath) {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, (err, data) => {
            if (err) reject(err);
            else resolve(data);
        });
    });
}

// Helper function to write file
function writeFile(filePath, data) {
    return new Promise((resolve, reject) => {
        fs.writeFile(filePath, data, (err) => {
            if (err) reject(err);
            else resolve();
        });
    });
}

// Helper function to check if file exists
function fileExists(filePath) {
    return fs.existsSync(filePath);
}

// Helper function to create directory if it doesn't exist
function ensureDirectoryExists(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Generate slug from name
function generateSlug(name) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// Calculate subscription expiry
function calculateExpiry(months) {
    const date = new Date();
    date.setMonth(date.getMonth() + parseInt(months));
    return date.toISOString();
}

// Hash password (simple implementation)
function hashPassword(password) {
    return Buffer.from(password).toString('base64');
}

// Verify password
function verifyPassword(password, hash) {
    return hashPassword(password) === hash;
}

// Parse JSON body
function parseJsonBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });
    });
}

// Parse form data
function parseFormData(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(querystring.parse(body));
            } catch (error) {
                reject(error);
            }
        });
    });
}

// API Routes
const apiRoutes = {
    // Auth routes
    '/api/auth/login': async (req, res) => {
        if (req.method !== 'POST') {
            res.writeHead(405);
            res.end('Method not allowed');
            return;
        }

        try {
            const body = await parseJsonBody(req);
            const { username, password } = body;

            const admin = admins.find(a => 
                (a.username === username || a.email === username) && 
                verifyPassword(password, a.password)
            );

            if (admin) {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    success: true,
                    user: {
                        username: admin.username,
                        role: admin.role,
                        schoolId: admin.schoolId
                    }
                }));
            } else {
                res.writeHead(401, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Invalid credentials' }));
            }
        } catch (error) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid request' }));
        }
    },

    // Super admin routes
    '/api/super-admin/schools': async (req, res) => {
        if (req.method === 'GET') {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(schools));
        } else if (req.method === 'POST') {
            try {
                const body = await parseJsonBody(req);
                
                const newSchool = {
                    id: generateId(),
                    name: body.name,
                    email: body.email,
                    logo: body.logo || '/uploads/logos/default.png',
                    managerName: body.managerName,
                    managerPhone: body.managerPhone,
                    location: body.location,
                    subscriptionMonths: body.subscriptionMonths,
                    subscriptionExpiry: calculateExpiry(body.subscriptionMonths),
                    adminUsername: body.adminUsername,
                    adminPassword: hashPassword(body.adminPassword),
                    slug: generateSlug(body.name),
                    isActive: true,
                    createdAt: new Date().toISOString()
                };

                schools.push(newSchool);

                // Create admin account for the school
                const schoolAdmin = {
                    username: body.adminUsername,
                    email: body.email,
                    password: hashPassword(body.adminPassword),
                    schoolId: newSchool.id,
                    role: 'admin',
                    isActive: true
                };

                admins.push(schoolAdmin);

                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(newSchool));
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Invalid request' }));
            }
        }
    },

    // School routes
    '/api/schools': async (req, res) => {
        if (req.method === 'GET') {
            const parsedUrl = url.parse(req.url, true);
            const slug = parsedUrl.query.slug;
            
            const school = schools.find(s => s.slug === slug);
            
            if (school) {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(school));
            } else {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'School not found' }));
            }
        }
    },

    // Students routes
    '/api/students': async (req, res) => {
        if (req.method === 'GET') {
            const parsedUrl = url.parse(req.url, true);
            const { studentId, schoolSlug } = parsedUrl.query;
            
            const school = schools.find(s => s.slug === schoolSlug);
            if (!school) {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'School not found' }));
                return;
            }

            const student = students.find(s => s.studentId === studentId && s.schoolId === school.id);
            if (student) {
                const studentResults = results.filter(r => r.studentId === studentId);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ student, results: studentResults }));
            } else {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Student not found' }));
            }
        }
    }
};

// Create HTTP server
const server = http.createServer(async (req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // Handle API routes
    if (pathname.startsWith('/api/')) {
        const handler = apiRoutes[pathname];
        if (handler) {
            try {
                await handler(req, res);
            } catch (error) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Internal server error' }));
            }
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'API endpoint not found' }));
        }
        return;
    }

    // Handle static files
    let filePath = path.join(__dirname, 'public', pathname === '/' ? 'index.html' : pathname);
    
    // Ensure the file path is within the public directory
    const publicDir = path.resolve(__dirname, 'public');
    if (!filePath.startsWith(publicDir)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    try {
        if (fileExists(filePath)) {
            const ext = path.extname(filePath);
            const contentType = mimeTypes[ext] || 'application/octet-stream';
            
            const data = await readFile(filePath);
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        } else {
            // Try with .html extension for routes
            if (!path.extname(filePath)) {
                filePath += '.html';
                if (fileExists(filePath)) {
                    const data = await readFile(filePath);
                    res.writeHead(200, { 'Content-Type': 'text/html' });
                    res.end(data);
                    return;
                }
            }
            
            res.writeHead(404);
            res.end('File not found');
        }
    } catch (error) {
        res.writeHead(500);
        res.end('Internal server error');
    }
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📚 Student Portal System - Standalone Version`);
    console.log(`🔑 Super Admin Login:`);
    console.log(`   Username: superadmin`);
    console.log(`   Password: SuperAdmin123!`);
    console.log(`\n📁 Public files served from: ${path.join(__dirname, 'public')}`);
    console.log(`🌐 Access the system at: http://localhost:${PORT}`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server...');
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});
