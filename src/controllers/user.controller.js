const userService = require('../services/user.service');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

const getProfile = async (req, res) => {
    // SMELL: [HIGH] Authentication logic is duplicated across every protected route. Extract this into a reusable middleware.
    const token = req.headers['authorization'];
    if (!token) return res.json({ error: 'Unauthorized: missing token' });
    
    jwt.verify(token, JWT_SECRET, async (err, decoded) => {
        if (err) return res.json({ error: 'Unauthorized: invalid token' });
        req.userId = decoded.id;
        req.userRole = decoded.role;

        try {
            const user = await userService.getUserProfile(req.userId);
            res.json(user);
        } catch (error) {
            // SMELL: [HIGH] Missing .catch() block on Promise. Unhandled promise rejections can crash the Node.js process.
            res.json({ error: 'Failed to fetch user' });
        }
    });
};

module.exports = {
    getProfile
};
