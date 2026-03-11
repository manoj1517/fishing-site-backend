const express = require('express');
const router = express.Router();
const { createOrder, getOrders, updateOrderStatus } = require('../controllers/orderController');

// @route   POST /api/orders
// @desc    Create a new order (Guest checkout)
// @access  Public
router.post('/', createOrder);

// @route   GET /api/orders
// @desc    Get all orders
// @access  Admin
router.get('/', getOrders);

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Admin
router.put('/:id/status', updateOrderStatus);

module.exports = router;
