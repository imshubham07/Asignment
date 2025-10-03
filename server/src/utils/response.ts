import { Response } from 'express';
import { ApiResponse, PaginatedResponse } from '../types';

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  success: boolean,
  message: string,
  data?: T,
  error?: string,
  errors?: Record<string, string[]>
): void => {
  const response: ApiResponse<T> = {
    success,
    message,
    ...(data !== undefined && { data }),
    ...(error && { error }),
    ...(errors && { errors }),
  };

  res.status(statusCode).json(response);
};

export const sendPaginatedResponse = <T>(
  res: Response,
  statusCode: number,
  success: boolean,
  message: string,
  data: T[],
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  }
): void => {
  const response: PaginatedResponse<T[]> = {
    success,
    message,
    data,
    pagination,
  };

  res.status(statusCode).json(response);
};

export const sendSuccessResponse = <T>(
  res: Response,
  message: string,
  data?: T,
  statusCode = 200
): void => {
  sendResponse(res, statusCode, true, message, data);
};

export const sendErrorResponse = (
  res: Response,
  message: string,
  statusCode = 400,
  error?: string,
  errors?: Record<string, string[]>
): void => {
  sendResponse(res, statusCode, false, message, undefined, error, errors);
};
