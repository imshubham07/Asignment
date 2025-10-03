"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jwt_1 = require("../utils/jwt");
const response_1 = require("../utils/response");
const database_1 = require("../config/database");
const authenticate = async (req, res, next) => {
    try {
        const token = (0, jwt_1.extractTokenFromHeader)(req.headers.authorization);
        const payload = (0, jwt_1.verifyToken)(token);
        // Verify user still exists in database
        const user = await database_1.prisma.user.findUnique({
            where: { id: payload.id },
            select: { id: true, email: true, role: true },
        });
        if (!user) {
            (0, response_1.sendErrorResponse)(res, 'User not found', 401, 'Authentication failed');
            return;
        }
        req.user = user;
        next();
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Authentication failed';
        (0, response_1.sendErrorResponse)(res, message, 401, 'Invalid or expired token');
    }
};
exports.authenticate = authenticate;
//# sourceMappingURL=auth.js.map