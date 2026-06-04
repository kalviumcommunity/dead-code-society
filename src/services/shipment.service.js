const Shipment = require('../models/Shipment');
const User = require('../models/User');

const getUserShipments = async (userId) => {
    const shipments = await Shipment.find({ userId: userId }).populate('userId');
    
    if (shipments.length === 0) {
        return [];
    }

    return shipments.map(ship => {
        const doc = ship.toObject();
        doc.user_details = doc.userId;
        doc.userId = doc.userId._id;
        return doc;
    });
};

const getShipmentById = async (id) => {
    return await Shipment.findById(id);
};

const createShipment = async (userId, data) => {
    const trackId = 'SHIP-' + Date.now() + '-' + Math.floor(Math.random() * 100);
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
    return await Shipment.findByIdAndDelete(id);
};

module.exports = {
    getUserShipments,
    getShipmentById,
    createShipment,
    updateShipmentStatus,
    deleteShipment
};
