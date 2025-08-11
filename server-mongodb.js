const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const querystring = require('querystring');

// MongoDB Configuration
const config = require('./config-mongodb');
const MONGODB_URI = config.MONGODB_URI;
const DB_NAME = config.DB_NAME;

// Try to load MongoDB driver (optional)
let MongoClient, client, db;
let useMongoDB = false;

try {
    MongoClient = require('mongodb').MongoClient;
    useMongoDB = true;
    console.log('✅ MongoDB driver found - will use MongoDB database');
} catch (error) {
    console.log('⚠️  MongoDB driver not found - using in-memory storage');
    console.log('   To use MongoDB, install: npm install mongodb');
}

// In-memory storage (fallback)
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

// Initialize data
async function initializeData() {
    if (useMongoDB) {
        try {
            client = new MongoClient(MONGODB_URI, {
                serverApi: {
                    version: '1',
                    strict: true,
                    deprecationErrors: true,
                }
            });
            
            await client.connect();
            db = client.db(DB_NAME);
            
            // Send a ping to confirm connection
            await db.command({ ping: 1 });
            console.log("✅ Successfully connected to MongoDB!");
            
            // Initialize collections if they don't exist
            const collections = await db.listCollections().toArray();
            const collectionNames = collections.map(col => col.name);
            
            if (!collectionNames.includes('schools')) {
                await db.createCollection('schools');
                console.log("✅ Created schools collection");
            }
            if (!collectionNames.includes('admins')) {
                await db.createCollection('admins');
                // Insert super admin
                await db.collection('admins').insertOne(superAdmin);
                console.log("✅ Created admins collection with super admin");
            }
            if (!collectionNames.includes('students')) {
                await db.createCollection('students');
                console.log("✅ Created students collection");
            }
            if (!collectionNames.includes('results')) {
                await db.createCollection('results');
                console.log("✅ Created results collection");
            }
            
        } catch (error) {
            console.error("❌ MongoDB connection failed:", error.message);
            console.log("🔄 Falling back to in-memory storage");
            useMongoDB = false;
            admins.push(superAdmin);
        }
    } else {
        admins.push(superAdmin);
        console.log("✅ Using in-memory storage");
    }
}

// Database operations
async function dbOperation(operation) {
    if (useMongoDB && db) {
        return await operation(db);
    } else {
        return await operation(null);
    }
}

// MIME types
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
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

// Parse multipart form data (for file uploads)
function parseMultipartFormData(req) {
    return new Promise((resolve, reject) => {
        let body = [];
        let boundary = '';
        
        req.on('data', chunk => {
            body.push(chunk);
        });
        
        req.on('end', () => {
            try {
                const buffer = Buffer.concat(body);
                const contentType = req.headers['content-type'] || '';
                
                if (!contentType.includes('multipart/form-data')) {
                    // Fallback to regular form data
                    const formData = querystring.parse(buffer.toString());
                    resolve({ fields: formData, files: {} });
                    return;
                }
                
                // Extract boundary
                const boundaryMatch = contentType.match(/boundary=(.+)$/);
                if (!boundaryMatch) {
                    reject(new Error('No boundary found'));
                    return;
                }
                
                boundary = '--' + boundaryMatch[1];
                const parts = buffer.toString().split(boundary);
                
                const fields = {};
                const files = {};
                
                for (let i = 1; i < parts.length - 1; i++) {
                    const part = parts[i];
                    const headerEnd = part.indexOf('\r\n\r\n');
                    const header = part.substring(0, headerEnd);
                    const content = part.substring(headerEnd + 4, part.length - 2);
                    
                    // Parse header
                    const nameMatch = header.match(/name="([^"]+)"/);
                    const filenameMatch = header.match(/filename="([^"]+)"/);
                    const contentTypeMatch = header.match(/Content-Type: ([^\r\n]+)/);
                    
                    if (nameMatch) {
                        const name = nameMatch[1];
                        
                        if (filenameMatch && contentTypeMatch) {
                            // This is a file
                            const filename = filenameMatch[1];
                            const fileContentType = contentTypeMatch[1];
                            
                            // Save file
                            const fileId = generateId();
                            const fileExt = path.extname(filename);
                            const newFilename = `${fileId}${fileExt}`;
                            const filePath = path.join(__dirname, 'public', 'uploads', 'logos', newFilename);
                            
                            ensureDirectoryExists(path.dirname(filePath));
                            fs.writeFileSync(filePath, content);
                            
                            files[name] = {
                                filename: newFilename,
                                originalName: filename,
                                path: `/uploads/logos/${newFilename}`,
                                contentType: fileContentType,
                                size: content.length
                            };
                        } else {
                            // This is a regular field
                            fields[name] = content;
                        }
                    }
                }
                
                resolve({ fields, files });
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
                const data = querystring.parse(body);
                resolve(data);
            } catch (error) {
                reject(error);
            }
        });
    });
}

// Send JSON response
function sendJsonResponse(res, data, statusCode = 200) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
}

// API Routes
async function handleApiRoutes(req, res, parsedUrl) {
    const pathname = parsedUrl.pathname;
    const method = req.method;

    try {
        // Authentication routes
        if (pathname === '/api/auth/login' && method === 'POST') {
            const data = await parseJsonBody(req);
            const { username, password } = data;

            const user = await dbOperation(async (db) => {
                if (db) {
                    return await db.collection('admins').findOne({ username });
                } else {
                    return admins.find(admin => admin.username === username);
                }
            });

            if (user && verifyPassword(password, user.password)) {
                sendJsonResponse(res, { 
                    success: true, 
                    user: { 
                        username: user.username, 
                        role: user.role,
                        schoolId: user.schoolId,
                        schoolName: user.schoolName
                    } 
                });
            } else {
                sendJsonResponse(res, { 
                    success: false, 
                    error: 'Invalid credentials' 
                }, 401);
            }
            return true;
        }

        // Super Admin routes
        if (pathname === '/api/super-admin/schools' && method === 'GET') {
            const schoolsList = await dbOperation(async (db) => {
                if (db) {
                    return await db.collection('schools').find({}).toArray();
                } else {
                    return schools;
                }
            });
            
            sendJsonResponse(res, { schools: schoolsList });
            return true;
        }

        if (pathname === '/api/super-admin/schools' && method === 'POST') {
            let data;
            let logoPath = '/uploads/logos/default-logo.png';
            
            // Check if this is multipart form data (file upload)
            const contentType = req.headers['content-type'] || '';
            if (contentType.includes('multipart/form-data')) {
                const multipartData = await parseMultipartFormData(req);
                data = multipartData.fields;
                
                // Handle logo upload
                if (multipartData.files.logo) {
                    logoPath = multipartData.files.logo.path;
                }
            } else {
                data = await parseJsonBody(req);
            }
            
            const newSchool = {
                id: generateId(),
                name: data.name,
                email: data.email,
                logo: logoPath,
                managerName: data.managerName,
                managerPhone: data.managerPhone,
                location: data.location,
                subscriptionMonths: parseInt(data.subscriptionMonths),
                subscriptionExpiry: calculateExpiry(data.subscriptionMonths),
                adminUsername: data.adminUsername,
                adminPassword: hashPassword(data.adminPassword),
                slug: generateSlug(data.name),
                isActive: true,
                createdAt: new Date().toISOString()
            };

            await dbOperation(async (db) => {
                if (db) {
                    await db.collection('schools').insertOne(newSchool);
                    // Create admin account for the school
                    const schoolAdmin = {
                        username: newSchool.adminUsername,
                        password: newSchool.adminPassword,
                        role: 'admin',
                        schoolId: newSchool.id,
                        schoolName: newSchool.name
                    };
                    await db.collection('admins').insertOne(schoolAdmin);
                } else {
                    schools.push(newSchool);
                    const schoolAdmin = {
                        username: newSchool.adminUsername,
                        password: newSchool.adminPassword,
                        role: 'admin',
                        schoolId: newSchool.id,
                        schoolName: newSchool.name
                    };
                    admins.push(schoolAdmin);
                }
            });

            sendJsonResponse(res, { 
                success: true, 
                school: newSchool,
                message: 'School created successfully' 
            });
            return true;
        }

        // School Admin routes
        if (pathname === '/api/school-admin/dashboard' && method === 'GET') {
            const { schoolId } = parsedUrl.query;
            
            const schoolData = await dbOperation(async (db) => {
                if (db) {
                    const school = await db.collection('schools').findOne({ id: schoolId });
                    const students = await db.collection('students').find({ schoolId }).toArray();
                    const results = await db.collection('results').find({ schoolId }).toArray();
                    return { school, students, results };
                } else {
                    const school = schools.find(s => s.id === schoolId);
                    const students = students.filter(s => s.schoolId === schoolId);
                    const results = results.filter(r => r.schoolId === schoolId);
                    return { school, students, results };
                }
            });
            
            sendJsonResponse(res, schoolData);
            return true;
        }

        // School routes
        if (pathname === '/api/schools' && method === 'GET') {
            const schoolsList = await dbOperation(async (db) => {
                if (db) {
                    return await db.collection('schools').find({}).toArray();
                } else {
                    return schools;
                }
            });
            
            sendJsonResponse(res, { schools: schoolsList });
            return true;
        }

        // Students routes
        if (pathname === '/api/students' && method === 'GET') {
            const studentsList = await dbOperation(async (db) => {
                if (db) {
                    return await db.collection('students').find({}).toArray();
                } else {
                    return students;
                }
            });
            
            sendJsonResponse(res, { students: studentsList });
            return true;
        }

        // Add student route
        if (pathname === '/api/students' && method === 'POST') {
            const data = await parseJsonBody(req);
            
            const newStudent = {
                id: generateId(),
                name: data.name,
                email: data.email,
                class: data.class,
                schoolId: data.schoolId,
                createdAt: new Date().toISOString()
            };

            await dbOperation(async (db) => {
                if (db) {
                    await db.collection('students').insertOne(newStudent);
                } else {
                    students.push(newStudent);
                }
            });

            sendJsonResponse(res, { 
                success: true, 
                student: newStudent,
                message: 'Student added successfully' 
            });
            return true;
        }

        // Results routes
        if (pathname === '/api/results' && method === 'GET') {
            const resultsList = await dbOperation(async (db) => {
                if (db) {
                    return await db.collection('results').find({}).toArray();
                } else {
                    return results;
                }
            });
            
            sendJsonResponse(res, { results: resultsList });
            return true;
        }

        // Add result route
        if (pathname === '/api/results' && method === 'POST') {
            const data = await parseJsonBody(req);
            
            const newResult = {
                id: generateId(),
                studentId: data.studentId,
                schoolId: data.schoolId,
                class: data.class,
                subject: data.subject,
                score: parseInt(data.score),
                grade: data.grade,
                examDate: data.examDate,
                createdAt: new Date().toISOString()
            };

            await dbOperation(async (db) => {
                if (db) {
                    await db.collection('results').insertOne(newResult);
                } else {
                    results.push(newResult);
                }
            });

            sendJsonResponse(res, { 
                success: true, 
                result: newResult,
                message: 'Result added successfully' 
            });
            return true;
        }

        return false;
    } catch (error) {
        console.error('API Error:', error);
        sendJsonResponse(res, { 
            success: false, 
            error: 'Internal server error' 
        }, 500);
        return true;
    }
}

// Handle static files
async function handleStaticFiles(req, res, parsedUrl) {
    const pathname = parsedUrl.pathname;
    
    // Default to index.html for root
    if (pathname === '/') {
        pathname = '/index-standalone.html';
    }
    
    // Map routes to files
    const routeMap = {
        '/login': '/login-standalone.html',
        '/super-admin': '/super-admin-standalone.html',
        '/school-admin': '/school-admin-standalone.html',
        '/school-portal': '/school-portal-standalone.html'
    };
    
    if (routeMap[pathname]) {
        pathname = routeMap[pathname];
    }

    const filePath = path.join(__dirname, 'public', pathname);
    
    try {
        if (fileExists(filePath)) {
            const ext = path.extname(filePath);
            const contentType = mimeTypes[ext] || 'application/octet-stream';
            
            const data = await readFile(filePath);
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
            return true;
        }
    } catch (error) {
        console.error('File read error:', error);
    }
    
    return false;
}

// Create HTTP server
const server = http.createServer(async (req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    try {
        // Handle API routes
        if (pathname.startsWith('/api/')) {
            const handled = await handleApiRoutes(req, res, parsedUrl);
            if (handled) return;
        }

        // Handle static files
        const handled = await handleStaticFiles(req, res, parsedUrl);
        if (handled) return;

        // 404 Not Found
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Page Not Found</h1>');

    } catch (error) {
        console.error('Server error:', error);
        res.writeHead(500, { 'Content-Type': 'text/html' });
        res.end('<h1>500 - Internal Server Error</h1>');
    }
});

// Start server
const PORT = process.env.PORT || config.PORT || 3000;

async function startServer() {
    await initializeData();
    
    server.listen(PORT, () => {
        console.log(`🚀 Student Portal System running on http://localhost:${PORT}`);
        console.log(`📊 Database: ${useMongoDB ? 'MongoDB Atlas' : 'In-Memory Storage'}`);
        console.log(`🔑 Super Admin: superadmin / SuperAdmin123!`);
        console.log(`📱 Access: http://localhost:${PORT}/login`);
    });
}

// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n🛑 Shutting down server...');
    if (client) {
        await client.close();
        console.log('✅ MongoDB connection closed');
    }
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});

startServer().catch(console.error);
