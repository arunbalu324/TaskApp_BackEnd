const userService = require('../services/userService');
const logger = require('../logger/logger');

/**
 * Controller for handling user-related HTTP requests
 */

/**
 * GET /users - Fetch all users
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function getUsers(req, res) {
  try {
    logger.info('GET /users request received');
    const users = await userService.fetchAllUsers();
    
    res.status(200).json({
      users: users,
      total: users.length
    });
  } catch (error) {
    logger.error('Error in getUsers controller:', error);
    
    // Handle specific database errors
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({
        error: 'Service Unavailable',
        message: 'Database connection failed. Please check your database configuration.'
      });
    }
    
    if (error.code === 'ER_BAD_DB_ERROR') {
      return res.status(500).json({
        error: 'Database Error',
        message: 'Database does not exist. Please check your database configuration.'
      });
    }
    
    // Generic error response
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'An error occurred while fetching users'
    });
  }
}

module.exports = {
  getUsers
};
