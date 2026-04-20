import React, { useState } from 'react';
import API from '../api';
import toast from 'react-hot-toast';

export default function CreateProjectModal({ onClose, onProjectCreated }) {
  const [formData, setFormData] = useState({ name: '', description: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/projects', formData);
      toast.success('Project created');
      onProjectCreated();
      onClose();
    } catch (err) {
      toast.error('Failed to create project');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>Create New Project</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Project Name" required onChange={e => setFormData({...formData, name: e.target.value})} />
          <textarea placeholder="Description" rows="3" onChange={e => setFormData({...formData, description: e.target.value})} />
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button type="submit">Create</button>
            <button type="button" onClick={onClose} style={{ background: '#6c757d' }}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}