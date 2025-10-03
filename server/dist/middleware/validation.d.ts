import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
type ValidationType = 'body' | 'params' | 'query';
export declare const validate: (schema: ZodSchema, type?: ValidationType) => (req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=validation.d.ts.map