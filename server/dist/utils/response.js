"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendErrorResponse = exports.sendSuccessResponse = exports.sendPaginatedResponse = exports.sendResponse = void 0;
const sendResponse = (res, statusCode, success, message, data, error, errors) => {
    const response = {
        success,
        message,
        ...(data !== undefined && { data }),
        ...(error && { error }),
        ...(errors && { errors }),
    };
    res.status(statusCode).json(response);
};
exports.sendResponse = sendResponse;
const sendPaginatedResponse = (res, statusCode, success, message, data, pagination) => {
    const response = {
        success,
        message,
        data,
        pagination,
    };
    res.status(statusCode).json(response);
};
exports.sendPaginatedResponse = sendPaginatedResponse;
const sendSuccessResponse = (res, message, data, statusCode = 200) => {
    (0, exports.sendResponse)(res, statusCode, true, message, data);
};
exports.sendSuccessResponse = sendSuccessResponse;
const sendErrorResponse = (res, message, statusCode = 400, error, errors) => {
    (0, exports.sendResponse)(res, statusCode, false, message, undefined, error, errors);
};
exports.sendErrorResponse = sendErrorResponse;
//# sourceMappingURL=response.js.map