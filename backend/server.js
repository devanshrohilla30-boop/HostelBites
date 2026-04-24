const express = require('express');
const connectDB = require('./config/db');
const config = require('./config');

const app = express();

// 1. CONNECT DATABASE
connectDB();

// 2. MIDDLEWARE
app.use(require('cors')({
    origin: config.corsOrigins,
    credentials: true
}));
app.use(express.json());

// 3. STATUS ROUTE
app.get('/', (req, res) => {
    res.status(200).send("✅ Backend is officially connected!");
});

// 4. ROUTES
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/restaurants', require('./routes/restaurantRoutes'));
app.use('/api/foods', require('./routes/foodRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

// 5. 404 FALLBACK
app.use((req, res, next) => {
    res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

// 6. CENTRALIZED ERROR HANDLER
// Preserves old response format: { message: err.message }
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        message: err.message || 'Internal Server Error'
    });
});

// 7. START SERVER
const PORT = config.port;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
});
    console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
});
