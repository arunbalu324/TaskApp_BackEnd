const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

/**
 * User routes
 * Base path: /api/users
 */

// GET /api/users - Fetch all users
router.get('/users', userController.getUsers);

module.exports = router;
