import { Task, TaskStatus, Role } from '@prisma/client';
import { prisma } from '../config/database';
import { AppError } from '../types';
import { CreateTaskInput, UpdateTaskInput, TaskFilter } from '../validations/schemas';

export class TaskService {
  async createTask(
    data: CreateTaskInput,
    userId: string
  ): Promise<Task> {
    const task = await prisma.task.create({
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

  async getTasks(
    userId: string,
    userRole: Role,
    filters: TaskFilter
  ): Promise<{
    tasks: Task[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    const { page, limit, sortBy, sortOrder, status, priority } = filters;
    const skip = (page - 1) * limit;

    // Build where clause based on user role
    const where: any = {};
    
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
    const total = await prisma.task.count({ where });

    // Get tasks with pagination
    const tasks = await prisma.task.findMany({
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

  async getTaskById(
    taskId: string,
    userId: string,
    userRole: Role
  ): Promise<Task & { user?: { id: string; name: string; email: string } }> {
    const where: any = { id: taskId };
    
    // Regular users can only access their own tasks
    if (userRole !== 'ADMIN') {
      where.userId = userId;
    }

    const task = await prisma.task.findFirst({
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
      throw new AppError('Task not found', 404);
    }

    return task;
  }

  async updateTask(
    taskId: string,
    data: UpdateTaskInput,
    userId: string,
    userRole: Role
  ): Promise<Task> {
    const where: any = { id: taskId };
    
    // Regular users can only update their own tasks
    if (userRole !== 'ADMIN') {
      where.userId = userId;
    }

    // Check if task exists and user has permission
    const existingTask = await prisma.task.findFirst({ where });
    if (!existingTask) {
      throw new AppError('Task not found', 404);
    }

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.status && { status: data.status as TaskStatus }),
        ...(data.priority && { priority: data.priority }),
        ...(data.dueDate && { dueDate: new Date(data.dueDate) }),
      },
    });

    return updatedTask;
  }

  async deleteTask(
    taskId: string,
    userId: string,
    userRole: Role
  ): Promise<void> {
    const where: any = { id: taskId };
    
    // Regular users can only delete their own tasks
    if (userRole !== 'ADMIN') {
      where.userId = userId;
    }

    // Check if task exists and user has permission
    const existingTask = await prisma.task.findFirst({ where });
    if (!existingTask) {
      throw new AppError('Task not found', 404);
    }

    await prisma.task.delete({
      where: { id: taskId },
    });
  }

  async getTaskStats(userId: string, userRole: Role): Promise<{
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
    cancelled: number;
  }> {
    const where: any = {};
    
    // Regular users can only see their own task stats
    if (userRole !== 'ADMIN') {
      where.userId = userId;
    }

    const [total, pending, inProgress, completed, cancelled] = await Promise.all([
      prisma.task.count({ where }),
      prisma.task.count({ where: { ...where, status: 'PENDING' } }),
      prisma.task.count({ where: { ...where, status: 'IN_PROGRESS' } }),
      prisma.task.count({ where: { ...where, status: 'COMPLETED' } }),
      prisma.task.count({ where: { ...where, status: 'CANCELLED' } }),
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
