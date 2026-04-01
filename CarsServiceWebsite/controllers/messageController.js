const Message = require('../models/Message');

// Create a new message
exports.createMessage = async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        // Validate required fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields (name, email, subject, message)'
            });
        }

        // Create message document
        const newMessage = new Message({
            name,
            email,
            phone,
            subject,
            message,
            status: 'New'
        });

        // Save to database
        const savedMessage = await newMessage.save();

        res.status(201).json({
            success: true,
            message: 'Message received successfully',
            data: {
                messageId: savedMessage._id,
                name: savedMessage.name,
                email: savedMessage.email,
                createdAt: savedMessage.createdAt
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error saving message',
            error: err.message
        });
    }
};

// Get all messages
exports.getAllMessages = async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        
        res.status(200).json({
            success: true,
            message: 'Messages retrieved successfully',
            count: messages.length,
            data: messages
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving messages',
            error: err.message
        });
    }
};

// Get message by ID
exports.getMessageById = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await Message.findById(id);

        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        // Update status to Read
        message.status = 'Read';
        await message.save();

        res.status(200).json({
            success: true,
            message: 'Message retrieved successfully',
            data: message
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving message',
            error: err.message
        });
    }
};

// Get messages by status
exports.getMessagesByStatus = async (req, res) => {
    try {
        const { status } = req.params;
        const validStatuses = ['New', 'Read', 'Replied'];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status. Valid statuses are: New, Read, Replied'
            });
        }

        const messages = await Message.find({ status }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: `Messages with status "${status}" retrieved successfully`,
            count: messages.length,
            data: messages
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving messages',
            error: err.message
        });
    }
};

// Update message status
exports.updateMessageStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStatuses = ['New', 'Read', 'Replied'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status. Valid statuses are: New, Read, Replied'
            });
        }

        const message = await Message.findByIdAndUpdate(
            id,
            { status },
            { new: true, runValidators: true }
        );

        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Message status updated successfully',
            data: message
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error updating message status',
            error: err.message
        });
    }
};

// Delete message
exports.deleteMessage = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await Message.findByIdAndDelete(id);

        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Message deleted successfully',
            data: message
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error deleting message',
            error: err.message
        });
    }
};

// Get message statistics
exports.getMessageStatistics = async (req, res) => {
    try {
        const total = await Message.countDocuments();
        const newMessages = await Message.countDocuments({ status: 'New' });
        const readMessages = await Message.countDocuments({ status: 'Read' });
        const repliedMessages = await Message.countDocuments({ status: 'Replied' });

        res.status(200).json({
            success: true,
            message: 'Message statistics retrieved successfully',
            data: {
                total,
                newMessages,
                readMessages,
                repliedMessages
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error retrieving message statistics',
            error: err.message
        });
    }
};
