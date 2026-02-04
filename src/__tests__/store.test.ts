import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  filterTasksByStatus,
  searchTasks,
} from '@/lib/store';

// Note: These tests share state since the store is in-memory
// This can cause test interdependencies - a real issue to identify

describe('Task Store', () => {
  describe('getAllTasks', () => {
    it('should return all tasks', () => {
      const tasks = getAllTasks();
      expect(Array.isArray(tasks)).toBe(true);
      expect(tasks.length).toBeGreaterThan(0);
    });

    // MISSING: No test for empty task list scenario
  });

  describe('getTaskById', () => {
    it('should return task when found', () => {
      const task = getTaskById('1');
      expect(task).toBeDefined();
      expect(task?.id).toBe('1');
    });

    it('should return undefined when task not found', () => {
      const task = getTaskById('999');
      expect(task).toBeUndefined();
    });

    // MISSING: No test for invalid ID formats (null, undefined, empty string)
  });

  describe('createTask', () => {
    it('should create a new task', () => {
      const newTask = createTask({
        title: 'Test Task',
        description: 'Test Description',
      });

      expect(newTask).toBeDefined();
      expect(newTask.title).toBe('Test Task');
      expect(newTask.id).toBeDefined();
    });

    // INTENTIONALLY FLAWED TEST: Doesn't verify task was actually added to store
    it('should set default values', () => {
      const newTask = createTask({ title: 'Minimal Task' });
      expect(newTask.status).toBe('pending');
      expect(newTask.priority).toBe('medium');
      // BUG: Doesn't verify createdAt and updatedAt are set
    });
  });

  describe('updateTask', () => {
    it('should update an existing task', () => {
      const updated = updateTask('1', { title: 'Updated Title' });
      expect(updated).toBeDefined();
      expect(updated?.title).toBe('Updated Title');
    });

    it('should return null for non-existent task', () => {
      const result = updateTask('999', { title: 'Updated' });
      expect(result).toBeNull();
    });

    // MISSING: No test to verify updatedAt is changed
    // MISSING: No test for partial updates
  });

  describe('deleteTask', () => {
    // INTENTIONALLY WEAK TEST: Creates and deletes, but doesn't verify removal from store
    it('should delete a task', () => {
      const task = createTask({ title: 'To Delete' });
      const result = deleteTask(task.id);
      expect(result).toBe(true);
    });

    it('should return false for non-existent task', () => {
      const result = deleteTask('999');
      expect(result).toBe(false);
    });
  });

  describe('filterTasksByStatus', () => {
    it('should filter tasks by status', () => {
      const pendingTasks = filterTasksByStatus('pending');
      pendingTasks.forEach(task => {
        expect(task.status).toBe('pending');
      });
    });

    // INTENTIONALLY FLAWED: Test passes but doesn't verify correct count
    it('should return all tasks for empty status', () => {
      const allTasks = filterTasksByStatus('');
      expect(Array.isArray(allTasks)).toBe(true);
      // BUG: Should verify it returns same as getAllTasks()
    });

    // MISSING: No test for invalid status values
  });

  describe('searchTasks', () => {
    // INTENTIONALLY WEAK: Only tests that search returns array
    it('should search tasks by query', () => {
      const results = searchTasks('Review');
      expect(Array.isArray(results)).toBe(true);
    });

    // MISSING: No test for case sensitivity (which is a bug in the implementation)
    // MISSING: No test for empty query
    // MISSING: No test for special characters
  });
});
