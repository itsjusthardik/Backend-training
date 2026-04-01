const Service = require('../models/Service');

// Get all services
exports.getAllServices = async (req, res) => {
    try {
        const services = await Service.find();
        res.status(200).json({
            success: true,
            message: 'Services retrieved successfully',
            count: services.length,
            data: services
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving services',
            error: err.message
        });
    }
};

// Get service by ID
exports.getServiceById = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service.findById(id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Service retrieved successfully',
            data: service
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving service',
            error: err.message
        });
    }
};

// Create new service
exports.createService = async (req, res) => {
    try {
        const { name, description, price, duration, icon, category } = req.body;

        const service = new Service({
            name,
            description,
            price,
            duration,
            icon,
            category
        });

        const savedService = await service.save();

        res.status(201).json({
            success: true,
            message: 'Service created successfully',
            data: savedService
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            message: 'Error creating service',
            error: err.message
        });
    }
};

// Update service
exports.updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const service = await Service.findById(id);
        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        const updatedService = await Service.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            message: 'Service updated successfully',
            data: updatedService
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            message: 'Error updating service',
            error: err.message
        });
    }
};

// Delete service
exports.deleteService = async (req, res) => {
    try {
        const { id } = req.params;

        const service = await Service.findByIdAndDelete(id);
        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Service deleted successfully',
            data: service
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error deleting service',
            error: err.message
        });
    }
};

// Get services by price range
exports.getServicesByPriceRange = async (req, res) => {
    try {
        const { minPrice, maxPrice } = req.query;
        const filter = {};

        if (minPrice) filter.price = { $gte: parseFloat(minPrice) };
        if (maxPrice) filter.price = { ...filter.price, $lte: parseFloat(maxPrice) };

        const services = await Service.find(filter);

        res.status(200).json({
            success: true,
            message: 'Services retrieved successfully',
            count: services.length,
            data: services
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving services',
            error: err.message
        });
    }
};

// Get services by duration
exports.getServicesByDuration = async (req, res) => {
    try {
        const { duration } = req.query;

        const services = await Service.find({
            duration: { $lte: parseFloat(duration) }
        });

        res.status(200).json({
            success: true,
            message: 'Services retrieved successfully',
            count: services.length,
            data: services
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving services',
            error: err.message
        });
    }
};

// Get available services
exports.getAvailableServices = async (req, res) => {
    try {
        const services = await Service.find({ available: true });

        res.status(200).json({
            success: true,
            message: 'Available services retrieved successfully',
            count: services.length,
            data: services
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving services',
            error: err.message
        });
    }
};

