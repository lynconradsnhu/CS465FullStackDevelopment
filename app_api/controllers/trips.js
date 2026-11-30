const mongoose = require('mongoose');
const Trip = require('../models/travlr'); 
const Model = mongoose.model('trips');

// GET /trips - Retrieve all trips
// Regardless of outcomes, response must include HTML status code
// and JSON message to the requesting client
const tripsList = async (req, res) => {
    const q = await Model.find({}).exec();

    console.log(q);

    if (!q) {
        return res.status(404).json({ message: 'Trips not found' });
    }
    else {
        return res.status(200).json(q);
    }
};

// GET: /trips/:tripCode - lists a single trip
// Regardless of outcomes, response must include HTML status code
// and JSON message to the requesting client
const tripsFindByCode = async (req, res) => {
    const q = await Model.find({ code: req.params.tripCode }).exec();

    console.log(q);

    if (!q) {
        return res.status(404).json({ message: 'Trips not found' });
    }
    else {
        return res.status(200).json(q);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};