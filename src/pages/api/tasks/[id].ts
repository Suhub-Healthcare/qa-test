import type { NextApiRequest, NextApiResponse } from 'next';
import { getTaskById, updateTask, deleteTask } from '@/lib/store';
import { validateUpdateTask } from '@/lib/validation';
import { Task } from '@/types/task';

type ResponseData =
  | Task
  | { error: string }
  | { errors: Array<{ field: string; message: string }> }
  | { message: string };

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  const { id } = req.query;

  if (typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid task ID' });
  }

  switch (req.method) {
    case 'GET':
      return handleGet(id, res);
    case 'PUT':
      return handlePut(id, req, res);
    case 'DELETE':
      return handleDelete(id, res);
    default:
      return res.status(405).json({ error: 'Method not allowed' });
  }
}

function handleGet(id: string, res: NextApiResponse<ResponseData>) {
  const task = getTaskById(id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  return res.status(200).json(task);
}

function handlePut(id: string, req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  const body = req.body;

  // Check if task exists first
  const existingTask = getTaskById(id);
  if (!existingTask) {
    return res.status(404).json({ error: 'Task not found' });
  }

  // Validate input
  const errors = validateUpdateTask(body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const updatedTask = updateTask(id, body);

  // BUG: This check is redundant since we already checked above
  // but the logic is inconsistent - we return null check error differently
  if (!updatedTask) {
    return res.status(500).json({ error: 'Failed to update task' });
  }

  return res.status(200).json(updatedTask);
}

function handleDelete(id: string, res: NextApiResponse<ResponseData>) {
  // BUG: No check if task exists before attempting delete
  // This means we return success even if the task didn't exist
  const deleted = deleteTask(id);

  if (!deleted) {
    // BUG: Returns 200 with error message instead of 404
    return res.status(200).json({ message: 'Task deleted' });
  }

  // BUG: Returns message object instead of 204 No Content
  return res.status(200).json({ message: 'Task deleted successfully' });
}
