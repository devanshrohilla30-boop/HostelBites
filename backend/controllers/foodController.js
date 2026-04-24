const Food = require('../models/Food');
const asyncHandler = require('../utils/asyncHandler');

// GET all food items or by restaurant
const getAllFoods = asyncHandler(async (req, res) => {
    const { restaurantId } = req.query;
    let query = {};
    if (restaurantId) query.restaurant = restaurantId;

    const foods = await Food.find(query).populate('restaurant', 'name');
    res.json(foods);
});

// GET single food item
const getFoodById = asyncHandler(async (req, res) => {
    const food = await Food.findById(req.params.id).populate('restaurant');
    if (!food) {
        return res.status(404).json({ message: 'Food not found' });
    }
    res.json(food);
});

// POST add new food item
const createFood = asyncHandler(async (req, res) => {
    const food = new Food(req.body);
    const newFood = await food.save();
    res.status(201).json(newFood);
});

module.exports = { getAllFoods, getFoodById, createFood };

