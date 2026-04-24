const Restaurant = require('../models/Restaurant');
const Food = require('../models/Food');
const mongoose = require('mongoose');
const asyncHandler = require('../utils/asyncHandler');

// GET all restaurants
const getAllRestaurants = asyncHandler(async (req, res) => {
    const { sortBy, lateNight } = req.query;
    let query = {};
    if (lateNight === 'true') query.isLateNight = true;

    let restaurants = await Restaurant.find(query);

    if (sortBy === 'rating') {
        restaurants = restaurants.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'deliveryTime') {
        restaurants = restaurants.sort((a, b) =>
            parseInt(a.deliveryTime.split('-')[0]) - parseInt(b.deliveryTime.split('-')[0])
        );
    }

    const restaurantIds = restaurants.map((restaurant) => restaurant._id);
    const foodCounts = await Food.aggregate([
        { $match: { restaurant: { $in: restaurantIds } } },
        { $group: { _id: '$restaurant', count: { $sum: 1 } } }
    ]);

    const foodCountMap = new Map(
        foodCounts.map((entry) => [entry._id.toString(), entry.count])
    );

    const restaurantsWithCounts = restaurants.map((restaurant) => ({
        ...restaurant.toObject(),
        productCount: foodCountMap.get(restaurant._id.toString()) || 0
    }));

    res.json(restaurantsWithCounts);
});

// GET single restaurant
const getRestaurantById = asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(404).json({ message: 'Restaurant not found' });
    }

    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) {
        return res.status(404).json({ message: 'Restaurant not found' });
    }
    res.json(restaurant);
});

// POST add new restaurant
const createRestaurant = asyncHandler(async (req, res) => {
    const restaurant = new Restaurant(req.body);
    const newRestaurant = await restaurant.save();
    res.status(201).json(newRestaurant);
});

module.exports = { getAllRestaurants, getRestaurantById, createRestaurant };
