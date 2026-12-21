const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Method to authenticate our JWT
function authenticateJWT(req, res, next) {
    const authHeader = req.headers.authorization;

    if (authHeader == null) {
        return res.sendStatus(401);
    }

    let headers = authHeader.split(' ');
    if (headers.length < 1) {
        return res.sendStatus(501);
    }

    const token = authHeader.split(' ')[1];

    if (token == null) {
        return res.sendStatus(401);
    }

    const verified = jwt.verify(token, process.end.JWT_SECRET, (err, verified) => {
        if (err) {
            return res.sendStatus(401).json("Token Validation Error!");
        }
        req.auth = verified;
    });
    next();
}

router.route("/register").post(authController.register);
router.route("/login").post(authController.login);

router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(authenticateJWT, tripsController.tripsAddTrip);

router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT, tripsController.tripsUpdateTrip);

router
    .route('/login')
    .post(authController.login);

module.exports = router;