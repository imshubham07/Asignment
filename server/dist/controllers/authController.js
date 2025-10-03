"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const authService_1 = require("../services/authService");
const response_1 = require("../utils/response");
const authService = new authService_1.AuthService();
class AuthController {
    async register(req, res, next) {
        try {
            const data = req.body;
            const result = await authService.register(data);
            (0, response_1.sendSuccessResponse)(res, 'User registered successfully', result, 201);
        }
        catch (error) {
            next(error);
        }
    }
    async login(req, res, next) {
        try {
            const data = req.body;
            const result = await authService.login(data);
            (0, response_1.sendSuccessResponse)(res, 'Login successful', result);
        }
        catch (error) {
            next(error);
        }
    }
    async getProfile(req, res, next) {
        try {
            if (!req.user) {
                throw new Error('User not authenticated');
            }
            const user = await authService.getProfile(req.user.id);
            (0, response_1.sendSuccessResponse)(res, 'Profile retrieved successfully', { user });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=authController.js.map