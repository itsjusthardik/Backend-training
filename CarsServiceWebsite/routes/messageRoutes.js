const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');

// Message routes
router.post('/', messageController.createMessage);
router.get('/', messageController.getAllMessages);
router.get('/statistics/all', messageController.getMessageStatistics);
router.get('/status/:status', messageController.getMessagesByStatus);
router.get('/:id', messageController.getMessageById);
router.put('/:id/status', messageController.updateMessageStatus);
router.delete('/:id', messageController.deleteMessage);

module.exports = router;
