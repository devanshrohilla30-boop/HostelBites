const express = require('express');
const router = express.Router();
const {
    getAllFoods,
    getFoodById,
    createFood
} = require('../controllers/foodController');

// GET all food items or by restaurant
router.get('/', getAllFoods);

// GET single food item
router.get('/:id', getFoodById);

// POST add new food item (admin only, but for now public)
router.post('/', createFood);

module.exports = router;
