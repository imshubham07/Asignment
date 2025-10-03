"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFound = exports.errorHandler = void 0;
const types_1 = require("../types");
const response_1 = require("../utils/response");
const config_1 = require("../config/config");
const errorHandler = (err, req, res, next) => {
    // If response was already sent, delegate to default Express error handler
    if (res.headersSent) {
        return next(err);
    }
    let error = { ...err };
    error.message = err.message;
    // Log error
    console.error(err);
    // Mongoose bad ObjectId
    if (err.name === 'CastError') {
        const message = 'Resource not found';
        error = new types_1.AppError(message, 404);
    }
    // Mongoose duplicate key
    if (err.name === 'MongoServerError' && err.code === 11000) {
        const message = 'Duplicate field value entered';
        error = new types_1.AppError(message, 400);
    }
    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const message = 'Invalid input data';
        error = new types_1.AppError(message, 400);
    }
    // Prisma errors
    if (err.name === 'PrismaClientKnownRequestError') {
        const prismaError = err;
        if (prismaError.code === 'P2002') {
            const message = 'Duplicate field value entered';
            error = new types_1.AppError(message, 400);
        }
        else if (prismaError.code === 'P2025') {
            const message = 'Resource not found';
            error = new types_1.AppError(message, 404);
        }
    }
    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        const message = 'Invalid token';
        error = new types_1.AppError(message, 401);
    }
    if (err.name === 'TokenExpiredError') {
        const message = 'Token expired';
        error = new types_1.AppError(message, 401);
    }
    // Send error response
    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal Server Error';
    const errorDetails = config_1.config.nodeEnv === 'development' ? {
        stack: err.stack,
        name: err.name,
    } : undefined;
    (0, response_1.sendErrorResponse)(res, message, statusCode, config_1.config.nodeEnv === 'development' ? JSON.stringify(errorDetails) : undefined);
};
exports.errorHandler = errorHandler;
// 404 handler
const notFound = (req, res, next) => {
    const error = new types_1.AppError(`Not found - ${req.originalUrl}`, 404);
    next(error);
};
exports.notFound = notFound;
//# sourceMappingURL=errorHandler.js.map