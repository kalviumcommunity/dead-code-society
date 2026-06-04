const Shipment = require('../models/Shipment');
const User = require('../models/User');

const getUserShipments = async (userId) => {
    const shipments = await Shipment.find({ userId: userId });
    
    if (shipments.length === 0) {
        return [];
    }

    const finalData = [];
    for (let i = 0; i < shipments.length; i++) {
        const ship = shipments[i].toObject();
        // SMELL: [HIGH] N+1 query problem. Querying the database inside a loop degrades performance. Use Mongoose .populate() or aggregation instead.
        const u = await User.findById(ship.userId);
        ship.user_details = u;
        finalData.push(ship);
    }
    return finalData;
};

const getShipmentById = async (id) => {
    return await Shipment.findById(id);
};

const createShipment = async (userId, data) => {
    const trackId = 'SHIP-' + Date.now() + '-' + Math.floor(Math.random() * 100);
    // SMELL: [CRITICAL] Mass assignment via spread operator on req.body allows clients to overwrite fields like status or userId.
    const newShipment = new Shipment({
        ...data,
        trackingId: trackId,
        userId: userId,
        status: 'pending'
    });
    return await newShipment.save();
};

const updateShipmentStatus = async (id, status) => {
    return await Shipment.findByIdAndUpdate(id, { status: status }, { new: true });
};

const deleteShipment = async (id) => {
    // SMELL: [CRITICAL] Missing authorization check. Any authenticated user can delete any shipment regardless of who owns it.
    return await Shipment.findByIdAndDelete(id);
};

module.exports = {
    getUserShipments,
    getShipmentById,
    createShipment,
    updateShipmentStatus,
    deleteShipment
};
