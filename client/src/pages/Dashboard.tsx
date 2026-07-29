import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useTodos } from '../hooks/useTodos';
import { TodoModal } from '../components/TodoModal';
import type { Todo, TodoStatus } from '../types';
import { Plus, LogOut, CheckCircle2, Clock, Circle, Trash2, Edit2 } from 'lucide-react';

export const Dashboard = () => {
  const { user, logout } = useAuthStore();
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const { todos, isLoading, createTodo, updateTodo, deleteTodo } = useTodos(statusFilter);

  const handleCreateOrUpdate = async (data: { title: string; description?: string; status?: TodoStatus }) => {
    if (editingTodo) {
      await updateTodo({ id: editingTodo._id, ...data });
    } else {
      await createTodo(data);
    }
  };

  const handleStatusChange = async (todo: Todo, newStatus: TodoStatus) => {
    await updateTodo({ id: todo._id, status: newStatus });
  };

  const getStatusBadge = (status: TodoStatus) => {
    switch (status) {
      case 'done':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="h-3 w-3" /> Done
          </span>
        );
      case 'in progress':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 border border-amber-200">
            <Clock className="h-3 w-3" /> In Progress
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600 border border-gray-200">
            <Circle className="h-3 w-3" /> To Do
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900">Taskify</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user?.name}</span>
            <button
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
            >
              <LogOut className="h-3.5 w-3.5" /> Вийти
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl p-4 sm:p-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Мої завдання</h1>
            <p className="text-sm text-gray-500">Керуйте щоденним списком справ</p>
          </div>

          <button
            onClick={() => {
              setEditingTodo(null);
              setIsModalOpen(true);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" /> Додати завдання
          </button>
        </div>

        <div className="mb-6 flex gap-2 border-b border-gray-200 pb-3">
          {[
            { id: 'all', label: 'Усі' },
            { id: 'todo', label: 'To Do' },
            { id: 'in progress', label: 'In Progress' },
            { id: 'done', label: 'Done' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                statusFilter === tab.id
                  ? 'bg-gray-900 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-sm text-gray-500">Завантаження завдань...</div>
        ) : todos.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 bg-white p-12 text-center">
            <p className="text-sm font-medium text-gray-900">Немає завдань</p>
            <p className="mt-1 text-xs text-gray-500">Створіть перше завдання за допомогою кнопки вище.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {todos.map((todo) => (
              <div
                key={todo._id}
                className="flex items-start justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:border-gray-300"
              >
                <div className="space-y-1 pr-4">
                  <div className="flex items-center gap-2">
                    <h3 className={`font-medium ${todo.status === 'done' ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                      {todo.title}
                    </h3>
                    {getStatusBadge(todo.status)}
                  </div>
                  {todo.description && (
                    <p className="text-sm text-gray-600">{todo.description}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={todo.status}
                    onChange={(e) => handleStatusChange(todo, e.target.value as TodoStatus)}
                    className="rounded-md border border-gray-200 bg-gray-50 px-2 py-1 text-xs text-gray-700 focus:outline-none"
                  >
                    <option value="todo">To Do</option>
                    <option value="in progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>

                  <button
                    onClick={() => {
                      setEditingTodo(todo);
                      setIsModalOpen(true);
                    }}
                    className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                    title="Редагувати"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => deleteTodo(todo._id)}
                    className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"
                    title="Видалити"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <TodoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialData={editingTodo}
      />
    </div>
  );
};