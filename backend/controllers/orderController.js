const Order = require('../models/Order');
const asyncHandler = require('../utils/asyncHandler');

// GET all orders for a user
const getUserOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({ user: req.user.id })
        .populate('items.food')
        .populate('restaurant', 'name')
        .sort({ createdAt: -1 });

    res.json(orders);
});

// GET single order
const getOrderById = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id)
        .populate('items.food')
        .populate('restaurant');

    if (!order) {
        return res.status(404).json({ message: 'Order not found' });
    }

    if (order.user.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
    }

    res.json(order);
});

// POST create new order
const createOrder = asyncHandler(async (req, res) => {
    const { items, deliveryInstructions, restaurant } = req.body;

    let totalAmount = 0;
    for (let item of items) {
        totalAmount += item.price * item.quantity;
    }

    const order = new Order({
        user: req.user.id,
        items,
        totalAmount,
        deliveryInstructions,
        restaurant,
        estimatedDeliveryTime: new Date(Date.now() + 30 * 60 * 1000) // 30 mins from now
    });

    const newOrder = await order.save();
    res.status(201).json(newOrder);
});

// PUT update order status
const updateOrderStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
    );

    if (!order) {
        return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
});

module.exports = { getUserOrders, getOrderById, createOrder, updateOrderStatus };

