var userService = require('../services/user.service');
var jwt = require('jsonwebtoken');

var JWT_SECRET = process.env.JWT_SECRET || 'secret123';

var getProfile = function(req, res) {
    // SMELL: [HIGH] Authentication logic is duplicated across every protected route. Extract this into a reusable middleware.
    var token = req.headers['authorization'];
    if (!token) return res.json({ error: 'Unauthorized: missing token' });
    
    jwt.verify(token, JWT_SECRET, function(err, decoded) {
        if (err) return res.json({ error: 'Unauthorized: invalid token' });
        req.userId = decoded.id;
        req.userRole = decoded.role;

        userService.getUserProfile(req.userId)
            .then(function(user) {
                res.json(user);
            });
            // SMELL: [HIGH] Missing .catch() block on Promise. Unhandled promise rejections can crash the Node.js process.
    });
};

module.exports = {
    getProfile: getProfile
};
