import { Response, NextFunction } from 'express';
import { Role } from '@prisma/client';
import { AuthenticatedRequest } from '../types';
import { sendErrorResponse } from '../utils/response';

export const requireRole = (roles: Role[]) => {
  return (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): void => {
    if (!req.user) {
      sendErrorResponse(res, 'Authentication required', 401);
      return;
    }

    if (!roles.includes(req.user.role)) {
      sendErrorResponse(
        res,
        'Insufficient permissions to access this resource',
        403,
        'Access denied'
      );
      return;
    }

    next();
  };
};

export const requireAdmin = requireRole(['ADMIN']);
export const requireUser = requireRole(['USER', 'ADMIN']);
