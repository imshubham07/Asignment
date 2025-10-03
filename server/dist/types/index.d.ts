import { Request } from 'express';
import { User, Role } from '@prisma/client';
export interface AuthenticatedRequest extends Request {
    user?: {
        id: string;
        email: string;
        role: Role;
    };
}
export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
    errors?: Record<string, string[]>;
}
export interface PaginatedResponse<T = any> extends ApiResponse<T> {
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
export interface JwtPayload {
    id: string;
    email: string;
    role: Role;
}
export interface LoginResponse {
    user: Omit<User, 'password'>;
    token: string;
}
export interface TaskWithUser {
    id: string;
    title: string;
    description: string | null;
    status: string;
    priority: number;
    dueDate: Date | null;
    createdAt: Date;
    updatedAt: Date;
    user: {
        id: string;
        name: string;
        email: string;
    };
}
export declare class AppError extends Error {
    statusCode: number;
    isOperational: boolean;
    constructor(message: string, statusCode: number);
}
//# sourceMappingURL=index.d.ts.map