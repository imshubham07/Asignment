"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskFilterSchema = exports.paginationSchema = exports.taskParamsSchema = exports.updateTaskSchema = exports.createTaskSchema = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
// Auth schemas
exports.registerSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email format'),
    password: zod_1.z.string().min(8, 'Password must be at least 8 characters'),
    name: zod_1.z.string().min(2, 'Name must be at least 2 characters'),
});
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email format'),
    password: zod_1.z.string().min(1, 'Password is required'),
});
// Task schemas
exports.createTaskSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Title is required').max(255, 'Title is too long'),
    description: zod_1.z.string().optional(),
    priority: zod_1.z.number().int().min(1).max(5).default(1),
    dueDate: zod_1.z.string().datetime().optional().or(zod_1.z.date().optional()),
});
exports.updateTaskSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Title is required').max(255, 'Title is too long').optional(),
    description: zod_1.z.string().optional(),
    status: zod_1.z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
    priority: zod_1.z.number().int().min(1).max(5).optional(),
    dueDate: zod_1.z.string().datetime().optional().or(zod_1.z.date().optional()),
});
exports.taskParamsSchema = zod_1.z.object({
    id: zod_1.z.string().cuid('Invalid task ID'),
});
// Query schemas
exports.paginationSchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).default(1),
    limit: zod_1.z.coerce.number().int().min(1).max(100).default(10),
    sortBy: zod_1.z.string().default('createdAt'),
    sortOrder: zod_1.z.enum(['asc', 'desc']).default('desc'),
});
exports.taskFilterSchema = exports.paginationSchema.extend({
    status: zod_1.z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
    priority: zod_1.z.coerce.number().int().min(1).max(5).optional(),
});
//# sourceMappingURL=schemas.js.map