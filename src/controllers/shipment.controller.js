const shipmentService = require('../services/shipment.service');

const getShipments = async (req, res) => {
    try {
        const finalData = await shipmentService.getUserShipments(req.user.id);
        if (finalData.length === 0) {
            return res.json({ shipments: [] });
        }
        res.json({
            status: 'success',
            results: finalData.length,
            data: finalData
        });
    } catch (error) {
        console.log(error);
        res.json({ error: 'Fetch failed' });
    }
};

const getShipment = async (req, res) => {
    try {
        const shipment = await shipmentService.getShipmentById(req.params.id);
        if (!shipment) {
            return res.json({ error: 'Not found' });
        }
        if (shipment.userId.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.json({ error: 'No access to this shipment' });
        }
        res.json(shipment);
    } catch (error) {
        res.json({ error: 'Error on findById' });
    }
};

const createShipment = async (req, res) => {
    try {
        const saved = await shipmentService.createShipment(req.user.id, req.body);
        res.json(saved);
    } catch (error) {
        console.log('Error saving shipment');
        res.json({ error: error.message || error });
    }
};

const updateStatus = async (req, res) => {
    if (req.body.status === 'delivered') {
        if (req.user.role !== 'admin') {
            return res.json({ error: 'Admins only can deliver' });
        }
    }

    try {
        const doc = await shipmentService.updateShipmentStatus(req.params.id, req.body.status);
        res.json(doc);
    } catch (error) {
        res.json({ error: 'Update failed' });
    }
};

const deleteShipment = async (req, res) => {
    try {
        await shipmentService.deleteShipment(req.params.id);
        res.json({ message: 'Deleted ' + req.params.id });
    } catch (error) {
        res.json({ error: 'Delete error' });
    }
};

module.exports = {
    getShipments,
    getShipment,
    createShipment,
    updateStatus,
    deleteShipment
};
