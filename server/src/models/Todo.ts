import { Schema, model, Document, Types } from 'mongoose';

export type TodoStatus = 'todo' | 'in progress' | 'done';

export interface ITodo extends Document {
  title: string;
  description?: string;
  status: TodoStatus;
  user: Types.ObjectId;
}

const todoSchema = new Schema<ITodo>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    status: {
      type: String,
      enum: ['todo', 'in progress', 'done'],
      default: 'todo',
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

export const Todo = model<ITodo>('Todo', todoSchema);
