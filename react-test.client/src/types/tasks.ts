export interface Task {
  id: number;
  title: string;
  description?: string;
  isCompleted: boolean;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type TaskStatus = 'pending' | 'in-progress' | 'completed';

export interface TaskFilter {
  status?: TaskStatus;
  search?: string;
  dueBefore?: Date;
}