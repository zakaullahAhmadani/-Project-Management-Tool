import React, { useState, useEffect } from 'react';
import { FaTimes, FaUser, FaCalendar, FaComment } from 'react-icons/fa';
import API from '../api';
import CommentSection from './CommentSection';
import toast from 'react-hot-toast';

export default function TaskDetailModal({ task, onClose, onUpdate }) {
  const [comments, setComments] = useState([]);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description,
    priority: task.priority,
    dueDate: task.dueDate?.split('T')[0] || ''
  });

  useEffect(() => {
    fetchComments();
  }, [task._id]);

  const fetchComments = async () => {
    const res = await API.get(`/comments/task/${task._id}`);
    setComments(res.data);
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/tasks/${task._id}`, formData);
      toast.success('Task updated');
      setEditing(false);
      onUpdate();
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this task?')) {
      await API.delete(`/tasks/${task._id}`);
      toast.success('Task deleted');
      onClose();
      onUpdate();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '600px' }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2>{editing ? 'Edit Task' : task.title}</h2>
          <button onClick={onClose} style={{ background: 'none', color: '#666' }}>
            <FaTimes size={24} />
          </button>
        </div>
        
        {editing ? (
          <>
            <input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows="4" />
            <select value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <input type="date" value={formData.dueDate} onChange={e => setFormData({...formData, dueDate: e.target.value})} />
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button onClick={handleUpdate}>Save</button>
              <button onClick={() => setEditing(false)} style={{ background: '#6c757d' }}>Cancel</button>
            </div>
          </>
        ) : (
          <>
            <p><strong>Description:</strong> {task.description || 'No description'}</p>
            <p><strong>Priority:</strong> {task.priority}</p>
            {task.assignedTo && <p><FaUser /> Assigned to: {task.assignedTo.username}</p>}
            {task.dueDate && <p><FaCalendar /> Due: {new Date(task.dueDate).toLocaleDateString()}</p>}
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button onClick={() => setEditing(true)}>Edit</button>
              <button onClick={handleDelete} style={{ background: '#dc3545' }}>Delete</button>
            </div>
          </>
        )}
        
        <div style={{ marginTop: '30px' }}>
          <h3>Comments</h3>
          <CommentSection taskId={task._id} onCommentAdded={fetchComments} />
          {comments.map(comment => (
            <div key={comment._id} style={{ padding: '10px', marginTop: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                <img src={comment.user.avatar} style={{ width: '30px', height: '30px', borderRadius: '50%' }} />
                <strong>{comment.user.username}</strong>
                <span style={{ fontSize: '12px', color: '#666' }}>{new Date(comment.createdAt).toLocaleString()}</span>
              </div>
              <p>{comment.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}