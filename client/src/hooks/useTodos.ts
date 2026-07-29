import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';
import type { Todo, TodoStatus } from '../types';

export const useTodos = (statusFilter?: string) => {
  const queryClient = useQueryClient();

  const todosQuery = useQuery({
    queryKey: ['todos', statusFilter],
    queryFn: async () => {
      const param = statusFilter && statusFilter !== 'all' ? `?status=${encodeURIComponent(statusFilter)}` : '';
      const response = await api.get<Todo[]>(`/todos${param}`);
      return response.data;
    },
  });

  const createTodoMutation = useMutation({
    mutationFn: async (newTodo: { title: string; description?: string; status?: TodoStatus }) => {
      const response = await api.post<Todo>('/todos', newTodo);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const updateTodoMutation = useMutation({
    mutationFn: async ({ id, ...data }: { id: string; title?: string; description?: string; status?: TodoStatus }) => {
      const response = await api.put<Todo>(`/todos/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const deleteTodoMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await api.delete<{ message: string; id: string }>(`/todos/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  return {
    todos: todosQuery.data || [],
    isLoading: todosQuery.isLoading,
    isError: todosQuery.isError,
    createTodo: createTodoMutation.mutateAsync,
    updateTodo: updateTodoMutation.mutateAsync,
    deleteTodo: deleteTodoMutation.mutateAsync,
  };
};
