import { TASK_STATUS_LABELS, TASK_PRIORITY_LABELS, PRIORITY_COLORS } from '../utils/constants';
import '../styles/taskCard.css';

export const TaskCard = ({ task, onEdit, onDelete }) => {
  const priorityColor = PRIORITY_COLORS[task.priority] || '#gray';

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <span className="task-status" style={{ backgroundColor: task.statusColor }}>
          {TASK_STATUS_LABELS[task.status]}
        </span>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-meta">
        <div className="task-priority" style={{ borderLeftColor: priorityColor }}>
          {TASK_PRIORITY_LABELS[task.priority]}
        </div>

        {task.dueDate && (
          <div className="task-due-date">
            📅 {new Date(task.dueDate).toLocaleDateString()}
          </div>
        )}

        {task.assignedUser && (
          <div className="task-assigned">
            👤 {task.assignedUser}
          </div>
        )}
      </div>

      {task.tags && task.tags.length > 0 && (
        <div className="task-tags">
          {task.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="task-actions">
        <button className="btn btn-small btn-secondary" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-small btn-danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};
