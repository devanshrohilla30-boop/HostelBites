const mongoose = require('mongoose');
const config = require('./index');

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(config.mongoUri);
        console.log(`✅ MongoDB Connected Successfully | DB Host: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error("❌ MongoDB Connection Error:", error.message);
        // Do NOT exit process — preserve old behavior where server stays up even if DB is down
    }
};

module.exports = connectDB;

