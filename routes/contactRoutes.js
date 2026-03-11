const express = require('express');
const router = express.Router();
const {
    submitMessage,
    getMessages,
    updateMessageStatus,
    deleteMessage
} = require('../controllers/contactController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public route to submit a message
router.post('/', submitMessage);

// Admin routes
router.get('/', protect, admin, getMessages);
router.put('/:id', protect, admin, updateMessageStatus);
router.delete('/:id', protect, admin, deleteMessage);

module.exports = router;
