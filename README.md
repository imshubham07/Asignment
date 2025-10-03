# 📌 Scalable REST API with Authentication & Role-Based Access

A full-stack application featuring a scalable REST API backend with TypeScript, Express, Prisma ORM, PostgreSQL, JWT authentication, and a Next.js frontend with task management functionality.

## 🚀 Features

### ✅ Backend (Primary Focus)
- **User Authentication**: Registration & login with JWT tokens and password hashing
- **Role-Based Access Control**: User vs Admin permissions
- **CRUD Operations**: Complete task management system
- **API Versioning**: Structured `/api/v1/` endpoint versioning
- **Input Validation**: Zod schema validation for all inputs
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Database Design**: PostgreSQL with Prisma ORM
- **API Documentation**: Interactive Swagger/OpenAPI docs
- **Security**: Helmet, CORS, rate limiting, input sanitization
- **Logging**: Morgan HTTP request logging
- **Health Checks**: Server health monitoring endpoint

### ✅ Frontend (Supporting)
- **Next.js 15**: Modern React framework with TypeScript
- **Authentication UI**: Login/register pages with form validation
- **Protected Dashboard**: JWT-based route protection
- **Task Management**: Full CRUD interface for tasks
- **Responsive Design**: Tailwind CSS for mobile-friendly UI
- **Real-time Feedback**: Toast notifications for user actions
- **Error Handling**: Graceful error handling and user feedback

### ✅ Security & Scalability
- **JWT Token Security**: Secure token handling and validation
- **Password Security**: bcrypt hashing with configurable rounds
- **Input Sanitization**: Zod validation and sanitization
- **Rate Limiting**: Protection against abuse and DoS
- **CORS Configuration**: Proper cross-origin resource sharing
- **Environment Configuration**: Secure configuration management
- **Modular Architecture**: Scalable project structure for new features

## 🏗️ Project Structure

```
scalable-api-assignment/
├── server/                          # Backend API
│   ├── src/
│   │   ├── config/                  # Configuration files
│   │   │   ├── database.ts          # Prisma client setup
│   │   │   ├── config.ts            # Environment configuration
│   │   │   └── swagger.ts           # API documentation config
│   │   ├── controllers/             # Request handlers
│   │   │   ├── authController.ts    # Authentication endpoints
│   │   │   └── taskController.ts    # Task CRUD endpoints
│   │   ├── middleware/              # Express middleware
│   │   │   ├── auth.ts              # JWT authentication
│   │   │   ├── rbac.ts              # Role-based access control
│   │   │   ├── validation.ts        # Input validation
│   │   │   └── errorHandler.ts      # Error handling
│   │   ├── routes/                  # API routes
│   │   │   ├── authRoutes.ts        # Auth endpoints
│   │   │   └── taskRoutes.ts        # Task endpoints
│   │   ├── services/                # Business logic
│   │   │   ├── authService.ts       # Auth operations
│   │   │   └── taskService.ts       # Task operations
│   │   ├── types/                   # TypeScript definitions
│   │   ├── utils/                   # Utility functions
│   │   │   ├── jwt.ts               # JWT handling
│   │   │   ├── password.ts          # Password hashing
│   │   │   └── response.ts          # Response formatting
│   │   ├── validations/             # Zod schemas
│   │   ├── app.ts                   # Express app setup
│   │   └── server.ts                # Server entry point
│   ├── prisma/
│   │   └── schema.prisma            # Database schema
│   ├── package.json
│   └── tsconfig.json
├── web/                             # Frontend Application
│   ├── src/
│   │   ├── app/                     # Next.js app directory
│   │   │   ├── login/page.tsx       # Login page
│   │   │   ├── register/page.tsx    # Registration page
│   │   │   ├── dashboard/page.tsx   # Main dashboard
│   │   │   ├── layout.tsx           # Root layout
│   │   │   └── page.tsx             # Home page
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx      # Authentication context
│   │   └── lib/
│   │       └── api.ts               # API client
│   └── package.json
├── Scalable_API_Collection.postman_collection.json  # Postman tests
└── README.md                        # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 12+
- Git

### 1. Clone Repository
```bash
git clone <repository-url>
cd scalable-api-assignment
```

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Configure environment variables
# Edit .env file with your database credentials and settings
```

#### Environment Variables (.env)
```bash
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/scalable_api_db"

# JWT Configuration  
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="24h"

# Password Hashing
BCRYPT_ROUNDS=12

# Server Configuration
PORT=3001
NODE_ENV="development"

# CORS Configuration
CORS_ORIGIN="http://localhost:3000"
```

#### Database Setup
```bash
# Generate Prisma client
npm run prisma:generate

# Create and run database migrations
npm run prisma:migrate

# (Optional) Open Prisma Studio to view data
npm run prisma:studio
```

#### Start Backend Server
```bash
# Development mode with hot reload
npm run dev

# Production build and start
npm run build
npm start
```

### 3. Frontend Setup

```bash
# Navigate to web directory (in new terminal)
cd web

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Configure environment variables
# Edit .env.local file
```

#### Environment Variables (.env.local)
```bash
# API Configuration
NEXT_PUBLIC_API_URL="http://localhost:3001/api/v1"
```

#### Start Frontend Application
```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

## 📡 API Endpoints

### Authentication Endpoints
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user  
- `GET /api/v1/auth/profile` - Get user profile (Protected)

### Task Management Endpoints
- `GET /api/v1/tasks` - Get all tasks with filters/pagination (Protected)
- `POST /api/v1/tasks` - Create new task (Protected)
- `GET /api/v1/tasks/:id` - Get task by ID (Protected)
- `PUT /api/v1/tasks/:id` - Update task (Protected)
- `DELETE /api/v1/tasks/:id` - Delete task (Protected)
- `GET /api/v1/tasks/stats` - Get task statistics (Protected)

### Utility Endpoints
- `GET /health` - Health check
- `GET /` - API welcome message

## 📚 API Documentation

### Interactive Documentation
Access the interactive Swagger UI documentation at:
```
http://localhost:3001/api/v1/docs
```

### Postman Collection
Import the provided Postman collection (`Scalable_API_Collection.postman_collection.json`) for easy API testing:

1. Open Postman
2. Click Import
3. Select the collection file
4. Configure environment variable `base_url` to `http://localhost:3001/api/v1`
5. Run requests in order: Register/Login → Create/Manage Tasks

## 🔐 Authentication Flow

1. **Register/Login**: User provides credentials
2. **Token Generation**: Server returns JWT token
3. **Token Storage**: Client stores token (localStorage)
4. **Protected Requests**: Include `Authorization: Bearer <token>` header
5. **Token Validation**: Server validates token on each request
6. **Role Checking**: RBAC middleware enforces permissions

## 🗄️ Database Schema

### User Model
```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String   # bcrypt hashed
  name      String
  role      Role     @default(USER)  # USER | ADMIN
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  tasks     Task[]
}
```

### Task Model
```prisma
model Task {
  id          String     @id @default(cuid())
  title       String
  description String?
  status      TaskStatus @default(PENDING)  # PENDING | IN_PROGRESS | COMPLETED | CANCELLED
  priority    Int        @default(1)        # 1-5 scale
  dueDate     DateTime?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
  userId      String
  user        User       @relation(fields: [userId], references: [id], onDelete: Cascade)
}
```

## 🏃‍♂️ Quick Start

1. **Start Backend** (Terminal 1):
   ```bash
   cd server && npm run dev
   ```

2. **Start Frontend** (Terminal 2):
   ```bash  
   cd web && npm run dev
   ```

3. **Access Application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - API Docs: http://localhost:3001/api/v1/docs

4. **Test the Flow**:
   - Register a new account
   - Login with credentials
   - Create, edit, and manage tasks
   - Test different task statuses and priorities

## 🧪 Testing

### Manual Testing with Postman
1. Import the provided collection
2. Set `base_url` environment variable
3. Run authentication requests first
4. Test all CRUD operations

### API Testing Flow
1. Register new user → Saves token automatically
2. Login user → Updates token if needed  
3. Create tasks → Uses saved token
4. Get all tasks → Test pagination and filters
5. Update task status → Test status transitions
6. Get statistics → Verify counts
7. Delete task → Test cleanup

## 🚀 Scalability Considerations

### Current Implementation
- **Modular Architecture**: Clear separation of concerns
- **Middleware Pipeline**: Reusable authentication and validation
- **Database Optimization**: Proper indexing and relations
- **Caching Ready**: Structure supports Redis integration
- **Environment Configuration**: Easy deployment configuration
- **Error Handling**: Centralized and consistent
- **API Versioning**: Future-proof endpoint structure

### Future Enhancements
- **Microservices**: Split auth and task services
- **Caching Layer**: Redis for session and query caching
- **Database Scaling**: Read replicas and connection pooling
- **Message Queues**: Async processing with Bull/Celery
- **Load Balancing**: Multiple server instances
- **CDN Integration**: Static asset delivery
- **Monitoring**: APM with datadog/newrelic
- **Container Deployment**: Docker + Kubernetes
- **CI/CD Pipeline**: Automated testing and deployment

## 🐳 Docker Deployment (Optional)

Create `docker-compose.yml`:
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: scalable_api_db
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  api:
    build: ./server
    ports:
      - "3001:3001"
    environment:
      DATABASE_URL: postgresql://user:password@postgres:5432/scalable_api_db
      JWT_SECRET: your-production-secret
    depends_on:
      - postgres

  web:
    build: ./web
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:3001/api/v1
    depends_on:
      - api

volumes:
  postgres_data:
```

## 🔧 Troubleshooting

### Common Issues
1. **Database Connection**: Ensure PostgreSQL is running and credentials are correct
2. **Port Conflicts**: Check if ports 3000/3001 are available
3. **CORS Errors**: Verify CORS_ORIGIN matches frontend URL
4. **Token Issues**: Clear localStorage if authentication fails
5. **Dependencies**: Run `npm install` in both server and web directories

### Environment Variables
- Ensure all required environment variables are set
- Use different JWT secrets for development and production
- Check database URL format and credentials

## 👥 Contributors

- Backend Developer Intern Candidate

## 📄 License

This project is created as part of a technical assignment for the Backend Developer Intern position.

---

**🎯 Assignment Completion Status: ✅ Complete**

All required features have been implemented:
- ✅ Scalable REST API with authentication & RBAC
- ✅ CRUD operations with validation and error handling  
- ✅ API versioning and comprehensive documentation
- ✅ Security best practices and scalable architecture
- ✅ Functional frontend UI with JWT integration
- ✅ Complete setup documentation and testing tools
