const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { UnauthorizedError, NotFoundError } = require('../utils/errors.util');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

/**
 * Registers a new user.
 * @param {Object} userData - Data for the new user
 * @returns {Promise<Object>} The created user
 */
const registerUser = async (userData) => {
    const data = { ...userData };
    data.password = await bcrypt.hash(data.password, 12);
    const newUser = new User(data);
    return await newUser.save();
};

/**
 * Authenticates a user and returns a signed JWT.
 * @param {string} email - User's email address
 * @param {string} password - Plaintext password to verify
 * @returns {Promise<{msg: string, token: string, data: Object}>} Authenticated user and JWT
 * @throws {NotFoundError} If no user exists with the given email
 * @throws {UnauthorizedError} If the password does not match
 */
const loginUser = async (email, password) => {
    const user = await User.findOne({ email: email });
    if (!user) {
        throw new NotFoundError('No user found with that email');
    }
    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
        throw new UnauthorizedError('Invalid credentials');
    }

    const token = jwt.sign(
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
};

module.exports = {
    registerUser,
    loginUser
};
