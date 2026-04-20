import React from 'react';
import { updateTask, deleteTaskFromApi } from '../services/api';
import { Trash2, Check, Star } from 'lucide-react';

const TaskCard = ({ task, onTaskUpdated }) => {
  const handleToggle = async () => {
    try {
      await updateTask(task.id, { completed: !task.completed });
      onTaskUpdated();
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  const handleImportanceToggle = async () => {
    try {
      await updateTask(task.id, { isImportant: !task.isImportant });
      onTaskUpdated();
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTaskFromApi(task.id);
      onTaskUpdated();
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  return (
    <div className={`task-card-v2 animate-fade ${task.completed ? 'completed' : ''}`}>
      <div className="task-main">
        <div
          className={`custom-checkbox ${task.completed ? 'checked' : ''}`}
          onClick={handleToggle}
        >
          {task.completed && <Check size={16} strokeWidth={4} />}
        </div>
        <div className="task-content">
          <span className="task-text">{task.title}</span>
          <div className="task-badges">
            {task.isImportant && <span className="task-badge important">Important</span>}
            {task.completed && <span className="task-badge complete">Completed</span>}
          </div>
        </div>
      </div>

      <div className="task-actions">
        <button
          onClick={handleImportanceToggle}
          className={`action-btn ${task.isImportant ? 'important-action' : ''}`}
          title={task.isImportant ? 'Remove important' : 'Mark important'}
        >
          <Star size={18} fill={task.isImportant ? 'currentColor' : 'none'} />
        </button>
        <button onClick={handleDelete} className="action-btn" title="Delete Task">
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
