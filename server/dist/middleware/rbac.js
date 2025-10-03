"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireUser = exports.requireAdmin = exports.requireRole = void 0;
const response_1 = require("../utils/response");
const requireRole = (roles) => {
    return (req, res, next) => {
        if (!req.user) {
            (0, response_1.sendErrorResponse)(res, 'Authentication required', 401);
            return;
        }
        if (!roles.includes(req.user.role)) {
            (0, response_1.sendErrorResponse)(res, 'Insufficient permissions to access this resource', 403, 'Access denied');
            return;
        }
        next();
    };
};
exports.requireRole = requireRole;
exports.requireAdmin = (0, exports.requireRole)(['ADMIN']);
exports.requireUser = (0, exports.requireRole)(['USER', 'ADMIN']);
//# sourceMappingURL=rbac.js.map