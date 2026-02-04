import { validateCreateTask, validateUpdateTask, isValidDate } from '@/lib/validation';

describe('validateCreateTask', () => {
  it('should return error when title is empty', () => {
    const errors = validateCreateTask({ title: '' });
    expect(errors).toContainEqual({ field: 'title', message: 'Title is required' });
  });

  it('should return error when title is too long', () => {
    const longTitle = 'a'.repeat(101);
    const errors = validateCreateTask({ title: longTitle });
    expect(errors).toContainEqual({ field: 'title', message: 'Title must be 100 characters or less' });
  });

  it('should pass validation with valid title', () => {
    const errors = validateCreateTask({ title: 'Valid Task Title' });
    expect(errors).toHaveLength(0);
  });

  // INTENTIONALLY FLAWED TEST: This test passes but doesn't verify the correct behavior
  it('should validate status', () => {
    const errors = validateCreateTask({ title: 'Test', status: 'pending' });
    expect(errors).toHaveLength(0);
    // BUG: Doesn't actually test invalid status values
  });

  it('should return error for invalid status', () => {
    // @ts-ignore - Testing invalid input
    const errors = validateCreateTask({ title: 'Test', status: 'invalid_status' });
    expect(errors).toContainEqual({ field: 'status', message: 'Invalid status value' });
  });

  // INCOMPLETE TEST: Missing test cases for priority validation
  // INCOMPLETE TEST: Missing test cases for due date validation
});

describe('validateUpdateTask', () => {
  it('should return error when title is empty string', () => {
    const errors = validateUpdateTask({ title: '' });
    expect(errors).toContainEqual({ field: 'title', message: 'Title cannot be empty' });
  });

  // INTENTIONALLY FLAWED TEST: Passes undefined title which is valid, but test description is misleading
  it('should allow optional title', () => {
    const errors = validateUpdateTask({});
    expect(errors).toHaveLength(0);
  });

  // MISSING TESTS: No tests for description, priority, or due date validation in updates
});

describe('isValidDate', () => {
  it('should return true for valid date string', () => {
    expect(isValidDate('2024-01-15')).toBe(true);
  });

  it('should return false for invalid date string', () => {
    expect(isValidDate('not-a-date')).toBe(false);
  });

  // INTENTIONALLY FLAWED TEST: This test passes but doesn't cover edge cases
  it('should handle various date formats', () => {
    expect(isValidDate('2024-01-15')).toBe(true);
    // BUG: Doesn't test formats like "01/15/2024" or "January 15, 2024"
    // BUG: Doesn't test empty string
  });
});
