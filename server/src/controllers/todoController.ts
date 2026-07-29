import { Response } from 'express';
import { Todo, TodoStatus } from '../models/Todo.js';
import { AuthRequest } from '../middleware/auth.js';

interface TodoFilter {
  user: string;
  status?: TodoStatus;
}

export const getTodos = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    const { status } = req.query;

    const filter: TodoFilter = { user: userId! };

    if (status && ['todo', 'in progress', 'done'].includes(status as string)) {
      filter.status = status as TodoStatus;
    }

    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching todos', error });
  }
};

export const createTodo = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description, status } = req.body;
    const userId = req.user?.userId;

    if (!title) {
      res.status(400).json({ message: 'Title is required' });
      return;
    }

    const newTodo = new Todo({
      title,
      description: description || '',
      status: status || 'todo',
      user: userId,
    });

    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ message: 'Error creating todo', error });
  }
};

export const updateTodo = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const userId = req.user?.userId;

    const todo = await Todo.findOne({ _id: id, user: userId });

    if (!todo) {
      res.status(404).json({ message: 'Todo not found or unauthorized' });
      return;
    }

    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (status !== undefined && ['todo', 'in progress', 'done'].includes(status as TodoStatus)) {
      todo.status = status as TodoStatus;
    }

    await todo.save();
    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: 'Error updating todo', error });
  }
};

export const deleteTodo = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    const todo = await Todo.findOneAndDelete({ _id: id, user: userId });

    if (!todo) {
      res.status(404).json({ message: 'Todo not found or unauthorized' });
      return;
    }

    res.json({ message: 'Todo deleted successfully', id });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting todo', error });
  }
};
