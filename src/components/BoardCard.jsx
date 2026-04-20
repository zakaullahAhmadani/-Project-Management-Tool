import React from 'react';
import { FaUsers } from 'react-icons/fa';

export default function BoardCard({ project, onClick }) {
  return (
    <div className="board-card" onClick={onClick}>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '10px', color: '#666' }}>
        <FaUsers /> {project.members?.length} members
      </div>
    </div>
  );
}