"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const database_1 = require("../config/database");
const types_1 = require("../types");
class TaskService {
    async createTask(data, userId) {
        const task = await database_1.prisma.task.create({
            data: {
                title: data.title,
                description: data.description,
                priority: data.priority,
                dueDate: data.dueDate ? new Date(data.dueDate) : null,
                userId,
            },
        });
        return task;
    }
    async getTasks(userId, userRole, filters) {
        const { page, limit, sortBy, sortOrder, status, priority } = filters;
        const skip = (page - 1) * limit;
        // Build where clause based on user role
        const where = {};
        // Regular users can only see their own tasks, admins can see all
        if (userRole !== 'ADMIN') {
            where.userId = userId;
        }
        if (status) {
            where.status = status;
        }
        if (priority !== undefined) {
            where.priority = priority;
        }
        // Get total count
        const total = await database_1.prisma.task.count({ where });
        // Get tasks with pagination
        const tasks = await database_1.prisma.task.findMany({
            where,
            skip,
            take: limit,
            orderBy: {
                [sortBy]: sortOrder,
            },
            ...(userRole === 'ADMIN' && {
                include: {
                    user: {
                        select: { id: true, name: true, email: true },
                    },
                },
            }),
        });
        return {
            tasks,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async getTaskById(taskId, userId, userRole) {
        const where = { id: taskId };
        // Regular users can only access their own tasks
        if (userRole !== 'ADMIN') {
            where.userId = userId;
        }
        const task = await database_1.prisma.task.findFirst({
            where,
            ...(userRole === 'ADMIN' && {
                include: {
                    user: {
                        select: { id: true, name: true, email: true },
                    },
                },
            }),
        });
        if (!task) {
            throw new types_1.AppError('Task not found', 404);
        }
        return task;
    }
    async updateTask(taskId, data, userId, userRole) {
        const where = { id: taskId };
        // Regular users can only update their own tasks
        if (userRole !== 'ADMIN') {
            where.userId = userId;
        }
        // Check if task exists and user has permission
        const existingTask = await database_1.prisma.task.findFirst({ where });
        if (!existingTask) {
            throw new types_1.AppError('Task not found', 404);
        }
        const updatedTask = await database_1.prisma.task.update({
            where: { id: taskId },
            data: {
                ...(data.title && { title: data.title }),
                ...(data.description !== undefined && { description: data.description }),
                ...(data.status && { status: data.status }),
                ...(data.priority && { priority: data.priority }),
                ...(data.dueDate && { dueDate: new Date(data.dueDate) }),
            },
        });
        return updatedTask;
    }
    async deleteTask(taskId, userId, userRole) {
        const where = { id: taskId };
        // Regular users can only delete their own tasks
        if (userRole !== 'ADMIN') {
            where.userId = userId;
        }
        // Check if task exists and user has permission
        const existingTask = await database_1.prisma.task.findFirst({ where });
        if (!existingTask) {
            throw new types_1.AppError('Task not found', 404);
        }
        await database_1.prisma.task.delete({
            where: { id: taskId },
        });
    }
    async getTaskStats(userId, userRole) {
        const where = {};
        // Regular users can only see their own task stats
        if (userRole !== 'ADMIN') {
            where.userId = userId;
        }
        const [total, pending, inProgress, completed, cancelled] = await Promise.all([
            database_1.prisma.task.count({ where }),
            database_1.prisma.task.count({ where: { ...where, status: 'PENDING' } }),
            database_1.prisma.task.count({ where: { ...where, status: 'IN_PROGRESS' } }),
            database_1.prisma.task.count({ where: { ...where, status: 'COMPLETED' } }),
            database_1.prisma.task.count({ where: { ...where, status: 'CANCELLED' } }),
        ]);
        return {
            total,
            pending,
            inProgress,
            completed,
            cancelled,
        };
    }
}
exports.TaskService = TaskService;
//# sourceMappingURL=taskService.js.map