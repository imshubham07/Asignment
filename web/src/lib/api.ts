import axios, { AxiosResponse } from 'axios';

// Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  priority: number;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  userId: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface TaskStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  cancelled: number;
}

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: async (data: { email: string; password: string; name: string }): Promise<AuthResponse> => {
    const response: AxiosResponse<ApiResponse<AuthResponse>> = await apiClient.post('/auth/register', data);
    return response.data.data!;
  },

  login: async (data: { email: string; password: string }): Promise<AuthResponse> => {
    const response: AxiosResponse<ApiResponse<AuthResponse>> = await apiClient.post('/auth/login', data);
    return response.data.data!;
  },

  getProfile: async (): Promise<{ user: User }> => {
    const response: AxiosResponse<ApiResponse<{ user: User }>> = await apiClient.get('/auth/profile');
    return response.data.data!;
  },
};

// Tasks API
export const tasksAPI = {
  getTasks: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    priority?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }): Promise<PaginatedResponse<Task>> => {
    const response: AxiosResponse<PaginatedResponse<Task>> = await apiClient.get('/tasks', { params });
    return response.data;
  },

  getTaskById: async (id: string): Promise<{ task: Task }> => {
    const response: AxiosResponse<ApiResponse<{ task: Task }>> = await apiClient.get(`/tasks/${id}`);
    return response.data.data!;
  },

  createTask: async (data: {
    title: string;
    description?: string;
    priority?: number;
    dueDate?: string;
  }): Promise<{ task: Task }> => {
    const response: AxiosResponse<ApiResponse<{ task: Task }>> = await apiClient.post('/tasks', data);
    return response.data.data!;
  },

  updateTask: async (id: string, data: {
    title?: string;
    description?: string;
    status?: string;
    priority?: number;
    dueDate?: string;
  }): Promise<{ task: Task }> => {
    const response: AxiosResponse<ApiResponse<{ task: Task }>> = await apiClient.put(`/tasks/${id}`, data);
    return response.data.data!;
  },

  deleteTask: async (id: string): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`);
  },

  getTaskStats: async (): Promise<{ stats: TaskStats }> => {
    const response: AxiosResponse<ApiResponse<{ stats: TaskStats }>> = await apiClient.get('/tasks/stats');
    return response.data.data!;
  },
};

export default apiClient;
