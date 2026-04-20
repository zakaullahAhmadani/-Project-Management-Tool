import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import API from '../api';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import { useSocket } from '../context/SocketContext';
import toast from 'react-hot-toast';

export default function ProjectBoard({ user }) {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [columns, setColumns] = useState([]);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedColumn, setSelectedColumn] = useState(null);
  const socket = useSocket();

  useEffect(() => {
    fetchProject();
    
    if (socket) {
      socket.emit('join-project', id);
      socket.on('task-updated', handleTaskUpdate);
      return () => socket.off('task-updated');
    }
  }, [id, socket]);

  const fetchProject = async () => {
    try {
      const res = await API.get(`/projects/${id}`);
      setProject(res.data);
      setColumns(res.data.columns);
    } catch (err) {
      toast.error('Failed to load project');
    }
  };

  const handleTaskUpdate = (data) => {
    fetchProject();
    toast.success('Task updated in real-time');
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id;
    const newColumnId = over.id;
    
    // Update task column
    await API.put(`/tasks/${taskId}`, { columnId: newColumnId });
    
    // Emit socket event
    socket?.emit('task-updated', { projectId: id, taskId, newColumnId });
    
    fetchProject();
  };

  const handleAddTask = async (taskData) => {
    try {
      await API.post('/tasks', {
        ...taskData,
        projectId: id,
        columnId: selectedColumn
      });
      fetchProject();
      setShowTaskModal(false);
      toast.success('Task created');
    } catch (err) {
      toast.error('Failed to create task');
    }
  };

  if (!project) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </div>
      
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="kanban-board">
          {columns.map(column => (
            <div key={column.id} className="column">
              <div className="column-header">
                <h3>{column.title}</h3>
                <button 
                  onClick={() => {
                    setSelectedColumn(column.id);
                    setShowTaskModal(true);
                  }}
                  style={{ padding: '4px 12px', fontSize: '12px' }}
                >
                  + Add Task
                </button>
              </div>
              
              <SortableContext items={column.tasks} strategy={verticalListSortingStrategy}>
                {column.tasks?.map(task => (
                  <TaskCard key={task._id} task={task} onUpdate={fetchProject} />
                ))}
              </SortableContext>
            </div>
          ))}
        </div>
      </DndContext>
      
      {showTaskModal && (
        <TaskModal 
          onClose={() => setShowTaskModal(false)} 
          onSubmit={handleAddTask}
          projectMembers={project.members}
        />
      )}
    </div>
  );
}