const mongoose = require('mongoose');

// Service Schema
const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Service name is required'],
        unique: true,
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Service description is required'],
        trim: true
    },
    price: {
        type: Number,
        required: [true, 'Service price is required'],
        min: [0, 'Price cannot be negative']
    },
    duration: {
        type: Number,
        required: [true, 'Service duration is required'],
        min: [15, 'Duration must be at least 15 minutes']
    },
    icon: {
        type: String,
        default: 'fas fa-tools'
    },
    category: {
        type: String,
        enum: ['Maintenance', 'Oil Change', 'Tire', 'Battery', 'Brake', 'AC', 'Other'],
        default: 'Other'
    },
    available: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

// Create and export Service model
const Service = mongoose.model('Service', serviceSchema);

module.exports = Service;

