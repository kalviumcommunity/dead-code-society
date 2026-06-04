var User = require('../models/User');
var jwt = require('jsonwebtoken');
var md5 = require('md5');

var JWT_SECRET = process.env.JWT_SECRET || 'secret123';

var registerUser = function(userData) {
    // SMELL: [CRITICAL] Mass assignment via spread operator allows NoSQL injection and overriding of unintended fields like role.
    var data = { ...userData };
    // SMELL: [CRITICAL] MD5 is not a password hashing algorithm. Use bcrypt with 12 rounds.
    data.password = md5(data.password);
    var newUser = new User(data);
    return newUser.save();
};

var loginUser = function(email, password) {
    // SMELL: [CRITICAL] NoSQL injection vulnerability since req.body.email is not validated. An attacker can pass an object like {$gt: ""}.
    return User.findOne({ email: email })
        .then(function(user) {
            if (!user) {
                return { error: 'No user found with that email' };
            }
            if (user.password === md5(password)) {
                // SMELL: [HIGH] Hardcoded fallback JWT secret is insecure. If the env variable is missing, it silently falls back to a guessable string.
                var token = jwt.sign(
                    { id: user._id, role: user.role }, 
                    JWT_SECRET, 
                    { expiresIn: '12h' }
                );
                return {
                    msg: 'Login OK',
                    token: token,
                    data: {
                        name: user.name,
                        email: user.email,
                        role: user.role
                    }
                };
            } else {
                return { error: 'Password does not match' };
            }
        });
};

module.exports = {
    registerUser: registerUser,
    loginUser: loginUser
};
