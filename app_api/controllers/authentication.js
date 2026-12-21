const mongoose = require('mongoose');

require('../models/user')


const User = mongoose.model('User');
const passport = require('passport');

const login = (req, res) => {
    // Validate message to ensure that email and password are present
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({ message: 'All fields required' });
    }

    // Delegate authentication to passport module
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return res.status(500).json({ message: 'Error during authentication' });
        }

        if (user) {
            const token = user.generateJwt();
            return res.status(200).json({ token: token });
        } else {
            return res.status(401).json({ message: 'Authentication failed' });
        }
    });
};

const register = async (req, res) => {
    // Validate message to insure that all parameters are present
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res.status(400).json({ message: 'All fields required' });
    }

    const user = new User({ 
        name: req.body.name, // Set the name from the request body
        email: req.body.email, // Set the email from the request body
        password: '' // Placeholder for password, will be set below
    });

    user.User.setPassword(req.body.password); // Set the password using the method defined in the User model
    const q = await user.save(); // Save the user to the database

    if (!q) {
        return res.status(500).json({ message: 'Error saving user' });
    }
    else {
        // Return new user token
        const token = user.generateJwt(); // Generate a JWT for the new user
        return res.status(200).json({ token: token });
    }
}; 

module.exports = {
    login,
    register
}