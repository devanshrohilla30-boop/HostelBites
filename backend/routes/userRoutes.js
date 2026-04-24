const router = require('express').Router();
const { registerUser, loginUser } = require('../controllers/userController');

// Register a new user
router.post('/register', registerUser);

// Login user
router.post('/login', loginUser);

module.exports = router;
