"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const config_1 = require("./config/config");
const database_1 = require("./config/database");
// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    console.error('🚨 Uncaught Exception:', error.name, error.message);
    console.error('Stack trace:', error.stack);
    process.exit(1);
});
// Handle unhandled rejections
process.on('unhandledRejection', (reason, promise) => {
    console.error('🚨 Unhandled Rejection at:', promise, 'reason:', reason);
    server.close(() => {
        process.exit(1);
    });
});
const startServer = async () => {
    try {
        // Test database connection
        await database_1.prisma.$connect();
        console.log('✅ Database connected successfully');
        // Start server
        const server = app_1.app.listen(config_1.config.port, () => {
            console.log(`🚀 Server running on port ${config_1.config.port} in ${config_1.config.nodeEnv} mode`);
            console.log(`📚 API Documentation: http://localhost:${config_1.config.port}/api/v1/docs`);
            console.log(`❤️  Health Check: http://localhost:${config_1.config.port}/health`);
            if (config_1.config.nodeEnv === 'development') {
                console.log(`🔧 API Base URL: http://localhost:${config_1.config.port}/api/v1`);
                console.log('📝 Available endpoints:');
                console.log('   POST /api/v1/auth/register - Register user');
                console.log('   POST /api/v1/auth/login - Login user');
                console.log('   GET  /api/v1/auth/profile - Get user profile');
                console.log('   GET  /api/v1/tasks - Get all tasks');
                console.log('   POST /api/v1/tasks - Create task');
                console.log('   GET  /api/v1/tasks/:id - Get task by ID');
                console.log('   PUT  /api/v1/tasks/:id - Update task');
                console.log('   DELETE /api/v1/tasks/:id - Delete task');
                console.log('   GET  /api/v1/tasks/stats - Get task statistics');
            }
        });
        // Graceful shutdown
        const gracefulShutdown = (signal) => {
            console.log(`\n🔄 Received ${signal}. Starting graceful shutdown...`);
            server.close(async () => {
                console.log('🔌 HTTP server closed');
                try {
                    await database_1.prisma.$disconnect();
                    console.log('🗄️  Database connection closed');
                    console.log('✅ Graceful shutdown completed');
                    process.exit(0);
                }
                catch (error) {
                    console.error('❌ Error during graceful shutdown:', error);
                    process.exit(1);
                }
            });
        };
        process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
        process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    }
    catch (error) {
        console.error('❌ Failed to start server:', error);
        await database_1.prisma.$disconnect();
        process.exit(1);
    }
};
// Global reference for graceful shutdown
let server;
startServer().catch((error) => {
    console.error('💥 Server startup failed:', error);
    process.exit(1);
});
//# sourceMappingURL=server.js.map