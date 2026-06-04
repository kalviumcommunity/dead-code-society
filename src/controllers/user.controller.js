const userService = require('../services/user.service');

const getProfile = async (req, res) => {
    try {
        const user = await userService.getUserProfile(req.user.id);
        res.json(user);
    } catch (error) {
        res.json({ error: 'Failed to fetch user' });
    }
};

module.exports = {
    getProfile
};
