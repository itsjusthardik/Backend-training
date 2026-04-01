const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

// Booking routes
router.get('/', bookingController.getAllBookings);
router.get('/statistics/all', bookingController.getBookingStatistics);
router.get('/status/:status', bookingController.getBookingsByStatus);
router.get('/date/:date', bookingController.getBookingsByDate);
router.get('/email/:email', bookingController.getBookingsByEmail);
router.get('/:id', bookingController.getBookingById);
router.post('/', bookingController.createBooking);
router.put('/:id', bookingController.updateBooking);
router.put('/:id/confirm', bookingController.confirmBooking);
router.put('/:id/cancel', bookingController.cancelBooking);
router.put('/:id/complete', bookingController.completeBooking);
router.delete('/:id', bookingController.deleteBooking);

module.exports = router;
