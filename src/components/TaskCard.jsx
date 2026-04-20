import React, { useState } from 'react';
import { FaUser, FaCalendar, FaComment } from 'react-icons/fa';
import TaskDetailModal from './TaskDetailModal';

export default function TaskCard({ task, onUpdate }) {
  const [showDetail, setShowDetail] = useState(false);

  const getPriorityClass = () => {
    switch(task.priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return '';
    }
  };

  return (
    <>
      <div className="task-card" onClick={() => setShowDetail(true)}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <strong>{task.title}</strong>
          <span className={`task-priority ${getPriorityClass()}`}>
            {task.priority}
          </span>
        </div>
        
        {task.description && (
          <p style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>
            {task.description.substring(0, 60)}...
          </p>
        )}
        
        <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#888' }}>
          {task.assignedTo && (
            <span><FaUser /> {task.assignedTo.username}</span>
          )}
          {task.dueDate && (
            <span><FaCalendar /> {new Date(task.dueDate).toLocaleDateString()}</span>
          )}
        </div>
      </div>
      
      {showDetail && (
        <TaskDetailModal task={task} onClose={() => setShowDetail(false)} onUpdate={onUpdate} />
      )}
    </>
  );
}