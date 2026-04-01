const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const { connectDB } = require('./config/db');
const Service = require('./models/Service');

// Initialize Express
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Import routes
const serviceRoutes = require('./routes/serviceRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const messageRoutes = require('./routes/messageRoutes');

// API Routes
app.use('/api/services', serviceRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/messages', messageRoutes);

// Initialize default services
const initializeServices = async () => {
    try {
        const existingServices = await Service.countDocuments();
        if (existingServices === 0) {
            const defaultServices = [
                {
                    name: 'Regular Maintenance',
                    description: 'Keep your vehicle running smoothly with our comprehensive maintenance services.',
                    price: 2999,
                    duration: 120,
                    icon: 'fas fa-tools',
                    category: 'Maintenance'
                },
                {
                    name: 'Oil Change',
                    description: 'Professional oil change service using premium quality oils.',
                    price: 1999,
                    duration: 30,
                    icon: 'fas fa-oil-can',
                    category: 'Oil Change'
                },
                {
                    name: 'Tire Service',
                    description: 'Complete tire solutions including alignment, rotation, and replacement.',
                    price: 3499,
                    duration: 90,
                    icon: 'fas fa-heading',
                    category: 'Tire'
                },
                {
                    name: 'Battery Service',
                    description: 'Battery testing, maintenance, and replacement services.',
                    price: 1499,
                    duration: 45,
                    icon: 'fas fa-car-battery',
                    category: 'Battery'
                },
                {
                    name: 'Brake Service',
                    description: 'Professional brake inspection and repair.',
                    price: 2499,
                    duration: 60,
                    icon: 'fas fa-brake-fluid',
                    category: 'Brake'
                },
                {
                    name: 'AC & Cooling Service',
                    description: 'Air conditioning and cooling system services.',
                    price: 2999,
                    duration: 75,
                    icon: 'fas fa-water',
                    category: 'AC'
                }
            ];

            await Service.insertMany(defaultServices);
            console.log('✅ Default services created successfully');
        }
    } catch (err) {
        console.error('❌ Error initializing services:', err.message);
    }
};

// Initialize services after DB connection
setTimeout(initializeServices, 2000);

// Static file serving
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal Server Error',
        error: process.env.NODE_ENV === 'development' ? err.message : {}
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log('');
    console.log('╔════════════════════════════════════════╗');
    console.log('║    AutoCare - Professional Car Service ║');
    console.log('╚════════════════════════════════════════╝');
    console.log(`\n🚗  Server running on http://localhost:${PORT}`);
    console.log(`🌐  Frontend: http://localhost:${PORT}`);
    console.log(`📡  API: http://localhost:${PORT}/api`);
    console.log(`📊  Database: MongoDB (Connected)\n`);
});

module.exports = app;

