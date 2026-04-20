import React, { useState } from 'react';
import API from '../api';
import toast from 'react-hot-toast';

export default function CommentSection({ taskId, onCommentAdded }) {
  const [text, setText] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    try {
      await API.post('/comments', { text, taskId });
      setText('');
      toast.success('Comment added');
      onCommentAdded();
    } catch (err) {
      toast.error('Failed to add comment');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '15px' }}>
      <textarea
        rows="2"
        placeholder="Write a comment..."
        value={text}
        onChange={e => setText(e.target.value)}
        style={{ width: '100%', padding: '8px', borderRadius: '6px' }}
      />
      <button type="submit" style={{ marginTop: '8px' }}>Post Comment</button>
    </form>
  );
}