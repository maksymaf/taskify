export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export type TodoStatus = 'todo' | 'in progress' | 'done';

export interface Todo {
  _id: string;
  title: string;
  description?: string;
  status: TodoStatus;
  user: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiError {
  message: string;
}