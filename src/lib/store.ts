import { Task, CreateTaskInput, UpdateTaskInput } from '@/types/task';

// In-memory data store - data resets on server restart
let tasks: Task[] = [
  {
    id: '1',
    title: 'Review project requirements',
    description: 'Go through the project specification document and identify key deliverables',
    status: 'completed',
    priority: 'high',
    dueDate: '2024-01-15',
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-10T14:30:00Z',
  },
  {
    id: '2',
    title: 'Set up development environment',
    description: 'Install necessary tools and configure the local development setup',
    status: 'in_progress',
    priority: 'high',
    dueDate: '2024-01-20',
    createdAt: '2024-01-05T09:00:00Z',
    updatedAt: '2024-01-12T11:00:00Z',
  },
  {
    id: '3',
    title: 'Write unit tests',
    description: 'Create comprehensive unit tests for core functionality',
    status: 'pending',
    priority: 'medium',
    dueDate: '2024-02-01',
    createdAt: '2024-01-08T15:00:00Z',
    updatedAt: '2024-01-08T15:00:00Z',
  },
  {
    id: '4',
    title: 'Documentation update',
    description: '',
    status: 'pending',
    priority: 'low',
    dueDate: null,
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-10T08:00:00Z',
  },
];

let nextId = 5;

export function getAllTasks(): Task[] {
  return tasks;
}

export function getTaskById(id: string): Task | undefined {
  return tasks.find(task => task.id === id);
}

export function createTask(input: CreateTaskInput): Task {
  const now = new Date().toISOString();
  const newTask: Task = {
    id: String(nextId++),
    title: input.title,
    description: input.description || '',
    status: input.status || 'pending',
    priority: input.priority || 'medium',
    dueDate: input.dueDate || null,
    createdAt: now,
    updatedAt: now,
  };
  tasks.push(newTask);
  return newTask;
}

export function updateTask(id: string, input: UpdateTaskInput): Task | null {
  const index = tasks.findIndex(task => task.id === id);
  if (index === -1) {
    return null;
  }

  const existingTask = tasks[index];
  const updatedTask: Task = {
    ...existingTask,
    ...input,
    updatedAt: new Date().toISOString(),
  };

  tasks[index] = updatedTask;
  return updatedTask;
}

export function deleteTask(id: string): boolean {
  const index = tasks.findIndex(task => task.id === id);
  if (index === -1) {
    return false;
  }
  tasks.splice(index, 1);
  return true;
}

// BUG: This filter function has inconsistent behavior
// It treats empty string filter as "show all" but doesn't handle undefined
export function filterTasksByStatus(status: string): Task[] {
  if (status === '') {
    return tasks;
  }
  return tasks.filter(task => task.status === status);
}

// BUG: Search is case-sensitive, which may not be expected
export function searchTasks(query: string): Task[] {
  return tasks.filter(task =>
    task.title.includes(query) || task.description.includes(query)
  );
}
