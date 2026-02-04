import type { NextApiRequest, NextApiResponse } from 'next';
import { getAllTasks, createTask, filterTasksByStatus, searchTasks } from '@/lib/store';
import { validateCreateTask } from '@/lib/validation';
import { Task } from '@/types/task';

type ResponseData =
  | Task[]
  | Task
  | { error: string }
  | { errors: Array<{ field: string; message: string }> };

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method === 'GET') {
    return handleGet(req, res);
  } else if (req.method === 'POST') {
    return handlePost(req, res);
  } else {
    // BUG: Returns 404 instead of 405 for unsupported methods
    return res.status(404).json({ error: 'Not found' });
  }
}

function handleGet(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  const { status, search } = req.query;

  // Filter by status if provided
  if (status && typeof status === 'string') {
    const filteredTasks = filterTasksByStatus(status);
    return res.status(200).json(filteredTasks);
  }

  // Search if query provided
  if (search && typeof search === 'string') {
    const searchResults = searchTasks(search);
    return res.status(200).json(searchResults);
  }

  // Return all tasks
  const tasks = getAllTasks();
  return res.status(200).json(tasks);
}

function handlePost(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  const body = req.body;

  // Validate input
  const errors = validateCreateTask(body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  // BUG: No check for duplicate titles
  const task = createTask(body);

  // BUG: Returns 200 instead of 201 for created resource
  return res.status(200).json(task);
}
