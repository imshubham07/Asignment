import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../types';
import { AuthService } from '../services/authService';
import { sendSuccessResponse } from '../utils/response';
import { RegisterInput, LoginInput } from '../validations/schemas';

const authService = new AuthService();

export class AuthController {
  async register(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const data: RegisterInput = req.body;
      const result = await authService.register(data);
      
      sendSuccessResponse(
        res,
        'User registered successfully',
        result,
        201
      );
    } catch (error) {
      next(error);
    }
  }

  async login(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const data: LoginInput = req.body;
      const result = await authService.login(data);
      
      sendSuccessResponse(
        res,
        'Login successful',
        result
      );
    } catch (error) {
      next(error);
    }
  }

  async getProfile(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        throw new Error('User not authenticated');
      }

      const user = await authService.getProfile(req.user.id);
      
      sendSuccessResponse(
        res,
        'Profile retrieved successfully',
        { user }
      );
    } catch (error) {
      next(error);
    }
  }
}
