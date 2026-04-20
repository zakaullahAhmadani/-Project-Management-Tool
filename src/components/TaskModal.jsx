import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';

export default function TaskModal({ onClose, onSubmit, projectMembers }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignedTo: '',
    priority: 'medium',
    dueDate: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2>Create New Task</h2>
          <button onClick={onClose} style={{ background: 'none', color: '#666', padding: '0' }}>
            <FaTimes size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Task title"
            required
            onChange={e => setFormData({...formData, title: e.target.value})}
          />
          
          <textarea
            rows="4"
            placeholder="Description"
            onChange={e => setFormData({...formData, description: e.target.value})}
          />
          
          <select onChange={e => setFormData({...formData, assignedTo: e.target.value})}>
            <option value="">Assign to...</option>
            {projectMembers?.map(member => (
              <option key={member._id} value={member._id}>{member.username}</option>
            ))}
          </select>
          
          <select onChange={e => setFormData({...formData, priority: e.target.value})}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          
          <input
            type="date"
            onChange={e => setFormData({...formData, dueDate: e.target.value})}
          />
          
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button type="submit">Create Task</button>
            <button type="button" onClick={onClose} style={{ background: '#6c757d' }}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}