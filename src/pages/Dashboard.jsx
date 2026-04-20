import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import API from '../api';
import CreateProjectModal from '../components/CreateProjectModal';
import BoardCard from '../components/BoardCard';
import toast from 'react-hot-toast';

export default function Dashboard({ user }) {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await API.get('/projects');
      setProjects(res.data);
    } catch (err) {
      toast.error('Failed to load projects');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>My Projects</h1>
        <button onClick={() => setShowModal(true)}>
          <FaPlus /> New Project
        </button>
      </div>
      
      <div className="board-grid">
        {projects.map(project => (
          <BoardCard key={project._id} project={project} onClick={() => navigate(`/project/${project._id}`)} />
        ))}
      </div>
      
      {showModal && (
        <CreateProjectModal onClose={() => setShowModal(false)} onProjectCreated={fetchProjects} />
      )}
    </div>
  );
}