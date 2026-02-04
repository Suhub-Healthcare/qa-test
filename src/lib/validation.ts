import { CreateTaskInput, UpdateTaskInput, TaskStatus, TaskPriority } from '@/types/task';

const VALID_STATUSES: TaskStatus[] = ['pending', 'in_progress', 'completed'];
const VALID_PRIORITIES: TaskPriority[] = ['low', 'medium', 'high'];

export interface ValidationError {
  field: string;
  message: string;
}

export function validateCreateTask(input: CreateTaskInput): ValidationError[] {
  const errors: ValidationError[] = [];

  // Title validation
  if (!input.title) {
    errors.push({ field: 'title', message: 'Title is required' });
  } else if (input.title.length > 100) {
    errors.push({ field: 'title', message: 'Title must be 100 characters or less' });
  }
  // BUG: No minimum length validation for title

  // Status validation
  if (input.status && !VALID_STATUSES.includes(input.status)) {
    errors.push({ field: 'status', message: 'Invalid status value' });
  }

  // Priority validation
  if (input.priority && !VALID_PRIORITIES.includes(input.priority)) {
    errors.push({ field: 'priority', message: 'Invalid priority value' });
  }

  // Due date validation - BUG: doesn't validate date format properly
  if (input.dueDate) {
    const date = new Date(input.dueDate);
    if (isNaN(date.getTime())) {
      errors.push({ field: 'dueDate', message: 'Invalid date format' });
    }
    // BUG: Allows past dates for new tasks
  }

  return errors;
}

export function validateUpdateTask(input: UpdateTaskInput): ValidationError[] {
  const errors: ValidationError[] = [];

  // Title validation (only if provided)
  if (input.title !== undefined) {
    if (input.title === '') {
      errors.push({ field: 'title', message: 'Title cannot be empty' });
    } else if (input.title.length > 100) {
      errors.push({ field: 'title', message: 'Title must be 100 characters or less' });
    }
  }

  // Status validation
  if (input.status && !VALID_STATUSES.includes(input.status)) {
    errors.push({ field: 'status', message: 'Invalid status value' });
  }

  // Priority validation
  if (input.priority && !VALID_PRIORITIES.includes(input.priority)) {
    errors.push({ field: 'priority', message: 'Invalid priority value' });
  }

  // BUG: Description validation is missing entirely
  // BUG: Due date validation inconsistent with create

  return errors;
}

// Utility to check if a string is a valid date
export function isValidDate(dateString: string): boolean {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}
