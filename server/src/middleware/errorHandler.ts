import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types';
import { sendErrorResponse } from '../utils/response';
import { config } from '../config/config';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // If response was already sent, delegate to default Express error handler
  if (res.headersSent) {
    return next(err);
  }

  let error = { ...err };
  error.message = err.message;

  // Log error
  console.error(err);

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    const message = 'Resource not found';
    error = new AppError(message, 404);
  }

  // Mongoose duplicate key
  if (err.name === 'MongoServerError' && (err as any).code === 11000) {
    const message = 'Duplicate field value entered';
    error = new AppError(message, 400);
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = 'Invalid input data';
    error = new AppError(message, 400);
  }

  // Prisma errors
  if (err.name === 'PrismaClientKnownRequestError') {
    const prismaError = err as any;
    if (prismaError.code === 'P2002') {
      const message = 'Duplicate field value entered';
      error = new AppError(message, 400);
    } else if (prismaError.code === 'P2025') {
      const message = 'Resource not found';
      error = new AppError(message, 404);
    }
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    const message = 'Invalid token';
    error = new AppError(message, 401);
  }

  if (err.name === 'TokenExpiredError') {
    const message = 'Token expired';
    error = new AppError(message, 401);
  }

  // Send error response
  const statusCode = (error as AppError).statusCode || 500;
  const message = error.message || 'Internal Server Error';
  
  const errorDetails = config.nodeEnv === 'development' ? {
    stack: err.stack,
    name: err.name,
  } : undefined;

  sendErrorResponse(
    res,
    message,
    statusCode,
    config.nodeEnv === 'development' ? JSON.stringify(errorDetails) : undefined
  );
};

// 404 handler
export const notFound = (req: Request, res: Response, next: NextFunction): void => {
  const error = new AppError(`Not found - ${req.originalUrl}`, 404);
  next(error);
};
