const Shipment = require('../models/Shipment');
const User = require('../models/User');

/**
 * Retrieves all shipments for a specific user.
 * @param {string} userId - ID of the user
 * @returns {Promise<Array<Object>>} Array of user shipments
 */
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

/**
 * Retrieves a shipment by its ID.
 * @param {string} id - ID of the shipment
 * @returns {Promise<Object|null>} The shipment or null if not found
 */
const getShipmentById = async (id) => {
    return await Shipment.findById(id);
};

/**
 * Creates a new shipment for a user.
 * @param {string} userId - ID of the user creating the shipment
 * @param {Object} data - Shipment details
 * @returns {Promise<Object>} The newly created shipment
 */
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

/**
 * Updates the status of an existing shipment.
 * @param {string} id - ID of the shipment
 * @param {string} status - New status to apply
 * @returns {Promise<Object>} The updated shipment
 */
const updateShipmentStatus = async (id, status) => {
    return await Shipment.findByIdAndUpdate(id, { status: status }, { new: true });
};

/**
 * Deletes a shipment by its ID.
 * @param {string} id - ID of the shipment to delete
 * @returns {Promise<Object>} The deleted shipment
 */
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
