const fs = require('fs');
const path = require('path');

console.log('🔧 MongoDB Setup for Student Portal System');
console.log('==========================================\n');

// Check if config file exists
const configPath = path.join(__dirname, 'config-mongodb.js');
if (!fs.existsSync(configPath)) {
    console.log('❌ config-mongodb.js not found!');
    console.log('Please create the configuration file first.');
    process.exit(1);
}

// Read and check config
try {
    const config = require('./config-mongodb');
    
    if (config.MONGODB_URI.includes('<db_password>')) {
        console.log('⚠️  IMPORTANT: You need to update your MongoDB password!');
        console.log('');
        console.log('📝 Please edit config-mongodb.js and replace <db_password> with your actual password');
        console.log('');
        console.log('Example:');
        console.log('MONGODB_URI: "mongodb+srv://engapdirahmaan152:YourActualPassword123@cluster0.jhzbvza.mongodb.net/..."');
        console.log('');
        console.log('After updating the password, run this script again to test the connection.');
        process.exit(1);
    }
    
    console.log('✅ Configuration file found and password is set');
    console.log(`📊 Database: ${config.DB_NAME}`);
    console.log(`🌐 Port: ${config.PORT}`);
    console.log('');
    
    // Test MongoDB connection
    console.log('🔍 Testing MongoDB connection...');
    
    try {
        const { MongoClient } = require('mongodb');
        
        const client = new MongoClient(config.MONGODB_URI, {
            serverApi: {
                version: '1',
                strict: true,
                deprecationErrors: true,
            }
        });
        
        client.connect().then(() => {
            console.log('✅ MongoDB connection successful!');
            console.log('');
            console.log('🚀 You can now run the server with:');
            console.log('   node server-mongodb.js');
            console.log('');
            console.log('📱 Access the system at: http://localhost:3000');
            console.log('🔑 Login with: superadmin / SuperAdmin123!');
            
            client.close();
        }).catch((error) => {
            console.log('❌ MongoDB connection failed:');
            console.log(`   Error: ${error.message}`);
            console.log('');
            console.log('🔧 Troubleshooting:');
            console.log('   1. Check your internet connection');
            console.log('   2. Verify your MongoDB Atlas password');
            console.log('   3. Make sure your IP is whitelisted in MongoDB Atlas');
            console.log('   4. Check if the cluster is running');
        });
        
    } catch (error) {
        console.log('❌ MongoDB driver not found!');
        console.log('');
        console.log('📦 To use MongoDB, install the driver:');
        console.log('   npm install mongodb');
        console.log('');
        console.log('🔄 Or run without MongoDB (in-memory storage):');
        console.log('   node server-standalone.js');
    }
    
} catch (error) {
    console.log('❌ Error reading configuration:', error.message);
}
