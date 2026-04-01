const mongoose = require('mongoose');

// Booking Schema
const bookingSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        match: [/^[6-9]\d{9}$/, 'Please provide a valid Indian phone number']
    },
    carModel: {
        type: String,
        required: [true, 'Car model is required'],
        trim: true
    },
    service: {
        type: String,
        required: [true, 'Service selection is required']
    },
    date: {
        type: Date,
        required: [true, 'Booking date is required'],
        validate: {
            validator: function(v) {
                return v >= new Date();
            },
            message: 'Booking date cannot be in the past'
        }
    },
    time: {
        type: String,
        required: [true, 'Time slot is required'],
        match: [/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format']
    },
    description: {
        type: String,
        default: '',
        trim: true
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled', 'completed'],
        default: 'pending'
    },
    notes: {
        type: String,
        default: ''
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    completedAt: {
        type: Date,
        default: null
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

// Create and export Booking model
const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;

