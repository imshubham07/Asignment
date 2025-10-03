"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskController = void 0;
const taskService_1 = require("../services/taskService");
const response_1 = require("../utils/response");
const taskService = new taskService_1.TaskService();
class TaskController {
    async createTask(req, res, next) {
        try {
            if (!req.user) {
                throw new Error('User not authenticated');
            }
            const data = req.body;
            const task = await taskService.createTask(data, req.user.id);
            (0, response_1.sendSuccessResponse)(res, 'Task created successfully', { task }, 201);
        }
        catch (error) {
            next(error);
        }
    }
    async getTasks(req, res, next) {
        try {
            if (!req.user) {
                throw new Error('User not authenticated');
            }
            const filters = req.query;
            const result = await taskService.getTasks(req.user.id, req.user.role, filters);
            (0, response_1.sendPaginatedResponse)(res, 200, true, 'Tasks retrieved successfully', result.tasks, result.pagination);
        }
        catch (error) {
            next(error);
        }
    }
    async getTaskById(req, res, next) {
        try {
            if (!req.user) {
                throw new Error('User not authenticated');
            }
            const { id } = req.params;
            const task = await taskService.getTaskById(id, req.user.id, req.user.role);
            (0, response_1.sendSuccessResponse)(res, 'Task retrieved successfully', { task });
        }
        catch (error) {
            next(error);
        }
    }
    async updateTask(req, res, next) {
        try {
            if (!req.user) {
                throw new Error('User not authenticated');
            }
            const { id } = req.params;
            const data = req.body;
            const task = await taskService.updateTask(id, data, req.user.id, req.user.role);
            (0, response_1.sendSuccessResponse)(res, 'Task updated successfully', { task });
        }
        catch (error) {
            next(error);
        }
    }
    async deleteTask(req, res, next) {
        try {
            if (!req.user) {
                throw new Error('User not authenticated');
            }
            const { id } = req.params;
            await taskService.deleteTask(id, req.user.id, req.user.role);
            (0, response_1.sendSuccessResponse)(res, 'Task deleted successfully');
        }
        catch (error) {
            next(error);
        }
    }
    async getTaskStats(req, res, next) {
        try {
            if (!req.user) {
                throw new Error('User not authenticated');
            }
            const stats = await taskService.getTaskStats(req.user.id, req.user.role);
            (0, response_1.sendSuccessResponse)(res, 'Task statistics retrieved successfully', { stats });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.TaskController = TaskController;
//# sourceMappingURL=taskController.js.map