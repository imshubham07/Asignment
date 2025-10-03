import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../types';
import { TaskService } from '../services/taskService';
import { sendSuccessResponse, sendPaginatedResponse } from '../utils/response';
import { CreateTaskInput, UpdateTaskInput, TaskFilter, TaskParams } from '../validations/schemas';

const taskService = new TaskService();

export class TaskController {
  async createTask(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        throw new Error('User not authenticated');
      }

      const data: CreateTaskInput = req.body;
      const task = await taskService.createTask(data, req.user.id);
      
      sendSuccessResponse(
        res,
        'Task created successfully',
        { task },
        201
      );
    } catch (error) {
      next(error);
    }
  }

  async getTasks(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        throw new Error('User not authenticated');
      }

      // Parse query parameters with defaults
      const filters = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
        sortBy: (req.query.sortBy as string) || 'createdAt',
        sortOrder: (req.query.sortOrder as 'asc' | 'desc') || 'desc',
        status: req.query.status as any,
        priority: req.query.priority ? parseInt(req.query.priority as string) : undefined,
      };

      const result = await taskService.getTasks(req.user.id, req.user.role, filters);
      
      sendPaginatedResponse(
        res,
        200,
        true,
        'Tasks retrieved successfully',
        result.tasks,
        result.pagination
      );
    } catch (error) {
      next(error);
    }
  }

  async getTaskById(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        throw new Error('User not authenticated');
      }

      const { id }: TaskParams = req.params as any;
      const task = await taskService.getTaskById(id, req.user.id, req.user.role);
      
      sendSuccessResponse(
        res,
        'Task retrieved successfully',
        { task }
      );
    } catch (error) {
      next(error);
    }
  }

  async updateTask(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        throw new Error('User not authenticated');
      }

      const { id }: TaskParams = req.params as any;
      const data: UpdateTaskInput = req.body;
      const task = await taskService.updateTask(id, data, req.user.id, req.user.role);
      
      sendSuccessResponse(
        res,
        'Task updated successfully',
        { task }
      );
    } catch (error) {
      next(error);
    }
  }

  async deleteTask(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        throw new Error('User not authenticated');
      }

      const { id }: TaskParams = req.params as any;
      await taskService.deleteTask(id, req.user.id, req.user.role);
      
      sendSuccessResponse(
        res,
        'Task deleted successfully'
      );
    } catch (error) {
      next(error);
    }
  }

  async getTaskStats(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        throw new Error('User not authenticated');
      }

      const stats = await taskService.getTaskStats(req.user.id, req.user.role);
      
      sendSuccessResponse(
        res,
        'Task statistics retrieved successfully',
        { stats }
      );
    } catch (error) {
      next(error);
    }
  }
}
