import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaProjectDiagram, FaBell, FaSignOutAlt, FaUser } from 'react-icons/fa';
import toast from 'react-hot-toast';
import NotificationBell from './NotificationBell';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast.success('Logged out');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div className="logo">📊 ProjectFlow</div>
      </Link>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'var(--text-light)' }}>
          <FaProjectDiagram size={20} /> Dashboard
        </Link>
        <NotificationBell userId={user.id} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src={user.avatar} style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
          <span>{user.username}</span>
        </div>
        <button onClick={logout} style={{ background: '#dc3545' }}>
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </nav>
  );
}