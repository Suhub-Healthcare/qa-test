import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Task } from '@/types/task';

export default function TaskDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (id) {
      fetchTask();
    }
  }, [id]);

  const fetchTask = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/tasks/${id}`);

      if (response.status === 404) {
        setError('Task not found');
        setLoading(false);
        return;
      }

      if (!response.ok) {
        throw new Error('Failed to fetch task');
      }

      const data = await response.json();
      setTask(data);
    } catch (err) {
      setError('Failed to load task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.push('/');
      } else {
        setError('Failed to delete task');
      }
    } catch (err) {
      setError('Failed to delete task');
    }
    setShowDeleteConfirm(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const formatDueDate = (dateString: string | null) => {
    if (!dateString) return 'Not set';
    // BUG: Doesn't indicate if due date is in the past
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return <div className="loading">Loading task...</div>;
  }

  if (error) {
    return (
      <div className="card">
        <p style={{ color: 'var(--error-color)' }}>{error}</p>
        <Link href="/" className="btn btn-secondary" style={{ marginTop: 12 }}>
          Back to Tasks
        </Link>
      </div>
    );
  }

  if (!task) {
    return null;
  }

  return (
    <div>
      <Link href="/" style={{ display: 'inline-block', marginBottom: 16 }}>
        &larr; Back to Tasks
      </Link>

      <div className="card">
        <h1 className="page-title">{task.title}</h1>

        <div className="task-meta" style={{ marginBottom: 20 }}>
          <span className={`status-badge status-${task.status}`}>
            {task.status.replace('_', ' ')}
          </span>
          <span className={`priority-badge priority-${task.priority}`}>
            {task.priority} priority
          </span>
        </div>

        <div style={{ marginBottom: 20 }}>
          <h3 style={{ marginBottom: 8 }}>Description</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            {task.description || 'No description provided'}
          </p>
        </div>

        <div style={{ marginBottom: 20 }}>
          <h3 style={{ marginBottom: 8 }}>Due Date</h3>
          <p>{formatDueDate(task.dueDate)}</p>
        </div>

        <div style={{ marginBottom: 20, fontSize: 13, color: 'var(--text-secondary)' }}>
          <p>Created: {formatDate(task.createdAt)}</p>
          <p>Last updated: {formatDate(task.updatedAt)}</p>
        </div>

        <div className="task-actions">
          <Link href={`/tasks/${task.id}/edit`} className="btn btn-primary">
            Edit Task
          </Link>
          <button
            className="btn btn-danger"
            onClick={() => setShowDeleteConfirm(true)}
          >
            Delete Task
          </button>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="confirm-dialog">
          <div className="confirm-dialog-content">
            <h3>Delete Task?</h3>
            <p style={{ marginTop: 8, color: 'var(--text-secondary)' }}>
              Are you sure you want to delete &quot;{task.title}&quot;? This action cannot be undone.
            </p>
            <div className="confirm-dialog-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </button>
              <button className="btn btn-danger" onClick={handleDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
