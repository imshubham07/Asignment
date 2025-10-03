import { z } from 'zod';

// Auth schemas
export const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

// Task schemas
export const createTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title is too long'),
  description: z.string().optional(),
  priority: z.number().int().min(1).max(5).default(1),
  dueDate: z.string().optional().transform((val) => {
    if (!val) return undefined;
    // Handle both date (YYYY-MM-DD) and datetime formats
    const date = new Date(val);
    return isNaN(date.getTime()) ? undefined : date.toISOString();
  }),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title is too long').optional(),
  description: z.string().optional(),
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
  priority: z.number().int().min(1).max(5).optional(),
  dueDate: z.string().optional().transform((val) => {
    if (!val) return undefined;
    // Handle both date (YYYY-MM-DD) and datetime formats
    const date = new Date(val);
    return isNaN(date.getTime()) ? undefined : date.toISOString();
  }),
});

export const taskParamsSchema = z.object({
  id: z.string().cuid('Invalid task ID'),
});

// Query schemas
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z.string().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export const taskFilterSchema = paginationSchema.extend({
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
  priority: z.coerce.number().int().min(1).max(5).optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type TaskParams = z.infer<typeof taskParamsSchema>;
export type TaskFilter = z.infer<typeof taskFilterSchema>;
