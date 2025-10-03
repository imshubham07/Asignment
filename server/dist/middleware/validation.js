"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const zod_1 = require("zod");
const response_1 = require("../utils/response");
const validate = (schema, type = 'body') => {
    return (req, res, next) => {
        try {
            const dataToValidate = req[type];
            const validatedData = schema.parse(dataToValidate);
            // Replace the original data with validated data
            req[type] = validatedData;
            next();
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                const errors = {};
                error.issues.forEach((err) => {
                    const field = err.path.join('.');
                    if (!errors[field]) {
                        errors[field] = [];
                    }
                    errors[field].push(err.message);
                });
                (0, response_1.sendErrorResponse)(res, 'Validation failed', 400, 'Invalid input data', errors);
                return;
            }
            (0, response_1.sendErrorResponse)(res, 'Validation error', 500, 'Internal server error');
        }
    };
};
exports.validate = validate;
//# sourceMappingURL=validation.js.map