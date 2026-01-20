const db = require('../config/db');
const logger = require('../logger/logger');

/**
 * Fetch all users from the database
 * @returns {Promise<Array>} Array of user objects
 */
async function getAllUsers() {
  try {
    // Using parameterized query to prevent SQL injection
    const [rows] = await db.execute(
      'SELECT * FROM users ORDER BY id ASC'
    );
    return rows;
  } catch (error) {
    logger.error('Error in getAllUsers model:', error);
    throw error;
  }
}

module.exports = {
  getAllUsers
};
