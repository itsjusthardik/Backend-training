// Database Configuration
require('dotenv').config();
const mongoose = require('mongoose');

const config = {
    // MongoDB Connection
    mongodb: {
        uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/autocare',
        options: {
            useNewUrlParser: true,
            useUnifiedTopology: true
        }
    },
    
    // Database type
    type: process.env.DB_TYPE || 'mongodb',
    
    // Connection settings
    connection: {
        retryAttempts: 5,
        retryDelay: 1000
    }
};

// MongoDB Connection Function
const connectDB = async () => {
    try {
        await mongoose.connect(config.mongodb.uri, config.mongodb.options);
        console.log('✅ MongoDB Connected Successfully');
        return mongoose.connection;
    } catch (err) {
        console.error('❌ MongoDB Connection Error:', err.message);
        // Retry connection
        setTimeout(() => {
            console.log('⏳ Retrying MongoDB connection...');
            connectDB();
        }, config.connection.retryDelay);
    }
};

module.exports = { config, connectDB };

