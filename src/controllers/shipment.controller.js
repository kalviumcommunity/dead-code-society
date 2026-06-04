const shipmentService = require('../services/shipment.service');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

const getShipments = async (req, res) => {
    const token = req.headers['authorization'];
    if (!token) return res.json({ error: 'Unauthorized: missing token' });
    
    jwt.verify(token, JWT_SECRET, async (err, decoded) => {
        if (err) return res.json({ error: 'Unauthorized: invalid token' });
        req.userId = decoded.id;
        req.userRole = decoded.role;

        try {
            const finalData = await shipmentService.getUserShipments(req.userId);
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
    });
};

const getShipment = async (req, res) => {
    const token = req.headers['authorization'];
    if (!token) return res.json({ error: 'Unauthorized: missing token' });
    
    jwt.verify(token, JWT_SECRET, async (err, decoded) => {
        if (err) return res.json({ error: 'Unauthorized: invalid token' });
        req.userId = decoded.id;
        req.userRole = decoded.role;

        try {
            const shipment = await shipmentService.getShipmentById(req.params.id);
            if (!shipment) {
                return res.json({ error: 'Not found' });
            }
            if (shipment.userId.toString() !== req.userId && req.userRole !== 'admin') {
                return res.json({ error: 'No access to this shipment' });
            }
            res.json(shipment);
        } catch (error) {
            res.json({ error: 'Error on findById' });
        }
    });
};

const createShipment = async (req, res) => {
    const token = req.headers['authorization'];
    if (!token) return res.json({ error: 'Unauthorized: missing token' });
    
    jwt.verify(token, JWT_SECRET, async (err, decoded) => {
        if (err) return res.json({ error: 'Unauthorized: invalid token' });
        req.userId = decoded.id;
        req.userRole = decoded.role;

        try {
            const saved = await shipmentService.createShipment(req.userId, req.body);
            res.json(saved);
        } catch (error) {
            console.log('Error saving shipment');
            res.json({ error: error.message || error });
        }
    });
};

const updateStatus = async (req, res) => {
    const token = req.headers['authorization'];
    if (!token) return res.json({ error: 'Unauthorized: missing token' });
    
    jwt.verify(token, JWT_SECRET, async (err, decoded) => {
        if (err) return res.json({ error: 'Unauthorized: invalid token' });
        req.userId = decoded.id;
        req.userRole = decoded.role;

        if (req.body.status === 'delivered') {
            if (req.userRole !== 'admin') {
                return res.json({ error: 'Admins only can deliver' });
            }
        }

        try {
            const doc = await shipmentService.updateShipmentStatus(req.params.id, req.body.status);
            res.json(doc);
        } catch (error) {
            res.json({ error: 'Update failed' });
        }
    });
};

const deleteShipment = async (req, res) => {
    const token = req.headers['authorization'];
    if (!token) return res.json({ error: 'Unauthorized: missing token' });
    
    jwt.verify(token, JWT_SECRET, async (err, decoded) => {
        if (err) return res.json({ error: 'Unauthorized: invalid token' });
        req.userId = decoded.id;
        req.userRole = decoded.role;

        try {
            await shipmentService.deleteShipment(req.params.id);
            res.json({ message: 'Deleted ' + req.params.id });
        } catch (error) {
            res.json({ error: 'Delete error' });
        }
    });
};

module.exports = {
    getShipments,
    getShipment,
    createShipment,
    updateStatus,
    deleteShipment
};
