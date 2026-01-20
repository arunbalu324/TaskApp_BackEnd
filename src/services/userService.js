const userModel = require('../models/userModel');
const logger = require('../logger/logger');

/**
 * Service layer for user operations
 * Contains business logic for user-related operations
 */

/**
 * Fetch all users
 * @returns {Promise<Array>} Array of user objects
 */
async function fetchAllUsers() {
  try {
    logger.info('Fetching all users from service');
    const users = await userModel.getAllUsers();
    return users;
  } catch (error) {
    logger.error('Error in fetchAllUsers service:', error);
    throw error;
  }
}

module.exports = {
  fetchAllUsers
};
