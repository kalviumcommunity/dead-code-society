const shipmentService = require('../services/shipment.service');
const { NotFoundError, UnauthorizedError } = require('../utils/errors.util');

/**
 * Express controller to handle retrieving all user shipments.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
const getShipments = async (req, res, next) => {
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
        next(error);
    }
};

/**
 * Express controller to handle retrieving a single shipment by ID.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
const getShipment = async (req, res, next) => {
    try {
        const shipment = await shipmentService.getShipmentById(req.params.id);
        if (!shipment) {
            throw new NotFoundError('Not found');
        }
        if (shipment.userId.toString() !== req.user.id && req.user.role !== 'admin') {
            throw new UnauthorizedError('No access to this shipment');
        }
        res.json(shipment);
    } catch (error) {
        next(error);
    }
};

/**
 * Express controller to handle creating a new shipment.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
const createShipment = async (req, res, next) => {
    try {
        const saved = await shipmentService.createShipment(req.user.id, req.body);
        res.status(201).json(saved);
    } catch (error) {
        next(error);
    }
};

/**
 * Express controller to handle updating a shipment's status.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
const updateStatus = async (req, res, next) => {
    try {
        if (req.body.status === 'delivered' && req.user.role !== 'admin') {
            throw new UnauthorizedError('Admins only can deliver');
        }
        const doc = await shipmentService.updateShipmentStatus(req.params.id, req.body.status);
        res.json(doc);
    } catch (error) {
        next(error);
    }
};

/**
 * Express controller to handle deleting a shipment.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
const deleteShipment = async (req, res, next) => {
    try {
        await shipmentService.deleteShipment(req.params.id);
        res.json({ message: 'Deleted ' + req.params.id });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getShipments,
    getShipment,
    createShipment,
    updateStatus,
    deleteShipment
};
