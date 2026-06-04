var Shipment = require('../models/Shipment');
var User = require('../models/User');

var getUserShipments = function(userId) {
    return Shipment.find({ userId: userId })
        .then(function(shipments) {
            return new Promise(function(resolve, reject) {
                var finalData = [];
                var itemsProcessed = 0;

                if (shipments.length === 0) {
                    return resolve([]);
                }

                for (var i = 0; i < shipments.length; i++) {
                    (function(idx) {
                        var ship = shipments[idx].toObject();
                        // SMELL: [HIGH] N+1 query problem. Querying the database inside a loop degrades performance. Use Mongoose .populate() or aggregation instead.
                        User.findById(ship.userId)
                            .then(function(u) {
                                ship.user_details = u;
                                finalData.push(ship);
                                itemsProcessed++;

                                if (itemsProcessed === shipments.length) {
                                    resolve(finalData);
                                }
                            });
                    })(i);
                }
            });
        });
};

var getShipmentById = function(id) {
    return Shipment.findById(id);
};

var createShipment = function(userId, data) {
    var trackId = 'SHIP-' + Date.now() + '-' + Math.floor(Math.random() * 100);
    // SMELL: [CRITICAL] Mass assignment via spread operator on req.body allows clients to overwrite fields like status or userId.
    var newShipment = new Shipment({
        ...data,
        trackingId: trackId,
        userId: userId,
        status: 'pending'
    });
    return newShipment.save();
};

var updateShipmentStatus = function(id, status) {
    return Shipment.findByIdAndUpdate(id, { status: status }, { new: true });
};

var deleteShipment = function(id) {
    // SMELL: [CRITICAL] Missing authorization check. Any authenticated user can delete any shipment regardless of who owns it.
    return Shipment.findByIdAndDelete(id);
};

module.exports = {
    getUserShipments: getUserShipments,
    getShipmentById: getShipmentById,
    createShipment: createShipment,
    updateShipmentStatus: updateShipmentStatus,
    deleteShipment: deleteShipment
};
