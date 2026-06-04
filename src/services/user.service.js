const User = require('../models/User');

/**
 * Retrieves a user's profile by their ID.
 * @param {string} userId - ID of the user
 * @returns {Promise<Object|null>} The user's profile
 */
const getUserProfile = async (userId) => {
    return await User.findById(userId);
};

module.exports = {
    getUserProfile
};
