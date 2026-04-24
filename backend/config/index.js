const dotenv = require('dotenv');

dotenv.config();

const config = {
    port: process.env.PORT || 5000,
    mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hostelbites',
    jwtSecret: process.env.JWT_SECRET || 'secret',
    jwtExpiry: process.env.JWT_EXPIRY || '1d',
    corsOrigins: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
    nodeEnv: process.env.NODE_ENV || 'development',
};

module.exports = config;
