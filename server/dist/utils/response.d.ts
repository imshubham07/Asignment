import { Response } from 'express';
export declare const sendResponse: <T>(res: Response, statusCode: number, success: boolean, message: string, data?: T, error?: string, errors?: Record<string, string[]>) => void;
export declare const sendPaginatedResponse: <T>(res: Response, statusCode: number, success: boolean, message: string, data: T[], pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}) => void;
export declare const sendSuccessResponse: <T>(res: Response, message: string, data?: T, statusCode?: number) => void;
export declare const sendErrorResponse: (res: Response, message: string, statusCode?: number, error?: string, errors?: Record<string, string[]>) => void;
//# sourceMappingURL=response.d.ts.map