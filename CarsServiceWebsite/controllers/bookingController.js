const Booking = require('../models/Booking');

// Get all bookings
exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find();
        res.status(200).json({
            success: true,
            message: 'Bookings retrieved successfully',
            count: bookings.length,
            data: bookings
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving bookings',
            error: err.message
        });
    }
};

// Get booking by ID
exports.getBookingById = async (req, res) => {
    try {
        const { id } = req.params;
        const booking = await Booking.findById(id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Booking retrieved successfully',
            data: booking
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving booking',
            error: err.message
        });
    }
};

// Get bookings by email
exports.getBookingsByEmail = async (req, res) => {
    try {
        const { email } = req.params;
        const bookings = await Booking.find({ email: email.toLowerCase() });

        if (bookings.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No bookings found for this email'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Bookings retrieved successfully',
            count: bookings.length,
            data: bookings
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving bookings',
            error: err.message
        });
    }
};

// Create new booking
exports.createBooking = async (req, res) => {
    try {
        const { name, email, phone, carModel, service, date, time, description } = req.body;

        const booking = new Booking({
            name,
            email,
            phone,
            carModel,
            service,
            date,
            time,
            description
        });

        const savedBooking = await booking.save();

        res.status(201).json({
            success: true,
            message: 'Booking created successfully. We will contact you shortly.',
            data: savedBooking
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            message: 'Error creating booking',
            error: err.message
        });
    }
};

// Update booking
exports.updateBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const booking = await Booking.findById(id);
        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        const updatedBooking = await Booking.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            message: 'Booking updated successfully',
            data: updatedBooking
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            message: 'Error updating booking',
            error: err.message
        });
    }
};

// Delete booking
exports.deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;

        const booking = await Booking.findByIdAndDelete(id);
        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Booking deleted successfully',
            data: booking
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error deleting booking',
            error: err.message
        });
    }
};

// Cancel booking
exports.cancelBooking = async (req, res) => {
    try {
        const { id } = req.params;

        const booking = await Booking.findById(id);
        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        if (booking.status === 'cancelled') {
            return res.status(400).json({
                success: false,
                message: 'Booking is already cancelled'
            });
        }

        const cancelledBooking = await Booking.findByIdAndUpdate(id, 
            { status: 'cancelled' }, 
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Booking cancelled successfully',
            data: cancelledBooking
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error cancelling booking',
            error: err.message
        });
    }
};

// Confirm booking
exports.confirmBooking = async (req, res) => {
    try {
        const { id } = req.params;

        const booking = await Booking.findById(id);
        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        const confirmedBooking = await Booking.findByIdAndUpdate(id, 
            { status: 'confirmed' }, 
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Booking confirmed successfully',
            data: confirmedBooking
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error confirming booking',
            error: err.message
        });
    }
};

// Complete booking
exports.completeBooking = async (req, res) => {
    try {
        const { id } = req.params;

        const booking = await Booking.findById(id);
        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        const completedBooking = await Booking.findByIdAndUpdate(id, 
            { status: 'completed', completedAt: new Date() }, 
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Booking marked as completed',
            data: completedBooking
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error completing booking',
            error: err.message
        });
    }
};

// Get bookings by status
exports.getBookingsByStatus = async (req, res) => {
    try {
        const { status } = req.params;
        const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: `Invalid status. Valid statuses are: ${validStatuses.join(', ')}`
            });
        }

        const bookings = await Booking.find({ status });

        res.status(200).json({
            success: true,
            message: `Bookings with status '${status}' retrieved successfully`,
            count: bookings.length,
            data: bookings
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving bookings',
            error: err.message
        });
    }
};

// Get bookings by date
exports.getBookingsByDate = async (req, res) => {
    try {
        const { date } = req.params;
        const startDate = new Date(date);
        const endDate = new Date(date);
        endDate.setDate(endDate.getDate() + 1);

        const bookings = await Booking.find({
            date: { $gte: startDate, $lt: endDate }
        });

        res.status(200).json({
            success: true,
            message: 'Bookings retrieved successfully',
            count: bookings.length,
            data: bookings
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving bookings',
            error: err.message
        });
    }
};

// Get booking statistics
exports.getBookingStatistics = async (req, res) => {
    try {
        const bookings = await Booking.find();
        
        const stats = {
            total: bookings.length,
            pending: bookings.filter(b => b.status === 'pending').length,
            confirmed: bookings.filter(b => b.status === 'confirmed').length,
            cancelled: bookings.filter(b => b.status === 'cancelled').length,
            completed: bookings.filter(b => b.status === 'completed').length
        };

        res.status(200).json({
            success: true,
            message: 'Booking statistics retrieved successfully',
            data: stats
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving statistics',
            error: err.message
        });
    }
};
