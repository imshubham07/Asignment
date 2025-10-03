import { Task, Role } from '@prisma/client';
import { CreateTaskInput, UpdateTaskInput, TaskFilter } from '../validations/schemas';
export declare class TaskService {
    createTask(data: CreateTaskInput, userId: string): Promise<Task>;
    getTasks(userId: string, userRole: Role, filters: TaskFilter): Promise<{
        tasks: Task[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    getTaskById(taskId: string, userId: string, userRole: Role): Promise<Task & {
        user?: {
            id: string;
            name: string;
            email: string;
        };
    }>;
    updateTask(taskId: string, data: UpdateTaskInput, userId: string, userRole: Role): Promise<Task>;
    deleteTask(taskId: string, userId: string, userRole: Role): Promise<void>;
    getTaskStats(userId: string, userRole: Role): Promise<{
        total: number;
        pending: number;
        inProgress: number;
        completed: number;
        cancelled: number;
    }>;
}
//# sourceMappingURL=taskService.d.ts.map