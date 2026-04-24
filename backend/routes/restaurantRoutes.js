const express = require('express');
const router = express.Router();
const {
    getAllRestaurants,
    getRestaurantById,
    createRestaurant
} = require('../controllers/restaurantController');

// GET all restaurants
router.get('/', getAllRestaurants);

// GET single restaurant
router.get('/:id', getRestaurantById);

// POST add new restaurant (admin)
router.post('/', createRestaurant);

module.exports = router;
