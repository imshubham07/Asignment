import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../types';
export declare class TaskController {
    createTask(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void>;
    getTasks(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void>;
    getTaskById(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void>;
    updateTask(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void>;
    deleteTask(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void>;
    getTaskStats(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=taskController.d.ts.map