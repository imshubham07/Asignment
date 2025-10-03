import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { sendErrorResponse } from '../utils/response';

type ValidationType = 'body' | 'params' | 'query';

export const validate = (schema: ZodSchema, type: ValidationType = 'body') => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const dataToValidate = req[type];
      const validatedData = schema.parse(dataToValidate);
      
      // Replace the original data with validated data
      (req as any)[type] = validatedData;
      
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors: Record<string, string[]> = {};
        
        error.issues.forEach((err) => {
          const field = err.path.join('.');
          if (!errors[field]) {
            errors[field] = [];
          }
          errors[field].push(err.message);
        });

        sendErrorResponse(
          res,
          'Validation failed',
          400,
          'Invalid input data',
          errors
        );
        return;
      }

      sendErrorResponse(res, 'Validation error', 500, 'Internal server error');
    }
  };
};
