import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Task } from '@/types/task';

export default function TaskListPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchTasks();
  }, [statusFilter]);

  // BUG: Search doesn't trigger on searchQuery change, only on button click
  // This is inconsistent with the status filter behavior

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);

    try {
      let url = '/api/tasks';
      if (statusFilter) {
        url += `?status=${statusFilter}`;
      }

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }

      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchTasks();
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/tasks?search=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    // BUG: No confirmation dialog before delete
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Remove from local state
        setTasks(tasks.filter(task => task.id !== id));
      }
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'No due date';
    // BUG: Date formatting doesn't handle timezone properly
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return <div className="loading">Loading tasks...</div>;
  }

  if (error) {
    return (
      <div className="card">
        <p style={{ color: 'var(--error-color)' }}>{error}</p>
        <button className="btn btn-primary" onClick={fetchTasks} style={{ marginTop: 12 }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Tasks</h1>

      <div className="filters">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <input
          type="text"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button className="btn btn-secondary" onClick={handleSearch}>
          Search
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h2>No tasks found</h2>
          <p>Create your first task to get started.</p>
          <Link href="/tasks/new" className="btn btn-primary" style={{ marginTop: 16 }}>
            Create Task
          </Link>
        </div>
      ) : (
        <div>
          {tasks.map((task) => (
            <div key={task.id} className="card">
              <Link href={`/tasks/${task.id}`}>
                <h3 style={{ marginBottom: 8 }}>{task.title}</h3>
              </Link>
              {task.description && (
                <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>
                  {task.description.substring(0, 150)}
                  {task.description.length > 150 ? '...' : ''}
                </p>
              )}
              <div className="task-meta">
                <span className={`status-badge status-${task.status}`}>
                  {task.status.replace('_', ' ')}
                </span>
                <span className={`priority-badge priority-${task.priority}`}>
                  {task.priority} priority
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
                  Due: {formatDate(task.dueDate)}
                </span>
              </div>
              <div className="task-actions">
                <Link href={`/tasks/${task.id}/edit`} className="btn btn-secondary">
                  Edit
                </Link>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(task.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
