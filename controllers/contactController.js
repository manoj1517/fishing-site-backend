const Contact = require('../models/Contact');

// @desc    Submit a contact message
// @route   POST /api/contacts
// @access  Public
const submitMessage = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const newMessage = new Contact({
            name,
            email,
            subject,
            message
        });

        const savedMessage = await newMessage.save();
        res.status(201).json(savedMessage);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Get all contact messages
// @route   GET /api/contacts
// @access  Private/Admin
const getMessages = async (req, res) => {
    try {
        const messages = await Contact.find({}).sort({ createdAt: -1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Update message status
// @route   PUT /api/contacts/:id
// @access  Private/Admin
const updateMessageStatus = async (req, res) => {
    try {
        const message = await Contact.findById(req.params.id);
        if (message) {
            message.status = req.body.status || message.status;
            const updatedMessage = await message.save();
            res.json(updatedMessage);
        } else {
            res.status(404).json({ message: 'Message not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Delete a message
// @route   DELETE /api/contacts/:id
// @access  Private/Admin
const deleteMessage = async (req, res) => {
    try {
        const message = await Contact.findById(req.params.id);
        if (message) {
            await Contact.findByIdAndDelete(req.params.id);
            res.json({ message: 'Message removed' });
        } else {
            res.status(404).json({ message: 'Message not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = {
    submitMessage,
    getMessages,
    updateMessageStatus,
    deleteMessage
};
