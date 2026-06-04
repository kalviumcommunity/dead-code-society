const userService = require('../services/user.service');
const { NotFoundError } = require('../utils/errors.util');

/**
 * Express controller to handle retrieving a user's profile.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
const getProfile = async (req, res, next) => {
    try {
        const user = await userService.getUserProfile(req.user.id);
        if (!user) {
            throw new NotFoundError('User not found');
        }
        res.json(user);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProfile
};
