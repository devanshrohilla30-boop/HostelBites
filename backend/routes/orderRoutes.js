const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
    getUserOrders,
    getOrderById,
    createOrder,
    updateOrderStatus
} = require('../controllers/orderController');

// GET all orders for a user
router.get('/', auth, getUserOrders);

// GET single order
router.get('/:id', auth, getOrderById);

// POST create new order
router.post('/', auth, createOrder);

// PUT update order status (for restaurant/admin)
router.put('/:id/status', updateOrderStatus);

module.exports = router;
