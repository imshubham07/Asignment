"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerSpec = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const config_1 = require("./config");
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Scalable REST API',
            version: '1.0.0',
            description: 'A scalable REST API with authentication and role-based access control',
            contact: {
                name: 'API Support',
                email: 'support@scalableapi.com',
            },
        },
        servers: [
            {
                url: config_1.config.nodeEnv === 'development'
                    ? `http://localhost:${config_1.config.port}`
                    : 'https://your-production-url.com',
                description: config_1.config.nodeEnv === 'development' ? 'Development server' : 'Production server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'Enter JWT token',
                },
            },
            schemas: {
                User: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'string',
                            description: 'User ID',
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            description: 'User email address',
                        },
                        name: {
                            type: 'string',
                            description: 'User full name',
                        },
                        role: {
                            type: 'string',
                            enum: ['USER', 'ADMIN'],
                            description: 'User role',
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Account creation timestamp',
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Last update timestamp',
                        },
                    },
                },
                Task: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'string',
                            description: 'Task ID',
                        },
                        title: {
                            type: 'string',
                            description: 'Task title',
                        },
                        description: {
                            type: 'string',
                            nullable: true,
                            description: 'Task description',
                        },
                        status: {
                            type: 'string',
                            enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'],
                            description: 'Task status',
                        },
                        priority: {
                            type: 'number',
                            minimum: 1,
                            maximum: 5,
                            description: 'Task priority (1-5)',
                        },
                        dueDate: {
                            type: 'string',
                            format: 'date-time',
                            nullable: true,
                            description: 'Task due date',
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Task creation timestamp',
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Last update timestamp',
                        },
                        userId: {
                            type: 'string',
                            description: 'ID of the user who owns this task',
                        },
                        user: {
                            type: 'object',
                            properties: {
                                id: { type: 'string' },
                                name: { type: 'string' },
                                email: { type: 'string' },
                            },
                            description: 'Task owner information (visible to admins only)',
                        },
                    },
                },
                Pagination: {
                    type: 'object',
                    properties: {
                        page: {
                            type: 'number',
                            description: 'Current page number',
                        },
                        limit: {
                            type: 'number',
                            description: 'Items per page',
                        },
                        total: {
                            type: 'number',
                            description: 'Total number of items',
                        },
                        totalPages: {
                            type: 'number',
                            description: 'Total number of pages',
                        },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: false,
                        },
                        message: {
                            type: 'string',
                            description: 'Error message',
                        },
                        error: {
                            type: 'string',
                            description: 'Error details',
                        },
                        errors: {
                            type: 'object',
                            description: 'Validation errors',
                            additionalProperties: {
                                type: 'array',
                                items: {
                                    type: 'string',
                                },
                            },
                        },
                    },
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: [
        './src/routes/*.ts', // Path to the API routes
    ],
};
exports.swaggerSpec = (0, swagger_jsdoc_1.default)(options);
//# sourceMappingURL=swagger.js.map